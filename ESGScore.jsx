import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { esgScores, esgHistory } from '../data/mockData';

const ScoreRing = ({ title, score, color, delay }) => {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="glass-panel" 
      style={{ padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      <div style={{ position: 'relative', width: '120px', height: '120px' }}>
        <svg width="120" height="120" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
          <motion.circle 
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 2, delay: delay + 0.5, ease: "easeOut" }}
            cx="50" cy="50" r="45" fill="none" stroke={color} strokeWidth="10" 
            strokeDasharray={circumference}
            strokeLinecap="round"
          />
        </svg>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '28px', fontWeight: 'bold' }}>
          {score}
        </div>
      </div>
      <h4 style={{ marginTop: '20px', color: 'var(--text-muted)' }}>{title}</h4>
    </motion.div>
  );
};

const ESGScore = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ marginBottom: '50px', textAlign: 'center' }} data-aos="fade-down">
        <h2>Corporate <span className="gradient-text">ESG Score</span></h2>
        <p>Your Environmental, Social, and Governance performance overview.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginBottom: '60px' }}>
        <ScoreRing title="Environmental" score={esgScores.environmental} color="var(--accent-green)" delay={0.1} />
        <ScoreRing title="Social" score={esgScores.social} color="var(--primary)" delay={0.3} />
        <ScoreRing title="Governance" score={esgScores.governance} color="#3a7bd5" delay={0.5} />
        <ScoreRing title="Overall Score" score={esgScores.overall} color="#fff" delay={0.7} />
      </div>

      <div className="glass-panel" style={{ padding: '40px' }} data-aos="fade-up">
        <h3 style={{ marginBottom: '30px' }}>Historical ESG Performance</h3>
        <div style={{ width: '100%', height: '400px' }}>
          <ResponsiveContainer>
            <BarChart data={esgHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="year" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" domain={[0, 100]} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)' }} />
              <Bar dataKey="env" name="Environmental" fill="var(--accent-green)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="soc" name="Social" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="gov" name="Governance" fill="#3a7bd5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default ESGScore;
