import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Video Quality Optimization Script
console.log('🎬 Video Quality Optimization for AL IMDAD Website');
console.log('==================================================');

const videoDir = path.join(__dirname, 'public', 'videos');
const originalVideo = path.join(videoDir, 'hajj-bg.mp4');
const backupVideo = path.join(videoDir, 'hajj-bg2.mp4');

// Check if videos exist
if (!fs.existsSync(originalVideo)) {
  console.log('❌ Original video not found:', originalVideo);
  console.log('📁 Please place your video file in: public/videos/hajj-bg.mp4');
  process.exit(1);
}

// Get video file sizes
const stats1 = fs.statSync(originalVideo);
const fileSize1InMB = (stats1.size / (1024 * 1024)).toFixed(2);

console.log('📊 Current video file size:', fileSize1InMB, 'MB');

if (fs.existsSync(backupVideo)) {
  const stats2 = fs.statSync(backupVideo);
  const fileSize2InMB = (stats2.size / (1024 * 1024)).toFixed(2);
  console.log('📊 Backup video file size:', fileSize2InMB, 'MB');
}

console.log('');
console.log('🎯 Quality Optimization Recommendations:');
console.log('========================================');

console.log('1. **High Quality Settings:**');
console.log('   • Resolution: 1920x1080 (Full HD)');
console.log('   • Bitrate: 2-4 Mbps for high quality');
console.log('   • Codec: H.264 (AVC)');
console.log('   • Frame Rate: 30fps');
console.log('   • Audio: AAC 128kbps (or remove audio)');

console.log('');
console.log('2. **Perfect Loop Settings:**');
console.log('   • Duration: 10-15 seconds');
console.log('   • Seamless transition at start/end');
console.log('   • No audio for better performance');
console.log('   • Consistent lighting throughout');

console.log('');
console.log('3. **FFmpeg Commands for High Quality:**');
console.log('========================================');

console.log('**High Quality MP4 (Recommended):**');
console.log('ffmpeg -i input.mp4 \\');
console.log('  -c:v libx264 \\');
console.log('  -crf 18 \\');
console.log('  -preset slow \\');
console.log('  -c:a aac \\');
console.log('  -b:a 128k \\');
console.log('  -movflags +faststart \\');
console.log('  -pix_fmt yuv420p \\');
console.log('  -vf "scale=1920:1080:flags=lanczos" \\');
console.log('  hajj-bg-high-quality.mp4');

console.log('');
console.log('**Web Optimized (Balanced):**');
console.log('ffmpeg -i input.mp4 \\');
console.log('  -c:v libx264 \\');
console.log('  -crf 23 \\');
console.log('  -preset medium \\');
console.log('  -c:a aac \\');
console.log('  -b:a 64k \\');
console.log('  -movflags +faststart \\');
console.log('  -pix_fmt yuv420p \\');
console.log('  -vf "scale=1280:720:flags=lanczos" \\');
console.log('  hajj-bg-optimized.mp4');

console.log('');
console.log('**Mobile Optimized (Smaller):**');
console.log('ffmpeg -i input.mp4 \\');
console.log('  -c:v libx264 \\');
console.log('  -crf 28 \\');
console.log('  -preset fast \\');
console.log('  -c:a aac \\');
console.log('  -b:a 32k \\');
console.log('  -movflags +faststart \\');
console.log('  -pix_fmt yuv420p \\');
console.log('  -vf "scale=854:480:flags=lanczos" \\');
console.log('  hajj-bg-mobile.mp4');

console.log('');
console.log('4. **Online Tools for Quality Improvement:**');
console.log('============================================');
console.log('• **HandBrake**: https://handbrake.fr/');
console.log('• **FFmpeg Online**: https://ffmpeg.wasm.net/');
console.log('• **Online Video Converter**: https://www.onlinevideoconverter.com/');
console.log('• **CloudConvert**: https://cloudconvert.com/');

console.log('');
console.log('5. **Current Implementation Features:**');
console.log('=======================================');
console.log('✅ High quality video rendering');
console.log('✅ Perfect loop implementation');
console.log('✅ Multiple source fallbacks');
console.log('✅ Quality maintenance during playback');
console.log('✅ Smooth transitions');
console.log('✅ Error handling and recovery');

console.log('');
console.log('6. **Next Steps:**');
console.log('==================');
console.log('1. Optimize your video using the FFmpeg commands above');
console.log('2. Create multiple quality versions (high, medium, low)');
console.log('3. Test the loop for seamless transitions');
console.log('4. Replace files in public/videos/ folder');
console.log('5. Test on different devices and connections');

console.log('');
console.log('🎯 **Quality vs Performance Balance:**');
console.log('• High Quality: CRF 18-20 (larger file)');
console.log('• Balanced: CRF 23-25 (medium file)');
console.log('• Optimized: CRF 28-30 (smaller file)');

console.log('');
console.log('✨ **Result**: High quality video with perfect loop! 🎉');
