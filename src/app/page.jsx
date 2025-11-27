"use client"; // MUST be at the top
import React, { useState, useEffect } from "react";

// Hero slider data
const slides = [
  {
    id: 1,
    title: "Welcome to Our Premium Service",
    subtitle: "Fast, reliable & professional solutions built for your success.",
    bg: "from-blue-500 to-purple-600",
  },
  {
    id: 2,
    title: "Design. Develop. Deploy.",
    subtitle: "Your ideas deserve a powerful online presence.",
    bg: "from-green-500 to-teal-600",
  },
  {
    id: 3,
    title: "Create Without Limits",
    subtitle: "Perfect tools for building stunning interfaces.",
    bg: "from-pink-500 to-red-500",
  },
];

// Features
const features = [
  { title: "Fast Delivery", img: "https://placehold.co/100x100?text=Delivery", desc: "Get your products delivered in record time with full tracking." },
  { title: "Secure System", img: "https://placehold.co/100x100?text=Security", desc: "State-of-the-art security measures to protect your data." },
  { title: "24/7 Support", img: "https://placehold.co/100x100?text=Support", desc: "Our support team is available around the clock to assist you." },
];

// Services
const services = [
  { title: "Web Design", img: "https://placehold.co/300x200?text=Web+Design", desc: "Creating stunning websites that engage and convert." },
  { title: "App Development", img: "https://placehold.co/300x200?text=App+Dev", desc: "Developing fast and scalable mobile applications." },
  { title: "Digital Marketing", img: "https://placehold.co/300x200?text=Marketing", desc: "Boost your brand visibility and growth online." },
  { title: "Consulting", img: "https://placehold.co/300x200?text=Consulting", desc: "Expert guidance for your business strategy." },
];

const testimonials = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "CEO, TechCorp",
    img: "https://i.pravatar.cc/150?img=44",
    text: "Amazing service! Super fast and professional. Delivered exactly what we needed for our business.",
  },
  {
    id: 2,
    name: "Michael Smith",
    role: "Founder, InnovateX",
    img: "https://i.pravatar.cc/150?img=32",
    text: "Highly professional and reliable. Their attention to detail was outstanding.",
  },
  {
    id: 3,
    name: "Sophia Lee",
    role: "Marketing Head, Brandify",
    img: "https://i.pravatar.cc/150?img=68",
    text: "Their solutions helped us scale quickly. Truly impressed with their expertise.",
  },
  {
    id: 4,
    name: "David Brown",
    role: "Product Manager, NextGen",
    img: "https://i.pravatar.cc/150?img=45",
    text: "Excellent communication and flawless execution. Highly recommend!",
  },
  {
    id: 5,
    name: "Emma Wilson",
    role: "CTO, SoftSolutions",
    img: "https://i.pravatar.cc/150?img=52",
    text: "Professional team with impressive skills. Made our project seamless.",
  },
  {
    id: 6,
    name: "James Anderson",
    role: "CEO, WebWorks",
    img: "https://i.pravatar.cc/150?img=31",
    text: "Reliable and efficient service. Will work with them again for sure.",
  },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>

      {/* HERO SLIDER */}
      <section className="relative min-h-[80vh] flex items-center justify-center text-center px-6 text-white overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out ${
              idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className={`w-full h-full absolute -z-10 bg-gradient-to-r ${slide.bg}`}></div>
            <div className="max-w-3xl px-4">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
              <p className="text-lg md:text-xl mb-6 opacity-90">{slide.subtitle}</p>
              <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-md hover:bg-gray-200 transition">
                Get Started
              </button>
            </div>
          </div>
        ))}
        <div className="absolute bottom-6 flex gap-3 justify-center w-full z-20">
          {slides.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                current === idx ? "bg-white" : "bg-white/50"
              }`}
            ></div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-8 bg-gray-50 rounded-2xl hover:shadow-xl transition flex flex-col items-center">
                <img src={f.img} alt={f.title} className="w-20 h-20 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-600 text-center">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Services</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex flex-col">
                <img src={s.img} alt={s.title} className="rounded-xl w-full mb-4 object-cover" />
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6">
        <div className="max-w-5xl mx-auto text-center opacity-0 animate-fadein scale-90">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Boost Your Business Today</h2>
          <p className="mb-6 opacity-90">Trusted by 500+ clients across the world.</p>
          <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-md hover:bg-gray-200 transition">
            Contact Us
          </button>
        </div>
        <style>{`
          @keyframes fadein {
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fadein {
            animation: fadein 1s forwards;
          }
        `}</style>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative py-20 bg-gray-100 overflow-hidden">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Clients Say</h2>
        <div className="overflow-hidden">
          <div className="flex gap-6 animate-marquee whitespace-nowrap">
            {testimonials.map((t) => (
              <div key={t.id} className="min-w-[280px] bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex flex-col items-center text-center">
                <img src={t.img} alt={t.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-blue-500" />
                <h4 className="font-semibold text-lg">{t.name}</h4>
                <p className="text-sm text-gray-500 mb-2">{t.role}</p>
                <p className="text-gray-700 text-sm">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .animate-marquee {
            display: inline-flex;
            animation: marquee 20s linear infinite;
          }
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>
    </div>
  );
}
