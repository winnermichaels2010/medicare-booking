import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { db } from '../firebase/firebase';
import { collection, addDoc, query, where, getDocs, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { FaCalendarCheck, FaSpinner } from 'react-icons/fa';

export default function BookAppointment() {
  const [problem, setProblem] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const { currentUser, userData } = useAuth();
  const { darkMode } = useTheme();
  const { addNotification } = useNotifications();

  useEffect(() => {
    fetchAvailableSlots();
  }, []);

  const fetchAvailableSlots = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'availableSlots'),
        where('booked', '==', false)
      );
      const snapshot = await getDocs(q);
      const slots = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      // Sort by date then time
      slots.sort((a, b) => {
        if (a.date < b.date) return -1;
        if (a.date > b.date) return 1;
        return a.time.localeCompare(b.time);
      });
      setAvailableSlots(slots);
    } catch (err) {
      console.error('Error fetching slots:', err);
      setError('Failed to load available slots.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!problem.trim()) {
      setError('Please describe your problem.');
      return;
    }
    if (!selectedSlot) {
      setError('Please select an appointment time.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const slot = availableSlots.find(s => s.id === selectedSlot);

      // Check if user already has a booking at this time
      const existingQuery = query(
        collection(db, 'appointments'),
        where('userId', '==', currentUser.uid),
        where('date', '==', slot.date),
        where('time', '==', slot.time)
      );
      const existingSnap = await getDocs(existingQuery);
      if (!existingSnap.empty) {
        setError('You already have an appointment booked for this time slot.');
        setSubmitting(false);
        return;
      }

      // Create appointment
      await addDoc(collection(db, 'appointments'), {
        userId: currentUser.uid,
        userName: userData?.name || currentUser.displayName,
        email: currentUser.email,
        problem: problem.trim(),
        date: slot.date,
        time: slot.time,
        status: 'Pending',
        createdAt: serverTimestamp(),
      });

      // Mark slot as booked
      await updateDoc(doc(db, 'availableSlots', selectedSlot), { booked: true });

      // Add notification
      await addNotification(
        `${userData?.name || currentUser.displayName} booked an appointment on ${slot.date} at ${slot.time}`,
        userData?.name || currentUser.displayName,
        slot.date,
        slot.time
      );

      setSuccess(`Appointment booked successfully for ${slot.date} at ${slot.time}!`);
      setProblem('');
      setSelectedSlot('');
      fetchAvailableSlots();
    } catch (err) {
      console.error('Booking error:', err);
      setError('Failed to book appointment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', options);
  };

  return (
    <div className={`min-h-screen pt-20 transition-colors ${
      darkMode ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-gray-900'
    }`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <FaCalendarCheck className={`text-4xl mx-auto mb-4 ${
            darkMode ? 'text-cyan-400' : 'text-cyan-600'
          }`} />
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Book an{' '}
            <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>Appointment</span>
          </h1>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Fill in the details below to schedule your appointment
          </p>
        </div>

        <div className={`p-8 rounded-xl ${
          darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-lg'
        }`}>
          {success && (
            <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
              {success}
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <FaSpinner className="animate-spin text-3xl text-cyan-600" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Problem Description */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Describe Your Problem
                </label>
                <textarea
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  rows="4"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                  placeholder="Describe your problem or reason for the appointment"
                  required
                />
              </div>

              {/* Available Slots */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Available Time Slots
                </label>
                {availableSlots.length === 0 ? (
                  <p className="text-gray-500 italic">
                    No appointment slots available at the moment.
                  </p>
                ) : (
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      darkMode
                        ? 'bg-gray-800 border-gray-700 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                    required
                  >
                    <option value="">Select a time slot</option>
                    {availableSlots.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {formatDate(slot.date)} - {slot.time}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {availableSlots.length > 0 && (
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>Booking...</span>
                    </>
                  ) : (
                    <>
                      <FaCalendarCheck />
                      <span>Book Appointment</span>
                    </>
                  )}
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}