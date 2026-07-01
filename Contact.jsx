import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiMail, FiPhone, FiSend } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ textAlign: 'center', marginBottom: '60px' }} data-aos="fade-down">
        <h2>Get in <span className="gradient-text">Touch</span></h2>
        <p>Start your journey to Net-Zero today.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
        
        {/* Contact Info & Map */}
        <div data-aos="fade-right">
          <div className="glass-panel" style={{ padding: '40px', marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '30px' }}>Global Headquarters</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(0, 210, 255, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--primary)', fontSize: '20px' }}>
                  <FiMapPin />
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>San Francisco, CA</h4>
                  <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>100 Sustainability Way, Suite 400</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(0, 255, 135, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--accent-green)', fontSize: '20px' }}>
                  <FiMail />
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>Email Us</h4>
                  <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>hello@carbontrack.io</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(58, 123, 213, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#3a7bd5', fontSize: '20px' }}>
                  <FiPhone />
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>Call Us</h4>
                  <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>+1 (800) 555-0199</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Placeholder */}
          <div className="glass-panel" style={{ height: '300px', background: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80') center/cover`, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', width: '100%', height: '100%', background: 'rgba(7,9,11,0.6)' }}></div>
            <div style={{ position: 'relative', zIndex: 1, padding: '15px 30px', background: 'var(--primary)', color: '#000', fontWeight: 'bold', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FiMapPin /> View Interactive Map
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-panel" style={{ padding: '50px' }} data-aos="fade-left">
          <h3 style={{ marginBottom: '30px' }}>Send us a message</h3>
          
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ padding: '40px', textAlign: 'center', background: 'rgba(0, 255, 135, 0.1)', borderRadius: '16px', border: '1px solid var(--accent-green)' }}
            >
              <h3 style={{ color: 'var(--accent-green)', marginBottom: '10px' }}>Message Sent!</h3>
              <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Full Name</label>
                  <input 
                    type="text" required
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                    style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)', borderRadius: '8px', color: '#fff', outline: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Company</label>
                  <input 
                    type="text" required
                    value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})}
                    style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)', borderRadius: '8px', color: '#fff', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Email Address</label>
                <input 
                  type="email" required
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                  style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)', borderRadius: '8px', color: '#fff', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>How can we help?</label>
                <textarea 
                  required rows="5"
                  value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                  style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'vertical' }}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', padding: '15px' }}>
                Send Message <FiSend style={{ marginLeft: '10px' }} />
              </button>
            </form>
          )}
        </div>

      </div>

      <style>{`
        input:focus, textarea:focus {
          border-color: var(--primary) !important;
          background: rgba(0, 210, 255, 0.05) !important;
        }
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: '1fr 1fr'"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Contact;
