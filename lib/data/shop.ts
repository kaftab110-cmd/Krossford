// lib/data/shop.ts - KROSSFORD FINAL - SHOP MASTER DATA - FINAL LOCKED
// FINAL LOCKED - Iske baad koi change nahi hoga. Isi pe kaam karo. Website: https://www.krossford.com
// 1. HOMEPAGE PILLS - Total 8, Isi Order Me: LEATHER ACCESSORIES, BELTS, WALLETS, HANDBAGS, LEATHER JACKETS, GIFT SETS, LUGGAGE & TRAVEL, BIKERS & CAR RACING GEAR
// 2. STRUCTURE - 2 LEVEL ONLY: Category > Sub-Category > Product. 3 Level NAHI banana.
// 3. DUPLICATE RULE - LOCKED: 1 Product = 1 Entry. 1 Main + Max 1 Also Show In. Max 2 jagah, 3 jagah NAHI.
// 4. FOOTWEAR - KABHI NAHI. 5. FOR HER - CATEGORY NAHI HAI, sirf Tag / Filter hai. Example: Ladies Wallet -> Main = WALLETS, Tag = FOR HER.
// 6. HANDBAGS se Duffle Bag hata diya - wo Luggage me hai. Travel Duffle Bag - Main = LUGGAGE & TRAVEL, Also = HANDBAGS. Quran Cover - Main = GIFT SETS, Also = LEATHER ACCESSORIES.
// 7. GIFT SET PRICE RULE: Gift Set alag product, alag price, bundle price thodi kam.
// 8. ADMIN RULE: Pehle Category, phir Sub-Category. Bina Sub-Category ke save NAHI hoga. Plus Tag: FOR HER / FOR HIM / Also Show In.
// 9. DESIGN RULE: Gold #D4AF37, Black #0a0a0a, Zinc #3f3f46. Navbar non-sticky.
// FIXES:
// 1. Descriptions saaf ki - "Full-Grain Leather" / "Handcrafted - Full-Grain" baar-baar repeat tha - Ab har product me ek baar, natural
// 2. Video SEO Keywords - Natural - Full-Grain / Vegetable-Tanned / Handcrafted / Custom / Sample Before Bulk - Har description me spam NAHI, sirf jahan fit ho
// 3. RULES SAME - Price / Slug / Name / ID / Category - KUCH NAHI BADLA - Sirf description text saaf kiya
// RULE: Price remains the same when the design or colour changes.
// RULE: Keep slugs, prices, and names in app/data/products.ts and lib/data/shop.ts in sync.
// RULE: LOW TO HIGH SORTED: $25 -> $29 -> $35 -> $39 -> $45 -> $49 -> $55 -> $59 -> $65 -> $69 -> $79 ...
// RULE (Item 11): Wallets sirf Wallets me, Bags sirf Bags me, Jackets/Apparel sirf Apparel me, Belts sirf Belts me, Card Holders alag. For Her = sirf ladies items.
// RULE: Sets category list me hona chahiye - warna Business Set kahin filter me nahi dikhega.
// DESIGN GROUP RULE - LOCKED: 1 Design = 3-4 Images (Closed / Open / Closeup) - Same wallet ke different angles, alag Design nahi.
// Example SHORT NAMES - LOCKED: designs: [ { name: "Design 1", images: ["/images/w1-1.jpg", "/images/w1-2.jpg", "/images/w1-3.jpg"] }, { name: "Design 2", images: ["/images/w2-1.jpg", "/images/w2-2.jpg", "/images/w2-3.jpg"] } ]
// w = wallet, 1 = Design 1, 1/2/3 = Photo 1/2/3. Har image pe KROSSFORD likha hoga.
// WALLETS TYPE RULE - LOCKED: Category = Wallets, uske andar Types = Slim Card Holders / Bifold Wallet / Long Wallet. Har Type me Designs, har Design me 3 photos.
// INTERNATIONAL DEMAND RULE - LOCKED: Google / 【entity-Amazon¦canonical_name=Amazon】 / 【entity-Etsy¦canonical_name=Etsy】 data se sabse zyada demand wale wallets: Slim RFID Bifold, Front Pocket Minimalist, Trifold, Zip-Around, Coin Pocket Bifold, Ladies Wristlet Clutch, Long Zip Wallet, Pop-Up Card Wallet.
// Colour alag hai - Sirf 3: Jet Black / Dark Brown / Cognac Tan - Colour badalne se Design nahi badlega.
// RULE: MAX 10 - Har Product Me Zyada Se Zyada 10 Photos
// FOR HER: Navbar me FOR HER button hai - jo product forHer: true hai wo FOR HER me dikhega - sirf ladies items pe true rakho. FOR HER Category NAHI hai, sirf Tag / Filter hai.
// FOR HIM: FOR HER ki tarah Tag hai - forHim: true wale products FOR HIM filter me dikhenge. FOR HIM bhi Category NAHI hai.
// ADMIN RULE - LOCKED: Aage se Designs / Photos Admin Panel / Dashboard se manage hongi, VS Code me bar bar file update nahi karni paregi. shop.ts sirf backup hai, frontend pehle /api/products se designs lega.
// FIX V2: Homepage "Handbags" / "Jackets" bolta hai, shop.ts "Bags" / "Apparel" bolta tha - is liye wo links khali khulte the. Ab alias map se dono same category pe jayenge. Product ka category NAHI badla.
// CATEGORY TREE - NEW - LOCKED: Category > Sub-Category > Product. Homepage pe 8 Main Categories. Category click pe Sub-Category pills. Admin me Category pehle, phir Sub-Category - Sub-Category ke baghair save nahi.
// GIFT SETS - LOCKED - 2 LEVEL ONLY: Category = GIFT SETS, Sub-Category = Quran Cover Gift Set / For Him Gift Set / For Her Gift Set / Bible Cover Gift Set / Couple Gift Set, Product = Quran Cover + Tasbeeh Set (product ka naam). 3 Level NAHI banana.
// LUGGAGE & TRAVEL - LOCKED: Homepage pills me bhi hai + Shop me bhi. Travel Duffle Bag ka Main = LUGGAGE & TRAVEL, Also Show In = HANDBAGS.
// ALSO SHOW IN - LOCKED: 1 Main Category + Max 1 Also Show In. Koi product 3 jagah nahi dikhega. Max 2 jagah. Duplicate product NAHI banana. FOOTWEAR kabhi nahi aayega.
// UPDATE - Gift Sets / Luggage / Also Show In: Gift Sets ka pehla product (Quran Cover + Tasbeeh Set) add kiya + Also Show In ke 2 helpers add kiye. Baaki sab same hai.
// UPDATE 2 - HOMEPAGE FIX: Homepage pills ab 8 hain (ROW 1 = 7 + ROW 2 = Bikers). Isliye HOMEPAGE_CATEGORIES ko 6 se 8 kiya, taake homepage aur shop.ts aapas me na laden.
// FINAL LOCKED UPDATE - Is file me se: HOMEPAGE / SHOP order FINAL wala kiya + Handbags se Duffle Bag hataya + Business Set ka Sub-Category Duffle Bag -> For Him Gift Set kiya (warna wo kahin dikhta hi nahi).
// FIX - BIKER SUIT NAME: Homepage Best Sellers me 8th card "Biker Suit" dikh raha tha - FINAL me alag Suit naam nahi hai. Naam -> "Racing Suit / Jacket" kiya. Price / ID / Slug same rakha, taake purana link na toote.
// FIX - SHOP.TS AUDIT: 1) resolveMainCategory ab pehle Sub-Category dekhega - Vest/Gloves/Pants ab Bikers me jayenge, Jackets/Accessories me nahi. 2) Luggage map se Bags hataya - Handbags ab Luggage me leak nahi honge. 3) getProductsByMainCategory ab resolveMainCategory se filter hoga. 4) CATEGORIES ko Final 8 se sync kiya.
export type ProductColor = { name: string; code: string; image: string };
export type ProductDesign = { name: string; images: string[] };
export type Product = { id: number; name: string; image: string; gallery: string[]; designs?: ProductDesign[]; description: string; category: string; walletType?: string; subCategory?: string; alsoShowIn?: string; badge: string; slug: string; aliases: string[]; price: number; colors: ProductColor[]; forHer?: boolean; forHim?: boolean; };
export const CATEGORIES = ["All", "For Her", "For Him", "Leather Accessories", "Belts", "Wallets", "Handbags", "Leather Jackets", "Gift Sets", "Luggage & Travel", "Bikers & Car Racing Gear"] as const;
export const WALLET_TYPES = ["Slim Card Holders", "Bifold Wallet", "Long Wallet"] as const;
// HOMEPAGE - FINAL LOCKED - Total 8, Isi Order Me: LEATHER ACCESSORIES, BELTS, WALLETS, HANDBAGS, LEATHER JACKETS, GIFT SETS, LUGGAGE & TRAVEL, BIKERS & CAR RACING GEAR. Homepage pills isi file se sync honge.
export const HOMEPAGE_CATEGORIES = ["Leather Accessories", "Belts", "Wallets", "Handbags", "Leather Jackets", "Gift Sets", "Luggage & Travel", "Bikers & Car Racing Gear"] as const;
export type MainCategory = (typeof HOMEPAGE_CATEGORIES)[number];
// SHOP - FINAL LOCKED - 8 Categories, Homepage wala hi order. Ye Shop dropdown / Shop page ke liye hai.
export const SHOP_CATEGORIES = ["Leather Accessories", "Belts", "Wallets", "Handbags", "Leather Jackets", "Gift Sets", "Luggage & Travel", "Bikers & Car Racing Gear"] as const;
export const MAIN_CATEGORIES = SHOP_CATEGORIES;
export type ShopCategory = (typeof SHOP_CATEGORIES)[number];
// Category > Sub-Category tree - Admin dropdown + Shop filter pills isi se chalenge. FINAL LOCKED - Handbags me Duffle Bag NAHI hai.
export const CATEGORY_TREE: Record<string, string[]> = {
  "Leather Accessories": ["Leather Journal / Diary", "Keychain / Key Holder", "Passport Holder", "Card Holder", "Sunglass Case", "Watch Strap"],
  "Belts": ["Casual Belt", "Formal Belt", "Braided Belt", "Western / Cowboy Belt", "Automatic Buckle Belt"],
  "Wallets": ["Slim Card Holder", "Bifold Wallet", "Trifold Wallet", "Mini Wallet", "Long Wallet", "Zip Wallet", "Money Clip Wallet", "Card Holder + Coin Pouch"],
  "Handbags": ["Tote Bag", "Crossbody Bag", "Shoulder Bag", "Clutch", "Messenger Bag", "Backpack"],
  "Leather Jackets": ["Biker Jacket", "Bomber Jacket", "Racer Jacket", "Aviator Jacket", "Blazer Jacket"],
  "Gift Sets": ["For Him Gift Set", "For Her Gift Set", "Quran Cover Gift Set", "Bible Cover Gift Set", "Couple Gift Set", "Birthday Gift Set", "Wedding Gift Set", "Corporate Gift Set", "Ramadan / Eid Gift Set", "Christmas Gift Set"],
  "Luggage & Travel": ["Travel Duffle Bag", "Weekender Bag", "Garment Bag", "Toiletry / Wash Bag", "Luggage Tag Set"],
  "Bikers & Car Racing Gear": ["Biker Gloves", "Racing Gloves", "Biker Vest", "Racing Suit / Jacket", "Knee / Elbow Guards"],
};
// Homepage / Shop wali category -> shop.ts ki asli category. Product ka category yahan se NAHI badalta.
export const MAIN_CATEGORY_SHOP_MAP: Record<string, string[]> = {
  "Leather Accessories": ["Accessories", "Travel & Office", "Custom & Gifts"],
  "Belts": ["Belts"],
  "Wallets": ["Wallets", "Card Holders"],
  "Handbags": ["Bags"],
  "Leather Jackets": ["Apparel"],
  "Gift Sets": ["Gift Sets", "Sets"],
  "Luggage & Travel": ["Luggage & Travel"],
  "Bikers & Car Racing Gear": ["Apparel", "Accessories"],
};
// Homepage / Navbar ke naam -> shop.ts ki asli category. Product ka category yahan se NAHI badalta, sirf filter map hota hai.
export const CATEGORY_ALIASES: Record<string, string> = {
  "Handbags": "Bags",
  "Handbag": "Bags",
  "Bags": "Bags",
  "Jackets": "Apparel",
  "Jacket": "Apparel",
  "Apparel": "Apparel",
  "Leather Jackets": "Apparel",
  "Wallets": "Wallets",
  "Belts": "Belts",
  "Accessories": "Accessories",
  "Leather Accessories": "Accessories",
  "Card Holders": "Card Holders",
  "Travel & Office": "Travel & Office",
  "Custom & Gifts": "Custom & Gifts",
  "Sets": "Sets",
  "Bikers & Car Racing Gear": "Apparel",
  "Luggage & Travel": "Luggage & Travel",
  "Luggage": "Luggage & Travel",
  "Gift Sets": "Gift Sets",
  "Gift Set": "Gift Sets",
};
export const resolveCategory = (category: string): string => {
  const c = String(category || "").trim();
  return CATEGORY_ALIASES[c] || c;
};
// Category ka URL slug - /wallets, /leather-jackets, /bikers-car-racing-gear
export const categorySlug = (category: string): string => String(category || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Sub-Category ka URL slug - /wallets/slim-card-holder
export const subCategorySlug = (sub: string): string => String(sub || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// /wallets/slim-card-holder jaisa URL - Shop / Homepage isi se link banayenge
export const categorySubUrl = (category: string, sub: string): string => `/${categorySlug(category)}/${subCategorySlug(sub)}`;
// Slug se wapas Category ka naam
export const getCategoryFromSlug = (slug: string): string | undefined => {
  const s = categorySlug(slug);
  return (MAIN_CATEGORIES as readonly string[]).find((c) => categorySlug(c) === s) || Object.keys(CATEGORY_TREE).find((c) => categorySlug(c) === s);
};
// Slug se wapas Sub-Category ka naam - jis Category me milegi wahi milegi
export const getSubCategoryFromSlug = (category: string, slug: string): string | undefined => {
  const s = subCategorySlug(slug);
  const list = getSubCategoriesForCategory(category);
  return list.find((x) => subCategorySlug(x) === s);
};
// Kisi Category ki Sub-Categories - Shop pills + Admin dropdown isi se aayenge
export const getSubCategoriesForCategory = (category: string): string[] => {
  const c = String(category || "").trim();
  if (CATEGORY_TREE[c]) return [...CATEGORY_TREE[c]];
  const found = (MAIN_CATEGORIES as readonly string[]).find((m) => m.toLowerCase() === c.toLowerCase() || resolveCategory(m) === resolveCategory(c));
  if (found && CATEGORY_TREE[found]) return [...CATEGORY_TREE[found]];
  return [];
};
// Product kis Main Category me aata hai - FIX: Pehle Sub-Category dekho, phir Category. Warna Vest/Gloves galat jagah chale jate the.
export const resolveMainCategory = (product: Product): string | undefined => {
  if (!product) return undefined;
  // 1) Sub-Category sab se strong signal hai - jahan Sub hai, Main wahi hai
  if (product.subCategory) {
    for (const main of MAIN_CATEGORIES as readonly string[]) {
      if (CATEGORY_TREE[main]?.includes(product.subCategory)) return main;
    }
  }
  // 2) Fallback - purani category se, jab Sub khaali ho
  const shopCats = (MAIN_CATEGORIES as readonly string[]).map((m) => ({ main: m, shops: MAIN_CATEGORY_SHOP_MAP[m] || [] }));
  for (const entry of shopCats) {
    if (entry.shops.includes(product.category)) return entry.main;
  }
  return undefined;
};
// Also Show In kis Main Category me aata hai - Max 1 hi hota hai
export const resolveAlsoShowInMain = (product: Product): string | undefined => {
  if (!product?.alsoShowIn) return undefined;
  const a = String(product.alsoShowIn).trim();
  if ((MAIN_CATEGORIES as readonly string[]).includes(a)) return a;
  const fromSlug = getCategoryFromSlug(a);
  if (fromSlug) return fromSlug;
  return a;
};
// Also Show In ke options - Main Category ko chhod kar baaki 7. Admin dropdown isi se chalega. Max 1 hi choose hoga.
export const getAlsoShowInOptions = (mainCategory: string): string[] => {
  return (MAIN_CATEGORIES as readonly string[]).filter((c) => c !== String(mainCategory || "").trim());
};
// Product is Category me dikhega? - Main YA Also Show In me ho to YES. Max 2 jagah. 3 jagah kabhi nahi.
export const matchesCategory = (product: Product, category: string): boolean => {
  if (!product || !category) return false;
  if (product.category === category) return true;
  if (product.alsoShowIn && product.alsoShowIn === category) return true;
  if (resolveAlsoShowInMain(product) === category) return true;
  return false;
};
const COLORS = (img: string | { black?: string; brown?: string; tan?: string }): ProductColor[] => {
  const fallback = typeof img === "string" ? img : img.black || img.brown || img.tan || "";
  const black = typeof img === "string" ? img : img.black || fallback;
  const brown = typeof img === "string" ? img : img.brown || fallback;
  const tan = typeof img === "string" ? img : img.tan || fallback;
  return [{ name: "Jet Black", code: "#111111", image: black }, { name: "Dark Brown", code: "#3E2723", image: brown }, { name: "Cognac Tan", code: "#B87333", image: tan }];
};
const GALLERY = (...images: string[]): string[] => [...new Set(images.filter(Boolean))];
const D = (name: string, ...images: string[]): ProductDesign => ({ name, images: GALLERY(...images) });
const GALLERY_AUTO = (base: string, total: number, sep = ""): string[] => { const list: string[] = []; for (let i = 0; i < total; i++) { if (i === 0) list.push(`/images/${base}.jpg`); else list.push(`/images/${base}${sep}${i}.jpg`); } return [...new Set(list)]; };
const GALLERY_NUM = (base: string, from: number, to: number, sep = ""): string[] => { const list: string[] = []; for (let i = from; i <= to; i++) { list.push(`/images/${base}${sep}${i}.jpg`); } return [...new Set(list)]; };
export const getProductDesigns = (product: Product): ProductDesign[] => {
  if (product.designs && product.designs.length > 0) return product.designs.map((d, i) => ({ name: d.name || `Design ${i + 1}`, images: GALLERY(...d.images) })).filter((d) => d.images.length > 0);
  const g = GALLERY(...(product.gallery || []), product.image);
  return [{ name: "Design 1", images: g }];
};
export const products: Product[] = [
  { id: 1, name: "Leather Tag + Keychain Set", image: "/images/leather-tag-keychain-set1.jpg", gallery: GALLERY("/images/leather-tag-keychain-set1.jpg"), designs: [D("Design 1", "/images/leather-tag-keychain-set1.jpg")], description: "Custom Name / Logo Engraving, Perfect Gift — Keychain + Leather Tag Set, Handcrafted Full-Grain Leather", category: "Custom & Gifts", badge: "CUSTOM LOGO", slug: "leather-tag-keychain-set", aliases: ["keychain-set"], price: 25, colors: COLORS("/images/leather-tag-keychain-set1.jpg"), forHer: true, subCategory: "Keychain / Key Holder" },
  { id: 2, name: "Card Holder", image: "/images/card-holder.jpg", gallery: GALLERY("/images/card-holder.jpg", "/images/card-holder-1.jpg", "/images/card-holder-2.jpg", "/images/card-holder-3.jpg", "/images/card-holder-4.jpg", "/images/card-holder-5.jpg", "/images/card-holder-6.jpg", "/images/card-holder-7.jpg"), designs: [D("Design 1", "/images/card-holder.jpg", "/images/card-holder-1.jpg", "/images/card-holder-2.jpg", "/images/card-holder-3.jpg", "/images/card-holder-4.jpg", "/images/card-holder-5.jpg", "/images/card-holder-6.jpg", "/images/card-holder-7.jpg")], description: "Slim Card Holder, 4-6 Cards + Cash, Fits Mini Bag & Clutch — Handcrafted Full-Grain Leather", category: "Card Holders", walletType: "Slim Card Holders", badge: "BEST SELLER", slug: "card-holder", aliases: ["cardholder", "card-holder-minimalist"], price: 29, colors: COLORS("/images/card-holder.jpg"), forHer: true, subCategory: "Card Holder + Coin Pouch" },
  { id: 40, name: "Slim Front Pocket RFID Wallet", image: "/images/w2-1.jpg", gallery: GALLERY("/images/w2-1.jpg", "/images/w2-2.jpg", "/images/w2-3.jpg"), designs: [D("Design 1", "/images/w2-1.jpg", "/images/w2-2.jpg", "/images/w2-3.jpg")], description: "Slim Front Pocket Wallet, RFID Blocking, 6 Cards + Folded Cash — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Slim Card Holders", badge: "TRENDING", slug: "slim-front-pocket-rfid-wallet", aliases: ["front-pocket-wallet", "slim-wallet"], price: 35, colors: COLORS("/images/w2-1.jpg"), subCategory: "Slim Card Holder" },
  { id: 5, name: "Leather Passport Holder", image: "/images/leather-passport-holder.jpg", gallery: GALLERY("/images/leather-passport-holder.jpg"), designs: [D("Design 1", "/images/leather-passport-holder.jpg")], description: "Travel Essential, Passport + Cards + Boarding Pass, Slim & Secure — Handcrafted Leather", category: "Travel & Office", badge: "NEW", slug: "leather-passport-holder", aliases: ["passport-holder"], price: 39, colors: COLORS("/images/leather-passport-holder.jpg"), forHer: true, subCategory: "Passport Holder" },
  { id: 4, name: "Leather Watch Strap", image: "/images/leather-watch-strap.jpg", gallery: GALLERY("/images/leather-watch-strap.jpg"), designs: [D("Design 1", "/images/leather-watch-strap.jpg")], description: "Fits All Watches, Handcrafted Full-Grain Leather", category: "Accessories", badge: "NEW", slug: "leather-watch-strap", aliases: ["watch-strap"], price: 39, colors: COLORS("/images/leather-watch-strap.jpg"), subCategory: "Watch Strap" },
  { id: 41, name: "Pop-Up Card Wallet", image: "/images/w3-1.jpg", gallery: GALLERY("/images/w3-1.jpg", "/images/w3-2.jpg", "/images/w3-3.jpg"), designs: [D("Design 1", "/images/w3-1.jpg", "/images/w3-2.jpg", "/images/w3-3.jpg")], description: "Pop-Up Card Wallet, One-Click Card Access, RFID Blocking, 5 Cards + Cash — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Slim Card Holders", badge: "NEW", slug: "pop-up-card-wallet", aliases: ["popup-wallet", "pop-up-wallet"], price: 39, colors: COLORS("/images/w3-1.jpg"), subCategory: "Slim Card Holder" },
  { id: 42, name: "Classic RFID Bifold Wallet", image: "/images/w4-1.jpg", gallery: GALLERY("/images/w4-1.jpg", "/images/w4-2.jpg", "/images/w4-3.jpg"), designs: [D("Design 1", "/images/w4-1.jpg", "/images/w4-2.jpg", "/images/w4-3.jpg")], description: "Classic Bifold Wallet, RFID Blocking, 8 Card Slots + Cash Pocket, Flip ID Window — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Bifold Wallet", badge: "BEST SELLER", slug: "classic-rfid-bifold-wallet", aliases: ["classic-bifold-wallet", "rfid-bifold-wallet"], price: 45, colors: COLORS("/images/w4-1.jpg"), subCategory: "Bifold Wallet" },
  { id: 30, name: "Custom-Engraved Belt Pouch", image: "/images/belt-pouch-1.jpg", gallery: GALLERY("/images/belt-pouch-1.jpg", "/images/belt-pouch-2.jpg", "/images/belt-pouch-3.jpg", "/images/belt-pouch-4.jpg", "/images/belt-pouch-5.jpg", "/images/belt-pouch-6.jpg"), designs: [D("Design 1", "/images/belt-pouch-1.jpg", "/images/belt-pouch-2.jpg", "/images/belt-pouch-3.jpg", "/images/belt-pouch-4.jpg", "/images/belt-pouch-5.jpg", "/images/belt-pouch-6.jpg")], description: "Dark Brown, Full-Grain, Custom Name Plate Available — KROSSFORD", category: "Custom & Gifts", badge: "CUSTOM LOGO", slug: "custom-engraved-belt-pouch", aliases: ["belt-pouch"], price: 49, colors: COLORS("/images/belt-pouch-1.jpg"), subCategory: "Keychain / Key Holder" },
  { id: 7, name: "Minimalist RFID Wallet", image: "/images/w1-1.jpg", gallery: GALLERY("/images/w1-1.jpg", "/images/w1-2.jpg", "/images/w1-3.jpg"), designs: [D("Design 1", "/images/w1-1.jpg", "/images/w1-2.jpg", "/images/w1-3.jpg")], description: "Long Wallet - RFID Blocking, 6 Card Slots, Cash Pocket — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Long Wallet", badge: "BEST SELLER", slug: "minimalist-rfid-wallet", aliases: ["bifold-wallet", "wallet", "leather-bifold-wallet", "long-wallet"], price: 49, colors: COLORS("/images/w1-1.jpg"), subCategory: "Long Wallet" },
  { id: 31, name: "Ladies Wallet", image: "/images/ladies-wallet.jpg", gallery: GALLERY("/images/ladies-wallet.jpg", "/images/ladies-wallet1.jpg", "/images/ladies-wallet2.jpg", "/images/ladies-wallet3.jpg", "/images/ladies-wallet4.jpg"), designs: [D("Design 1", "/images/ladies-wallet.jpg", "/images/ladies-wallet1.jpg", "/images/ladies-wallet2.jpg", "/images/ladies-wallet3.jpg", "/images/ladies-wallet4.jpg")], description: "Same RFID Wallet, Soft Grain Leather, Handcrafted", category: "Wallets", walletType: "Bifold Wallet", badge: "LADIES", slug: "ladies-wallet", aliases: ["ladies-wallet-classic"], price: 49, colors: COLORS("/images/ladies-wallet.jpg"), forHer: true, subCategory: "Bifold Wallet" },
  { id: 8, name: "Leather Phone Case", image: "/images/leather-phone-case.jpg", gallery: GALLERY("/images/leather-phone-case.jpg"), designs: [D("Design 1", "/images/leather-phone-case.jpg")], description: "Card Slots, Premium Protection — Handcrafted Leather", category: "Accessories", badge: "NEW", slug: "leather-phone-case", aliases: ["phone-case"], price: 49, colors: COLORS("/images/leather-phone-case.jpg"), subCategory: "Card Holder" },
  { id: 43, name: "Trifold Wallet", image: "/images/w5-1.jpg", gallery: GALLERY("/images/w5-1.jpg", "/images/w5-2.jpg", "/images/w5-3.jpg"), designs: [D("Design 1", "/images/w5-1.jpg", "/images/w5-2.jpg", "/images/w5-3.jpg")], description: "Trifold Wallet, RFID Blocking, 10-14 Card Slots, Cash + Receipt Pockets — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Bifold Wallet", badge: "BEST SELLER", slug: "trifold-wallet", aliases: ["tri-fold-wallet"], price: 55, colors: COLORS("/images/w5-1.jpg"), subCategory: "Trifold Wallet" },
  { id: 3, name: "Vegetable-Tanned Belt", image: "/images/belt.jpg", gallery: GALLERY("/images/belt.jpg"), designs: [D("Design 1", "/images/belt.jpg")], description: "Dark Brown, Vegetable-Tanned, Brass Buckle — Handcrafted Full-Grain, Brass / Black / Silver Buckle, Price Remains Same", category: "Belts", badge: "BEST SELLER", slug: "vegetable-tanned-belt", aliases: ["leather-belt", "belt"], price: 59, colors: COLORS("/images/belt.jpg"), subCategory: "Casual Belt" },
  { id: 9, name: "Leather Gloves", image: "/images/gloves.jpg", gallery: GALLERY("/images/gloves.jpg"), designs: [D("Design 1", "/images/gloves.jpg")], description: "Winter Luxury Gloves, Soft Lining — Handcrafted Full-Grain Leather", category: "Accessories", badge: "NEW", slug: "leather-gloves", aliases: ["gloves"], price: 59, colors: COLORS("/images/gloves.jpg"), subCategory: "Biker Gloves" },
  { id: 10, name: "Leather Tool Roll", image: "/images/leather-tool-roll.jpg", gallery: GALLERY("/images/leather-tool-roll.jpg"), designs: [D("Design 1", "/images/leather-tool-roll.jpg")], description: "Roll-Up Organizer — Handcrafted Full-Grain Leather", category: "Travel & Office", badge: "NEW", slug: "leather-tool-roll", aliases: ["tool-roll"], price: 59, colors: COLORS("/images/leather-tool-roll.jpg"), subCategory: "Leather Journal / Diary" },
  { id: 44, name: "Zip-Around Wallet", image: "/images/w6-1.jpg", gallery: GALLERY("/images/w6-1.jpg", "/images/w6-2.jpg", "/images/w6-3.jpg"), designs: [D("Design 1", "/images/w6-1.jpg", "/images/w6-2.jpg", "/images/w6-3.jpg")], description: "Zip-Around Wallet, Full Zip Closure, RFID Blocking, Cards + Cash + Coins — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Long Wallet", badge: "NEW", slug: "zip-around-wallet", aliases: ["zip-wallet", "zip-around"], price: 59, colors: COLORS("/images/w6-1.jpg"), subCategory: "Zip Wallet" },
  { id: 45, name: "Coin Pocket Bifold Wallet", image: "/images/w7-1.jpg", gallery: GALLERY("/images/w7-1.jpg", "/images/w7-2.jpg", "/images/w7-3.jpg"), designs: [D("Design 1", "/images/w7-1.jpg", "/images/w7-2.jpg", "/images/w7-3.jpg")], description: "Bifold Wallet With Coin Pocket, RFID Blocking, 8 Cards + Zip Coin Pocket + Cash — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Bifold Wallet", badge: "NEW", slug: "coin-pocket-bifold-wallet", aliases: ["coin-pocket-wallet"], price: 59, colors: COLORS("/images/w7-1.jpg"), subCategory: "Card Holder + Coin Pouch" },
  { id: 46, name: "Ladies Wristlet Clutch Wallet", image: "/images/w8-1.jpg", gallery: GALLERY("/images/w8-1.jpg", "/images/w8-2.jpg", "/images/w8-3.jpg"), designs: [D("Design 1", "/images/w8-1.jpg", "/images/w8-2.jpg", "/images/w8-3.jpg")], description: "Ladies Wristlet Clutch Wallet, RFID Blocking, Large Capacity, Zip + Wrist Strap, Phone + Cards + Cash — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Long Wallet", badge: "LADIES", slug: "ladies-wristlet-clutch-wallet", aliases: ["wristlet-wallet", "clutch-wallet"], price: 65, colors: COLORS("/images/w8-1.jpg"), forHer: true, subCategory: "Long Wallet" },
  { id: 12, name: "Leather Apron", image: "/images/leather-apron.jpg", gallery: GALLERY("/images/leather-apron.jpg"), designs: [D("Design 1", "/images/leather-apron.jpg")], description: "Workshop, Kitchen & Craft — Handcrafted Full-Grain Leather", category: "Accessories", badge: "NEW", slug: "leather-apron", aliases: ["apron"], price: 69, colors: COLORS("/images/leather-apron.jpg"), subCategory: "Card Holder" },
  { id: 47, name: "Long Zip Wallet", image: "/images/w9-1.jpg", gallery: GALLERY("/images/w9-1.jpg", "/images/w9-2.jpg", "/images/w9-3.jpg"), designs: [D("Design 1", "/images/w9-1.jpg", "/images/w9-2.jpg", "/images/w9-3.jpg")], description: "Long Zip Wallet, RFID Blocking, 12 Cards + Cash + Coins, Secure Zip — Handcrafted Full-Grain Leather, KROSSFORD, Price Remains Same", category: "Wallets", walletType: "Long Wallet", badge: "TRENDING", slug: "long-zip-wallet", aliases: ["long-zip"], price: 69, colors: COLORS("/images/w9-1.jpg"), subCategory: "Long Wallet" },
  { id: 13, name: "Leather Journal", image: "/images/leather-journal.jpg", gallery: GALLERY("/images/leather-journal.jpg"), designs: [D("Design 1", "/images/leather-journal.jpg")], description: "Premium Paper, Handcrafted Leather — For Notes, Planning & Gifting", category: "Travel & Office", badge: "BEST SELLER", slug: "leather-journal", aliases: ["journal"], price: 79, colors: COLORS("/images/leather-journal.jpg"), subCategory: "Leather Journal / Diary" },
  { id: 14, name: "Leather Desk Mat", image: "/images/leather-desk-mat.jpg", gallery: GALLERY("/images/leather-desk-mat.jpg"), designs: [D("Design 1", "/images/leather-desk-mat.jpg")], description: "Office Luxury, Large Desk Pad — Handcrafted Full-Grain Leather", category: "Travel & Office", badge: "NEW", slug: "leather-desk-mat", aliases: ["desk-mat"], price: 79, colors: COLORS("/images/leather-desk-mat.jpg"), subCategory: "Leather Journal / Diary" },
  { id: 33, name: "Quran Cover + Tasbeeh Set", image: "/images/quran-cover.jpg", gallery: GALLERY("/images/quran-cover.jpg"), designs: [D("Design 1", "/images/quran-cover.jpg")], description: "Quran Cover + Tasbeeh Set - Gift Set Bundle, Handcrafted Full-Grain Leather", category: "Gift Sets", badge: "GIFT SET", slug: "quran-cover-tasbeeh-set", aliases: ["quran-cover-set", "quran-cover-tasbeeh"], price: 79, colors: COLORS("/images/quran-cover.jpg"), subCategory: "Quran Cover Gift Set", alsoShowIn: "Leather Accessories" },
  { id: 11, name: "Waist Bag / Fanny Pack", image: "/images/fanny-pack.jpg", gallery: GALLERY("/images/fanny-pack.jpg"), designs: [D("Design 1", "/images/fanny-pack.jpg")], description: "Hands-Free Sling Bag, Compact, Phone + Keys + Cards — Everyday & Travel, Vintage Brown, Handcrafted Leather", category: "Bags", badge: "TRENDING", slug: "waist-bag-fanny-pack", aliases: ["leather-fanny-pack", "fanny-pack"], price: 89, colors: COLORS("/images/fanny-pack.jpg"), forHer: true, subCategory: "Crossbody Bag" },
  { id: 15, name: "Crossbody Messenger Bag", image: "/images/crossbody-messenger-bag2.jpg", gallery: GALLERY("/images/crossbody-messenger-bag.jpg", "/images/crossbody-messenger-bag2.jpg", "/images/crossbody-messenger-bag3.jpg", "/images/crossbody-messenger-bag4.jpg", "/images/crossbody-messenger-bag5.jpg", "/images/crossbody-messenger-bag6.jpg", "/images/crossbody-messenger-bag7.jpg"), designs: [D("Design 1", "/images/crossbody-messenger-bag.jpg", "/images/crossbody-messenger-bag2.jpg", "/images/crossbody-messenger-bag3.jpg", "/images/crossbody-messenger-bag4.jpg", "/images/crossbody-messenger-bag5.jpg", "/images/crossbody-messenger-bag6.jpg", "/images/crossbody-messenger-bag7.jpg")], description: "Hands-Free Crossbody, Adjustable Strap, Phone + Wallet + Keys — Soft Full-Grain Leather, Vintage Brown, Office + Travel", category: "Bags", badge: "BEST SELLER", slug: "crossbody-messenger-bag", aliases: ["crossbody-bag", "leather-messenger-bag"], price: 119, colors: COLORS("/images/crossbody-messenger-bag2.jpg"), forHer: true, subCategory: "Crossbody Bag" },
  { id: 16, name: "Leather Tote Bag", image: "/images/tote-bag.jpg", gallery: GALLERY("/images/tote-bag.jpg"), designs: [D("Design 1", "/images/tote-bag.jpg")], description: "Structured Work Tote, Fits Laptop + Daily Essentials — Soft Full-Grain Leather, Handcrafted", category: "Bags", badge: "BEST SELLER", slug: "leather-tote-bag", aliases: ["tote-bag"], price: 129, colors: COLORS("/images/tote-bag.jpg"), forHer: true, subCategory: "Tote Bag" },
  { id: 17, name: "Leather Messenger Bag", image: "/images/messenger-bag.jpg", gallery: GALLERY("/images/messenger-bag.jpg"), designs: [D("Design 1", "/images/messenger-bag.jpg")], description: "Double Buckle Flap, Front Zip Pocket, Work + College + Travel — Handcrafted Full-Grain Leather", category: "Bags", badge: "NEW", slug: "leather-messenger-bag", aliases: ["messenger-bag"], price: 129, colors: COLORS("/images/messenger-bag.jpg"), subCategory: "Messenger Bag" },
  { id: 18, name: "Leather Vest", image: "/images/leather-vest.jpg", gallery: GALLERY("/images/leather-vest.jpg"), designs: [D("Design 1", "/images/leather-vest.jpg")], description: "Classic Fit, Biker & Casual — Handcrafted Full-Grain Leather", category: "Apparel", badge: "NEW", slug: "leather-vest", aliases: ["vest"], price: 139, colors: COLORS("/images/leather-vest.jpg"), subCategory: "Biker Vest" },
  { id: 20, name: "Leather Pants", image: "/images/leather-pants.jpg", gallery: GALLERY("/images/leather-pants.jpg"), designs: [D("Design 1", "/images/leather-pants.jpg")], description: "Slim Fit, Premium Biker Pants — Handcrafted Full-Grain Leather", category: "Apparel", badge: "NEW", slug: "leather-pants", aliases: ["pants"], price: 149, colors: COLORS("/images/leather-pants.jpg"), subCategory: "Racing Suit / Jacket" },
  { id: 22, name: "Travel Duffle Bag", image: "/images/leather-duffle-bag.jpg", gallery: GALLERY("/images/leather-duffle-bag.jpg"), designs: [D("Design 1", "/images/leather-duffle-bag.jpg")], description: "Cognac Brown, Large Capacity, Adjustable Strap — Handcrafted Full-Grain Leather Travel Duffel", category: "Luggage & Travel", badge: "", slug: "travel-duffle-bag", aliases: ["duffle-bag"], price: 189, colors: COLORS("/images/leather-duffle-bag.jpg"), subCategory: "Travel Duffle Bag", alsoShowIn: "Handbags" },
  { id: 23, name: "Bomber Jacket", image: "/images/bomber-jacket.jpg", gallery: GALLERY("/images/bomber-jacket.jpg"), designs: [D("Design 1", "/images/bomber-jacket.jpg")], description: "Bomber Style, Premium Everyday — Handcrafted Full-Grain Leather", category: "Apparel", badge: "BEST SELLER", slug: "bomber-jacket", aliases: ["bomber"], price: 199, colors: COLORS("/images/bomber-jacket.jpg"), subCategory: "Bomber Jacket" },
  { id: 24, name: "Biker Jacket", image: "/images/biker-jacket.jpg", gallery: GALLERY("/images/biker-jacket.jpg"), designs: [D("Design 1", "/images/biker-jacket.jpg")], description: "Classic Biker, Handcrafted Full-Grain Leather", category: "Apparel", badge: "BEST SELLER", slug: "biker-jacket", aliases: ["biker"], price: 219, colors: COLORS("/images/biker-jacket.jpg"), subCategory: "Biker Jacket" },
  { id: 32, name: "3-Piece Business Set", image: "/images/business-set.jpg", gallery: GALLERY("/images/business-set.jpg", "/images/business-set1.jpg", "/images/business-set2.jpg", "/images/business-set3.jpg", "/images/business-set4.jpg", "/images/business-set5.jpg", "/images/business-set6.jpg", "/images/business-set7.jpg"), designs: [D("Design 1", "/images/business-set.jpg", "/images/business-set1.jpg", "/images/business-set2.jpg", "/images/business-set3.jpg", "/images/business-set4.jpg", "/images/business-set5.jpg", "/images/business-set6.jpg", "/images/business-set7.jpg")], description: "Duffle Bag + Briefcase + Pouch — Vintage Brown, Gift Set / Combo, Handcrafted Leather", category: "Sets", badge: "GIFT SET", slug: "3-piece-business-set", aliases: ["business-set"], price: 249, colors: COLORS("/images/business-set.jpg"), subCategory: "For Him Gift Set" },
  { id: 25, name: "Racing Suit / Jacket", image: "/images/biker-suit.jpg", gallery: GALLERY("/images/biker-suit.jpg"), designs: [D("Design 1", "/images/biker-suit.jpg")], description: "Full Protection, Professional — Handcrafted Full-Grain Leather - Racing Suit / Jacket", category: "Apparel", badge: "BEST SELLER", slug: "biker-suit", aliases: ["biker-suit", "racing-suit-jacket"], price: 349, colors: COLORS("/images/biker-suit.jpg"), subCategory: "Racing Suit / Jacket" },
];
export const normalizeSlug = (s: string | number | null | undefined): string => String(s ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const findProductBySlug = (slug: string | number | null | undefined): Product | undefined => { const target = normalizeSlug(slug); return products.find((p) => { const all: (string | number)[] = [p.slug, p.id, p.name, ...(p.aliases || [])]; return all.some((c) => normalizeSlug(c) === target); }); };
export const formatPrice = (price: number): string => `$${price.toFixed(2)}`;
export const getProductsByCategory = (category: string): Product[] => { if (!category || category === "All") return products; if (category === "For Her" || category === "for-her" || category === "for her") return products.filter((p) => p.forHer); if (category === "For Him" || category === "for-him" || category === "for him") return products.filter((p) => p.forHim); return products.filter((p) => p.category === resolveCategory(category) || resolveAlsoShowInMain(p) === category); };
// Main Category ke products - FIX: Ab resolveMainCategory se filter hoga, taake Vest/Jackets/Bags leak na hon. Example: getProductsByMainCategory("Handbags") -> Bags wale sab products + Also Show In wale (Travel Duffle Bag)
export const getProductsByMainCategory = (mainCategory: string): Product[] => {
  const main = getCategoryFromSlug(mainCategory) || String(mainCategory || "").trim();
  return products.filter((p) => resolveMainCategory(p) === main || resolveAlsoShowInMain(p) === main);
};
// Category + Sub-Category filter - Shop pills isi se chalenge. Example: getProductsBySubCategory("Wallets", "Slim Card Holder") / getProductsBySubCategory("Gift Sets", "Quran Cover Gift Set")
export const getProductsBySubCategory = (category: string, subCategory: string): Product[] => {
  const main = getCategoryFromSlug(category) || String(category || "").trim();
  const sub = getSubCategoryFromSlug(main, subCategory) || String(subCategory || "").trim();
  const base = getProductsByMainCategory(main);
  // Also Show In wala product sirf apni Main Category ki Sub-Category me aayega, Also Show In wali Sub-Category me NAHI - warna galat jagah dikhega
  return base.filter((p) => p.subCategory === sub && resolveMainCategory(p) === main);
};
export const getProductsByWalletType = (walletType: string): Product[] => products.filter((p) => p.walletType === walletType);
export const getForHerProducts = (): Product[] => products.filter((p) => p.forHer);
export const getForHimProducts = (): Product[] => products.filter((p) => p.forHim);
export const searchProducts = (query: string): Product[] => { const q = normalizeSlug(query); if (!q) return products; return products.filter((p) => [p.name, p.description, p.category, p.slug, ...(p.aliases || [])].some((field) => normalizeSlug(field).includes(q))); };
export const getRelatedProducts = (product: Product, count = 4): Product[] => products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, count);
export const bestSellers = products.filter((p) => p.badge === "BEST SELLER");
export const getCardSliderImages = (product: Product): string[] => { const designs = getProductDesigns(product); const first = designs?.[0]?.images?.length ? designs[0].images : []; if (first.length) return [...new Set(first)]; const all = [product.image, ...(product.gallery || [])]; return [...new Set(all.filter(Boolean))]; };
export const hasCardSlider = (product: Product): boolean => getCardSliderImages(product).length > 1;
export const HOVER_SLIDE_DELAY = 1800;