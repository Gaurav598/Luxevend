export const MOCK_PRODUCTS = [
  {
    id: "prod-1",
    name: "Aetherius Chronograph Watch",
    slug: "aetherius-chronograph",
    description: "A masterclass in horology, the Aetherius features a forged carbon dial, sapphire crystal, and an automatic movement with a 72-hour power reserve. Water-resistant to 100 meters, this is the ultimate timepiece for the modern visionary.",
    basePrice: 125000,
    brand: "Aetherius",
    category: { name: "Watches" },
    images: [
      "/images/product_watch.png",
      "/images/product_watch.png"
    ],
    variants: [
      { id: "var-1a", name: "Silver / Black Dial", price: 125000, stock: 5 },
      { id: "var-1b", name: "Rose Gold / Blue Dial", price: 145000, stock: 2 }
    ],
    reviews: [
      { rating: 5, comment: "Absolutely stunning watch.", user: { name: "Arjun K." } },
      { rating: 5, comment: "The build quality is incredible.", user: { name: "Vikram S." } }
    ]
  },
  {
    id: "prod-2",
    name: "Obsidian Leather Weekender",
    slug: "obsidian-leather-weekender",
    description: "Crafted from full-grain Italian leather, the Obsidian Weekender ages beautifully. Featuring solid brass hardware, a dedicated shoe compartment, and waterproof lining. The perfect companion for quick getaways.",
    basePrice: 45000,
    brand: "LuxeVend Exclusive",
    category: { name: "Bags" },
    images: [
      "/images/product_bag.png",
      "/images/product_bag.png"
    ],
    variants: [
      { id: "var-2a", name: "Midnight Black", price: 45000, stock: 12 },
      { id: "var-2b", name: "Cognac Brown", price: 45000, stock: 8 }
    ],
    reviews: [
      { rating: 4, comment: "Very spacious and looks premium.", user: { name: "Rahul D." } }
    ]
  },
  {
    id: "prod-3",
    name: "Lumina Sonic ANC Headphones",
    slug: "lumina-sonic-anc",
    description: "Experience silence with Lumina's next-gen active noise cancellation. Beryllium drivers deliver studio-quality sound, wrapped in aerospace-grade aluminum and lambskin leather.",
    basePrice: 32000,
    brand: "Lumina",
    category: { name: "Electronics" },
    images: [
      "/images/product_headphones.png",
      "/images/product_headphones.png"
    ],
    variants: [
      { id: "var-3a", name: "Matte Black", price: 32000, stock: 25 },
      { id: "var-3b", name: "Frost White", price: 34000, stock: 15 }
    ],
    reviews: [
      { rating: 5, comment: "Best ANC I've ever used.", user: { name: "Sneha M." } }
    ]
  },
  {
    id: "prod-4",
    name: "Velvet Oudh Parfum 100ml",
    slug: "velvet-oudh-parfum",
    description: "A provocative blend of rare oud, damask rose, and smoked vanilla. Velvet Oudh is a long-lasting signature scent that commands attention without saying a word.",
    basePrice: 18500,
    brand: "Maison de Luxe",
    category: { name: "Beauty" },
    images: [
      "/images/product_perfume.png",
      "/images/product_perfume.png"
    ],
    variants: [
      { id: "var-4a", name: "100ml Standard", price: 18500, stock: 30 }
    ],
    reviews: []
  },
  {
    id: "prod-5",
    name: "AeroForm Minimalist Sneaker",
    slug: "aeroform-sneaker",
    description: "Hand-stitched in Portugal, the AeroForm sneaker combines athletic comfort with luxury aesthetics. Features a custom Vibram sole and Italian calfskin leather.",
    basePrice: 22000,
    brand: "AeroForm",
    category: { name: "Shoes" },
    images: [
      "/images/product_sneaker.png",
      "/images/product_sneaker.png"
    ],
    variants: [
      { id: "var-5a", name: "UK 8 / White", price: 22000, stock: 5 },
      { id: "var-5b", name: "UK 9 / White", price: 22000, stock: 4 },
      { id: "var-5c", name: "UK 10 / White", price: 22000, stock: 6 }
    ],
    reviews: []
  },
  {
    id: "prod-6",
    name: "Titanium Elite Smart Ring",
    slug: "titanium-elite-ring",
    description: "Track your sleep, readiness, and activity in ultimate style. Forged from aerospace-grade titanium, it's lighter than a penny and features 7 days of battery life.",
    basePrice: 28000,
    brand: "Aura",
    category: { name: "Electronics" },
    images: [
      "/images/product_ring.png",
      "/images/product_ring.png"
    ],
    variants: [
      { id: "var-6a", name: "Size 9 / Silver", price: 28000, stock: 10 },
      { id: "var-6b", name: "Size 10 / Stealth Black", price: 29500, stock: 12 }
    ],
    reviews: []
  }
];
