"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./admin.module.css";
import { IconArrowRight } from "@/components/Icons";
import {
  IconFileText,
  IconSend,
  IconClock,
  IconEdit,
  IconExternalLink,
  IconImage,
  IconCheckCircle,
  IconAlertCircle,
  IconUploadCloud,
  IconPlus,
} from "@/components/admin/AdminIcons";

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    scheduled: 0,
    drafts: 0,
  });
  const [mediaCount, setMediaCount] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const [postsRes, mediaRes] = await Promise.all([
          fetch("/api/admin/posts"),
          fetch("/api/admin/media"),
        ]);

        if (postsRes.ok) {
          const postsData = await postsRes.json();
          setPosts(postsData.posts || []);
          if (postsData.stats) {
            setStats(postsData.stats);
          }
        }

        if (mediaRes.ok) {
          const mediaData = await mediaRes.json();
          setMediaCount(mediaData.total || 0);
        }
      } catch (err) {
        console.error("Dashboard data load error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const scheduledPosts = posts.filter(
    (p) => p.status === "scheduled" && p.scheduledAt && new Date(p.scheduledAt) > new Date()
  );

  return (
    <div>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSubtitle}>
            Editorial overview, publication schedules, and content performance.
          </p>
        </div>

        <div className={styles.headerActions}>
          <Link
            href="/admin/posts/new"
            className="btn btn-primary btn-sm"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          >
            <IconPlus size={14} color="#ffffff" />
            <span>Create Blog Post</span>
          </Link>
          <Link
            href="/admin/media"
            className="btn btn-secondary btn-sm"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          >
            <IconUploadCloud size={14} />
            <span>Upload Media</span>
          </Link>
        </div>
      </div>

      {/* Database-Free CMS Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #172536 0%, #0d1726 100%)",
          color: "#ffffff",
          borderRadius: "var(--radius-lg)",
          padding: "1.5rem 2rem",
          marginBottom: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          boxShadow: "var(--shadow-md)",
        }}
      >
        <div>
          <span
            style={{
              backgroundColor: "rgba(56, 189, 248, 0.15)",
              color: "#38bdf8",
              fontSize: "0.725rem",
              fontWeight: 700,
              padding: "0.2rem 0.6rem",
              borderRadius: "var(--radius-full)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Zero-Database Architecture
          </span>
          <h2 style={{ fontSize: "1.35rem", marginTop: "0.5rem", marginBottom: "0.25rem", color: "#ffffff" }}>
            High-Speed Flat File Publishing Engine
          </h2>
          <p style={{ fontSize: "0.875rem", color: "#cbd5e1", maxWidth: "680px", lineHeight: 1.6 }}>
            All blogs, scheduled releases, image URLs, and SEO metadata are stored in{" "}
            <code style={{ color: "#38bdf8", fontFamily: "var(--font-mono)" }}>data/blogs.json</code>.
            Fast, resilient, and 100% version-controlled.
          </p>
        </div>

        <Link
          href="/blog"
          target="_blank"
          style={{
            backgroundColor: "#ffffff",
            color: "#0878f9",
            fontWeight: 600,
            fontSize: "0.875rem",
            padding: "0.65rem 1.25rem",
            borderRadius: "var(--radius-md)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            whiteSpace: "nowrap",
          }}
        >
          <span>View Public Blog</span>
          <IconArrowRight size={14} />
        </Link>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIconBox} style={{ backgroundColor: "#0878F9" }}>
            <IconFileText size={22} color="#ffffff" />
          </div>
          <div>
            <div className={styles.statLabel}>Total Posts</div>
            <div className={styles.statValue}>{stats.total}</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconBox} style={{ backgroundColor: "#10B981" }}>
            <IconSend size={22} color="#ffffff" />
          </div>
          <div>
            <div className={styles.statLabel}>Live Published</div>
            <div className={styles.statValue}>{stats.published}</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconBox} style={{ backgroundColor: "#0284C7" }}>
            <IconClock size={22} color="#ffffff" />
          </div>
          <div>
            <div className={styles.statLabel}>Scheduled Posts</div>
            <div className={styles.statValue}>{scheduledPosts.length || stats.scheduled}</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconBox} style={{ backgroundColor: "#F59E0B" }}>
            <IconEdit size={22} color="#ffffff" />
          </div>
          <div>
            <div className={styles.statLabel}>Drafts</div>
            <div className={styles.statValue}>{stats.drafts}</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconBox} style={{ backgroundColor: "#06B6D4" }}>
            <IconImage size={22} color="#ffffff" />
          </div>
          <div>
            <div className={styles.statLabel}>Media Assets</div>
            <div className={styles.statValue}>{mediaCount}</div>
          </div>
        </div>
      </div>

      {/* Scheduled Posts Notice (if any) */}
      {scheduledPosts.length > 0 && (
        <div
          className={styles.cardBox}
          style={{
            borderLeft: "4px solid var(--color-cyan)",
            backgroundColor: "var(--bg-light-blue)",
          }}
        >
          <div className={styles.cardHeader} style={{ background: "transparent" }}>
            <h3 className={styles.cardTitle} style={{ color: "var(--text-heading)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <IconClock size={18} color="var(--color-primary)" />
              <span>Scheduled Posts Queue ({scheduledPosts.length})</span>
            </h3>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              These posts will automatically transition to published once their timestamp arrives.
            </span>
          </div>

          <div className={styles.tableResponsiveWrapper}>
            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th>Post Title</th>
                  <th>Category</th>
                  <th>Scheduled Go-Live Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {scheduledPosts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      <strong>{post.title}</strong>
                      <div className={styles.postSlugText}>/blog/{post.slug}</div>
                    </td>
                    <td>
                      <span className="badge badge-cyan" style={{ fontSize: "0.75rem" }}>
                        {post.category}
                      </span>
                    </td>
                    <td>
                      <span className={styles.badgeScheduled}>
                        <IconClock size={12} />
                        <span>{new Date(post.scheduledAt).toLocaleString()}</span>
                      </span>
                    </td>
                    <td>
                      <Link href={`/admin/posts/edit/${post.id}`} className={styles.actionBtnEdit}>
                        Edit Schedule
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recent Posts Table */}
      <div className={styles.cardBox}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Recent Blog Publications</h3>
          <Link href="/admin/posts" style={{ fontSize: "0.85rem", color: "var(--color-primary)", textDecoration: "none", fontWeight: 600 }}>
            View All ({posts.length}) →
          </Link>
        </div>

        {loading ? (
          <div style={{ padding: "2.5rem", textAlign: "center", color: "var(--text-muted)" }}>
            Loading blog posts...
          </div>
        ) : posts.length === 0 ? (
          <div style={{ padding: "3rem", textAlign: "center" }}>
            <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
              No blogs found in your JSON storage.
            </p>
            <Link href="/admin/posts/new" className="btn btn-primary btn-sm">
              Create Your First Post
            </Link>
          </div>
        ) : (
          <div className={styles.tableResponsiveWrapper}>
            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th style={{ width: "45%" }}>Title & Permalink</th>
                  <th>Status</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>SEO Meta</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.slice(0, 5).map((post) => (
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
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                      {post.date || (post.publishedAt ? post.publishedAt.split("T")[0] : "-")}
                    </td>
                    <td>
                      {post.seo?.metaTitle && post.seo?.metaDescription ? (
                        <span
                          style={{
                            color: "var(--color-success)",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                          }}
                        >
                          <IconCheckCircle size={13} color="var(--color-success)" />
                          <span>Complete</span>
                        </span>
                      ) : (
                        <span
                          style={{
                            color: "var(--color-warning)",
                            fontSize: "0.8rem",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                          }}
                        >
                          <IconAlertCircle size={13} color="var(--color-warning)" />
                          <span>Missing Meta</span>
                        </span>
                      )}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <div className={styles.tableActions}>
                        <Link
                          href={`/admin/posts/edit/${post.id}`}
                          className={`${styles.actionBtnBase} ${styles.actionBtnEdit}`}
                        >
                          <IconEdit size={12} />
                          <span>Edit</span>
                        </Link>
                        {post.status === "published" && (
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            className={`${styles.actionBtnBase} ${styles.actionBtnView}`}
                          >
                            <IconExternalLink size={12} />
                            <span>View</span>
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
