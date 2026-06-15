import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { FaCalendarCheck, FaUserMd, FaClock, FaShieldAlt, FaChartLine, FaSmile } from 'react-icons/fa';

export default function Home() {
  const { darkMode } = useTheme();
  const { currentUser } = useAuth();

  const features = [
    { icon: FaCalendarCheck, title: 'Easy Booking', desc: 'Book appointments in seconds with our intuitive interface.' },
    { icon: FaUserMd, title: 'Expert Doctors', desc: 'Access to a network of experienced healthcare professionals.' },
    { icon: FaClock, title: 'Save Time', desc: 'No more waiting in long queues. Schedule at your convenience.' },
    { icon: FaShieldAlt, title: 'Secure & Private', desc: 'Your medical data is encrypted and fully protected.' },
    { icon: FaChartLine, title: 'Track History', desc: 'View your appointment history and status in real-time.' },
    { icon: FaSmile, title: 'Patient First', desc: 'We prioritize your comfort and healthcare needs.' },
  ];

  const stats = [
    { number: '10,000+', label: 'Happy Patients' },
    { number: '500+', label: 'Expert Doctors' },
    { number: '50+', label: 'Partner Hospitals' },
    { number: '98%', label: 'Satisfaction Rate' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Patient',
      content: 'Medicare Booking made it so easy to schedule my appointment. No more waiting on hold for hours!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Patient',
      content: 'The ability to book appointments online has been a game-changer. I can schedule visits during my lunch break.',
      rating: 5,
    },
    {
      name: 'Emily Williams',
      role: 'Patient',
      content: 'I love how I can track my appointment status and history. It keeps me organized and informed.',
      rating: 5,
    },
  ];

  const medicalImages = [
    {
      url: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80',
      caption: 'Modern Hospital Facility',
    },
    {
      url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
      caption: 'Medical Consultation',
    },
    {
      url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80',
      caption: 'Hospital Reception',
    },
    {
      url: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80',
      caption: 'Doctor and Patient',
    },
    {
      url: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80',
      caption: 'Healthcare Team',
    },
    {
      url: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80',
      caption: 'Surgery Room',
    },
    {
      url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
      caption: 'Hospital Building',
    },
    {
      url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80',
      caption: 'Doctor at Work',
    },
    {
      url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
      caption: 'Medical Equipment',
    },
    {
      url: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80',
      caption: 'Patient Care',
    },
  ];

  return (
    <div className={`min-h-screen transition-colors ${
      darkMode ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-gray-900'
    }`}>
      {/* Features Section */}
      <section className={`py-20 ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Why Choose{' '}
            <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
              Medicare Booking
            </span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl transition-all transform hover:scale-105 ${
                  darkMode
                    ? 'bg-[#0F172A] hover:shadow-lg hover:shadow-cyan-900/20'
                    : 'bg-[#F8FAFC] hover:shadow-lg'
                }`}
              >
                <feature.icon className={`text-3xl mb-4 ${
                  darkMode ? 'text-cyan-400' : 'text-cyan-600'
                }`} />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className={`py-20 ${darkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Our{' '}
            <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
              Facility
            </span>
          </h2>
          <p className={`text-center mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            State-of-the-art healthcare environment designed for your comfort
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {medicalImages.slice(0, 10).map((img, index) => (
              <div
                key={index}
                className={`relative group overflow-hidden rounded-xl ${
                  index === 0 || index === 4 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white text-sm font-semibold px-2 text-center">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className={`py-20 ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-4xl md:text-5xl font-bold mb-2 ${
                  darkMode ? 'text-cyan-400' : 'text-cyan-600'
                }`}>
                  {stat.number}
                </div>
                <div className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor & Patient Image Section */}
      <section className={`py-20 ${darkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
                alt="Doctor consulting patient"
                className="rounded-xl shadow-lg w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Committed to{' '}
                <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
                  Excellent Care
                </span>
              </h2>
              <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Our team of experienced healthcare professionals is dedicated to providing 
                you with the highest quality medical care. From routine check-ups to 
                specialized treatments, we are here for every step of your health journey.
              </p>
              <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                With modern facilities and cutting-edge medical technology, we ensure 
                that every patient receives personalized attention and the best possible outcomes.
              </p>
              <Link
                to="/about"
                className={`inline-block px-6 py-3 rounded-lg font-semibold transition-all ${
                  darkMode
                    ? 'bg-cyan-500 text-white hover:bg-cyan-400'
                    : 'bg-cyan-600 text-white hover:bg-cyan-700'
                }`}
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={`py-20 ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            What Our{' '}
            <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
              Patients Say
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl ${
                  darkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'
                }`}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">&#9733;</span>
                  ))}
                </div>
                <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}