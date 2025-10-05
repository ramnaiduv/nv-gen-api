import { google } from "googleapis";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

export async function uploadToYouTube(videoPath: string, title: string, description: string) {
  const auth = new google.auth.GoogleAuth({
    keyFile: process.env.YOUTUBE_CREDENTIALS,
    scopes: ["https://www.googleapis.com/auth/youtube.upload"],
  });

  const service = google.youtube({ version: "v3", auth });

  const res = await service.videos.insert({
    part: ["snippet", "status"],
    requestBody: {
      snippet: {
        title,
        description,
      },
      status: {
        privacyStatus: "public",
      },
    },
    media: {
      body: fs.createReadStream(videoPath),
    },
  });

  console.log("Video uploaded with id:", res.data.id);
  return res.data.id;
}
