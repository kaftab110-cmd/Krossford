import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// POST /api/upload - Admin / B2B / B2C se device photo upload
// FIX - 2026-12-13 SUPABASE BUCKET: Ab 3 Bucket chalenge, 1 nahi.
// product-images = Admin Product photo
// b2b-enquiries = B2B Enquiry photo / PDF / AI
// b2c-custom-designs = B2C Customize Design photo
// Frontend se bucket naam aayega: fd.append("bucket", "product-images")
// Agar bucket naam na aaye to default product-images chalega, taake purana code na toote.
const ALLOWED_BUCKETS = ["product-images", "b2b-enquiries", "b2c-custom-designs"] as const;
type AllowedBucket = (typeof ALLOWED_BUCKETS)[number];

export async function POST(req: Request) {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      return NextResponse.json({ error: "Supabase env missing - Vercel me NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY lagao" }, { status: 500 });
    }
    const form = await req.formData();
    const file = form.get("file") as File | null;
    if (!file) return NextResponse.json({ error: "Koi file nahi mili" }, { status: 400 });

    // FIX: Bucket frontend se aayega, warna default product-images
    const askedBucket = String(form.get("bucket") || "product-images").trim();
    const bucket: AllowedBucket = (ALLOWED_BUCKETS as readonly string[]).includes(askedBucket)
      ? (askedBucket as AllowedBucket)
      : "product-images";

    // FIX: Limit 5MB -> 10MB, kyunki B2B me PDF / AI bhi aayega. Admin wali photo pehle se compress ho ke aati hai.
    if (file.size > 10 * 1024 * 1024) return NextResponse.json({ error: "File 10MB se badi hai - chhoti file try karo" }, { status: 400 });

    const supabase = createClient(url, key);
    const rawExt = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    // FIX: Folder alag taake Storage me dhoondna aasan ho - product-images / b2b-enquiries / b2c-custom-designs ke andar hi file jayegi
    const folder = bucket === "product-images" ? "products" : bucket === "b2b-enquiries" ? "enquiries" : "custom";
    const name = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${rawExt}`;
    const buf = Buffer.from(await file.arrayBuffer());

    const { error } = await supabase.storage.from(bucket).upload(name, buf, {
      contentType: file.type || "application/octet-stream",
      upsert: false,
    });
    if (error) {
      return NextResponse.json({ error: `Upload fail: ${error.message} - Supabase me "${bucket}" naam ka PUBLIC bucket + Policies check karo` }, { status: 500 });
    }
    const { data } = supabase.storage.from(bucket).getPublicUrl(name);
    return NextResponse.json({ ok: true, url: data.publicUrl, image: data.publicUrl, bucket });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Upload fail" }, { status: 500 });
  }
}