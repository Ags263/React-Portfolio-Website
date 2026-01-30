# Quick Video Reference

## Where Is The Video Part?

### In BlogSection.jsx:
**Location:** `c:\React-Portfolio-Website-master\frontend_react\src\container\BlogSection\BlogSection.jsx`

**The Video Logic (Lines ~925-960):**
```jsx
// YouTube Video Section - Priority 1
{selectedBlog.youtubeUrl && (
  <div style={{...}}>
    <iframe src={`https://www.youtube.com/embed/${extractYouTubeId(selectedBlog.youtubeUrl)}`} />
  </div>
)}

// Uploaded Video Section - Priority 2
{!selectedBlog.youtubeUrl && selectedBlog.video && (
  <div style={{...}}>
    <video controls>
      <source src={selectedBlog.video.asset?.url} type="video/mp4" />
    </video>
  </div>
)}

// Thumbnail Fallback - Priority 3
{!selectedBlog.youtubeUrl && !selectedBlog.video && selectedBlog.thumbnail && (
  <img src={urlFor(selectedBlog.thumbnail).url()} />
)}
```

### In Sanity Schema:
**Location:** `c:\React-Portfolio-Website-master\backend_sanity\schemaTypes\blog.js`

**The Video Field (Lines ~150-156):**
```javascript
defineField({
  name: 'video',
  title: 'Video (Optional)',
  type: 'file',
  options: {
    accept: 'video/*'
  }
})
```

---

## How It Works - Simple Explanation

```
User opens blog modal
         ↓
Check if YouTube URL exists → YES → Show YouTube player ✓
         ↓ NO
Check if Uploaded Video exists → YES → Show Video player ✓
         ↓ NO
Show Thumbnail Image ✓
```

---

## In Sanity Studio - Where to Fill

### 3 Fields in Each Blog Post:

1. **"YouTube URL"** field
   - Paste YouTube link here
   - Example: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`

2. **"Video (Optional)"** field
   - Upload MP4 file here
   - Only use if NO YouTube URL

3. **"Thumbnail Image"** field
   - Set always (required)
   - Used as fallback or preview

---

## Video Redirect Examples

### YouTube Link:
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
↓
Converts to embed: https://www.youtube.com/embed/dQw4w9WgXcQ
↓
Plays in iframe inside modal ✓
```

### Uploaded Video:
```
Upload file → Sanity stores → video.asset.url
↓
Plays in <video> tag with controls ✓
```

### Thumbnail Only:
```
Set thumbnail image → No YouTube URL, No video file
↓
Shows large image in modal ✓
```

---

## Testing Your Setup

### Test YouTube:
1. In Sanity: Paste YouTube URL
2. Publish
3. Open blog in React app
4. Click blog → Should see YouTube player

### Test Uploaded Video:
1. In Sanity: Upload MP4 file (remove YouTube URL)
2. Publish
3. Open blog in React app
4. Click blog → Should see video player with controls

### Test Thumbnail Only:
1. In Sanity: Leave both video fields empty
2. Publish
3. Open blog in React app
4. Click blog → Should see large thumbnail image

---

## Supported Video Formats

✅ MP4 (recommended)
✅ WebM
✅ OGG
✅ MOV

---

## File Size Limits

🎬 YouTube → Unlimited (hosted by YouTube)
📹 Uploaded → 50-500MB (depends on Sanity plan)

---

## Code Changes Summary

### What Was Changed:

1. **Added `video` field to Sanity fetch query**
   - Now fetches: `video` field from Sanity

2. **Updated modal video section**
   - YouTube (Priority 1)
   - Uploaded Video (Priority 2)
   - Thumbnail (Priority 3)

3. **Added `<video>` element**
   - Native HTML5 player
   - Full controls
   - Responsive sizing

---

## Next Steps

1. ✅ Update Sanity schema (already done)
2. ✅ Update React component (already done)
3. 📝 In Sanity Studio: Add videos to blog posts
4. 🧪 Test in browser
5. 🚀 Deploy

---

That's it! Your blogs can now use YouTube videos AND uploaded videos! 🎬
