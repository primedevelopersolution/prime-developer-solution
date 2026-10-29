import { NextResponse } from "next/server";
import { getAdminSession, getAdminConfig } from "@/lib/adminAuth";

export async function GET(request) {
  const session = await getAdminSession(request);

  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const config = getAdminConfig();

  return NextResponse.json({
    authenticated: true,
    user: {
      username: session.username,
      displayName: config.displayName || "Administrator",
      email: config.email,
    },
  });
}
