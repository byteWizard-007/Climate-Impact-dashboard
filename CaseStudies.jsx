import React from 'react';
import { motion } from 'framer-motion';
import { caseStudies } from '../data/mockData';
import { FiArrowRight } from 'react-icons/fi';

const CaseStudies = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ marginBottom: '60px', textAlign: 'center' }} data-aos="fade-down">
        <h2>Success <span className="gradient-text">Stories</span></h2>
        <p>See how enterprises transform their operations with CarbonTrack.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
        {caseStudies.map((study, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel" 
            style={{ display: 'flex', overflow: 'hidden', flexDirection: idx % 2 === 0 ? 'row' : 'row-reverse' }}
          >
            {/* Image side */}
            <div style={{ flex: 1, minHeight: '300px', background: `url('${study.image}') center/cover` }}>
              <div style={{ width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)' }}></div>
            </div>
            
            {/* Content side */}
            <div style={{ flex: 1, padding: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '2rem', marginBottom: '15px' }}>{study.company}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '1.1rem' }}>{study.description}</p>
              
              <div style={{ display: 'flex', gap: '30px', marginBottom: '30px' }}>
                <div>
                  <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Reduction</div>
                  <div style={{ fontSize: '2rem', color: 'var(--accent-green)', fontWeight: 'bold' }}>{study.reduction}</div>
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Timeframe</div>
                  <div style={{ fontSize: '2rem', color: 'var(--primary)', fontWeight: 'bold' }}>{study.timeframe}</div>
                </div>
              </div>

              <button className="btn btn-outline" style={{ alignSelf: 'flex-start' }}>
                Read Full Case Study <FiArrowRight style={{ marginLeft: '10px' }}/>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .glass-panel[style*="flexDirection"] {
            flex-direction: column !important;
          }
          .glass-panel > div:first-child {
            height: 250px;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default CaseStudies;
