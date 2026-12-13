import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

// GET - Saare B2B products dikhao
export async function GET() {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, message: "Supabase not connected.", products: [] }, { status: 500 });
  }
  const { data, error } = await supabase
    .from("b2b_products")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) {
    return NextResponse.json({ success: false, message: error.message, products: [] }, { status: 500 });
  }
  return NextResponse.json({ success: true, products: data || [] });
}

// POST - Naya B2B product add karo
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    if (!body?.name) {
      return NextResponse.json({ success: false, message: "Product Name is required." }, { status: 400 });
    }
    const supabase = getSupabase();
    if (!supabase) {
      return NextResponse.json({ success: false, message: "Supabase not connected." }, { status: 500 });
    }
    const { data, error } = await supabase
      .from("b2b_products")
      .insert([
        {
          name: body.name,
          description: body.description || body.desc || "",
          img: body.img || "/images/D2-Bifold-Black-Plain-Front.jpg",
          moq: body.moq || "",
          tag: body.tag || "",
          product_type: body.productType || body.product_type || "",
          quantity: String(body.quantity || "50"),
          unit: body.unit || "Pcs",
          show_on_b2b: body.showOnB2B !== false,
        },
      ])
      .select()
      .single();
    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true, message: "B2B product added.", product: data });
  } catch {
    return NextResponse.json({ success: false, message: "B2B product add failed." }, { status: 500 });
  }
}

// PATCH - Product edit / hide / show karo
export async function PATCH(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    if (!body?.id) {
      return NextResponse.json({ success: false, message: "Product ID is required." }, { status: 400 });
    }
    const supabase = getSupabase();
    if (!supabase) {
      return NextResponse.json({ success: false, message: "Supabase not connected." }, { status: 500 });
    }
    const update: any = {};
    if (body.name !== undefined) update.name = body.name;
    if (body.description !== undefined || body.desc !== undefined) update.description = body.description || body.desc;
    if (body.img !== undefined) update.img = body.img;
    if (body.moq !== undefined) update.moq = body.moq;
    if (body.tag !== undefined) update.tag = body.tag;
    if (body.productType !== undefined || body.product_type !== undefined) update.product_type = body.productType || body.product_type;
    if (body.quantity !== undefined) update.quantity = String(body.quantity);
    if (body.unit !== undefined) update.unit = body.unit;
    if (body.showOnB2B !== undefined) update.show_on_b2b = body.showOnB2B;

    const { data, error } = await supabase
      .from("b2b_products")
      .update(update)
      .eq("id", body.id)
      .select()
      .single();
    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true, message: "B2B product updated.", product: data });
  } catch {
    return NextResponse.json({ success: false, message: "B2B product update failed." }, { status: 500 });
  }
}