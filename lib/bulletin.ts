import { put, get } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import { auth, blobAccess, useBlob as blobEnabled, UploadError } from "@/lib/highlights";

/**
 * One-line scrolling bulletin shown under the navbar.
 * Stored in Vercel Blob (settings/bulletin.json) on Vercel, or a local file in development.
 */

export const MAX_MESSAGES = 10;
export const MAX_MESSAGE_LENGTH = 200;

export const DEFAULT_MESSAGES = [
  "Admissions open for session 2026–27. Visit the school office or apply online.",
];

const BULLETIN_BLOB = "settings/bulletin.json";
const LOCAL_FILE = path.join(process.cwd(), "public", "uploads", "bulletin.json");

/** Trim, drop blanks, cap length and count. */
export function normalizeMessages(input: unknown): string[] {
  const list = Array.isArray(input) ? input : [];
  return list
    .filter((m): m is string => typeof m === "string")
    .map((m) => m.replace(/\s+/g, " ").trim().slice(0, MAX_MESSAGE_LENGTH))
    .filter(Boolean)
    .slice(0, MAX_MESSAGES);
}

export async function getBulletin(): Promise<string[]> {
  try {
    let raw: string;
    if (blobEnabled()) {
      const result = await get(BULLETIN_BLOB, { access: blobAccess(), useCache: false, ...auth() });
      if (!result || result.statusCode !== 200) return DEFAULT_MESSAGES;
      raw = await new Response(result.stream).text();
    } else {
      raw = await fs.readFile(LOCAL_FILE, "utf8");
    }
    return normalizeMessages(JSON.parse(raw).messages);
  } catch {
    return DEFAULT_MESSAGES; // not saved yet
  }
}

export async function saveBulletin(input: unknown): Promise<string[]> {
  const messages = normalizeMessages(input);
  const json = JSON.stringify({ messages });

  if (blobEnabled()) {
    await put(BULLETIN_BLOB, json, {
      access: blobAccess(),
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
      ...auth(),
    });
    return messages;
  }
  if (process.env.VERCEL) {
    throw new UploadError("Storage is not connected, so the bulletin cannot be saved.");
  }
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, json);
  return messages;
}
