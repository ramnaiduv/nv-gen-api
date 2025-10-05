import textToSpeech from "@google-cloud/text-to-speech";
import fs from "fs";
import util from "util";

const client = new textToSpeech.TextToSpeechClient();

export async function textToAudio(text: string, outputFile: string) {
  const request = {
    input: { text },
    voice: { languageCode: "en-US", ssmlGender: "NEUTRAL" },
    audioConfig: { audioEncoding: "MP3" },
  };

  //const [response] = await client.synthesizeSpeech(request);
  //const writeFile = util.promisify(fs.writeFile);
  //await writeFile(outputFile, response.audioContent as Buffer, "binary");
  //console.log(`Audio content written to file: ${outputFile}`);
  console.log("ok loaded");
}
