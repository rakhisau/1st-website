import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Building2, Code, Heart, Factory, Globe, Users, CheckCircle, Star } from 'lucide-react';

const Clients = () => {
  const clientCategories = [
    {
      name: 'Arabian Food Supplies',
      description: 'A leading food supply company serving premium-quality products to restaurants, hotels, and commercial kitchens across the Middle East.',
      logo: null,
    },
    {
      name: 'Transguard',
      description: 'A diversified business solutions provider offering facilities management, security, aviation, and workforce services across the UAE.',
      logo: null,
    },
    {
      name: 'Reliable Groups',
      description: 'A multi-sector organization operating across hospitality, services, and commercial ventures with a strong focus on operational excellence.',
      logo: null,
    },
    {
      name: 'SFC Dubai',
      description: 'A Dubai-based company delivering specialized services in food, catering, and commercial operations with consistent quality standards.',
      logo: null,
    },
    {
      name: 'Flip Cafe',
      description: 'A modern café brand known for its vibrant food culture, customer-first service, and fast-growing presence in the hospitality sector.',
      logo: null,
    },
    {
      name: 'ACAI',
      description: 'A health-focused food brand specializing in nutritious bowls and beverages, promoting wellness-driven dining experiences.',
      logo: null,
    },
    {
      name: 'CACAO',
      description: 'A premium café and dessert brand offering handcrafted chocolates, beverages, and gourmet treats with a contemporary appeal.',
      logo: null,
    },
    {
      name: 'Chicking',
      description: 'An international quick-service restaurant chain recognized for its fried chicken, fast-paced operations, and global footprint.',
      logo: null,
    },
    {
      name: 'Resto Cafe',
      description: 'A casual dining café brand delivering quality food, comfortable ambience, and reliable service for everyday dining experiences.',
      logo: null,
    },
  ];

  const trustReasons = [
    'Verified candidate screening with thorough background checks',
    'Quick turnaround time for urgent hiring requirements',
    'Industry-specific expertise and domain knowledge',
    'Transparent communication throughout the hiring process',
    'Post-placement support and follow-up services',
  ];

  return (
    <>
      <Helmet>
        <title>Our Clients | CI - Grow with Trust</title>
        <meta
          name="description"
          content="We serve diverse clients including corporate companies, IT firms, healthcare organizations, and international employers with trusted recruitment solutions."
        />
      </Helmet>

      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Clients & Partners</h1>
              <p className="text-xl text-blue-100">
                Trusted by leading organizations across diverse industries for quality recruitment solutions
              </p>
            </motion.div>
          </div>
        </section>

        {/* Who We Serve */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Our Clients</h2>
              <p className="text-lg text-gray-600">
                Trusted by brands across hospitality, services, and corporate sectors
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {clientCategories.map((client, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-200 group"

                  >
                    {/* Logo / Placeholder */}
                    <div className="flex items-center gap-4 mb-5">
                      {client.logo ? (
                        <img
                           src={client.logo}
                           alt={`${client.name} logo`}
                           className="w-14 h-14 object-contain rounded-lg bg-white border border-gray-200 p-2"
                           loading="lazy"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-lg bg-blue-900 group-hover:bg-orange-600 transition-colors duration-300 flex items-center justify-center text-white font-bold text-lg">
                          {client.name
                            .split(' ')
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join('')
                            .toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h3 className="text-xl font-bold text-blue-900 group-hover:text-orange-600 transition-colors duration-300">{client.name}</h3>
                        <p className="text-sm text-gray-500">Client / Partner</p>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed">{client.description}</p>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>

        {/* Why Clients Trust Us */}
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
                Why Clients Trust Us
              </h2>
              <p className="text-lg text-gray-600">
                Our commitment to excellence sets us apart
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-200 group">
                <div className="space-y-4">
                  {trustReasons.map((reason, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-4 p-4 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span className="text-lg text-gray-700">{reason}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-16 bg-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-orange-400 fill-orange-400" />
                ))}
              </div>
              <blockquote className="text-2xl font-medium mb-6 italic">
                "CI - Grow with Trust has been our go-to recruitment partner for the past three years. Their
                understanding of our hiring needs and ability to source quality candidates has been
                exceptional. The team's professionalism and ethical approach make them stand out."
              </blockquote>
              <div className="text-blue-100">
                <p className="font-semibold text-lg">— Corporate Client</p>
                <p className="text-sm">Leading IT Company</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Ready to Partner With Us?
              </h2>
              <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
                Join our network of satisfied clients and experience recruitment excellence
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl"
              >
                Get Started Today
              </a>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Clients;