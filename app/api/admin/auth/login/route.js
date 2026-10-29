import { NextResponse } from "next/server";
import { verifyCredentials, createSessionToken, COOKIE_NAME, SESSION_DURATION_MS } from "@/lib/adminAuth";

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const isValid = verifyCredentials(username.trim(), password);

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid username or password. Please try again." },
        { status: 401 }
      );
    }

    const token = createSessionToken(username.trim());
    const response = NextResponse.json({
      success: true,
      message: "Authentication successful.",
      user: { username: username.trim() },
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: Math.floor(SESSION_DURATION_MS / 1000),
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("[ADMIN LOGIN ERROR]", error);
    return NextResponse.json(
      { error: "Internal server error during authentication." },
      { status: 500 }
    );
  }
}
