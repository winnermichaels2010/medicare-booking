import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { HiMenu, HiX, HiSun, HiMoon } from 'react-icons/hi';
import { FaUserMd } from 'react-icons/fa';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showAdminInput, setShowAdminInput] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [adminCodeError, setAdminCodeError] = useState('');
  const [adminCodeLoading, setAdminCodeLoading] = useState(false);
  const { currentUser, userData, isAdmin, adminCodeVerified, verifyAdminCode, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const adminInputRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const hamburgerBtnRef = useRef(null);
  const adminBtnRef = useRef(null);

  // Close mobile menu on scroll or click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleScroll = () => {
      setIsOpen(false);
    };

    const handleClickOutside = (e) => {
      // Ignore clicks on the hamburger button itself
      if (hamburgerBtnRef.current && hamburgerBtnRef.current.contains(e.target)) return;
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Use mousedown to fire before click events
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close admin input when clicking outside
  useEffect(() => {
    if (!showAdminInput) return;

    const handleClickOutsideAdminInput = (e) => {
      // Ignore clicks on the "Enter Admin Code" button itself
      if (adminBtnRef.current && adminBtnRef.current.contains(e.target)) return;
      if (adminInputRef.current && !adminInputRef.current.contains(e.target)) {
        setShowAdminInput(false);
        setAdminCode('');
        setAdminCodeError('');
      }
    };

    document.addEventListener('mousedown', handleClickOutsideAdminInput);

    return () => {
      document.removeEventListener('mousedown', handleClickOutsideAdminInput);
    };
  }, [showAdminInput]);

  // Close mobile menu when admin input opens
  useEffect(() => {
    if (showAdminInput) setIsOpen(false);
  }, [showAdminInput]);

  // Close admin input when mobile menu opens
  useEffect(() => {
    if (isOpen) setShowAdminInput(false);
  }, [isOpen]);

  const handleAdminCodeSubmit = async (e) => {
    e.preventDefault();
    setAdminCodeLoading(true);
    setAdminCodeError('');
    const isValid = await verifyAdminCode(adminCode);
    setAdminCodeLoading(false);
    if (isValid) {
      setShowAdminInput(false);
      setAdminCode('');
      setAdminCodeError('');
      // If not logged in, redirect to login first so Firestore queries work
      if (!currentUser) {
        navigate('/login', { state: { fromAdminCode: true } });
      } else {
        navigate('/admin');
      }
    } else {
      setAdminCodeError('Invalid admin code. Please try again.');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // When admin is active (verified via code OR email/password), hide non-admin links
  const isAdminActive = isAdmin || adminCodeVerified;

  const navLinks = [];

  // Only show Home link when user is NOT logged in and NOT in admin mode
  if (!currentUser && !isAdminActive) {
    navLinks.push({ name: 'Home', path: '/' });
  }

  if (!isAdminActive) {
    navLinks.push({ name: 'About', path: '/about' });
    navLinks.push({ name: 'Contact', path: '/contact' });
  }

  if (isAdminActive) {
    navLinks.push({ name: 'Admin Dashboard', path: '/admin' });
    navLinks.push({ name: 'Manage Slots', path: '/manage-slots' });
    if (currentUser && (isAdmin || adminCodeVerified)) {
      navLinks.push({ name: 'Change Code', path: '/change-admin-code' });
    }
  } else if (currentUser) {
    navLinks.push({ name: 'Book Appointment', path: '/book-appointment' });
    navLinks.push({ name: 'Dashboard', path: '/dashboard' });
  } else {
    navLinks.push({ name: 'Login', path: '/login' });
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors animate-slideDown ${
      darkMode ? 'bg-[#0F172A] border-b border-cyan-900/30' : 'bg-white shadow-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - no longer links to home */}
          <div className="flex items-center space-x-2 cursor-pointer">
            <FaUserMd className={`text-2xl ${darkMode ? 'text-cyan-300' : 'text-cyan-800'}`} />
            <span className={`text-xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              Medicare Booking
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative transition-colors cursor-pointer nav-link-hover ${
                    isActive
                      ? darkMode
                        ? 'text-cyan-300 font-semibold border-b-2 border-cyan-300'
                        : 'text-cyan-800 font-semibold border-b-2 border-cyan-800'
                      : darkMode
                        ? 'text-gray-300 hover:text-cyan-300'
                        : 'text-gray-600 hover:text-cyan-800'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {darkMode ? <HiSun size={20} /> : <HiMoon size={20} />}
            </button>

            {/* Admin Button - only show when no user is logged in AND admin is not active */}
            {!currentUser && !adminCodeVerified && (
              <button
                ref={adminBtnRef}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAdminInput(!showAdminInput);
                }}
                className={`px-4 py-2 rounded-lg transition-colors cursor-pointer ${
                  darkMode
                    ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 shadow-md'
                }`}
              >
                Enter Admin Code
              </button>
            )}

            {/* User & Logout on Desktop */}
            {currentUser && !isAdminActive && (
              <div className="flex items-center space-x-4">
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {userData?.name || currentUser.displayName}
                </span>
                <button
                  onClick={handleLogout}
                  className={`px-4 py-2 rounded-lg transition-colors cursor-pointer logout-btn ${
                    darkMode
                      ? 'bg-red-600 text-white hover:bg-red-500'
                      : 'bg-red-500 text-white hover:bg-red-600'
                  }`}
                >
                  Logout
                </button>
              </div>
            )}

            {/* Admin Logout on Desktop */}
            {isAdminActive && (
              <div className="flex items-center space-x-4">
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {currentUser
                    ? (userData?.name || currentUser.displayName || 'Admin')
                    : 'Admin (Code)'}
                </span>
                <button
                  onClick={handleLogout}
                  className={`px-4 py-2 rounded-lg transition-colors cursor-pointer logout-btn ${
                    darkMode
                      ? 'bg-red-600 text-white hover:bg-red-500'
                      : 'bg-red-500 text-white hover:bg-red-600'
                  }`}
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-gray-800 text-yellow-400'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {darkMode ? <HiSun size={20} /> : <HiMoon size={20} />}
            </button>
            <button
              ref={hamburgerBtnRef}
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(!isOpen);
              }}
              className={`p-2 rounded-lg cursor-pointer ${darkMode ? 'text-white' : 'text-gray-600'}`}
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Admin Code Input Area */}
        {showAdminInput && (
          <div
            ref={adminInputRef}
            className={`pb-4 px-4 -mx-4 sm:px-0 sm:-mx-0 rounded-b-lg ${
              darkMode
                ? 'bg-[#151A2E] border border-cyan-900/30'
                : 'bg-gray-50 border border-gray-200 shadow-inner'
            }`}
          >
            <form onSubmit={handleAdminCodeSubmit} className="flex flex-col sm:flex-row gap-2 pt-3">
              <input
                type="password"
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                placeholder="Enter the Admin Code if you're an admin"
                className={`flex-1 px-4 py-2 rounded-lg border ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={adminCodeLoading}
                  className="flex-1 sm:flex-none px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-600 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {adminCodeLoading ? 'Verifying...' : 'Submit'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAdminInput(false);
                    setAdminCode('');
                    setAdminCodeError('');
                  }}
                  className="flex-1 sm:flex-none px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
            {adminCodeError && (
              <p className="mt-2 text-red-500 text-sm">{adminCodeError}</p>
            )}
          </div>
        )}

        {/* Mobile Menu */}
        {isOpen && (
          <div
            ref={mobileMenuRef}
            className={`md:hidden pb-4 ${
              darkMode
                ? 'bg-[#0F172A] border-t border-cyan-900/30'
                : 'bg-white border-t border-gray-200'
            }`}
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 px-4 transition-colors cursor-pointer ${
                    isActive
                      ? darkMode
                        ? 'text-cyan-300 font-semibold bg-cyan-900/20'
                        : 'text-cyan-800 font-semibold bg-cyan-50'
                      : darkMode
                        ? 'text-gray-300 hover:text-cyan-300'
                        : 'text-gray-600 hover:text-cyan-800'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Mobile Enter Admin Code button */}
            {!currentUser && !isAdminActive && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAdminInput(!showAdminInput);
                  setIsOpen(false);
                }}
                className={`block w-full text-left py-2 px-4 transition-colors cursor-pointer admin-code-mobile-btn ${
                  darkMode
                    ? 'text-cyan-300 hover:text-cyan-200 bg-cyan-900/20'
                    : 'text-cyan-800 hover:text-cyan-900 bg-cyan-50'
                }`}
              >
                Enter Admin Code
              </button>
            )}

            {/* Mobile Logout button */}
            {(isAdminActive || currentUser) && (
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className={`block w-full text-left py-2 px-4 transition-colors cursor-pointer logout-mobile-btn ${
                  darkMode
                    ? 'text-white bg-red-600 hover:bg-red-500'
                    : 'text-white bg-red-500 hover:bg-red-600'
                }`}
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}