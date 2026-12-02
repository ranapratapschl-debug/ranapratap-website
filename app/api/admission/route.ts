import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "enquiries.json");

function readEnquiries() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return [];
  }
}

function saveEnquiries(enquiries: unknown[]) {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(enquiries, null, 2));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Basic server-side validation
    if (!body.studentName || !body.parentName || !body.contactNumber) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 }
      );
    }

    // Sanitize
    const enquiry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      studentName: String(body.studentName).substring(0, 100),
      dob: String(body.dob || "").substring(0, 20),
      gender: String(body.gender || "").substring(0, 10),
      applyingClass: String(body.applyingClass || "").substring(0, 50),
      parentName: String(body.parentName).substring(0, 100),
      contactNumber: String(body.contactNumber).substring(0, 15),
      whatsappNumber: String(body.whatsappNumber || "").substring(0, 15),
      email: String(body.email || "").substring(0, 100),
      previousSchool: String(body.previousSchool || "").substring(0, 100),
      address: String(body.address || "").substring(0, 300),
      message: String(body.message || "").substring(0, 500),
      status: "new",
    };

    const enquiries = readEnquiries();
    enquiries.push(enquiry);
    saveEnquiries(enquiries);

    return NextResponse.json({ success: true, id: enquiry.id });
  } catch (err) {
    console.error("Admission API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  // Simple admin check via query param (replace with proper auth in production)
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (token !== process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = readEnquiries();
  return NextResponse.json(enquiries);
}
