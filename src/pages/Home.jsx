import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { FaCalendarCheck, FaUserMd, FaClock, FaShieldAlt, FaChartLine, FaSmile, FaArrowRight, FaStar } from 'react-icons/fa';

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
      {/* ===== HERO / COVER SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=1920&q=85"
            alt="Modern hospital building"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay */}
          <div className={`absolute inset-0 ${
            darkMode
              ? 'bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/80 to-[#0F172A]/70'
              : 'bg-gradient-to-r from-black/80 via-black/60 to-black/50'
          }`}></div>
        </div>

        {/* Floating decorative shapes */}
        <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
          <div className="shape w-64 h-64 bg-cyan-400 top-[15%] -left-10 animate-float" style={{ animationDelay: '0s' }}></div>
          <div className="shape w-48 h-48 bg-cyan-500 top-[60%] left-[20%] animate-float" style={{ animationDelay: '1.5s' }}></div>
          <div className="shape w-80 h-80 bg-cyan-400 top-[10%] right-[10%] animate-float" style={{ animationDelay: '0.8s' }}></div>
          <div className="shape w-40 h-40 bg-teal-400 bottom-[20%] right-[25%] animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="opacity-0-init animate-fadeInUp delay-200">
              <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 ${
                darkMode ? 'bg-cyan-900/50 text-cyan-300 border border-cyan-700/30' : 'bg-white/20 text-white border border-white/30 backdrop-blur-sm'
              }`}>
                🏥 Welcome to Medicare Booking
              </span>
            </div>

            <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 opacity-0-init animate-fadeInUp delay-300 ${
              darkMode ? 'text-white' : 'text-white'
            }`}>
              Your Health,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-300">
                Our Priority
              </span>
            </h1>

            <p className={`text-lg sm:text-xl md:text-2xl mb-8 max-w-2xl opacity-0-init animate-fadeInUp delay-400 ${
              darkMode ? 'text-gray-300' : 'text-gray-200'
            }`}>
              Expert medical care at your fingertips. Book appointments with top healthcare professionals in seconds — no queues, no hassle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 opacity-0-init animate-fadeInUp delay-500">
              <Link
                to={currentUser ? "/book-appointment" : "/login"}
                className="group inline-flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105 animate-pulseGlow"
              >
                <FaCalendarCheck className="group-hover:rotate-12 transition-transform" />
                <span>Book Appointment</span>
                <FaArrowRight className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 border-2 border-white/40 text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:border-white/60"
              >
                <FaUserMd />
                <span>Learn More</span>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-12 opacity-0-init animate-fadeInUp delay-600">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white/30 bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center text-white text-xs font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm" />
                  ))}
                </div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-300'}`}>
                  Trusted by 10,000+ patients
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
          <div className={`w-6 h-10 rounded-full border-2 ${darkMode ? 'border-gray-500' : 'border-white/50'} flex items-start justify-center p-1`}>
            <div className={`w-1.5 h-3 rounded-full ${darkMode ? 'bg-gray-400' : 'bg-white'} animate-bounce`}></div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className={`py-20 ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 opacity-0-init animate-fadeInUp">
            <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
              darkMode ? 'bg-cyan-900/30 text-cyan-300' : 'bg-cyan-100 text-cyan-800'
            }`}>
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need for{' '}
              <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
                Better Health
              </span>
            </h2>
            <p className={`max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              We provide a seamless experience from booking to follow-up, making healthcare accessible for everyone.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group p-6 rounded-xl transition-all duration-500 hover:scale-105 opacity-0-init animate-scaleIn ${
                  darkMode
                    ? 'bg-[#0F172A] hover:shadow-lg hover:shadow-cyan-900/20 hover:bg-[#1A1A2E]'
                    : 'bg-[#F8FAFC] hover:shadow-xl hover:bg-white'
                }`}
                style={{ animationDelay: `${(index + 1) * 150}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                  darkMode ? 'bg-cyan-900/30 text-cyan-400' : 'bg-cyan-100 text-cyan-600'
                }`}>
                  <feature.icon className="text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMAGE GALLERY SECTION ===== */}
      <section className={`py-20 ${darkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 opacity-0-init animate-fadeInUp">
            <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
              darkMode ? 'bg-cyan-900/30 text-cyan-300' : 'bg-cyan-100 text-cyan-800'
            }`}>
              Our Facility
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              State-of-the-Art{' '}
              <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
                Healthcare Environment
              </span>
            </h2>
            <p className={`max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Designed for your comfort and well-being
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4">
            {medicalImages.slice(0, 10).map((img, index) => (
              <div
                key={index}
                className={`relative group overflow-hidden rounded-xl opacity-0-init animate-scaleIn delay-${Math.min((index + 1) * 100, 900)} ${
                  index === 0 || index === 4 ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
                style={{ animationDelay: `${(index % 5) * 150}ms` }}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-48 sm:h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <p className="text-white text-xs sm:text-sm font-semibold">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATISTICS SECTION ===== */}
      <section className={`py-20 relative overflow-hidden ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white'}`}>
        {/* Background decoration */}
        <div className={`absolute inset-0 opacity-5 ${darkMode ? 'bg-gradient-to-br from-cyan-500 to-purple-600' : 'bg-gradient-to-br from-cyan-400 to-teal-500'}`}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 opacity-0-init animate-fadeInUp">
            <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
              darkMode ? 'bg-cyan-900/30 text-cyan-300' : 'bg-cyan-100 text-cyan-800'
            }`}>
              Our Impact
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              Medicare Booking by{' '}
              <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
                the Numbers
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group opacity-0-init animate-scaleIn" style={{ animationDelay: `${index * 200}ms` }}>
                <div className={`text-4xl md:text-5xl font-bold mb-2 transition-all duration-500 group-hover:scale-110 ${
                  darkMode ? 'text-cyan-400' : 'text-cyan-600'
                }`}>
                  {stat.number}
                </div>
                <div className={`transition-all duration-500 ${darkMode ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-600 group-hover:text-gray-800'}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DOCTOR & PATIENT SECTION ===== */}
      <section className={`py-20 ${darkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="opacity-0-init animate-fadeInLeft">
              <div className="relative group">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
                  alt="Doctor consulting patient"
                  className="rounded-xl shadow-lg w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
            <div className="opacity-0-init animate-fadeInRight">
              <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
                darkMode ? 'bg-cyan-900/30 text-cyan-300' : 'bg-cyan-100 text-cyan-800'
              }`}>
                Committed to Care
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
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
              <p className={`mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                With modern facilities and cutting-edge medical technology, we ensure 
                that every patient receives personalized attention and the best possible outcomes.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  darkMode
                    ? 'bg-cyan-500 text-white hover:bg-cyan-400 shadow-lg shadow-cyan-500/25'
                    : 'bg-cyan-600 text-white hover:bg-cyan-700 shadow-lg shadow-cyan-600/25'
                } hover:scale-105"
              >
                <span>Learn More About Us</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className={`py-20 ${darkMode ? 'bg-[#1A1A2E]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 opacity-0-init animate-fadeInUp">
            <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
              darkMode ? 'bg-cyan-900/30 text-cyan-300' : 'bg-cyan-100 text-cyan-800'
            }`}>
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our{' '}
              <span className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}>
                Patients Say
              </span>
            </h2>
            <p className={`max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Don't just take our word for it — hear from our happy patients
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`p-8 rounded-xl transition-all duration-500 hover:scale-105 opacity-0-init animate-fadeInUp ${
                  darkMode ? 'bg-[#0F172A] hover:shadow-lg hover:shadow-cyan-900/20' : 'bg-[#F8FAFC] hover:shadow-xl'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">&#9733;</span>
                  ))}
                </div>
                <p className={`mb-6 italic ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center text-white font-bold`}>
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}