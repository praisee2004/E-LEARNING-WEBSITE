const ffmpeg = require("fluent-ffmpeg");

const ffmpegPath = "C:/ffmpeg/ffmpeg-7.1.1-essentials_build/bin/ffmpeg.exe";
ffmpeg.setFfmpegPath(ffmpegPath);

/**
 * Extracts audio from a video file and saves it as an MP3.
 */
const extractAudioFromVideo = (inputPath, outputPath) => {
  // return new Promise((resolve, reject) => {
  //   ffmpeg(inputPath)
  //     .output(outputPath)
  //     .on("end", () => resolve(outputPath))
  //     .on("error", (err) => reject(err))
  //     .run();
  // });
  console.log("");
};

module.exports = extractAudioFromVideo;
