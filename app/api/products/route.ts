import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function client() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

// Admin check - Sirf Admin ko cost + add / edit / delete ki ijazat
// Vercel -> Settings -> Environment Variables me ADMIN_API_KEY lagao
// Dashboard se jab bhi POST / PATCH / DELETE / ?all=true bhejo to header me bhejo: x-admin-key: TUMHARA_KEY
function isAdmin(req: Request) {
  const adminKey = process.env.ADMIN_API_KEY;
  if (!adminKey) return true; // Key lagi nahi to purana dashboard na ruke - key lagate hi lock on ho jayega
  return req.headers.get("x-admin-key") === adminKey;
}

// GET /api/products?all=true -> Admin ko LIVE + HIDDEN dono, warna sirf LIVE
// GET /api/products?slug=biker-suit -> Sirf wahi 1 product (Product Page ke liye - poori list nahi)
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all") === "true";
  const slug = searchParams.get("slug");

  // Cost sirf Admin ko - Customer all=true bhej ke bhi cost nahi le sakta
  if (all && !isAdmin(req)) {
    return NextResponse.json({ products: [], error: "Admin only." }, { status: 403 });
  }

  const supabase = client();
  if (!supabase) {
    return NextResponse.json({ products: [], error: "Supabase not connected." }, { status: 500 });
  }
  let q = supabase.from("products").select("*").order("id", { ascending: false });
  if (!all) q = q.eq("is_active", true);
  if (slug) q = q.eq("slug", slug);
  const { data, error } = await q;
  if (error) return NextResponse.json({ products: [], error: error.message }, { status: 500 });
  // Cost sirf Admin ko — Customer wali GET me cost hata do
  const cleaned = (data || []).map((p: any) => {
    if (all) return p;
    const { cost, ...rest } = p;
    return rest;
  });
  return NextResponse.json({ products: cleaned });
}

// POST - naya product - Category + Sub-Category + Tags (FOR HER) + Sale / Old Price + Cost + Images sab save honge
// FIX 2026-12-12: Pehle tags / cost / salePrice / originalPrice / images yahan likhe hi nahi the, is liye Dashboard Quick Add se bhejne ke baad bhi Supabase me save nahi hote the
export async function POST(req: Request) {
  if (!isAdmin(req)) {
    return NextResponse.json({ ok: false, error: "Admin only." }, { status: 403 });
  }
  const b = await req.json().catch(() => ({}));
  const supabase = client();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Supabase not connected." }, { status: 500 });
  }

  // Tags se FOR HER / FOR HIM auto — FOR HER sirf TAG hai, Category nahi
  const tags: string[] = Array.isArray(b.tags) ? b.tags : (b.tags ? [String(b.tags)] : []);
  const forHer = b.forHer !== undefined ? !!b.forHer : tags.includes("FOR HER");
  const forHim = b.forHim !== undefined ? !!b.forHim : tags.includes("FOR HIM");
  // alsoShowIn purana field hai — Tags se hi bhar do taake purana Shop code bhi chalta rahe
  const alsoShowIn = b.alsoShowIn || (tags.length ? tags : null);

  const slug = b.slug || String(b.name || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || null;
  const salePrice = b.salePrice !== undefined ? Number(b.salePrice) : (b.price !== undefined ? Number(b.price) : 0);
  const originalPrice = b.originalPrice !== undefined ? Number(b.originalPrice) : (b.compareAt !== undefined ? Number(b.compareAt) : salePrice);
  const images: string[] = Array.isArray(b.images) ? b.images : (b.image ? [String(b.image)] : []);

  // FULL payload — naye columns ke saath
  const full: any = {
    name: b.name, slug, price: salePrice, salePrice, originalPrice, compareAt: originalPrice,
    category: b.category, subCategory: b.subCategory || b.sub_category || null,
    sub_category: b.subCategory || b.sub_category || null,
    tags, alsoShowIn, cost: b.cost !== undefined && b.cost !== "" ? Number(b.cost) : null,
    image: b.image || images[0] || "", images,
    stock: b.stock ?? 10, description: b.description || "",
    forHer, forHim, is_active: b.is_active !== undefined ? !!b.is_active : true,
  };
  // Purana minimal payload — agar Supabase me naye columns abhi bane nahi to isse save hoga
  const minimal: any = {
    name: b.name, slug, price: salePrice, category: b.category,
    subCategory: b.subCategory || b.sub_category || null, alsoShowIn,
    image: b.image || images[0] || "", stock: b.stock ?? 10, description: b.description || "",
    forHer, forHim, is_active: true,
  };

  let { data, error } = await supabase.from("products").insert([full]).select().single();
  if (error && /column/i.test(error.message)) {
    const retry = await supabase.from("products").insert([minimal]).select().single();
    data = retry.data; error = retry.error;
  }
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, product: data });
}

// PATCH - poora Edit: price / stock / Live-Hide / naam / category / subCategory / tags / photo / description / For Her / For Him / cost
// FIX 2026-12-12: Pehle tags / cost / salePrice / originalPrice / images yahan bhi nahi the, is liye Edit karne pe bhi ye gayab ho jaate the
export async function PATCH(req: Request) {
  if (!isAdmin(req)) {
    return NextResponse.json({ ok: false, error: "Admin only." }, { status: 403 });
  }
  const b = await req.json().catch(() => ({}));
  const supabase = client();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Supabase not connected." }, { status: 500 });
  }
  const patch: any = {};
  if (b.name !== undefined) patch.name = b.name;
  if (b.price !== undefined) { patch.price = Number(b.price); patch.salePrice = Number(b.price); }
  if (b.salePrice !== undefined) { patch.salePrice = Number(b.salePrice); patch.price = Number(b.salePrice); }
  if (b.originalPrice !== undefined) { patch.originalPrice = Number(b.originalPrice); patch.compareAt = Number(b.originalPrice); }
  if (b.compareAt !== undefined) { patch.compareAt = Number(b.compareAt); patch.originalPrice = Number(b.compareAt); }
  if (b.stock !== undefined) patch.stock = b.stock;
  if (b.category !== undefined) patch.category = b.category;
  if (b.subCategory !== undefined) { patch.subCategory = b.subCategory || null; patch.sub_category = b.subCategory || null; }
  if (b.sub_category !== undefined) { patch.subCategory = b.sub_category || null; patch.sub_category = b.sub_category || null; }
  if (b.tags !== undefined) {
    const tags: string[] = Array.isArray(b.tags) ? b.tags : [];
    patch.tags = tags;
    patch.alsoShowIn = tags.length ? tags : null;
    patch.forHer = tags.includes("FOR HER");
    if (tags.includes("FOR HIM")) patch.forHim = true;
  }
  if (b.alsoShowIn !== undefined) patch.alsoShowIn = b.alsoShowIn || null;
  if (b.image !== undefined) patch.image = b.image;
  if (b.images !== undefined) { patch.images = Array.isArray(b.images) ? b.images : []; if (!b.image && patch.images[0]) patch.image = patch.images[0]; }
  if (b.description !== undefined) patch.description = b.description;
  if (b.cost !== undefined) patch.cost = b.cost === "" ? null : Number(b.cost);
  if (b.forHer !== undefined) patch.forHer = !!b.forHer;
  if (b.forHim !== undefined) patch.forHim = !!b.forHim;
  if (b.is_active !== undefined) patch.is_active = b.is_active;
  if (b.slug !== undefined) patch.slug = b.slug;
  const id = b.id ?? new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ ok: false, error: "id nahi mila" }, { status: 400 });
  const { error } = await supabase.from("products").update(patch).eq("id", Number(id));
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

// DELETE - product pakka delete - id URL + body + header teenon se lega
export async function DELETE(req: Request) {
  if (!isAdmin(req)) {
    return NextResponse.json({ ok: false, error: "Admin only." }, { status: 403 });
  }
  const b = await req.json().catch(() => ({}));
  const urlId = new URL(req.url).searchParams.get("id");
  const headerId = req.headers.get("x-product-id");
  const id = b.id ?? urlId ?? headerId;
  if (!id) return NextResponse.json({ ok: false, error: "id nahi mila" }, { status: 400 });
  const supabase = client();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Supabase not connected." }, { status: 500 });
  }
  const { error } = await supabase.from("products").delete().eq("id", Number(id));
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}