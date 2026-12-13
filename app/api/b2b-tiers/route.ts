import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// LOCKED WHOLESALE TIERS - Same as public B2B page
// Ye fallback hai. Agar Supabase me b2b_products hai to GET wahan se product lega,
// aur tier isi LOCKED list se match karega. Tier kabhi guess nahi hoga.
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

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

function findTier(productName: string, qty: number) {
  const found = TIERS.find((t) => t.product.toLowerCase() === String(productName || "").toLowerCase());
  if (!found) return null;
  if (qty < found.moq) return { ok: false, moq: found.moq, message: `Minimum order is ${found.moq} Pcs for this product.` };
  let matched = found.tiers[0];
  for (const t of found.tiers) {
    if (qty >= t.minQty) matched = t;
  }
  return { ok: true, moq: found.moq, tier: matched, tiers: found.tiers };
}

export async function GET() {
  let products: any[] = [];
  try {
    const supabase = getSupabase();
    if (supabase) {
      const { data } = await supabase.from("b2b_products").select("*").eq("show_on_b2b", true).order("created_at", { ascending: true });
      if (data && data.length) {
        products = data.map((r: any) => ({
          id: r.id,
          name: r.name,
          img: r.img,
          desc: r.description || "",
          moq: r.moq || "",
          tag: r.tag || "",
          productType: r.product_type || "",
          quantity: String(r.quantity || "50"),
          unit: r.unit || "Pcs",
          showOnB2B: r.show_on_b2b !== false,
          tierInfo: TIERS.find((t) => t.product.toLowerCase() === String(r.name || "").toLowerCase()) || null,
        }));
      }
    }
  } catch {
    products = [];
  }

  return NextResponse.json({
    success: true,
    paymentTerms: "Wholesale: 50% Advance, 50% Before Dispatch",
    bulkProduction: "30-45 Days After Sample Approval",
    note: "Price only on Written Quotation. Tiers are for quotation calculation only, not public price list.",
    tiers: TIERS,
    products: products.length ? products : TIERS.map((t) => ({ name: t.product, moq: t.moq, tierInfo: t })),
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    if (!body?.yourName || !body?.businessEmail) {
      return NextResponse.json(
        { success: false, message: "Name and Business Email are required." },
        { status: 400 }
      );
    }

    const product = String(body?.product || body?.productType || "");
    const qty = parseInt(String(body?.quantity || "0").replace(/[^0-9]/g, ""), 10) || 0;
    const tierResult: any = product && qty > 0 ? findTier(product, qty) : null;

    if (tierResult && !tierResult.ok) {
      return NextResponse.json(
        { success: false, message: tierResult.message, moq: tierResult.moq },
        { status: 400 }
      );
    }

    let savedToSupabase = false;
    try {
      const supabase = getSupabase();
      if (supabase) {
        const { error } = await supabase.from("b2b_enquiries").insert([
          {
            name: body.yourName,
            company: body.companyName || body.company || "",
            email: String(body.businessEmail || "").toLowerCase().trim(),
            phone: body.phone || "",
            country: body.country || "",
            product: product,
            quantity: qty || null,
            white_label: body.whiteLabel || "Yes",
            message: body.message || "",
            tier_price: tierResult?.tier?.price || null,
            tier_min_qty: tierResult?.tier?.minQty || null,
            status: "new",
          },
        ]);
        if (!error) savedToSupabase = true;
      }
    } catch {
      savedToSupabase = false;
    }

    return NextResponse.json({
      success: true,
      message: "B2B request received. Our team will share quote in 24 hours.",
      savedToSupabase,
      moqOk: tierResult ? true : null,
      received: body,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "B2B request failed. Try again." },
      { status: 500 }
    );
  }
}