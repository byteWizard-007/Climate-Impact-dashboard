import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { carbonTrendData, COLORS } from '../data/mockData';
import { FiActivity, FiDroplet, FiZap, FiTruck } from 'react-icons/fi';

const MetricCard = ({ title, value, unit, icon: Icon, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-panel" 
    style={{ padding: '25px', display: 'flex', alignItems: 'center', gap: '20px' }}
  >
    <div style={{ width: '60px', height: '60px', borderRadius: '15px', background: `${color}22`, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '28px', color: color }}>
      <Icon />
    </div>
    <div>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '5px' }}>{title}</p>
      <h3 style={{ fontSize: '28px' }}>{value} <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 'normal' }}>{unit}</span></h3>
    </div>
  </motion.div>
);

const CarbonTracker = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ marginBottom: '40px' }} data-aos="fade-right">
        <h2>Carbon <span className="gradient-text">Tracker</span></h2>
        <p>Enterprise Emission Dashboard & Real-time Monitoring.</p>
      </div>

      {/* Metrics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px', marginBottom: '40px' }}>
        <MetricCard title="Total Emissions" value="12,450" unit="tCO2e" icon={FiActivity} color="var(--primary)" delay={0.1} />
        <MetricCard title="Energy Usage" value="8,230" unit="MWh" icon={FiZap} color="var(--accent-green)" delay={0.2} />
        <MetricCard title="Water Consumption" value="45.2" unit="kL" icon={FiDroplet} color="#3a7bd5" delay={0.3} />
        <MetricCard title="Logistics Impact" value="3,120" unit="tCO2e" icon={FiTruck} color="#f5a623" delay={0.4} />
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '25px', alignItems: 'start' }}>
        
        {/* Main Trend Chart */}
        <div className="glass-panel" style={{ padding: '30px' }} data-aos="fade-up">
          <h3 style={{ marginBottom: '30px' }}>Emission Trends (YTD)</h3>
          <div style={{ width: '100%', height: '400px' }}>
            <ResponsiveContainer>
              <AreaChart data={carbonTrendData}>
                <defs>
                  <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}
                />
                <Area type="monotone" dataKey="emissions" stroke="var(--primary)" fillOpacity={1} fill="url(#colorEmissions)" />
                <Area type="monotone" dataKey="target" stroke="var(--accent-green)" fillOpacity={1} fill="url(#colorTarget)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="glass-panel" style={{ padding: '30px' }} data-aos="fade-left">
          <h3 style={{ marginBottom: '30px' }}>Reduction Targets</h3>
          
          {[
            { name: 'Scope 1 (Direct)', progress: 75, color: 'var(--primary)' },
            { name: 'Scope 2 (Indirect)', progress: 45, color: 'var(--accent-green)' },
            { name: 'Scope 3 (Value Chain)', progress: 20, color: '#3a7bd5' }
          ].map((item, idx) => (
            <div key={idx} style={{ marginBottom: '25px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '14px' }}>{item.name}</span>
                <span style={{ fontSize: '14px', color: item.color }}>{item.progress}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  style={{ height: '100%', background: item.color, borderRadius: '4px' }}
                />
              </div>
            </div>
          ))}

          <div style={{ marginTop: '40px', padding: '20px', background: 'rgba(0, 255, 135, 0.1)', borderRadius: '12px', border: '1px solid rgba(0, 255, 135, 0.2)' }}>
            <h4 style={{ color: 'var(--accent-green)', marginBottom: '10px' }}>AI Insight</h4>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Reducing Scope 2 emissions by switching to the new solar plan will decrease total output by 12% next quarter.</p>
          </div>
        </div>

      </div>
      
      {/* Adding a responsive media query for the grid */}
      <style>{`
        @media (max-width: 992px) {
          div[style*="gridTemplateColumns: '2fr 1fr'"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default CarbonTracker;
