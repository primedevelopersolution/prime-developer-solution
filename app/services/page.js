import Link from "next/link";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import JsonLd from "@/components/JsonLd";
import { IconArrowRight } from "@/components/Icons";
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

  // Group services by category
  const categories = [
    {
      name: "Web Development & Frontend Engineering",
      slug: "web-development",
      description: "Modern, component-driven web applications built with Next.js and React for superior speed and conversion rates.",
      services: servicesData.filter((s) => s.category === "Web Development"),
    },
    {
      name: "Technical SEO & Search Optimization",
      slug: "technical-seo",
      description: "Deep technical audits, Schema.org JSON-LD, crawl budget optimization, and Core Web Vitals speed tuning.",
      services: servicesData.filter((s) => s.category === "Technical SEO"),
    },
    {
      name: "Cloud Infrastructure, VPS & Support",
      slug: "cloud-support",
      description: "Reliable production deployments on Vercel and Ubuntu Linux VPS servers, SSL security, and business email administration.",
      services: servicesData.filter((s) => s.category === "Cloud & Support"),
    },
    {
      name: "Backend Engineering & Modern Integrations",
      slug: "backend-integrations",
      description: "Custom REST APIs, third-party webhook integrations, payment gateways, and Groq LLM AI integration.",
      services: servicesData.filter((s) => s.category === "Backend & Integration"),
    },
  ];

  // Schema ItemList
  const serviceListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Prime Developer Solution Services Directory",
    description: "Complete catalogue of specialized web development and technical SEO services.",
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
        badge="Service Directory"
        title="Comprehensive Web Development & Technical SEO Services"
        subtitle="Discover our 18 specialized service offerings. Every solution is delivered with clean architecture, sub-second performance, and verified technical SEO best practices."
      />

      {/* Categorized Services Directory */}
      <section className="section">
        <div className="container">
          {categories.map((category, catIdx) => (
            <div
              key={category.slug}
              style={{
                marginBottom: catIdx === categories.length - 1 ? 0 : "4rem",
              }}
            >
              <div style={{ marginBottom: "2rem" }}>
                <span className="badge badge-navy">Domain Category</span>
                <h2 style={{ fontSize: "1.85rem", marginBottom: "0.5rem" }}>{category.name}</h2>
                <p style={{ color: "var(--text-muted)", maxWidth: "700px" }}>{category.description}</p>
              </div>

              <div className="grid-3">
                {category.services.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          ))}

          {/* Enterprise Engineering Delivery Standards */}
          <div style={{ marginTop: "4rem", backgroundColor: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-xl)", padding: "3rem 2.5rem" }}>
            <div style={{ maxWidth: "720px", marginBottom: "2.5rem" }}>
              <span className="badge badge-navy">Quality Assurance</span>
              <h2 style={{ fontSize: "1.85rem", marginBottom: "0.5rem" }}>Standard on Every Prime Developer Solution Build</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                Regardless of whether we are developing a single landing page or deploying an enterprise Linux VPS infrastructure, these core technical standards are integrated into every engagement.
              </p>
            </div>

            <div className="grid-2">
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700 }}>
                  01
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", marginBottom: "0.35rem" }}>Sub-1.2s Core Web Vitals Guarantee</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-body)", lineHeight: 1.6 }}>
                    Every page is optimized with modern Next.js image components, responsive srcset breakpoints, CSS token variables, and preloaded system fonts to score 95+ in Google Lighthouse.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700 }}>
                  02
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", marginBottom: "0.35rem" }}>Automated Schema.org JSON-LD Graphs</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-body)", lineHeight: 1.6 }}>
                    We automatically embed structured data for your Organization, Services, Breadcrumbs, FAQs, and Articles so search engine bots categorize your business with verified rich snippets.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700 }}>
                  03
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", marginBottom: "0.35rem" }}>Zero-Bloat CSS & Semantic Codebase</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-body)", lineHeight: 1.6 }}>
                    We avoid heavy utility libraries, slow page builder DOM nesting, and fragile plugins. Your site remains lightweight, accessible for screen readers, and easily maintained by any engineer.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700 }}>
                  04
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", marginBottom: "0.35rem" }}>100% Repository & Asset Ownership</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-body)", lineHeight: 1.6 }}>
                    You own 100% of your source code, configuration files, and assets with zero proprietary platform lock-in. Full GitHub repository access is transferred to your team upon launch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="section-sm section-bg-neutral">
        <div className="container" style={{ textAlign: "center", maxWidth: "800px" }}>
          <span className="badge">Custom Scoping</span>
          <h2>Have a Specific or Complex Project in Mind?</h2>
          <p style={{ fontSize: "1.05rem", color: "var(--text-body)", marginBottom: "2rem" }}>
            Many client projects require a combination of custom frontend development, specialized backend APIs, and tailored technical SEO. We are happy to review your exact requirements and provide a custom proposal.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-primary btn-lg" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              Discuss Your Project Requirements <IconArrowRight size={18} />
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="btn btn-secondary btn-lg"
            >
              Email Us Directly
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
