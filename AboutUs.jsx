import React from 'react';
import { motion } from 'framer-motion';
import { teamMembers } from '../data/mockData';

const AboutUs = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition"
    >
      {/* Hero Section */}
      <section className="section container">
        <div style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '800px', margin: '0 auto 60px auto' }} data-aos="fade-down">
          <h2>Our <span className="gradient-text">Mission</span></h2>
          <p style={{ fontSize: '1.2rem', marginTop: '20px' }}>
            We believe that what can be measured, can be improved. CarbonTrack was founded with a singular vision: to empower enterprises with the intelligence needed to accelerate the global transition to Net-Zero.
          </p>
        </div>
        
        <div className="glass-panel" style={{ padding: '60px', display: 'flex', gap: '40px', alignItems: 'center' }} data-aos="fade-up">
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Global Impact by 2030</h3>
            <p style={{ marginBottom: '20px' }}>
              Our platform currently monitors over $50B in enterprise assets, directly contributing to a reduction of 10 million tons of CO2e annually. By 2030, we aim to facilitate the reduction of 1 Gigaton of carbon globally.
            </p>
            <div style={{ display: 'flex', gap: '30px', marginTop: '40px' }}>
              <div>
                <h4 style={{ color: 'var(--primary)', fontSize: '2rem' }}>10M+</h4>
                <p>Tons CO2e Reduced</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--accent-green)', fontSize: '2rem' }}>35+</h4>
                <p>Countries Served</p>
              </div>
            </div>
          </div>
          <div style={{ flex: 1, height: '400px', background: `url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80') center/cover`, borderRadius: '16px' }}></div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }} data-aos="fade-up">
          <h2>Leadership <span className="gradient-text">Team</span></h2>
          <p>Meet the climate experts and technologists driving our vision forward.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
          {teamMembers.map((member, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-panel"
              style={{ overflow: 'hidden', textAlign: 'center', paddingBottom: '30px' }}
              whileHover={{ y: -10 }}
            >
              <div style={{ height: '300px', background: `url('${member.image}') top/cover`, marginBottom: '20px' }}></div>
              <h3 style={{ marginBottom: '5px' }}>{member.name}</h3>
              <p style={{ color: 'var(--primary)', fontWeight: '500' }}>{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .glass-panel[style*="alignItems: 'center'"] {
            flex-direction: column !important;
          }
          .glass-panel > div:nth-child(2) {
            width: 100%;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default AboutUs;
