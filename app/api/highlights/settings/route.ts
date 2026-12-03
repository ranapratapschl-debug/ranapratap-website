import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_SLIDER_SETTINGS,
  getSliderSettings,
  isAdmin,
  saveSliderSettings,
  UploadError,
} from "@/lib/highlights";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

// Public: homepage slider settings (auto change on/off, seconds per image)
export async function GET() {
  try {
    return NextResponse.json(await getSliderSettings(), { headers: noStore });
  } catch (err) {
    console.error("slider settings GET failed:", err);
    return NextResponse.json(DEFAULT_SLIDER_SETTINGS, { headers: noStore });
  }
}

// Admin: save settings. Body: { autoplay: boolean, intervalSeconds: number }
export async function PUT(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-token"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const saved = await saveSliderSettings(await req.json().catch(() => ({})));
    return NextResponse.json(saved);
  } catch (err) {
    if (err instanceof UploadError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error("slider settings PUT failed:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Could not save settings: ${detail}` }, { status: 500 });
  }
}
