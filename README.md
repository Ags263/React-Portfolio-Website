# 🚀 React Portfolio Website

> **A Modern, Fully-Featured Portfolio & Blog Platform Built with React, Sanity CMS, and Cutting-Edge Web Technologies**

[![React](https://img.shields.io/badge/React-18.2+-61DAFB?logo=react)](https://reactjs.org/)
[![Sanity CMS](https://img.shields.io/badge/Sanity-CMS-F03C2E?logo=sanity)](https://www.sanity.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![Mobile Responsive](https://img.shields.io/badge/Mobile-Responsive-4CAF50)](https://github.com)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## ✨ What Makes This Special?

This is **not just another portfolio template**. It's a **production-ready, full-stack solution** that combines:

- 🎨 **Stunning Modern Design** with smooth animations and glassmorphism effects
- 📱 **100% Mobile Responsive** - Perfect on phones, tablets, and desktops (320px - 2560px+)
- 📝 **Powerful Blog Engine** with YouTube integration, comments, search, and filtering
- 🗄️ **Sanity CMS Backend** - Manage all content without touching code
- ⚡ **Lightning-Fast Performance** - Built with React 18, Framer Motion, and Tailwind CSS
- 🎬 **Rich Media Support** - Embedded videos, images, and custom media
- 🔍 **Advanced Features** - Auto read-time, featured posts, search, comments, and more
- 🌙 **Dark/Light Theme Support** - Context-based theme management
- 🚀 **SEO Optimized** - Proper meta tags and semantic HTML
- 📧 **Contact Forms** - EmailJS integration for instant messaging

---

## 🎯 Key Features

### 📋 Portfolio Sections

| Section | Features |
|---------|----------|
| **Header** | Animated intro with typewriter effect, smooth scroll navigation |
| **About** | Bio, profile image, download resume button |
| **Experience** | Timeline of work history with company details |
| **Skills** | Categorized skills with proficiency levels |
| **Works** | Project showcase with filtering and modal details |
| **Certifications** | Professional certifications and credentials |
| **Education** | Educational background with timeline |
| **Contact** | EmailJS-powered contact form with validation |

### 📰 Advanced Blog Features

- ✍️ **Content Management** - Create, edit, and publish posts via Sanity
- 🎥 **YouTube Integration** - Embed videos directly in blog posts
- 💬 **Real-time Comments** - Save and display comments using Sanity
- 🔎 **Smart Search** - Find posts by title, content, or category
- 🏷️ **Categories & Filtering** - Organize content by topic
- ⭐ **Smart Status Badges** - Featured, New, and Popular indicators
- 📊 **Reading Progress** - Visual indicator while reading
- ⏱️ **Auto Read Time** - Automatically calculated reading duration
- 📱 **Grid & List Views** - Switch between viewing modes
- 📄 **Pagination** - Browse posts with smooth animations
- 🎨 **Glassmorphism Design** - Modern modal with frosted glass effect

### 🎨 Design & UX

- **Framer Motion Animations** - Smooth, professional transitions
- **Glassmorphism Effects** - Modern design patterns
- **Responsive Typography** - Using CSS `clamp()` for fluid scaling
- **Touch-Friendly UI** - 44px+ minimum touch targets
- **Accessibility Ready** - ARIA labels and semantic HTML
- **Dark/Light Theme Toggle** - Persistent theme selection

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 14+ and npm/yarn
- **Git** for version control
- **Sanity Account** (free) at [sanity.io](https://www.sanity.io)

### Installation (5 minutes)

#### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/React-Portfolio-Website.git
cd React-Portfolio-Website
```

#### 2️⃣ Setup Backend (Sanity CMS)

```bash
cd backend_sanity
npm install
sanity deploy
```

This deploys your schema to Sanity. Follow the prompts to set up your CMS instance.

#### 3️⃣ Setup Frontend (React)

```bash
cd ../frontend_react
npm install
```

#### 4️⃣ Configure Environment Variables

Create a `.env` file in `frontend_react/`:

```env
REACT_APP_SANITY_PROJECT_ID=your_project_id
REACT_APP_SANITY_DATASET=production
REACT_APP_SANITY_API_VERSION=2025-01-30
REACT_APP_SANITY_AUTH_TOKEN=your_auth_token
```

Get these values from your [Sanity dashboard](https://manage.sanity.io).

#### 5️⃣ Start Development Server

```bash
npm start
```

Your site opens at `http://localhost:3000` 🎉

---

## 📁 Project Structure

```
React-Portfolio-Website/
├── frontend_react/              # React application
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar/
│   │   │   ├── NavigationDots/
│   │   │   └── SocialMedia/
│   │   ├── container/           # Page sections
│   │   │   ├── About/
│   │   │   ├── BlogSection/     # ✨ Advanced blog
│   │   │   ├── Certifications/
│   │   │   ├── Contact/
│   │   │   ├── Education/
│   │   │   ├── Experience/
│   │   │   ├── Header/
│   │   │   ├── Skills/
│   │   │   └── Work/
│   │   ├── context/             # React Context (Theme)
│   │   ├── wrapper/             # HOCs for animations
│   │   ├── assets/              # Images and media
│   │   ├── App.js               # Main component
│   │   └── index.js             # Entry point
│   ├── public/                  # Static files
│   └── package.json
│
├── backend_sanity/              # Sanity CMS Backend
│   ├── schemaTypes/             # Content schemas
│   │   ├── blog.js              # Blog post schema
│   │   ├── comment.js           # Comments schema
│   │   ├── author.js            # Author schema
│   │   └── ...                  # Other schemas
│   ├── sanity.config.js
│   └── package.json
│
└── Documentation/               # Setup guides and docs
    ├── QUICK_REFERENCE.md
    ├── BLOG_SETUP_GUIDE.md
    └── ...

```

---

## 🛠️ Development

### Available Scripts

```bash
# Frontend
cd frontend_react

npm start          # Start dev server (localhost:3000)
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from create-react-app

# Backend (Sanity)
cd backend_sanity

sanity start       # Start Sanity Studio
sanity deploy      # Deploy to production
```

### Hot Reload

Both frontend and backend support hot reload during development:

- **React**: Changes automatically refresh in browser
- **Sanity**: Schema changes instantly reflect in the Studio

---

## 🎨 Customization

### Change Colors & Styling

Edit `frontend_react/src/App.scss` and component-specific SCSS files:

```scss
// Global variables
$color-primary: #3d3d3d;
$color-secondary: #6c63ff;
$color-accent: #ff6b6b;
```

### Modify Content Sections

Edit content in `frontend_react/src/constants/image.js` or directly in **Sanity Studio**.

### Add Custom Components

1. Create new component in `src/components/` or `src/container/`
2. Import and use in `App.js`
3. Style with SCSS modules

### Theme Support

Toggle theme in `frontend_react/src/context/ThemeContext.jsx`:

```javascript
const { isDark, toggleTheme } = useContext(ThemeContext);
```

---

## 📱 Mobile Responsiveness

This site is built with **mobile-first design** principles:

| Screen Size | Layout | Features |
|------------|--------|----------|
| **320-480px** | Single column, compact | Mobile hamburger menu |
| **480-768px** | Single column, medium | Optimized spacing |
| **768-1024px** | 2-column layout | Tablet view |
| **1024px+** | Full layout | Desktop experience |

**CSS Features Used**:
- Responsive `clamp()` for typography
- Mobile-first media queries
- Flexbox & CSS Grid layouts
- Touch-friendly button sizes (44px minimum)

---

## 🔧 Technologies Used

### Frontend
- **React 18.2+** - UI library
- **Framer Motion** - Animations and gestures
- **Tailwind CSS** - Utility-first styling
- **Sass/SCSS** - Advanced styling
- **EmailJS** - Email handling
- **React Player** - Video embedding
- **React Icons** - Icon library
- **React Tooltip** - Interactive tooltips
- **MUI Material** - Component library

### Backend
- **Sanity CMS** - Headless CMS
- **Sanity Client** - JavaScript SDK
- **Portable Text** - Rich text format

### Tools & Services
- **Git** - Version control
- **npm** - Package management
- **Vercel/Netlify** - Deployment (optional)

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Login and deploy
vercel
```

### Deploy to Netlify

```bash
# Build the project
cd frontend_react
npm run build

# Drag & drop 'build' folder to netlify.com
```

### Environment Variables

Add to your hosting platform:
- `REACT_APP_SANITY_PROJECT_ID`
- `REACT_APP_SANITY_DATASET`
- `REACT_APP_SANITY_API_VERSION`

---

## 📚 Documentation

This project includes comprehensive documentation:

| Document | Purpose |
|----------|---------|
| **START_HERE.md** | First-time setup guide |
| **QUICK_REFERENCE.md** | Quick reference for all features |
| **BLOG_SETUP_GUIDE.md** | Blog configuration walkthrough |
| **BLOG_FEATURES_README.md** | Detailed blog feature documentation |
| **INTEGRATION_EXAMPLES.jsx** | Code examples and patterns |
| **EXAMPLE_BLOG_DATA.js** | Sample data for testing |

---

## 🤝 Contributing

We welcome contributions! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 💡 Tips & Tricks

### Optimize Images

Use Sanity's image optimization:

```javascript
import { urlFor } from '../client';

<img src={urlFor(imageRef).width(300).url()} alt="description" />
```

### Add Custom Fonts

1. Add to `public/index.html`:
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Your+Font" rel="stylesheet" />
   ```
2. Use in SCSS: `font-family: 'Your Font', sans-serif;`

### Enable PWA

Uncomment in `src/index.js`:
```javascript
// serviceWorker.register();
```

### Add Analytics

```javascript
// In your main component
useEffect(() => {
  // Initialize Google Analytics, Mixpanel, etc.
}, []);
```

---

## 🐛 Troubleshooting

### Blog not showing?
1. Check Sanity project ID in `.env`
2. Verify blog posts exist in Sanity Studio
3. Clear browser cache and rebuild

### Styles not updating?
1. Clear node_modules: `rm -rf node_modules`
2. Reinstall: `npm install`
3. Restart dev server

### Contact form not sending?
1. Add EmailJS API key in environment
2. Verify email template ID
3. Check browser console for errors

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Sanity CMS Docs](https://www.sanity.io/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## 📞 Support & Community

- 🐛 **Bug Reports**: Open an issue on GitHub
- 💬 **Discussions**: Check GitHub Discussions
- 📧 **Email**: Contact via the portfolio contact form
- 🌐 **Community**: Join React and Sanity communities

---

## ⭐ Show Your Support

If you found this project helpful, please consider:

- ⭐ Giving it a star on GitHub
- 🔗 Sharing it with friends
- 💬 Leaving feedback or suggestions
- 🍴 Forking and using it as your own

---

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Sanity** for the powerful headless CMS
- **Framer Motion** for beautiful animations
- **Tailwind CSS** for utility-first styling
- **Open Source Community** for inspiration

---

**Built with ❤️ for developers who want an amazing portfolio**

[🔗 Live Demo](#) | [📖 Documentation](./START_HERE.md) | [🐛 Report Issue](#) | [✨ Request Feature](#)
