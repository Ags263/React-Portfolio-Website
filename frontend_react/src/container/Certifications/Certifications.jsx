import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { client, urlFor } from '../../client';
import { useTheme } from '../../context/ThemeContext';
import './Certifications.scss';
import { AppWrap } from '../../wrapper';

const Certifications = () => {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isDark } = useTheme();

  useEffect(() => {
    const query = `*[_type == "certifications" && isActive == true] | order(order asc, date desc){
      _id,
      title,
      issuer,
      date,
      image,
      credentialUrl,
      description
    }`;
    
    client.fetch(query)
      .then((data) => {
        if (data) {
          const mapped = data.map(item => ({
            ...item,
            image: item.image ? urlFor(item.image).url() : '',
          }));
          setCertifications(mapped);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching certifications:', error);
        setLoading(false);
      });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      y: 30, 
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  if (loading) {
    return (
      <div className="app__certifications-loading">
        <motion.div 
          className="loading-spinner"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Loading certifications...
        </motion.p>
      </div>
    );
  }

  return (
    <section className="app__certifications" id="certifications">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="app__certifications-header"
      >
        <div className="section-badge">
          <span>🏆</span>
          <span>Professional Growth</span>
        </div>
        <h2 className="head-text">
          My <span className="gradient-text">Certifications</span>
        </h2>
      
      </motion.div>

      <motion.div 
        className="app__certifications-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {certifications.length > 0 ? (
          certifications.map((cert, index) => (
            <motion.div
              className="app__certification-card"
              key={cert._id || index}
              variants={itemVariants}
            >
              <div className="card-background"></div>
              <div className="card-glow"></div>
              
              <div className="app__certification-image">
                {cert.image ? (
                  <img src={cert.image} alt={cert.title} />
                ) : (
                  <div className="app__certification-placeholder">
                    <div className="placeholder-icon">
                      <span>🏆</span>
                    </div>
                  </div>
                )}
                <div className="image-overlay"></div>
              </div>
              
              <div className="app__certification-content">
                <div className="content-header">
                  <h3 className="cert-title">{cert.title}</h3>
                  <div className="cert-badge">
                    <span>Certified</span>
                  </div>
                </div>
                
                <p className="cert-issuer">
                  <span className="issuer-icon">🏛️</span>
                  {cert.issuer}
                </p>

                {cert.date && (
                  <p className="cert-date">
                    <span className="date-icon">📅</span>
                    {new Date(cert.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long'
                    })}
                  </p>
                )}

                {cert.description && (
                  <p className="cert-description">{cert.description}</p>
                )}

                <div className="card-actions">
                  {cert.credentialUrl && (
                    <a 
                      href={cert.credentialUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="credential-link"
                    >
                      <span className="link-text">View Credential</span>
                      <span className="link-icon">→</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="card-number">
                {String(index + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))
        ) : (
          <motion.div
            className="app__certifications-empty"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="empty-icon">🎓</div>
            <h3>No Certifications Yet</h3>
            <p>Add your professional certifications through Sanity CMS to showcase your achievements!</p>
          </motion.div>
        )}
      </motion.div>

      
    </section>
  );
};

export default AppWrap(Certifications, 'certifications', '');