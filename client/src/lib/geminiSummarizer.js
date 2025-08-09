import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyAR7UImGAk0rCx8Nq7kxJgNbaENwyxHBIQ");

export async function summarizeTranscript(transcriptText) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const prompt = `Summarize the following lecture in structured notes:\n\n${transcriptText}`;
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}
