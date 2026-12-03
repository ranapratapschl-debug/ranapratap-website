import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_MESSAGES, getBulletin, saveBulletin } from "@/lib/bulletin";
import { isAdmin, UploadError } from "@/lib/highlights";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

// Public: bulletin messages for the scrolling bar under the navbar
export async function GET() {
  try {
    return NextResponse.json({ messages: await getBulletin() }, { headers: noStore });
  } catch (err) {
    console.error("bulletin GET failed:", err);
    return NextResponse.json({ messages: DEFAULT_MESSAGES }, { headers: noStore });
  }
}

// Admin: replace all messages. Body: { messages: string[] }
export async function PUT(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-token"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    const messages = await saveBulletin(body?.messages);
    return NextResponse.json({ messages });
  } catch (err) {
    if (err instanceof UploadError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error("bulletin PUT failed:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Could not save: ${detail}` }, { status: 500 });
  }
}
