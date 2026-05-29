import { Router } from "express";
import { GoogleGenAI } from "@google/genai";

const router = Router();
// Initialize Gemini. Will throw if GEMINI_API_KEY is not in .env, so we wrap it or mock it.
// For now, we instantiate only when calling to avoid crashing on boot if key is missing.

router.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ 
        error: "GEMINI_API_KEY is missing",
        reply: "Sorry, the AI Shopping Assistant is currently unavailable because the API key is not configured." 
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Format messages for the model
    const history = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    // Inject system prompt
    const systemInstruction = "You are the LuxeVend AI Shopping Assistant. You help customers find premium, luxury products, compare items, and give high-end fashion/tech advice. Keep your tone sophisticated, helpful, and concise.";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: history,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error("AI Chat Error:", error);
    res.status(500).json({ error: "Failed to generate AI response", reply: "I'm having trouble connecting to my neural network right now. Please try again later." });
  }
});

export default router;
