import { NextRequest, NextResponse } from "next/server";
import { readHighlight } from "@/lib/highlights";

export const dynamic = "force-dynamic";

// Public: stream one homepage highlight from the private Blob store.
// Filenames are unique per upload, so browsers and the CDN can cache them for a long time.
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  try {
    const stream = await readHighlight(id);
    if (!stream) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return new Response(stream, {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("highlight image read failed:", err);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
