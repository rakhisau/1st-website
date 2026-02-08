import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Logo = ({ size = 'md', className = '' }) => {
  // Define dimensions based on size prop
  const dimensions = {
    sm: 'h-10 w-auto',
    md: 'h-16 w-auto',
    lg: 'h-24 w-auto',
    xl: 'h-32 w-auto'
  };

  const imgClass = dimensions[size] || dimensions['md'];
  // Using the actual logo URL provided at the end of the prompt
  const logoUrl = "https://horizons-cdn.hostinger.com/6cc9a753-9cdf-4790-803c-616fbc5284c2/2282a541b0113484a76428249ad05ccf.jpg";

  return (
    <Link 
      to="/" 
      className={`inline-block relative z-10 ${className}`}
      aria-label="CI - Grow with Trust Home"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="relative group"
      >
        <img 
          src={logoUrl} 
          alt="CI - Grow with Trust Logo" 
          className={`${imgClass} object-contain drop-shadow-sm group-hover:drop-shadow-md transition-all duration-300`}
        />
      </motion.div>
    </Link>
  );
};

export default Logo;