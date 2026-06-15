import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { db } from '../firebase/firebase';
import { collection, query, getDocs, doc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore';
import { FaUsers, FaCalendarCheck, FaSpinner, FaCheckCircle, FaTimesCircle, FaTrash, FaBell, FaKey, FaEnvelope } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('appointments');
  const { currentUser, isAdmin } = useAuth();
  const { darkMode } = useTheme();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch all appointments
      const appointmentsQuery = query(
        collection(db, 'appointments'),
        orderBy('createdAt', 'desc')
      );
      const appointmentsSnap = await getDocs(appointmentsQuery);
      const apps = appointmentsSnap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAppointments(apps);

      // Fetch all users
      const usersSnap = await getDocs(collection(db, 'users'));

      // Fetch contact messages
      const messagesQuery = query(
        collection(db, 'contactMessages')
      );
      const messagesSnap = await getDocs(messagesQuery);
      const msgs = messagesSnap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      msgs.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setMessages(msgs);
      const usrs = usersSnap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usrs);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (appointmentId, newStatus) => {
    try {
      await updateDoc(doc(db, 'appointments', appointmentId), {
        status: newStatus
      });
      fetchData();
    } catch (err) {
      console.error('Error updating appointment:', err);
    }
  };

  const deleteAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;
    try {
      await deleteDoc(doc(db, 'appointments', appointmentId));
      fetchData();
    } catch (err) {
      console.error('Error deleting appointment:', err);
    }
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

  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    if (timestamp?.toDate) {
      return timestamp.toDate().toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    }
    return 'N/A';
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

  const stats = {
    totalAppointments: appointments.length,
    pendingAppointments: appointments.filter(a => a.status === 'Pending').length,
    totalUsers: users.length,
    totalNotifications: notifications.length,
  };

  if (loading) {
    return (
      <div className={`min-h-screen pt-20 flex items-center justify-center ${
        darkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'
      }`}>
        <FaSpinner className="animate-spin text-4xl text-cyan-800" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-20 transition-colors ${
      darkMode ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">
            Admin{' '}
            <span className={darkMode ? 'text-cyan-300' : 'text-cyan-800'}>Dashboard</span>
          </h1>
          {isAdmin ? (
            <button
              onClick={() => navigate('/change-admin-code')}
              className="flex items-center space-x-2 px-4 py-2 bg-cyan-800 text-white rounded-lg hover:bg-cyan-700 transition-colors cursor-pointer"
            >
              <FaKey />
              <span>Change Admin Code</span>
            </button>
          ) : (
            <button
              onClick={() => navigate('/login', { state: { redirectToChangeCode: true } })}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
            >
              <FaKey />
              <span>Change Admin Code</span>
            </button>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className={`p-4 rounded-xl ${
            darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
          }`}>
            <FaCalendarCheck className={`text-2xl mb-2 ${darkMode ? 'text-cyan-300' : 'text-cyan-800'}`} />
            <div className="text-2xl font-bold">{stats.totalAppointments}</div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Appointments</div>
          </div>
          <div className={`p-4 rounded-xl ${
            darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
          }`}>
            <FaSpinner className={`text-2xl mb-2 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
            <div className="text-2xl font-bold">{stats.pendingAppointments}</div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Pending</div>
          </div>
          <div className={`p-4 rounded-xl ${
            darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
          }`}>
            <FaUsers className={`text-2xl mb-2 ${darkMode ? 'text-cyan-300' : 'text-cyan-800'}`} />
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Users</div>
          </div>
          <div className={`p-4 rounded-xl ${
            darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
          }`}>
            <FaBell className={`text-2xl mb-2 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
            <div className="text-2xl font-bold">{stats.totalNotifications}</div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Notifications</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8 border-b border-gray-700 pb-2">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-4 py-2 font-semibold transition-colors cursor-pointer ${
              activeTab === 'appointments'
                ? `border-b-2 ${darkMode ? 'border-cyan-300 text-cyan-300' : 'border-cyan-800 text-cyan-800'}`
                : darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Appointments
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 font-semibold transition-colors cursor-pointer ${
              activeTab === 'users'
                ? `border-b-2 ${darkMode ? 'border-cyan-300 text-cyan-300' : 'border-cyan-800 text-cyan-800'}`
                : darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Users
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`px-4 py-2 font-semibold transition-colors cursor-pointer ${
              activeTab === 'notifications'
                ? `border-b-2 ${darkMode ? 'border-cyan-300 text-cyan-300' : 'border-cyan-800 text-cyan-800'}`
                : darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Notifications {unreadCount > 0 && `(${unreadCount})`}
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`px-4 py-2 font-semibold transition-colors cursor-pointer ${
              activeTab === 'messages'
                ? `border-b-2 ${darkMode ? 'border-cyan-300 text-cyan-300' : 'border-cyan-800 text-cyan-800'}`
                : darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Messages {messages.length > 0 && `(${messages.length})`}
          </button>
        </div>

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="space-y-4">
            {appointments.length === 0 ? (
              <div className={`p-12 text-center rounded-xl ${
                darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
              }`}>
                <p className="text-gray-500">No appointments yet.</p>
              </div>
            ) : (
              appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className={`p-6 rounded-xl ${
                    darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-semibold mb-1">{appointment.userName || 'Unknown'}</p>
                      <p className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {appointment.email}
                      </p>
                      <p className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {formatDate(appointment.date)} - {appointment.time}
                      </p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <strong>Problem:</strong> {appointment.problem}
                      </p>
                      <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        Booked on: {formatTime(appointment.createdAt)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(appointment.status)}`}>
                        {appointment.status}
                      </span>
                      <div className="flex space-x-2">
                        {appointment.status === 'Pending' && (
                          <>
                            <button
                              onClick={() => updateAppointmentStatus(appointment.id, 'Approved')}
                              className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm cursor-pointer"
                            >
                              <FaCheckCircle />
                              <span>Approve</span>
                            </button>
                            <button
                              onClick={() => updateAppointmentStatus(appointment.id, 'Cancelled')}
                              className="flex items-center space-x-1 px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm cursor-pointer"
                            >
                              <FaTimesCircle />
                              <span>Cancel</span>
                            </button>
                          </>
                        )}
                        {appointment.status === 'Approved' && (
                          <button
                            onClick={() => updateAppointmentStatus(appointment.id, 'Completed')}
                            className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm cursor-pointer"
                          >
                            <FaCheckCircle />
                            <span>Mark Completed</span>
                          </button>
                        )}
                        <button
                          onClick={() => deleteAppointment(appointment.id)}
                          className="flex items-center space-x-1 px-3 py-1 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm cursor-pointer"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            {users.length === 0 ? (
              <div className={`p-12 text-center rounded-xl ${
                darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
              }`}>
                <p className="text-gray-500">No users yet.</p>
              </div>
            ) : (
              users.map((user) => (
                <div
                  key={user.id}
                  className={`p-4 rounded-xl ${
                    darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{user.name || 'Unknown'}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {user.email}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-cyan-100 text-cyan-800">
                        {user.role || 'patient'}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            {messages.length === 0 ? (
              <div className={`p-12 text-center rounded-xl ${
                darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
              }`}>
                <FaEnvelope className={`text-4xl mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
                <p className="text-gray-500">No messages yet.</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-6 rounded-xl ${
                    darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold">{msg.name}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {msg.email}
                      </p>
                    </div>
                    {msg.createdAt && msg.createdAt.toDate && (
                      <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        {msg.createdAt.toDate().toLocaleDateString('en-US', {
                          year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm font-medium mb-2 ${darkMode ? 'text-cyan-300' : 'text-cyan-800'}`}>
                    Subject: {msg.subject}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="mb-4 px-4 py-2 bg-cyan-800 text-white rounded-lg hover:bg-cyan-700 transition-colors text-sm cursor-pointer"
              >
                Mark All as Read
              </button>
            )}
            <div className="space-y-4">
              {notifications.length === 0 ? (
                <div className={`p-12 text-center rounded-xl ${
                  darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
                }`}>
                  <p className="text-gray-500">No notifications yet.</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => !notification.read && markAsRead(notification.id)}
                    className={`p-4 rounded-xl cursor-pointer transition-colors ${
                      darkMode
                        ? `${notification.read ? 'bg-[#1A1A2E]' : 'bg-cyan-900/20 border border-cyan-900/30'}`
                        : `${notification.read ? 'bg-white shadow-sm' : 'bg-cyan-50 border border-cyan-800'}`
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className={`font-semibold ${!notification.read ? (darkMode ? 'text-cyan-300' : 'text-cyan-800') : ''}`}>
                          {notification.patientName || 'New Booking'}
                        </p>
                        <p className={`text-sm mt-1 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          {notification.message}
                        </p>
                        {notification.appointmentDate && (
                          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                            {notification.appointmentDate} at {notification.appointmentTime}
                          </p>
                        )}
                      </div>
                      {!notification.read && (
                        <span className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0 mt-2"></span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}