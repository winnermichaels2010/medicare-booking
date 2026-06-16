import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { db } from '../firebase/firebase';
import { collection, query, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { FaCalendarPlus, FaTrash, FaSpinner, FaCalendarAlt, FaClock, FaMagic } from 'react-icons/fa';

const TIME_SLOTS = ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00'];

// Get current date in Nigeria (UTC+1)
function getNigeriaDate() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const nigeriaTime = new Date(utc + 3600000);
  return nigeriaTime.toISOString().split('T')[0];
}

export default function ManageSlots() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [autoDays, setAutoDays] = useState(7);
  const [autoGenerating, setAutoGenerating] = useState(false);
  const { darkMode } = useTheme();

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'availableSlots'));
      const snapshot = await getDocs(q);
      const slotsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      slotsData.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
      setSlots(slotsData);
    } catch (err) {
      console.error('Error fetching slots:', err);
      setError(`Failed to load slots: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSlot = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!date || !time) {
      setError('Please select both date and time.');
      return;
    }

    // Check if slot already exists
    const exists = slots.some(s => s.date === date && s.time === time);
    if (exists) {
      setError('A slot with this date and time already exists.');
      return;
    }

    setAdding(true);
    try {
      await addDoc(collection(db, 'availableSlots'), {
        date,
        time,
        booked: false,
      });
      setSuccess(`Slot added: ${formatDate(date)} at ${time}`);
      setTime('');
      fetchSlots();
    } catch (err) {
      console.error('Error adding slot:', err);
      setError(`Failed to add slot: ${err.message}`);
    } finally {
      setAdding(false);
    }
  };

  const handleAutoGenerate = async () => {
    setError('');
    setSuccess('');
    setAutoGenerating(true);

    const today = getNigeriaDate();
    const existingKeys = new Set(slots.map(s => `${s.date}-${s.time}`));
    let added = 0;
    let skipped = 0;

    try {
      for (let day = 0; day < autoDays; day++) {
        const currentDate = new Date(today);
        currentDate.setDate(currentDate.getDate() + day);
        const dateStr = currentDate.toISOString().split('T')[0];

        for (const timeSlot of TIME_SLOTS) {
          const key = `${dateStr}-${timeSlot}`;
          if (existingKeys.has(key)) {
            skipped++;
            continue;
          }

          await addDoc(collection(db, 'availableSlots'), {
            date: dateStr,
            time: timeSlot,
            booked: false,
          });
          added++;
        }
      }

      setSuccess(`Auto-generation complete! Added ${added} new slot(s). ${skipped} already existed.`);
      fetchSlots();
    } catch (err) {
      console.error('Error auto-generating slots:', err);
      setError(`Auto-generation failed: ${err.message}`);
    } finally {
      setAutoGenerating(false);
    }
  };

  const handleDeleteSlot = async (slotId) => {
    if (!window.confirm('Are you sure you want to delete this slot?')) return;
    try {
      await deleteDoc(doc(db, 'availableSlots', slotId));
      fetchSlots();
    } catch (err) {
      console.error('Error deleting slot:', err);
    }
  };

  const formatDate = (dateStr) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', options);
  };

  const todayStr = getNigeriaDate();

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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold mb-8">
          Manage{' '}
          <span className={darkMode ? 'text-cyan-300' : 'text-cyan-800'}>Appointment Slots</span>
        </h1>

        {/* Error/Success messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg text-sm">{success}</div>
        )}

        {/* Auto-Generate Slots */}
        <div className={`p-6 rounded-xl mb-8 ${
          darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
        }`}>
          <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <FaMagic className={darkMode ? 'text-cyan-300' : 'text-cyan-800'} />
            <span>Auto-Generate Slots</span>
          </h2>
          <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Automatically create slots from today (Nigerian time) for the next N days. 
            Times: 7:00 AM, 9:00 AM, 11:00 AM, 1:00 PM, 3:00 PM, 5:00 PM (2-hour gaps).
            Existing slots will be skipped.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            <div className="w-full sm:w-32">
              <label className="block text-sm font-medium mb-1">Number of Days</label>
              <input
                type="number"
                value={autoDays}
                onChange={(e) => setAutoDays(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                max="90"
                className={`w-full px-4 py-2 rounded-lg border ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>
            <button
              onClick={handleAutoGenerate}
              disabled={autoGenerating}
              className="px-6 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-600 transition-colors font-semibold disabled:opacity-50 cursor-pointer flex items-center space-x-2"
            >
              {autoGenerating ? (
                <><FaSpinner className="animate-spin" /><span>Generating...</span></>
              ) : (
                <><FaMagic /><span>Generate Slots</span></>
              )}
            </button>
          </div>
        </div>

        {/* Add Single Slot */}
        <div className={`p-6 rounded-xl mb-8 ${
          darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
        }`}>
          <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <FaCalendarPlus className={darkMode ? 'text-cyan-300' : 'text-cyan-800'} />
            <span>Add Single Slot</span>
          </h2>

          <form onSubmit={handleAddSlot} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={todayStr}
                className={`w-full px-4 py-2 rounded-lg border ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Time</label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={`w-full px-4 py-2 rounded-lg border ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              >
                <option value="">Select a time slot</option>
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>
                    {parseInt(t) > 12 ? `${parseInt(t) - 12}:00 PM` : `${parseInt(t)}:00 AM`}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={adding}
                className="px-6 py-2 bg-cyan-800 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold disabled:opacity-50 cursor-pointer"
              >
                {adding ? 'Adding...' : 'Add Slot'}
              </button>
            </div>
          </form>
        </div>

        {/* Slots List */}
        <div className={`p-6 rounded-xl ${
          darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-md'
        }`}>
          <h2 className="text-xl font-semibold mb-4">All Slots</h2>

          {slots.length === 0 ? (
            <div className="p-8 text-center">
              <FaCalendarAlt className={`text-4xl mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
              <p className="text-gray-500">No slots have been created yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {slots.map((slot) => (
                <div
                  key={slot.id}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    darkMode
                      ? 'bg-[#0F172A]'
                      : 'bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-lg ${
                      slot.booked
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-600'
                    }`}>
                      <FaCalendarAlt />
                    </div>
                    <div>
                      <p className="font-semibold">{formatDate(slot.date)}</p>
                      <div className="flex items-center space-x-2 text-sm">
                        <FaClock className={darkMode ? 'text-gray-400' : 'text-gray-500'} />
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                          {slot.time}
                        </span>
                        <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                          slot.booked
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {slot.booked ? 'Booked' : 'Available'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteSlot(slot.id)}
                    className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                    title="Delete slot"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}