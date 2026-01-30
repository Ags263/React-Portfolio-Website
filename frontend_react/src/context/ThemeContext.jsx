import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  // Force light mode across the app. This disables dark-mode by default.
  const [isDark] = useState(false);

  useEffect(() => {
    // Ensure any existing dark class is removed and localStorage is set to light
    document.body.classList.remove('dark');
    try {
      localStorage.setItem('theme', 'light');
    } catch (e) {
      // ignore
    }
  }, []);

  // noop toggle to preserve API but keep UI in light mode
  const toggleTheme = () => {};

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
