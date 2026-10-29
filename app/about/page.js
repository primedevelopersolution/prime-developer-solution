import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import {
  IconFactory,
  IconShoppingBag,
  IconBriefcase,
  IconCheck,
  IconArrowRight,
} from "@/components/Icons";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "About Prime Developer Solution | Web Engineering & Technical SEO",
  description:
    "Learn about Prime Developer Solution: our engineering philosophy, commitment to clean code, performance-first Next.js architecture, and technical SEO standards.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "About Company", href: "/about" },
  ];

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Prime Developer Solution",
    description: "Company overview, engineering principles, and technical standards of Prime Developer Solution.",
    url: `${siteConfig.url}/about`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/prime-developer-solution-logo.png`,
    },
  };

  return (
    <>
      <JsonLd data={aboutPageSchema} />

      {/* Page Header Banner with Non-AI Tech Background */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
        badge="About Prime Developer Solution"
        badgeType="navy"
        title="Engineering High-Performance Web Solutions for Growing Businesses"
        subtitle="We are a digital engineering and technical SEO agency dedicated to building robust, accessible, and fast web applications that solve real business challenges."
      />

      {/* Core Mission & Story */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", marginBottom: "4rem" }}>
            <div>
              <span className="badge">Our Purpose</span>
              <h2>Bridging the Gap Between Engineering Rigor and Commercial Success</h2>
              <p>
                Too many small and medium-sized businesses invest substantial budgets into websites that look attractive on the surface but are fundamentally crippled underneath: bloated with sluggish page builders, plagued by fragile plugin updates, inaccessible on smartphones, and invisible to search engines.
              </p>
              <p>
                Headquartered in <strong>Mumbai, Maharashtra</strong>, <strong>Prime Developer Solution</strong> delivers commercial web engineering and technical SEO services for enterprises across <strong>Mumbai, Pune, Thane, Navi Mumbai, and Pan-India</strong>, as well as international clients in the <strong>United States, United Kingdom, and the United Arab Emirates</strong>.
              </p>
              <p>
                We do not sell pre-packaged generic templates. Every website and web platform we engineer is tailored to our clients&apos; commercial objectives, written with clean, maintainable code, and optimized from the ground up for first-page Google search discoverability.
              </p>
            </div>

            <div>
              <div
                style={{
                  position: "relative",
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-xl)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <Image
                  src="/images/about-collaboration.jpg"
                  alt="Prime Developer Solution Software Engineers and System Architects Collaborating on High-Performance Web Architecture"
                  title="Prime Developer Solution Engineering Team - Modern Full-Stack Development and SEO Architecture"
                  width={680}
                  height={440}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    objectFit: "cover",
                  }}
                  priority
                />
              </div>
            </div>
          </div>

          {/* Who We Serve */}
          <div style={{ marginBottom: "4rem" }}>
            <div className="section-header">
              <span className="badge badge-navy">Target Audiences</span>
              <h2 className="section-title">Businesses We Support</h2>
              <p className="section-subtitle">
                Our engineering workflows are optimized for organizations that treat their website as an active business asset.
              </p>
            </div>

            <div className="grid-3">
              <div className="card">
                <div style={{ color: "var(--color-primary)", marginBottom: "0.75rem" }}>
                  <IconFactory size={32} />
                </div>
                <h3>Industrial & B2B Manufacturers</h3>
                <p>
                  Companies that require clear product specification catalogs, interactive sizing tools (such as CFM calculators), and frictionless lead generation funnels for facility managers and commercial buyers.
                </p>
              </div>

              <div className="card">
                <div style={{ color: "var(--color-primary)", marginBottom: "0.75rem" }}>
                  <IconShoppingBag size={32} />
                </div>
                <h3>E-Commerce & Retail Brands</h3>
                <p>
                  Merchants seeking to escape sluggish template platforms through custom headless storefronts that offer sub-second page transitions, instant filtering, and higher mobile checkout conversions.
                </p>
              </div>

              <div className="card">
                <div style={{ color: "var(--color-primary)", marginBottom: "0.75rem" }}>
                  <IconBriefcase size={32} />
                </div>
                <h3>Professional Service Firms</h3>
                <p>
                  Consultants, legal practices, engineering firms, and medical practices that need an authoritative digital presence that projects credibility and ranks in competitive local and regional searches.
                </p>
              </div>
            </div>
          </div>

          {/* Our Core Principles */}
          <div className="section-bg-neutral" style={{ padding: "clamp(1.5rem, 4vw, 3rem)", borderRadius: "var(--radius-xl)", marginBottom: "4rem" }}>
            <div style={{ maxWidth: "700px", marginBottom: "2.5rem" }}>
              <span className="badge">Our Philosophy</span>
              <h2>How We Approach Web Development & Technical Problem-Solving</h2>
              <p style={{ color: "var(--text-body)" }}>
                We believe that reliable software is built on clear discipline, rigorous testing, and transparent communication.
              </p>
            </div>

            <div className="grid-2">
              <div style={{ display: "flex", gap: "1rem" }}>
                <div style={{ color: "var(--color-primary)", fontSize: "1.5rem", fontWeight: 700 }}>01</div>
                <div>
                  <h4>Zero Unnecessary Bloat</h4>
                  <p style={{ fontSize: "0.925rem" }}>
                    We avoid massive multi-megabyte UI libraries and fragile plugin dependencies. By writing semantic HTML, modular React components, and pure CSS tokens, your site stays lean and lightning fast.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <div style={{ color: "var(--color-primary)", fontSize: "1.5rem", fontWeight: 700 }}>02</div>
                <div>
                  <h4>Search Engines Are First-Class Citizens</h4>
                  <p style={{ fontSize: "0.925rem" }}>
                    Technical SEO is not an afterthought added post-launch. We design the information architecture, canonical URL rules, schema graphs, and rendering models for maximum crawler accessibility from line one.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <div style={{ color: "var(--color-primary)", fontSize: "1.5rem", fontWeight: 700 }}>03</div>
                <div>
                  <h4>Mobile-First Responsive Engineering</h4>
                  <p style={{ fontSize: "0.925rem" }}>
                    We test every page systematically on real mobile devices, ensuring touch targets are generous, text remains legible without zooming, and navigation behaves naturally.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <div style={{ color: "var(--color-primary)", fontSize: "1.5rem", fontWeight: 700 }}>04</div>
                <div>
                  <h4>Transparent Communication</h4>
                  <p style={{ fontSize: "0.925rem" }}>
                    We discuss project timelines, technical constraints, and trade-offs candidly. You will always know what is being built, why specific technologies were chosen, and how your project is progressing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Production Engineering Infrastructure Specifications */}
          <div style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-xl)", padding: "clamp(1.5rem, 4vw, 3rem) clamp(1.25rem, 3.5vw, 2.5rem)", marginBottom: "4rem" }}>
            <div style={{ maxWidth: "750px", marginBottom: "2.5rem" }}>
              <span className="badge badge-navy">Technical Architecture</span>
              <h2 style={{ fontSize: "1.85rem", marginBottom: "0.5rem" }}>The Prime Developer Solution Engineering Standard</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                We structure every client engagement around verified, modern software development practices. Here is how our architecture differs fundamentally from generic web design agencies.
              </p>
            </div>

            <div className="grid-3" style={{ marginBottom: "2rem" }}>
              <div style={{ backgroundColor: "var(--bg-light-blue)", padding: "1.5rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-subtle)" }}>
                <h4 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "var(--color-primary)" }}>Frontend Architecture</h4>
                <p style={{ fontSize: "0.875rem", color: "var(--text-body)", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                  Engineered using Next.js App Router and React Server Components. Pages are statically generated or server-rendered on demand, completely eliminating client-side rendering bottlenecks.
                </p>
                <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-heading)" }}>
                  Key Deliverable: &lt; 1.0s LCP Core Web Vitals
                </div>
              </div>

              <div style={{ backgroundColor: "var(--bg-light-blue)", padding: "1.5rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-subtle)" }}>
                <h4 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "var(--color-primary)" }}>Technical SEO Engine</h4>
                <p style={{ fontSize: "0.875rem", color: "var(--text-body)", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                  Every page carries connected Schema.org JSON-LD entity graphs, dynamic sitemaps, canonical tags, and Open Graph metadata, ensuring zero indexation warnings in Google Search Console.
                </p>
                <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-heading)" }}>
                  Key Deliverable: 100% Rich Results Compatibility
                </div>
              </div>

              <div style={{ backgroundColor: "var(--bg-light-blue)", padding: "1.5rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-subtle)" }}>
                <h4 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "var(--color-primary)" }}>Infrastructure & Cloud</h4>
                <p style={{ fontSize: "0.875rem", color: "var(--text-body)", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                  Deployable to global edge serverless networks (Vercel) or hardened Ubuntu Linux VPS instances with Nginx reverse proxy, automated SSL auto-renewals, and PM2 process persistence.
                </p>
                <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-heading)" }}>
                  Key Deliverable: 99.9% Uptime with Atomic Rollbacks
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
            <h2>Let&apos;s Discuss How We Can Help Your Business</h2>
            <p style={{ marginBottom: "1.5rem" }}>
              Whether you need a new corporate website, a complete technical SEO overhaul, or a custom web application, we are ready to assist.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                Schedule a Consultation <IconArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn btn-secondary btn-lg">
                Browse Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
