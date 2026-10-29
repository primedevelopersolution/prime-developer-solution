"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./../admin.module.css";
import {
  IconUploadCloud,
  IconGlobe,
  IconSearch,
  IconTrash,
  IconCopy,
  IconCheckCircle,
} from "@/components/admin/AdminIcons";

export default function AdminMediaLibraryPage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [importUrl, setImportUrl] = useState("");
  const [importingUrl, setImportingUrl] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [deleting, setDeleting] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        const data = await res.json();
        setMedia(data.media || []);
      }
    } catch (err) {
      console.error("Failed to fetch media:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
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

      showToast(`Uploaded: ${data.file.name}`);
      loadMedia();
    } catch (err) {
      alert("Upload failed: " + err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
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
        alert(data.error || "Failed to import image.");
        return;
      }

      showToast(`Imported: ${data.file.name}`);
      setImportUrl("");
      loadMedia();
    } catch (err) {
      alert("Error importing image: " + err.message);
    } finally {
      setImportingUrl(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showToast("Image URL copied to clipboard.");
  };

  const handleDelete = async (item) => {
    if (!confirm(`Are you sure you want to delete '${item.name}'?`)) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/media?file=${encodeURIComponent(item.name)}`, {
        method: "DELETE",
      });

      if (res.ok) {
        showToast("Image deleted.");
        setSelectedItem(null);
        setMedia(media.filter((m) => m.name !== item.name));
      } else {
        alert("Failed to delete image.");
      }
    } catch (err) {
      alert("Error deleting image: " + err.message);
    } finally {
      setDeleting(false);
    }
  };

  const filteredMedia = media.filter((item) => {
    if (!search.trim()) return true;
    return item.name.toLowerCase().includes(search.toLowerCase());
  });

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <div>
      {/* Toast */}
      {toastMessage && (
        <div className={styles.toast}>
          <IconCheckCircle size={16} color="var(--color-success)" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Details Modal */}
      {selectedItem && (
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
            padding: "clamp(0.5rem, 3vw, 1.5rem)",
          }}
          onClick={() => setSelectedItem(null)}
        >
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              borderRadius: "var(--radius-xl)",
              padding: "clamp(1.25rem, 3vw, 2rem)",
              maxWidth: "600px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "var(--shadow-xl)",
              border: "1px solid var(--border-subtle)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
              <h3 style={{ fontSize: "1.25rem", color: "var(--text-heading)", fontWeight: 700 }}>
                Asset Details
              </h3>
              <button
                onClick={() => setSelectedItem(null)}
                style={{ background: "none", border: "none", fontSize: "1.25rem", cursor: "pointer", color: "var(--text-muted)" }}
              >
                ✕
              </button>
            </div>

            <div
              style={{
                position: "relative",
                width: "100%",
                height: "260px",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                marginBottom: "1.5rem",
                backgroundColor: "#f1f5f9",
              }}
            >
              <Image
                src={selectedItem.url}
                alt={selectedItem.name}
                fill
                sizes="600px"
                style={{ objectFit: "contain" }}
              />
            </div>

            <div style={{ marginBottom: "1.25rem", fontSize: "0.875rem", lineHeight: 1.6 }}>
              <div><strong>File Name:</strong> {selectedItem.name}</div>
              <div><strong>Format:</strong> {selectedItem.ext.replace(".", "").toUpperCase()}</div>
              <div><strong>File Size:</strong> {formatFileSize(selectedItem.size)}</div>
              <div style={{ marginTop: "0.5rem" }}>
                <strong>Public URL:</strong>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginTop: "0.35rem",
                  }}
                >
                  <input
                    type="text"
                    readOnly
                    value={selectedItem.url}
                    style={{
                      width: "100%",
                      padding: "0.5rem 0.75rem",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--border-medium)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.85rem",
                      backgroundColor: "var(--bg-input)",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => copyToClipboard(selectedItem.url)}
                    className="btn btn-primary btn-sm"
                    style={{ whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}
                  >
                    <IconCopy size={13} color="#ffffff" />
                    <span>Copy</span>
                  </button>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-subtle)", paddingTop: "1rem" }}>
              {selectedItem.deletable ? (
                <button
                  type="button"
                  onClick={() => handleDelete(selectedItem)}
                  disabled={deleting}
                  style={{
                    backgroundColor: "transparent",
                    color: "var(--color-error)",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  <IconTrash size={14} color="var(--color-error)" />
                  <span>{deleting ? "Deleting..." : "Delete Permanently"}</span>
                </button>
              ) : (
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  Core theme asset (protected)
                </span>
              )}

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="btn btn-secondary btn-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Media Library</h1>
          <p className={styles.pageSubtitle}>
            Centralized media repository supporting all standard and modern image formats.
          </p>
        </div>
      </div>

      {/* Upload & Import Card */}
      <div className={styles.cardBox} style={{ padding: "1.75rem" }}>
        <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>
          Upload Media Asset
        </h3>

        <div className={styles.mediaUploadGrid}>
          {/* File Picker */}
          <div>
            <label
              className={styles.dropzone}
              style={{ display: "block" }}
            >
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
                <IconUploadCloud size={32} color="var(--color-primary)" />
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--color-primary)", marginBottom: "0.25rem" }}>
                {uploading ? "Uploading File..." : "Click or Drag File to Upload"}
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                Accepts all formats: PNG, JPG, WebP, SVG, GIF, AVIF, ICO, BMP, TIFF, HEIC
              </p>
              <input
                type="file"
                accept="image/*,.heic,.heif,.svg,.avif,.webp,.ico,.bmp,.tiff"
                onChange={handleFileUpload}
                disabled={uploading}
                style={{ display: "none" }}
              />
            </label>
          </div>

          {/* Import via URL */}
          <div
            style={{
              border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-lg)",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              backgroundColor: "var(--bg-light-neutral)",
            }}
          >
            <h4 style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.4rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <IconGlobe size={16} color="var(--color-primary)" />
              <span>Import Image from URL</span>
            </h4>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
              Enter an external image URL to download and save locally in <code>public/uploads</code>.
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={importUrl}
                onChange={(e) => setImportUrl(e.target.value)}
                style={{
                  flex: 1,
                  padding: "0.55rem 0.75rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-medium)",
                  fontSize: "0.875rem",
                }}
              />
              <button
                type="button"
                onClick={handleImportUrl}
                disabled={importingUrl || !importUrl.trim()}
                className="btn btn-primary btn-sm"
              >
                {importingUrl ? "Importing..." : "Import"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Media Grid Card */}
      <div className={styles.cardBox}>
        <div className={styles.cardHeader}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <h3 className={styles.cardTitle}>Media Repository ({filteredMedia.length})</h3>
          </div>

          <div className={styles.searchBox}>
            <IconSearch size={15} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search images by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
            Scanning media directory...
          </div>
        ) : filteredMedia.length === 0 ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
            No images found. Upload your first media asset above.
          </div>
        ) : (
          <div style={{ padding: "1.5rem" }}>
            <div className={styles.mediaGrid}>
              {filteredMedia.map((item, idx) => (
                <div
                  key={idx}
                  className={styles.mediaCard}
                  onClick={() => setSelectedItem(item)}
                >
                  <div className={styles.mediaCardImage}>
                    <Image
                      src={item.url}
                      alt={item.name}
                      fill
                      sizes="200px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className={styles.mediaCardInfo}>
                    <div className={styles.mediaCardName} title={item.name}>
                      {item.name}
                    </div>
                    <div className={styles.mediaCardMeta}>
                      <span className="badge badge-cyan" style={{ fontSize: "0.65rem", padding: "0.1rem 0.35rem" }}>
                        {item.ext.replace(".", "").toUpperCase()}
                      </span>
                      <span>{formatFileSize(item.size)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
