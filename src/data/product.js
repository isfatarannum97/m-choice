export const products = [
  {
    id: 1,
    name: "Premium Leather Jacket",
    price: 299,
    originalPrice: 399,
    category: "men",
    images: ["/api/placeholder/500/600", "/api/placeholder/500/600", "/api/placeholder/500/600"],
    colors: ["black", "brown", "navy"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviews: 127,
    description: "Crafted from premium Italian leather with minimalist design and perfect fit.",
    isNew: true,
    isSale: true,
    discount: 25
  },
  {
    id: 2,
    name: "Silk Blend Blouse",
    price: 89,
    originalPrice: 129,
    category: "women",
    images: ["/api/placeholder/500/600", "/api/placeholder/500/600"],
    colors: ["white", "black", "ivory"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.6,
    reviews: 89,
    description: "Luxurious silk blend with elegant drape and sophisticated detailing.",
    isNew: true
  },
  // Add 20+ more products...
  {
    id: 3,
    name: "Classic White Sneakers",
    price: 159,
    category: "men",
    images: ["/api/placeholder/500/600"],
    colors: ["white", "black"],
    sizes: ["7", "8", "9", "10", "11"],
    rating: 4.9,
    reviews: 234,
    description: "Timeless design with premium leather and superior comfort."
  }
];

export const categories = ["all", "men", "women", "kids", "accessories"];
export const colors = ["black", "white", "blue", "red", "green"];
export const sizes = ["XS", "S", "M", "L", "XL"];