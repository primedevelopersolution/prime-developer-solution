"use client";

import { useState, useEffect } from "react";
import styles from "./../admin.module.css";
import {
  IconCheckCircle,
  IconDownload,
  IconExternalLink,
} from "@/components/admin/AdminIcons";

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [stats, setStats] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  useEffect(() => {
    async function loadSettings() {
      try {
        const [settingsRes, postsRes] = await Promise.all([
          fetch("/api/admin/settings"),
          fetch("/api/admin/posts"),
        ]);

        if (settingsRes.ok) {
          const data = await settingsRes.json();
          setUsername(data.settings.username || "admin");
          setDisplayName(data.settings.displayName || "Administrator");
          setEmail(data.settings.email || "");
        }

        if (postsRes.ok) {
          const postsData = await postsRes.json();
          setStats(postsData.stats);
        }
      } catch (err) {
        console.error("Error loading settings:", err);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (newPassword) {
      if (newPassword.length < 6) {
        setErrorMessage("New password must be at least 6 characters.");
        return;
      }
      if (newPassword !== confirmPassword) {
        setErrorMessage("New passwords do not match.");
        return;
      }
      if (!currentPassword) {
        setErrorMessage("Please enter your current password to authorize security updates.");
        return;
      }
    }

    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName,
          email,
          newUsername: username,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "Failed to update settings.");
        setSaving(false);
        return;
      }

      showToast("Settings updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setErrorMessage("Network error: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleExportJson = () => {
    window.open("/api/admin/posts", "_blank");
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

      {/* Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>SEO & Administration Settings</h1>
          <p className={styles.pageSubtitle}>
            Manage administrator credentials, storage engine diagnostics, and SEO indexation parameters.
          </p>
        </div>
      </div>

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

      <div className={styles.settingsGrid}>
        {/* Left Column: Profile & Security */}
        <div>
          <div className={styles.cardBox} style={{ padding: "2rem" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              Administrator Profile & Access
            </h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1.75rem" }}>
              Update display identity and authentication credentials for the management portal.
            </p>

            <form onSubmit={handleSaveProfile}>
              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className={styles.seoInput}
                />
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                  Admin Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.seoInput}
                />
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                  Admin Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={styles.seoInput}
                />
              </div>

              <div
                style={{
                  borderTop: "1px solid var(--border-subtle)",
                  paddingTop: "1.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <h4 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                  Update Password
                </h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                  Leave password fields blank to keep existing password unchanged.
                </p>

                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                    Current Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter current password to confirm changes"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className={styles.seoInput}
                  />
                </div>

                <div className={styles.settingsRowGrid}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="Minimum 6 characters"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className={styles.seoInput}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      placeholder="Repeat new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={styles.seoInput}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary"
              >
                {saving ? "Saving Changes..." : "Save Settings"}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Engine & SEO Information */}
        <div>
          {/* JSON Storage Box */}
          <div className={styles.cardBox} style={{ padding: "1.5rem" }}>
            <span
              style={{
                backgroundColor: "#dbeafe",
                color: "#1e40af",
                fontSize: "0.75rem",
                fontWeight: 700,
                padding: "0.2rem 0.5rem",
                borderRadius: "var(--radius-sm)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Storage Architecture
            </span>

            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginTop: "0.75rem", marginBottom: "0.5rem" }}>
              Flat JSON Database-Free Engine
            </h3>

            <p style={{ fontSize: "0.85rem", color: "var(--text-body)", lineHeight: 1.6, marginBottom: "1rem" }}>
              Operating completely without external SQL/NoSQL databases for instantaneous retrieval and zero infrastructure maintenance.
            </p>

            <div
              style={{
                backgroundColor: "var(--bg-light-neutral)",
                padding: "0.85rem",
                borderRadius: "var(--radius-md)",
                fontSize: "0.8rem",
                fontFamily: "var(--font-mono)",
                marginBottom: "1rem",
                border: "1px solid var(--border-subtle)",
                lineHeight: 1.6,
              }}
            >
              <div><strong>Blogs File:</strong> data/blogs.json</div>
              <div><strong>Config File:</strong> data/adminConfig.json</div>
              <div><strong>Uploads:</strong> public/uploads/</div>
            </div>

            <button
              type="button"
              onClick={handleExportJson}
              className="btn btn-secondary btn-sm"
              style={{ width: "100%", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.4rem" }}
            >
              <IconDownload size={14} />
              <span>Export JSON Data</span>
            </button>
          </div>

          {/* Technical SEO Links */}
          <div className={styles.cardBox} style={{ padding: "1.5rem" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.75rem" }}>
              Technical SEO Endpoints
            </h3>

            <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.85rem" }}>
              <li style={{ marginBottom: "0.75rem" }}>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  style={{
                    color: "var(--color-primary)",
                    textDecoration: "none",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <span>XML Sitemap (/sitemap.xml)</span>
                  <IconExternalLink size={13} />
                </a>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                  Dynamic Google sitemap automatically updated with new blogs.
                </div>
              </li>

              <li style={{ marginBottom: "0.75rem" }}>
                <a
                  href="/robots.txt"
                  target="_blank"
                  style={{
                    color: "var(--color-primary)",
                    textDecoration: "none",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <span>Robots Directive (/robots.txt)</span>
                  <IconExternalLink size={13} />
                </a>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                  Search engine crawler permissions and canonical sitemap pointer.
                </div>
              </li>

              <li>
                <a
                  href="/blog"
                  target="_blank"
                  style={{
                    color: "var(--color-primary)",
                    textDecoration: "none",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <span>Public Knowledge Center (/blog)</span>
                  <IconExternalLink size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
