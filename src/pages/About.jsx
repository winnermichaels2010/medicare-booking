import { useTheme } from '../context/ThemeContext';
import { FaHeartbeat, FaClock, FaUserCheck, FaShieldAlt, FaHandsHelping, FaGlobe } from 'react-icons/fa';

export default function About() {
  const { darkMode } = useTheme();

  const benefits = [
    { icon: FaClock, title: 'Save Time', desc: 'No more waiting in long queues. Book your appointment from the comfort of your home.' },
    { icon: FaUserCheck, title: 'Easy Access', desc: 'Access to a wide network of healthcare professionals and specialists.' },
    { icon: FaShieldAlt, title: 'Secure Platform', desc: 'Your personal and medical information is protected with enterprise-grade security.' },
    { icon: FaHeartbeat, title: 'Better Healthcare', desc: 'Timely appointments lead to better health outcomes and peace of mind.' },
    { icon: FaHandsHelping, title: '24/7 Support', desc: 'Our dedicated support team is always available to assist you.' },
    { icon: FaGlobe, title: 'Anywhere Access', desc: 'Book appointments from anywhere, anytime using any device.' },
  ];

  return (
    <div className={`min-h-screen pt-20 transition-colors ${
      darkMode ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About{' '}
            <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
              Medicare Booking
            </span>
          </h1>
          <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            We are dedicated to revolutionizing healthcare access by providing a seamless 
            online platform for booking hospital appointments.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className={`p-8 rounded-xl ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-lg'}`}>
            <h2 className="text-2xl font-bold mb-4">
              Our{' '}
              <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>Mission</span>
            </h2>
            <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
              To make healthcare accessible to everyone by eliminating the barriers of 
              traditional appointment booking. We strive to create a world where booking 
              a doctor's appointment is as easy as ordering a ride.
            </p>
          </div>
          <div className={`p-8 rounded-xl ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-lg'}`}>
            <h2 className="text-2xl font-bold mb-4">
              Our{' '}
              <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>Vision</span>
            </h2>
            <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
              To be the leading digital healthcare platform that connects patients with 
              healthcare providers seamlessly, reducing wait times and improving health 
              outcomes for communities worldwide.
            </p>
          </div>
        </div>

        {/* Benefits */}
        <h2 className="text-3xl font-bold text-center mb-12">
          Benefits of{' '}
          <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
            Online Appointment Booking
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`p-6 rounded-xl transition-all transform hover:scale-105 ${
                darkMode
                  ? 'bg-[#1A1A2E] hover:shadow-lg hover:shadow-purple-900/20'
                  : 'bg-white shadow-md hover:shadow-lg'
              }`}
            >
              <benefit.icon className={`text-3xl mb-4 ${
                darkMode ? 'text-cyan-400' : 'text-cyan-600'
              }`} />
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className={`p-8 rounded-xl ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white shadow-lg'}`}>
          <h2 className="text-2xl font-bold mb-4">
            Our{' '}
            <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>Story</span>
          </h2>
          <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            <p>
              Medicare Booking was founded with a simple yet powerful vision: to transform 
              the way patients connect with healthcare providers. We recognized that 
              traditional appointment booking methods were outdated, inefficient, and 
              often frustrating for patients.
            </p>
            <p>
              Our platform leverages modern technology to provide a seamless, user-friendly 
              experience that puts patients first. From real-time slot availability to 
              instant booking confirmations, every feature is designed with your convenience in mind.
            </p>
            <p>
              Today, we serve thousands of patients across multiple healthcare facilities, 
              and we continue to expand our network to ensure that everyone has access to 
              quality healthcare when they need it most.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}