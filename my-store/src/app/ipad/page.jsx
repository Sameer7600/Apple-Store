"use client";
import Image from "next/image";

const ipads = [
  {
    name: "iPad Pro 11” (M4)",
    price: "From $999",
    ram: "8GB (256GB–512GB), 16GB (1TB–2TB)",
    storage: ["256GB", "512GB", "1TB", "2TB"],
    colors: ["Silver", "Space Black"],
    display: "11-inch Ultra Retina XDR (OLED), 120Hz",
    chip: "Apple M4",
    img: "/images/apple-ipad-first.jpg",
  },
  {
    name: "iPad Pro 13” (M4)",
    price: "From $1,299",
    ram: "8GB (256GB–512GB), 16GB (1TB–2TB)",
    storage: ["256GB", "512GB", "1TB", "2TB"],
    colors: ["Silver", "Space Black"],
    display: "13-inch Ultra Retina XDR (OLED), 120Hz",
    chip: "Apple M4",
    img: "/images/apple-ipad-sec.jpg",
  },
  {
    name: "iPad Air 11” (M3)",
    price: "From $599",
    ram: "8GB",
    storage: ["128GB", "256GB", "512GB", "1TB"],
    colors: ["Blue", "Purple", "Starlight", "Space Gray"],
    display: "11-inch Liquid Retina",
    chip: "Apple M3",
    img: "/images/apple-ipad-third.png",
  },
  {
    name: "iPad Air 13” (M3)",
    price: "From $799",
    ram: "8GB",
    storage: ["128GB", "256GB", "512GB", "1TB"],
    colors: ["Blue", "Purple", "Starlight", "Space Gray"],
    display: "13-inch Liquid Retina",
    chip: "Apple M3",
    img: "/images/apple-ipad-four.jpg",
  },
  {
    name: "iPad (11th Gen)",
    price: "From $349",
    ram: "4GB",
    storage: ["64GB", "256GB"],
    colors: ["Blue", "Pink", "Yellow", "Silver"],
    display: "10.9-inch Liquid Retina",
    chip: "A16 Bionic",
    img: "/images/apple-ipad-five.webp",
  },
  {
    name: "iPad mini (7th Gen)",
    price: "From $499",
    ram: "4GB",
    storage: ["128GB", "256GB", "512GB"],
    colors: ["Starlight", "Space Gray", "Pink", "Purple"],
    display: "8.3-inch Liquid Retina",
    chip: "A17 Pro",
    img: "/images/apple-ipad-six.jpeg",
  },
];

const blogPosts = [
  {
    title: "Which iPad is Best for Students?",
    excerpt:
      "Explore which iPad suits your school or university needs—whether it’s the compact iPad mini or the powerful iPad Pro.",
    img: "/images/ipad-blog-first.jpg",
    date: "Sep 2025",
  },
  {
    title: "Top Accessories for Your iPad",
    excerpt:
      "Discover must-have accessories like Apple Pencil, Magic Keyboard, and more to maximize your iPad experience.",
    img: "/images/ipad-blog-sec.webp",
    date: "Sep 2025",
  },
  {
    title: "iPadOS Tips You Should Know",
    excerpt:
      "Boost your productivity with multitasking gestures, Stage Manager, and other hidden features in iPadOS.",
    img: "/images/ipad-blog-third.webp",
    date: "Sep 2025",
  },
];

export default function IPad() {
  return (
    <div className="min-h-screen px-6 py-12 bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">
        Apple iPad Lineup 2025
      </h1>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
        {ipads.map((ipad, idx) => (
          <div
            key={idx}
            className="rounded-2xl p-6 bg-white shadow-lg hover:shadow-2xl transition duration-300 group"
          >
            <div className="overflow-hidden rounded-xl">
              <Image
                src={ipad.img}
                alt={ipad.name}
                width={500}
                height={350}
                className="rounded-xl transform group-hover:scale-105 transition duration-300"
              />
            </div>
            <h2 className="text-2xl font-semibold mt-4">{ipad.name}</h2>
            <p className="text-lg text-gray-600">{ipad.price}</p>

            <ul className="mt-3 text-sm text-gray-700 space-y-1">
              <li>
                <strong>Chip:</strong> {ipad.chip}
              </li>
              <li>
                <strong>Display:</strong> {ipad.display}
              </li>
              <li>
                <strong>RAM:</strong> {ipad.ram}
              </li>
              <li>
                <strong>Storage:</strong> {ipad.storage.join(", ")}
              </li>
              <li>
                <strong>Colors:</strong> {ipad.colors.join(", ")}
              </li>
            </ul>

            <button className="mt-5 w-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-xl transition">
              Buy Now
            </button>
          </div>
        ))}
      </div>

      {/* Blog Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
          iPad Blog
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group"
            >
              <div className="overflow-hidden">
                <Image
                  src={post.img}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="transform group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-500">{post.date}</p>
                <h3 className="text-xl font-semibold mt-2">{post.title}</h3>
                <p className="text-gray-600 mt-2">{post.excerpt}</p>
                <button className="mt-4 text-blue-600 hover:underline">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
