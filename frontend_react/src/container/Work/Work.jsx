import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { client, urlFor } from "../../client";
import { useTheme } from "../../context/ThemeContext";
import "./Work.scss";
import { AppWrap, MotionWrap } from '../../wrapper';

const techIconMap = {
  All: "🌟",
  "React JS": "⚛️",
  JavaScript: "🟨",
  "Node JS": "🟢",
  Python: "🐍",
  Java: "☕",
  "HTML/CSS": "🎨",
  "Full Stack": "⚡",
  Mobile: "📱",
};

const Work = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [filterWorks, setFilterWorks] = useState([]);
  const [works, setWorks] = useState([]);
  const { isDark } = useTheme();

  useEffect(() => {
    const query = '*[_type == "works"]';
    client.fetch(query).then((data) => {
      setWorks(data);
      setFilterWorks(data);
    });
  }, []);

  const filters = [
    "All",
    "React JS",
    "JavaScript",
    "Node JS",
    "Python",
    "Java",
    "HTML/CSS",
    "Full Stack",
    "Mobile",
  ];

  const handleFilter = (item) => {
    setActiveFilter(item);
    if (item === "All") {
      setFilterWorks(works);
    } else {
      setFilterWorks(
        works.filter(
          (work) =>
            work.tags?.some((tag) =>
              tag.toLowerCase().includes(item.toLowerCase())
            ) ||
            work.techstack?.some((tech) =>
              tech.toLowerCase().includes(item.toLowerCase())
            )
        )
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="work-container">
      <motion.div 
        className="work-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Featured Projects</h1>
        <p className="subtitle">Showcasing innovation through code</p>
      </motion.div>

      <motion.div 
        className="filters"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {filters.map((item, index) => (
          <motion.button
            key={index}
            onClick={() => handleFilter(item)}
            className={activeFilter === item ? "active" : ""}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <span className="icon">{techIconMap[item] || "💼"}</span>
            <span className="text">{item}</span>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div 
          className="work-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={activeFilter}
        >
          {filterWorks.map((work, index) => (
            <motion.div 
              key={work._id || index} 
              className="work-card"
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              layout
            >
              <div className="card-image-wrapper">
                <img src={urlFor(work.imgUrl)} alt={work.title} />
                <div className="image-overlay">
                  <div className="overlay-content">
                    <span>View Project</span>
                  </div>
                </div>
              </div>

              <div className="card-content">
                <h3>{work.title}</h3>
                <p>{work.description}</p>

                <div className="tags">
                  {work.techstack?.map((tech, i) => (
                    <motion.span 
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * i }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="links">
                  {work.projectLink && (
                    <motion.a 
                      href={work.projectLink} 
                      target="_blank" 
                      rel="noreferrer"
                      className="btn-primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Live Demo</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </motion.a>
                  )}
                  {work.codeLink && (
                    <motion.a 
                      href={work.codeLink} 
                      target="_blank" 
                      rel="noreferrer"
                      className="btn-secondary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Source Code</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M5 3L1 8L5 13M11 3L15 8L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default AppWrap(
  MotionWrap(Work, "app__works"),
  "work",
  "app__primarybg"
);