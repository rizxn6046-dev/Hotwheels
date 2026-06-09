export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "originals" | "premium" | "track-sets" | "limited";
  description: string;
  features: string[];
  images: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewCount: number;
  stock: number;
  badge?: "best-seller" | "new" | "limited" | "sold-out";
  isLimited: boolean;
  relatedIds: string[];
}

export const products: Product[] = [
  {
    id: "velo-001",
    name: "Twin Mill™ Midnight Chrome",
    price: 89.99,
    originalPrice: 119.99,
    category: "premium",
    description:
      "The iconic Twin Mill reimagined in stunning midnight chrome. Hand-finished die-cast metal body with real rubber tires and precision rolling chassis.",
    features: [
      "Die-cast metal body",
      "Real rubber tires",
      "Chrome-finished engine",
      "Collector display case included",
      "Certificate of authenticity",
    ],
    images: ["/products/twin-mill-1.jpg"],
    colors: [
      { name: "Midnight Chrome", hex: "#2a2a3e" },
      { name: "Inferno Red", hex: "#cc0000" },
      { name: "Electric Blue", hex: "#0055ff" },
      { name: "Phantom Black", hex: "#111111" },
    ],
    rating: 4.9,
    reviewCount: 342,
    stock: 15,
    badge: "best-seller",
    isLimited: false,
    relatedIds: ["velo-002", "velo-003"],
  },
  {
    id: "velo-002",
    name: "Bone Shaker™ Gold Edition",
    price: 149.99,
    category: "limited",
    description:
      "Limited to just 500 pieces worldwide. 24K gold-plated accents with hand-painted skull detail. The ultimate collector's piece.",
    features: [
      "24K gold-plated accents",
      "Hand-painted details",
      "Numbered edition (500 pcs)",
      "Premium wooden display box",
      "Artist signature included",
    ],
    images: ["/products/bone-shaker-1.jpg"],
    colors: [
      { name: "Gold Rush", hex: "#ffd700" },
      { name: "Bone White", hex: "#f5f0e0" },
    ],
    rating: 5.0,
    reviewCount: 89,
    stock: 7,
    badge: "limited",
    isLimited: true,
    relatedIds: ["velo-001", "velo-005"],
  },
  {
    id: "velo-003",
    name: "Deora II™ Surf Edition",
    price: 64.99,
    category: "originals",
    description:
      "The legendary Deora II in a stunning surf-inspired colorway. Features opening tailgate and removable surfboards.",
    features: [
      "Opening tailgate",
      "Removable surfboards",
      "Die-cast metal body",
      "Custom painted flames",
      "Collector card included",
    ],
    images: ["/products/deora-1.jpg"],
    colors: [
      { name: "Ocean Teal", hex: "#00bcd4" },
      { name: "Sunset Orange", hex: "#ff6600" },
      { name: "Wave Purple", hex: "#9c27b0" },
    ],
    rating: 4.7,
    reviewCount: 218,
    stock: 32,
    badge: "new",
    isLimited: false,
    relatedIds: ["velo-004", "velo-006"],
  },
  {
    id: "velo-004",
    name: "Custom '67 Camaro™",
    price: 79.99,
    category: "premium",
    description:
      "A perfectly scaled replica of the 1967 Camaro SS with period-correct details and spectraflame paint finish.",
    features: [
      "Spectraflame paint",
      "Opening hood",
      "Detailed engine bay",
      "Redline wheels",
      "Display stand included",
    ],
    images: ["/products/camaro-1.jpg"],
    colors: [
      { name: "Spectraflame Green", hex: "#00cc44" },
      { name: "Spectraflame Red", hex: "#dd0000" },
      { name: "Spectraflame Blue", hex: "#0044dd" },
    ],
    rating: 4.8,
    reviewCount: 456,
    stock: 24,
    badge: "best-seller",
    isLimited: false,
    relatedIds: ["velo-001", "velo-007"],
  },
  {
    id: "velo-005",
    name: "Rodger Dodger™ Neon Nights",
    price: 54.99,
    category: "originals",
    description:
      "The classic Rodger Dodger with a modern neon twist. Glow-in-the-dark details and UV-reactive paint.",
    features: [
      "UV-reactive paint",
      "Glow-in-the-dark details",
      "Metal body",
      "Custom wheels",
      "Blacklight display stand",
    ],
    images: ["/products/rodger-1.jpg"],
    colors: [
      { name: "Neon Green", hex: "#39ff14" },
      { name: "Neon Pink", hex: "#ff1493" },
      { name: "Neon Yellow", hex: "#ffff00" },
    ],
    rating: 4.6,
    reviewCount: 167,
    stock: 45,
    isLimited: false,
    relatedIds: ["velo-003", "velo-006"],
  },
  {
    id: "velo-006",
    name: "RLC Exclusive Datsun 510",
    price: 199.99,
    category: "limited",
    description:
      "Red Line Club exclusive. Spectraflame olive with detailed interior, real riders, and metal base. Extremely limited.",
    features: [
      "Real Riders wheels",
      "Spectraflame olive paint",
      "Detailed interior",
      "Metal base",
      "RLC membership card",
    ],
    images: ["/products/datsun-1.jpg"],
    colors: [{ name: "Spectraflame Olive", hex: "#6b7c3f" }],
    rating: 5.0,
    reviewCount: 52,
    stock: 3,
    badge: "limited",
    isLimited: true,
    relatedIds: ["velo-002", "velo-008"],
  },
  {
    id: "velo-007",
    name: "Super Treasure Hunt '55 Gasser",
    price: 299.99,
    category: "limited",
    description:
      "The holy grail of Hot Wheels collecting. Factory-sealed Super Treasure Hunt with TH logo and spectraflame paint.",
    features: [
      "Factory sealed",
      "TH logo stampings",
      "Spectraflame paint",
      "Real Riders wheels",
      "Acrylic protection case",
    ],
    images: ["/products/gasser-1.jpg"],
    colors: [{ name: "Spectraflame Gold", hex: "#c8a951" }],
    rating: 5.0,
    reviewCount: 28,
    stock: 2,
    badge: "limited",
    isLimited: true,
    relatedIds: ["velo-002", "velo-006"],
  },
  {
    id: "velo-008",
    name: "Track Builder Mega Loop Set",
    price: 129.99,
    originalPrice: 159.99,
    category: "track-sets",
    description:
      "The ultimate track experience with dual loops, launcher, and 15ft of track. Compatible with all Hot Wheels cars.",
    features: [
      "Dual loop design",
      "Motorized launcher",
      "15ft of track included",
      "4 Hot Wheels cars included",
      "Expandable design",
    ],
    images: ["/products/track-1.jpg"],
    colors: [{ name: "Track Orange", hex: "#ff6600" }],
    rating: 4.5,
    reviewCount: 312,
    stock: 50,
    badge: "best-seller",
    isLimited: false,
    relatedIds: ["velo-009", "velo-010"],
  },
  {
    id: "velo-009",
    name: "Criss Cross Crash™ Set",
    price: 89.99,
    category: "track-sets",
    description:
      "Four intersecting crash zones for maximum mayhem. Features motorized boosters and crash sound effects.",
    features: [
      "4 crash zones",
      "Motorized boosters",
      "Sound effects",
      "2 cars included",
      "LED crash indicators",
    ],
    images: ["/products/criss-cross-1.jpg"],
    colors: [{ name: "Crash Orange", hex: "#ff4400" }],
    rating: 4.4,
    reviewCount: 245,
    stock: 38,
    isLimited: false,
    relatedIds: ["velo-008", "velo-010"],
  },
  {
    id: "velo-010",
    name: "Shark Attack™ Track Set",
    price: 74.99,
    category: "track-sets",
    description:
      "Race through the jaws of a mechanical shark! Color-changing car included that reacts to warm water.",
    features: [
      "Mechanical shark jaw",
      "Color-changing car",
      "Water reservoir",
      "Launcher included",
      "6ft of track",
    ],
    images: ["/products/shark-1.jpg"],
    colors: [{ name: "Shark Blue", hex: "#0066cc" }],
    rating: 4.6,
    reviewCount: 189,
    stock: 29,
    badge: "new",
    isLimited: false,
    relatedIds: ["velo-008", "velo-009"],
  },
  {
    id: "velo-011",
    name: "Custom Volkswagen T1 Panel Bus",
    price: 69.99,
    category: "originals",
    description:
      "A faithfully recreated VW T1 Panel Bus with opening side door and period-correct flower power graphics.",
    features: [
      "Opening side door",
      "Vintage graphics",
      "Die-cast body",
      "Rolling wheels",
      "Collector card",
    ],
    images: ["/products/vw-1.jpg"],
    colors: [
      { name: "Hippie Blue", hex: "#4488cc" },
      { name: "Sunflower Yellow", hex: "#ffcc00" },
      { name: "Peace Green", hex: "#44aa44" },
    ],
    rating: 4.7,
    reviewCount: 203,
    stock: 41,
    isLimited: false,
    relatedIds: ["velo-003", "velo-005"],
  },
  {
    id: "velo-012",
    name: "Porsche 911 GT3 RS",
    price: 109.99,
    category: "premium",
    description:
      "Precision-engineered 1:64 scale Porsche 911 GT3 RS with functional rear wing and carbon fiber details.",
    features: [
      "Functional rear wing",
      "Carbon fiber details",
      "Premium packaging",
      "Photo-etch parts",
      "Display base",
    ],
    images: ["/products/porsche-1.jpg"],
    colors: [
      { name: "GT Silver", hex: "#c0c0c8" },
      { name: "Racing Yellow", hex: "#ffcc00" },
      { name: "Miami Blue", hex: "#00ccee" },
    ],
    rating: 4.9,
    reviewCount: 178,
    stock: 19,
    badge: "new",
    isLimited: false,
    relatedIds: ["velo-004", "velo-001"],
  },
];

export const categories = [
  {
    id: "originals",
    name: "Originals",
    description: "Classic designs that started it all",
    count: products.filter((p) => p.category === "originals").length,
  },
  {
    id: "premium",
    name: "Premium Collector",
    description: "Museum-quality craftsmanship",
    count: products.filter((p) => p.category === "premium").length,
  },
  {
    id: "track-sets",
    name: "Track Sets",
    description: "Build your racing empire",
    count: products.filter((p) => p.category === "track-sets").length,
  },
  {
    id: "limited",
    name: "Limited Drops",
    description: "Extremely rare, never restocked",
    count: products.filter((p) => p.category === "limited").length,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(
  category: Product["category"]
): Product[] {
  return products.filter((p) => p.category === category);
}

export function getRelatedProducts(productId: string): Product[] {
  const product = getProductById(productId);
  if (!product) return [];
  return product.relatedIds
    .map((id) => getProductById(id))
    .filter(Boolean) as Product[];
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.badge === "best-seller" || p.badge === "new").slice(0, 6);
}

export function getLimitedProducts(): Product[] {
  return products.filter((p) => p.isLimited);
}
