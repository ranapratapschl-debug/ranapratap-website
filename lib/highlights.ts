import { put, list, del } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import { randomBytes, timingSafeEqual } from "crypto";
import sharp from "sharp";

/**
 * Homepage highlight images.
 *
 * Storage:
 *  - On Vercel (BLOB_READ_WRITE_TOKEN set): Vercel Blob, under "highlights/".
 *  - Locally (no token): public/uploads/highlights/ on disk.
 *
 * Every upload is converted to a landscape WebP, max 1920px wide.
 */

export interface Highlight {
  id: string; // blob pathname or local filename
  url: string;
  uploadedAt: string;
}

const BLOB_PREFIX = "highlights/";
const LOCAL_DIR = path.join(process.cwd(), "public", "uploads", "highlights");
const LOCAL_URL = "/uploads/highlights/";
const ID_PATTERN = /^(highlights\/)?[a-z0-9-]+\.webp$/;

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // Vercel functions accept ~4.5 MB bodies
export const MAX_HIGHLIGHTS = 12;

const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export function isAdmin(token: string | null): boolean {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected || !token) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function listHighlights(): Promise<Highlight[]> {
  if (useBlob()) {
    const { blobs } = await list({ prefix: BLOB_PREFIX });
    return blobs
      .map((b) => ({ id: b.pathname, url: b.url, uploadedAt: new Date(b.uploadedAt).toISOString() }))
      .sort((x, y) => y.uploadedAt.localeCompare(x.uploadedAt));
  }

  try {
    const names = (await fs.readdir(LOCAL_DIR)).filter((n) => n.endsWith(".webp"));
    const items = await Promise.all(
      names.map(async (name) => {
        const stat = await fs.stat(path.join(LOCAL_DIR, name));
        return { id: name, url: LOCAL_URL + name, uploadedAt: stat.mtime.toISOString() };
      })
    );
    return items.sort((x, y) => y.uploadedAt.localeCompare(x.uploadedAt));
  } catch {
    return []; // folder doesn't exist yet
  }
}

export class UploadError extends Error {}

export async function addHighlight(input: Buffer): Promise<Highlight> {
  if ((await listHighlights()).length >= MAX_HIGHLIGHTS) {
    throw new UploadError(`Maximum ${MAX_HIGHLIGHTS} highlight images. Delete one first.`);
  }

  const result = await sharp(input)
    .rotate() // apply EXIF orientation from phone photos
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true })
    .catch(() => {
      throw new UploadError("That file is not a readable image.");
    });
  const { data: output, info } = result;

  if (info.width <= info.height) {
    throw new UploadError("Please upload a landscape (wide) image.");
  }

  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.webp`;

  if (useBlob()) {
    const blob = await put(BLOB_PREFIX + name, output, {
      access: "public",
      contentType: "image/webp",
    });
    return { id: blob.pathname, url: blob.url, uploadedAt: new Date().toISOString() };
  }

  await fs.mkdir(LOCAL_DIR, { recursive: true });
  await fs.writeFile(path.join(LOCAL_DIR, name), output);
  return { id: name, url: LOCAL_URL + name, uploadedAt: new Date().toISOString() };
}

export async function removeHighlight(id: string): Promise<void> {
  if (!ID_PATTERN.test(id)) throw new UploadError("Invalid image id.");

  if (useBlob()) {
    await del(id.startsWith(BLOB_PREFIX) ? id : BLOB_PREFIX + id);
    return;
  }

  await fs.unlink(path.join(LOCAL_DIR, path.basename(id))).catch(() => {});
}
