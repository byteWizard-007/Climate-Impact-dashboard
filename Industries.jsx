import React from 'react';
import { motion } from 'framer-motion';
import { FiSettings, FiTruck, FiBox, FiActivity, FiServer } from 'react-icons/fi';
import { GiFarmer } from 'react-icons/gi'; // Optional: Use a react-icon if needed, I will stick to FI where possible or just text if GiFarmer is unavailable. wait, I installed react-icons so Gi is available. 

const IndustryCard = ({ title, icon: Icon, delay }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="glass-panel" 
    style={{ padding: '40px 30px', textAlign: 'center', cursor: 'pointer' }}
    whileHover={{ y: -10, borderColor: 'var(--primary)', boxShadow: '0 10px 30px rgba(0, 210, 255, 0.2)' }}
  >
    <div style={{ fontSize: '48px', color: 'var(--accent-green)', marginBottom: '20px' }}>
      <Icon />
    </div>
    <h3 style={{ marginBottom: '15px' }}>{title}</h3>
    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Tailored emission tracking and ESG compliance specifically for the {title.toLowerCase()} sector.</p>
  </motion.div>
);

const Industries = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ textAlign: 'center', marginBottom: '60px' }} data-aos="fade-down">
        <h2>Solutions by <span className="gradient-text">Industry</span></h2>
        <p>CarbonTrack adapts to the unique challenges of your sector.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
        <IndustryCard title="Manufacturing" icon={FiSettings} delay={0.1} />
        <IndustryCard title="Logistics" icon={FiTruck} delay={0.2} />
        <IndustryCard title="Construction" icon={FiBox} delay={0.3} />
        <IndustryCard title="Agriculture" icon={GiFarmer} delay={0.4} />
        <IndustryCard title="Healthcare" icon={FiActivity} delay={0.5} />
        <IndustryCard title="IT Sector" icon={FiServer} delay={0.6} />
      </div>
    </motion.div>
  );
};

export default Industries;
