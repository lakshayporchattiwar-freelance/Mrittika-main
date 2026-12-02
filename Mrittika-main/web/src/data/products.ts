export type ProductVariant = {
  id: string;
  productId: string;
  name: string;
  slug: string;
  sku?: string;
  price: number;
  stock?: number;
  image?: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  mrp?: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  tagline?: string;
  image: string;
  images: string[];
  description?: string;
  ingredients?: string[] | { name: string; benefit: string }[];
  howToUse?: string[];
  benefits?: string[];
  category?: string;
  tags?: string[];
  sku?: string;
  stock?: number;
  weight?: number;
  isActive?: boolean;
  isNew?: boolean;
  netWeight?: string;
  variants?: ProductVariant[];
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Ubtan Mix Face Pack",
    slug: "ubtan-mix-face-pack",
    price: 139,
    rating: 4.5,
    reviewCount: 4,
    shortDescription:
      "Brightening ubtan blend with turmeric, sandalwood & gram flour.",
    image: "/images/products/ubtan-mix-face-pack.webp",
    images: [
      "/images/products/ubtan-mix-face-pack.webp",
      "/images/products/ubtan-mix-face-pack-front.webp",
      "/images/products/ubtan-mix-face-pack-back.webp",
    ],
    description:
      "Brightening ubtan blend with turmeric, sandalwood & gram flour. Gently de-tans and gives natural glow for Indian skin.",
    ingredients: ["Turmeric", "Sandalwood", "Gram Flour", "Rose Water", "Multani Mitti"],
    howToUse: [
      "Mix 2 tablespoons with curd or rose water to form a smooth paste.",
      "Apply evenly on cleansed face and neck.",
      "Leave on for 15 minutes, then wash off with lukewarm water using gentle circular motions.",
    ],
    category: "Face",
  },
  {
    id: "p2",
    name: "Soft Glow Face Pack",
    slug: "soft-glow-face-pack",
    price: 129,
    rating: 4.4,
    reviewCount: 2,
    shortDescription:
      "Illuminating face pack with natural botanicals for a healthy radiance.",
    image: "/images/products/soft-glow-face-pack.webp",
    images: [
      "/images/products/soft-glow-face-pack.webp",
      "/images/products/soft-glow-face-pack-front.webp",
      "/images/products/soft-glow-face-pack-back.webp",
    ],
    description:
      "Illuminating face pack with natural botanicals that softens skin texture and adds a healthy radiance.",
    ingredients: ["Chamomile", "Licorice Root", "Aloe Vera", "Saffron", "Oatmeal"],
    howToUse: [
      "Blend 1–2 spoons with milk or aloe vera gel until creamy.",
      "Spread a thin, even layer across face and décolletage.",
      "Relax for 15–20 minutes, then rinse with cool water for a soft, dewy finish.",
    ],
    category: "Face",
  },
  {
    id: "p3",
    name: "Oil Control Face Pack",
    slug: "oil-control-face-pack",
    price: 119,
    rating: 4.3,
    reviewCount: 3,
    shortDescription:
      "Balances excess sebum with neem, multani mitti & rose water.",
    image: "/images/products/oil-control-face-pack.webp",
    images: [
      "/images/products/oil-control-face-pack.webp",
      "/images/products/oil-control-face-pack-front.webp",
      "/images/products/oil-control-face-pack-back.webp",
    ],
    description:
      "Balances excess sebum with neem, multani mitti & rose water. Ideal for oily and combination skin types.",
    ingredients: ["Neem", "Multani Mitti", "Rose Water", "Tea Tree Oil", "Kaolin Clay"],
    howToUse: [
      "Mix with rose water or plain water to a thick, spreadable consistency.",
      "Apply on the T-zone and oily areas of the face.",
      "Allow to dry for 10–12 minutes, then wash off with cold water to tighten pores.",
    ],
    category: "Face",
  },
  {
    id: "p4",
    name: "Mrittika Soft Glow Soap",
    slug: "soft-glow-soap",
    price: 130,
    rating: 0,
    reviewCount: 0,
    shortDescription:
      "Natural soap enriched with Manjistha, Mulethi & Chandan for de-tanning and radiant skin. Suitable for face and body.",
    image: "/images/products/soft-glow-soap.webp",
    images: [
      "/images/products/soft-glow-soap.webp",
    ],
    description:
      "Mrittika Soft Glow Soap is crafted from the same potent botanicals that make our Soft Glow Face Pack so beloved. Enriched with Manjistha for blood purification and complexion brightening, Mulethi for deep de-pigmentation, Masoor Dal for gentle exfoliation, Chandan (Sandalwood) powder for its cooling and anti-inflammatory properties, and Rose Powder for natural fragrance and skin softening — this soap is a complete daily ritual for your face and body. Use it twice a day followed by a moisturiser for visibly brighter, de-tanned, and dullness-free skin within weeks.",
    ingredients: [
      "Manjistha (Indian Madder) — brightens complexion, purifies skin",
      "Mulethi (Licorice Root) — reduces pigmentation and dark spots",
      "Masoor Dal (Red Lentil) — gentle exfoliation and glow",
      "Chandan Powder (Sandalwood) — cooling, anti-inflammatory",
      "Rose Powder — softens skin, natural fragrance",
    ],
    howToUse: [
      "Wet your face and/or body with lukewarm water",
      "Lather the soap between your palms and apply gently in circular motions",
      "Leave on for 30 seconds for maximum benefit",
      "Rinse thoroughly with water",
      "Pat dry and apply a moisturiser immediately after",
    ],
    category: "Body",
    isNew: true,
    weight: 0.10,
  },
  {
    id: "beetroot-lip-balm",
    name: "Mrittika Beetroot Lip Balm",
    slug: "beetroot-lip-balm",
    tagline: "Nourish your lips, naturally.",
    shortDescription: "A nourishing beetroot lip balm that naturally tints and softens dry, dull lips.",
    description:
      "Mrittika Beetroot Lip Balm is a nourishing blend of shea butter, cocoa butter, coconut oil, castor oil and beeswax, tinted naturally with beetroot. It hydrates, keeps lips soft and supple, and leaves a natural rosy tint. Enriched with Vitamin E to help protect dry lips, it is made to be carried everywhere and used through the day.",
    price: 149,
    mrp: 169,
    rating: 0,
    reviewCount: 0,
    image: "/images/products/beetroot-lip-balm.webp",
    images: [
      "/images/products/beetroot-lip-balm.webp",
      "/images/products/beetroot-lip-balm-back.webp",
      "/images/products/beetroot-lip-balm-ingredients.webp",
    ],
    category: "Lip Care",
    tags: ["lip balm", "beetroot", "lips", "natural", "tinted"],
    sku: "MBL-LIP-001",
    stock: 100,
    weight: 0.03,
    isActive: true,
    isNew: true,
    netWeight: "5 gm",
    ingredients: [
      { name: "Beetroot", benefit: "Naturally tints and revives dull lips" },
      { name: "Shea Butter", benefit: "Deeply nourishes and softens" },
      { name: "Cocoa Butter", benefit: "Hydrates and keeps lips supple" },
      { name: "Coconut Oil", benefit: "Soothes and keeps lips moisturised" },
      { name: "Castor Oil", benefit: "Nourishes and maintains lip health" },
      { name: "Beeswax", benefit: "Creates a natural protective barrier" },
      { name: "Vitamin E", benefit: "Helps repair and protect dry lips" },
    ],
    howToUse: [
      "Twist up the balm and glide it gently over clean, dry lips.",
      "Reapply through the day whenever lips feel dry.",
      "Apply before bed for overnight softness.",
    ],
    benefits: [
      "Deeply moisturises",
      "Soft and supple lips",
      "100% natural ingredients",
      "Natural beetroot tint",
    ],
  },
  {
    id: "body-oil",
    name: "Mrittika Body Oil",
    slug: "mrittika-body-oil",
    price: 369,
    rating: 0,
    reviewCount: 0,
    shortDescription:
      "A nourishing body oil for dry skin that absorbs quickly without a greasy residue. Choose your signature fragrance.",
    tagline: "100 ml · Choose your fragrance",
    image: "/images/products/body-oil/collection.webp",
    images: [
      "/images/products/body-oil/collection.webp",
    ],
    description:
      "Mrittika Body Oil is a lightweight, fast-absorbing body oil crafted for dry and dull skin. It melts in on contact, leaving skin soft, supple and lightly fragranced — without any greasy residue. Choose from three signature fragrances: Santal Ambrosia (sandalwood oil), Lavender Elixir (lavender oil), or Vanilla Mocha Vibes (coffee oil + vanilla oil).",
    category: "Body",
    tags: ["body oil", "bodycare", "dry skin", "nourishing", "fragrance"],
    sku: "MBO-100",
    stock: 100,
    weight: 0.10,
    netWeight: "100 ml",
    isActive: true,
    isNew: true,
    ingredients: [
      { name: "Sandalwood Oil", benefit: "Soothes and calms skin" },
      { name: "Lavender Oil", benefit: "Relaxes and nourishes" },
      { name: "Coffee Oil", benefit: "Revitalises and tones" },
      { name: "Vanilla Oil", benefit: "Comforts and softens" },
    ],
    howToUse: [
      "Dispense a few drops onto damp skin after bathing.",
      "Massage gently in circular motions until fully absorbed.",
      "Use daily for soft, supple, lightly fragranced skin.",
    ],
    benefits: [
      "Fast-absorbing, non-greasy",
      "Leaves skin soft and supple",
      "Three signature fragrances",
      "100 ml travel-friendly size",
    ],
    variants: [
      {
        id: "body-oil-santal-ambrosia",
        productId: "body-oil",
        name: "Santal Ambrosia",
        slug: "santal-ambrosia",
        sku: "MBO-SANTAL-100",
        price: 369,
        stock: 100,
      },
      {
        id: "body-oil-lavender-elixir",
        productId: "body-oil",
        name: "Lavender Elixir",
        slug: "lavender-elixir",
        sku: "MBO-LAVENDER-100",
        price: 369,
        stock: 100,
      },
      {
        id: "body-oil-vanilla-mocha-vibes",
        productId: "body-oil",
        name: "Vanilla Mocha Vibes",
        slug: "vanilla-mocha-vibes",
        sku: "MBO-VANILLA-100",
        price: 369,
        stock: 100,
      },
    ],
  },
];

export function getDiscountPercent(price: number, mrp?: number | null) {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
