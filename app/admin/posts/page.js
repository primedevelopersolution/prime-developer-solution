"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./../admin.module.css";
import {
  IconSearch,
  IconClock,
  IconCheckCircle,
  IconAlertCircle,
  IconPlus,
  IconEdit,
  IconTrash,
  IconExternalLink,
} from "@/components/admin/AdminIcons";

export default function AdminPostsListPage() {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/posts");
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts || []);

        // Extract unique categories
        const cats = Array.from(
          new Set((data.posts || []).map((p) => p.category).filter(Boolean))
        );
        setCategories(cats);
      }
    } catch (err) {
      console.error("Failed to load posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setPosts(posts.filter((p) => p.id !== id));
        showToast("Blog post deleted from JSON store.");
      } else {
        alert("Failed to delete post.");
      }
    } catch {
      alert("Error occurred while deleting.");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  // Filter calculations
  const totalAll = posts.length;
  const totalPublished = posts.filter((p) => p.status === "published").length;
  const totalScheduled = posts.filter((p) => p.status === "scheduled").length;
  const totalDrafts = posts.filter((p) => p.status === "draft").length;

  const filteredPosts = posts.filter((post) => {
    // Tab filter
    if (activeTab === "published" && post.status !== "published") return false;
    if (activeTab === "scheduled" && post.status !== "scheduled") return false;
    if (activeTab === "draft" && post.status !== "draft") return false;

    // Category filter
    if (selectedCategory !== "all" && post.category !== selectedCategory) return false;

    // Search query
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchTitle = post.title?.toLowerCase().includes(q);
      const matchSlug = post.slug?.toLowerCase().includes(q);
      const matchAuthor = post.author?.toLowerCase().includes(q);
      const matchContent = post.content?.toLowerCase().includes(q);
      if (!matchTitle && !matchSlug && !matchAuthor && !matchContent) return false;
    }

    return true;
  });

  return (
    <div>
      {/* Toast Notification */}
      {toastMessage && (
        <div className={styles.toast}>
          <IconCheckCircle size={16} color="var(--color-success)" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10000,
            padding: "1rem",
          }}
        >
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              borderRadius: "var(--radius-lg)",
              padding: "clamp(1.25rem, 4vw, 2rem)",
              maxWidth: "460px",
              width: "100%",
              boxShadow: "var(--shadow-xl)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem", color: "var(--text-heading)" }}>
              Confirm Deletion
            </h3>
            <p style={{ color: "var(--text-body)", fontSize: "0.9rem", marginBottom: "1.5rem", lineHeight: 1.5 }}>
              Are you sure you want to permanently delete this blog post from <code>data/blogs.json</code>? This action cannot be reversed.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="btn btn-secondary btn-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteId)}
                disabled={deleting}
                className="btn btn-sm"
                style={{
                  backgroundColor: "var(--color-error)",
                  color: "#ffffff",
                  border: "none",
                }}
              >
                {deleting ? "Deleting..." : "Delete Permanently"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Blog Publications</h1>
          <p className={styles.pageSubtitle}>
            Manage, filter, schedule, and maintain all website articles.
          </p>
        </div>

        <div className={styles.headerActions}>
          <Link
            href="/admin/posts/new"
            className="btn btn-primary btn-sm"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          >
            <IconPlus size={14} color="#ffffff" />
            <span>Add New Post</span>
          </Link>
        </div>
      </div>

      <div className={styles.cardBox}>
        {/* Status Filter Tabs */}
        <div className={styles.cardHeader}>
          <div className={styles.filterTabs}>
            <button
              onClick={() => setActiveTab("all")}
              className={`${styles.filterTab} ${activeTab === "all" ? styles.filterTabActive : ""}`}
            >
              All <span className={styles.sidebarBadge}>{totalAll}</span>
            </button>
            <button
              onClick={() => setActiveTab("published")}
              className={`${styles.filterTab} ${activeTab === "published" ? styles.filterTabActive : ""}`}
            >
              Published <span className={styles.sidebarBadge}>{totalPublished}</span>
            </button>
            <button
              onClick={() => setActiveTab("scheduled")}
              className={`${styles.filterTab} ${activeTab === "scheduled" ? styles.filterTabActive : ""}`}
            >
              Scheduled <span className={styles.sidebarBadge}>{totalScheduled}</span>
            </button>
            <button
              onClick={() => setActiveTab("draft")}
              className={`${styles.filterTab} ${activeTab === "draft" ? styles.filterTabActive : ""}`}
            >
              Drafts <span className={styles.sidebarBadge}>{totalDrafts}</span>
            </button>
          </div>
        </div>

        {/* Search & Category Filter Row */}
        <div className={styles.tableFilterRow}>
          <div className={styles.searchBox}>
            <IconSearch size={15} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search by title, slug, content..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "0.85rem" }}
              >
                ✕
              </button>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={styles.categorySelect}
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
            Loading blog posts from JSON store...
          </div>
        ) : filteredPosts.length === 0 ? (
          <div style={{ padding: "3rem", textAlign: "center" }}>
            <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
              No posts matched your active filter or search criteria.
            </p>
            <button
              onClick={() => {
                setActiveTab("all");
                setSearch("");
                setSelectedCategory("all");
              }}
              className="btn btn-secondary btn-sm"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={styles.tableResponsiveWrapper}>
            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th style={{ width: "40%" }}>Post Title & Permalink</th>
                  <th>Status</th>
                  <th>Category</th>
                  <th>Author</th>
                  <th>Publish Date</th>
                  <th>SEO Health</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((post) => {
                  const hasMeta = post.seo?.metaTitle && post.seo?.metaDescription;
                  const isScheduled = post.status === "scheduled";

                  return (
                    <tr key={post.id}>
                      <td>
                        <Link href={`/admin/posts/edit/${post.id}`} className={styles.postTitleCell}>
                          {post.title}
                        </Link>
                        <span className={styles.postSlugText}>/blog/{post.slug}</span>
                      </td>

                      <td>
                        {post.status === "published" && (
                          <span className={styles.badgePublished}>Published</span>
                        )}
                        {post.status === "scheduled" && (
                          <span className={styles.badgeScheduled}>
                            <IconClock size={12} />
                            <span>Scheduled</span>
                          </span>
                        )}
                        {post.status === "draft" && (
                          <span className={styles.badgeDraft}>Draft</span>
                        )}
                      </td>

                      <td>
                        <span className="badge badge-cyan" style={{ fontSize: "0.725rem", margin: 0 }}>
                          {post.category || "General"}
                        </span>
                      </td>

                      <td style={{ fontSize: "0.8rem", color: "var(--text-body)" }}>
                        {post.author || "Technical Team"}
                      </td>

                      <td>
                        {isScheduled && post.scheduledAt ? (
                          <div style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600 }}>
                            <div>{new Date(post.scheduledAt).toLocaleDateString()}</div>
                            <div style={{ fontSize: "0.725rem", color: "var(--text-muted)" }}>
                              {new Date(post.scheduledAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </div>
                          </div>
                        ) : (
                          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                            {post.date || (post.publishedAt ? post.publishedAt.split("T")[0] : "-")}
                          </div>
                        )}
                      </td>

                      <td>
                        {hasMeta ? (
                          <span
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              color: "var(--color-success)",
                              backgroundColor: "var(--color-success-bg)",
                              padding: "0.2rem 0.5rem",
                              borderRadius: "var(--radius-sm)",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.25rem",
                            }}
                          >
                            <IconCheckCircle size={11} color="var(--color-success)" />
                            <span>Optimized</span>
                          </span>
                        ) : (
                          <span
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              color: "var(--color-warning)",
                              backgroundColor: "var(--color-warning-bg)",
                              padding: "0.2rem 0.5rem",
                              borderRadius: "var(--radius-sm)",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.25rem",
                            }}
                          >
                            <IconAlertCircle size={11} color="var(--color-warning)" />
                            <span>Basic</span>
                          </span>
                        )}
                      </td>

                      <td style={{ textAlign: "right" }}>
                        <div className={styles.tableActions}>
                          <Link
                            href={`/admin/posts/edit/${post.id}`}
                            className={`${styles.actionBtnBase} ${styles.actionBtnEdit}`}
                            title="Edit publication"
                          >
                            <IconEdit size={12} />
                            <span>Edit</span>
                          </Link>

                          {post.status === "published" && (
                            <Link
                              href={`/blog/${post.slug}`}
                              target="_blank"
                              className={`${styles.actionBtnBase} ${styles.actionBtnView}`}
                              title="View live post"
                            >
                              <IconExternalLink size={12} />
                              <span>View</span>
                            </Link>
                          )}

                          <button
                            type="button"
                            onClick={() => setDeleteId(post.id)}
                            className={`${styles.actionBtnBase} ${styles.actionBtnDelete}`}
                            title="Delete permanently"
                          >
                            <IconTrash size={12} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
