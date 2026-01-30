// BlogSection Configuration
// Customize the blog section appearance and behavior

export const blogConfig = {
  // Pagination
  blogsPerPage: 8,
  
  // Reading time calculation
  wordsPerMinute: 200,
  minReadTime: 3,
  
  // UI Colors & Gradients
  colors: {
    primary: {
      start: '#667eea',
      end: '#764ba2'
    },
    accent: '#4ecdc4',
    danger: '#ff6b6b',
    success: '#4ECB71',
    warning: '#FFD700',
    text: {
      primary: '#0c0b0b',
      secondary: '#666666',
      light: '#999999'
    },
    background: {
      light: 'rgba(255, 255, 255, 0.05)',
      lighter: 'rgba(255, 255, 255, 0.1)',
      dark: 'rgba(0, 0, 0, 0.8)'
    }
  },
  
  // Status badges
  badges: {
    featured: {
      label: 'Featured',
      icon: '⭐',
      color: '#FFD700'
    },
    new: {
      label: 'New',
      icon: '✨',
      color: '#4ECB71',
      daysThreshold: 7
    },
    popular: {
      label: 'Popular',
      icon: '🔥',
      color: '#FF6B6B',
      likesThreshold: 50
    }
  },
  
  // Reactions
  reactions: ['❤️', '🔥', '💯', '🚀', '👏'],
  
  // Sort options
  sortOptions: [
    { value: 'latest', label: 'Latest', icon: '📅' },
    { value: 'popular', label: 'Most Liked', icon: '❤️' },
    { value: 'trending', label: 'Trending', icon: '📈' }
  ],
  
  // View modes
  viewModes: {
    grid: { label: 'Grid', icon: '⊞' },
    list: { label: 'List', icon: '☰' }
  },
  
  // Default filters
  defaultSort: 'latest',
  defaultView: 'grid',
  defaultCategory: 'all',
  
  // Animation settings
  animations: {
    enabled: true,
    duration: 0.3, // seconds
    delay: 0.1 // seconds between cards
  },
  
  // Search
  searchPlaceholder: 'Search blogs...',
  minSearchLength: 2,
  
  // Modal settings
  modalMaxWidth: '900px',
  modalMaxHeight: '90vh',
  
  // Video settings
  youtubeResponsiveRatio: '56.25%', // 16:9
  autoPlayVideo: false,
  showVideoControls: true,
  
  // Comment settings
  commentsEnabled: true,
  maxCommentsDisplay: 'all', // or number like 10
  commentPlaceholder: 'Share your thoughts...',
  anonymousName: 'Anonymous',
  
  // Features
  features: {
    likes: true,
    views: true,
    comments: true,
    share: true,
    bookmarks: true,
    readingProgress: true,
    statusBadges: true,
    categories: true,
    search: true,
    sort: true
  }
};

// Animation keyframes
export const animationKeyframes = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(5deg); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 0.8; }
  }

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  .blog-card {
    animation: fadeInUp 0.6s ease forwards;
    opacity: 0;
  }
`;

// Helper function to get colors
export const getColor = (colorPath) => {
  const keys = colorPath.split('.');
  let value = blogConfig.colors;
  
  for (let key of keys) {
    value = value[key];
  }
  
  return value;
};

// Helper function to get badge config
export const getBadgeConfig = (badgeName) => {
  return blogConfig.badges[badgeName];
};

// Helper function to format read time
export const formatReadTime = (minutes) => {
  if (minutes < 1) return 'Quick read';
  return `${minutes} min read`;
};

export default blogConfig;
