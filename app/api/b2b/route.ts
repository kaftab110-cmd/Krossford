import { NextResponse } from "next/server";

// LOCKED WHOLESALE TIERS - Same as public B2B page
const TIERS = [
  {
    product: "Leather Jacket - Biker / Bomber",
    moq: 50,
    tiers: [
      { minQty: 50, price: 45 },
      { minQty: 200, price: 38 },
      { minQty: 500, price: 32 },
      { minQty: 1000, price: 27 },
    ],
  },
  {
    product: "Leather Biker Suit - 2 Piece",
    moq: 25,
    tiers: [
      { minQty: 25, price: 120 },
      { minQty: 100, price: 105 },
      { minQty: 300, price: 92 },
      { minQty: 500, price: 82 },
    ],
  },
  {
    product: "Bags, Belts & Wallets - Bulk",
    moq: 100,
    tiers: [
      { minQty: 100, price: 28 },
      { minQty: 300, price: 23 },
      { minQty: 500, price: 19 },
      { minQty: 1000, price: 15 },
    ],
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    paymentTerms: "Wholesale: 50% Advance, 50% Before Dispatch",
    bulkProduction: "30-45 Days After Sample Approval",
    tiers: TIERS,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    // Abhi ke liye sirf validate karo - save baad me Supabase se hoga
    // Public B2B page abhi /api/lead use karta hai, ye API future ke liye ready hai
    if (!body?.yourName || !body?.businessEmail) {
      return NextResponse.json(
        { success: false, message: "Name and Business Email are required." },
        { status: 400 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "B2B request received. Our team will share quote in 24 hours.",
      received: body,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "B2B request failed. Try again." },
      { status: 500 }
    );
  }
}