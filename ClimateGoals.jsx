import React from 'react';
import { motion } from 'framer-motion';
import { goalsData } from '../data/mockData';
import { FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';

const ClimateGoals = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ marginBottom: '60px' }} data-aos="fade-right">
        <h2>Climate <span className="gradient-text">Goals</span></h2>
        <p>Track your milestones towards Net-Zero.</p>
      </div>

      <div style={{ position: 'relative' }}>
        {/* Vertical Line for Timeline */}
        <div style={{ position: 'absolute', left: '30px', top: 0, bottom: 0, width: '2px', background: 'var(--border-light)', zIndex: 1 }} className="timeline-line"></div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '50px', position: 'relative', zIndex: 2 }}>
          {goalsData.map((goal, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}
            >
              {/* Timeline Icon */}
              <div style={{ 
                width: '60px', height: '60px', borderRadius: '50%', background: 'var(--bg-card)', border: '2px solid',
                borderColor: goal.progress === 100 ? 'var(--accent-green)' : goal.progress > 0 ? 'var(--primary)' : 'var(--text-muted)',
                display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', flexShrink: 0
              }}>
                {goal.progress === 100 ? <FiCheckCircle color="var(--accent-green)" /> : goal.progress > 0 ? <FiClock color="var(--primary)" /> : <FiAlertCircle color="var(--text-muted)" />}
              </div>

              {/* Goal Content */}
              <div className="glass-panel" style={{ padding: '30px', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0 }}>{goal.goal}</h3>
                  <span style={{ background: 'rgba(255,255,255,0.05)', padding: '5px 15px', borderRadius: '20px', fontSize: '14px', color: 'var(--primary)' }}>Target: {goal.year}</span>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Status: {goal.status}</span>
                  <span style={{ fontSize: '14px' }}>{goal.progress}%</span>
                </div>
                
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${goal.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 + idx * 0.2 }}
                    style={{ height: '100%', background: goal.progress === 100 ? 'var(--accent-green)' : 'var(--primary)', borderRadius: '4px' }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line {
            display: none;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default ClimateGoals;
