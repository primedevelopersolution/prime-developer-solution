"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@/components/Icons";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Invalid username or password. Please try again.");
        setLoading(false);
        return;
      }

      // Success -> Redirect to Admin Dashboard
      router.push("/admin");
      router.refresh();
    } catch {
      setError("An unexpected network error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "var(--bg-light-blue)",
        padding: "2rem 1rem",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-xl)",
          padding: "clamp(1.75rem, 5vw, 2.5rem) clamp(1.25rem, 4vw, 2rem)",
          boxShadow: "var(--shadow-xl)",
        }}
      >
        {/* Logo and Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1rem",
            }}
          >
            <Image
              src="/prime-developer-solution-logo.png"
              alt="Prime Developer Solution"
              width={180}
              height={48}
              style={{ height: "48px", width: "auto" }}
              priority
            />
          </div>
          <h1
            style={{
              fontSize: "1.35rem",
              fontWeight: 700,
              color: "var(--text-heading)",
              marginBottom: "0.25rem",
            }}
          >
            Administrator Login
          </h1>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Sign in to access your Blog Content & SEO Manager
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            style={{
              backgroundColor: "var(--color-error-bg)",
              border: "1px solid var(--color-error)",
              color: "#991b1b",
              padding: "0.75rem 1rem",
              borderRadius: "var(--radius-md)",
              fontSize: "0.85rem",
              marginBottom: "1.25rem",
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1.25rem" }}>
            <label
              htmlFor="username"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "var(--text-heading)",
                marginBottom: "0.4rem",
              }}
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
              autoComplete="username"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-medium)",
                fontSize: "0.95rem",
                backgroundColor: "var(--bg-input)",
                color: "var(--text-heading)",
                outline: "none",
                transition: "border-color var(--transition-fast)",
              }}
            />
          </div>

          <div style={{ marginBottom: "1.75rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.4rem",
              }}
            >
              <label
                htmlFor="password"
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "var(--text-heading)",
                }}
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--color-primary)",
                  fontSize: "0.75rem",
                  cursor: "pointer",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-medium)",
                fontSize: "0.95rem",
                backgroundColor: "var(--bg-input)",
                color: "var(--text-heading)",
                outline: "none",
                transition: "border-color var(--transition-fast)",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.85rem 1.25rem",
              backgroundColor: "var(--color-primary)",
              color: "#ffffff",
              border: "none",
              borderRadius: "var(--radius-md)",
              fontSize: "0.95rem",
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              transition: "background-color var(--transition-fast)",
            }}
          >
            {loading ? "Authenticating..." : "Sign In to Admin Panel"}
            {!loading && <IconArrowRight size={16} />}
          </button>
        </form>

        {/* Back to Site */}
        <div style={{ textAlign: "center", marginTop: "1.75rem" }}>
          <Link
            href="/"
            style={{
              fontSize: "0.825rem",
              color: "var(--text-muted)",
              textDecoration: "none",
            }}
          >
            ← Back to Prime Developer Solution Website
          </Link>
        </div>
      </div>
    </div>
  );
}
