import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/mockData';
import { FiSearch, FiArrowRight } from 'react-icons/fi';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container section"
    >
      <div style={{ textAlign: 'center', marginBottom: '50px' }} data-aos="fade-down">
        <h2>Climate <span className="gradient-text">Intelligence Blog</span></h2>
        <p>Insights, news, and trends in sustainability and green tech.</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '60px' }} data-aos="fade-up">
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '10px 20px', width: '100%', maxWidth: '600px', borderRadius: '30px' }}>
          <FiSearch style={{ color: 'var(--text-muted)', fontSize: '20px', marginRight: '15px' }} />
          <input 
            type="text" 
            placeholder="Search articles by title or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-main)', 
              width: '100%', 
              outline: 'none',
              fontSize: '16px'
            }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '40px' }}>
        {filteredPosts.map((post, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel"
            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            whileHover={{ y: -10 }}
          >
            <div style={{ height: '250px', background: `url('${post.image}') center/cover` }}></div>
            <div style={{ padding: '30px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '14px' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{post.category}</span>
                <span style={{ color: 'var(--text-muted)' }}>{post.date}</span>
              </div>
              <h3 style={{ marginBottom: '20px', fontSize: '1.4rem' }}>{post.title}</h3>
              <div style={{ marginTop: 'auto' }}>
                <button className="btn btn-outline" style={{ padding: '8px 20px', fontSize: '14px', width: '100%' }}>
                  Read Article <FiArrowRight style={{ marginLeft: '10px' }}/>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '40px' }}>
          No articles found matching your search.
        </div>
      )}

    </motion.div>
  );
};

export default Blog;
