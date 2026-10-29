import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { getAllPosts, createPost, getBlogStats } from "@/lib/blogStorage";

export async function GET(request) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "all";
  const category = searchParams.get("category") || "all";
  const search = searchParams.get("search") || "";

  try {
    const posts = await getAllPosts({
      includeDrafts: true,
      includeScheduled: true,
      status,
      category,
      search,
    });

    const stats = await getBlogStats();

    return NextResponse.json({
      success: true,
      posts,
      stats,
    });
  } catch (error) {
    console.error("[ADMIN POSTS GET ERROR]", error);
    return NextResponse.json(
      { error: "Failed to retrieve blog posts." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (!body.title || !body.title.trim()) {
      return NextResponse.json(
        { error: "Post title is required." },
        { status: 400 }
      );
    }

    const newPost = await createPost(body);

    return NextResponse.json({
      success: true,
      message: "Post created successfully.",
      post: newPost,
    });
  } catch (error) {
    console.error("[ADMIN POSTS POST ERROR]", error);
    return NextResponse.json(
      { error: error.message || "Failed to create post." },
      { status: 500 }
    );
  }
}
