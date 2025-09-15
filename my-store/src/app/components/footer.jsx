"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-sm text-gray-600 mt-10">
      {/* Top Line */}
      <div className="max-w-7xl mx-auto px-4 py-4 border-b border-gray-300">
        <p>
          More ways to shop:&nbsp;
          <Link href="#" className="text-blue-600 hover:underline">
            Find an Apple Store
          </Link>{" "}
          or{" "}
          <Link href="#" className="text-blue-600 hover:underline">
            other retailer
          </Link>{" "}
          near you. Or call{" "}
          <Link href="tel:1-800-MY-APPLE" className="text-blue-600 hover:underline">
            1-800-MY-APPLE
          </Link>{" "}
          (1-800-692-7753).
        </p>
      </div>

      {/* Bottom Line */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:justify-between md:items-center">
        <p className="mb-2 md:mb-0">
          © 2025 Apple Inc. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-3 text-gray-600">
          <Link href="#" className="hover:underline">Privacy Policy</Link>
          <span>|</span>
          <Link href="#" className="hover:underline">Terms of Use</Link>
          <span>|</span>
          <Link href="#" className="hover:underline">Sales and Refunds</Link>
          <span>|</span>
          <Link href="#" className="hover:underline">Legal</Link>
          <span>|</span>
          <Link href="#" className="hover:underline">Site Map</Link>
          <span>|</span>
          <span>United States</span>
        </div>
      </div>
    </footer>
  );
}
