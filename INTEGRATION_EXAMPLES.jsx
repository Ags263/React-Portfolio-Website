/**
 * BlogSection Component - Integration Guide & Examples
 * 
 * This file shows how to integrate and use the BlogSection component
 * in your React Portfolio Website
 */

// ============================================
// BASIC USAGE
// ============================================

import React from 'react';
import BlogSection from './container/BlogSection/BlogSection';

function App() {
  return (
    <div>
      {/* Other sections */}
      <BlogSection />
      {/* Other sections */}
    </div>
  );
}

export default App;

// ============================================
// INTEGRATION IN NAVBAR/ROUTING
// ============================================

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BlogSection from './container/BlogSection/BlogSection';

function MainApp() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<BlogSection />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

// ============================================
// WITH SCROLL TO TOP
// ============================================

import { useEffect } from 'react';
import BlogSection from './container/BlogSection/BlogSection';

function BlogPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return <BlogSection />;
}

// ============================================
// CUSTOM WRAPPER
// ============================================

import React from 'react';
import BlogSection from './container/BlogSection/BlogSection';

function BlogContainer() {
  return (
    <div className="blog-container" style={{ paddingTop: '80px' }}>
      {/* Optional header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>Welcome to My Blog</h1>
        <p>Insights, tutorials, and thoughts on web development</p>
      </div>
      
      {/* BlogSection component */}
      <BlogSection />
      
      {/* Optional footer */}
      <div style={{ textAlign: 'center', marginTop: '60px', padding: '40px' }}>
        <p>Subscribe to get updates on new posts</p>
      </div>
    </div>
  );
}

export default BlogContainer;

// ============================================
// WITH ERROR BOUNDARY
// ============================================

import React from 'react';
import BlogSection from './container/BlogSection/BlogSection';

class BlogErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.log('Blog Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <h2>⚠️ Something went wrong with the blog</h2>
          <p>Please try refreshing the page</p>
          <button onClick={() => window.location.reload()}>
            Refresh Page
          </button>
        </div>
      );
    }

    return <BlogSection />;
  }
}

export default BlogErrorBoundary;

// ============================================
// WITH LOADING STATE
// ============================================

import React, { useState, useEffect } from 'react';
import BlogSection from './container/BlogSection/BlogSection';

function BlogPageWithLoader() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simulate load time
    const timer = setTimeout(() => setIsReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh'
      }}>
        <div className="loader">Loading blog...</div>
      </div>
    );
  }

  return <BlogSection />;
}

// ============================================
// LAZY LOADING WITH REACT
// ============================================

import React, { Suspense, lazy } from 'react';

const BlogSection = lazy(() => import('./container/BlogSection/BlogSection'));

function LazyBlogPage() {
  return (
    <Suspense fallback={<div>Loading blog...</div>}>
      <BlogSection />
    </Suspense>
  );
}

// ============================================
// WITH CUSTOM STYLING
// ============================================

import React from 'react';
import BlogSection from './container/BlogSection/BlogSection';
import './styles/blog-custom.css';

function StyledBlogSection() {
  return (
    <div className="custom-blog-wrapper">
      <BlogSection />
    </div>
  );
}

// CSS file (blog-custom.css):
/*
.custom-blog-wrapper {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 0;
}

.custom-blog-wrapper section {
  background: white;
}
*/

// ============================================
// WITH ANALYTICS TRACKING
// ============================================

import React, { useEffect } from 'react';
import BlogSection from './container/BlogSection/BlogSection';

function BlogWithAnalytics() {
  useEffect(() => {
    // Track blog section view
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_path: '/blog',
        page_title: 'Blog Section'
      });
    }
  }, []);

  return <BlogSection />;
}

// ============================================
// COMPLETE PORTFOLIO INTEGRATION EXAMPLE
// ============================================

import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Header from './container/Header/Header';
import About from './container/About/About';
import Experience from './container/Experience/Experience';
import Skills from './container/Skills/Skills';
import BlogSection from './container/BlogSection/BlogSection';
import Contact from './container/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <Navbar />

      {/* Main sections */}
      <Header />
      <About />
      <Experience />
      <Skills />
      
      {/* Blog Section - Feature Showcase */}
      <section id="blog">
        <BlogSection />
      </section>

      {/* Rest of portfolio */}
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

// ============================================
// WITH THEME CONTEXT
// ============================================

import React, { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';
import BlogSection from './container/BlogSection/BlogSection';

function ThemedBlogSection() {
  const { theme } = useContext(ThemeContext);

  return (
    <div style={{
      backgroundColor: theme === 'dark' ? '#1a1a1a' : '#ffffff',
      color: theme === 'dark' ? '#ffffff' : '#000000'
    }}>
      <BlogSection />
    </div>
  );
}

// ============================================
// ENVIRONMENT-SPECIFIC CONFIGURATION
// ============================================

// config.js
const config = {
  development: {
    sanityProjectId: 'dev-project-id',
    sanityDataset: 'development',
    apiVersion: '2023-05-03'
  },
  production: {
    sanityProjectId: 'prod-project-id',
    sanityDataset: 'production',
    apiVersion: '2023-05-03'
  }
};

const env = process.env.NODE_ENV || 'development';
export default config[env];

// ============================================
// COMPONENT WITH PROPS (FUTURE ENHANCEMENT)
// ============================================

/*
// This shows how you could enhance the component to accept props:

interface BlogSectionProps {
  blogsPerPage?: number;
  defaultSort?: 'latest' | 'popular' | 'trending';
  enableComments?: boolean;
  enableSharing?: boolean;
  theme?: 'light' | 'dark';
}

function BlogSection({
  blogsPerPage = 8,
  defaultSort = 'latest',
  enableComments = true,
  enableSharing = true,
  theme = 'light'
}: BlogSectionProps) {
  // ... component code
}
*/

// ============================================
// TESTING EXAMPLE
// ============================================

/*
import { render, screen } from '@testing-library/react';
import BlogSection from './container/BlogSection/BlogSection';

describe('BlogSection', () => {
  test('renders blog section title', () => {
    render(<BlogSection />);
    const heading = screen.getByText('My Blog');
    expect(heading).toBeInTheDocument();
  });

  test('renders search input', () => {
    render(<BlogSection />);
    const searchInput = screen.getByPlaceholderText('Search blogs...');
    expect(searchInput).toBeInTheDocument();
  });

  test('displays loading state initially', () => {
    render(<BlogSection />);
    // Check for loading indicators
  });
});
*/

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

import React, { useMemo } from 'react';
import BlogSection from './container/BlogSection/BlogSection';

function OptimizedBlogPage() {
  // Memoize component to prevent unnecessary re-renders
  const memoizedBlog = useMemo(() => <BlogSection />, []);

  return (
    <div>
      {memoizedBlog}
    </div>
  );
}

// ============================================
// ACCESSIBILITY ENHANCEMENT
// ============================================

function AccessibleBlogSection() {
  return (
    <section
      role="main"
      aria-label="Blog posts section"
      className="blog-section"
    >
      <h1 id="blog-heading">My Blog</h1>
      <div aria-describedby="blog-heading">
        <BlogSection />
      </div>
    </section>
  );
}

// ============================================
// EXPORT ALL EXAMPLES
// ============================================

export {
  App,
  MainApp,
  BlogPage,
  BlogContainer,
  BlogErrorBoundary,
  BlogPageWithLoader,
  LazyBlogPage,
  StyledBlogSection,
  BlogWithAnalytics,
  ThemedBlogSection,
  OptimizedBlogPage,
  AccessibleBlogSection
};
