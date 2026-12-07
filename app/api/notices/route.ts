import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_NOTICES, getNotices, saveNotices } from "@/lib/notices";
import { isAdmin, UploadError } from "@/lib/highlights";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

// Public: all notices (pinned first, newest first)
export async function GET() {
  try {
    return NextResponse.json({ notices: await getNotices() }, { headers: noStore });
  } catch (err) {
    console.error("notices GET failed:", err);
    return NextResponse.json({ notices: DEFAULT_NOTICES }, { headers: noStore });
  }
}

// Admin: replace all notices. Body: { notices: Notice[] }
export async function PUT(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-token"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    const notices = await saveNotices(body?.notices);
    return NextResponse.json({ notices });
  } catch (err) {
    if (err instanceof UploadError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error("notices PUT failed:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Could not save: ${detail}` }, { status: 500 });
  }
}
