import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { db } from '../firebase/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { FaKey, FaSpinner, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

export default function ChangeAdminCode() {
  const [currentCode, setCurrentCode] = useState('');
  const [newCode, setNewCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const { currentUser, isAdmin } = useAuth();
  const { darkMode } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCurrentCode();
  }, []);

  const fetchCurrentCode = async () => {
    try {
      const docRef = doc(db, 'settings', 'adminCode');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setCurrentCode(docSnap.data().code);
      }
    } catch (err) {
      console.error('Error fetching admin code:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!newCode.trim()) {
      setError('New admin code is required.');
      return;
    }
    if (newCode.trim().length < 4) {
      setError('Admin code must be at least 4 characters.');
      return;
    }
    if (newCode !== confirmCode) {
      setError('New code and confirm code do not match.');
      return;
    }

    setSaving(true);
    try {
      const docRef = doc(db, 'settings', 'adminCode');
      await setDoc(docRef, { code: newCode.trim() });

      // Save to localStorage so "Am an Admin" button in Navbar works with the new code
      localStorage.setItem('adminCustomCode', newCode.trim());

      setCurrentCode(newCode.trim());
      setSuccess('Admin code has been updated successfully!');
      setNewCode('');
      setConfirmCode('');
    } catch (err) {
      console.error('Error updating admin code:', err);
      setError('Failed to update admin code. Please try again.');
    } finally {
      setSaving(false);
    }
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
      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <button
          onClick={() => navigate('/admin')}
          className={`flex items-center space-x-2 mb-8 transition-colors cursor-pointer ${
            darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <FaArrowLeft />
          <span>Back to Admin Dashboard</span>
        </button>

        <div className={`p-8 rounded-xl ${
          darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-lg'
        }`}>
          <div className="text-center mb-8">
            <FaKey className={`text-4xl mx-auto mb-4 ${
              darkMode ? 'text-cyan-300' : 'text-cyan-800'
            }`} />
            <h1 className="text-2xl font-bold">
              Change{' '}
              <span className={darkMode ? 'text-cyan-300' : 'text-cyan-800'}>Admin Code</span>
            </h1>
            <p className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              An admin code is currently set. Enter a new code below to change it.
            </p>
          </div>

          {success && (
            <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg flex items-center space-x-2">
              <FaCheckCircle />
              <span>{success}</span>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">New Admin Code</label>
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
                placeholder="Enter new admin code"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Confirm New Admin Code</label>
              <input
                type="text"
                value={confirmCode}
                onChange={(e) => setConfirmCode(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
                placeholder="Confirm new admin code"
                required
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-cyan-800 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold disabled:opacity-50 cursor-pointer"
            >
              {saving ? (
                <>
                  <FaSpinner className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <FaKey />
                  <span>Update Admin Code</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}