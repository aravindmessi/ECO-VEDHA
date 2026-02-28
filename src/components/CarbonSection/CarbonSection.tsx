import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import './CarbonSection.css';

const data = [
  { name: 'Industry Average', value: 85, color: '#e0e0e0' },
  { name: 'EcoSecurities Managed', value: 32, color: '#2e7d32' },
  { name: 'Target Net Zero', value: 0, color: '#1b5e20' },
];

const CarbonSection: React.FC = () => {
  return (
    <section className="carbon-section">
      <div className="container">
        <div className="carbon-grid">
          <div className="carbon-text">
            <motion.span 
              className="section-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Measurable Impact
            </motion.span>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Turning carbon responsibility into <span>measurable impact</span>
            </motion.h2>
            <motion.p 
              className="section-description"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              We bridge the gap between corporate sustainability goals and high-quality environmental projects. Our data-driven approach ensures that every ton of carbon reduced is verified, permanent, and impactful.
            </motion.p>
            
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number">400+</span>
                <span className="stat-label">Projects Worldwide</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">25M+</span>
                <span className="stat-label">Tons CO2 Reduced</span>
              </div>
            </div>
          </div>

          <motion.div 
            className="carbon-chart-container"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="chart-header">
              <h3>Emission Intensity Comparison</h3>
              <p>Metric tons CO2e per $M Revenue</p>
            </div>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#666' }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#666' }}
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={60}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-footer">
              <p>* Based on 2024 sustainability reporting standards</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CarbonSection;
