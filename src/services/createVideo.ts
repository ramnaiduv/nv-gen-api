import ffmpeg from "fluent-ffmpeg";

export function createVideoWithAudio(
  imageFile: string,
  audioFile: string,
  outputFile: string,
  durationSeconds = 10
) {
  return new Promise<void>((resolve, reject) => {
    ffmpeg()
      .input(imageFile)
      .loop(durationSeconds)
      .input(audioFile)
      .outputOptions("-c:v libx264", "-c:a aac", "-strict experimental", "-shortest")
      .save(outputFile)
      .on("end", () => {
        console.log(`Video created: ${outputFile}`);
        resolve();
      })
      .on("error", (err) => {
        console.error("Error creating video:", err);
        reject(err);
      });
  });
}
