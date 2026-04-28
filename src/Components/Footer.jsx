"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-500 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">

        {/* Logo + About */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            PiK<span className="text-green-400">Gallary</span>
          </h2>
          <p className="text-sm text-gray-400">
            Discover, create, and share stunning AI-generated images.  
            Your creative hub for digital art.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/all-img">All Images</Link></li>
            <li><Link href="/buy-img">Buy Images</Link></li>
            <li><Link href="/profile">Profile</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li>Sci-Fi</li>
            <li>Fantasy</li>
            <li>Cyberpunk</li>
            <li>Pixel Art</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
          <p className="text-sm text-gray-400 mb-4">
            Get latest AI images & updates.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-3 py-2 text-sm rounded-l-md bg-gray-800 text-white outline-none"
            />
            <button className="bg-green-400 text-black px-4 rounded-r-md text-sm font-medium">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} PiKGallary. All rights reserved.
      </div>
    </footer>
  );
}