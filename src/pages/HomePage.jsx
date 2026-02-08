import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Briefcase, Globe, FileText } from 'lucide-react';




const HomePage = () => {
  const trustHighlights = [
    'Verified Employers',
    'India & International Opportunities',
    'Career-Focused Consulting',
    'Trusted Recruitment Partner',
  ];

  const services = [
    {
      icon: Briefcase,
      title: 'Job Consulting (India)',
      description: 'Connect with verified employers across India and get guided for the right job opportunity.',
      image: "/images/services/job-consulting-india.jpg",
    },
    {
      icon: Globe,
      title: 'Overseas Placement',
      description: 'Get matched with verified overseas employers and genuine opportunities with end-to-end guidance.',
      image: "/images/services/overseas-placement.jpg",
    },
    {
      icon: FileText,
      title: 'Visa Processing Support',
      description: 'Visa documentation guidance, application preparation and tracking support for smooth processing.',
      image: "/images/services/visa.jpg",
    },
    
  ];

  const industries = [
    'Food Supply & Distribution',
    'Facilities Management',
    'Security Services',
    'Staffing & Outsourcing',
    'Hospitality (Hotels & Cafés)',
    'QSR & Restaurant Chains',
  ];

  return (
    <>
      <Helmet>
        <title>CI - Grow with Trust | Job Consulting for India & International Opportunities</title>
        <meta
          name="description"
          content="Find the right job and grow with trust. Leading job consulting services for freshers and professionals in India and internationally."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1493882552576-fce827c6161e)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-900/85 to-blue-900/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {/* Removed Logo from Hero Section */}

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Find the Right Job.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-200">
                Grow with Trust.
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto font-light">
              India & International Job Consulting for Freshers and Professionals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
              <Link
                to="/jobs"
                className="w-full sm:w-auto px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg text-lg hover:bg-orange-700 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl border-2 border-orange-600"
              >
                Apply for Jobs
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-semibold rounded-lg text-lg hover:bg-white/10 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl border-2 border-white"
              >
                Hire Talent
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Highlights */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50 relative z-20 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustHighlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-l-4 border-orange-500"
              >
                <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0" />
                <span className="font-semibold text-gray-900">{highlight}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
     <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-orange-600 font-semibold tracking-wider uppercase text-sm mb-3 block">
              Who We Are
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-5 leading-tight">
              Your Trusted Career Partner
            </h2>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed max-w-xl">
              At CI - Grow with Trust, we specialize in connecting talented professionals with verified
              employers across India and internationally. Our ethical, transparent approach ensures both
              candidates and employers find the perfect match for long-term success.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center justify-center px-8 py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Read More About Us
            </Link>

          </motion.div>

          {/* RIGHT: Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >

            <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <img
                src="/images/about-section.png"
                alt="Team working"
                className="w-full h-[260px] sm:h-[340px] lg:h-[380px] object-cover"
              />
            </div>

            {/* small decorative bg */}
            <div className="hidden sm:block absolute -z-10 -bottom-6 -left-6 w-40 h-40 bg-orange-100 rounded-2xl" />

          </motion.div>
        </div>
      </div>
     </section>
              

      {/* Services Preview */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <span className="text-orange-600 font-semibold tracking-wider uppercase text-sm mb-2 block">What We Do</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Comprehensive solutions for your career growth tailored to meet global standards</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100 group"
                >
                  {/* ✅ Small Service Image */}
                  <div className="h-45 w-full overflow-hidden rounded-lg bg-gray-100 mb-2">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                    </div>
                    {/* Icon */}
                    <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-2 group-hover:bg-orange-600 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-blue-900 group-hover:text-white transition-colors duration-300" />

                    </div>

                    <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>

            
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
                
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-block px-8 py-3 bg-white text-orange-600 border-2 border-orange-600 font-semibold rounded-lg hover:bg-orange-600 hover:text-white transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-xl"
            >
              View More Services
            </Link>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-12 bg-blue-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
           <div className="absolute -top-20 -right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
           <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-lg text-blue-100">Connecting talent across diverse sectors</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-blue-800/50 backdrop-blur-sm border border-blue-700 px-6 py-6 rounded-xl text-center font-semibold hover:bg-orange-600 hover:border-orange-500 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center min-h-[100px]"
              >
                {industry}
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
             <Link
                to="/clients"
                className="inline-block px-8 py-3 bg-white text-orange-600 border-2 border-orange-600 font-semibold rounded-lg hover:bg-orange-600 hover:text-white transition-all duration-300"
             >
              View Our Clients
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-orange-500 opacity-10 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Ready to Take the Next Step?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Join thousands of professionals who have found their dream careers with us. Your future starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/jobs"
                  className="px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg text-lg hover:bg-orange-700 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl"
                >
                  Apply Now
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl"
                >
                  Contact Us Today
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;