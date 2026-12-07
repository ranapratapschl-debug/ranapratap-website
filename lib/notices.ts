import { put, get } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import { auth, blobAccess, useBlob as blobEnabled, UploadError } from "@/lib/highlights";
import { NOTICES, NOTICE_CATEGORIES } from "@/lib/data";

/**
 * Notices shown in "Announcements & Updates" (home) and on /notice-board.
 * Managed from the admin panel. Stored in Vercel Blob (settings/notices.json),
 * or a local file in development. Until an admin saves, the defaults in lib/data.ts are used.
 */

export interface Notice {
  id: string;
  title: string;
  category: string;
  date: string; // YYYY-MM-DD
  description: string;
  pinned: boolean;
  attachmentUrl: string | null; // link to a PDF / file, optional
}

export const MAX_NOTICES = 50;
const CATEGORIES = NOTICE_CATEGORIES.map((c) => c.value).filter((v) => v !== "all");
const NOTICES_BLOB = "settings/notices.json";
const LOCAL_FILE = path.join(process.cwd(), "public", "uploads", "notices.json");

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

/** Only keep links that are real http(s) URLs or site paths. */
function cleanLink(v: unknown): string | null {
  const s = clean(v, 500);
  if (!s) return null;
  if (s.startsWith("/") && !s.startsWith("//")) return s;
  try {
    const u = new URL(s);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

export function normalizeNotices(input: unknown): Notice[] {
  const list = Array.isArray(input) ? input : [];
  const today = new Date().toISOString().slice(0, 10);
  return list
    .map((raw, i): Notice | null => {
      const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
      const title = clean(o.title, 150);
      if (!title) return null;
      const date = /^\d{4}-\d{2}-\d{2}$/.test(String(o.date)) ? String(o.date) : today;
      const category = CATEGORIES.includes(String(o.category)) ? String(o.category) : "academic";
      return {
        id: clean(o.id, 40) || `n${Date.now().toString(36)}${i}`,
        title,
        category,
        date,
        description: clean(o.description, 1000),
        pinned: o.pinned === true,
        attachmentUrl: cleanLink(o.attachmentUrl),
      };
    })
    .filter((n): n is Notice => n !== null)
    .slice(0, MAX_NOTICES);
}

/** Pinned first, then newest first. */
export const sortNotices = (list: Notice[]) =>
  [...list].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date));

export const DEFAULT_NOTICES: Notice[] = normalizeNotices(NOTICES);

export async function getNotices(): Promise<Notice[]> {
  try {
    let raw: string;
    if (blobEnabled()) {
      const result = await get(NOTICES_BLOB, { access: blobAccess(), useCache: false, ...auth() });
      if (!result || result.statusCode !== 200) return sortNotices(DEFAULT_NOTICES);
      raw = await new Response(result.stream).text();
    } else {
      raw = await fs.readFile(LOCAL_FILE, "utf8");
    }
    return sortNotices(normalizeNotices(JSON.parse(raw).notices));
  } catch {
    return sortNotices(DEFAULT_NOTICES); // not saved yet
  }
}

export async function saveNotices(input: unknown): Promise<Notice[]> {
  const notices = sortNotices(normalizeNotices(input));
  const json = JSON.stringify({ notices });

  if (blobEnabled()) {
    await put(NOTICES_BLOB, json, {
      access: blobAccess(),
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
      ...auth(),
    });
    return notices;
  }
  if (process.env.VERCEL) {
    throw new UploadError("Storage is not connected, so notices cannot be saved.");
  }
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, json);
  return notices;
}
