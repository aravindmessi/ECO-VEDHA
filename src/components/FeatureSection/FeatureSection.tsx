import React from 'react';
import { motion } from 'motion/react';
import './FeatureSection.css';

const features = [
  {
    id: '01',
    title: 'Strategic Advisory',
    description: 'Bespoke climate strategies tailored for global enterprises navigating the transition to net-zero.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '02',
    title: 'Asset Management',
    description: 'Deploying capital into high-impact environmental assets that deliver both financial and ecological returns.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '03',
    title: 'Market Intelligence',
    description: 'Leveraging deep data insights to predict trends in carbon pricing and environmental policy.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  }
];

const FeatureSection: React.FC = () => {
  return (
    <section className="feature-section">
      <div className="container">
        <div className="feature-header">
          <motion.h2 
            className="sliding-heading"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Redefining <span>Value</span> in a Green Economy
          </motion.h2>
          <motion.p 
            className="sliding-desc"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            We combine institutional rigor with environmental passion to create a sustainable legacy for future generations.
          </motion.p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.id}
              className="feature-card"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="feature-image-wrapper">
                <img src={feature.image} alt={feature.title} referrerPolicy="no-referrer" />
                <div className="feature-number">{feature.id}</div>
              </div>
              <div className="feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#" className="feature-link">Learn More</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
