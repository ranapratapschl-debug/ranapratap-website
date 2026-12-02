"use client";

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div
          className="font-serif font-bold text-[#142B4A]/10 mb-4"
          style={{ fontSize: "160px", lineHeight: 1 }}
        >
          404
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#142B4A] mb-4">
          Page Not Found
        </h1>
        <p className="text-[#252B32]/65 mb-8 leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#142B4A] hover:bg-[#1e3a5f] text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 border-2 border-[#142B4A] text-[#142B4A] hover:bg-[#142B4A] hover:text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
