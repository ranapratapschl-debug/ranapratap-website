import fs from "fs";
import path from "path";

export interface GalleryPhoto {
  id: string;
  src: string;
  category: string;
  folder: string;
  alt: string;
}

let _cache: GalleryPhoto[] | null = null;

export function getGalleryManifest(): GalleryPhoto[] {
  if (_cache) return _cache;

  try {
    const manifestPath = path.join(process.cwd(), "public", "gallery-manifest.json");
    const raw = fs.readFileSync(manifestPath, "utf-8");
    _cache = JSON.parse(raw) as GalleryPhoto[];
    return _cache;
  } catch {
    return [];
  }
}

export function getPhotosByCategory(category: string): GalleryPhoto[] {
  const all = getGalleryManifest();
  if (category === "all") return all;
  return all.filter((p) => p.category === category);
}

export function getAllCategories(): string[] {
  const all = getGalleryManifest();
  const cats = new Set(all.map((p) => p.category));
  return Array.from(cats);
}
