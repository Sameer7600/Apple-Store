"use client";
import { useState } from "react";
import Header from "./header";

export default function NavbarWrapper() {
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = (query) => {
    const allProducts = ["Mac","iPad","Watch","iPhone","Vision","AirPods","TV & Home","Accessories"];
    const results = allProducts.filter((p) =>
      p.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(results);
  };

  return (
    <>
      <Header onSearch={handleSearch} />
      {searchResults.length > 0 && (
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Search Results:</h2>
          <ul>
            {searchResults.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
