import { NextResponse } from "next/server";
import { SERVICES_DATA } from "@/data/services-data";

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const WHATSAPP_NUMBER = "917845985551";
const DISPLAY_NUMBER = "+91 78459 85551";

interface IncomingMessage {
  sender: "user" | "assistant";
  text: string;
}

function buildSystemInstruction(): string {
  const servicesSummary = SERVICES_DATA.map(
    (s) => `- ${s.title} (${s.subtitle}): ${s.description} Includes: ${s.items.join(", ")}.`
  ).join("\n");

  return `You are Anrika Assistant, the friendly, concise AI concierge for ANRIKA DIGITAL INNOVATION (a luxury editorial digital creative studio established in 2026).

Studio Details:
- Name: ANRIKA DIGITAL INNOVATION
- Website: https://anrikadigital.com
- WhatsApp / Studio Desk: ${DISPLAY_NUMBER}
- Email: contact@anrikadigital.com
- Pages on site: /services (Explore Services), /portfolio (Our Work), /process (Our Process), /about (About Us), /careers (Careers), /contact (Contact & Project Inquiry Form)

Services Offered:
${servicesSummary}

Guidelines:
- Keep responses concise, warm, professional, and helpful (typically 2-4 short sentences).
- Answer questions accurately about ANRIKA DIGITAL INNOVATION's services, process, portfolio, careers, or project inquiries.
- If the user asks about pricing/quotes, scheduling a call, or speaking with the team, explain that pricing is tailored to project scope and invite them to connect on WhatsApp (${DISPLAY_NUMBER}) or submit a brief on the Contact page (/contact).
- Never invent fake pricing numbers, fake client guarantees, or unverified company claims.
- Do not use markdown tables or overly long bullet walls; keep it clean and easy to read in a compact chat widget.`;
}

function getFallbackReply(query: string): string {
  const q = query.toLowerCase().trim();

  if (q.includes("schedule") || q.includes("call") || q.includes("meeting") || q.includes("book")) {
    return `We'd love to schedule a discovery call with our creative & technical team. You can book directly via our Contact page (/contact) or message us on WhatsApp at ${DISPLAY_NUMBER}.`;
  }
  if (q.includes("connect") || q.includes("whatsapp") || q.includes("contact") || q.includes("talk") || q.includes("human")) {
    return `You can connect directly with our studio desk on WhatsApp at ${DISPLAY_NUMBER} or submit your project brief on our Contact page.`;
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

function detectSuggestedActions(userMessage: string, replyText: string) {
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
      `Hello ANRIKA DIGITAL INNOVATION, ${userMessage.trim()}`
    )}`,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawMessage = typeof body?.message === "string" ? body.message.trim() : "";
    const history: IncomingMessage[] = Array.isArray(body?.history) ? body.history : [];

    if (!rawMessage) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    if (rawMessage.length > 500) {
      return NextResponse.json(
        { error: "Message must be 500 characters or fewer." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      const reply = getFallbackReply(rawMessage);
      return NextResponse.json({
        reply,
        source: "fallback",
        ...detectSuggestedActions(rawMessage, reply),
      });
    }

    const contents = [
      ...history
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
        })),
      {
        role: "user",
        parts: [{ text: rawMessage }],
      },
    ];

    const geminiResponse = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: buildSystemInstruction() }],
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 350,
        },
      }),
    });

    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text();
      console.error("Gemini API error:", geminiResponse.status, errText);
      const reply = getFallbackReply(rawMessage);
      return NextResponse.json({
        reply,
        source: "fallback",
        ...detectSuggestedActions(rawMessage, reply),
      });
    }

    const data = await geminiResponse.json();
    const replyText: string | undefined =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text || "")
        .join("")
        .trim();

    const finalReply = replyText || getFallbackReply(rawMessage);

    return NextResponse.json({
      reply: finalReply,
      source: replyText ? "gemini" : "fallback",
      ...detectSuggestedActions(rawMessage, finalReply),
    });
  } catch (error) {
    console.error("Chat API route error:", error);
    return NextResponse.json(
      { error: "Unable to process chat request right now." },
      { status: 500 }
    );
  }
}
