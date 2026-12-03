import { NextRequest, NextResponse } from "next/server";
import {
  addHighlight,
  addHighlightFromUrl,
  isAdmin,
  listHighlights,
  removeHighlight,
  UploadError,
  MAX_UPLOAD_BYTES,
} from "@/lib/highlights";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

// Public: list highlight images for the homepage slider
export async function GET() {
  try {
    return NextResponse.json(await listHighlights(), { headers: noStore });
  } catch (err) {
    console.error("highlights GET failed:", err);
    return NextResponse.json([], { status: 200, headers: noStore });
  }
}

// Admin: upload one image (multipart field "file")
export async function POST(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-token"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Add from a link: JSON body { url }
    if (req.headers.get("content-type")?.includes("application/json")) {
      const body = await req.json().catch(() => ({}));
      if (typeof body?.url !== "string" || !body.url.trim()) {
        return NextResponse.json({ error: "Please paste an image link." }, { status: 400 });
      }
      const item = await addHighlightFromUrl(body.url);
      return NextResponse.json(item, { status: 201 });
    }

    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Only image files are allowed." }, { status: 400 });
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ error: "Image is too large (max 4 MB)." }, { status: 413 });
    }

    const item = await addHighlight(Buffer.from(await file.arrayBuffer()));
    return NextResponse.json(item, { status: 201 });
  } catch (err) {
    if (err instanceof UploadError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error("highlights POST failed:", err);
    // Admin-only endpoint: include the cause so problems can be diagnosed from the panel.
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Upload failed: ${detail}` }, { status: 500 });
  }
}

// Admin: delete by id (?id=...)
export async function DELETE(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-token"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id") ?? "";
  try {
    await removeHighlight(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof UploadError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error("highlights DELETE failed:", err);
    return NextResponse.json({ error: "Delete failed." }, { status: 500 });
  }
}
