import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqData } from '../data/mockData';
import { FiChevronDown } from 'react-icons/fi';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="glass-panel" style={{ marginBottom: '20px', overflow: 'hidden' }}>
      <button 
        onClick={onClick}
        style={{ 
          width: '100%', 
          padding: '25px', 
          background: 'transparent', 
          border: 'none', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          color: 'var(--text-main)',
          fontSize: '1.2rem',
          textAlign: 'left',
          cursor: 'pointer'
        }}
      >
        <span>{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <FiChevronDown color={isOpen ? 'var(--primary)' : 'var(--text-muted)'} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ padding: '0 25px 25px 25px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ textAlign: 'center', marginBottom: '60px' }} data-aos="fade-down">
        <h2>Frequently Asked <span className="gradient-text">Questions</span></h2>
        <p>Everything you need to know about CarbonTrack and ESG reporting.</p>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }} data-aos="fade-up">
        {faqData.map((faq, idx) => (
          <FAQItem 
            key={idx} 
            question={faq.question} 
            answer={faq.answer} 
            isOpen={openIndex === idx} 
            onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default FAQ;
