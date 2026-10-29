import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getAdminSession } from "@/lib/adminAuth";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

function ensureUploadsDir() {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

export async function POST(request) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    const { url } = await request.json();

    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "Valid image URL is required." }, { status: 400 });
    }

    ensureUploadsDir();

    const response = await fetch(url);
    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to download image from URL. Status: ${response.statusText}` },
        { status: 400 }
      );
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Determine extension from content-type or URL
    const contentType = response.headers.get("content-type") || "";
    let ext = "";
    if (contentType.includes("jpeg") || contentType.includes("jpg")) ext = ".jpg";
    else if (contentType.includes("png")) ext = ".png";
    else if (contentType.includes("webp")) ext = ".webp";
    else if (contentType.includes("svg")) ext = ".svg";
    else if (contentType.includes("gif")) ext = ".gif";
    else if (contentType.includes("avif")) ext = ".avif";
    else {
      try {
        const parsed = new URL(url);
        ext = path.extname(parsed.pathname) || ".jpg";
      } catch {
        ext = ".jpg";
      }
    }

    const safeName = `imported-${Date.now()}${ext}`;
    const destinationPath = path.join(UPLOADS_DIR, safeName);

    await fs.promises.writeFile(destinationPath, buffer);

    return NextResponse.json({
      success: true,
      message: "Image imported successfully.",
      file: {
        name: safeName,
        url: `/uploads/${safeName}`,
        size: buffer.length,
        ext,
      },
    });
  } catch (error) {
    console.error("[MEDIA IMPORT URL ERROR]", error);
    return NextResponse.json(
      { error: "Failed to import image: " + error.message },
      { status: 500 }
    );
  }
}
