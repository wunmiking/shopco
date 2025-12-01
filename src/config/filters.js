// src/config/filters.js

export const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];

export const shoeSizes = [
  "38", "39", "40", "41", "42", "43", "44", "45"
];

export const colorOptions = [
  { name: "Black", hex: "#000000" },
  { name: "White", hex: "#ffffff" },
  { name: "Gray", hex: "#6b7280" },
  { name: "Beige", hex: "#f5f5dc" },
  { name: "Brown", hex: "#654321" },
  { name: "Navy Blue", hex: "#000080" },
  { name: "Red", hex: "#ff0000" },
  { name: "Green", hex: "#008000" },
  { name: "Yellow", hex: "#ffd700" },
  { name: "Pink", hex: "#ffc0cb" },
];

export const priceRanges = [
  { label: "Under ₦10,000", min: 0, max: 10000 },
  { label: "₦10,000 – ₦25,000", min: 10000, max: 25000 },
  { label: "₦25,000 – ₦50,000", min: 25000, max: 50000 },
  { label: "₦50,000 – ₦100,000", min: 50000, max: 100000 },
  { label: "Above ₦100,000", min: 100000, max: 10000000 },
];

export const brands = [
  "Nike",
  "Adidas",
  "Zara",
  "H&M",
  "Pull&Bear",
  "Boohoo",
  "Urban Classics",
  "New Balance",
  "Louis Vuitton",
  "Gucci",
  "Prada",
];

export const clothingCategories = [
  "T-Shirts",
  "Polos",
  "Shirts",
  "Jeans",
  "Trousers",
  "Shorts",
  "Sneakers",
  "Jackets",
  "Hoodies",
  "Caps",
  "Watches",
];

export const sortingOptions = [
  { label: "Relevance", value: "relevance" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "low-to-high" },
  { label: "Price: High to Low", value: "high-to-low" },
  { label: "Top Rated", value: "rating" }
];
