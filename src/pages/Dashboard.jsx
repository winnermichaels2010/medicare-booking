import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { db } from '../firebase/firebase';
import { collection, query, where, getDocs, orderBy, doc, updateDoc } from 'firebase/firestore';
import { FaUser, FaCalendarAlt, FaClock, FaSpinner, FaTrash } from 'react-icons/fa';

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const { currentUser, userData } = useAuth();
  const { darkMode } = useTheme();

  useEffect(() => {
    if (currentUser) {
      fetchAppointments();
    }
  }, [currentUser]);

  const fetchAppointments = async () => {
    setFetchError('');
    try {
      const q = query(
        collection(db, 'appointments'),
        where('userId', '==', currentUser.uid)
      );
      const snapshot = await getDocs(q);
      const apps = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      // Sort by createdAt descending client-side (avoids Firestore composite index requirement)
      apps.sort((a, b) => {
        const aTime = a.createdAt?.toDate?.()?.getTime() || a.createdAt?.seconds * 1000 || 0;
        const bTime = b.createdAt?.toDate?.()?.getTime() || b.createdAt?.seconds * 1000 || 0;
        return bTime - aTime;
      });
      setAppointments(apps);
    } catch (err) {
      console.error('Error fetching appointments:', err);
      setFetchError('Failed to load your appointments. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    try {
      await updateDoc(doc(db, 'appointments', appointmentId), {
        status: 'Cancelled'
      });
      fetchAppointments();
    } catch (err) {
      console.error('Error cancelling appointment:', err);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      Pending: 'bg-yellow-100 text-yellow-800',
      Approved: 'bg-green-100 text-green-800',
      Completed: 'bg-blue-100 text-blue-800',
      Cancelled: 'bg-red-100 text-red-800',
    };
    return styles[status] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', options);
    } catch {
      return dateStr;
    }
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'N/A';
    if (timestamp?.toDate) {
      return timestamp.toDate().toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    }
    return 'N/A';
  };

  if (loading) {
    return (
      <div className={`min-h-screen pt-20 flex items-center justify-center ${
        darkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'
      }`}>
        <FaSpinner className="animate-spin text-4xl text-cyan-600" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-20 transition-colors ${
      darkMode ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold mb-8">
          My{' '}
          <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>Dashboard</span>
        </h1>

        {/* Profile Section */}
        <div className={`p-6 rounded-xl mb-8 ${
          darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
        }`}>
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-full ${
              darkMode ? 'bg-purple-900/30' : 'bg-purple-100'
            }`}>
              <FaUser className={`text-2xl ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
            </div>
            <div>
              <h2 className="text-xl font-semibold">
                {userData?.name || currentUser?.displayName}
              </h2>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {currentUser?.email}
              </p>
              <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-cyan-100 text-cyan-800">
                {userData?.role || 'Patient'}
              </span>
            </div>
          </div>
        </div>

        {/* Appointments Section */}
        <h2 className="text-2xl font-bold mb-6">My Appointments</h2>
        
        {appointments.length === 0 ? (
          <div className={`p-12 text-center rounded-xl ${
            darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
          }`}>
            <FaCalendarAlt className={`text-4xl mx-auto mb-4 ${
              darkMode ? 'text-gray-600' : 'text-gray-400'
            }`} />
            <p className="text-gray-500">No appointments booked yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className={`p-6 rounded-xl ${
                  darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <FaCalendarAlt className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                      <span className="font-semibold">{formatDate(appointment.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <FaClock className={darkMode ? 'text-purple-400' : 'text-purple-600'} />
                      <span>{appointment.time}</span>
                    </div>
                    <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <strong>Problem:</strong> {appointment.problem}
                    </p>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      Booked on: {formatTimestamp(appointment.createdAt)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(appointment.status)}`}>
                      {appointment.status}
                    </span>
                    {appointment.status !== 'Cancelled' && appointment.status !== 'Completed' && (
                      <button
                        onClick={() => cancelAppointment(appointment.id)}
                        className="flex items-center space-x-1 text-sm text-red-600 hover:text-red-700 transition-colors"
                      >
                        <FaTrash />
                        <span>Cancel Appointment</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}