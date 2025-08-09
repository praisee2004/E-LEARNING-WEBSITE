import { extractAudioFromVideo } from "@/lib/audioExtractor";
import { summarizeTranscript } from "@/lib/geminiSummarizer";
// For simplicity, mock transcript instead of full speech-to-text
export default async function handler(req, res) {
  const { videoUrl } = req.body;

  // Simulated transcript for demo; replace with real transcription logic
  const dummyTranscript = `This is a placeholder transcript for ${videoUrl}. Replace with real transcription.`;
  const notes = await summarizeTranscript(dummyTranscript);

  res.status(200).json({ notes });
}
