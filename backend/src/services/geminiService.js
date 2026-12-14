const { GoogleGenerativeAI } = require("@google/generative-ai");
const Service = require("../models/Service");

const WHATSAPP_NUMBER = "917845985551";
const DISPLAY_NUMBER = "+91 78459 85551";

function getFallbackReply(query) {
  const q = String(query || "").toLowerCase().trim();

  if (q.includes("schedule") || q.includes("call") || q.includes("meeting") || q.includes("book")) {
    return `We'd love to schedule a discovery call with our creative & technical team. You can book via our Contact page (/contact) or message us on WhatsApp at ${DISPLAY_NUMBER}.`;
  }
  if (q.includes("connect") || q.includes("whatsapp") || q.includes("contact") || q.includes("talk") || q.includes("human")) {
    return `You can connect directly with our studio desk on WhatsApp at ${DISPLAY_NUMBER}, email support@anrika.co.in, or submit your brief on our Contact page.`;
  }
  if (q.includes("web") || q.includes("site") || q.includes("ecommerce") || q.includes("landing") || q.includes("app")) {
    return "We engineer high-performance business websites, e-commerce platforms, landing pages, and custom web applications using Next.js, React, and bespoke interactive animations.";
  }
  if (q.includes("meta") || q.includes("ad") || q.includes("facebook") || q.includes("instagram") || q.includes("marketing") || q.includes("lead")) {
    return "Our Meta Ads & Performance team builds ROI-focused Facebook and Instagram campaigns with Pixel/CAPI tracking, dynamic creative testing, and retargeting funnels.";
  }
  if (q.includes("photo") || q.includes("video") || q.includes("shoot") || q.includes("reel") || q.includes("cinema")) {
    return "Our studio produces 4K/8K commercial photography, product shoots, promotional brand films, corporate videos, and event coverage tailored to your visual identity.";
  }
  if (q.includes("price") || q.includes("cost") || q.includes("quote") || q.includes("budget") || q.includes("package")) {
    return "Every project is tailored to your scope and goals. Share your requirements with our team on WhatsApp or via our Contact page for a custom proposal.";
  }
  return `Thanks for reaching out to ANRIKA DIGITAL INNOVATION! Our team would be happy to help you directly on WhatsApp (${DISPLAY_NUMBER}) or via our Contact page.`;
}

function detectSuggestedActions(userMessage, replyText) {
  const combined = `${userMessage} ${replyText}`.toLowerCase();
  const suggestWhatsApp =
    /whatsapp|connect|call|schedule|quote|price|cost|budget|contact|talk|book|inquir|project|help/.test(
      combined
    );
  const suggestContact =
    /contact|form|schedule|call|quote|brief|proposal|career|apply/.test(combined);
  const suggestServices = /service|web|meta|ads|photo|video|seo|social|brand/.test(combined);

  return {
    suggestWhatsApp,
    suggestContact,
    suggestServices,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Hello ANRIKA DIGITAL INNOVATION, ${String(userMessage || "").trim()}`
    )}`,
  };
}

async function buildSystemInstruction() {
  let servicesSummary = "";
  try {
    const services = await Service.find({ status: "published" })
      .sort({ order: 1, number: 1 })
      .select("title subtitle description items")
      .lean();
    servicesSummary = services
      .map(
        (s) =>
          `- ${s.title}${s.subtitle ? ` (${s.subtitle})` : ""}: ${s.description}${
            Array.isArray(s.items) && s.items.length ? ` Includes: ${s.items.join(", ")}.` : ""
          }`
      )
      .join("\n");
  } catch {
    servicesSummary =
      "- Website Development, Meta Ads & Performance, Photography & Videography, Creative Advertising, Social Media Management, SEO & Digital Strategy";
  }

  return `You are Anrika Assistant, the friendly, concise AI concierge for ANRIKA DIGITAL INNOVATION (a luxury editorial digital creative studio established in 2026).

Studio Details:
- Name: ANRIKA DIGITAL INNOVATION
- Website: https://anrikadigital.com
- Offices: Thoothukudi (Head Office), Trichy (Regional Office), Karur (Branch Office)
- WhatsApp / Studio Desk: ${DISPLAY_NUMBER}
- Email: support@anrika.co.in
- Pages on site: /services, /portfolio, /process, /about, /careers, /contact

Services Offered:
${servicesSummary}

Guidelines:
- Keep responses concise, warm, professional, and helpful (2-4 short sentences).
- Never invent fake pricing numbers, fake guarantees, or unverified claims.
- Keep formatting clean without markdown tables.`;
}

async function generateChatbotResponse(message, history = []) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const configuredModel = (process.env.GEMINI_MODEL || "gemini-2.5-flash-lite").trim();
  const candidateModels = Array.from(
    new Set([
      configuredModel,
      "gemini-2.5-flash-lite",
      "gemini-flash-lite-latest",
      "gemini-3.1-flash-lite-preview",
      "gemini-flash-latest",
    ])
  );

  if (!apiKey) {
    const reply = getFallbackReply(message);
    return {
      reply,
      source: "fallback",
      ...detectSuggestedActions(message, reply),
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const systemInstruction = await buildSystemInstruction();

    const formattedHistory = (Array.isArray(history) ? history : [])
      .slice(-10)
      .filter(
        (m) =>
          m &&
          (m.sender === "user" || m.sender === "assistant") &&
          typeof m.text === "string" &&
          m.text.trim().length > 0
      )
      .map((m) => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text.trim() }],
      }));

    let lastError = null;
    for (const modelName of candidateModels) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction,
        });
        const chat = model.startChat({
          history: formattedHistory,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 350,
          },
        });

        const result = await chat.sendMessage(message);
        const replyText = result?.response?.text()?.trim();
        if (replyText) {
          return {
            reply: replyText,
            source: "gemini",
            model: modelName,
            ...detectSuggestedActions(message, replyText),
          };
        }
      } catch (err) {
        lastError = err;
      }
    }

    if (lastError) {
      console.warn("[GeminiService] Falling back after API error:", lastError.message);
    }

    const reply = getFallbackReply(message);
    return {
      reply,
      source: "fallback",
      ...detectSuggestedActions(message, reply),
    };
  } catch (err) {
    console.warn("[GeminiService] Falling back after API error:", err.message);
    const reply = getFallbackReply(message);
    return {
      reply,
      source: "fallback",
      ...detectSuggestedActions(message, reply),
    };
  }
}

module.exports = {
  generateChatbotResponse,
};
