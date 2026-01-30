// Example blog documents for Sanity - Copy these to create sample blogs

// Example 1: React Tutorial with YouTube
{
  "_type": "blog",
  "title": "Building a React Dashboard with Real-time Updates",
  "slug": {
    "current": "building-react-dashboard-real-time"
  },
  "youtubeUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "thumbnail": {
    // Add your image reference from Sanity
    "_type": "image",
    "asset": {
      "_ref": "image-xxxxx"
    }
  },
  "shortDescription": [
    {
      "_type": "block",
      "children": [
        {
          "_type": "span",
          "text": "Learn how to create a professional React dashboard with WebSockets for real-time data updates. Perfect for beginners and intermediate developers."
        }
      ]
    }
  ],
  "fullDescription": [
    {
      "_type": "block",
      "children": [
        {
          "_type": "span",
          "text": "In this comprehensive tutorial, we'll build a complete React dashboard from scratch..."
        }
      ]
    }
  ],
  "author": {
    "_type": "reference",
    "_ref": "author-id-here"
  },
  "categories": [
    {
      "_type": "reference",
      "_ref": "category-react-id"
    }
  ],
  "tags": ["react", "javascript", "dashboard", "websockets"],
  "publishedAt": "2024-01-15T10:00:00Z",
  "readTime": 8,
  "featured": true,
  "likes": 0,
  "views": 0,
  "seo": {
    "metaDescription": "Complete guide to building real-time React dashboards",
    "keywords": ["react", "dashboard", "websockets", "tutorial"]
  }
}

// Example 2: Web Development Tips
{
  "_type": "blog",
  "title": "10 Web Performance Optimization Techniques You Must Know",
  "slug": {
    "current": "web-performance-optimization-techniques"
  },
  "youtubeUrl": "https://www.youtube.com/watch?v=example-video-id",
  "thumbnail": {
    "_type": "image",
    "asset": {
      "_ref": "image-xxxxx"
    }
  },
  "shortDescription": [
    {
      "_type": "block",
      "children": [
        {
          "_type": "span",
          "text": "Master essential techniques to make your websites faster and more responsive. Improve Core Web Vitals and user experience."
        }
      ]
    }
  ],
  "fullDescription": [
    {
      "_type": "block",
      "children": [
        {
          "_type": "span",
          "text": "Web performance is critical for success. In this article, we explore 10 proven techniques..."
        }
      ]
    }
  ],
  "author": {
    "_type": "reference",
    "_ref": "author-id-here"
  },
  "categories": [
    {
      "_type": "reference",
      "_ref": "category-performance-id"
    }
  ],
  "tags": ["performance", "web-development", "optimization"],
  "publishedAt": "2024-01-10T14:30:00Z",
  "readTime": 12,
  "featured": false,
  "likes": 0,
  "views": 0,
  "seo": {
    "metaDescription": "10 essential web performance optimization techniques",
    "keywords": ["performance", "optimization", "web development"]
  }
}

// Example 3: JavaScript Advanced Concepts
{
  "_type": "blog",
  "title": "Mastering JavaScript Closures and Scope",
  "slug": {
    "current": "mastering-javascript-closures-scope"
  },
  "youtubeUrl": "https://www.youtube.com/watch?v=another-example-id",
  "shortDescription": [
    {
      "_type": "block",
      "children": [
        {
          "_type": "span",
          "text": "Deep dive into one of JavaScript's most important concepts. Understand closures, lexical scoping, and how they work together."
        }
      ]
    }
  ],
  "author": {
    "_type": "reference",
    "_ref": "author-id-here"
  },
  "categories": [
    {
      "_type": "reference",
      "_ref": "category-javascript-id"
    }
  ],
  "tags": ["javascript", "closures", "scope", "advanced"],
  "publishedAt": "2024-01-05T09:00:00Z",
  "readTime": 10,
  "featured": false,
  "likes": 0,
  "views": 0
}

// ============================================
// SANITY IMPORT INSTRUCTIONS
// ============================================

/*
To add these example blogs to your Sanity studio:

1. Go to your Sanity Studio (localhost:3333)
2. Click on "Blog" in the left sidebar
3. Click "Create" or "Create New"
4. Fill in the form manually OR

For bulk import:
1. Use Sanity's CLI: `sanity documents create < examples.json`
2. Or copy-paste the JSON objects one by one

IMPORTANT NOTES:
- Replace "author-id-here" with actual author reference IDs
- Replace "image-xxxxx" with actual Sanity image asset IDs
- Make sure all category references point to existing categories
- Adjust publishedAt dates as needed
- The component will auto-calculate readTime if not provided
*/

// ============================================
// REQUIRED SCHEMA DOCUMENTS
// ============================================

// Make sure you have these in your Sanity schema:

// 1. AUTHOR
{
  "_type": "author",
  "name": "Your Name",
  "slug": {
    "current": "your-name"
  },
  "bio": "Full-stack developer and content creator",
  "image": {
    "_type": "image",
    "asset": {
      "_ref": "image-author-id"
    }
  }
}

// 2. CATEGORY
{
  "_type": "category",
  "title": "React",
  "slug": {
    "current": "react"
  }
}

{
  "_type": "category",
  "title": "JavaScript",
  "slug": {
    "current": "javascript"
  }
}

{
  "_type": "category",
  "title": "Performance",
  "slug": {
    "current": "performance"
  }
}

// ============================================
// TEST DATA FOR COMMENTS
// ============================================

// Example comment (created automatically when user posts):
{
  "_type": "comment",
  "post": {
    "_type": "reference",
    "_ref": "blog-document-id"
  },
  "name": "John Developer",
  "text": "Great tutorial! Really helped me understand closures better.",
  "_createdAt": "2024-01-15T10:30:00Z"
}
