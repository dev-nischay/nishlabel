export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  gallery: string[];
  description: string;
  colors: string[];
  sizes: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "nish-heavy-01",
    name: "01 Heavyweight Box Tee",
    price: 48.00,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Crafted from ultra-dense 300GSM organic cotton. Features a relaxed drop-shoulder structure, dry hand-feel, and a thick ribbed collar that won't lose shape. Built to last a lifetime.",
    colors: ["black", "charcoal", "white"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "nish-studio-02",
    name: "02 Studio Knit tee",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A softer, premium combed cotton tee designed for daily studio wear. Interlock knit structure offers natural mechanical stretch, a smooth satin-like finish, and a drape that fits perfectly.",
    colors: ["white", "black"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "nish-oversized-03",
    name: "03 Oversized Utility Tee",
    price: 52.00,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Earth-toned collection piece. Features a wide, slightly cropped silhouette, double-needle stitched seams, and a subtle raw hem detail. Made from low-impact reactive-dyed yarn.",
    colors: ["olive", "charcoal"],
    sizes: ["M", "L", "XL"]
  },
  {
    id: "nish-vintage-04",
    name: "04 Mineral Wash Tee",
    price: 55.00,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Each piece is individually treated with a hand-applied mineral wash, creating a unique faded, vintage look. Pre-shrunk with a cracked screenprint texture that will age gracefully over time.",
    colors: ["charcoal", "olive"],
    sizes: ["S", "M", "L"]
  }
];
