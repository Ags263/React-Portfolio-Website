import React, { useEffect, useState } from "react";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { images } from "../../constants";
import "./Navbar.scss";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "blog", label: "Blog" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" }
  ];

  const socialLinks = [
    { 
      icon: Github, 
      href: "https://github.com/Ags263", 
      label: "GitHub",
      color: "#333"
    },
    { 
      icon: Linkedin, 
      href: "https://linkedin.com", 
      label: "LinkedIn",
      color: "#0077b5"
    },
  ];

  const handleNavigate = (item) => {
    setActiveLink(item);
    setToggle(false);

    const element = document.getElementById(item);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Detect scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      navLinks.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActiveLink(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = toggle ? "hidden" : "unset";
    return () => (document.body.style.overflow = "unset");
  }, [toggle]);

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {toggle && (
          <motion.div
            className="navbar-backdrop"
            onClick={() => setToggle(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>

      <motion.nav
        className={`app__navbar ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="navbar-container">
          {/* Logo */}
          <motion.div
            className="app__navbar-logo"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("home");
              }}
            >
              <img src={images.logo} alt="Logo" />
            </a>
          </motion.div>

          {/* Desktop Links */}
          <ul className="app__navbar-links">
            {navLinks.map(({ id, label }) => (
              <motion.li
                key={id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href={`#${id}`}
                  className={activeLink === id ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(id);
                  }}
                >
                  {label}
                  {activeLink === id && (
                    <motion.span
                      className="active-indicator"
                      layoutId="activeIndicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              </motion.li>
            ))}
          </ul>

          {/* Desktop Social Icons */}
          <div className="app__navbar-social">
            
            
            <motion.a
              href="https://wa.me/918424882427"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={18} />
              <span>Open to Work</span>
            </motion.a>
          </div>

          {/* Mobile Menu Icon */}
          <div className="app__navbar-menu">
            <motion.button
              className="menu-button"
              onClick={() => setToggle(true)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Open menu"
            >
              <HiMenuAlt4 />
            </motion.button>

            {/* Mobile Menu Drawer */}
            <AnimatePresence>
              {toggle && (
                <motion.div
                  className="mobile-drawer"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  {/* Close Button */}
                  <motion.button
                    className="close-button"
                    onClick={() => setToggle(false)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Close menu"
                  >
                    <HiX />
                  </motion.button>

                  {/* Mobile Logo */}
                  <div className="mobile-logo">
                    <img src={images.logo} alt="Logo" />
                  </div>

                  {/* Mobile Navigation Links */}
                  <motion.ul
                    className="mobile-links"
                    initial="closed"
                    animate="open"
                    variants={{
                      open: {
                        transition: { staggerChildren: 0.07, delayChildren: 0.2 },
                      },
                      closed: {
                        transition: { staggerChildren: 0.05, staggerDirection: -1 },
                      },
                    }}
                  >
                    {navLinks.map(({ id, label }, index) => (
                      <motion.li
                        key={id}
                        variants={{
                          open: {
                            y: 0,
                            opacity: 1,
                            transition: {
                              y: { stiffness: 1000, velocity: -100 },
                            },
                          },
                          closed: {
                            y: 50,
                            opacity: 0,
                            transition: {
                              y: { stiffness: 1000 },
                            },
                          },
                        }}
                        whileHover={{ x: 8 }}
                      >
                        <a
                          href={`#${id}`}
                          className={activeLink === id ? "active" : ""}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(id);
                          }}
                        >
                          <span className="link-number">0{index + 1}</span>
                          {label}
                        </a>
                      </motion.li>
                    ))}
                  </motion.ul>

                  {/* Mobile Social Links */}
                  <motion.div
                    className="mobile-social"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <p className="social-label">Connect With Me</p>
                    <div className="social-icons">
                      {socialLinks.map(({ icon: Icon, href, label }) => (
                        <motion.a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="social-icon"
                          whileHover={{ scale: 1.1, y: -3 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setToggle(false)}
                          aria-label={label}
                        >
                          <Icon size={22} />
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>

                  {/* Mobile CTA */}
                  <motion.div
                    className="mobile-cta"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <motion.a
                      href="https://wa.me/YOUR_PHONE_NUMBER?text=Hi%20I%20have%20a%20job%20opportunity%20for%20you"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-button-mobile"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaWhatsapp size={20} />
                      Job Opportunity
                    </motion.a>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;