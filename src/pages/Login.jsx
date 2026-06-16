import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FcGoogle } from 'react-icons/fc';
import { FaUserMd, FaEnvelope, FaLock, FaInfoCircle } from 'react-icons/fa';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [infoMessage, setInfoMessage] = useState('');
  const { loginWithGoogle, adminLogin, adminCodeVerified } = useAuth();
  const { darkMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.isAdminLogin || location.state?.redirectToChangeCode) {
      setIsAdminMode(true);
    }
    if (location.state?.fromAdminCode) {
      setInfoMessage('Admin code verified! Sign in below to access the admin dashboard.');
    }
  }, [location]);

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      // If coming from admin code verification, go to admin dashboard
      if (location.state?.fromAdminCode || adminCodeVerified) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError('Failed to sign in with Google. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    if (email !== 'headhead@gmail.com') {
      setError('Invalid admin credentials.');
      return;
    }
    try {
      setError('');
      setLoading(true);
      await adminLogin(email, password);
      // If redirected from "Change Admin Code" button, go there directly
      if (location.state?.redirectToChangeCode) {
        navigate('/change-admin-code');
      } else {
        navigate('/admin');
      }
    } catch (err) {
      setError('Invalid admin credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen pt-20 transition-colors ${
      darkMode ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-gray-900'
    }`}>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className={`w-full max-w-md p-8 rounded-xl opacity-0-init animate-fadeInUp ${
          darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-lg'
        }`}>
          <div className="text-center mb-8">
            <FaUserMd className={`text-4xl mx-auto mb-4 animate-float ${
              darkMode ? 'text-cyan-300' : 'text-cyan-800'
            }`} />
            <h1 className="text-2xl font-bold">
              {isAdminMode ? 'Admin Login' : 'Welcome to Medicare'}
            </h1>
            <p className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {isAdminMode ? 'Sign in with admin credentials' : 'Sign in to book your appointment'}
            </p>
          </div>

          {infoMessage && (
            <div className="mb-4 p-4 bg-cyan-100 text-cyan-800 rounded-lg text-sm flex items-center space-x-2">
              <FaInfoCircle className="flex-shrink-0" />
              <span>{infoMessage}</span>
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {!isAdminMode ? (
            <div className="space-y-4">
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className={`w-full flex items-center justify-center space-x-3 px-6 py-3 rounded-lg border-2 transition-all cursor-pointer ${
                  darkMode
                    ? 'border-gray-700 text-white hover:bg-gray-800'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                } disabled:opacity-50`}
              >
                <FcGoogle size={24} />
                <span>{loading ? 'Signing in...' : 'Continue with Google'}</span>
              </button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className={`w-full border-t ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className={`px-2 ${darkMode ? 'bg-[#1A1A2E] text-gray-400' : 'bg-white text-gray-500'}`}>
                    or
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsAdminMode(true)}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg bg-cyan-800 text-white hover:bg-cyan-700 transition-colors cursor-pointer"
              >
                <FaLock />
                <span>Am an Admin</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Admin Email</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                      darkMode
                        ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="Enter admin email"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                      darkMode
                        ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="Enter admin password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-cyan-800 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Signing in...' : 'Sign In as Admin'}
              </button>

              {!adminCodeVerified && (
                <div className="text-center mt-6">
                  <button
                    type="button"
                    onClick={() => setIsAdminMode(false)}
                    className={`text-sm transition-colors hover:underline cursor-pointer ${
                      darkMode ? 'text-cyan-300 hover:text-cyan-200' : 'text-cyan-800 hover:text-cyan-700'
                    }`}
                  >
                    ← Back to Patient Login
                  </button>
                </div>
              )}

            </form>
          )}
        </div>
      </div>
    </div>
  );
}