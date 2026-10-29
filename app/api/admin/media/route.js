import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getAdminSession } from "@/lib/adminAuth";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const IMAGES_DIR = path.join(process.cwd(), "public", "images");

function ensureUploadsDir() {
  try {
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
  } catch {
    // Read-only filesystem
  }
}

function scanDir(dirPath, publicPrefix) {
  if (!fs.existsSync(dirPath)) return [];
  try {
    const files = fs.readdirSync(dirPath);
    return files
      .filter((file) => !file.startsWith("."))
      .map((file) => {
        const fullPath = path.join(dirPath, file);
        const stats = fs.statSync(fullPath);
        if (stats.isDirectory()) return null;

        const ext = path.extname(file).toLowerCase();
        return {
          name: file,
          url: `${publicPrefix}/${file}`,
          path: fullPath,
          size: stats.size,
          mtime: stats.mtime,
          ext,
          deletable: publicPrefix === "/uploads",
        };
      })
      .filter(Boolean);
  } catch (error) {
    console.error(`[MEDIA SCAN ERROR] for ${dirPath}:`, error);
    return [];
  }
}

export async function GET(request) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  ensureUploadsDir();

  const uploadedFiles = scanDir(UPLOADS_DIR, "/uploads");
  const siteImages = scanDir(IMAGES_DIR, "/images");

  // Combine, sort by newest modified date first
  const allMedia = [...uploadedFiles, ...siteImages].sort(
    (a, b) => new Date(b.mtime) - new Date(a.mtime)
  );

  return NextResponse.json({
    success: true,
    media: allMedia,
    total: allMedia.length,
  });
}

export async function DELETE(request) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const fileName = searchParams.get("file");

    if (!fileName) {
      return NextResponse.json({ error: "File name is required." }, { status: 400 });
    }

    // Sanitize: allow only basename to prevent path traversal
    const safeName = path.basename(fileName);
    const filePath = path.join(UPLOADS_DIR, safeName);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "File not found in uploads." }, { status: 404 });
    }

    fs.unlinkSync(filePath);

    return NextResponse.json({
      success: true,
      message: `File '${safeName}' deleted successfully.`,
    });
  } catch (error) {
    console.error("[MEDIA DELETE ERROR]", error);
    return NextResponse.json(
      { error: "Failed to delete media file." },
      { status: 500 }
    );
  }
}
