import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Video optimization script
console.log('🎬 Video Optimization Script for AL IMDAD Website');
console.log('================================================');

const videoDir = path.join(__dirname, 'public', 'videos');
const originalVideo = path.join(videoDir, 'hajj-bg.mp4');

// Check if original video exists
if (!fs.existsSync(originalVideo)) {
  console.log('❌ Original video not found:', originalVideo);
  console.log('📁 Please place your video file in: public/videos/hajj-bg.mp4');
  process.exit(1);
}

// Get video file size
const stats = fs.statSync(originalVideo);
const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);

console.log('📊 Current video file size:', fileSizeInMB, 'MB');

if (parseFloat(fileSizeInMB) > 10) {
  console.log('⚠️  Video file is too large for web use!');
  console.log('💡 Recommendations:');
  console.log('   • Compress video to under 5MB');
  console.log('   • Use resolution: 1280x720 or 1920x1080');
  console.log('   • Duration: 10-15 seconds (loop)');
  console.log('   • Format: MP4 (H.264 codec)');
  console.log('   • Bitrate: 1-2 Mbps');
  console.log('');
  console.log('🛠️  Tools to optimize:');
  console.log('   • Online: https://www.onlinevideoconverter.com/');
  console.log('   • FFmpeg: ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k -movflags +faststart output.mp4');
  console.log('   • HandBrake: https://handbrake.fr/');
} else {
  console.log('✅ Video file size is acceptable for web use');
}

console.log('');
console.log('🚀 Next steps:');
console.log('1. Optimize your video using the tools above');
console.log('2. Replace the video file in public/videos/hajj-bg.mp4');
console.log('3. Test the website loading performance');
console.log('4. The website now has fallback gradient background');

console.log('');
console.log('✨ Current optimizations implemented:');
console.log('   • Loading indicator while video loads');
console.log('   • 5-second timeout for video loading');
console.log('   • Fallback gradient background');
console.log('   • Smooth opacity transitions');
console.log('   • Error handling for failed video loads');
