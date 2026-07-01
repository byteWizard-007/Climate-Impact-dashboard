import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CarbonCalculator = () => {
  const [formData, setFormData] = useState({
    transport: 100,
    electricity: 500,
    water: 50,
    waste: 20
  });

  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    // Simple mock calculation logic
    const total = (formData.transport * 0.2) + (formData.electricity * 0.5) + (formData.water * 0.1) + (formData.waste * 0.3);
    setResult(total.toFixed(2));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ textAlign: 'center', marginBottom: '50px' }} data-aos="fade-down">
        <h2>Interactive Carbon <span className="gradient-text">Calculator</span></h2>
        <p>Estimate your monthly carbon footprint in real-time.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
        
        <div className="glass-panel" style={{ padding: '40px' }} data-aos="fade-right">
          <h3 style={{ marginBottom: '30px' }}>Input Parameters</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Transportation (km/month)</span>
                <span style={{ color: 'var(--primary)' }}>{formData.transport}</span>
              </label>
              <input 
                type="range" min="0" max="2000" 
                value={formData.transport} 
                onChange={(e) => setFormData({...formData, transport: e.target.value})}
                style={{ width: '100%', accentColor: 'var(--primary)' }} 
              />
            </div>
            
            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Electricity (kWh/month)</span>
                <span style={{ color: 'var(--accent-green)' }}>{formData.electricity}</span>
              </label>
              <input 
                type="range" min="0" max="2000" 
                value={formData.electricity} 
                onChange={(e) => setFormData({...formData, electricity: e.target.value})}
                style={{ width: '100%', accentColor: 'var(--accent-green)' }} 
              />
            </div>

            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Water Usage (Liters/month)</span>
                <span style={{ color: '#3a7bd5' }}>{formData.water}</span>
              </label>
              <input 
                type="range" min="0" max="1000" 
                value={formData.water} 
                onChange={(e) => setFormData({...formData, water: e.target.value})}
                style={{ width: '100%', accentColor: '#3a7bd5' }} 
              />
            </div>

            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Waste (kg/month)</span>
                <span style={{ color: '#f5a623' }}>{formData.waste}</span>
              </label>
              <input 
                type="range" min="0" max="500" 
                value={formData.waste} 
                onChange={(e) => setFormData({...formData, waste: e.target.value})}
                style={{ width: '100%', accentColor: '#f5a623' }} 
              />
            </div>

            <button onClick={handleCalculate} className="btn btn-primary" style={{ marginTop: '20px', width: '100%' }}>
              Calculate Impact
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }} data-aos="fade-left">
          {result !== null ? (
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-panel"
              style={{ width: '350px', height: '350px', borderRadius: '50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'radial-gradient(circle, rgba(0,210,255,0.2) 0%, rgba(20,24,28,0.8) 70%)', border: '2px solid var(--primary)' }}
            >
              <h4 style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>Estimated Impact</h4>
              <h2 style={{ fontSize: '3rem', color: 'var(--primary)' }}>{result}</h2>
              <p style={{ color: 'var(--text-muted)' }}>kg CO2e / month</p>
            </motion.div>
          ) : (
            <div className="glass-panel" style={{ width: '350px', height: '350px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--text-muted)' }}>
              Adjust sliders and calculate to see results.
            </div>
          )}
        </div>

      </div>
      
      <style>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: '1fr 1fr'"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default CarbonCalculator;
