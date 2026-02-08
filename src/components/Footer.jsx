import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="bg-white/10 p-4 rounded-xl inline-block backdrop-blur-sm w-full sm:w-auto flex justify-center sm:justify-start">
               {/* Using the logo here with appropriate sizing */}
               <Logo size="md" className="bg-white rounded-lg p-2" />
            </div>
            
            <p className="text-blue-100 text-sm leading-relaxed">
              Gayatri International Consultancy Pvt. Ltd. connects skilled professionals with verified employers across India and overseas — with ethical hiring, transparent guidance, and end-to-end support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block text-sm">
                  Job Listings
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-400">Our Services</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li className="hover:text-white transition-colors cursor-default">Job Consulting (India)</li>
              <li className="hover:text-white transition-colors cursor-default">Overseas Placement</li>
              <li className="hover:text-white transition-colors cursor-default">Passport Application Assistance</li>
              <li className="hover:text-white transition-colors cursor-default">Visa Processing Support</li>
              <li className="hover:text-white transition-colors cursor-default">Immigration Assistance</li>
              <li className="hover:text-white transition-colors cursor-default">Flight Ticket Assistance</li>
              <li className="hover:text-white transition-colors cursor-default">Employer Hiring Solutions</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-400">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3 group">
                <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center group-hover:bg-orange-600 transition-colors flex-shrink-0">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <span className="text-blue-100 mt-1.5">Gayatriinternation.Siliguri@Gmail.com</span>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center group-hover:bg-orange-600 transition-colors flex-shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <span className="text-blue-100 mt-1.5">+91 86174 47962 </span>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center group-hover:bg-orange-600 transition-colors flex-shrink-0">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="text-blue-100 mt-1.5">Gupta Mansion building profulla Nagar CHAMPASARI opp Bata Shoroom, Siliguri, West Bengal, India</span>
              </li>
            </ul>
            <div className="flex space-x-3 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-all duration-300 transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-all duration-300 transform hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-all duration-300 transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-all duration-300 transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-12 pt-8 text-center">
          <p className="text-blue-200 text-sm">
            © {new Date().getFullYear()} CI - Grow with Trust. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;