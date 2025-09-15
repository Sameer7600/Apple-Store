// app/products/[slug]/page.jsx
import Link from "next/link";

const allProducts = {
  mac: {
    name: "Mac",
    description: "The ultimate Mac experience with blazing fast performance.",
    price: "$1299",
  },
  ipad: {
    name: "iPad",
    description: "A versatile tablet for work and play.",
    price: "$499",
  },
  watch: {
    name: "Apple Watch",
    description: "Track your fitness and stay connected on the go.",
    price: "$399",
  },
  iphone: {
    name: "iPhone",
    description: "The latest iPhone with advanced cameras and performance.",
    price: "$999",
  },
  vision: {
    name: "Vision Pro",
    description: "Immersive mixed-reality headset for next-gen experiences.",
    price: "$3499",
  },
  airpods: {
    name: "AirPods",
    description: "Wireless earbuds with spatial audio.",
    price: "$199",
  },
  "tv & home": {
    name: "TV & Home",
    description: "Entertainment devices for your living room.",
    price: "$149",
  },
  accessories: {
    name: "Accessories",
    description: "Enhance your Apple devices with premium accessories.",
    price: "Varies",
  },
};

export default function ProductPage({ params }) {
  const slug = decodeURIComponent(params.slug);
  const product = allProducts[slug];

  if (!product) {
    return (
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold">Product Not Found</h1>
        <Link href="/" className="text-blue-500 underline mt-4 block">
          Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border rounded-lg shadow-md bg-white">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="mb-2">{product.description}</p>
      <p className="text-lg font-semibold mb-4">{product.price}</p>
      <button
        className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition"
        onClick={() => alert(`${product.name} added to cart!`)}
      >
        Add to Cart
      </button>
    </div>
  );
}
