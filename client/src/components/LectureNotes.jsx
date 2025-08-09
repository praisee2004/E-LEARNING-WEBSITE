"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css"; // or any theme you like

const LectureNotes = ({ videoUrl }) => {
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);

  const GEMINI_API_KEY = "AIzaSyAR7UImGAk0rCx8Nq7kxJgNbaENwyxHBIQ";
  const RAPIDAPI_KEY = "416e66a439mshdc892feb60fc224p171f6ajsn387f02dff8c1";

  const transcribeAudio = async (videoUrl) => {
    try {
      const encodedParams = new URLSearchParams();

      const options = {
        method: "POST",
        url: "https://speech-to-text-ai.p.rapidapi.com/transcribe",
        params: {
          url: videoUrl,
          lang: "en",
          task: "transcribe",
        },
        headers: {
          "x-rapidapi-key": RAPIDAPI_KEY,
          "x-rapidapi-host": "speech-to-text-ai.p.rapidapi.com",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        data: encodedParams,
      };

      const response = await axios.request(options);
      return response.data.text || "No transcript available.";
    } catch (err) {
      console.error("Transcription failed:", err);
      return "Transcription failed.";
    }
  };

  const summarizeWithGemini = async (transcript) => {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const result = await model.generateContent(
      `Summarize the following lecture transcript into structured markdown-formatted notes:\n\n${transcript}`
    );
    const response = await result.response;
    return response.text();
  };

  useEffect(() => {
    const generateNotes = async () => {
      try {
        setLoading(true);
        const transcript = await transcribeAudio(videoUrl);
        const summary = await summarizeWithGemini(transcript);
        setNotes(summary);
      } catch (err) {
        console.error("Error generating notes:", err);
        setNotes("Failed to generate notes.");
      } finally {
        setLoading(false);
      }
    };

    if (videoUrl) generateNotes();
  }, [videoUrl]);

  return (
    <div className="mt-6 p-6 bg-white rounded-lg shadow max-w-4xl mx-auto prose prose-slate">
      <h3 className="text-2xl font-bold text-slate-800 mb-4">
        📝 Lecture Notes
      </h3>

      {loading ? (
        <div className="flex items-center space-x-2 text-slate-500">
          <Loader2 className="animate-spin w-5 h-5" />
          <span>Generating notes...</span>
        </div>
      ) : (
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {notes}
        </ReactMarkdown>
      )}
    </div>
  );
};

export default LectureNotes;
