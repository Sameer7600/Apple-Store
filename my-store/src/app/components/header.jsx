// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import { Search, ShoppingCart, X } from "lucide-react";
// import Image from "next/image";


// const productList = ["Mac","iPad","iPhone","Watch","Vision","AirPods","TV & Home","Accessories"];

// export default function Header() {
//   const [showSearch, setShowSearch] = useState(false);
//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState([]);

//   const handleSearch = (value) => {
//     setQuery(value);
//     const filtered = productList.filter((item) =>
//       item.toLowerCase().includes(value.toLowerCase())
//     );
//     setResults(filtered);
//   };

//   return (
//     <div className="mx-20">
//       {/* Top Navbar */}
//       <nav className="flex justify-between items-center px-4 py-3">
//         {/* Logo */}
//         <Image src="/images/apple-logo.png" alt="logo img" height={40} width={40}/>

//         {/* Center Links */}
//         <ul className="hidden md:flex gap-4 text-sm">
//           {productList.map((item) => (
//             <li key={item}>
//               <Link href={`/products/${item.toLowerCase()}`} className="hover:underline">
//                 {item.toUpperCase()}
//               </Link>
//             </li>
//           ))}
//         </ul>

//         {/* Icons */}
//         <div className="flex gap-4">
//           <button onClick={() => setShowSearch(true)}>
//             <Search size={22} />
//           </button>
//           <button>
//             <ShoppingCart size={22} />
//           </button>
//         </div>
//       </nav>

//       {/* Search Overlay */}
//       {showSearch && (
//         <div className="fixed inset-0 bg-white z-50 p-6 overflow-auto">
//           <div className="flex justify-between items-center mb-4">
//             <div className="flex items-center gap-2 w-full max-w-md border-b border-gray-300">
//               <Search size={20} className="text-gray-500" />
//               <input
//                 type="text"
//                 autoFocus
//                 placeholder="Search apple.com"
//                 value={query}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 className="flex-1 outline-none p-2"
//               />
//             </div>
//             <button onClick={() => { setShowSearch(false); setQuery(""); setResults([]); }}>
//               <X size={24} />
//             </button>
//           </div>

//           {/* Quick Links */}
//           {!query && (
//             <div>
//               <h2 className="text-sm font-semibold text-gray-600 mb-2">Quick Links</h2>
//               <ul className="space-y-2">
//                 {["Find a Store","Apple Vision Pro","AirPods","Apple Intelligence","Apple Trade In"].map((link)=>(
//                   <li key={link} className="flex items-center gap-2">
//                     <span className="text-gray-400">→</span> {link}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Search Results */}
//           {query && (
//             <div>
//               {results.length > 0 ? (
//                 <ul className="space-y-2">
//                   {results.map((r) => (
//                     <li key={r}>
//                       <Link
//                         href={`/products/${r.toLowerCase()}`}
//                         className="block p-2 hover:bg-gray-100 rounded"
//                         onClick={() => setShowSearch(false)}
//                       >
//                         {r}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p className="text-gray-500">No results for "{query}"</p>
//               )}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }










"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, X } from "lucide-react";
import Image from "next/image";

// Product list for menu + search
const productList = [
  "Mac",
  "iPad",
  "iPhone",
  "Watch",
  "Vision",
  "AirPods",
  "TV & Home",
  "Accessories",
];

export default function Header() {
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Filter search results
  const handleSearch = (value) => {
    setQuery(value);
    const filtered = productList.filter((item) =>
      item.toLowerCase().includes(value.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div className="mx-20">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-4 py-3">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/images/apple-logo.png"
            alt="logo img"
            height={40}
            width={40}
            className="cursor-pointer"
          />
        </Link>

        {/* Center Navigation Links */}
        <ul className="hidden md:flex gap-4 text-sm">
          {productList.map((item) => (
            <li key={item}>
              <Link href={`/${item.toLowerCase().replace(/ & /g, "-")}`} className="hover:underline">
                {item.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="flex gap-4">
          <button onClick={() => setShowSearch(true)}>
            <Search size={22} />
          </button>
          <button>
            <ShoppingCart size={22} />
          </button>
        </div>
      </nav>

      {/* Search Overlay */}
      {showSearch && (
        <div className="fixed inset-0 bg-white z-50 p-6 overflow-auto">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 w-full max-w-md border-b border-gray-300">
              <Search size={20} className="text-gray-500" />
              <input
                type="text"
                autoFocus
                placeholder="Search apple.com"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                className="flex-1 outline-none p-2"
              />
            </div>
            <button
              onClick={() => {
                setShowSearch(false);
                setQuery("");
                setResults([]);
              }}
            >
              <X size={24} />
            </button>
          </div>

          {/* Quick Links */}
          {!query && (
            <div>
              <h2 className="text-sm font-semibold text-gray-600 mb-2">Quick Links</h2>
              <ul className="space-y-2">
                {[
                  { name: "Find a Store", path: "/store" },
                  { name: "Apple Vision Pro", path: "/vision" },
                  { name: "AirPods", path: "/airpods" },
                  { name: "Apple Intelligence", path: "/intelligence" },
                  { name: "Apple Trade In", path: "/trade-in" },
                ].map((link) => (
                  <li key={link.name} className="flex items-center gap-2">
                    <span className="text-gray-400">→</span>
                    <Link href={link.path} onClick={() => setShowSearch(false)}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Search Results */}
          {query && (
            <div>
              {results.length > 0 ? (
                <ul className="space-y-2">
                  {results.map((r) => (
                    <li key={r}>
                      <Link
                        href={`/${r.toLowerCase().replace(/ & /g, "-")}`}
                        className="block p-2 hover:bg-gray-100 rounded"
                        onClick={() => setShowSearch(false)}
                      >
                        {r}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No results for "{query}"</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
