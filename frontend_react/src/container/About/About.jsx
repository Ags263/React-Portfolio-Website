import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ChevronRight } from "lucide-react";

import { images } from "../../constants";
import { client, urlFor } from "../../client";
import { AppWrap, MotionWrap } from "../../wrapper";
import "./About.scss";

const About = () => {
  const [abouts, setAbouts] = useState([]);
  const [aboutMe, setAboutMe] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const aboutsQuery = '*[_type == "abouts"]';
    const aboutMeQuery = `*[_type == "aboutme"][0]{
      profileImg,
     description,
     "resumeUrl": resume.asset -> url 
    }`;
    client.fetch(aboutsQuery).then((data) => {
      setAbouts(data);
      setIsLoading(false);
    });
    client.fetch(aboutMeQuery).then((data) => {
      setAboutMe(data);
    });
  }, []);

  const viewResumeHandler = () => {
    if (aboutMe.resumeUrl) {
      window.open(aboutMe.resumeUrl, "_blank");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      {/* Background Decoration */}
      <div style={{
        position: 'absolute',
        top: '-100px',
        left: '-100px',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-50px',
        right: '-50px',
        width: '250px',
        height: '250px',
        background: 'radial-gradient(circle, rgba(78, 205, 196, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        zIndex: 0
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(40px, 8vw, 60px)'
          }}
        >
          <h2 style={{
            fontSize: 'clamp(24px, 6vw, 48px)',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 16px 0',
            lineHeight: '1.2'
          }}>
            <span>Forward-Thinking</span> Developer,
            <br />
            <span style={{ background: 'linear-gradient(135deg, #4ecdc4 0%, #667eea 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Learning</span> Constantly
          </h2>
        </motion.div>

        {/* Main About Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'clamp(280px, 45%, 500px) 1fr',
            gap: 'clamp(30px, 5vw, 60px)',
            alignItems: 'flex-start',
            marginBottom: 'clamp(60px, 10vw, 100px)',
          }}
          className="about-grid"
        >
          {/* Profile Image Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'relative'
            }}
          >
            <div style={{
              position: 'relative',
              aspectRatio: '1',
              borderRadius: '20px',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(78, 205, 196, 0.2) 100%)',
              border: '2.5px solid rgba(102, 126, 234, 0.3)',
              boxShadow: '0 20px 60px rgba(102, 126, 234, 0.25)'
            }}>
              <img
                src={
                  aboutMe && aboutMe.profileImg
                    ? urlFor(aboutMe.profileImg)
                    : images.aboutmine
                }
                alt="Profile"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              {/* Overlay Gradient */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, transparent 100%)',
                pointerEvents: 'none'
              }} />
            </div>

            {/* Floating Badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-20px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '16px 24px',
                borderRadius: '50px',
                boxShadow: '0 12px 32px rgba(102, 126, 234, 0.4)',
                border: '2px solid rgba(255, 255, 255, 0.1)',
                fontSize: 'clamp(12px, 2vw, 14px)',
                fontWeight: '700',
                zIndex: 10,
                backdropFilter: 'blur(10px)'
              }}
            >
              Available for Work ✨
            </div>
          </motion.div>

          {/* About Text Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{
              fontSize: 'clamp(24px, 5vw, 36px)',
              fontWeight: '800',
              color: '#0c0b0b',
              marginBottom: '20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              About Me
            </h3>
            {aboutMe && aboutMe.description ? (
              <p
                style={{
                  fontSize: 'clamp(14px, 2.5vw, 16px)',
                  lineHeight: '1.8',
                  color: 'rgba(12, 11, 11, 0.8)',
                  marginBottom: '28px',
                  fontWeight: '500',
                  wordBreak: 'break-word',
                  overflow: 'visible',
                  whiteSpace: 'normal'
                }}
                dangerouslySetInnerHTML={{ __html: aboutMe.description }}
              ></p>
            ) : (
              <p style={{
                fontSize: '16px',
                color: 'rgba(12, 11, 11, 0.6)',
                fontStyle: 'italic'
              }}>Loading description...</p>
            )}
            <button
              onClick={viewResumeHandler}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: 'clamp(12px, 2.5vw, 16px) clamp(24px, 5vw, 40px)',
                borderRadius: '12px',
                fontSize: 'clamp(14px, 2.5vw, 16px)',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 12px 32px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 20px 48px rgba(102, 126, 234, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.4)';
              }}
            >
              <Download size={18} />
              Download Resume
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
        >


          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(140px, 25vw, 200px), 1fr))',
            gap: 'clamp(20px, 3vw, 30px)'
          }}>
            {isLoading ? (
              <p style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                color: 'rgba(12, 11, 11, 0.6)',
                fontSize: '16px'
              }}>Loading skills...</p>
            ) : abouts.length > 0 ?  (
              abouts.map((about, index) => (
                <motion.div
                  key={about.title + index}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  style={{
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(78, 205, 196, 0.1) 100%)',
                    border: '2px solid rgba(102, 126, 234, 0.3)',
                    borderRadius: '16px',
                    padding: 'clamp(24px, 4vw, 32px)',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.6)';
                    e.currentTarget.style.boxShadow = '0 20px 48px rgba(102, 126, 234, 0.25)';
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.25) 0%, rgba(78, 205, 196, 0.15) 100%)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.3)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(78, 205, 196, 0.1) 100%)';
                  }}
                  >
                    {/* Gradient overlay on hover */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, transparent 100%)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      pointerEvents: 'none'
                    }} />

                    {/* Image */}
                    <div style={{
                      width: 'clamp(60px, 12vw, 80px)',
                      height: 'clamp(60px, 12vw, 80px)',
                      margin: '0 auto 16px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      background: 'rgba(102, 126, 234, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid rgba(102, 126, 234, 0.2)'
                    }}>
                      <img
                        src={urlFor(about.imgUrl)}
                        alt={about.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          padding: '8px'
                        }}
                      />
                    </div>

                    {/* Title */}
                    <h3 style={{
                      fontSize: 'clamp(14px, 2.5vw, 16px)',
                      fontWeight: '700',
                      color: '#0c0b0b',
                      marginBottom: '8px',
                      margin: '0 0 8px 0'
                    }}>
                      {about.title}
                    </h3>

                    {/* Description */}
                    <p style={{
                      fontSize: 'clamp(12px, 2vw, 14px)',
                      color: 'rgba(12, 11, 11, 0.6)',
                      lineHeight: '1.5',
                      margin: 0
                    }}>
                      {about.description}
                    </p>
                  </div>
                </motion.div>
              ))
          
            ) : (
              <p style={{
              }}></p>
            )}
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: clamp"] {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 480px) {
          div[style*="gridTemplateColumns"] {
            gap: clamp(16px, 2vw, 24px) !important;
          }
        }

        /* Touch-friendly interactions */
        @media (hover: none) and (pointer: coarse) {
          button {
            min-height: 44px;
            min-width: 44px;
          }
        }
      `}</style>
    </div>
  );
};

export default AppWrap(
  MotionWrap(About, "app__about"),
  "about",
  "app__whitebg"
);