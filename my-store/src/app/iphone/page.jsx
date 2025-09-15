"use client";
import Image from "next/image";

const iphones = [
  {
    model: "iPhone 8 Plus",
    year: 2017,
    price: "From $699",
    ram: "3 GB",
    storage: ["64 GB", "128 GB", "256 GB"],
    color: "White",
    display: "5.5-inch Retina HD",
    chip: "A11 Bionic",
    camera: "12 MP dual",
    img: "/images/iphone-8-plus.png",
  },
  {
    model: "iPhone X",
    year: 2017,
    price: "From $999",
    ram: "3 GB",
    storage: ["64 GB", "256 GB"],
    color: "White",
    display: "5.8-inch Super Retina OLED",
    chip: "A11 Bionic",
    camera: "12 MP dual",
    img: "/images/iphone-x.jpg",
  },
  {
    model: "iPhone XR",
    year: 2018,
    price: "From $749",
    ram: "3 GB",
    storage: ["64 GB", "128 GB", "256 GB"],
    color: "White",
    display: "6.1-inch Liquid Retina",
    chip: "A12 Bionic",
    camera: "12 MP single",
    img: "/images/iphone-xr.jpeg",
  },
  {
    model: "iPhone XS Max",
    year: 2018,
    price: "From $1,099",
    ram: "4 GB",
    storage: ["64 GB", "256 GB", "512 GB"],
    color: "White",
    display: "6.5-inch Super Retina",
    chip: "A12 Bionic",
    camera: "12 MP dual",
    img: "/images/iphone-xs-max.jpg",
  },
  {
    model: "iPhone 11",
    year: 2019,
    price: "From $699",
    ram: "4 GB",
    storage: ["64 GB", "128 GB", "256 GB"],
    color: "White",
    display: "6.1-inch Liquid Retina",
    chip: "A13 Bionic",
    camera: "Dual 12 MP",
    img: "/images/iphone-11.jpg",
  },
  {
    model: "iPhone 11 Pro Max",
    year: 2019,
    price: "From $1,099",
    ram: "4 GB",
    storage: ["64 GB", "256 GB", "512 GB"],
    color: "White",
    display: "6.5-inch Super Retina XDR",
    chip: "A13 Bionic",
    camera: "Triple 12 MP",
    img: "/images/iphone-11-pro-max.jpg",
  },
  {
    model: "iPhone 12",
    year: 2020,
    price: "From $799",
    ram: "4 GB",
    storage: ["64 GB", "128 GB", "256 GB"],
    color: "White",
    display: "6.1-inch Super Retina XDR",
    chip: "A14 Bionic",
    camera: "Dual 12 MP",
    img: "/images/iphone-12.jpeg",
  },
  {
    model: "iPhone 12 Pro Max",
    year: 2020,
    price: "From $1,099",
    ram: "6 GB",
    storage: ["128 GB", "256 GB", "512 GB"],
    color: "White",
    display: "6.7-inch Super Retina XDR",
    chip: "A14 Bionic",
    camera: "Triple 12 MP + LiDAR",
    img: "/images/iphone-12-pro-max.png",
  },
  {
    model: "iPhone 13",
    year: 2021,
    price: "From $799",
    ram: "4 GB",
    storage: ["128 GB", "256 GB", "512 GB"],
    color: "White",
    display: "6.1-inch Super Retina XDR",
    chip: "A15 Bionic",
    camera: "Dual 12 MP",
    img: "/images/iphone-13.jpeg",
  },
  {
    model: "iPhone 13 Pro Max",
    year: 2021,
    price: "From $1,099",
    ram: "6 GB",
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    color: "White",
    display: "6.7-inch Super Retina XDR (120Hz)",
    chip: "A15 Bionic",
    camera: "Triple 12 MP",
    img: "/images/iphone-13-pro-max.jpg",
  },
  {
    model: "iPhone 14",
    year: 2022,
    price: "From $799",
    ram: "6 GB",
    storage: ["128 GB", "256 GB", "512 GB"],
    color: "White",
    display: "6.1-inch Super Retina XDR",
    chip: "A15 Bionic (5-core GPU)",
    camera: "Dual 12 MP",
    img: "/images/iphone-14.jpeg",
  },
  {
    model: "iPhone 14 Pro Max",
    year: 2022,
    price: "From $1,099",
    ram: "6 GB",
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    color: "White",
    display: "6.7-inch Super Retina XDR with Dynamic Island",
    chip: "A16 Bionic",
    camera: "48 MP main + 12 MP ultra",
    img: "/images/ipone-14-pro-max.webp",
  },
  {
    model: "iPhone 15",
    year: 2023,
    price: "From $799",
    ram: "6 GB",
    storage: ["128 GB", "256 GB", "512 GB"],
    color: "White",
    display: "6.1-inch Super Retina XDR",
    chip: "A16 Bionic",
    camera: "48 MP main",
    img: "/images/iphone-15.jpeg",
  },
  {
    model: "iPhone 15 Pro Max",
    year: 2023,
    price: "From $1,199",
    ram: "8 GB",
    storage: ["256 GB", "512 GB", "1 TB"],
    color: "White",
    display: "6.7-inch ProMotion",
    chip: "A17 Pro",
    camera: "48 MP main + telephoto",
    img: "/images/iphone-15-pro-max.avif",
  },
  {
    model: "iPhone 16 Pro Max",
    year: 2024,
    price: "From $1,299",
    ram: "8 GB",
    storage: ["256 GB", "512 GB", "1 TB"],
    color: "White",
    display: "6.7-inch ProMotion XDR",
    chip: "A18 Pro",
    camera: "48 MP main + improved tele",
    img: "/images/iphone-16-pro-max.jpg",
  },
  {
    model: "iPhone 17 Pro Max",
    year: 2025,
    price: "From $1,399",
    ram: "8 GB",
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    color: "White",
    display: "6.9-inch ProMotion XDR OLED",
    chip: "A19 Pro",
    camera: "48 MP + periscope tele + LiDAR v2",
    img: "/images/iphone-17-pro-max.webp",
  },
];

const blog = [
  {
    title: "Choosing the Right iPhone: A Quick Guide",
    excerpt:
      "Compare features like camera, battery, and storage so you can pick the best iPhone for your needs.",
    img: "/images/iphone-blog.webp",
    date: "Sep 2025",
  },
];

export default function Iphone() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-10">
        iPhone Collection (8 Plus → 17 Pro Max)
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {iphones.map((phone, i) => (
          <article
            key={i}
            className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative w-full h-64 flex items-center justify-center bg-gray-100 overflow-hidden">
              <Image
                src={phone.img}
                alt={phone.model}
                width={300}
                height={300}
                className="object-contain transform group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-5">
              <h2 className="text-xl font-semibold">{phone.model}</h2>
              <p className="text-sm text-gray-500">
                {phone.year} • {phone.color}
              </p>

              <div className="mt-3 text-sm text-gray-700 space-y-1">
                <p>
                  <strong>Price:</strong> {phone.price}
                </p>
                <p>
                  <strong>RAM:</strong> {phone.ram}
                </p>
                <p>
                  <strong>Storage:</strong> {phone.storage.join(", ")}
                </p>
                <p>
                  <strong>Display:</strong> {phone.display}
                </p>
                <p>
                  <strong>Chip:</strong> {phone.chip}
                </p>
                <p>
                  <strong>Camera:</strong> {phone.camera}
                </p>
              </div>

              <div className="mt-4 flex gap-3">
                <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg transition">
                  Buy Now
                </button>
                <button className="px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-100">
                  Compare
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Blog section */}
      <section className="max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-6">From the Blog</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blog.map((post, idx) => (
            <article
              key={idx}
              className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition duration-300"
            >
              <div className="relative h-60 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <p className="text-sm text-gray-500">{post.date}</p>
                <h4 className="text-2xl font-semibold mt-2">{post.title}</h4>
                <p className="text-gray-700 mt-3">{post.excerpt}</p>
                <div className="mt-4">
                  <button className="text-blue-600 hover:underline">
                    Read full article →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

// "use client";
// import Image from "next/image";

// const iphones = [
//   {
//     model: "iPhone 8 Plus",
//     year: 2017,
//     price: "From $699",
//     ram: "3 GB",
//     storage: ["64 GB", "128 GB", "256 GB"],
//     color: "White",
//     display: "5.5-inch Retina HD",
//     chip: "A11 Bionic",
//     camera: "12 MP dual",
//     img: "/images/iphone-8-plus.png",
//   },
//   {
//     model: "iPhone X",
//     year: 2017,
//     price: "From $999",
//     ram: "3 GB",
//     storage: ["64 GB", "256 GB"],
//     color: "White",
//     display: "5.8-inch Super Retina OLED",
//     chip: "A11 Bionic",
//     camera: "12 MP dual",
//     img: "/images/iphone-x.jpg",
//   },
//   {
//     model: "iPhone XR",
//     year: 2018,
//     price: "From $749",
//     ram: "3 GB",
//     storage: ["64 GB", "128 GB", "256 GB"],
//     color: "White",
//     display: "6.1-inch Liquid Retina",
//     chip: "A12 Bionic",
//     camera: "12 MP single",
//     img: "/images/iphone-xr.jpeg",
//   },
//   {
//     model: "iPhone XS Max",
//     year: 2018,
//     price: "From $1,099",
//     ram: "4 GB",
//     storage: ["64 GB", "256 GB", "512 GB"],
//     color: "White",
//     display: "6.5-inch Super Retina",
//     chip: "A12 Bionic",
//     camera: "12 MP dual",
//     img: "/images/iphone-xs-max.jpg",
//   },
//   {
//     model: "iPhone 11",
//     year: 2019,
//     price: "From $699",
//     ram: "4 GB",
//     storage: ["64 GB", "128 GB", "256 GB"],
//     color: "White",
//     display: "6.1-inch Liquid Retina",
//     chip: "A13 Bionic",
//     camera: "Dual 12 MP",
//     img: "/images/iphone-11.jpg",
//   },
//   {
//     model: "iPhone 11 Pro Max",
//     year: 2019,
//     price: "From $1,099",
//     ram: "4 GB",
//     storage: ["64 GB", "256 GB", "512 GB"],
//     color: "White",
//     display: "6.5-inch Super Retina XDR",
//     chip: "A13 Bionic",
//     camera: "Triple 12 MP",
//     img: "/images/iphone-11-pro-max.jpg",
//   },
//   {
//     model: "iPhone 12",
//     year: 2020,
//     price: "From $799",
//     ram: "4 GB",
//     storage: ["64 GB", "128 GB", "256 GB"],
//     color: "White",
//     display: "6.1-inch Super Retina XDR",
//     chip: "A14 Bionic",
//     camera: "Dual 12 MP",
//     img: "/images/iphone-12.jpeg",
//   },
//   {
//     model: "iPhone 12 Pro Max",
//     year: 2020,
//     price: "From $1,099",
//     ram: "6 GB",
//     storage: ["128 GB", "256 GB", "512 GB"],
//     color: "White",
//     display: "6.7-inch Super Retina XDR",
//     chip: "A14 Bionic",
//     camera: "Triple 12 MP + LiDAR",
//     img: "/images/iphone-12-pro-max.png",
//   },
//   {
//     model: "iPhone 13",
//     year: 2021,
//     price: "From $799",
//     ram: "4 GB",
//     storage: ["128 GB", "256 GB", "512 GB"],
//     color: "White",
//     display: "6.1-inch Super Retina XDR",
//     chip: "A15 Bionic",
//     camera: "Dual 12 MP",
//     img: "/images/iphone-13.jpeg",
//   },
//   {
//     model: "iPhone 13 Pro Max",
//     year: 2021,
//     price: "From $1,099",
//     ram: "6 GB",
//     storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
//     color: "White",
//     display: "6.7-inch Super Retina XDR (120Hz)",
//     chip: "A15 Bionic",
//     camera: "Triple 12 MP",
//     img: "/images/iphone-13-pro-max.jpg",
//   },
//   {
//     model: "iPhone 14",
//     year: 2022,
//     price: "From $799",
//     ram: "6 GB",
//     storage: ["128 GB", "256 GB", "512 GB"],
//     color: "White",
//     display: "6.1-inch Super Retina XDR",
//     chip: "A15 Bionic (5-core GPU)",
//     camera: "Dual 12 MP",
//     img: "/images/iphone-14.jpeg",
//   },
//   {
//     model: "iPhone 14 Pro Max",
//     year: 2022,
//     price: "From $1,099",
//     ram: "6 GB",
//     storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
//     color: "White",
//     display: "6.7-inch Super Retina XDR with Dynamic Island",
//     chip: "A16 Bionic",
//     camera: "48 MP main + 12 MP ultra",
//     img: "/images/ipone-14-pro-max.webp",
//   },
//   {
//     model: "iPhone 15",
//     year: 2023,
//     price: "From $799",
//     ram: "6 GB",
//     storage: ["128 GB", "256 GB", "512 GB"],
//     color: "White",
//     display: "6.1-inch Super Retina XDR",
//     chip: "A16 Bionic",
//     camera: "48 MP main",
//     img: "/images/iphone-15.jpeg",
//   },
//   {
//     model: "iPhone 15 Pro Max",
//     year: 2023,
//     price: "From $1,199",
//     ram: "8 GB",
//     storage: ["256 GB", "512 GB", "1 TB"],
//     color: "White",
//     display: "6.7-inch ProMotion",
//     chip: "A17 Pro",
//     camera: "48 MP main + telephoto",
//     img: "/images/iphone-15-pro-max.avif",
//   },
//   {
//     model: "iPhone 16 Pro Max",
//     year: 2024,
//     price: "From $1,299",
//     ram: "8 GB",
//     storage: ["256 GB", "512 GB", "1 TB"],
//     color: "White",
//     display: "6.7-inch ProMotion XDR",
//     chip: "A18 Pro",
//     camera: "48 MP main + improved tele",
//     img: "/images/iphone-16-pro-max.jpg",
//   },
//   {
//     model: "iPhone 17 Pro Max",
//     year: 2025,
//     price: "From $1,399",
//     ram: "8 GB",
//     storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
//     color: "White",
//     display: "6.9-inch ProMotion XDR OLED",
//     chip: "A19 Pro",
//     camera: "48 MP + periscope tele + LiDAR v2",
//     img: "/images/iphone-17-pro-max.webp",
//   },
// ];

// const blog = [
//   {
//     title: "Choosing the Right iPhone: A Quick Guide",
//     excerpt:
//       "Compare features like camera, battery, and storage so you can pick the best iPhone for your needs.",
//     img: "/images/iphone-blog-1.jpg",
//     date: "Sep 2025",
//   },
// ];

// export default function Iphone() {
//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-900 px-6 py-12">
//       <h1 className="text-4xl font-bold text-center mb-10">iPhone Collection (8 Plus → 17 Pro Max)</h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//         {iphones.map((phone, i) => (
//           <article
//             key={i}
//             className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition-shadow duration-300"
//           >
//             <div className="relative h-56 w-full overflow-hidden">
//               <Image
//                 src={phone.img}
//                 alt={phone.model}
//                 fill
//                 sizes="(max-width: 768px) 100vw, 33vw"
//                 className="object-cover transform group-hover:scale-105 transition-transform duration-300"
//               />
//             </div>

//             <div className="p-5">
//               <h2 className="text-xl font-semibold">{phone.model}</h2>
//               <p className="text-sm text-gray-500">{phone.year} • {phone.color}</p>

//               <div className="mt-3 text-sm text-gray-700 space-y-1">
//                 <p><strong>Price:</strong> {phone.price}</p>
//                 <p><strong>RAM:</strong> {phone.ram}</p>
//                 <p><strong>Storage:</strong> {phone.storage.join(", ")}</p>
//                 <p><strong>Display:</strong> {phone.display}</p>
//                 <p><strong>Chip:</strong> {phone.chip}</p>
//                 <p><strong>Camera:</strong> {phone.camera}</p>
//               </div>

//               <div className="mt-4 flex gap-3">
//                 <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg transition">Buy Now</button>
//                 <button className="px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-100">Compare</button>
//               </div>
//             </div>
//           </article>
//         ))}
//       </div>

//       {/* Blog section */}
//       <section className="max-w-6xl mx-auto">
//         <h3 className="text-3xl font-bold mb-6">From the Blog</h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {blog.map((post, idx) => (
//             <article key={idx} className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition duration-300">
//               <div className="relative h-60 w-full">
//                 <Image
//                   src={post.img}
//                   alt={post.title}
//                   fill
//                   sizes="(max-width: 768px) 100vw, 50vw"
//                   className="object-cover transform group-hover:scale-105 transition-transform duration-300"
//                 />
//               </div>

//               <div className="p-6">
//                 <p className="text-sm text-gray-500">{post.date}</p>
//                 <h4 className="text-2xl font-semibold mt-2">{post.title}</h4>
//                 <p className="text-gray-700 mt-3">{post.excerpt}</p>
//                 <div className="mt-4">
//                   <button className="text-blue-600 hover:underline">Read full article →</button>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }
