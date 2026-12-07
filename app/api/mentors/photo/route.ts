import { NextRequest, NextResponse } from "next/server";
import { storeMentorPhoto } from "@/lib/mentors";
import { isAdmin, UploadError, MAX_UPLOAD_BYTES } from "@/lib/highlights";

export const dynamic = "force-dynamic";

// Admin: upload a mentor photo from the device (multipart field "file"). Returns { url }.
// The URL is saved with the mentor when the admin clicks "Save changes".
export async function POST(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-token"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const file = (await req.formData()).get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Only image files are allowed." }, { status: 400 });
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ error: "Image is too large (max 4 MB)." }, { status: 413 });
    }
    const url = await storeMentorPhoto(Buffer.from(await file.arrayBuffer()));
    return NextResponse.json({ url }, { status: 201 });
  } catch (err) {
    if (err instanceof UploadError) return NextResponse.json({ error: err.message }, { status: 400 });
    console.error("mentor photo upload failed:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Upload failed: ${detail}` }, { status: 500 });
  }
}
