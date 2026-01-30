# Video Setup Guide for Blog Section

## Overview
The blog section now supports **three types of media displays** with priority order:

1. **YouTube Videos** (Priority 1) - Embedded from YouTube links
2. **Uploaded Videos** (Priority 2) - MP4/video files uploaded to Sanity
3. **Thumbnail Images** (Priority 3) - Static image fallback

## How Videos Work

### Video Priority System
The component displays media in this order:
```
YouTube URL (if available)
  ↓
Uploaded Video File (if available)
  ↓
Thumbnail Image (fallback)
```

This means if a blog has a YouTube URL, it will display that. If no YouTube URL but has an uploaded video, it shows the video. Otherwise, it shows the thumbnail.

---

## Setting Up Videos in Sanity Studio

### Option 1: Add YouTube Video Link

1. Go to **Sanity Studio** → Blog Post
2. Scroll to the **"YouTube URL"** field (if it exists, or create it)
3. Paste your YouTube URL in one of these formats:
   - `https://www.youtube.com/watch?v=VIDEO_ID`
   - `https://youtu.be/VIDEO_ID`
   - `https://www.youtube.com/embed/VIDEO_ID`

**Example:**
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

✅ The video will embed directly in the blog modal!

---

### Option 2: Upload Video File to Sanity

1. Go to **Sanity Studio** → Blog Post
2. Scroll to the **"Video (Optional)"** field
3. Click **"Upload"** button
4. Select your MP4 file from your computer
5. Wait for upload to complete
6. Leave the **YouTube URL** field empty to use the uploaded video

**Supported Formats:**
- MP4 (recommended)
- WebM
- OGG
- MOV

**Size Recommendations:**
- Maximum: 100-500MB (depends on your Sanity plan)
- Recommended: Under 50MB for fast loading
- Resolution: 720p or 1080p

✅ Your uploaded video will play directly in the blog modal with native controls!

---

### Option 3: Thumbnail Image Only (No Video)

1. Go to **Sanity Studio** → Blog Post
2. Leave both **"YouTube URL"** and **"Video"** fields empty
3. Make sure **"Thumbnail Image"** is set
4. Publish the blog

✅ The thumbnail image will display as the cover when the blog modal opens!

---

## Code Implementation Details

### What Changed in BlogSection.jsx?

The modal now has enhanced logic:

```jsx
{/* YouTube Video Section - Priority 1 */}
{selectedBlog.youtubeUrl && (
  <iframe src={`https://www.youtube.com/embed/${extractYouTubeId(selectedBlog.youtubeUrl)}`} />
)}

{/* Uploaded Video Section - Priority 2 */}
{!selectedBlog.youtubeUrl && selectedBlog.video && (
  <video controls>
    <source src={selectedBlog.video.asset?.url} type="video/mp4" />
  </video>
)}

{/* Fallback to thumbnail - Priority 3 */}
{!selectedBlog.youtubeUrl && !selectedBlog.video && selectedBlog.thumbnail && (
  <img src={urlFor(selectedBlog.thumbnail).url()} />
)}
```

### Fetch Query Updated

The Sanity fetch query now includes the `video` field:

```groq
*[_type == "blog"] | order(publishedAt desc) {
  _id,
  title,
  youtubeUrl,
  video,        // ← NEW: Fetches uploaded video
  thumbnail,
  // ... other fields
}
```

---

## User Interface

### In Blog Card (Grid View)
- Shows thumbnail image
- Displays read time and status badges
- Shows like/view/comment counts

### In Blog Modal (Full View)
- **If YouTube URL:** Embedded YouTube player
- **If Uploaded Video:** HTML5 video player with:
  - Play/pause controls
  - Volume control
  - Fullscreen option
  - Progress bar
  - Download disabled for security
  
- **If Image Only:** Large thumbnail display

---

## Best Practices

### For YouTube Videos
- ✅ Use public YouTube videos
- ✅ Embed code works automatically
- ✅ No file size limitations
- ✅ Best for long-form content
- ❌ Don't use private videos

### For Uploaded Videos
- ✅ Use MP4 format for best compatibility
- ✅ Keep file sizes under 50MB
- ✅ Upload 720p or 1080p resolution
- ✅ Great for screen recordings, demos, tutorials
- ❌ Avoid very large files
- ❌ Don't upload copyrighted content

### For Thumbnail Images
- ✅ Use high-quality images (1200x675px recommended)
- ✅ Make them visually appealing
- ✅ Use consistent branding
- ❌ Don't use low-resolution images

---

## Example Blog Configurations

### Example 1: YouTube Tutorial
```
Title: "How to Build React Components"
YouTube URL: https://www.youtube.com/watch?v=abc123def456
Thumbnail: Course image
Video File: (empty)
Result: YouTube embedded player in modal
```

### Example 2: Uploaded Screen Recording
```
Title: "Vue.js Performance Tips"
YouTube URL: (empty)
Thumbnail: Course preview image
Video File: vue-tips-recording.mp4
Result: HTML5 video player in modal
```

### Example 3: Blog Post with Image
```
Title: "My Web Development Journey"
YouTube URL: (empty)
Thumbnail: My photo
Video File: (empty)
Result: Large thumbnail image in modal
```

---

## Troubleshooting

### Video Not Playing?
- ✅ Check YouTube URL format is correct
- ✅ Ensure uploaded video is MP4 format
- ✅ Check file size isn't too large
- ✅ Verify video is published in Sanity
- ✅ Hard refresh browser (Ctrl+Shift+R)

### YouTube Video Not Embedding?
- ✅ Video ID extraction might fail if URL format is unusual
- ✅ Try standard format: `https://www.youtube.com/watch?v=VIDEO_ID`
- ✅ Ensure video is public/embeddable

### Uploaded Video Too Slow?
- ✅ Reduce video file size
- ✅ Compress video before uploading
- ✅ Use lower resolution if acceptable
- ✅ Check internet connection

---

## Video Controls

### YouTube Video
- Built-in YouTube player controls
- Autoplay disabled by default
- Fullscreen support

### Uploaded Video (HTML5)
- **Play/Pause:** Click or spacebar
- **Volume:** Volume slider
- **Timeline:** Click to seek
- **Fullscreen:** Fullscreen button
- **Controls:** Always visible
- **Download:** Disabled for security

---

## Future Enhancements

Possible future additions:
- [ ] Video thumbnail preview in blog card
- [ ] Video upload progress indicator
- [ ] Multiple video format support
- [ ] Video analytics (play counts, watch time)
- [ ] Video quality/resolution selector
- [ ] Subtitle/caption support
- [ ] Video autoplay settings

---

## Summary

Your blog now supports:
1. **YouTube Integration** - Paste any YouTube link
2. **Direct Video Upload** - Upload MP4 files to Sanity
3. **Image Fallback** - Thumbnail for non-video blogs

Just fill in the appropriate field in Sanity Studio and the component handles the rest! 🎬
