import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { IconCheck, IconArrowRight } from "@/components/Icons";
import { portfolioData } from "@/data/portfolioData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Work Capabilities & Architecture Case Studies",
  description:
    "Explore Prime Developer Solution's engineering capabilities: enterprise B2B platforms, headless Shopify e-commerce, AI product recommendation portals, and technical SEO migrations.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Work Capabilities", href: "/portfolio" },
  ];

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Prime Developer Solution Work Capabilities",
    description: "Production architectural blueprints and engineering case studies.",
    url: `${siteConfig.url}/portfolio`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/prime-developer-solution-logo.png`,
    },
  };

  return (
    <>
      <JsonLd data={portfolioSchema} />

      {/* Hero Header with Non-AI Tech Background */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
        badge="Production Blueprints"
        title="Work Capabilities & Architecture Case Studies"
        subtitle="A technical showcase of our full-stack web applications, headless e-commerce architectures, and technical SEO implementations."
      />

      {/* Projects Showcase */}
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
            {portfolioData.map((project) => (
              <div
                key={project.slug}
                className="card"
                style={{
                  padding: "2.5rem",
                  borderLeft: "5px solid var(--color-primary)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.25rem" }}>
                  <div>
                    <span className="badge badge-cyan" style={{ marginBottom: "0.5rem" }}>
                      {project.badge}
                    </span>
                    <h2 style={{ fontSize: "1.75rem", marginBottom: "0.25rem" }}>{project.title}</h2>
                    <div style={{ fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: 500 }}>
                      Industry Sector: {project.clientType}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                    <div
                      style={{
                        backgroundColor: "var(--bg-light-blue)",
                        padding: "0.5rem 1rem",
                        borderRadius: "var(--radius-md)",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "0.725rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Load Speed</div>
                      <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--color-primary)" }}>
                        {project.metrics.loadTime || "< 1.0s"}
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--bg-light-neutral)",
                        padding: "0.5rem 1rem",
                        borderRadius: "var(--radius-md)",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "0.725rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Architecture</div>
                      <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-heading)" }}>
                        {project.metrics.architecture}
                      </div>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: "1.05rem", lineHeight: 1.65, color: "var(--text-body)", marginBottom: "1.5rem" }}>
                  {project.summary}
                </p>

                <div className="grid-2" style={{ marginBottom: "1.75rem", gap: "1.5rem" }}>
                  <div style={{ backgroundColor: "var(--color-error-bg)", padding: "1.25rem", borderRadius: "var(--radius-md)", border: "1px solid rgba(239, 68, 68, 0.3)" }}>
                    <h4 style={{ color: "#EF4444", fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                      The Engineering Challenge
                    </h4>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-body)", margin: 0, lineHeight: 1.55 }}>
                      {project.challenge}
                    </p>
                  </div>

                  <div style={{ backgroundColor: "var(--color-success-bg)", padding: "1.25rem", borderRadius: "var(--radius-md)", border: "1px solid rgba(16, 185, 129, 0.3)" }}>
                    <h4 style={{ color: "var(--color-success)", fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                      The Implemented Solution
                    </h4>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-body)", margin: 0, lineHeight: 1.55 }}>
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Key Results */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <h4 style={{ fontSize: "1rem", marginBottom: "0.75rem", color: "var(--text-heading)" }}>
                    Key Architectural Outcomes:
                  </h4>
                  <ul style={{ listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "0.6rem" }}>
                    {project.results.map((res, rIdx) => (
                      <li key={rIdx} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "var(--text-body)" }}>
                        <IconCheck size={16} color="var(--color-success)" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Badges */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border-subtle)" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600, marginRight: "0.25rem" }}>
                      Technologies:
                    </span>
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          backgroundColor: "var(--bg-light-blue)",
                          color: "var(--text-heading)",
                          fontSize: "0.775rem",
                          fontWeight: 600,
                          padding: "0.25rem 0.65rem",
                          borderRadius: "var(--radius-sm)",
                          border: "1px solid var(--border-subtle)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link href="/contact" className="btn btn-primary btn-sm" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                    Discuss a Similar Project <IconArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="section-sm section-bg-neutral">
        <div className="container" style={{ textAlign: "center", maxWidth: "750px" }}>
          <h2>Have an Enterprise or Custom Application to Build?</h2>
          <p style={{ color: "var(--text-body)", marginBottom: "1.5rem" }}>
            We work closely with leadership teams to design and build scalable, secure web architectures tailored to your exact industry.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            Request an Architecture Consultation <IconArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
