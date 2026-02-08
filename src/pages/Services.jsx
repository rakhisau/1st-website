import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Globe, FileText, Users, Building2, Plane } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Briefcase,
      title: 'Job Consulting (India)',
      image: '/images/services/job-consulting-india.jpg',
      description:
        'Connect with verified employers across India. We help freshers and experienced professionals find the right opportunities in their desired locations and industries.',
      features: [
        'Pan-India job opportunities',
        'Industry-specific placements',
        'Salary negotiation support',
        'Interview preparation guidance',
      ],
    },

    // ✅ NEW: Overseas Placement
    {
      icon: Globe,
      title: 'Overseas Placement',
      image: '/images/services/overseas-placement.jpg',
      description:
        'Get matched with verified overseas employers and genuine job opportunities. We guide you through the end-to-end placement journey for a smooth overseas career start.',
      features: [
        'Verified overseas job opportunities',
        'Profile screening & shortlisting',
        'Interview coordination support',
        'Offer & joining guidance',
      ],
    },

    // ✅ NEW: Passport Application Assistance
    {
      icon: FileText,
      title: 'Passport Application Assistance',
      image: '/images/services/passport.jpg',
      description:
        'Complete help for passport applications—from document checklist to form filling and appointment guidance—so you avoid delays and mistakes.',
      features: [
        'Document checklist support',
        'Form filling guidance',
        'Appointment guidance',
        'Application status assistance',
      ],
    },

    // ✅ NEW: Visa Processing Support
    {
      icon: FileText,
      title: 'Visa Processing Support',
      image: '/images/services/visa.jpg',
      description:
        'We help you prepare and submit your visa application correctly with proper documentation guidance and tracking support.',
      features: [
        'Visa document guidance',
        'Application preparation support',
        'Appointment support (where needed)',
        'Tracking & follow-up assistance',
      ],
    },

    // ✅ NEW: Immigration Assistance
    {
      icon: Users,
      title: 'Immigration Assistance',
      image: '/images/services/immigration.jpg',
      description:
        'Step-by-step support for immigration-related documentation and process clarity to make your relocation smooth and stress-free.',
      features: [
        'Relocation process guidance',
        'Documentation support',
        'Pre-departure checklist help',
        'Basic settlement guidance',
      ],
    },

    // ✅ NEW: Flight Ticket Assistance
    {
      icon: Plane,
      title: 'Flight Ticket Assistance',
      image: '/images/services/flight-ticket.jpg',
      description:
        'Get support in selecting the best routes and booking tickets with suitable timings—so you travel comfortably and confidently.',
      features: [
        'Route & timing suggestions',
        'Ticket booking support',
        'Fare comparison assistance',
        'Travel date planning help',
      ],
    },

    // Optional: Keep Employer Hiring Solutions (if you still want it)
    {
      icon: Building2,
      title: 'Employer Hiring Solutions',
      image: '/images/services/employer-hiring.jpg',
      description:
        'Recruitment solutions for businesses—helping you find the right talent efficiently with a focus on quality and long-term retention.',
      features: [
        'Bulk hiring support',
        'Executive search',
        'Contract & permanent staffing',
        'Talent pipeline development',
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Our Services | CI - Grow with Trust</title>
        <meta
          name="description"
          content="Services include job consulting, overseas placement, passport assistance, visa processing, immigration support, and flight ticket assistance."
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
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Services</h1>
              <p className="text-xl text-blue-100">
                Comprehensive solutions tailored to your career and overseas journey
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] border border-gray-200 overflow-hidden"
                  >
                    {/* Service Image */}
                    <div className="h-84 w-full overflow-hidden rounded-2xl bg-gray-100">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover object-center"
                        loading="lazy"
                      />
                    </div>

                    <div className="p-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-800 to-blue-900 rounded-xl flex items-center justify-center -mt-12 border-4 border-white shadow-md">
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      <h2 className="text-2xl font-bold text-blue-900 mt-6 mb-4">{service.title}</h2>
                      <p className="text-gray-700 mb-6 leading-relaxed">{service.description}</p>


                      <div className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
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
                Ready to Get Started?
              </h2>
              <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
                Talk to our consultants and get clear guidance for your next step.
              </p>
              <Link
                to="/contact"
                className="inline-block px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl"
              >
                Talk to Our Consultants
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;
