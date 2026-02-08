import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Shield, Heart, TrendingUp, Award, Users } from 'lucide-react';
import Logo from '@/components/Logo';

const AboutUs = () => {
  const values = [
    {
      icon: Shield,
      title: 'Trust & Transparency',
      description: 'Clear communication, honest guidance, and no hidden promises.',
    },
    {
      icon: Award,
      title: 'Professional Ethics',
      description: 'We follow ethical recruitment practices and support candidates with the right information.',
    },
    {
      icon: Heart,
      title: 'Candidate-First Approach',
      description: 'We focus on your career goals, strengths, and best-fit opportunities.',
    },
    {
      icon: TrendingUp,
      title: 'Long-Term Growth',
      description: 'We help you build a career path — not just a quick placement.',
    },
    {
      icon: Users,
      title: 'Quality Over Quantity',
      description: 'We prioritise genuine opportunities and the right match over rushed hiring.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Us | CI - Grow with Trust</title>
        <meta
          name="description"
          content="Learn about CI - Grow with Trust, your trusted partner for ethical and transparent recruitment solutions in India and internationally."
        />
      </Helmet>

      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto flex flex-col items-center"
            >
              {/* Logo added to About Us Hero */}
              <div className="mb-8 p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 shadow-xl">
                 <Logo size="lg" className="bg-white rounded-xl p-2" />
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold mb-6">About CI - Grow with Trust</h1>
              <p className="text-xl text-blue-100 leading-relaxed font-light">
                We are a trusted job consulting and recruitment partner focused on connecting talented
                candidates with verified employers across India and overseas. From career counselling to
                overseas placement and visa support, our goal is simple — help people find the right opportunity and help companies hire the right talent.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-10 rounded-2xl shadow-2xl relative overflow-hidden group">
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white opacity-10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                  <h2 className="text-3xl font-bold mb-4 relative z-10">Our Mission</h2>
                  <p className="text-lg leading-relaxed relative z-10">
                    To bridge the gap between talent and opportunity through ethical, transparent, 
                    and result-driven recruitment solutions — delivering genuine jobs, reliable hiring, 
                    and long-term value for both candidates and employers.
                    
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-blue-800 to-blue-900 text-white p-10 rounded-2xl shadow-2xl relative overflow-hidden group">
                   <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white opacity-10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                  <h2 className="text-3xl font-bold mb-4 relative z-10">Our Vision</h2>
                  <p className="text-lg leading-relaxed relative z-10">
                    To become a globally trusted job consulting partner known for verified opportunities, 
                    strong employer relationships, and consistent career success — setting new standards in 
                    recruitment and overseas placement support.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Our Core Values</h2>
              <p className="text-lg text-gray-600">Principles that guide everything we do</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100 group"
                  >
                    <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-900 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-blue-900 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-blue-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-10">
               <div className="absolute w-96 h-96 bg-orange-500 rounded-full blur-3xl -top-20 -left-20"></div>
           </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">Why Choose Us?</h2>
              <div className="space-y-6">
                <div className="bg-blue-800/50 backdrop-blur-sm border border-blue-700 p-8 rounded-xl hover:bg-blue-800 transition-colors">
                  <h3 className="text-xl font-bold mb-2 text-orange-400">Personalized Support</h3>
                  <p className="text-blue-100">
                    Guidance for job selection, interview preparation, documentation, and next steps.
                  </p>
                </div>
                <div className="bg-blue-800/50 backdrop-blur-sm border border-blue-700 p-8 rounded-xl hover:bg-blue-800 transition-colors">
                  <h3 className="text-xl font-bold mb-2 text-orange-400">Verified Opportunities</h3>
                  <p className="text-blue-100">
                    Employers and positions are screened to ensure legitimacy and quality.
                  </p>
                </div>
                <div className="bg-blue-800/50 backdrop-blur-sm border border-blue-700 p-8 rounded-xl hover:bg-blue-800 transition-colors">
                  <h3 className="text-xl font-bold mb-2 text-orange-400">India + Overseas Network</h3>
                  <p className="text-blue-100">
                    Access hiring across hospitality, facilities, food supply, services, and more.
                  </p>
                </div>
                <div className="bg-blue-800/50 backdrop-blur-sm border border-blue-700 p-8 rounded-xl hover:bg-blue-800 transition-colors">
                  <h3 className="text-xl font-bold mb-2 text-orange-400">End-to-End Process Support</h3>
                  <p className="text-blue-100">
                    From job consulting to overseas placement and visa processing — everything in one place.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutUs;