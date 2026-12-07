import { put, get, del } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import { randomBytes } from "crypto";
import sharp from "sharp";
import {
  auth,
  blobAccess,
  useBlob as blobEnabled,
  fetchImageFromLink,
  UploadError,
} from "@/lib/highlights";
import { MENTORS } from "@/lib/data";

/**
 * "From Mentor Desk" cards, managed in the admin panel.
 * Data: Vercel Blob settings/mentors.json (or a local file in development).
 * Photos: pasted links are downloaded, resized and stored under mentors/ so they never break.
 */

export interface Mentor {
  id: string;
  role: string; // label on the photo, e.g. "Founder"
  name: string;
  title: string; // line under the name, e.g. "Chairman"
  quote: string;
  image: string | null;
}

export const MAX_MENTORS = 12;
const DATA_BLOB = "settings/mentors.json";
const PHOTO_PREFIX = "mentors/";
const PHOTO_ID = /^mentors\/[a-z0-9-]+\.webp$/;
const LOCAL_FILE = path.join(process.cwd(), "public", "uploads", "mentors.json");
const LOCAL_PHOTO_DIR = path.join(process.cwd(), "public", "uploads", "mentors");

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

export function normalizeMentors(input: unknown): Mentor[] {
  const list = Array.isArray(input) ? input : [];
  return list
    .map((raw, i): Mentor | null => {
      const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
      const name = clean(o.name, 100);
      if (!name) return null;
      return {
        id: clean(o.id, 40) || `m${Date.now().toString(36)}${i}`,
        role: clean(o.role, 40),
        name,
        title: clean(o.title, 80),
        quote: clean(o.quote, 600),
        image: clean(o.image, 600) || null,
      };
    })
    .filter((m): m is Mentor => m !== null)
    .slice(0, MAX_MENTORS);
}

export const DEFAULT_MENTORS = normalizeMentors(MENTORS.map((m, i) => ({ ...m, id: `m${i + 1}` })));

/** True if the image is already stored by us (site path or our Blob store). */
function isOurImage(src: string) {
  return (src.startsWith("/") && !src.startsWith("//")) || /\.blob\.vercel-storage\.com\//.test(src);
}

/** Download a pasted photo link and store it. Returns the URL to save. */
async function storePhotoFromLink(link: string, who: string): Promise<string> {
  let input: Buffer;
  try {
    input = await fetchImageFromLink(link);
  } catch (e) {
    throw new UploadError(`Photo for ${who}: ${e instanceof Error ? e.message : String(e)}`);
  }
  return storeMentorPhoto(input, who);
}

/** Resize an image (uploaded or downloaded) to WebP and store it. Returns the URL to save. */
export async function storeMentorPhoto(input: Buffer, who = "this mentor"): Promise<string> {
  const output = await sharp(input)
    .rotate()
    .resize({ width: 800, height: 800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer()
    .catch(() => {
      throw new UploadError(`Photo for ${who}: that link is not a readable image.`);
    });
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.webp`;

  if (blobEnabled()) {
    const blob = await put(PHOTO_PREFIX + name, output, {
      access: blobAccess(),
      contentType: "image/webp",
      ...auth(),
    });
    return blobAccess() === "public"
      ? blob.url
      : `/api/mentors/image?id=${encodeURIComponent(blob.pathname)}`;
  }
  if (process.env.VERCEL) throw new UploadError("Storage is not connected, so photos cannot be saved.");
  await fs.mkdir(LOCAL_PHOTO_DIR, { recursive: true });
  await fs.writeFile(path.join(LOCAL_PHOTO_DIR, name), output);
  return `/uploads/mentors/${name}`;
}

/** Blob pathname for one of our private-store photo URLs, else null. */
function ourBlobPath(src: string | null): string | null {
  const m = src?.match(/^\/api\/mentors\/image\?id=(.+)$/);
  const id = m ? decodeURIComponent(m[1]) : null;
  return id && PHOTO_ID.test(id) ? id : null;
}

export async function getMentors(): Promise<Mentor[]> {
  try {
    let raw: string;
    if (blobEnabled()) {
      const result = await get(DATA_BLOB, { access: blobAccess(), useCache: false, ...auth() });
      if (!result || result.statusCode !== 200) return DEFAULT_MENTORS;
      raw = await new Response(result.stream).text();
    } else {
      raw = await fs.readFile(LOCAL_FILE, "utf8");
    }
    return normalizeMentors(JSON.parse(raw).mentors);
  } catch {
    return DEFAULT_MENTORS;
  }
}

export async function saveMentors(input: unknown): Promise<Mentor[]> {
  const previous = await getMentors();
  const mentors = normalizeMentors(input);

  // Replace pasted external links with stored copies
  for (const m of mentors) {
    if (m.image && !isOurImage(m.image)) m.image = await storePhotoFromLink(m.image, m.name);
  }

  const json = JSON.stringify({ mentors });
  if (blobEnabled()) {
    await put(DATA_BLOB, json, {
      access: blobAccess(),
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
      ...auth(),
    });
    // Clean up photos that are no longer used
    const inUse = new Set(mentors.map((m) => ourBlobPath(m.image)).filter(Boolean));
    const unused = previous.map((m) => ourBlobPath(m.image)).filter((p): p is string => !!p && !inUse.has(p));
    if (unused.length) await del(unused, auth()).catch(() => {});
    return mentors;
  }
  if (process.env.VERCEL) throw new UploadError("Storage is not connected, so mentors cannot be saved.");
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, json);
  return mentors;
}

/** Stream one mentor photo from a private Blob store. */
export async function readMentorPhoto(id: string): Promise<ReadableStream<Uint8Array> | null> {
  if (!blobEnabled() || !PHOTO_ID.test(id)) return null;
  const result = await get(id, { access: blobAccess(), ...auth() });
  return result && result.statusCode === 200 ? result.stream : null;
}
