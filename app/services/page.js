import Link from "next/link";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import JsonLd from "@/components/JsonLd";
import { IconArrowRight, IconCheck, IconZap, IconShield, IconCode, IconCpu } from "@/components/Icons";
import { servicesData } from "@/data/servicesData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Professional Web Development & Technical SEO Services",
  description:
    "Explore our complete catalogue of 18 specialized web engineering services: Next.js development, custom e-commerce, technical SEO audits, Linux VPS setup, and API integrations.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
  ];

  // Group services by category with comprehensive architectural descriptions
  const categories = [
    {
      name: "Web Development & Frontend Engineering",
      slug: "web-development",
      badge: "Frontend Architecture",
      intro:
        "Modern digital business requires web applications that load instantaneously, execute seamlessly across mobile and desktop viewports, and provide frictionless user experiences that maximize visitor-to-client conversion. We build exclusively on the Next.js App Router and React 19, eliminating the bloat, security vulnerabilities, and sluggish rendering typical of legacy CMS platforms like WordPress and monolithic site builders. By leveraging React Server Components (RSC), we reduce client-side JavaScript payloads by up to 70%, achieve sub-second Time to First Byte (TTFB), and ensure all user-facing content is instantly crawlable by search engine bots and AI discovery systems.",
      highlights: [
        "Next.js 15 App Router & React 19",
        "Sub-1.0s First Contentful Paint",
        "Zero-Bloat Vanilla CSS Variables",
        "WCAG 2.1 AA Accessibility Compliant",
      ],
      services: servicesData.filter((s) => s.category === "Web Development"),
    },
    {
      name: "Technical SEO & Search Optimization",
      slug: "technical-seo",
      badge: "Search Dominance",
      intro:
        "Rankings on first-page Google, Bing, and generative AI search engines (ChatGPT Search, Perplexity, Claude, Gemini) are governed by strict technical benchmarks: crawl efficiency, semantic DOM structure, page speed, and interconnected entity schema graphs. Our technical SEO services diagnose and resolve indexation bottlenecks, crawl budget waste, render-blocking scripts, and duplicate URL parameters. Every web property we engineer comes pre-configured with multi-entity Schema.org JSON-LD graphs, automated XML sitemaps, canonical link integrity, and sub-1.2s Core Web Vitals to systematically capture search intent across worldwide, national, and local geographic markets.",
      highlights: [
        "100% Core Web Vitals Pass Rate",
        "Multi-Entity Schema.org JSON-LD Graphs",
        "Crawl Budget & Rendering Audit",
        "AI Search Engine (GEO) Ready",
      ],
      services: servicesData.filter((s) => s.category === "Technical SEO"),
    },
    {
      name: "Cloud Infrastructure, VPS & Support",
      slug: "cloud-support",
      badge: "DevOps & Reliability",
      intro:
        "A fast frontend is only as reliable as the underlying hosting infrastructure. We architect hardened Ubuntu Linux Virtual Private Server (VPS) environments and edge-routed Vercel deployment pipelines designed for 99.99% operational uptime. Our server deployments feature Nginx reverse proxy configurations with HTTP/2 and HTTP/3 multiplexing, automated Let's Encrypt SSL rotation, UFW firewall rules, fail2ban intrusion prevention, and 24/7 endpoint synthetic latency monitoring. We eliminate single points of failure so your digital business runs uninterrupted under heavy global traffic spikes.",
      highlights: [
        "Hardened Ubuntu LTS & Nginx Proxy",
        "Automated Let's Encrypt SSL Rotation",
        "UFW Firewall & Fail2ban Hardening",
        "24/7 Synthetic Uptime & Latency Monitoring",
      ],
      services: servicesData.filter((s) => s.category === "Cloud & Support"),
    },
    {
      name: "Backend Engineering & Modern Integrations",
      slug: "backend-integrations",
      badge: "Backend & Systems",
      intro:
        "Enterprise web solutions demand resilient, type-safe backend systems capable of processing high-volume transactions, synchronizing customer records across CRMs, and orchestrating modern AI intelligence. We design scalable RESTful APIs and Node.js microservices with JWT token authentication, rate limiting, and robust database connection pooling. Furthermore, we build secure webhook bridges for payment gateways (Razorpay, Stripe), automated transactional email delivery via Nodemailer, and ultra-low latency Groq LLM AI integrations to transform static websites into dynamic, intelligent business assets.",
      highlights: [
        "High-Throughput Node.js Microservices",
        "Idempotent Payment & Webhook Handlers",
        "Nodemailer Transactional Email Engines",
        "Groq LLM AI Natural Language Endpoints",
      ],
      services: servicesData.filter((s) => s.category === "Backend & Integration"),
    },
  ];

  // Schema ItemList
  const serviceListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Prime Developer Solution Services Directory",
    description: "Complete catalogue of 18 specialized web development, technical SEO, and cloud engineering services.",
    itemListElement: servicesData.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${siteConfig.url}/services/${service.slug}`,
      description: service.shortDescription,
    })),
  };

  return (
    <>
      <JsonLd data={serviceListSchema} />

      {/* Hero Header Banner with Non-AI Tech Background */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
        badge="Enterprise Service Directory"
        title="Comprehensive Web Development & Technical SEO Services"
        subtitle="Explore our 18 specialized digital engineering services. Every solution is delivered with production-tested architecture, sub-second performance, and verified first-page search optimization."
      />

      {/* Architectural Philosophy Section */}
      <section className="section-sm" style={{ borderBottom: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-light-neutral)" }}>
        <div className="container">
          <div style={{ maxWidth: "880px", margin: "0 auto", textAlign: "center" }}>
            <span className="badge badge-navy">Our Engineering Philosophy</span>
            <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
              Engineered for Speed, Discoverability, and Commercial Longevity
            </h2>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.75, color: "var(--text-body)", marginBottom: "2rem" }}>
              At Prime Developer Solution, we reject short-lived templates, bloated site builders, and opaque proprietary platforms. We build web applications from clean, component-driven source code using Next.js, React, and modular CSS custom properties. Every line of code is structured for first-page search engine discoverability, enterprise security standards, and zero ongoing dependency lock-in.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", fontSize: "0.95rem", fontWeight: 600, color: "var(--text-heading)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <IconZap size={18} color="var(--color-primary)" />
                <span>Sub-1.2s LCP on Mobile</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <IconShield size={18} color="var(--color-primary)" />
                <span>Enterprise Production Grade</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <IconCode size={18} color="var(--color-primary)" />
                <span>100% Client Code Ownership</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <IconCpu size={18} color="var(--color-primary)" />
                <span>AI Search & Schema Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Services Directory */}
      <section className="section">
        <div className="container">
          {categories.map((category, catIdx) => (
            <div
              key={category.slug}
              style={{
                marginBottom: catIdx === categories.length - 1 ? 0 : "5rem",
              }}
            >
              {/* Informative Category Header */}
              <div
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-xl)",
                  padding: "2.5rem 2rem",
                  marginBottom: "2.5rem",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <span className="badge badge-navy">{category.badge}</span>
                    <h2 style={{ fontSize: "1.9rem", marginTop: "0.35rem", marginBottom: "0.75rem" }}>
                      {category.name}
                    </h2>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {category.highlights.map((h, i) => (
                      <span
                        key={i}
                        style={{
                          backgroundColor: "var(--bg-light-blue)",
                          color: "var(--color-primary)",
                          padding: "0.35rem 0.75rem",
                          borderRadius: "var(--radius-sm)",
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          border: "1px solid var(--border-subtle)",
                        }}
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                </div>

                <p style={{ color: "var(--text-body)", fontSize: "1.025rem", lineHeight: 1.75, width: "100%", margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  {category.intro}
                </p>
              </div>

              {/* Service Cards Grid for This Category */}
              <div className="grid-3">
                {category.services.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          ))}

          {/* Enterprise Engineering Delivery Standards */}
          <div
            style={{
              marginTop: "clamp(3rem, 6vw, 5rem)",
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-xl)",
              padding: "clamp(1.5rem, 4vw, 3.5rem) clamp(1.25rem, 3.5vw, 2.5rem)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <div style={{ maxWidth: "780px", marginBottom: "3rem" }}>
              <span className="badge badge-navy">Quality Assurance</span>
              <h2 style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
                Universal Standards Built into Every Prime Developer Solution Project
              </h2>
              <p style={{ color: "var(--text-body)", fontSize: "1.05rem", lineHeight: 1.7 }}>
                Whether deploying a single corporate landing page or engineering a multi-region Linux VPS infrastructure with custom API endpoints, these core technical standards are strictly guaranteed in every project delivery.
              </p>
            </div>

            <div className="grid-2" style={{ gap: "2.5rem 2rem" }}>
              <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700, fontSize: "1.1rem" }}>
                  01
                </div>
                <div>
                  <h4 style={{ fontSize: "1.15rem", marginBottom: "0.45rem", color: "var(--text-heading)" }}>Sub-1.2s Core Web Vitals Guarantee</h4>
                  <p style={{ fontSize: "0.925rem", color: "var(--text-body)", lineHeight: 1.65 }}>
                    Every template and route is engineered with optimized Next.js Image components, responsive breakpoints, zero-overhead CSS variables, and preloaded system fonts to score 95+ on Google Lighthouse across both desktop and mobile viewports.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700, fontSize: "1.1rem" }}>
                  02
                </div>
                <div>
                  <h4 style={{ fontSize: "1.15rem", marginBottom: "0.45rem", color: "var(--text-heading)" }}>Automated Schema.org JSON-LD Graphs</h4>
                  <p style={{ fontSize: "0.925rem", color: "var(--text-body)", lineHeight: 1.65 }}>
                    We automatically embed structured data for Organization, LocalBusiness, ProfessionalService, Breadcrumbs, FAQs, and TechArticles so search engine bots and AI answer engines index your entity with rich snippets.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700, fontSize: "1.1rem" }}>
                  03
                </div>
                <div>
                  <h4 style={{ fontSize: "1.15rem", marginBottom: "0.45rem", color: "var(--text-heading)" }}>Zero-Bloat Semantic Architecture</h4>
                  <p style={{ fontSize: "0.925rem", color: "var(--text-body)", lineHeight: 1.65 }}>
                    We reject bulky third-party UI frameworks, slow site builder DOM trees, and insecure plugins. Your codebase remains lightweight, fully accessible for screen readers, and easily maintained by any software engineer.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700, fontSize: "1.1rem" }}>
                  04
                </div>
                <div>
                  <h4 style={{ fontSize: "1.15rem", marginBottom: "0.45rem", color: "var(--text-heading)" }}>100% Repository & Asset Ownership</h4>
                  <p style={{ fontSize: "0.925rem", color: "var(--text-body)", lineHeight: 1.65 }}>
                    You own 100% of your source code, configuration files, and visual assets with zero proprietary platform lock-in. Full GitHub repository transfer and comprehensive deployment documentation are provided upon delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global & Local Search Authority Section */}
      <section className="section-sm" style={{ backgroundColor: "var(--bg-light-neutral)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="container">
          <div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center" }}>
            <span className="badge badge-navy">Global & Local Search Dominance</span>
            <h2 style={{ fontSize: "1.85rem", marginBottom: "1rem" }}>
              Engineered to Rank on First Page Across Mumbai, Maharashtra, Pan-India & Worldwide
            </h2>
            <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--text-body)", marginBottom: "1.5rem" }}>
              Every service offered by Prime Developer Solution is designed with geographic and semantic search signals. Whether your target clients search for web development in Mumbai and Maharashtra, enterprise Next.js engineering across India, or cloud VPS architecture internationally across the United States, United Kingdom, and UAE, our crawl-efficient architecture ensures maximum search visibility.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap", fontSize: "0.9rem", color: "var(--text-muted)" }}>
              <span>📍 Mumbai Central Hub</span>
              <span>•</span>
              <span>🇮🇳 Pan-India Reach (Delhi, Bengaluru, Pune, Hyderabad)</span>
              <span>•</span>
              <span>🌍 International Clients (USA, UK, UAE, Europe)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="section-sm">
        <div className="container" style={{ textAlign: "center", maxWidth: "820px" }}>
          <span className="badge">Custom Scoping</span>
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Ready to Elevate Your Digital Infrastructure?</h2>
          <p style={{ fontSize: "1.05rem", color: "var(--text-body)", lineHeight: 1.7, marginBottom: "2rem" }}>
            Many modern projects require an integrated solution combining custom Next.js frontend development, resilient backend APIs, and tailored technical SEO audits. Contact our engineering team for a detailed technical review and tailored proposal.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-primary btn-lg" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              Schedule Technical Consultation <IconArrowRight size={18} />
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="btn btn-secondary btn-lg"
            >
              Email Engineering Team Directly
            </a>
          </div>
        </div>
      </section>
    </>
  );
}