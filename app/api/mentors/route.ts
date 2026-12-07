import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_MENTORS, getMentors, saveMentors } from "@/lib/mentors";
import { isAdmin, UploadError } from "@/lib/highlights";

export const dynamic = "force-dynamic";
export const maxDuration = 60; // downloading several photo links can take a while

const noStore = { "Cache-Control": "no-store" };

// Public: mentor cards for "From Mentor Desk"
export async function GET() {
  try {
    return NextResponse.json({ mentors: await getMentors() }, { headers: noStore });
  } catch (err) {
    console.error("mentors GET failed:", err);
    return NextResponse.json({ mentors: DEFAULT_MENTORS }, { headers: noStore });
  }
}

// Admin: replace all mentors. Body: { mentors: Mentor[] }
export async function PUT(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-token"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    return NextResponse.json({ mentors: await saveMentors(body?.mentors) });
  } catch (err) {
    if (err instanceof UploadError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error("mentors PUT failed:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Could not save: ${detail}` }, { status: 500 });
  }
}
