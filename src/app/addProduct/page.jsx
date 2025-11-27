"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function ItemsPage() {
  const [search, setSearch] = useState("");

  // Mock products with real-like names and images
  const products = [
    { id: 1, title: "Alice's Notebook", price: 25, desc: "High-quality notebook for all purposes.", img: "https://i.pravatar.cc/400?img=1" },
    { id: 2, title: "Michael's Headphones", price: 45, desc: "Noise-cancelling headphones for music lovers.", img: "https://i.pravatar.cc/400?img=2" },
    { id: 3, title: "Sophia's Backpack", price: 35, desc: "Durable backpack perfect for work and travel.", img: "https://i.pravatar.cc/400?img=3" },
    { id: 4, title: "David's Watch", price: 60, desc: "Stylish watch with long-lasting battery.", img: "https://i.pravatar.cc/400?img=4" },
    { id: 5, title: "Emma's Sunglasses", price: 30, desc: "Trendy sunglasses to protect your eyes.", img: "https://i.pravatar.cc/400?img=5" },
    { id: 6, title: "James's Sneakers", price: 50, desc: "Comfortable sneakers for everyday wear.", img: "https://i.pravatar.cc/400?img=6" },
    { id: 7, title: "Olivia's Jacket", price: 70, desc: "Warm and stylish jacket for all seasons.", img: "https://i.pravatar.cc/400?img=7" },
    { id: 8, title: "William's Laptop Bag", price: 40, desc: "Protective bag for laptops and tablets.", img: "https://i.pravatar.cc/400?img=8" },
    { id: 9, title: "Ava's Water Bottle", price: 15, desc: "Reusable water bottle with leak-proof lid.", img: "https://i.pravatar.cc/400?img=9" },
    { id: 10, title: "Liam's Camera", price: 120, desc: "Compact camera for stunning photography.", img: "https://i.pravatar.cc/400?img=10" },
    { id: 11, title: "Mia's Planner", price: 20, desc: "Organize your tasks efficiently.", img: "https://i.pravatar.cc/400?img=11" },
    { id: 12, title: "Noah's Chair", price: 55, desc: "Ergonomic chair for home or office.", img: "https://i.pravatar.cc/400?img=12" },
    { id: 13, title: "Isabella's Lamp", price: 25, desc: "Stylish desk lamp with adjustable brightness.", img: "https://i.pravatar.cc/400?img=13" },
    { id: 14, title: "Lucas's Speaker", price: 35, desc: "Portable Bluetooth speaker with clear sound.", img: "https://i.pravatar.cc/400?img=14" },
    { id: 15, title: "Charlotte's Scarf", price: 18, desc: "Warm scarf made of premium material.", img: "https://i.pravatar.cc/400?img=15" },
    { id: 16, title: "Henry's Wallet", price: 22, desc: "Slim wallet to hold cards and cash securely.", img: "https://i.pravatar.cc/400?img=16" },
    { id: 17, title: "Amelia's Headband", price: 12, desc: "Comfortable and stylish headband.", img: "https://i.pravatar.cc/400?img=17" },
    { id: 18, title: "Ethan's Gloves", price: 15, desc: "Warm gloves for winter with touchscreen support.", img: "https://i.pravatar.cc/400?img=18" },
    { id: 19, title: "Harper's Notebook", price: 20, desc: "Compact notebook to jot down ideas anytime.", img: "https://i.pravatar.cc/400?img=19" },
    { id: 20, title: "Alexander's Mug", price: 10, desc: "Ceramic mug perfect for coffee or tea.", img: "https://i.pravatar.cc/400?img=20" },
  ];

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-2 text-center">All Products</h1>
      <p className="text-gray-600 text-center mb-10">
        Browse through our wide range of products. Click "Details" for more info.
      </p>

      {/* Search Bar */}
      <div className="flex justify-center mb-12">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
          >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-gray-600 text-sm mb-2 line-clamp-2">{p.desc}</p>
              <p className="font-bold mb-4">$ {p.price}</p>
              <Link
                href={`/items/${p.id}`}
                className="block text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
