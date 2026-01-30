import React, { useState, useEffect } from "react";
import imageUrlBuilder from '@sanity/image-url';

import { 
  Search, 
  Filter, 
  Heart, 
  Eye, 
  X, 
  Calendar, 
  User, 
  Clock, 
  ArrowRight,
  MessageCircle,
  Share2,
  Bookmark,
  Tag,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Zap,
  Award,
  Flame,
  AlertCircle,
  Copy,
  Check,
  BarChart3
} from "lucide-react";
import { client, urlFor } from "../../client";
import { PortableText } from "@portabletext/react";

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [comment, setComment] = useState("");
  const [commentName, setCommentName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedCode, setCopiedCode] = useState(null);
  const [readingProgress, setReadingProgress] = useState(0);
  const [userReaction, setUserReaction] = useState({});
  const blogsPerPage = 8;

  const reactions = ['❤️', '🔥', '💯', '🚀', '👏'];

  // Extract YouTube video ID from URL
  const extractYouTubeId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  // Calculate reading time
  const calculateReadingTime = (text) => {
    const wordsPerMinute = 200;
    const words = text?.split(/\s+/).length || 0;
    return Math.ceil(words / wordsPerMinute) || 3;
  };

  // Get blog status badge
  const getBlogStatus = (blog) => {
    const createdDays = (new Date() - new Date(blog.publishedAt)) / (1000 * 60 * 60 * 24);
    if (blog.featured) return { label: 'Featured', color: '#FFD700', icon: '⭐' };
    if (createdDays < 7) return { label: 'New', color: '#4ECB71', icon: '✨' };
    if ((blog.likes || 0) > 50) return { label: 'Popular', color: '#FF6B6B', icon: '🔥' };
    return null;
  };

  // REAL SANITY FETCH
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const query = `*[_type == "blog"] | order(publishedAt desc) {
          _id,
          title,
          slug,
          thumbnail,
          shortDescription,
          fullDescription,
          youtubeUrl,
          video {
            asset-> {
              _id,
              url
            }
          },
          likes,
          views,
          publishedAt,
          readTime,
          featured,
          author->{
            name,
            image,
            slug,
            bio
          },
          categories[]->{
            title,
            slug
          },
          tags,
          seo,
          "comments": *[_type == "comment" && references(^._id)] | order(_createdAt desc) {
            _id,
            _key,
            name,
            text,
            _createdAt
          }
        }`;
        
        const data = await client.fetch(query);
        const enrichedData = data.map(blog => ({
          ...blog,
          readTime: blog.readTime || calculateReadingTime(blog.fullDescription)
        }));
        setBlogs(enrichedData);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching blogs:', error);
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // ✅ REAL LIKE FUNCTION with Sanity update
  const handleLike = async (id) => {
    try {
      await client.patch(id).setIfMissing({ likes: 0 }).inc({ likes: 1 }).commit();
      setBlogs(prev => prev.map(blog => blog._id === id ? { ...blog, likes: (blog.likes || 0) + 1 } : blog));
      if (selectedBlog && selectedBlog._id === id) {
        setSelectedBlog(prev => ({ ...prev, likes: (prev.likes || 0) + 1 }));
      }
    } catch (err) {
      console.error("Error updating likes:", err);
    }
  };


  // Bookmark toggle
const handleBookmark = (blogId) => {
    setBlogs(prev =>
      prev.map(blog =>
        blog._id === blogId ? { ...blog, bookmarked: !blog.bookmarked } : blog
      )
    );
    if (selectedBlog && selectedBlog._id === blogId) {
      setSelectedBlog(prev => ({ ...prev, bookmarked: !prev.bookmarked }));
    }
  };

// Share functionality
const handleShare = (blog) => {
    if (!blog || !blog.slug?.current) return;
    const url = `${window.location.href}/${blog.slug.current}`;
    if (navigator.share) {
      navigator.share({ title: blog.title, text: blog.shortDescription, url })
        .catch(err => console.error("Error sharing:", err));
    } else {
      navigator.clipboard.writeText(url).then(() => alert("Link copied!"));
    }
  };

  // ✅ REAL COMMENT SUBMIT with Sanity
  const handleCommentSubmit = async (blogId) => {
    if (!comment.trim() || !commentName.trim()) return;
    try {
      const newComment = {
        _type: 'comment',
        post: { _type: 'reference', _ref: blogId },
        name: commentName,
        text: comment,
        _createdAt: new Date().toISOString()
      };
      const result = await client.create(newComment);
      const commentWithKey = { ...result, _key: result._id };
      setBlogs(prev => prev.map(blog => blog._id === blogId ? { ...blog, comments: [commentWithKey, ...(blog.comments || [])] } : blog));
      if (selectedBlog && selectedBlog._id === blogId) {
        setSelectedBlog(prev => ({ ...prev, comments: [commentWithKey, ...(prev.comments || [])] }));
      }
      setComment("");
      setCommentName("");
    } catch (error) {
      console.error('Error submitting comment:', error);
    }
  };

  // Handle reading progress
  const handleScroll = (e) => {
    if (!selectedBlog) return;
    const scrollDiv = e.currentTarget;
    const scrollProgress = (scrollDiv.scrollTop / (scrollDiv.scrollHeight - scrollDiv.clientHeight)) * 100;
    setReadingProgress(Math.min(scrollProgress, 100));
  };

  // ✅ VIEW INCREMENT function
 
  const incrementViews = async (blogId) => {
    try {
      await client.patch(blogId).setIfMissing({ views: 0 }).inc({ views: 1 }).commit();
      setBlogs(prev => prev.map(blog => blog._id === blogId ? { ...blog, views: (blog.views || 0) + 1 } : blog));
    } catch (error) {
      console.error('Error incrementing views:', error);
    }
  };

  const categories = ["all", ...new Set(blogs.flatMap(blog => blog.categories?.map(cat => cat.title) || []))];

 const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = !searchTerm || 
      blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.categories?.some(cat => cat.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      blog.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || blog.categories?.some(cat => cat.title === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (sortBy === "latest") return new Date(b.publishedAt) - new Date(a.publishedAt);
    if (sortBy === "popular") return (b.likes || 0) - (a.likes || 0);
    if (sortBy === "trending") return (b.views || 0) - (a.views || 0);
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedBlogs.length / blogsPerPage);
  const currentBlogs = sortedBlogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleBlogClick = (blog) => {
    setSelectedBlog(blog);
    incrementViews(blog._id); // Increment views when blog is opened
  };
  

  const BlogCard = ({ blog, index }) => {
    const status = getBlogStatus(blog);
    
    return (
    <div 
      className={`blog-card ${viewMode === 'list' ? 'list-view' : ''}`}
      style={{
        animationDelay: `${index * 0.1}s`,
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        position: 'relative',
        marginBottom: viewMode === 'list' ? '24px' : '0'
      }}
      onClick={() => setSelectedBlog(blog)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img
          src={blog.thumbnail ? urlFor(blog.thumbnail).url() : ""}
          alt={blog.title}
          style={{
            width: '100%',
            height: viewMode === 'list' ? '200px' : '240px',
            objectFit: 'cover',
            transition: 'transform 0.4s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        />
        
        {/* Status Badge */}
        {status && (
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: status.color,
            borderRadius: '20px',
            padding: '4px 12px',
            fontSize: '12px',
            color: 'white',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
          }}>
            <span>{status.icon}</span>
            {status.label}
          </div>
        )}
        
        <div style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          display: 'flex',
          gap: '8px'
        }}>
          <div style={{
            background: 'rgba(0, 0, 0, 0.7)',
            borderRadius: '20px',
            padding: '4px 12px',
            fontSize: '12px',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <Clock size={12} />
            {blog.readTime} min
          </div>
        </div>
        <div style={{
          position: 'absolute',
          bottom: '16px',
          left: '16px',
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap'
        }}>
          {blog.categories?.slice(0, 2).map((cat, idx) => (
            <span
              key={idx}
              style={{
                background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '4px 12px',
                borderRadius: '20px',
                fontWeight: '600',
                fontSize: '11px'
              }}
            >
              {cat.title}
            </span>
          ))}
        </div>
      </div>
  
      <div style={{ padding: '24px' }}>
        <h3 style={{
          fontSize: '20px',
          fontWeight: '700',
          color: 'black',
          margin: '0 0 12px 0',
          lineHeight: '1.3',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {blog.title}
        </h3>
        
        <div style={{
          color: 'rgba(37, 28, 28, 0.7)',
          lineHeight: '1.6',
          marginBottom: '16px',
          fontSize: '14px',
          display: '-webkit-box',
          WebkitLineClamp: viewMode === 'list' ? 3 : 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          <PortableText value={blog.shortDescription} />
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
          fontSize: '13px',
          color: 'rgba(17, 16, 16, 0.6)',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={14} />
            <span>{blog.author?.name}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={14} />
            <span>{formatDate(blog.publishedAt)}</span>
          </div>
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
            color: 'rgba(83, 56, 56, 0.6)',
            fontSize: '13px'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              <Heart size={14} />
              {blog.likes || 0}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Eye size={14} />
              {blog.views || 0}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MessageCircle size={14} />
              {blog.comments?.length || 0}
            </span>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleLike(blog._id);
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255, 107, 107, 0.6)',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '50%',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#ff6b6b';
                e.currentTarget.style.background = 'rgba(255, 107, 107, 0.1)';
                e.currentTarget.style.transform = 'scale(1.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 107, 107, 0.6)';
                e.currentTarget.style.background = 'none';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              ❤️
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleBookmark(blog._id);
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(78, 205, 196, 0.6)',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '50%',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#4ecdc4';
                e.currentTarget.style.background = 'rgba(78, 205, 196, 0.1)';
                e.currentTarget.style.transform = 'scale(1.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(78, 205, 196, 0.6)';
                e.currentTarget.style.background = 'none';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              🔖
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  };

  const LoadingCard = () => (
    <div style={{
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '20px',
      overflow: 'hidden',
      animation: 'pulse 2s infinite'
    }}>
      <div style={{
        height: '240px',
        background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 100%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 2s infinite'
      }} />
      <div style={{ padding: '24px' }}>
        <div style={{
          height: '20px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '10px',
          marginBottom: '12px'
        }} />
        <div style={{
          height: '16px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          marginBottom: '8px',
          width: '80%'
        }} />
        <div style={{
          height: '16px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          width: '60%'
        }} />
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(rgb(167, 196, 219))',
      padding: '80px 20px',
      position: 'relative'
    }}>

      {/* Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        animation: 'float 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '300px',
        height: '300px',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'float 8s ease-in-out infinite reverse'
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px',
          animation: 'fadeInUp 0.8s ease'
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: '800',
            background: 'linear-gradient(45deg, #0c0b0bff, rgba(77, 11, 11, 0.7))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 16px 0',
            textShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            My Blog
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'rgba(12, 3, 3, 0.8)',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Discover insights, tutorials, and thoughts on web development, technology, and creative coding
          </p>
        </div>

        {/* Controls */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '40px',
          animation: 'fadeInUp 0.8s ease 0.2s both'
        }}>
          {/* Search */}
          <div style={{
            position: 'relative',
            minWidth: '280px',
            color: 'black',
          }}>
            <Search 
              size={18} 
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'rgba(10, 10, 10, 0.5)'
              }}
            />
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px 12px 48px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(13, 211, 129, 0.2)',
                borderRadius: '50px',
                color: 'black',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'rgba(128, 22, 22, 0.4)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(105, 41, 41, 0.2)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            />
          </div>

          {/* Category Filter */}
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap'
          }}>
            {categories.slice(0, 6).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '8px 16px',
                  background: selectedCategory === category 
                    ? 'rgba(27, 19, 19, 0.2)' 
                    : 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '25px',
                  color: 'black',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: selectedCategory === category ? '600' : '400',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== category) {
                    e.currentTarget.style.background = 'rgba(0, 0, 0, 0.15)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== category) {
                    e.currentTarget.style.background = 'rgba(5, 3, 3, 0.1)';
                  }
                }}
              >
                {category === 'all' ? 'All' : category}
              </button>
            ))}
          </div>

          {/* Sort & View Controls */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '8px 12px',
                background: 'rgba(41, 20, 20, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '25px',
                color: 'black',
                fontSize: '13px',
                cursor: 'pointer',
                outline: 'none',
                backdropFilter: 'blur(10px)'
              }}
            >
              <option value="latest" style={{ background: 'rgb(216, 142, 142)' }}>Latest</option>
              <option value="popular" style={{ background: 'rgb(216, 142, 142)' }}>Most Liked</option>
              <option value="trending" style={{ background: 'rgb(216, 142, 142)' }}>Trending</option>
            </select>

            <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '25px', padding: '4px' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '6px 12px',
                  background: viewMode === 'grid' ? 'rgba(14, 11, 11, 0.2)' : 'transparent',
                  border: 'none',
                  borderRadius: '20px',
                  color: 'black',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '6px 12px',
                  background: viewMode === 'list' ? 'rgba(36, 23, 23, 0.2)' : 'transparent',
                  border: 'none',
                  borderRadius: '20px',
                  color: 'black',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        {isLoading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: viewMode === 'list' ? '1fr' : 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '32px',
            animation: 'fadeInUp 0.8s ease 0.4s both'
          }}>
            {[...Array(6)].map((_, i) => (
              <LoadingCard key={i} />
            ))}
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: viewMode === 'list' ? '1fr' : 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '32px',
              animation: 'fadeInUp 0.8s ease 0.4s both'
            }}>
              {currentBlogs.map((blog, index) => (
                <BlogCard key={blog._id} blog={blog} index={index} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '16px',
                marginTop: '60px',
                animation: 'fadeInUp 0.8s ease 0.6s both'
              }}>
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  style={{
                    padding: '12px',
                    background: 'rgba(27, 15, 15, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '50%',
                    color: currentPage === 1 ? 'rgba(255, 255, 255, 0.3)' : 'black',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <ChevronLeft size={18} />
                </button>

                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    style={{
                      padding: '8px 12px',
                      background: currentPage === i + 1 
                        ? 'rgba(255, 255, 255, 0.2)' 
                        : 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      borderRadius: '20px',
                      color: 'black',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: currentPage === i + 1 ? '600' : '400',
                      minWidth: '40px',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: '12px',
                    background: 'rgba(63, 27, 27, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '50%',
                    color: currentPage === totalPages ? 'rgba(255, 255, 255, 0.3)' : 'white',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </>
        )}

        {/* Blog Modal */}
        {selectedBlog && (
          <div
            style={{
              position: 'fixed',
              top: '0',
              left: '0',
              width: '100%',
              height: '100%',
              background: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: 1000,
              animation: 'fadeIn 0.3s ease',
              willChange: 'opacity',
              contain: 'layout style paint'
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedBlog(null);
            }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: '24px',
                maxWidth: '900px',
                width: '100%',
                maxHeight: '90vh',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
                animation: 'slideUp 0.4s ease',
                willChange: 'transform',
                contain: 'content'
              }}
              onClick={e => e.stopPropagation()}
            >
              {/* Reading Progress Bar */}
              <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                height: '4px',
                width: `${readingProgress}%`,
                background: 'linear-gradient(90deg, #667eea, #764ba2)',
                transition: 'width 0.1s ease',
                zIndex: 11
              }} />

              <button
                onClick={() => setSelectedBlog(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'rgba(0, 0, 0, 0.1)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#333',
                  cursor: 'pointer',
                  zIndex: 10,
                  transition: 'all 0.3s ease',
                  fontSize: '20px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 0, 0, 0.2)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 0, 0, 0.1)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                ✕
              </button>

              <div style={{ maxHeight: '90vh', overflowY: 'auto' }} onScroll={handleScroll}>
                {/* YouTube Video Section - Priority 1 */}
                {selectedBlog.youtubeUrl && (
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    paddingBottom: '56.25%',
                    height: '0',
                    overflow: 'hidden',
                    background: '#000'
                  }}>
                    <iframe
                      style={{
                        position: 'absolute',
                        top: '0',
                        left: '0',
                        width: '100%',
                        height: '100%',
                        border: 'none'
                      }}
                      src={`https://www.youtube.com/embed/${extractYouTubeId(selectedBlog.youtubeUrl)}`}
                      title={selectedBlog.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                {/* Uploaded Video Section - Priority 2 */}
                {!selectedBlog.youtubeUrl && selectedBlog.video?.asset?.url && (
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    paddingBottom: '56.25%',
                    height: '0',
                    overflow: 'hidden',
                    background: '#000'
                  }}>
                    <video
                      style={{
                        position: 'absolute',
                        top: '0',
                        left: '0',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      controls
                      controlsList="nodownload"
                      autoPlay={false}
                    >
                      <source src={selectedBlog.video.asset.url} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}

                {/* Fallback to thumbnail if no video - Priority 3 */}
                {!selectedBlog.youtubeUrl && !selectedBlog.video && selectedBlog.thumbnail && (
                  <img
                    src={urlFor(selectedBlog.thumbnail).url()}
                    alt={selectedBlog.title}
                    style={{
                      width: '100%',
                      height: '300px',
                      objectFit: 'cover'
                    }}
                  />
                )}

                <div style={{ padding: '40px' }}>
                  {/* Header with metadata */}
                  <div style={{ marginBottom: '32px' }}>
                    <h1 style={{
                      fontSize: '2.5rem',
                      fontWeight: '800',
                      color: '#0c0b0b',
                      margin: '0 0 16px 0',
                      lineHeight: '1.2'
                    }}>
                      {selectedBlog.title}
                    </h1>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '20px',
                      color: '#666',
                      fontSize: '14px',
                      flexWrap: 'wrap',
                      marginBottom: '16px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        👤 {selectedBlog.author?.name}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        📅 {formatDate(selectedBlog.publishedAt)}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        ⏱️ {selectedBlog.readTime} min read
                      </div>
                    </div>

                    {/* Categories */}
                    <div style={{
                      display: 'flex',
                      gap: '12px',
                      flexWrap: 'wrap'
                    }}>
                      {selectedBlog.categories?.map((cat, idx) => (
                        <span
                          key={idx}
                          style={{
                            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            padding: '6px 16px',
                            borderRadius: '20px',
                            fontSize: '13px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          🏷️ {cat.title}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Blog Content */}
                  <div style={{
                    color: '#1a1a1a',
                    lineHeight: '1.8',
                    fontSize: '16px',
                    marginBottom: '32px',
                    borderBottom: '1px solid rgba(0,0,0,0.1)',
                    paddingBottom: '32px'
                  }}>
                    <PortableText value={selectedBlog.fullDescription} />
                  </div>

                  {/* Stats Bar */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '20px',
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                    borderRadius: '16px',
                    marginBottom: '32px',
                    flexWrap: 'wrap',
                    gap: '16px'
                  }}>
                    <div style={{
                      display: 'flex',
                      gap: '24px',
                      alignItems: 'center',
                      color: '#333'
                    }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                        ❤️ {selectedBlog.likes || 0} likes
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                        👁️ {selectedBlog.views || 0} views
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                        💬 {selectedBlog.comments?.length || 0} comments
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        onClick={() => handleLike(selectedBlog._id)}
                        style={{
                          background: 'rgba(255, 107, 107, 0.15)',
                          border: '1px solid rgba(255, 107, 107, 0.3)',
                          borderRadius: '12px',
                          padding: '8px 16px',
                          color: '#ff6b6b',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '14px',
                          fontWeight: '600',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 107, 107, 0.25)';
                          e.currentTarget.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 107, 107, 0.15)';
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        ❤️ Like
                      </button>
                      <button
                        onClick={() => handleShare(selectedBlog)}
                        style={{
                          background: 'rgba(78, 205, 196, 0.15)',
                          border: '1px solid rgba(78, 205, 196, 0.3)',
                          borderRadius: '12px',
                          padding: '8px 16px',
                          color: '#4ecdc4',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '14px',
                          fontWeight: '600',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(78, 205, 196, 0.25)';
                          e.currentTarget.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(78, 205, 196, 0.15)';
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        🔗 Share
                      </button>
                    </div>
                  </div>

                  {/* Comments Section */}
                  <div>
                    <h3 style={{
                      fontSize: '22px',
                      fontWeight: '700',
                      color: '#0c0b0b',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      💬 Comments ({selectedBlog.comments?.length || 0})
                    </h3>

                    {/* Comment Input */}
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                      marginBottom: '24px',
                      padding: '16px',
                      background: 'rgba(102, 126, 234, 0.05)',
                      borderRadius: '16px',
                      border: '1px solid rgba(102, 126, 234, 0.1)',
                      contain: 'layout style paint',
                      willChange: 'contents'
                    }}>
                      <input
                        type="text"
                        placeholder="Enter your name..."
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        style={{
                          padding: '12px 16px',
                          background: 'white',
                          border: '1px solid rgba(0, 0, 0, 0.1)',
                          borderRadius: '12px',
                          color: '#333',
                          fontSize: '14px',
                          outline: 'none',
                          transition: 'all 0.3s'
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.4)';
                          e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.1)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      />
                      <div style={{
                        display: 'flex',
                        gap: '12px'
                      }}>
                        <input
                          type="text"
                          placeholder="Share your thoughts..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              handleCommentSubmit(selectedBlog._id);
                            }
                          }}
                          style={{
                            flex: 1,
                            padding: '12px 16px',
                            background: 'white',
                            border: '1px solid rgba(0, 0, 0, 0.1)',
                            borderRadius: '12px',
                            color: '#333',
                            fontSize: '14px',
                            outline: 'none',
                            transition: 'all 0.3s'
                          }}
                          onFocus={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.4)';
                            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                          }}
                          onBlur={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.1)';
                            e.currentTarget.style.boxShadow = 'none';
                          }}
                        />
                        <button
                          onClick={() => handleCommentSubmit(selectedBlog._id)}
                          disabled={!comment.trim() || !commentName.trim()}
                          style={{
                            padding: '12px 20px',
                            background: comment.trim() && commentName.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(0,0,0,0.1)',
                            border: 'none',
                            borderRadius: '12px',
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: comment.trim() && commentName.trim() ? 'pointer' : 'not-allowed',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            if (comment.trim() && commentName.trim()) {
                              e.currentTarget.style.transform = 'scale(1.05)';
                              e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = 'none';
                          }}
                        >
                          Post
                        </button>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {selectedBlog.comments && selectedBlog.comments.length > 0 ? (
                        selectedBlog.comments.map((c, idx) => (
                          <div key={c._key || idx} style={{
                            background: 'rgba(0, 0, 0, 0.02)',
                            borderRadius: '12px',
                            padding: '16px',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(102, 126, 234, 0.08)';
                            e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.2)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.02)';
                            e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.08)';
                          }}
                          >
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              marginBottom: '8px'
                            }}>
                              <strong style={{ color: '#0c0b0b', fontSize: '14px' }}>
                                👤 {c.name}
                              </strong>
                              <span style={{ 
                                color: 'rgba(100, 100, 100, 0.6)', 
                                fontSize: '12px',
                                fontStyle: 'italic'
                              }}>
                                {c._createdAt ? formatDate(c._createdAt) : 'Just now'}
                              </span>
                            </div>
                            <p style={{
                              color: '#333',
                              margin: 0,
                              lineHeight: '1.6',
                              fontSize: '14px'
                            }}>
                              {c.text}
                            </p>
                          </div>
                        ))
                      ) : (
                        <div style={{
                          textAlign: 'center',
                          padding: '32px 16px',
                          color: '#999',
                          fontSize: '14px'
                        }}>
                          No comments yet. Be the first to share your thoughts! 💭
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>
        {`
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
          .blog-description {
  margin-top: 16px;
  color: var(--black-color); // use global light text variable
  font-size: 16px;
  line-height: 1.7;
  letter-spacing: 0.3px;

  p {
    margin-bottom: 12px; // space between paragraphs
  }

  h1, h2, h3, h4 {
    margin: 16px 0 8px;
    font-weight: 600;
    color: var(--black-color);
  }

  ul, ol {
    margin: 12px 0;
    padding-left: 24px;

    li {
      margin-bottom: 6px;
    }
  }

  a {
    color: #4dabf7;
    text-decoration: underline;

    &:hover {
      color: #74c0fc;
    }
  }

  blockquote {
    margin: 16px 0;
    padding: 12px 16px;
    border-left: 4px solid #4dabf7;
    background: rgba(255, 255, 255, 0.05);
    font-style: italic;
  }
}



          input::placeholder {
            color: var(--gray-color);
            opacity: 1;
          }

          select option {
            background: #333;
            color: var(--black-color);
          }
        `}
      </style>
    </div>
  );
};

export default BlogSection;