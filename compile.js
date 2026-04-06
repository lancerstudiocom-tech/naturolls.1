const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const path = require('path');

ffmpeg.setFfmpegPath(ffmpegPath);

console.log("Starting video compilation...");

ffmpeg()
  .input(path.join(__dirname, 'video-frame', 'ezgif-frame-%03d.png'))
  .inputOptions([
    '-framerate 10'
  ])
  .on('end', () => {
    console.log('Video compilation completed successfully.');
  })
  .on('error', (err) => {
    console.error('Error compiling video:', err);
  })
  .save(path.join(__dirname, 'ice-cream-video.mp4'));
