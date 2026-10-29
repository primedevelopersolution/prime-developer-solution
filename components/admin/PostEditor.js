"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import styles from "./../../app/admin/admin.module.css";
import BlogContentRenderer from "@/components/BlogContentRenderer";
import {
  IconCheckCircle,
  IconAlertCircle,
  IconClock,
  IconSend,
  IconImage,
  IconUploadCloud,
  IconLink,
  IconCode,
  IconEye,
  IconEdit,
  IconQuote,
  IconList,
  IconListOrdered,
  IconTable,
  IconCheckSquare,
  IconColumns,
  IconAlignLeft,
  IconAlignCenter,
  IconAlignRight,
} from "@/components/admin/AdminIcons";

export default function PostEditor({ initialPost = null, isNew = false }) {
  const router = useRouter();
  const contentTextareaRef = useRef(null);

  // Core Post Fields
  const [title, setTitle] = useState(initialPost?.title || "");
  const [slug, setSlug] = useState(initialPost?.slug || "");
  const [editingSlug, setEditingSlug] = useState(false);
  const [manualSlug, setManualSlug] = useState(Boolean(initialPost?.slug));
  const [content, setContent] = useState(initialPost?.content || "");
  const [summary, setSummary] = useState(initialPost?.summary || "");
  const [category, setCategory] = useState(initialPost?.category || "Web Development");
  const [customCategory, setCustomCategory] = useState("");
  const [tags, setTags] = useState(
    Array.isArray(initialPost?.tags) ? initialPost.tags.join(", ") : initialPost?.tags || ""
  );
  const [author, setAuthor] = useState(
    initialPost?.author || "Prime Developer Solution Technical Team"
  );
  const [image, setImage] = useState(initialPost?.image || "");
  const [imageAlt, setImageAlt] = useState(initialPost?.imageAlt || "");

  // Status & Scheduling
  const [status, setStatus] = useState(initialPost?.status || "published");
  const [scheduledAt, setScheduledAt] = useState(
    initialPost?.scheduledAt
      ? new Date(initialPost.scheduledAt).toISOString().slice(0, 16)
      : new Date(Date.now() + 86400000).toISOString().slice(0, 16)
  );

  // SEO Fields
  const [metaTitle, setMetaTitle] = useState(initialPost?.seo?.metaTitle || initialPost?.title || "");
  const [metaDescription, setMetaDescription] = useState(
    initialPost?.seo?.metaDescription || initialPost?.summary || ""
  );
  const [metaKeywords, setMetaKeywords] = useState(initialPost?.seo?.metaKeywords || "");
  const [canonicalUrl, setCanonicalUrl] = useState(initialPost?.seo?.canonicalUrl || "");
  const [ogImage, setOgImage] = useState(initialPost?.seo?.ogImage || initialPost?.image || "");
  const [noIndex, setNoIndex] = useState(Boolean(initialPost?.seo?.noIndex));

  // Editor View Mode: 'split' | 'write' | 'preview'
  const [viewMode, setViewMode] = useState("split");
  const [serpView, setSerpView] = useState("desktop");

  // Media Modal
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [mediaTarget, setMediaTarget] = useState("content");
  const [mediaList, setMediaList] = useState([]);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [importUrl, setImportUrl] = useState("");
  const [importingUrl, setImportingUrl] = useState(false);

  // Custom Table Modal
  const [showTableModal, setShowTableModal] = useState(false);
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);

  // Form State
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4000);
  };

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    if (!manualSlug) {
      setSlug(generateSlug(val));
    }
    if (!metaTitle || metaTitle === title) {
      setMetaTitle(val ? `${val} | Prime Developer Solution` : "");
    }
  };

  const handleSummaryChange = (e) => {
    const val = e.target.value;
    setSummary(val);
    if (!metaDescription || metaDescription === summary) {
      setMetaDescription(val);
    }
  };

  const insertTextAtCursor = (prefix, suffix = "", defaultText = "") => {
    const textarea = contentTextareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = textarea.value.substring(start, end) || defaultText;

    const replacement = `${prefix}${selected}${suffix}`;
    const newContent =
      textarea.value.substring(0, start) +
      replacement +
      textarea.value.substring(end);

    setContent(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selected.length
      );
    }, 0);
  };

  // Heading helper (applies H1 to H6 cleanly)
  const applyHeading = (level) => {
    if (level === "p") {
      insertTextAtCursor("\n\n", "\n\n", "Paragraph text");
      return;
    }
    const hashes = "#".repeat(Number(level));
    insertTextAtCursor(`\n\n${hashes} `, "\n\n", `Heading ${level}`);
  };

  // Insert Table generator
  const insertGeneratedTable = () => {
    const headers = [];
    const separators = [];
    for (let c = 1; c <= tableCols; c++) {
      headers.push(`Header ${c}`);
      separators.push("---");
    }

    const headerLine = `| ${headers.join(" | ")} |`;
    const sepLine = `| ${separators.join(" | ")} |`;

    const rowLines = [];
    for (let r = 1; r <= tableRows; r++) {
      const cells = [];
      for (let c = 1; c <= tableCols; c++) {
        cells.push(`Row ${r} Col ${c}`);
      }
      rowLines.push(`| ${cells.join(" | ")} |`);
    }

    const tableMarkdown = `\n\n${headerLine}\n${sepLine}\n${rowLines.join("\n")}\n\n`;
    insertTextAtCursor(tableMarkdown);
    setShowTableModal(false);
  };

  // Pre-built Content Layout Templates
  const insertLayoutTemplate = (templateType) => {
    switch (templateType) {
      case "summary":
        insertTextAtCursor(
          `\n\n> [!NOTE]\n> **Executive Summary:** This guide breaks down essential technical foundations, architectural best practices, and actionable execution checklists for modern web platforms.\n\n`
        );
        break;

      case "comparison":
        insertTextAtCursor(
          `\n\n### Technical Comparison\n\n| Capability | Traditional Architecture | Modern Next.js SSR |\n| :--- | :--- | :--- |\n| **Page Speed & TTFB** | 2.5s – 4.5s (sluggish database calls) | Sub-800ms edge cache rendering |\n| **Core Web Vitals** | High CLS & INP latency | 95+ Mobile Lighthouse standard |\n| **Security Footprint** | Vulnerable to SQLi & plugin bugs | Static edge runtime (zero database) |\n| **Maintenance Cost** | High ongoing database patches | Zero database maintenance |\n\n`
        );
        break;

      case "step-guide":
        insertTextAtCursor(
          `\n\n### Implementation Roadmap\n\n#### Step 1: Pre-Audit & Discovery Baseline\nBegin by running full crawl diagnostics to benchmark your indexation depth, TTFB, and redirect paths.\n\n#### Step 2: Architecture Execution & Schema Integration\nDeploy JSON-LD structured data and optimize asset bundles to pass Core Web Vitals.\n\n#### Step 3: Verification & Search Console Submission\nVerify canonical protocols and submit dynamic sitemaps for immediate Google bot indexing.\n\n`
        );
        break;

      case "checklist":
        insertTextAtCursor(
          `\n\n### Technical Pre-Flight Checklist\n\n- [x] Canonical self-referencing tags verified\n- [x] Dynamic XML sitemap validated\n- [x] Robots.txt crawl directives hygiene\n- [ ] Mobile Core Web Vitals LCP < 1.2s\n- [ ] Schema.org BlogPosting structured data verified\n\n`
        );
        break;

      case "faq":
        insertTextAtCursor(
          `\n\n### Frequently Asked Questions\n\n<details>\n<summary>Why is flat JSON storage superior for this website architecture?</summary>\nBy eliminating external SQL/NoSQL databases, page load latency drops to sub-second speeds, zero database connection limits exist, and security attack vectors like SQL injection are eliminated completely.\n</details>\n\n<details>\n<summary>How does scheduled blog publishing function?</summary>\nPosts configured with a future release timestamp remain private until that exact minute passes, at which point the engine automatically activates them in the public blog and sitemap.\n</details>\n\n`
        );
        break;

      case "cta":
        insertTextAtCursor(
          `\n\n> [!TIP]\n> **Need Professional Implementation Support?**\n> Prime Developer Solution engineers high-performance web applications and technical SEO frameworks. Reach our engineering team for end-to-end guidance.\n\n[Button: Discuss Your Requirements](/contact)\n\n`
        );
        break;

      default:
        break;
    }
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const readTimeEstimate = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

  const openMediaModal = async (target = "content") => {
    setMediaTarget(target);
    setShowMediaModal(true);
    setLoadingMedia(true);
    try {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        const data = await res.json();
        setMediaList(data.media || []);
      }
    } catch (err) {
      console.error("Error loading media:", err);
    } finally {
      setLoadingMedia(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingMedia(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.error || "Failed to upload image.");
        return;
      }

      const uploadedUrl = data.file.url;
      handleSelectImage(uploadedUrl, file.name);
      openMediaModal(mediaTarget);
      showToast(`Uploaded: ${data.file.name}`);
    } catch (err) {
      alert("Network error during file upload: " + err.message);
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleImportUrl = async () => {
    if (!importUrl || !importUrl.trim()) return;

    setImportingUrl(true);
    try {
      const res = await fetch("/api/admin/media/import-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: importUrl.trim() }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.error || "Failed to import image from URL.");
        return;
      }

      handleSelectImage(data.file.url, data.file.name);
      setImportUrl("");
      openMediaModal(mediaTarget);
      showToast("Image imported successfully.");
    } catch (err) {
      alert("Error importing image: " + err.message);
    } finally {
      setImportingUrl(false);
    }
  };

  const handleSelectImage = (url, altHint = "") => {
    if (mediaTarget === "featuredImage") {
      setImage(url);
      if (!imageAlt && altHint) setImageAlt(altHint);
      if (!ogImage) setOgImage(url);
    } else if (mediaTarget === "ogImage") {
      setOgImage(url);
    } else {
      insertTextAtCursor(`\n\n![${altHint || "Image description"}](${url})\n\n`);
    }
    setShowMediaModal(false);
  };

  // SEO Health Checks
  const titleLen = (metaTitle || title).length;
  const descLen = (metaDescription || summary).length;
  const isTitleGood = titleLen >= 45 && titleLen <= 65;
  const isDescGood = descLen >= 120 && descLen <= 165;
  const hasImage = Boolean(image);
  const hasHeadings =
    content.includes("# ") ||
    content.includes("## ") ||
    content.includes("### ") ||
    content.includes("#### ");
  const hasContentLen = wordCount >= 300;

  let seoPassedCount = 0;
  if (isTitleGood) seoPassedCount++;
  if (isDescGood) seoPassedCount++;
  if (hasImage) seoPassedCount++;
  if (hasHeadings) seoPassedCount++;
  if (hasContentLen) seoPassedCount++;

  const handleSave = async (forceStatus = null) => {
    const finalStatus = forceStatus || status;
    setErrorMessage("");

    if (!title.trim()) {
      setErrorMessage("Please enter a blog post title.");
      return;
    }

    if (!content.trim()) {
      setErrorMessage("Please add some content to your blog post.");
      return;
    }

    setSaving(true);

    const postPayload = {
      title: title.trim(),
      slug: slug.trim() || generateSlug(title),
      summary: summary.trim(),
      content: content.trim(),
      category: category === "custom" && customCategory ? customCategory.trim() : category,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      author: author.trim() || "Prime Developer Solution Technical Team",
      image: image.trim(),
      imageAlt: imageAlt.trim() || `${title} - Prime Developer Solution`,
      status: finalStatus,
      scheduledAt: finalStatus === "scheduled" ? new Date(scheduledAt).toISOString() : null,
      seo: {
        metaTitle: metaTitle.trim() || `${title} | Prime Developer Solution`,
        metaDescription: metaDescription.trim() || summary.trim(),
        metaKeywords: metaKeywords.trim(),
        canonicalUrl: canonicalUrl.trim() || `/blog/${slug || generateSlug(title)}`,
        ogImage: ogImage.trim() || image.trim() || "/prime-developer-solution-logo.png",
        noIndex,
      },
    };

    try {
      let res;
      if (isNew) {
        res = await fetch("/api/admin/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(postPayload),
        });
      } else {
        res = await fetch(`/api/admin/posts/${initialPost.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(postPayload),
        });
      }

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "Failed to save blog post.");
        setSaving(false);
        return;
      }

      setStatus(finalStatus);
      showToast(
        finalStatus === "scheduled"
          ? `Blog scheduled for ${new Date(scheduledAt).toLocaleString()}`
          : finalStatus === "published"
          ? "Blog published live to the website."
          : "Draft saved successfully."
      );

      if (isNew && data.post?.id) {
        router.push(`/admin/posts/edit/${data.post.id}`);
      }
    } catch (err) {
      setErrorMessage("Network error: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      {/* Toast Notification */}
      {toastMessage && (
        <div className={styles.toast}>
          <IconCheckCircle size={16} color="var(--color-success)" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Table Generator Modal */}
      {showTableModal && (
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
            zIndex: 10001,
            padding: "1rem",
          }}
        >
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              borderRadius: "var(--radius-lg)",
              padding: "1.75rem",
              maxWidth: "380px",
              width: "100%",
              boxShadow: "var(--shadow-xl)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              Insert Custom Table
            </h3>
            <p style={{ fontSize: "0.825rem", color: "var(--text-muted)", marginBottom: "1.25rem" }}>
              Define the grid dimensions for your responsive content table.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                  Columns:
                </label>
                <input
                  type="number"
                  min="1"
                  max="8"
                  value={tableCols}
                  onChange={(e) => setTableCols(Math.max(1, parseInt(e.target.value) || 1))}
                  className={styles.seoInput}
                />
              </div>

              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                  Data Rows:
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={tableRows}
                  onChange={(e) => setTableRows(Math.max(1, parseInt(e.target.value) || 1))}
                  className={styles.seoInput}
                />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
              <button
                type="button"
                onClick={() => setShowTableModal(false)}
                className="btn btn-secondary btn-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={insertGeneratedTable}
                className="btn btn-primary btn-sm"
              >
                Insert Table
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Media Picker / Upload Modal */}
      {showMediaModal && (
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
            padding: "clamp(0.5rem, 2.5vw, 1.5rem)",
          }}
        >
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              borderRadius: "var(--radius-xl)",
              width: "100%",
              maxWidth: "880px",
              maxHeight: "90vh",
              display: "flex",
              flexDirection: "column",
              boxShadow: "var(--shadow-xl)",
              border: "1px solid var(--border-subtle)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "clamp(0.85rem, 2.5vw, 1.25rem) clamp(1rem, 3vw, 1.5rem)",
                borderBottom: "1px solid var(--border-subtle)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-heading)" }}>
                  Media Library
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  Upload images of any extension or choose from existing media assets.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowMediaModal(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.25rem",
                  cursor: "pointer",
                  color: "var(--text-muted)",
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{
                padding: "1rem 1.5rem",
                backgroundColor: "var(--bg-light-neutral)",
                borderBottom: "1px solid var(--border-subtle)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <label
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "#ffffff",
                  padding: "0.5rem 1rem",
                  borderRadius: "var(--radius-md)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                <IconUploadCloud size={15} color="#ffffff" />
                <span>{uploadingMedia ? "Uploading..." : "Upload from Computer"}</span>
                <input
                  type="file"
                  accept="image/*,.heic,.heif,.svg,.avif,.webp,.ico,.bmp,.tiff"
                  onChange={handleFileUpload}
                  disabled={uploadingMedia}
                  style={{ display: "none" }}
                />
              </label>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <input
                  type="url"
                  placeholder="Paste external image URL..."
                  value={importUrl}
                  onChange={(e) => setImportUrl(e.target.value)}
                  style={{
                    padding: "0.45rem 0.75rem",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border-medium)",
                    fontSize: "0.85rem",
                    width: "260px",
                  }}
                />
                <button
                  type="button"
                  onClick={handleImportUrl}
                  disabled={importingUrl || !importUrl.trim()}
                  className="btn btn-secondary btn-sm"
                >
                  {importingUrl ? "Importing..." : "Import URL"}
                </button>
              </div>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem" }}>
              {loadingMedia ? (
                <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
                  Loading media repository...
                </div>
              ) : mediaList.length === 0 ? (
                <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
                  No media uploaded yet. Use the upload button above.
                </div>
              ) : (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                    gap: "1rem",
                  }}
                >
                  {mediaList.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleSelectImage(item.url, item.name)}
                      style={{
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "var(--radius-md)",
                        overflow: "hidden",
                        cursor: "pointer",
                        transition: "all var(--transition-fast)",
                        backgroundColor: "var(--bg-card)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "var(--color-primary)";
                        e.currentTarget.style.transform = "scale(1.02)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "var(--border-subtle)";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    >
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "100px",
                          backgroundColor: "#f1f5f9",
                        }}
                      >
                        <Image
                          src={item.url}
                          alt={item.name}
                          fill
                          sizes="150px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <div
                        style={{
                          padding: "0.5rem",
                          fontSize: "0.75rem",
                          color: "var(--text-heading)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.name}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Editor Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.pageTitleGroup}>
          <Link
            href="/admin/posts"
            style={{
              color: "var(--text-muted)",
              textDecoration: "none",
              fontSize: "1.1rem",
            }}
          >
            ←
          </Link>
          <div>
            <h1 className={styles.pageTitle}>
              {isNew ? "Create Blog Publication" : `Edit: ${initialPost?.title || "Post"}`}
            </h1>
            <p className={styles.pageSubtitle}>
              Full-spectrum content suite with H1–H6 hierarchy, tables, callouts, and live split-screen preview.
            </p>
          </div>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            onClick={() => handleSave("draft")}
            disabled={saving}
            className="btn btn-secondary btn-sm"
          >
            Save Draft
          </button>

          {status === "scheduled" ? (
            <button
              type="button"
              onClick={() => handleSave("scheduled")}
              disabled={saving}
              className="btn btn-primary btn-sm"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              <IconClock size={14} color="#ffffff" />
              <span>{saving ? "Scheduling..." : "Schedule Post"}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSave("published")}
              disabled={saving}
              className="btn btn-primary btn-sm"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
            >
              <IconSend size={14} color="#ffffff" />
              <span>{saving ? "Publishing..." : isNew ? "Publish Now" : "Update Post"}</span>
            </button>
          )}

          {!isNew && initialPost?.slug && status === "published" && (
            <Link
              href={`/blog/${initialPost.slug}`}
              target="_blank"
              className="btn btn-secondary btn-sm"
            >
              View on Site ↗
            </Link>
          )}
        </div>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div
          style={{
            backgroundColor: "var(--color-error-bg)",
            border: "1px solid var(--color-error)",
            color: "#991b1b",
            padding: "0.85rem 1.25rem",
            borderRadius: "var(--radius-md)",
            fontSize: "0.9rem",
            marginBottom: "1.5rem",
          }}
        >
          {errorMessage}
        </div>
      )}

      {/* WordPress 2-Column Editor Layout */}
      <div className={styles.editorGrid}>
        {/* Main Column */}
        <div className={styles.editorMain}>
          {/* Post Title */}
          <div>
            <input
              type="text"
              placeholder="Enter Post Title..."
              value={title}
              onChange={handleTitleChange}
              className={styles.titleInput}
            />
          </div>

          {/* Permalink / Slug Bar */}
          <div className={styles.slugBar}>
            <span style={{ fontWeight: 600, color: "var(--text-heading)" }}>Permalink:</span>
            <span>https://primedevelopersolution.com/blog/</span>
            {editingSlug ? (
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setManualSlug(true);
                    setSlug(generateSlug(e.target.value));
                  }}
                  className={styles.slugInput}
                />
                <button
                  type="button"
                  onClick={() => setEditingSlug(false)}
                  className="btn btn-secondary btn-sm"
                  style={{ padding: "0.15rem 0.5rem", fontSize: "0.75rem" }}
                >
                  OK
                </button>
              </div>
            ) : (
              <>
                <strong style={{ color: "var(--color-primary)" }}>{slug || "post-slug"}</strong>
                <button
                  type="button"
                  onClick={() => setEditingSlug(true)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--color-primary)",
                    fontSize: "0.775rem",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Edit
                </button>
              </>
            )}
          </div>

          {/* Editor Header: View Mode Switcher + Media Insert */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "0.75rem",
            }}
          >
            {/* View Mode Tabs */}
            <div style={{ display: "flex", gap: "0.35rem" }}>
              <button
                type="button"
                onClick={() => setViewMode("split")}
                className={`${styles.filterTab} ${viewMode === "split" ? styles.filterTabActive : ""}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
              >
                <IconColumns size={14} />
                <span>Split View (Live)</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("write")}
                className={`${styles.filterTab} ${viewMode === "write" ? styles.filterTabActive : ""}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
              >
                <IconEdit size={14} />
                <span>Write Only</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("preview")}
                className={`${styles.filterTab} ${viewMode === "preview" ? styles.filterTabActive : ""}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
              >
                <IconEye size={14} />
                <span>Full Preview</span>
              </button>
            </div>

            {/* Quick Insert Actions */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {/* Pre-built Layout Templates Dropdown */}
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    insertLayoutTemplate(e.target.value);
                    e.target.value = "";
                  }
                }}
                defaultValue=""
                style={{
                  padding: "0.35rem 0.65rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-medium)",
                  backgroundColor: "var(--bg-input)",
                  color: "var(--text-heading)",
                  fontSize: "0.825rem",
                  cursor: "pointer",
                }}
              >
                <option value="" disabled>
                  + Insert Section Template...
                </option>
                <option value="summary">Executive Summary Box</option>
                <option value="comparison">Feature Comparison Table</option>
                <option value="step-guide">Step-by-Step 1-2-3 Process</option>
                <option value="checklist">Technical Checklist (Task List)</option>
                <option value="faq">FAQ Collapsible Accordion</option>
                <option value="cta">Call to Action Box (CTA)</option>
              </select>

              <button
                type="button"
                onClick={() => openMediaModal("content")}
                className="btn btn-secondary btn-sm"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
              >
                <IconImage size={14} />
                <span>Add Media</span>
              </button>
            </div>
          </div>

          {/* Master Content Toolbar (Full Heading & Structural Controls) */}
          {(viewMode === "write" || viewMode === "split") && (
            <div
              style={{
                backgroundColor: "var(--bg-light-neutral)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md) var(--radius-md) 0 0",
                padding: "0.5rem 0.75rem",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                flexWrap: "wrap",
              }}
            >
              {/* Complete Heading Suite Dropdown (H1 through H6) */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                <select
                  onChange={(e) => {
                    applyHeading(e.target.value);
                    e.target.value = "h";
                  }}
                  defaultValue="h"
                  style={{
                    padding: "0.3rem 0.5rem",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--border-medium)",
                    backgroundColor: "var(--bg-input)",
                    color: "var(--text-heading)",
                    fontSize: "0.825rem",
                    fontWeight: 600,
                  }}
                  title="Headings Suite (H1 to H6)"
                >
                  <option value="h" disabled>
                    Heading...
                  </option>
                  <option value="p">Paragraph (Normal Text)</option>
                  <option value="1">Heading 1 (# H1)</option>
                  <option value="2">Heading 2 (## H2)</option>
                  <option value="3">Heading 3 (### H3)</option>
                  <option value="4">Heading 4 (#### H4)</option>
                  <option value="5">Heading 5 (##### H5)</option>
                  <option value="6">Heading 6 (###### H6)</option>
                </select>
              </div>

              {/* One-click direct H1-H4 pills for high efficiency */}
              <div style={{ display: "flex", gap: "2px" }}>
                <button
                  type="button"
                  title="Heading 1"
                  className={styles.toolBtn}
                  onClick={() => applyHeading("1")}
                >
                  H1
                </button>
                <button
                  type="button"
                  title="Heading 2"
                  className={styles.toolBtn}
                  onClick={() => applyHeading("2")}
                >
                  H2
                </button>
                <button
                  type="button"
                  title="Heading 3"
                  className={styles.toolBtn}
                  onClick={() => applyHeading("3")}
                >
                  H3
                </button>
                <button
                  type="button"
                  title="Heading 4"
                  className={styles.toolBtn}
                  onClick={() => applyHeading("4")}
                >
                  H4
                </button>
                <button
                  type="button"
                  title="Heading 5"
                  className={styles.toolBtn}
                  onClick={() => applyHeading("5")}
                >
                  H5
                </button>
                <button
                  type="button"
                  title="Heading 6"
                  className={styles.toolBtn}
                  onClick={() => applyHeading("6")}
                >
                  H6
                </button>
              </div>

              <div className={styles.toolDivider} />

              {/* Inline Typography: Bold, Italic, Underline, Strikethrough, Code */}
              <button
                type="button"
                title="Bold"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("**", "**", "bold text")}
              >
                <strong>B</strong>
              </button>
              <button
                type="button"
                title="Italic"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("*", "*", "italic text")}
              >
                <em>I</em>
              </button>
              <button
                type="button"
                title="Underline"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("<u>", "</u>", "underlined text")}
              >
                <u>U</u>
              </button>
              <button
                type="button"
                title="Strikethrough"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("~~", "~~", "strikethrough text")}
              >
                <s>S</s>
              </button>
              <button
                type="button"
                title="Inline Code"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("`", "`", "code")}
              >
                <IconCode size={13} />
              </button>

              <div className={styles.toolDivider} />

              {/* Alignment Controls */}
              <button
                type="button"
                title="Align Left"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor('\n\n<div align="left">\n', "\n</div>\n\n", "Left aligned content")}
              >
                <IconAlignLeft size={14} />
              </button>
              <button
                type="button"
                title="Align Center"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor('\n\n<div align="center">\n', "\n</div>\n\n", "Center aligned content")}
              >
                <IconAlignCenter size={14} />
              </button>
              <button
                type="button"
                title="Align Right"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor('\n\n<div align="right">\n', "\n</div>\n\n", "Right aligned content")}
              >
                <IconAlignRight size={14} />
              </button>

              <div className={styles.toolDivider} />

              {/* Lists: Bullets, Numbered, Checklist */}
              <button
                type="button"
                title="Bullet List"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("\n- ", "\n", "List item")}
              >
                <IconList size={14} />
              </button>
              <button
                type="button"
                title="Numbered List"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("\n1. ", "\n", "First item")}
              >
                <IconListOrdered size={14} />
              </button>
              <button
                type="button"
                title="Task Checklist"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("\n- [ ] ", "\n", "Checklist item")}
              >
                <IconCheckSquare size={14} />
              </button>

              <div className={styles.toolDivider} />

              {/* Structural: Table, Alert, Accordion, CTA, Link */}
              <button
                type="button"
                title="Insert Table"
                className={styles.toolBtn}
                onClick={() => setShowTableModal(true)}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}
              >
                <IconTable size={14} />
                <span>Table</span>
              </button>

              {/* Callouts Dropdown */}
              <select
                onChange={(e) => {
                  const val = e.target.value;
                  if (val) {
                    insertTextAtCursor(`\n\n> [!${val}]\n> `, "\n\n", "Important takeaway or guidance here");
                    e.target.value = "";
                  }
                }}
                defaultValue=""
                style={{
                  padding: "0.3rem 0.5rem",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-medium)",
                  backgroundColor: "var(--bg-input)",
                  color: "var(--text-heading)",
                  fontSize: "0.825rem",
                }}
              >
                <option value="" disabled>
                  Alert Box...
                </option>
                <option value="NOTE">Note (Blue Box)</option>
                <option value="TIP">Pro Tip (Green Box)</option>
                <option value="WARNING">Warning (Amber Box)</option>
                <option value="CAUTION">Caution (Red Box)</option>
              </select>

              {/* Code block with language */}
              <select
                onChange={(e) => {
                  const lang = e.target.value;
                  if (lang) {
                    insertTextAtCursor(`\n\n\`\`\`${lang}\n`, "\n```\n\n", `// ${lang} code here`);
                    e.target.value = "";
                  }
                }}
                defaultValue=""
                style={{
                  padding: "0.3rem 0.5rem",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-medium)",
                  backgroundColor: "var(--bg-input)",
                  color: "var(--text-heading)",
                  fontSize: "0.825rem",
                }}
              >
                <option value="" disabled>
                  Code Block...
                </option>
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="python">Python</option>
                <option value="bash">Terminal / Bash</option>
                <option value="json">JSON</option>
              </select>

              <button
                type="button"
                title="Blockquote"
                className={styles.toolBtn}
                onClick={() => insertTextAtCursor("\n> ", "\n", "Executive quote or reference")}
              >
                <IconQuote size={13} />
              </button>

              <button
                type="button"
                title="Insert Link"
                className={styles.toolBtn}
                onClick={() => {
                  const url = prompt("Enter Link URL:", "https://");
                  if (url) insertTextAtCursor("[", `](${url})`, "Link text");
                }}
              >
                <IconLink size={13} />
              </button>

              <button
                type="button"
                title="Action Button (CTA)"
                className={styles.toolBtn}
                onClick={() => {
                  const label = prompt("Enter Button Text:", "Discuss Your Requirements");
                  const url = prompt("Enter Target URL:", "/contact");
                  if (label && url) {
                    insertTextAtCursor(`\n\n[Button: ${label}](${url})\n\n`);
                  }
                }}
                style={{ fontSize: "0.75rem", fontWeight: 700 }}
              >
                CTA Btn
              </button>
            </div>
          )}

          {/* Main Content Workspace (Split / Write / Preview) */}
          {viewMode === "split" && (
            <div className={styles.splitWorkspace}>
              {/* Left Column: Markdown Editor */}
              <div className={styles.splitWorkspaceEditor} style={{ display: "flex", flexDirection: "column" }}>
                <textarea
                  ref={contentTextareaRef}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Draft your blog content here using the rich toolbar above or type directly..."
                  style={{
                    flex: 1,
                    width: "100%",
                    minHeight: "520px",
                    padding: "1.25rem",
                    border: "none",
                    outline: "none",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                    fontFamily: "var(--font-mono)",
                    backgroundColor: "var(--bg-input)",
                    color: "var(--text-heading)",
                    resize: "none",
                  }}
                />
              </div>

              {/* Right Column: Real-time Live Render */}
              <div
                style={{
                  padding: "1.5rem",
                  overflowY: "auto",
                  maxHeight: "650px",
                  backgroundColor: "var(--bg-card)",
                }}
              >
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "var(--text-muted)",
                    marginBottom: "1rem",
                    borderBottom: "1px solid var(--border-subtle)",
                    paddingBottom: "0.4rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  <IconEye size={13} color="var(--color-primary)" />
                  <span>Real-Time Public Reader Layout</span>
                </div>

                <h1 style={{ fontSize: "1.75rem", marginBottom: "0.75rem", color: "var(--text-heading)" }}>
                  {title || "Untitled Post Title"}
                </h1>

                {summary && (
                  <div
                    style={{
                      backgroundColor: "var(--bg-light-blue)",
                      borderLeft: "4px solid var(--color-primary)",
                      padding: "0.85rem 1.15rem",
                      borderRadius: "0 var(--radius-md) var(--radius-md) 0",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                      marginBottom: "1.5rem",
                    }}
                  >
                    <strong>Executive Summary:</strong> {summary}
                  </div>
                )}

                <BlogContentRenderer content={content} />
              </div>
            </div>
          )}

          {viewMode === "write" && (
            <div>
              <textarea
                ref={contentTextareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your article content using full H1-H6 headings, tables, callouts, and markdown..."
                className={styles.contentTextarea}
                style={{ minHeight: "520px" }}
              />
            </div>
          )}

          {viewMode === "preview" && (
            <div className={styles.previewContainer} style={{ padding: "2rem" }}>
              <h1 style={{ fontSize: "2.25rem", marginBottom: "1rem", color: "var(--text-heading)" }}>
                {title || "Untitled Post"}
              </h1>

              {summary && (
                <div
                  style={{
                    backgroundColor: "var(--bg-light-blue)",
                    borderLeft: "4px solid var(--color-primary)",
                    padding: "1rem 1.25rem",
                    marginBottom: "2rem",
                    fontSize: "1.05rem",
                    borderRadius: "0 var(--radius-md) var(--radius-md) 0",
                  }}
                >
                  <strong>Executive Summary:</strong> {summary}
                </div>
              )}

              <BlogContentRenderer content={content} />
            </div>
          )}

          {/* Stats Bar */}
          <div className={styles.editorStatusRow}>
            <span>
              Words: <strong>{wordCount}</strong> | Characters: <strong>{content.length}</strong>
            </span>
            <span>
              Estimated reading time: <strong>{readTimeEstimate}</strong>
            </span>
          </div>

          {/* Summary / Excerpt Box */}
          <div className={styles.cardBox} style={{ padding: "1.5rem" }}>
            <div className={styles.inputLabel}>
              <span>Summary / Excerpt</span>
              <span className={styles.charCount}>{summary.length} characters</span>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>
              A concise summary rendered on article listing cards, social share embeds, and Google search snippets.
            </p>
            <textarea
              rows={3}
              value={summary}
              onChange={handleSummaryChange}
              placeholder="Provide a compelling 1-2 sentence overview of this guide..."
              className={styles.seoTextarea}
            />
          </div>

          {/* Yoast / Rank Math SEO Command Center */}
          <div className={styles.seoBox}>
            <div className={styles.seoHeader}>
              <div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-heading)" }}>
                  Search Engine Optimization (SEO)
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  Configure metadata tags, search snippet rendering, and ranking parameters.
                </p>
              </div>

              {/* SEO Score Badge */}
              <div
                style={{
                  padding: "0.35rem 0.85rem",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  backgroundColor: seoPassedCount >= 4 ? "#dcfce7" : "#fef9c3",
                  color: seoPassedCount >= 4 ? "#15803d" : "#854d0e",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                }}
              >
                {seoPassedCount >= 4 ? (
                  <IconCheckCircle size={13} color="#15803d" />
                ) : (
                  <IconAlertCircle size={13} color="#854d0e" />
                )}
                <span>Score: {seoPassedCount} / 5</span>
              </div>
            </div>

            {/* Google SERP Live Snippet Preview */}
            <div style={{ marginBottom: "1.5rem" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "0.5rem",
                }}
              >
                <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)" }}>
                  Google Search Snippet Preview:
                </span>
                <div style={{ display: "flex", gap: "0.25rem" }}>
                  <button
                    type="button"
                    onClick={() => setSerpView("desktop")}
                    style={{
                      background: serpView === "desktop" ? "var(--bg-light-blue)" : "transparent",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.2rem 0.5rem",
                      fontSize: "0.75rem",
                      cursor: "pointer",
                    }}
                  >
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setSerpView("mobile")}
                    style={{
                      background: serpView === "mobile" ? "var(--bg-light-blue)" : "transparent",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.2rem 0.5rem",
                      fontSize: "0.75rem",
                      cursor: "pointer",
                    }}
                  >
                    Mobile
                  </button>
                </div>
              </div>

              <div
                className={styles.googlePreviewCard}
                style={{ maxWidth: serpView === "mobile" ? "380px" : "600px" }}
              >
                <div className={styles.googleUrlRow}>
                  <div className={styles.googleFavicon}>P</div>
                  <div>
                    <div style={{ fontSize: "0.75rem", color: "#202124", fontWeight: 500 }}>
                      Prime Developer Solution
                    </div>
                    <div className={styles.googleBreadcrumb}>
                      https://primedevelopersolution.com › blog › {slug || "guide-slug"}
                    </div>
                  </div>
                </div>

                <div className={styles.googleTitle}>
                  {metaTitle || title || "Your Blog Post Title - Prime Developer Solution"}
                </div>

                <div className={styles.googleDescription}>
                  {metaDescription ||
                    summary ||
                    "Enter your meta description below to preview how your article appears in organic Google search listings."}
                </div>
              </div>
            </div>

            {/* Meta Title Field */}
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>SEO Meta Title</span>
                <span
                  className={
                    isTitleGood
                      ? styles.charCountGood
                      : titleLen > 65
                      ? styles.charCountBad
                      : styles.charCountWarning
                  }
                >
                  {titleLen} / 60 characters
                </span>
              </div>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Page Title displayed on Google search results"
                className={styles.seoInput}
              />
            </div>

            {/* Meta Description Field */}
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>SEO Meta Description</span>
                <span
                  className={
                    isDescGood
                      ? styles.charCountGood
                      : descLen > 165
                      ? styles.charCountBad
                      : styles.charCountWarning
                  }
                >
                  {descLen} / 160 characters
                </span>
              </div>
              <textarea
                rows={3}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Compelling synopsis to maximize click-through rate in search results..."
                className={styles.seoTextarea}
              />
            </div>

            {/* Meta Keywords */}
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>Target Focus Keywords (Comma-separated)</span>
              </div>
              <input
                type="text"
                value={metaKeywords}
                onChange={(e) => setMetaKeywords(e.target.value)}
                placeholder="e.g. Next.js, Technical SEO, Core Web Vitals"
                className={styles.seoInput}
              />
            </div>

            {/* Canonical URL */}
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>Canonical URL (Optional override)</span>
              </div>
              <input
                type="text"
                value={canonicalUrl}
                onChange={(e) => setCanonicalUrl(e.target.value)}
                placeholder={`/blog/${slug || "slug"}`}
                className={styles.seoInput}
              />
            </div>

            {/* OpenGraph Image */}
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>Social Share Image (OpenGraph)</span>
                <button
                  type="button"
                  onClick={() => openMediaModal("ogImage")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--color-primary)",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Select Asset
                </button>
              </div>
              <input
                type="text"
                value={ogImage}
                onChange={(e) => setOgImage(e.target.value)}
                placeholder="/images/service-business-web.jpg"
                className={styles.seoInput}
              />
            </div>

            {/* SEO Health Checklist */}
            <div
              style={{
                backgroundColor: "var(--bg-light-neutral)",
                borderRadius: "var(--radius-md)",
                padding: "1rem",
                marginTop: "1.5rem",
              }}
            >
              <h4 style={{ fontSize: "0.85rem", marginBottom: "0.75rem", color: "var(--text-heading)", fontWeight: 600 }}>
                SEO Pre-Flight Checklist
              </h4>
              <ul className={styles.scoreChecklist}>
                <li className={styles.scoreChecklistItem}>
                  {isTitleGood ? (
                    <IconCheckCircle size={14} color="var(--color-success)" />
                  ) : (
                    <IconAlertCircle size={14} color="var(--color-warning)" />
                  )}
                  <span>Title length is {isTitleGood ? "optimal (50-60 characters)" : `${titleLen} characters`}</span>
                </li>
                <li className={styles.scoreChecklistItem}>
                  {isDescGood ? (
                    <IconCheckCircle size={14} color="var(--color-success)" />
                  ) : (
                    <IconAlertCircle size={14} color="var(--color-warning)" />
                  )}
                  <span>Meta description is {isDescGood ? "optimal (120-160 characters)" : `${descLen} characters`}</span>
                </li>
                <li className={styles.scoreChecklistItem}>
                  {hasImage ? (
                    <IconCheckCircle size={14} color="var(--color-success)" />
                  ) : (
                    <IconAlertCircle size={14} color="var(--color-warning)" />
                  )}
                  <span>{hasImage ? "Featured image configured" : "No featured image attached"}</span>
                </li>
                <li className={styles.scoreChecklistItem}>
                  {hasHeadings ? (
                    <IconCheckCircle size={14} color="var(--color-success)" />
                  ) : (
                    <IconAlertCircle size={14} color="var(--color-warning)" />
                  )}
                  <span>{hasHeadings ? "Content utilizes semantic headings (H1–H6)" : "Add headings for hierarchical clarity"}</span>
                </li>
                <li className={styles.scoreChecklistItem}>
                  {hasContentLen ? (
                    <IconCheckCircle size={14} color="var(--color-success)" />
                  ) : (
                    <IconAlertCircle size={14} color="var(--color-warning)" />
                  )}
                  <span>{hasContentLen ? `In-depth content (${wordCount} words)` : `Short content (${wordCount} words - recommend 300+)`}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sidebar Column (WordPress Document Inspector) */}
        <div className={styles.editorSidebar}>
          {/* Publishing Box */}
          <div className={styles.cardBox} style={{ padding: "1.25rem" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1rem" }}>
              Publication Status
            </h3>

            {/* Status Selector */}
            <div style={{ marginBottom: "1.25rem" }}>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.55rem 0.75rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-medium)",
                  backgroundColor: "var(--bg-input)",
                  color: "var(--text-heading)",
                  fontSize: "0.9rem",
                }}
              >
                <option value="published">Published (Live)</option>
                <option value="scheduled">Scheduled (Future)</option>
                <option value="draft">Draft (Private)</option>
              </select>
            </div>

            {/* Date Time Picker if Scheduled */}
            {status === "scheduled" && (
              <div
                style={{
                  backgroundColor: "var(--bg-light-blue)",
                  border: "1px solid var(--border-subtle)",
                  borderLeft: "3px solid var(--color-primary)",
                  borderRadius: "var(--radius-md)",
                  padding: "0.85rem",
                  marginBottom: "1.25rem",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: "var(--color-primary)",
                    marginBottom: "0.4rem",
                  }}
                >
                  <IconClock size={13} color="var(--color-primary)" />
                  <span>Release Date & Time:</span>
                </label>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.45rem",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--border-medium)",
                    fontSize: "0.85rem",
                    backgroundColor: "var(--bg-input)",
                    color: "var(--text-heading)",
                  }}
                />
                <p style={{ fontSize: "0.725rem", color: "var(--text-muted)", marginTop: "0.4rem" }}>
                  The post will become publicly visible and be included in the sitemap upon this timestamp.
                </p>
              </div>
            )}

            {/* Main Action Buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {status === "scheduled" ? (
                <button
                  type="button"
                  onClick={() => handleSave("scheduled")}
                  disabled={saving}
                  className="btn btn-primary"
                  style={{
                    width: "100%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.4rem",
                  }}
                >
                  <IconClock size={15} color="#ffffff" />
                  <span>{saving ? "Scheduling..." : "Schedule Post"}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSave("published")}
                  disabled={saving}
                  className="btn btn-primary"
                  style={{ width: "100%", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.4rem" }}
                >
                  <IconSend size={15} color="#ffffff" />
                  <span>{saving ? "Publishing..." : isNew ? "Publish Now" : "Update Post"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleSave("draft")}
                disabled={saving}
                className="btn btn-secondary"
                style={{ width: "100%" }}
              >
                Save as Draft
              </button>
            </div>
          </div>

          {/* Featured Image Box */}
          <div className={styles.cardBox} style={{ padding: "1.25rem" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>
              Featured Image
            </h3>

            {image ? (
              <div>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "160px",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                    marginBottom: "0.75rem",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <Image
                    src={image}
                    alt={imageAlt || "Featured image"}
                    fill
                    sizes="300px"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                  <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)" }}>
                    Image Alt Text (SEO):
                  </label>
                  <input
                    type="text"
                    value={imageAlt}
                    onChange={(e) => setImageAlt(e.target.value)}
                    placeholder="Descriptive alt text for Google..."
                    className={styles.seoInput}
                    style={{ padding: "0.4rem 0.6rem", fontSize: "0.8rem", marginTop: "0.2rem" }}
                  />
                </div>

                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button
                    type="button"
                    onClick={() => openMediaModal("featuredImage")}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    Replace Image
                  </button>
                  <button
                    type="button"
                    onClick={() => setImage("")}
                    className="btn btn-sm"
                    style={{ color: "var(--color-error)", border: "1px solid var(--border-medium)" }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div
                  onClick={() => openMediaModal("featuredImage")}
                  style={{
                    border: "2px dashed var(--border-medium)",
                    borderRadius: "var(--radius-md)",
                    padding: "2rem 1rem",
                    textAlign: "center",
                    cursor: "pointer",
                    backgroundColor: "var(--bg-light-neutral)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
                    <IconImage size={28} color="var(--color-primary)" />
                  </div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--color-primary)" }}>
                    Set Featured Image
                  </div>
                  <div style={{ fontSize: "0.725rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                    Supports PNG, JPG, WebP, SVG, AVIF
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Category Box */}
          <div className={styles.cardBox} style={{ padding: "1.25rem" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>
              Category
            </h3>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: "100%",
                padding: "0.55rem 0.75rem",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-medium)",
                backgroundColor: "var(--bg-input)",
                color: "var(--text-heading)",
                fontSize: "0.875rem",
                marginBottom: category === "custom" ? "0.75rem" : 0,
              }}
            >
              <option value="Web Development">Web Development</option>
              <option value="Technical SEO">Technical SEO</option>
              <option value="Performance">Performance</option>
              <option value="Cloud & Support">Cloud & Support</option>
              <option value="Backend & AI">Backend & AI</option>
              <option value="custom">+ Create New Category...</option>
            </select>

            {category === "custom" && (
              <input
                type="text"
                placeholder="Custom category name..."
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                className={styles.seoInput}
              />
            )}
          </div>

          {/* Tags Box */}
          <div className={styles.cardBox} style={{ padding: "1.25rem" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              Tags
            </h3>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>
              Separate tags with commas.
            </p>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. Next.js, SEO, Core Web Vitals"
              className={styles.seoInput}
            />
          </div>

          {/* Author & Attribution */}
          <div className={styles.cardBox} style={{ padding: "1.25rem" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>
              Author Attribution
            </h3>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className={styles.seoInput}
            />
            <p style={{ fontSize: "0.725rem", color: "var(--text-muted)", marginTop: "0.4rem" }}>
              Author metadata rendered on the blog post and in Schema.org JSON-LD.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
