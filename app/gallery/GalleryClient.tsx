"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, Filter } from "lucide-react";
import type { GalleryPhoto } from "@/lib/gallery";

interface Category {
  id: string;
  label: string;
}

interface Props {
  photos: GalleryPhoto[];
  categories: Category[];
}

export default function GalleryClient({ photos, categories }: Props) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prev = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, prev, next, closeLightbox]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIndex]);

  const categoryCounts: Record<string, number> = {};
  photos.forEach((p) => { categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1; });

  return (
    <section className="section-padding bg-[#FAF7F0]">
      <div className="container-custom">

        {/* Category filter */}
        <div className="flex items-start gap-2 mb-10 flex-wrap">
          <div className="flex items-center gap-2 mr-2 mt-2">
            <Filter className="w-4 h-4 text-[#252B32]/50" />
            <span className="text-[#252B32]/50 text-sm">Filter:</span>
          </div>
          {categories.map((cat) => {
            const count = cat.id === "all" ? photos.length : categoryCounts[cat.id] || 0;
            if (cat.id !== "all" && count === 0) return null;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#142B4A] text-white"
                    : "bg-white border border-[#142B4A]/15 text-[#252B32]/70 hover:border-[#E99A35] hover:text-[#E99A35]"
                }`}
              >
                {cat.label}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeCategory === cat.id ? "bg-white/20 text-white" : "bg-[#142B4A]/10 text-[#142B4A]/60"
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-[#252B32]/50 text-sm mb-6">
          Showing {filtered.length} photograph{filtered.length !== 1 ? "s" : ""}
        </div>

        {/* Masonry grid — container bg acts as fallback if image missing */}
        {filtered.length > 0 ? (
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {filtered.map((photo, idx) => (
              <div
                key={photo.id}
                className="break-inside-avoid rounded-xl overflow-hidden relative group cursor-zoom-in"
                style={{ background: "linear-gradient(135deg, #315C46 0%, #142B4A 100%)" }}
                onClick={() => openLightbox(idx)}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute top-3 right-3">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="text-white text-xs font-medium capitalize">
                      {photo.category.replace(/-/g, " ")}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-[#252B32]/50">No photos in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center"
          style={{ background: "rgba(10,15,25,0.92)", backdropFilter: "blur(8px)" }}
          onClick={closeLightbox}
        >
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10 transition-colors"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute top-5 left-5 text-white/60 text-sm">
            {lightboxIndex + 1} / {filtered.length}
          </div>

          <button
            className="absolute left-2 sm:left-4 bottom-6 sm:bottom-auto w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10 transition-colors"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-5xl w-full px-3 sm:px-20"
            style={{ maxHeight: "85vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-xl overflow-hidden" style={{ maxHeight: "80vh" }}>
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                width={1200}
                height={900}
                className="w-full h-auto object-contain"
                style={{ maxHeight: "80vh" }}
                priority
              />
            </div>
            <div className="mt-3 text-center">
              <span className="text-white/60 text-sm capitalize">
                {filtered[lightboxIndex].category.replace(/-/g, " ")} · {filtered[lightboxIndex].folder}
              </span>
            </div>
          </div>

          <button
            className="absolute right-2 sm:right-4 bottom-6 sm:bottom-auto w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10 transition-colors"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
