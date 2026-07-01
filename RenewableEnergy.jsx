import React from 'react';
import { motion } from 'framer-motion';
import { renewableData } from '../data/mockData';
import { FiSun, FiWind, FiDroplet } from 'react-icons/fi';

const EnergyCard = ({ source, icon: Icon, amount, trend, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-panel" 
    style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
    whileHover={{ y: -10 }}
  >
    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '36px', color: 'var(--primary)', marginBottom: '20px' }}>
      <Icon />
    </div>
    <h3 style={{ marginBottom: '10px' }}>{source}</h3>
    <h2 style={{ fontSize: '2.5rem', color: 'var(--text-main)', marginBottom: '10px' }}>{amount}%</h2>
    <p style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>{trend} YoY</p>
  </motion.div>
);

const RenewableEnergy = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ textAlign: 'center', marginBottom: '60px' }} data-aos="fade-down">
        <h2>Renewable <span className="gradient-text">Energy Mix</span></h2>
        <p>Your transition to clean energy sources.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', marginBottom: '80px' }}>
        <EnergyCard source="Solar Energy" icon={FiSun} amount={renewableData[0].amount} trend={renewableData[0].trend} delay={0.1} />
        <EnergyCard source="Wind Energy" icon={FiWind} amount={renewableData[1].amount} trend={renewableData[1].trend} delay={0.3} />
        <EnergyCard source="Hydropower" icon={FiDroplet} amount={renewableData[2].amount} trend={renewableData[2].trend} delay={0.5} />
      </div>

      <div className="glass-panel" style={{ padding: '50px', position: 'relative', overflow: 'hidden' }} data-aos="zoom-in">
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '600px' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Transitioning to 100% Clean Energy</h3>
          <p style={{ marginBottom: '30px', fontSize: '1.1rem' }}>Our AI models suggest that installing solar panels at the Nevada facility will yield a 15% reduction in overall energy costs by Q4 2026.</p>
          <button className="btn btn-primary">View Investment Plan</button>
        </div>
        
        {/* Background Decorative element */}
        <div style={{ position: 'absolute', right: '-10%', top: '-20%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(0, 210, 255, 0.1) 0%, transparent 70%)', zIndex: 1, pointerEvents: 'none' }}></div>
      </div>
    </motion.div>
  );
};

export default RenewableEnergy;
