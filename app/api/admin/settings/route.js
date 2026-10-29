import { NextResponse } from "next/server";
import { getAdminSession, getAdminConfig, updateAdminConfig, hashPassword, verifyCredentials } from "@/lib/adminAuth";

export async function GET(request) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const config = getAdminConfig();

  return NextResponse.json({
    success: true,
    settings: {
      username: config.username,
      displayName: config.displayName,
      email: config.email,
      updatedAt: config.updatedAt,
    },
  });
}

export async function POST(request) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { currentPassword, newUsername, newPassword, displayName, email } = body;

    const currentConfig = getAdminConfig();

    // If changing password or username, require current password
    if (newPassword || newUsername) {
      if (!currentPassword) {
        return NextResponse.json(
          { error: "Current password is required to update security credentials." },
          { status: 400 }
        );
      }
      if (!verifyCredentials(currentConfig.username, currentPassword)) {
        return NextResponse.json(
          { error: "Incorrect current password." },
          { status: 400 }
        );
      }
    }

    const updates = {};
    if (displayName) updates.displayName = displayName.trim();
    if (email) updates.email = email.trim();
    if (newUsername && newUsername.trim()) updates.username = newUsername.trim();
    if (newPassword && newPassword.length >= 6) {
      updates.passwordHash = hashPassword(newPassword);
    } else if (newPassword && newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const updated = updateAdminConfig(updates);

    return NextResponse.json({
      success: true,
      message: "Settings updated successfully.",
      settings: {
        username: updated.username,
        displayName: updated.displayName,
        email: updated.email,
      },
    });
  } catch (error) {
    console.error("[ADMIN SETTINGS ERROR]", error);
    return NextResponse.json(
      { error: "Failed to update settings: " + error.message },
      { status: 500 }
    );
  }
}
