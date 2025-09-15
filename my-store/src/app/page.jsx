"use client";
import Image from "next/image";

const featured = {
  title: "iPhone 17 Pro Max",
  tagline: "The Future of Smartphones",
  desc: "A19 Pro chip. Periscope telephoto. 2TB storage. Experience the next era of performance.",
  img: "/images/iphone-17-pro-max.webp",
};

const newArrivals = [
  {
    name: "iPad Pro 13” (M4)",
    price: "From $1,299",
    desc: "Ultra Retina XDR. Power of M4. Redefining what an iPad can be.",
    img: "/images/apple-ipad-four.jpg",
  },
  {
    name: "Apple Watch Ultra 2",
    price: "$799",
    desc: "Adventure awaits with brighter display and longer battery life.",
    img: "/images/apple-watch-ultra.jpg",
  },
  {
    name: "MacBook Air (M3)",
    price: "From $1,099",
    desc: "Thin. Light. Powerful. Your perfect everyday laptop.",
    img: "/images/mac1.jpg",
  },
];

const comparisons = [
  {
    old: "iPhone 12",
    oldInfo: "First 5G, flat-edge design.",
    newer: "iPhone 17 Pro Max",
    newInfo: "A19 Pro, Periscope lens, 2TB.",
    imgOld: "/images/iphone-12.jpeg",
    imgNew: "/images/iphone-17-pro-max.webp",
  },
];

const accessories = [
  { name: "AirPods Pro (2nd Gen)", price: "$249", img: "/images/airpods-pro.jpg" },
  { name: "MagSafe Charger", price: "$39", img: "/images/magsafe.jpg" },
  { name: "Apple Pencil (USB-C)", price: "$79", img: "/images/apple-pencil.jpg" },
];

const blog = {
  title: "How Apple’s Innovation Shapes the Future",
  date: "Sep 2025",
  content:
    "From the original iPhone to today’s cutting-edge devices, Apple’s relentless focus on design, performance, and ecosystem integration has transformed technology. The iPhone 17 Pro Max introduces features once thought impossible—like the A19 Pro chip and periscope telephoto lens—setting a new bar for mobile photography and processing power. iPad Pro’s OLED Ultra Retina displays bring studio-grade visuals, while the Apple Watch Ultra 2 redefines what wearables can achieve. Even accessories like AirPods Pro and MagSafe chargers enhance the seamless experience.\n\nFor shoppers comparing models, the jump from older phones like the iPhone 12 to the 17 Pro Max is dramatic: better cameras, superior battery life, faster chips, and richer displays. Pair these with Apple’s growing accessory line for a full ecosystem experience. Stay updated on our blog for deep dives, tips, and buying guides to make the most of your Apple products.",
  img: "/images/iphone-blog-1.jpg",
};

export default function HomePage() {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* HERO */}
      <section className="relative bg-gradient-to-r from-gray-800 to-gray-900 text-white text-center py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-extrabold mb-4">{featured.title}</h1>
          <p className="text-xl mb-6">{featured.tagline}</p>
          <p className="text-gray-300 mb-8">{featured.desc}</p>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg transition">
            Shop Now →
          </button>
        </div>
        <div className="mt-10 flex justify-center">
          <Image
            src={featured.img}
            alt={featured.title}
            width={400}
            height={400}
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform"
          />
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">New Arrivals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newArrivals.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow hover:shadow-xl overflow-hidden transition transform hover:-translate-y-2"
            >
              <Image src={item.img} alt={item.name} width={400} height={300} className="object-cover w-full" />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="text-gray-500">{item.price}</p>
                <p className="mt-3 text-gray-700">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Compare Old vs New</h2>
        {comparisons.map((comp, idx) => (
          <div
            key={idx}
            className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-2xl shadow p-6"
          >
            <div className="text-center">
              <Image src={comp.imgOld} alt={comp.old} width={250} height={250} className="mx-auto" />
              <h4 className="text-lg font-semibold mt-3">{comp.old}</h4>
              <p className="text-gray-500">{comp.oldInfo}</p>
            </div>
            <div className="text-center">
              <Image src={comp.imgNew} alt={comp.newer} width={250} height={250} className="mx-auto" />
              <h4 className="text-lg font-semibold mt-3">{comp.newer}</h4>
              <p className="text-gray-500">{comp.newInfo}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ACCESSORIES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Must-Have Accessories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {accessories.map((acc, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-2"
            >
              <Image src={acc.img} alt={acc.name} width={300} height={250} className="mx-auto p-4" />
              <div className="text-center pb-6">
                <h4 className="text-lg font-semibold">{acc.name}</h4>
                <p className="text-gray-600">{acc.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-5xl mx-auto px-6 bg-white rounded-2xl shadow hover:shadow-xl transition p-8">
          <Image
            src={blog.img}
            alt={blog.title}
            width={800}
            height={400}
            className="rounded-xl mb-6 object-cover w-full"
          />
          <p className="text-sm text-gray-500">{blog.date}</p>
          <h3 className="text-3xl font-bold mt-2">{blog.title}</h3>
          <p className="mt-4 text-gray-700 whitespace-pre-line">{blog.content}</p>
          <div className="mt-6 text-center">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-500 transition">
              Read More Articles →
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-10">
        © 2025 Apple Store Clone. Built for demo purposes.
      </footer>
    </div>
  );
}
