import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { FaUserMd, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  const { darkMode } = useTheme();

  return (
    <footer className={`transition-colors ${
      darkMode ? 'bg-[#0F172A] border-t border-purple-900/30' : 'bg-gray-50 border-t border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaUserMd className={`text-2xl ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
              <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                Medicare Booking
              </span>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Your trusted platform for booking hospital appointments online. 
              We make healthcare accessible and convenient.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Contact', 'Book Appointment'].map((link) => (
                <li key={link}>
                  <Link
                    to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`}
                    className={`text-sm transition-colors ${
                      darkMode ? 'text-gray-400 hover:text-cyan-400' : 'text-gray-600 hover:text-cyan-600'
                    }`}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Contact Info
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <FaPhone className={`text-sm ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  +1 (555) 123-4567
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <FaEnvelope className={`text-sm ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  contact@medicarebooking.com
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <FaMapMarkerAlt className={`text-sm mt-0.5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  123 Healthcare Ave, Medical District, NY 10001
                </span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Working Hours
            </h3>
            <ul className="space-y-2">
              <li className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Mon - Fri: 8:00 AM - 8:00 PM
              </li>
              <li className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Saturday: 9:00 AM - 5:00 PM
              </li>
              <li className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Sunday: Closed
              </li>
            </ul>
          </div>
        </div>

        <div className={`mt-8 pt-8 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
          <p className={`text-center text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            &copy; {new Date().getFullYear()} Medicare Booking. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}