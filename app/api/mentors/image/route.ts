import { NextRequest, NextResponse } from "next/server";
import { readMentorPhoto } from "@/lib/mentors";

export const dynamic = "force-dynamic";

// Public: stream one mentor photo from the private Blob store (filenames are unique, so cache long).
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  try {
    const stream = await readMentorPhoto(id);
    if (!stream) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return new Response(stream, {
      headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch (err) {
    console.error("mentor photo read failed:", err);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
