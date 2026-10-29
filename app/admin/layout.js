"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./admin.module.css";
import {
  IconDashboard,
  IconFileText,
  IconEdit,
  IconImage,
  IconSettings,
  IconGlobe,
  IconPlus,
  IconMenu,
  IconFolder,
} from "@/components/admin/AdminIcons";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  // Check auth session
  useEffect(() => {
    if (isLoginPage) {
      setCheckingAuth(false);
      return;
    }

    const checkSession = async () => {
      try {
        const res = await fetch("/api/admin/auth/me");
        if (!res.ok) {
          router.push("/admin/login");
          return;
        }
        const data = await res.json();
        if (data.authenticated) {
          setUser(data.user);
        } else {
          router.push("/admin/login");
        }
      } catch {
        router.push("/admin/login");
      } finally {
        setCheckingAuth(false);
      }
    };

    checkSession();
  }, [pathname, isLoginPage, router]);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  // If on login page, render plain container
  if (isLoginPage) {
    return <>{children}</>;
  }

  // If still verifying session
  if (checkingAuth) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--bg-light-neutral)",
          fontFamily: "var(--font-sans)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              border: "3px solid var(--border-medium)",
              borderTopColor: "var(--color-primary)",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 1rem",
            }}
          />
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: 500 }}>
            Verifying Admin Session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminRoot}>
      {/* Mobile Sidebar Overlay */}
      <div
        className={`${styles.sidebarOverlay} ${mobileMenuOpen ? styles.sidebarOverlayVisible : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Top Bar (WordPress Admin Bar Style) */}
      <header className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <button
            className={styles.mobileMenuToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <IconMenu size={20} color="#ffffff" />
          </button>

          <Link href="/admin" className={styles.brandLink}>
            <span>PDS Admin</span>
            <span className={styles.brandBadge}>CMS</span>
          </Link>

          <div className={styles.topBarLinks}>
            <Link href="/" target="_blank" className={`${styles.topBarLink} ${styles.topBarLinkDesktop}`}>
              <IconGlobe size={14} color="#94a3b8" />
              <span>Visit Site</span>
            </Link>
            <Link href="/blog" target="_blank" className={`${styles.topBarLink} ${styles.topBarLinkDesktop}`}>
              <IconFileText size={14} color="#94a3b8" />
              <span>View Blog</span>
            </Link>
            <Link href="/admin/posts/new" className={styles.topBarLink} style={{ color: "#38bdf8", fontWeight: 600 }}>
              <IconPlus size={14} color="#38bdf8" />
              <span>New Post</span>
            </Link>
          </div>
        </div>

        <div className={styles.topBarRight}>
          <div className={styles.userBadge}>
            <div className={styles.userAvatar}>
              {(user?.displayName || user?.username || "A").charAt(0).toUpperCase()}
            </div>
            <span className={styles.userBadgeName}>{user?.displayName || user?.username || "Admin"}</span>
          </div>

          <button onClick={handleLogout} className={styles.logoutBtn} title="Sign Out">
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`${styles.sidebar} ${mobileMenuOpen ? styles.sidebarOpen : ""}`}>
        <div className={styles.sidebarMobileHeader}>
          <div className={styles.brandLink}>
            <span>Navigation Menu</span>
          </div>
          <button
            type="button"
            className={styles.sidebarCloseBtn}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <ul className={styles.sidebarMenu}>
          <li className={styles.sidebarSectionHeader}>Overview</li>
          <li className={styles.sidebarItem}>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className={`${styles.sidebarLink} ${pathname === "/admin" ? styles.sidebarLinkActive : ""}`}
            >
              <span className={styles.sidebarLinkLeft}>
                <IconDashboard size={16} />
                <span>Dashboard</span>
              </span>
            </Link>
          </li>

          <li className={styles.sidebarSectionHeader} style={{ marginTop: "1rem" }}>
            Content Management
          </li>
          <li className={styles.sidebarItem}>
            <Link
              href="/admin/posts"
              onClick={() => setMobileMenuOpen(false)}
              className={`${styles.sidebarLink} ${pathname === "/admin/posts" ? styles.sidebarLinkActive : ""}`}
            >
              <span className={styles.sidebarLinkLeft}>
                <IconFileText size={16} />
                <span>All Posts</span>
              </span>
            </Link>
          </li>
          <li className={styles.sidebarItem}>
            <Link
              href="/admin/posts/new"
              onClick={() => setMobileMenuOpen(false)}
              className={`${styles.sidebarLink} ${pathname === "/admin/posts/new" ? styles.sidebarLinkActive : ""}`}
            >
              <span className={styles.sidebarLinkLeft}>
                <IconEdit size={16} />
                <span>Add New Post</span>
              </span>
            </Link>
          </li>
          <li className={styles.sidebarItem}>
            <Link
              href="/admin/media"
              onClick={() => setMobileMenuOpen(false)}
              className={`${styles.sidebarLink} ${pathname === "/admin/media" ? styles.sidebarLinkActive : ""}`}
            >
              <span className={styles.sidebarLinkLeft}>
                <IconImage size={16} />
                <span>Media Library</span>
              </span>
            </Link>
          </li>

          <li className={styles.sidebarSectionHeader} style={{ marginTop: "1rem" }}>
            System
          </li>
          <li className={styles.sidebarItem}>
            <Link
              href="/admin/settings"
              onClick={() => setMobileMenuOpen(false)}
              className={`${styles.sidebarLink} ${pathname === "/admin/settings" ? styles.sidebarLinkActive : ""}`}
            >
              <span className={styles.sidebarLinkLeft}>
                <IconSettings size={16} />
                <span>SEO & Settings</span>
              </span>
            </Link>
          </li>
        </ul>

        {/* Database-Free Notice in Sidebar */}
        <div
          style={{
            margin: "2rem 1rem 1rem",
            padding: "0.85rem",
            backgroundColor: "rgba(255, 255, 255, 0.03)",
            borderRadius: "var(--radius-md)",
            border: "1px solid rgba(255, 255, 255, 0.06)",
            fontSize: "0.725rem",
            color: "#94a3b8",
            lineHeight: 1.4,
          }}
        >
          <div style={{ color: "#38bdf8", fontWeight: 600, marginBottom: "0.35rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <IconFolder size={13} color="#38bdf8" />
            <span>Flat JSON Architecture</span>
          </div>
          Stored in <code style={{ color: "#e2e8f0" }}>data/blogs.json</code>. Zero external database dependencies.
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={styles.mainWrapper}>{children}</main>
    </div>
  );
}
