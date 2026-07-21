import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini Client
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
    console.warn("GEMINI_API_KEY is not defined in environment variables. Live AI chat will run in demo/fallback mode.");
  }
} catch (error) {
  console.error("Error initializing Gemini client:", error);
}

// Middlewares
app.use(express.json());

// API: Customer Support Chat powered by Gemini
app.post("/api/chat", async (req, res) => {
  const { messages, currentLanguage } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format" });
  }

  const isArabic = currentLanguage === "ar";
  
  // Base fallback if API key is missing or model fails
  const mockResponsesAr = [
    "أهلاً بك! أنا هنا لمساعدتك في اختيار أفضل المنتجات العضوية المحلية. كيف يمكنني خدمتك اليوم؟",
    "نحن نتعاون مع مزارع محلية موثوقة لضمان جودة الأغذية العضوية وخلوها من الكيماويات والمبيدات.",
    "يتم توصيل الطلبات العضوية في غضون ساعتين فقط للحفاظ على نضارتها وجودتها العالية.",
    "بالتأكيد! يمكنك تتبع طلبك مباشرة من صفحة الطلبات في حسابك لمعرفة حالة التوصيل بدقة.",
    "نسعد بخدمتكم دائماً! إذا كان لديك أي استفسار آخر عن المنتجات أو طرق الدفع الآمنة، فلا تتردد في طرحه."
  ];

  const mockResponsesEn = [
    "Hello! I am here to help you select the best local organic products. How can I assist you today?",
    "We partner with trusted local farms to guarantee organic food quality, free from chemicals and pesticides.",
    "Organic orders are delivered within just 2 hours to preserve their freshness and premium quality.",
    "Certainly! You can track your order live from the Orders page in your account to see its exact delivery status.",
    "We are always happy to serve you! If you have any other questions about products or secure payment methods, feel free to ask."
  ];

  if (!ai) {
    // Return random fallback response
    const mockList = isArabic ? mockResponsesAr : mockResponsesEn;
    const randomReply = mockList[Math.floor(Math.random() * mockList.length)];
    return res.json({ text: randomReply, isFallback: true });
  }

  try {
    // Map client messages to Gemini content format. Use the last message as prompt, or pass conversation history.
    // Let's create a formatted prompt including the system instruction and history to keep it simple and robust.
    const systemInstruction = `
      You are "مساعد الدعم العضوي" (Local Organic Support Assistant), an AI customer service agent for "سوق المنتجات العضوية المحلية" (Local Organic Products Market).
      The user is viewing the platform in ${isArabic ? "Arabic" : "English"}. You MUST respond in the requested language (${isArabic ? "Arabic" : "English"}).
      Keep your tone warm, eco-friendly, helpful, and highly professional.
      
      You can answer questions about:
      1. Organic food benefits: No synthetic chemicals, rich in nutrients, sustainable for local environment.
      2. Shipping and delivery: Delivered fast (within 2 hours) using eco-friendly thermal bags to ensure absolute freshness.
      3. Supplier and sourcing: All products are sourced from registered local organic farms that undergo rigorous quality testing.
      4. Payments: 100% secure with digital cards, local payment gateways (Mada, KNET, Credit Card), and cash on delivery.
      5. Order tracking: Real-time interactive tracking is available in the Orders tab with live map milestones.
      
      Respond directly and concisely (max 3-4 sentences per response). Do not use Markdown headings or lists unless necessary. No code blocks.
    `;

    // Take the last 6 messages to keep context without exceeding limits
    const recentMessages = messages.slice(-6);
    const contents = recentMessages.map((msg: any) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || (isArabic ? "معذرة، لم أستطع معالجة هذا الطلب حالياً." : "Sorry, I couldn't process this request at the moment.");
    return res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API call failed:", error);
    const mockList = isArabic ? mockResponsesAr : mockResponsesEn;
    const randomReply = mockList[Math.floor(Math.random() * mockList.length)];
    return res.json({ text: randomReply, isFallback: true, error: error?.message });
  }
});

async function start() {
  // Serve static assets or mount Vite dev server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Start Server
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
