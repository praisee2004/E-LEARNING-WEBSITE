import ffmpeg from "fluent-ffmpeg";
import fs from "fs";
import path from "path";

export const extractAudioFromVideo = async (videoUrl, outputPath) => {
  return new Promise((resolve, reject) => {
    ffmpeg(videoUrl)
      .noVideo()
      .audioCodec("libmp3lame")
      .on("end", () => resolve(outputPath))
      .on("error", reject)
      .save(outputPath);
  });
};
