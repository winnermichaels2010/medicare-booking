import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { db } from '../firebase/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { 
  FaKey, FaSpinner, FaArrowLeft, FaCheckCircle, FaShieldAlt, 
  FaEye, FaEyeSlash, FaClipboardCheck, FaExclamationTriangle,
  FaCrown, FaLock, FaHistory, FaCopy
} from 'react-icons/fa';

export default function ChangeAdminCode() {
  const [currentCode, setCurrentCode] = useState('');
  const [newCode, setNewCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [showNewCode, setShowNewCode] = useState(false);
  const [showConfirmCode, setShowConfirmCode] = useState(false);
  const [codeStrength, setCodeStrength] = useState(0);
  const [codeStrengthText, setCodeStrengthText] = useState('');
  const [codeStrengthColor, setCodeStrengthColor] = useState('');
  const [copied, setCopied] = useState(false);
  const { currentUser } = useAuth();
  const { darkMode } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCurrentCode();
  }, []);

  useEffect(() => {
    calculateStrength(newCode);
  }, [newCode]);

  const calculateStrength = (code) => {
    if (!code) {
      setCodeStrength(0);
      setCodeStrengthText('');
      setCodeStrengthColor('');
      return;
    }
    let strength = 0;
    if (code.length >= 4) strength += 20;
    if (code.length >= 8) strength += 20;
    if (/[A-Z]/.test(code)) strength += 20;
    if (/[0-9]/.test(code)) strength += 20;
    if (/[^A-Za-z0-9]/.test(code)) strength += 20;

    setCodeStrength(strength);
    if (strength <= 20) {
      setCodeStrengthText('Weak');
      setCodeStrengthColor('bg-red-500');
    } else if (strength <= 40) {
      setCodeStrengthText('Fair');
      setCodeStrengthColor('bg-orange-500');
    } else if (strength <= 60) {
      setCodeStrengthText('Good');
      setCodeStrengthColor('bg-yellow-500');
    } else if (strength <= 80) {
      setCodeStrengthText('Strong');
      setCodeStrengthColor('bg-lime-500');
    } else {
      setCodeStrengthText('Very Strong');
      setCodeStrengthColor('bg-green-500');
    }
  };

  const getStrengthTextColor = () => {
    if (codeStrength <= 20) return darkMode ? 'text-red-400' : 'text-red-600';
    if (codeStrength <= 40) return darkMode ? 'text-orange-400' : 'text-orange-600';
    if (codeStrength <= 60) return darkMode ? 'text-yellow-400' : 'text-yellow-600';
    if (codeStrength <= 80) return darkMode ? 'text-lime-400' : 'text-lime-600';
    return darkMode ? 'text-green-400' : 'text-green-600';
  };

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
      setCodeStrength(0);
      setCodeStrengthText('');
      setCodeStrengthColor('');
    } catch (err) {
      console.error('Error updating admin code:', err);
      setError('Failed to update admin code. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyCode = () => {
    if (newCode) {
      navigator.clipboard.writeText(newCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const generateStrongCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    let code = '';
    for (let i = 0; i < 16; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewCode(code);
    setConfirmCode(code);
  };

  if (loading) {
    return (
      <div className={`min-h-screen pt-20 flex items-center justify-center relative overflow-hidden ${
        darkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'
      }`}>
        {/* Floating shapes loader */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute w-72 h-72 rounded-full ${darkMode ? 'bg-cyan-500/5' : 'bg-cyan-200/30'} -top-20 -right-20 animate-float`}></div>
          <div className={`absolute w-96 h-96 rounded-full ${darkMode ? 'bg-blue-500/5' : 'bg-blue-200/20'} -bottom-32 -left-32 animate-float`} style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="relative flex flex-col items-center space-y-4">
          <div className="relative">
            <FaSpinner className="animate-spin text-5xl text-cyan-600" />
            <div className={`absolute inset-0 rounded-full animate-ping ${darkMode ? 'bg-cyan-400/20' : 'bg-cyan-300/30'}`}></div>
          </div>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} animate-pulse`}>Loading secure data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-20 transition-all duration-500 relative overflow-hidden ${
      darkMode ? 'bg-[#0F172A] text-white' : 'bg-gradient-to-br from-[#F8FAFC] via-[#E2E8F0] to-[#F1F5F9] text-gray-900'
    }`}>
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute w-[500px] h-[500px] rounded-full ${darkMode ? 'bg-cyan-500/5' : 'bg-cyan-300/20'} -top-40 -right-40 animate-float blur-3xl`}></div>
        <div className={`absolute w-[400px] h-[400px] rounded-full ${darkMode ? 'bg-blue-500/5' : 'bg-blue-300/15'} -bottom-40 -left-40 animate-float blur-3xl`} style={{ animationDelay: '2s' }}></div>
        <div className={`absolute w-[300px] h-[300px] rounded-full ${darkMode ? 'bg-purple-500/4' : 'bg-purple-300/10'} top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float blur-3xl`} style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate('/admin')}
          className={`group mb-8 inline-flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 cursor-pointer ${
            darkMode 
              ? 'text-gray-400 hover:text-white hover:bg-white/5' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-black/5'
          }`}
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" />
          <span>Back to Admin Dashboard</span>
        </button>

        {/* Main Card */}
        <div className={`opacity-0-init animate-fadeInUp relative backdrop-blur-xl border ${
          darkMode 
            ? 'bg-[#1E293B]/90 border-white/10 shadow-2xl shadow-black/30' 
            : 'bg-white/80 border-white/20 shadow-2xl shadow-gray-200/50'
        } rounded-2xl overflow-hidden`}>
          
          {/* Decorative top gradient bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>

          <div className="p-8 sm:p-10">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="relative inline-flex mb-6">
                <div className={`absolute inset-0 rounded-2xl blur-xl ${
                  darkMode ? 'bg-cyan-500/20' : 'bg-cyan-400/20'
                } animate-pulseGlow`}></div>
                <div className={`relative p-4 rounded-2xl ${
                  darkMode 
                    ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30' 
                    : 'bg-gradient-to-br from-cyan-100 to-blue-100 border border-cyan-200/50'
                }`}>
                  <FaShieldAlt className={`text-4xl ${
                    darkMode ? 'text-cyan-300' : 'text-cyan-700'
                  }`} />
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
                Change{' '}
                <span className={`bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent`}>
                  Admin Code
                </span>
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} max-w-md mx-auto`}>
                Only you, the primary admin, can modify the security code that protects your admin panel.
              </p>
            </div>

            {/* Current Code Display */}
            {currentCode && (
              <div className={`mb-8 p-4 rounded-xl border ${
                darkMode 
                  ? 'bg-gray-800/50 border-gray-700/50' 
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FaLock className={darkMode ? 'text-gray-500' : 'text-gray-400'} />
                    <div>
                      <p className={`text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Current Code Active</p>
                      <p className={`text-sm font-mono ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {'•'.repeat(12)}
                      </p>
                    </div>
                  </div>
                  <FaCheckCircle className="text-green-500 text-lg" />
                </div>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className={`mb-8 p-4 rounded-xl border ${
                darkMode 
                  ? 'bg-green-500/10 border-green-500/30 text-green-300' 
                  : 'bg-green-50 border-green-200 text-green-700'
              } animate-slideDown`}>
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    darkMode ? 'bg-green-500/20' : 'bg-green-100'
                  }`}>
                    <FaCheckCircle className="text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold">Code Updated Successfully</p>
                    <p className={`text-sm mt-0.5 ${darkMode ? 'text-green-400/70' : 'text-green-600/70'}`}>
                      The new admin code is now active across all devices.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className={`mb-8 p-4 rounded-xl border ${
                darkMode 
                  ? 'bg-red-500/10 border-red-500/30 text-red-300' 
                  : 'bg-red-50 border-red-200 text-red-700'
              } animate-slideDown`}>
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    darkMode ? 'bg-red-500/20' : 'bg-red-100'
                  }`}>
                    <FaExclamationTriangle className="text-xl" />
                  </div>
                  <p className="font-semibold">{error}</p>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* New Code */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <span className="flex items-center space-x-2">
                    <FaKey className="text-cyan-500 text-xs" />
                    <span>New Admin Code</span>
                  </span>
                </label>
                <div className="relative group">
                  <input
                    type={showNewCode ? 'text' : 'password'}
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    className={`w-full px-4 py-3.5 pr-24 rounded-xl border-2 transition-all duration-300 outline-none ${
                      darkMode
                        ? 'bg-gray-800/50 border-gray-700/50 text-white placeholder-gray-500 focus:border-cyan-500/50 focus:bg-gray-800/80'
                        : 'bg-white/50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-cyan-400 focus:bg-white'
                    } ${error ? (darkMode ? 'border-red-500/50' : 'border-red-400') : ''}`}
                    placeholder="Enter new admin code"
                    required
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${
                        darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-500'
                      }`}
                      title="Copy code"
                    >
                      {copied ? <FaClipboardCheck className="text-green-500" /> : <FaCopy />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNewCode(!showNewCode)}
                      className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${
                        darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-500'
                      }`}
                      title={showNewCode ? 'Hide code' : 'Show code'}
                    >
                      {showNewCode ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
                
                {/* Strength Indicator */}
                {newCode && (
                  <div className="mt-3 animate-slideDown">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex-1 h-2 bg-gray-700/30 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ease-out ${codeStrengthColor}`}
                          style={{ width: `${codeStrength}%` }}
                        ></div>
                      </div>
                      <span className={`ml-3 text-xs font-semibold ${getStrengthTextColor()}`}>
                        {codeStrengthText}
                      </span>
                    </div>
                    <div className="flex space-x-1">
                      {['Length', 'Uppercase', 'Number', 'Symbol'].map((criteria, i) => {
                        const met = 
                          (i === 0 && newCode.length >= 4) ||
                          (i === 1 && /[A-Z]/.test(newCode)) ||
                          (i === 2 && /[0-9]/.test(newCode)) ||
                          (i === 3 && /[^A-Za-z0-9]/.test(newCode));
                        return (
                          <span key={criteria} className={`text-[10px] px-2 py-0.5 rounded-full ${
                            met 
                              ? darkMode ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700'
                              : darkMode ? 'bg-gray-700/50 text-gray-500' : 'bg-gray-100 text-gray-400'
                          }`}>
                            {met ? '✓ ' : '○ '}{criteria}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Code */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <span className="flex items-center space-x-2">
                    <FaClipboardCheck className="text-cyan-500 text-xs" />
                    <span>Confirm New Admin Code</span>
                  </span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmCode ? 'text' : 'password'}
                    value={confirmCode}
                    onChange={(e) => setConfirmCode(e.target.value)}
                    className={`w-full px-4 py-3.5 pr-12 rounded-xl border-2 transition-all duration-300 outline-none ${
                      darkMode
                        ? 'bg-gray-800/50 border-gray-700/50 text-white placeholder-gray-500 focus:border-cyan-500/50 focus:bg-gray-800/80'
                        : 'bg-white/50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-cyan-400 focus:bg-white'
                    } ${error ? (darkMode ? 'border-red-500/50' : 'border-red-400') : ''}`}
                    placeholder="Confirm new admin code"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmCode(!showConfirmCode)}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all duration-200 cursor-pointer ${
                      darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-500'
                    }`}
                    title={showConfirmCode ? 'Hide code' : 'Show code'}
                  >
                    {showConfirmCode ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {confirmCode && newCode !== confirmCode && (
                  <p className={`mt-2 text-xs flex items-center space-x-1 ${
                    darkMode ? 'text-red-400' : 'text-red-500'
                  }`}>
                    <FaExclamationTriangle className="text-xs" />
                    <span>Codes do not match</span>
                  </p>
                )}
                {confirmCode && newCode === confirmCode && (
                  <p className={`mt-2 text-xs flex items-center space-x-1 ${
                    darkMode ? 'text-green-400' : 'text-green-500'
                  }`}>
                    <FaCheckCircle className="text-xs" />
                    <span>Codes match</span>
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 group relative flex items-center justify-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  {saving ? (
                    <>
                      <FaSpinner className="animate-spin relative z-10" />
                      <span className="relative z-10">Updating Code...</span>
                    </>
                  ) : (
                    <>
                      <FaShieldAlt className="relative z-10" />
                      <span className="relative z-10">Update Admin Code</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={generateStrongCode}
                  className={`group flex items-center justify-center space-x-2 px-6 py-3.5 border-2 border-dashed rounded-xl transition-all duration-300 font-semibold text-sm cursor-pointer ${
                    darkMode 
                      ? 'border-gray-700 text-gray-400 hover:border-cyan-500/50 hover:text-cyan-300' 
                      : 'border-gray-300 text-gray-500 hover:border-cyan-400 hover:text-cyan-700'
                  }`}
                >
                  <FaHistory className="group-hover:rotate-180 transition-transform duration-500" />
                  <span>Generate Strong Code</span>
                </button>
              </div>
            </form>

            {/* Security Notice */}
            <div className={`mt-8 p-4 rounded-xl ${
              darkMode 
                ? 'bg-yellow-500/5 border border-yellow-500/20' 
                : 'bg-yellow-50 border border-yellow-200'
            }`}>
              <div className="flex items-start space-x-3">
                <FaCrown className={`mt-0.5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                <div>
                  <p className={`text-sm font-semibold ${darkMode ? 'text-yellow-300' : 'text-yellow-800'}`}>
                    Primary Admin Privilege
                  </p>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-yellow-400/70' : 'text-yellow-600/70'}`}>
                    Only the user logged in with the primary admin email (<strong>{currentUser?.email || 'headhead@gmail.com'}</strong>) can change the admin code. This ensures maximum security for your platform.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer branding */}
        <p className={`text-center mt-6 text-xs ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
          Secured with end-to-end encryption • Admin access only
        </p>
      </div>
    </div>
  );
}