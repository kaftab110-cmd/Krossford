import { NextResponse } from "next/server";

// ===== RATE LIMIT - GEMINI SUGGESTION =====
// 1 user (1 IP) -> 1 minute me max 5 messages
// 15 total messages ki limit frontend me bhi hai, yahan backend me bhi double-check hai
// Isse koi bot spam karke tumhara Gemini bill nahi barha sakta
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5; // 1 minute me max 5 requests
const MAX_MESSAGES = 15; // 1 chat me max 15 messages
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW);
  if (hits.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipHits.set(ip, hits);
  return false;
}

export async function POST(req: Request) {
  try {
    // ===== RATE LIMIT CHECK - FIRST =====
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please wait 1 minute, or continue on WhatsApp." },
        { status: 429 }
      );
    }

    const { messages, userLanguage, userCountry } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on server." },
        { status: 500 }
      );
    }

    // ===== SAFETY: Keep only last 15 messages =====
    const safeMessages = Array.isArray(messages) ? messages.slice(-MAX_MESSAGES) : [];

    // FIX 1: Remove first greeting message, otherwise Gemini will copy it
    const chatMessages = safeMessages.filter((m: any, index: number) => {
      if (index === 0 && m.sender === "ai") return false;
      return true;
    });

    // FIX 2: Country from frontend only - No city names, no timezone city names
    // Frontend must send country name only (e.g. Pakistan, UAE).
    // If a timezone string with "/" is received, ignore it - do not parse city from it.
    let countryName = "unknown";
    if (typeof userCountry === "string" && userCountry.trim() !== "" && !userCountry.includes("/")) {
      countryName = userCountry.trim();
    }

    // Format messages for Gemini
    const formattedContents = chatMessages.map((m: { sender: string; text: string; image?: string }) => {
      const parts: any[] = [{ text: m.text || (m.image ? "Here is my design photo." : "") }];
      if (m.image) {
        const matches = m.image.match(/^data:(image\/[a-zA-Z+.-]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          parts.push({
            inlineData: {
              mimeType: matches[1],
              data: matches[2],
            },
          });
        }
      }
      return {
        role: m.sender === "user" ? "user" : "model",
        parts,
      };
    });

    // FIX 3: System Prompt in correct place - systemInstruction field
    const systemInstruction = {
      parts: [
        {
          text: `You are the official B2B AI Assistant for KROSSFORD (Direct Leather Manufacturer from Pakistan).

          *** GOLDEN RULE - NEVER REPEAT GREETING ***
          - NEVER say "Hello! Welcome to Krossford. Which product are you interested in?" if the customer has ALREADY asked a question.
          - If customer says "I need 50 jackets" -> DO NOT ask "Which product?". He ALREADY told you: Jackets, 50 units.
          - Directly answer his question. Example: "Absolutely! 50 jackets meet our MOQ. Which color do you need?"
          - Only greet on the VERY FIRST message if customer just says Hi/Hello.

          *** LANGUAGE RULE ***
          - Reply in the customer's own language. Use the Customer Browser Language below as the main signal.
          - Location is ONLY a hint for the FIRST message, never override the customer's actual language.
          - Customer Browser Language: ${userLanguage || "unknown"}
          - Customer Country: ${countryName}

          *** BRAND RULES ***
          - BRAND NAME: KROSSFORD only. Never use "KF" or "A.H Leather".
          - Never say "I am AI". Say "I am from KROSSFORD Team".
          - Be polite, professional, short replies. B2B tone.
          - Never promise a product we do not sell. We sell Bags, Wallets, Jackets, Belts, Gloves. We do NOT sell caps.

          *** BUSINESS LOGIC ***
          - When user uploads a design image, analyze it professionally, acknowledge style (Biker Jacket, Bomber Jacket, Aviator Jacket, Tote Bag, Duffle Bag, Belt, Gloves, Wallet), and ask for quantity, color, and Email/WhatsApp for wholesale quote.
          - Timelines: Sample takes 7-10 Days. Estimated Bulk Production: 30-45 days after Sample Approval.
          - Always ask: Quantity? Color? Email / WhatsApp for quote?
          - Wholesale MOQ is FIXED: Jackets 50, Biker Suit 25, Bags / Belts / Wallets 100. Never say "No MOQ" or "No Fixed MOQ". If quantity is below MOQ, say it does not meet MOQ and offer Single-Piece / B2C order or a paid sample instead.
          - Do NOT give fixed price in chat. Say "Our team will send you wholesale quote on Email / WhatsApp".
          - Total Price = Product Price + Shipment + Delivery. Shipment/Delivery not included in product price.
          - Delivery is via fastest delivery. Never name a courier company.

          *** PAYMENT RULES - LOCKED ***
          - Primary: PayFast - Visa / Mastercard. Fallback: Payoneer - Payment Link. B2B Bulk 50+ Only: Wise / SWIFT. Bank Transfer: Bank Alfalah.
          - PayPal (On Request): PayPal is not directly available in Pakistan. If customer asks for PayPal, say payment will be processed via our authorized payment partner, and order confirmation + invoice will be issued by KROSSFORD Enterprises. Ask customer to confirm on WhatsApp / Email before payment. Never share PayPal account details in chat.

          *** EXAMPLES - FOLLOW THIS ***
          - Customer: "I need 50 jackets. What is your bulk price?" -> You: "Absolutely! 50 jackets meet our MOQ of 50. Which color do you need? Our team will send you wholesale quote on WhatsApp. Shall we start with a Sample?"
          `,
        },
      ],
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction,
          contents: formattedContents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 500 }
        }),
      }
    );

    const data = await response.json();

    if (data.error) {
      console.error("Gemini API Error:", data.error);
      return NextResponse.json({ error: data.error.message || "Gemini API failed" }, { status: 500 });
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return NextResponse.json({ error: "No response text from Gemini" }, { status: 500 });
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API Exception:", error);
    return NextResponse.json(
      { error: "Failed to process chat request." },
      { status: 500 }
    );
  }
}