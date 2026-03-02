const products = [
  {
    id: 1,
    category: "Smartphone",
    name: "Galaxy S25 Ultra",
    brand: "Samsung",
    price: 1299.00,
    currency: "USD",
    stock: 42,
    rating: 4.7,
    discount: 0,
    tags: ["5g", "amoled", "200mp-camera", "s-pen", "flagship"],
    available: true,
    createdAt: "2025-11-10",
    images: ["https://example.com/images/s25-ultra-1.jpg", "https://example.com/images/s25-ultra-2.jpg"]
  },
  {
    id: 2,
    category: "Laptop",
    name: "MacBook Air M4 15\"",
    brand: "Apple",
    price: 1499.00,
    currency: "USD",
    stock: 18,
    rating: 4.8,
    discount: 5,           // percent
    tags: ["m4", "retina", "lightweight", "18h-battery", "apple-silicon"],
    available: true,
    createdAt: "2025-12-05"
  },
  {
    id: 3,
    category: "Clothing",
    name: "Organic Cotton Basic Tee",
    brand: "Uniqlo",
    price: 19.90,
    currency: "USD",
    stock: 320,
    rating: 4.5,
    discount: 15,
    tags: ["cotton", "casual", "sustainable", "unisex", "basic"],
    available: true,
    createdAt: "2024-08-20"
  },
  {
    id: 4,
    category: "Footwear",
    name: "Air Zoom Pegasus 41",
    brand: "Nike",
    price: 139.99,
    currency: "USD",
    stock: 87,
    rating: 4.6,
    discount: 10,
    tags: ["running", "zoom-cushion", "breathable", "road-running"],
    available: true
  },
  {
    id: 5,
    category: "Coffee Machines",
    name: "Barista Touch Impress",
    brand: "Sage",
    price: 849.00,
    currency: "USD",
    stock: 9,
    rating: 4.4,
    discount: 0,
    tags: ["espresso", "automatic", "milk-frother", "touchscreen"],
    available: true
  },
  {
    id: 6,
    category: "Audio",
    name: "WF-1000XM5",
    brand: "Sony",
    price: 299.00,
    currency: "USD",
    stock: 64,
    rating: 4.8,
    discount: 12,
    tags: ["anc", "wireless", "hi-res-audio", "8h-battery"]
  },
  {
    id: 7,
    category: "Supplements",
    name: "Whey Isolate – Chocolate",
    brand: "MyProtein",
    price: 34.90,
    currency: "USD",
    stock: 155,
    rating: 4.6,
    tags: ["protein", "low-carb", "25g-protein", "bcaa"]
  },
  {
    id: 8,
    category: "Fitness",
    name: "Eco Cork Yoga Mat 6mm",
    brand: "Manduka",
    price: 89.00,
    currency: "USD",
    stock: 41,
    rating: 4.7,
    tags: ["yoga", "cork", "eco-friendly", "non-slip"]
  }
];
 
export default function handler(req, res) {

  if (req.method === "GET") res.status(200).json(products);
  return res.status(404).json({message:"This is not the right method"})
  
}
