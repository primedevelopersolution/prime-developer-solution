import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { getPostById, updatePost, deletePost } from "@/lib/blogStorage";

export async function GET(request, { params }) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true, post });
}

export async function PUT(request, { params }) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const updated = await updatePost(id, body);

    return NextResponse.json({
      success: true,
      message: "Post updated successfully.",
      post: updated,
    });
  } catch (error) {
    console.error("[ADMIN POST PUT ERROR]", error);
    return NextResponse.json(
      { error: error.message || "Failed to update post." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const { id } = await params;

  try {
    const success = await deletePost(id);
    if (!success) {
      return NextResponse.json({ error: "Post not found or already deleted." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "Post deleted successfully.",
    });
  } catch (error) {
    console.error("[ADMIN POST DELETE ERROR]", error);
    return NextResponse.json(
      { error: "Failed to delete post." },
      { status: 500 }
    );
  }
}
