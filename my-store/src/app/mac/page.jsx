"use client";
import Image from "next/image";

const macs = [
  {
    name: "MacBook Air 13” (M2)",
    price: "$1,099",
    colors: ["Midnight", "Starlight", "Silver", "Space Gray"],
    img: "/images/macbook-air-first.png",
    details: "Super-light and portable with the powerful M2 chip, 18 hours of battery life, and a 13.6” Liquid Retina display.",
  },
  {
    name: "MacBook Air 15” (M2)",
    price: "$1,299",
    colors: ["Midnight", "Starlight", "Silver", "Space Gray"],
    img: "/images/macbook-air-sec.jpg",
    details: "Larger 15.3” Liquid Retina display, all-day battery, and blazing-fast M2 performance in a super-slim design.",
  },
  {
    name: "MacBook Pro 14” (M3 Pro)",
    price: "$1,999",
    colors: ["Space Black", "Silver"],
    img: "/images/macbook-third.jpg",
    details: "Pro-level performance with the M3 Pro chip, 120Hz Liquid Retina XDR display, and advanced thermal design.",
  },
  {
    name: "MacBook Pro 16” (M3 Max)",
    price: "$2,499",
    colors: ["Space Black", "Silver"],
    img: "/images/macbook-four.jpeg",
    details: "The ultimate pro notebook: M3 Max power, 16” XDR display, and up to 22 hours of battery life.",
  },
  {
    name: "iMac 24” (M3)",
    price: "$1,299",
    colors: ["Blue", "Green", "Pink", "Yellow", "Silver", "Orange", "Purple"],
    img: "/images/imac-five.jpeg",
    details: "Stunning all-in-one with a 4.5K Retina display, M3 performance, and a rainbow of colors to match your style.",
  },
  {
    name: "Mac Studio (M2 Ultra)",
    price: "$1,999",
    colors: ["Silver"],
    img: "/images/m4-ultra-mac-six.jpeg",
    details: "Compact powerhouse with incredible connectivity and extreme performance for creative professionals.",
  },
  {
    name: "Mac Pro (M2 Ultra)",
    price: "$6,999",
    colors: ["Silver"],
    img: "/images/apple-mac-pro-seven.jpeg",
    details: "The most powerful Mac ever, designed for extreme workflows. Modular design, PCIe expansion, and M2 Ultra chip.",
  },
];

export default function Mac() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full">
        <Image
          src="/images/apple-macbook-hero.webp"
          alt="Mac Hero"
          fill
          className="object-cover"
          priority
        />
      </section>

      {/* Mac Lineup */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Explore the Mac Lineup</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {macs.map((mac) => (
            <div
              key={mac.name}
              className="bg-white rounded-2xl shadow hover:shadow-xl transform hover:scale-105 transition-all duration-300 p-6 text-center"
            >
              <Image
                src={mac.img}
                alt={mac.name}
                width={400}
                height={300}
                className="mx-auto rounded-lg"
              />
              <h3 className="text-xl font-semibold mt-4">{mac.name}</h3>
              <p className="text-gray-500">{mac.price}</p>
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {mac.colors.map((color) => (
                  <span
                    key={color}
                    className="px-2 py-1 text-xs rounded-full bg-gray-200"
                  >
                    {color}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">{mac.details}</p>
              <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">Why Mac is Different</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Mac computers are known for their sleek design, powerful performance, and seamless
            integration with the Apple ecosystem. Whether you’re a creative professional, a student,
            or someone who just loves great technology, there’s a Mac for you. From the ultra-portable
            MacBook Air to the powerhouse Mac Studio, every Mac is built with attention to detail and
            cutting-edge engineering.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            With Apple silicon chips like the M2 and M3, Macs deliver incredible performance while
            remaining energy efficient. macOS offers a smooth, intuitive user experience with
            features like Universal Control, Continuity, and advanced privacy protections. And with
            a growing collection of powerful apps, you can do everything—from editing 8K video to
            developing apps and playing the latest games.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Choosing a Mac means investing in a computer that’s reliable, beautifully designed,
            and ready for the future. Whether you need a portable laptop for school, a high-performance
            desktop for design work, or a powerful workstation for professional production,
            there’s a Mac that fits your needs perfectly.
          </p>
        </div>
      </section>
    </div>
  );
}
