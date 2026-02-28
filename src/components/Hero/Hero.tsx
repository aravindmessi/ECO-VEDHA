import React from 'react';
import { motion } from 'motion/react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920" 
          alt="Sustainable Landscape" 
          referrerPolicy="no-referrer"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="hero-title">
            Pioneering the future of <br />
            <span>Environmental Markets</span>
          </h1>
          <p className="hero-subtitle">
            We provide the expertise and capital needed to accelerate the global transition to a net-zero economy.
          </p>
          <motion.button 
            className="hero-cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Our Impact
          </motion.button>
        </motion.div>
      </div>

      <motion.div 
        className="hero-scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="mouse"></div>
        <span>Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
