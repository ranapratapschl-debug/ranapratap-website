/**
 * Gallery manifest generator
 * Run: node scripts/generate-gallery.js
 * Copies photos from C:\Ranapratap\photos into public/photos
 * and writes public/gallery-manifest.json
 */

const fs = require("fs");
const path = require("path");

const SOURCE = path.resolve(__dirname, "../../photos");
const DEST = path.resolve(__dirname, "../public/photos");
const MANIFEST = path.resolve(__dirname, "../public/gallery-manifest.json");

const CATEGORY_MAP = {
  "15 august": "independence-day",
  "15a 2026": "independence-day",
  "26 january": "republic-day",
  "annual function": "annual-functions",
  "cultural": "cultural-events",
  "geen day": "cultural-events",
  "green day": "cultural-events",
  "navratri": "festivals",
  "nav samvat": "festivals",
  "hanuman": "festivals",
  "krishna": "festivals",
  "mother": "cultural-events",
  "yoga": "meditation",
  "meditation": "meditation",
  "jurasik": "school-events",
  "jurassic": "school-events",
  "prabhat": "school-events",
  "swach": "school-events",
  "niband": "school-events",
  "sports": "sports",
  "gra": "achievements",
  "website photo": "infrastructure",
  "classroom": "classroom",
  "new folder": "school-events",
};

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function detectCategory(folderName) {
  const lower = folderName.toLowerCase();
  for (const [key, cat] of Object.entries(CATEGORY_MAP)) {
    if (lower.includes(key)) return cat;
  }
  return "school-events";
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  if (!fs.existsSync(dest)) {
    fs.copyFileSync(src, dest);
  }
}

function walk(dir) {
  const items = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const item of items) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(jpe?g|png|webp|gif)$/i.test(item.name)) {
      results.push(full);
    }
  }
  return results;
}

ensureDir(DEST);

const allPhotos = walk(SOURCE);
const manifest = [];

for (const photo of allPhotos) {
  const relative = path.relative(SOURCE, photo);
  const parts = relative.split(path.sep);
  const folder = parts.length > 1 ? parts[0] : "root";
  const category = detectCategory(folder);
  const slug = slugify(relative.replace(/[\/\\]/g, "_").replace(/\.[^.]+$/, ""));
  const ext = path.extname(photo);
  const destName = slug + ext;
  const destPath = path.join(DEST, category, destName);
  const webPath = `/photos/${category}/${destName}`;

  copyFile(photo, destPath);

  manifest.push({
    id: slug,
    src: webPath,
    category,
    folder: folder,
    alt: folder.replace(/[-_]/g, " "),
  });
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Done. ${manifest.length} photos copied. Manifest written.`);
