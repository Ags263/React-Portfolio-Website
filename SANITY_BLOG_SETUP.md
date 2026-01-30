# How to Enable Blog Posts in Sanity Studio

## Problem
The blog schema file exists in your backend, but it's not showing up in Sanity Studio yet.

## Solution

You need to **deploy the schema changes** to your Sanity project.

---

## Step-by-Step Setup

### Step 1: Open Terminal in backend_sanity folder

```bash
cd backend_sanity
```

### Step 2: Deploy Schema to Sanity

Run this command to push the schema to Sanity:

```bash
sanity deploy
```

**What this does:**
- Uploads your schema files to Sanity
- Makes "Blog" document type available in Studio
- Creates all required fields

**Example Output:**
```
✓ Schema uploaded successfully
✓ Blog schema deployed
```

---

### Step 3: Refresh Sanity Studio

1. Go to your Sanity Studio (usually `http://localhost:3333` or your Sanity URL)
2. **Hard refresh** the page (Ctrl+Shift+R or Cmd+Shift+R)
3. Look in the left sidebar

---

### Step 4: Create Your First Blog Post

After deploying, you should see:

```
📄 Content
├── 📝 Blog           ← Click this
├── 🏷️  Categories
├── 💬 Comments
├── 👤 Authors
└── Other items...
```

Click **"Blog"** to create your first post!

---

## Blog Post Fields (What to Fill)

When creating a blog post, you'll see these fields:

### Required Fields (Red asterisk *)
- **Title** - Blog post title (10-100 characters)
- **Slug** - Auto-generated URL slug
- **Thumbnail Image** - Cover image
- **Short Description** - 50-200 characters
- **Full Description** - Main content (supports text, images, code blocks)
- **Categories** - At least 1 category
- **Read Time** - Minutes to read (1-60)
- **Author** - Who wrote it

### Optional Fields
- **YouTube URL** - Paste YouTube link here
- **Video** - Upload MP4 file here
- **Tags** - Add relevant tags
- **Featured Post** - Toggle to feature
- **SEO Settings** - Meta title, description, keywords

---

## Common Issues & Solutions

### Issue: "Blog" doesn't appear in Studio after deploying

**Solution:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Log out and log back in to Sanity Studio
4. Try in a different browser

### Issue: "sanity deploy" command not found

**Solution:**
1. Make sure you're in the `backend_sanity` folder
2. Run `npm install` first
3. Then `sanity deploy`

### Issue: Permission denied error

**Solution:**
1. Make sure you're logged in: `sanity login`
2. Select your Sanity project
3. Grant permissions if prompted
4. Try deploying again

### Issue: Schema conflicts

**Solution:**
1. Run: `sanity manage`
2. Check your dataset in the web dashboard
3. Verify no duplicate schemas exist
4. Deploy again

---

## Quick Command Reference

```bash
# Navigate to backend
cd backend_sanity

# Deploy schema to Sanity
sanity deploy

# Login to Sanity
sanity login

# Start Sanity Studio locally
sanity start

# View project settings
sanity manage

# Install/update dependencies
npm install
```

---

## After Schema is Deployed

Once "Blog" appears in your Sanity Studio:

1. **Create Categories First** (Blog posts need at least one)
   - Click "Categories" in sidebar
   - Create: "Web Development", "React", "JavaScript", etc.

2. **Create Authors** (Optional but recommended)
   - Click "Authors" in sidebar
   - Add your name and info

3. **Create Blog Posts**
   - Click "Blog"
   - Click "Create"
   - Fill in the fields
   - Add YouTube URL OR upload video (or leave empty)
   - Publish!

4. **Check Your React App**
   - Blog posts should now appear in the blog section
   - Videos will display from YouTube or uploaded file

---

## Example Blog Post

Here's what a filled blog post looks like:

```
Title: "React Hooks: The Complete Guide"
Slug: react-hooks-complete-guide
Thumbnail: [Upload cover image]
Short Description: "Learn everything about React Hooks with practical examples"
Full Description: [Detailed content with text and images]
Categories: React, JavaScript
Tags: hooks, useState, useEffect
Read Time: 8
Featured: true
Author: Your Name
YouTube URL: https://www.youtube.com/watch?v=...
(or Video: [Upload MP4])
```

---

## Testing Your Setup

### Test 1: Blog appears in React app
```
1. Create a blog post in Sanity
2. Go to your React app
3. Navigate to blog section
4. Your post should appear!
```

### Test 2: YouTube video plays
```
1. In Sanity: Add YouTube URL to blog
2. In React app: Click blog
3. Modal opens with YouTube player
```

### Test 3: Upload video plays
```
1. In Sanity: Upload MP4 file (no YouTube URL)
2. In React app: Click blog
3. Modal opens with video player and controls
```

---

## Next Steps

1. ✅ Run `sanity deploy` in backend_sanity folder
2. ✅ Refresh Sanity Studio
3. ✅ Create categories
4. ✅ Create authors (optional)
5. ✅ Create first blog post
6. ✅ Test in React app

That's it! Your blog is now live! 🚀

---

## Need Help?

If schema still doesn't appear:
1. Check you're in correct folder: `backend_sanity`
2. Run `npm install` to ensure dependencies installed
3. Check Sanity project ID is correct in `sanity.config.js`
4. Run `sanity login` and verify you're logged in
5. Run `sanity deploy` again

