"use client";

import { use, useState, useEffect } from "react";
import PostEditor from "@/components/admin/PostEditor";
import Link from "next/link";

export default function EditPostPage({ params }) {
  const { id } = use(params);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPost() {
      try {
        const res = await fetch(`/api/admin/posts/${id}`);
        if (!res.ok) {
          setError("Post not found or could not be loaded from JSON storage.");
          return;
        }
        const data = await res.json();
        setPost(data.post);
      } catch (err) {
        setError("Network error loading post: " + err.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      loadPost();
    }
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: "4rem", textAlign: "center", color: "var(--text-muted)" }}>
        Loading post data from JSON store...
      </div>
    );
  }

  if (error || !post) {
    return (
      <div style={{ padding: "3rem", textAlign: "center" }}>
        <h2 style={{ color: "var(--color-error)", marginBottom: "1rem" }}>Post Not Found</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
          {error || "We could not find the requested blog post in data/blogs.json."}
        </p>
        <Link href="/admin/posts" className="btn btn-primary btn-sm">
          ← Back to All Posts
        </Link>
      </div>
    );
  }

  return <PostEditor initialPost={post} isNew={false} />;
}
