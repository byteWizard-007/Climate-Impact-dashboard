import React from 'react';
import { motion } from 'framer-motion';

const CarbonCredits = () => {
  const projects = [
    { id: 'PRJ-102', name: 'Amazon Reforestation', type: 'Forestry', available: 1500, price: '$24.50' },
    { id: 'PRJ-205', name: 'Kenya Wind Farm', type: 'Renewable', available: 3200, price: '$18.00' },
    { id: 'PRJ-304', name: 'Direct Air Capture - TX', type: 'Technology', available: 500, price: '$45.00' },
    { id: 'PRJ-401', name: 'Methane Capture - Ag', type: 'Agriculture', available: 1200, price: '$22.00' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ marginBottom: '50px' }} data-aos="fade-down">
        <h2>Carbon Credit <span className="gradient-text">Marketplace</span></h2>
        <p>Offset unavoidable emissions with verified global projects.</p>
      </div>

      <div className="glass-panel" style={{ padding: '30px', overflowX: 'auto' }} data-aos="fade-up">
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-light)', textAlign: 'left' }}>
              <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '500' }}>Project ID</th>
              <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '500' }}>Project Name</th>
              <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '500' }}>Type</th>
              <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '500' }}>Available Credits (tCO2e)</th>
              <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '500' }}>Price / tCO2e</th>
              <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '500' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((proj, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'var(--transition)' }} className="table-row-hover">
                <td style={{ padding: '20px' }}>{proj.id}</td>
                <td style={{ padding: '20px', fontWeight: 'bold' }}>{proj.name}</td>
                <td style={{ padding: '20px' }}>
                  <span style={{ 
                    padding: '5px 12px', 
                    borderRadius: '20px', 
                    fontSize: '12px', 
                    background: proj.type === 'Forestry' ? 'rgba(0, 255, 135, 0.1)' : proj.type === 'Renewable' ? 'rgba(0, 210, 255, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                    color: proj.type === 'Forestry' ? 'var(--accent-green)' : proj.type === 'Renewable' ? 'var(--primary)' : 'var(--text-main)'
                  }}>
                    {proj.type}
                  </span>
                </td>
                <td style={{ padding: '20px' }}>{proj.available}</td>
                <td style={{ padding: '20px' }}>{proj.price}</td>
                <td style={{ padding: '20px' }}>
                  <button className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '14px' }}>Purchase</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .table-row-hover:hover {
          background: rgba(255,255,255,0.03);
        }
      `}</style>
    </motion.div>
  );
};

export default CarbonCredits;
