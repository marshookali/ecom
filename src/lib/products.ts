export interface Product {
  id: string;
  name: string;
  slug: string;
  price: string;
  volume: string;
  image: string;
  badge?: string;
  bgColor: string;
  category: string;
  numericPrice: number;
}

export const ALL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Organic kelp anti-ageing serum",
    slug: "organic-kelp-anti-ageing-serum",
    price: "$1,000 USD",
    volume: "130 ml",
    image: "/images/product_1.png",
    badge: "Bestseller",
    bgColor: "#D4B896",
    category: "Face",
    numericPrice: 1000
  },
  {
    id: "p2",
    name: "Organic argan hair oil",
    slug: "organic-argan-hair-oil",
    price: "$1,000 USD",
    volume: "130 ml",
    image: "/images/product_2.png",
    bgColor: "#C9A97A",
    category: "Hair",
    numericPrice: 1000
  },
  {
    id: "p3",
    name: "Mandarin and coriander hand soap",
    slug: "mandarin-and-coriander-hand-soap",
    price: "$500 USD",
    volume: "150 ml",
    image: "/images/product_3.png",
    bgColor: "#D9BE9F",
    category: "Body",
    numericPrice: 500
  },
  {
    id: "p4",
    name: "Sea kelp overnight mask",
    slug: "sea-kelp-overnight-mask",
    price: "$500 USD",
    volume: "150 ml",
    image: "/images/product_4.png",
    bgColor: "#C5A06E",
    category: "Face",
    numericPrice: 500
  },
  {
    id: "p5",
    name: "Vitamin E nourishing face cream",
    slug: "vitamin-e-nourishing-face-cream",
    price: "$850 USD",
    volume: "50 ml",
    image: "/images/product_5.png",
    badge: "New",
    bgColor: "#D4B896",
    category: "Face",
    numericPrice: 850
  },
  {
    id: "p6",
    name: "Rosehip hydrating facial mist",
    slug: "rosehip-hydrating-facial-mist",
    price: "$450 USD",
    volume: "100 ml",
    image: "/images/product_6.png",
    bgColor: "#C9A97A",
    category: "Face",
    numericPrice: 450
  },
  {
    id: "p7",
    name: "Jojoba and chamomile body oil",
    slug: "jojoba-and-chamomile-body-oil",
    price: "$680 USD",
    volume: "200 ml",
    image: "/images/product_7.png",
    bgColor: "#D9BE9F",
    category: "Body",
    numericPrice: 680
  },
  {
    id: "p8",
    name: "Essential morning ritual set",
    slug: "essential-morning-ritual-set",
    price: "$1,200 USD",
    volume: "2 × 100 ml",
    image: "/images/product_8.png",
    badge: "Limited",
    bgColor: "#C5A06E",
    category: "Sets",
    numericPrice: 1200
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find(p => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit: number = 3): Product[] {
  // Try to find products in the same category first
  let related = ALL_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
  
  // If not enough, pad with other products
  if (related.length < limit) {
    const others = ALL_PRODUCTS.filter(p => p.category !== product.category && p.id !== product.id);
    related = [...related, ...others].slice(0, limit);
  }
  
  return related.slice(0, limit);
}
