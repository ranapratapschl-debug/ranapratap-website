/**
 * Gallery manifest generator
 * Run: node scripts/generate-gallery.js
 * Makes web-sized copies of the photos in C:\Ranapratap\photos into public/photos
 * (max 1600px, JPEG quality 80, EXIF rotation applied) and writes public/gallery-manifest.json.
 * The originals are never modified. public/photos is committed so Vercel can serve it.
 */

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const MAX_SIZE = 1600; // longest side, in pixels
const QUALITY = 80;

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

/** Write a resized JPEG copy. Skips files already processed (smaller and newer than the source). */
async function writeWebCopy(src, dest) {
  ensureDir(path.dirname(dest));
  if (fs.existsSync(dest)) {
    const s = fs.statSync(src);
    const d = fs.statSync(dest);
    if (d.size < s.size && d.mtimeMs >= s.mtimeMs) return "skipped";
  }
  await sharp(src)
    .rotate() // apply EXIF orientation from phone/camera photos
    .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: QUALITY, mozjpeg: true })
    .toFile(dest + ".tmp");
  fs.renameSync(dest + ".tmp", dest);
  return "written";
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

async function main() {
ensureDir(DEST);

const allPhotos = walk(SOURCE);
const manifest = [];
let written = 0;
let failed = 0;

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

  try {
    if ((await writeWebCopy(photo, destPath)) === "written") written++;
  } catch (err) {
    failed++;
    console.error(`Could not process ${relative}: ${err.message}`);
    continue; // leave broken images out of the manifest
  }

  manifest.push({
    id: slug,
    src: webPath,
    category,
    folder: folder,
    alt: folder.replace(/[-_]/g, " "),
  });
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(
  `Done. ${manifest.length} photos in manifest, ${written} resized, ${failed} failed.`
);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
