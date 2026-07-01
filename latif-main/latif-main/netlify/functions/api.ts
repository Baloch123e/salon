import express from "express";
import serverless from "serverless-http";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

// Initialize Gemini client safely
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("GEMINI_API_KEY is not defined in Netlify environment variables.");
  }
} catch (error) {
  console.error("Failed to initialize Google GenAI SDK:", error);
}

const router = express.Router();

router.post("/gemini/consultation", async (req: any, res: any) => {
  const { category, concern, name, preferences } = req.body;

  if (!ai) {
    return res.status(503).json({
      error: "Gemini AI service is currently unavailable. Please ensure your GEMINI_API_KEY is added under your Netlify Site settings > Environment variables.",
    });
  }

  try {
    const prompt = `You are the elite AI Salon Concierge at "Karachi Salon", the ultimate luxury beauty destination in Karachi, Pakistan, serving upper-middle-class and elite clients at Dubai and Paris levels.
    
    A client named "${name || "Guest"}" has requested a premium private consultation.
    Details of request:
    - Service Category: ${category || "General Luxury Services"}
    - Specific Concern/Goals: ${concern || "Wants the absolute best styling, bridal, or skin treatment"}
    - Special Preferences/Aesthetics: ${preferences || "Unspecified (looking for recommendations)"}

    Based on this, draft a highly sophisticated, ultra-personalized luxury consultation response in elegant Markdown.
    
    Follow these strict guidelines:
    1. Begin with an extremely polished, elegant greeting addressing them by name.
    2. Provide an expert analysis of their concern with high-end, sophisticated terminology (e.g., instead of "dry skin", use "moisture-depleted epidermis" or "rejuvenative cellular hydration").
    3. Formulate a bespoke 3-step recommendation sequence. Each step should recommend a premium service matching their category or cross-selling another elite service.
       - Signature Hair Styling & Blowouts (Rs 2,000 - 5,000)
       - Keratin & Hair Repair Therapy (Rs 15,000 - 25,000)
       - Advanced Skin Treatments (Rs 8,000 - 15,000)
       - Luxury Gold & Caviar Facials (Rs 12,000 - 20,000)
       - Elite Bridal Makeup Packages (Rs 25,000 - 75,000)
       - VIP Private Grooming Suite Experience (Rs 10,000+)
    4. Provide a structured pricing breakdown of the recommended treatments with premium descriptors.
    5. Draft a gorgeous, pre-formatted, highly-polished message that they can copy/paste or send to WhatsApp for booking. The message should be polite, concise, specify their selected packages, and ask for a private slot.
       Start the WhatsApp message draft on a new line with the tag: [WHATSAPP_START]
       And end it with: [WHATSAPP_END]
       (Inside the tags, do not use Markdown formatting like asterisks for bolding, just clean, human-written text that looks like a pristine text message, utilizing emojis naturally).

    Your tone must be warm, exceptionally polite, regal, exclusive, and highlight uncompromising standards of beauty and clinical precision. No cheap sales pitch.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    const text = response.text || "";
    
    // Parse out the WhatsApp message if it exists
    let mainResponse = text;
    let whatsappDraft = "";
    
    const startIdx = text.indexOf("[WHATSAPP_START]");
    const endIdx = text.indexOf("[WHATSAPP_END]");
    
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      mainResponse = text.substring(0, startIdx).trim() + "\n" + text.substring(endIdx + 14).trim();
      whatsappDraft = text.substring(startIdx + 16, endIdx).trim();
    } else if (startIdx !== -1) {
      mainResponse = text.substring(0, startIdx).trim();
      whatsappDraft = text.substring(startIdx + 16).trim();
    } else {
      // Fallback
      whatsappDraft = `Hello Karachi Salon, my name is ${name || "Guest"}. I would like to book a luxury consultation for ${category}. Recommended treatments: ${concern}. Please let me know your available slots.`;
    }

    res.json({
      consultation: mainResponse.replace(/\[WHATSAPP_START\]|\[WHATSAPP_END\]/g, ""),
      whatsappDraft: whatsappDraft,
    });
  } catch (error: any) {
    console.error("Error in AI Consultation Netlify route:", error);
    res.status(500).json({
      error: "We encountered an issue preparing your luxury treatment plan. Please try again or book directly via WhatsApp.",
      details: error.message,
    });
  }
});

// Use router to support both possible Netlify paths
app.use("/api", router);
app.use("/.netlify/functions/api/api", router);

export const handler = serverless(app);
