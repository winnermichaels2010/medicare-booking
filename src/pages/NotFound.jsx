import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { FaExclamationTriangle } from 'react-icons/fa';

export default function NotFound() {
  const { darkMode } = useTheme();

  return (
    <div className={`min-h-screen pt-20 transition-colors ${
      darkMode ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-gray-900'
    }`}>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center">
          <FaExclamationTriangle className={`text-6xl mx-auto mb-6 ${
            darkMode ? 'text-yellow-400' : 'text-yellow-600'
          }`} />
          <h1 className="text-6xl font-bold mb-4">404</h1>
          <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Oops! The page you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}