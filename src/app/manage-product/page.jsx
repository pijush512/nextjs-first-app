"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function ManageProductsPage() {
  const router = useRouter();

  // Mock 20 products with real-like names and images
  const [products, setProducts] = useState([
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
  ]);

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleView = (id) => {
    router.push(`/items/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-2 text-center">Manage Products</h1>
      <p className="text-gray-600 text-center mb-12">
        View, edit, or delete products from your inventory.
      </p>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex flex-col justify-between"
          >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
            <p className="text-gray-600 text-sm mb-2 line-clamp-2">{p.desc}</p>
            <p className="font-bold mb-4">$ {p.price}</p>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-auto">
              <button
                onClick={() => handleView(p.id)}
                className="flex-1 px-3 py-2 bg-primary text-white rounded-lg hover:bg-info transition"
              >
                View
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="flex-1 px-3 py-2 bg-secondary text-white rounded-lg hover:bg-accent transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <p className="col-span-full text-center text-gray-500 py-20">
            No products available
          </p>
        )}
      </div>
    </div>
  );
}
