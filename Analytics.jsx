import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { emissionBreakdown, COLORS } from '../data/mockData';

const Analytics = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ marginBottom: '40px' }} data-aos="fade-down">
        <h2>Deep <span className="gradient-text">Analytics</span></h2>
        <p>Comprehensive emission breakdown and KPIs.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        
        {/* Emission Breakdown Pie Chart */}
        <div className="glass-panel" style={{ padding: '30px', height: '500px' }} data-aos="zoom-in">
          <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>Emission Sources Breakdown</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={emissionBreakdown}
                cx="50%"
                cy="45%"
                innerRadius={100}
                outerRadius={140}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {emissionBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip 
                contentStyle={{ backgroundColor: 'var(--bg-card)', border: 'none', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Heatmap / Grid Data (Simulated with CSS Grid) */}
        <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column' }} data-aos="fade-left">
          <h3 style={{ marginBottom: '30px' }}>Facility Efficiency Heatmap</h3>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            {Array.from({ length: 16 }).map((_, i) => {
              // Generate some random intensity for the heatmap effect
              const intensity = Math.random();
              const color = intensity > 0.7 ? 'var(--primary)' : intensity > 0.4 ? 'var(--accent-green)' : 'rgba(255,255,255,0.1)';
              return (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  style={{ 
                    background: color, 
                    borderRadius: '8px', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    color: intensity > 0.4 ? '#000' : 'var(--text-muted)',
                    fontWeight: 'bold',
                    fontSize: '12px',
                    opacity: intensity > 0.4 ? intensity : 1
                  }}
                >
                  F-{i+1}
                </motion.div>
              );
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>
            <span>Low Efficiency</span>
            <span>High Efficiency</span>
          </div>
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

export default Analytics;
