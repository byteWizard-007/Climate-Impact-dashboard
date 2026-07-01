import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTarget, FiTrendingDown, FiShield, FiGlobe, FiCloudLightning } from 'react-icons/fi';
import { features, caseStudies } from '../data/mockData';

const Counter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}</span>;
};

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition"
    >
      {/* Hero Section */}
      <section className="section" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center', position: 'relative', zIndex: 2 }}>
          <div data-aos="fade-right">
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '20px' }}
            >
              Measure Today. <br/><span className="gradient-text">Reduce Tomorrow.</span>
            </motion.h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '40px', maxWidth: '500px' }}>
              The most advanced climate intelligence platform for modern enterprises. Track, analyze, and reduce your carbon footprint with AI-driven insights.
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Link to="/tracker" className="btn btn-primary">Start Tracking <FiArrowRight style={{ marginLeft: '10px' }}/></Link>
              <Link to="/contact" className="btn btn-outline">Request Demo</Link>
            </div>
            
            <div style={{ display: 'flex', gap: '40px', marginTop: '60px' }}>
              <div>
                <h3 style={{ fontSize: '2rem', color: 'var(--accent-green)' }}><Counter end={500} />+</h3>
                <p>Enterprise Clients</p>
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', color: 'var(--primary)' }}><Counter end={10} />M+</h3>
                <p>Tons CO2 Reduced</p>
              </div>
            </div>
          </div>
          
          <div style={{ position: 'relative', height: '600px' }} data-aos="zoom-in" data-aos-delay="200">
            {/* 3D Earth Illusion with floating animation */}
            <motion.div
              animate={{ y: [-20, 20, -20], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: '100%',
                height: '100%',
                background: `url('https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80') center/cover`,
                borderRadius: '50%',
                boxShadow: '0 0 100px rgba(0, 210, 255, 0.4) inset, 0 0 50px rgba(0, 255, 135, 0.2)',
                position: 'relative'
              }}
            >
              {/* Floating Icons */}
              <motion.div 
                animate={{ y: [0, -15, 0] }} transition={{ duration: 3, repeat: Infinity }}
                className="glass-panel" style={{ position: 'absolute', top: '10%', left: '-10%', padding: '15px', borderRadius: '50%', fontSize: '24px' }}>
                <FiCloudLightning color="var(--primary)" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 20, 0] }} transition={{ duration: 4, repeat: Infinity }}
                className="glass-panel" style={{ position: 'absolute', bottom: '20%', right: '-5%', padding: '20px', borderRadius: '50%', fontSize: '30px' }}>
                <FiGlobe color="var(--accent-green)" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why CarbonTrack */}
      <section className="section" style={{ background: 'rgba(0,0,0,0.3)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }} data-aos="fade-up">
            <h2>Why <span className="gradient-text">CarbonTrack?</span></h2>
            <p>Comprehensive solutions for modern sustainability goals.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {features.map((feature, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '40px' }} data-aos="fade-up" data-aos-delay={idx * 100}>
                <div style={{ fontSize: '40px', color: 'var(--primary)', marginBottom: '20px' }}>
                  {idx === 0 ? <FiTrendingDown /> : idx === 1 ? <FiShield /> : <FiTarget />}
                </div>
                <h3>{feature.title}</h3>
                <p style={{ marginTop: '15px' }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials / Partners CTA */}
      <section className="section">
        <div className="container">
          <div className="glass-panel" style={{ padding: '60px', textAlign: 'center', background: 'linear-gradient(45deg, rgba(20,24,28,0.9), rgba(0,210,255,0.1))' }} data-aos="zoom-in">
            <h2 style={{ fontSize: '3rem', marginBottom: '20px' }}>Ready to achieve Net-Zero?</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto' }}>
              Join hundreds of enterprises already using CarbonTrack to lead the transition to a sustainable future.
            </p>
            <Link to="/calculator" className="btn btn-primary" style={{ padding: '15px 40px', fontSize: '1.2rem' }}>Calculate Your Impact</Link>
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default Home;
