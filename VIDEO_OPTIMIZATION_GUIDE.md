# 🎬 Video Optimization Guide for AL IMDAD Website

## 📋 Required Video Files

### **Main Video Files (Place in `/public/videos/` folder):**

1. **`hajj-bg-optimized.mp4`** (Primary video)
   - **Size**: Max 5-8 MB
   - **Resolution**: 1920x1080 or 1280x720
   - **Duration**: 10-15 seconds (loop)
   - **Format**: MP4 (H.264 codec)
   - **Bitrate**: 1-2 Mbps

2. **`hajj-bg.webm`** (WebM format for better compression)
   - **Size**: Max 3-5 MB
   - **Resolution**: 1920x1080 or 1280x720
   - **Duration**: 10-15 seconds (loop)
   - **Format**: WebM (VP9 codec)

3. **`hajj-bg-low.mp4`** (Low quality for slow connections)
   - **Size**: Max 2-3 MB
   - **Resolution**: 854x480
   - **Duration**: 10-15 seconds (loop)
   - **Format**: MP4 (H.264 codec)
   - **Bitrate**: 500-800 Kbps

### **Image Files (Place in `/public/images/` folder):**

1. **`hajj-poster.jpg`** (Video poster image)
   - **Size**: Max 200-300 KB
   - **Resolution**: 1920x1080
   - **Format**: JPG

2. **`hajj-bg-fallback.jpg`** (Fallback background)
   - **Size**: Max 500 KB
   - **Resolution**: 1920x1080
   - **Format**: JPG

## 🛠️ Video Optimization Tools

### **Online Tools:**
- **FFmpeg Online**: https://ffmpeg.wasm.net/
- **HandBrake**: https://handbrake.fr/
- **Online Video Compressor**: https://www.onlinevideoconverter.com/

### **FFmpeg Commands:**

```bash
# Optimize main video
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k -movflags +faststart hajj-bg-optimized.mp4

# Create WebM version
ffmpeg -i input.mp4 -c:v libvpx-vp9 -crf 30 -b:v 0 -c:a libopus hajj-bg.webm

# Create low quality version
ffmpeg -i input.mp4 -c:v libx264 -crf 28 -preset fast -vf scale=854:480 -c:a aac -b:a 64k hajj-bg-low.mp4

# Extract poster frame
ffmpeg -i input.mp4 -ss 00:00:02 -vframes 1 -q:v 2 hajj-poster.jpg
```

## 📁 File Structure

```
public/
├── videos/
│   ├── hajj-bg-optimized.mp4
│   ├── hajj-bg.webm
│   └── hajj-bg-low.mp4
└── images/
    ├── hajj-poster.jpg
    └── hajj-bg-fallback.jpg
```

## ⚡ Performance Tips

### **Video Optimization:**
- **Keep duration short**: 10-15 seconds for seamless looping
- **Use efficient codecs**: H.264 for MP4, VP9 for WebM
- **Optimize bitrate**: Balance quality vs file size
- **Enable fast start**: For immediate playback

### **Loading Optimization:**
- **Preload attribute**: `preload="auto"`
- **Poster image**: Shows while video loads
- **Fallback image**: If video fails to load
- **Connection detection**: Low quality for slow connections

### **CDN Recommendations:**
- **Cloudflare**: Free CDN with video optimization
- **AWS CloudFront**: For better global delivery
- **Vercel**: Built-in CDN for deployments

## 🔧 Implementation Features

### **Current Optimizations:**
- ✅ **Multiple formats**: MP4 + WebM support
- ✅ **Quality detection**: Low quality for slow connections
- ✅ **Fallback system**: Background image if video fails
- ✅ **Poster image**: Shows immediately while video loads
- ✅ **Preloading**: Video loads in background

### **Browser Support:**
- ✅ **Chrome/Edge**: WebM + MP4
- ✅ **Firefox**: WebM + MP4
- ✅ **Safari**: MP4 only
- ✅ **Mobile**: Optimized for mobile networks

## 🚀 Deployment Checklist

- [ ] Optimize video files using FFmpeg
- [ ] Place all files in correct folders
- [ ] Test video loading on different connections
- [ ] Verify fallback images work
- [ ] Check mobile performance
- [ ] Test on different browsers

## 📊 Expected Performance

### **Fast Connection (4G/WiFi):**
- **Load Time**: 1-3 seconds
- **Quality**: High (optimized.mp4)

### **Slow Connection (2G/3G):**
- **Load Time**: 5-10 seconds
- **Quality**: Low (low.mp4)

### **No Video Support:**
- **Load Time**: Instant
- **Fallback**: Background image

## 🎯 Benefits

- **Faster Loading**: Optimized video files
- **Better UX**: No blank screen while loading
- **Mobile Friendly**: Works on all devices
- **Reliable**: Fallback system ensures content always shows
- **SEO Friendly**: Proper video optimization

