import Link from "next/link";

export const metadata = {
  title: "404 - Page Not Found | Prime Developer Solution",
  description: "The page you are looking for does not exist or has been moved.",
};

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "65vh", display: "flex", alignItems: "center" }}>
      <div className="container" style={{ textAlign: "center", maxWidth: "600px" }}>
        <span className="badge badge-navy" style={{ marginBottom: "1rem" }}>Error 404</span>
        <h1 style={{ fontSize: "4rem", color: "var(--color-primary)", marginBottom: "0.5rem", lineHeight: 1 }}>
          404
        </h1>
        <h2 style={{ fontSize: "1.75rem", marginBottom: "1rem" }}>Page Not Found</h2>
        <p style={{ color: "var(--text-body)", fontSize: "1.05rem", marginBottom: "2rem" }}>
          The page or resource you requested could not be located. It may have been updated, renamed, or temporarily relocated.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">
            Return to Homepage
          </Link>
          <Link href="/services" className="btn btn-secondary">
            Browse Services
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}
