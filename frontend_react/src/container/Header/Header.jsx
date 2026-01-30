import React from "react";
import { motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Sparkles, Download, Mail, Github, Linkedin } from "lucide-react";

import { AppWrap } from "../../wrapper";
import { images } from "../../constants";
import { client } from "../../client";
import { useTheme } from "../../context/ThemeContext";
import "./Header.scss";

const scaleVariants = {
  whileInView: {
    scale: [0, 1],
    opacity: [0, 1],
  },
  transition: {
    duration: 0.3,
    ease: "easeInOut",
  },
};

const taglines = [
  'Software Developer',
  'Problem Solver',
  'Clean Code Focused',
  'Automation & AI Curious',
  'Logical Thinker',
  'Building Real-World Projects',
  'Learning by Building',
  'Modern Tech Explorer',
];


// Floating particles for background ambiance
const FloatingParticle = ({ index }) => {
  const size = Math.random() * 3 + 1;
  const duration = Math.random() * 25 + 20;
  const delay = index * 0.2;
  const xOffset = Math.random() * 200 - 100;
  const yOffset = Math.random() * -300 - 100;

  return (
    <motion.div
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{
        opacity: [0, 0.4, 0],
        x: [0, xOffset, xOffset * 1.5],
        y: [0, yOffset, yOffset * 1.2],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut",
      }}
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.6) 0%, transparent 70%)',
        pointerEvents: 'none',
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
    />
  );
};

// Gradient orb component - adjusted for white background
const GradientOrb = ({ color, delay, size = 400, blur = 100, position }) => (
  <motion.div
    animate={{
      y: [0, -40, 0],
      x: [0, 20, 0],
      scale: [1, 1.15, 1],
    }}
    transition={{
      duration: 8 + delay,
      repeat: Infinity,
      delay: delay,
      ease: "easeInOut",
    }}
    style={{
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      filter: `blur(${blur}px)`,
      opacity: 0.12, // Reduced opacity for white background
      pointerEvents: 'none',
      ...position,
    }}
  />
);

const Header = () => {
  const [typewriterText] = useTypewriter({
    words: taglines,
    loop: 0,
    typeSpeed: 70,
    deleteSpeed: 40,
    delaySpeed: 2000,
  });
  
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const [scrollY, setScrollY] = useState(0);
  const headerRef = useRef(null);
  const [resumeUrl, setResumeUrl] = useState("");
  const { isDark } = useTheme();

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const query = `*[_type == "resume" && isActive == true][0]{ "url": resumeFile.asset->url }`;
        const result = await client.fetch(query);
        if (result?.url) {
          setResumeUrl(result.url);
        }
      } catch (error) {
        console.error('Error fetching resume:', error);
      }
    };
    fetchResume();

    const handleMouseMove = (e) => {
      if (headerRef.current) {
        const rect = headerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <header 
      ref={headerRef}
      className="app__header app__flex" 
      aria-label="Hero section"
    >
      {/* Animated Background */}
      <div className="header-background">
        {/* Gradient Orbs - softer for white background */}
        <GradientOrb 
          color="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" 
          delay={0} 
          size={600} 
          blur={140}
          position={{ top: '-10%', left: '-5%' }}
        />
        <GradientOrb 
          color="linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)" 
          delay={2} 
          size={500} 
          blur={130}
          position={{ bottom: '-10%', right: '-5%' }}
        />
        <GradientOrb 
          color="linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)" 
          delay={4} 
          size={450} 
          blur={120}
          position={{ top: '30%', right: '10%' }}
        />

        {/* Floating Particles */}
        <div className="particles-container">
          {[...Array(20)].map((_, i) => (
            <FloatingParticle key={`particle-${i}`} index={i} />
          ))}
        </div>

        {/* Grid Pattern */}
        <div className="grid-pattern" />

        {/* Gradient Overlay */}
        <div className="gradient-overlay" />
      </div>

      {/* Main Content */}
      <motion.div
        className="header-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Content - Text */}
        <motion.div className="header-text-section" variants={itemVariants}>
          {/* Status Badge */}
          <motion.div
            className="status-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <motion.div 
              className="status-dot"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <span className="status-text">Available for opportunities</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="heading-wrapper">
            <h1 className="main-heading">
              Hi, I'm{' '}
              <motion.span
                className="name-highlight"
                animate={{
                  backgroundPosition: ['0% center', '100% center', '0% center'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                Ashish
              </motion.span>
            </h1>
          </motion.div>

          {/* Typewriter Subtitle */}
          <motion.div variants={itemVariants} className="typewriter-wrapper">
            <motion.span className="typewriter-text">
              {typewriterText}
            </motion.span>
            <Cursor cursorStyle="|" />
          </motion.div>

          {/* Description */}
          <motion.p variants={itemVariants} className="hero-description">
            Curious technologist building and learning through hands-on projects.Exploring software, automation, and AI technologies to solve real problems.

          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="cta-buttons">
            <motion.a
              href="#contact"
              className="btn btn-primary"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail size={20} />
              Get In Touch
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight size={18} />
              </motion.div>
            </motion.a>

            {resumeUrl && (
              <motion.a
                href={resumeUrl}
                download
                className="btn btn-secondary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download size={20} />
                Download CV
              </motion.a>
            )}
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="social-links">
            <motion.a 
              href="https://github.com/Ags263" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={22} />
            </motion.a>
            <motion.a 
              href="https://www.linkedin.com/in/ashish-behera-profile/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin size={22} />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div 
          className="header-image-section" 
          variants={itemVariants}
        >
          <motion.div
            className="image-container"
            animate={{
              x: (mousePosition.x - 0.5) * 30,
              y: (mousePosition.y - 0.5) * 30,
            }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 30,
            }}
          >
            {/* Animated Glow Ring */}
            <motion.div
              className="glow-ring"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: {
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                },
                scale: {
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            />

            {/* Profile Image */}
            <motion.div className="profile-image-wrapper">
              <motion.img
                src={images.profile}
                alt="Ashish - Full Stack Developer"
                className="profile-image"
                whileHover={{
                  scale: 1.05,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 20,
                }}
              />
              
              {/* Decorative Elements */}
              <motion.div 
                className="image-decoration decoration-1"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles size={24} />
              </motion.div>
              
              <motion.div 
                className="image-decoration decoration-2"
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <Sparkles size={20} />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="scroll-arrow"
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ↓
        </motion.div>
      </motion.div>
    </header>
  );
};

export default AppWrap(Header, "home");