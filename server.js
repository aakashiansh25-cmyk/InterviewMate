
import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Check your .env file.");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.use(express.json({ limit: "200kb" }));
app.use(express.static("public"));

app.post("/api/ai", async (req, res) => {
  try {
    const prompt = req.body?.prompt;

    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({
        error: "A valid prompt is required.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        maxOutputTokens: 4000,
      },
    });

    const result = JSON.parse(response.text);

    res.json(result);

  } catch (error) {
    console.error("Gemini API error:", error.message);

    res.status(500).json({
      error: "Gemini could not generate a response. Please try again.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`InterviewMate is running at http://localhost:${PORT}`);
});
