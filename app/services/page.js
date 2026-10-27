import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceCard from "@/components/ServiceCard";
import JsonLd from "@/components/JsonLd";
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

      {/* Header Banner */}
      <section className="section-sm section-bg-light">
        <div className="container">
          <Breadcrumbs items={breadcrumbItems} />
          <span className="badge">Service Directory</span>
          <h1 style={{ marginBottom: "1rem" }}>Comprehensive Web Development & Technical SEO Services</h1>
          <p style={{ fontSize: "1.15rem", maxWidth: "800px", color: "var(--text-body)" }}>
            Discover our 18 specialized service offerings. Every solution is delivered with clean architecture, sub-second performance, and verified technical SEO best practices.
          </p>
        </div>
      </section>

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
            <Link href="/contact" className="btn btn-primary btn-lg">
              Discuss Your Project Requirements →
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
