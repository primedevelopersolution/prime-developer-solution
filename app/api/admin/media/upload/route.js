import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getAdminSession } from "@/lib/adminAuth";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

function ensureUploadsDir() {
  try {
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
  } catch {
    // Read-only filesystem
  }
}

function sanitizeFileName(name) {
  const ext = path.extname(name);
  const base = path.basename(name, ext);
  const cleanBase = base
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  const cleanExt = ext.toLowerCase();
  const timestamp = Date.now();
  return `${cleanBase || "image"}-${timestamp}${cleanExt}`;
}

export async function POST(request) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    ensureUploadsDir();

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "No file provided in the upload request." },
        { status: 400 }
      );
    }

    const originalName = file.name || "uploaded-image.png";
    const safeName = sanitizeFileName(originalName);
    const destinationPath = path.join(UPLOADS_DIR, safeName);

    // Convert Web File stream to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Write file to public/uploads
    await fs.promises.writeFile(destinationPath, buffer);

    const publicUrl = `/uploads/${safeName}`;

    return NextResponse.json({
      success: true,
      message: "Image uploaded successfully.",
      file: {
        name: safeName,
        originalName,
        url: publicUrl,
        size: buffer.length,
        ext: path.extname(safeName),
      },
    });
  } catch (error) {
    console.error("[MEDIA UPLOAD ERROR]", error);
    return NextResponse.json(
      { error: "Failed to upload image: " + error.message },
      { status: 500 }
    );
  }
}
