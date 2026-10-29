import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import {
  IconCheck,
  IconArrowRight,
  IconShield,
  IconZap,
} from "@/components/Icons";
import { servicesData } from "@/data/servicesData";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${siteConfig.url}/services/${service.slug}`,
      images: [
        {
          url: "/prime-developer-solution-logo.png",
          width: 1024,
          height: 1024,
          alt: service.title,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.title, href: `/services/${service.slug}` },
  ];

  // Find 3 related services in the same or adjacent category
  const relatedServices = servicesData
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  // Schema.org Service & FAQPage
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/prime-developer-solution-logo.png`,
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Navi Mumbai" },
      { "@type": "City", name: "Thane" },
      { "@type": "AdministrativeArea", name: "Maharashtra" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "AdministrativeArea", name: "Worldwide" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.category,
      itemListElement: service.deliverables.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item,
        },
      })),
    },
  };

  const faqSchema = service.faqs && service.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  } : null;

  return (
    <>
      <JsonLd data={serviceSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Hero Header with Non-AI Tech Background */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
        badge={service.category}
        title={service.title}
        subtitle={service.shortDescription}
      />

      {/* Main Content Section */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "flex-start", gap: "3rem", marginBottom: "4rem" }}>
            {/* Left Column: Overview & Deliverables */}
            <div>
              <div style={{ marginBottom: "2.5rem" }}>
                <span className="badge badge-navy">Strategic Overview</span>
                <h2 style={{ fontSize: "1.85rem", marginBottom: "1rem" }}>Engineering Capabilities & Approach</h2>
                <p style={{ fontSize: "1.05rem", lineHeight: 1.75, color: "var(--text-body)", textAlign: "justify", textJustify: "inter-word" }}>
                  {service.overview}
                </p>
              </div>

              {/* Tangible Deliverables */}
              <div style={{ marginBottom: "2.5rem" }}>
                <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>What We Deliver</h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  {service.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.75rem",
                        fontSize: "0.95rem",
                        color: "var(--text-body)",
                      }}
                    >
                      <span style={{ color: "var(--color-primary)", marginTop: "2px" }}>
                        <IconCheck size={18} color="var(--color-primary)" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Highlights */}
              <div style={{ marginBottom: "2.5rem" }}>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.85rem" }}>Technical Specifications</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {service.technicalHighlights.map((tech, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: "var(--bg-light-blue)",
                        color: "var(--color-navy)",
                        padding: "0.4rem 0.85rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.825rem",
                        fontWeight: 600,
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Service Feature Image & Consultation Box */}
            <div>
              <div
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-lg)",
                  border: "1px solid var(--border-subtle)",
                  padding: "1.75rem",
                  marginBottom: "2rem",
                  textAlign: "center",
                }}
              >
                {/* Authentic Photographic Feature Image */}
                <div
                  style={{
                    position: "relative",
                    borderRadius: "var(--radius-lg)",
                    overflow: "hidden",
                    marginBottom: "1.5rem",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <Image
                    src={service.image || "/images/page-hero-bg.jpg"}
                    alt={`${service.title} - Modern Engineering Architecture by Prime Developer Solution`}
                    title={`${service.title} - Prime Developer Solution Web Engineering & Search Optimization`}
                    width={400}
                    height={220}
                    style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                    priority
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "1.5rem",
                    fontSize: "0.825rem",
                    fontWeight: 600,
                    color: "var(--text-heading)",
                    paddingBottom: "1.25rem",
                    borderBottom: "1px solid var(--border-subtle)",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <IconZap size={16} color="var(--color-primary)" />
                    <span>Sub-1.0s Speed</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <IconShield size={16} color="var(--color-primary)" />
                    <span>Production Grade</span>
                  </div>
                </div>

                {/* Business Value Highlight */}
                <div
                  style={{
                    backgroundColor: "var(--bg-light-blue)",
                    borderLeft: "4px solid var(--color-primary)",
                    padding: "1rem 1.25rem",
                    borderRadius: "0 var(--radius-sm) var(--radius-sm) 0",
                    textAlign: "left",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: "0.775rem", textTransform: "uppercase", color: "var(--color-primary)", marginBottom: "0.25rem" }}>
                    Expected Commercial Value
                  </div>
                  <p style={{ fontSize: "0.925rem", lineHeight: 1.65, color: "var(--text-heading)", margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    {service.businessBenefit}
                  </p>
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="btn btn-primary"
                  style={{ width: "100%", marginBottom: "0.6rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.45rem" }}
                >
                  Request a Consultation <IconArrowRight size={15} />
                </Link>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="btn btn-secondary"
                  style={{ width: "100%", display: "block", textAlign: "center" }}
                >
                  Call: {siteConfig.phoneFormatted}
                </a>
              </div>
            </div>
          </div>

          {/* Service Architecture & Delivery Specifications Table */}
          <div style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-xl)", padding: "clamp(1.25rem, 3.5vw, 2.5rem) clamp(1rem, 3vw, 2rem)", marginBottom: "4rem", overflow: "hidden" }}>
            <div style={{ maxWidth: "700px", marginBottom: "1.75rem" }}>
              <span className="badge">Production Standards</span>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Technical Specifications for {service.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.925rem" }}>
                Every engagement follows strict engineering protocols to guarantee security, search indexation, and operational longevity.
              </p>
            </div>

            <div className="table-responsive">
              <table style={{ width: "100%", minWidth: "520px", borderCollapse: "collapse", textAlign: "left", fontSize: "0.9rem" }}>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--text-heading)", width: "30%", backgroundColor: "var(--bg-light-blue)" }}>Core Framework & Runtime</th>
                    <td style={{ padding: "0.85rem 1rem", color: "var(--text-body)" }}>Next.js App Router (React 19), Node.js, and pure CSS variables (Zero bloated UI dependencies)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--text-heading)", backgroundColor: "var(--bg-light-blue)" }}>Rendering Strategy</th>
                    <td style={{ padding: "0.85rem 1rem", color: "var(--text-body)" }}>Static Site Generation (SSG) with Server-Side Pre-Rendering (SSR) for instant sub-1.0s LCP</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--text-heading)", backgroundColor: "var(--bg-light-blue)" }}>Search Engine Optimization</th>
                    <td style={{ padding: "0.85rem 1rem", color: "var(--text-body)" }}>Full Schema.org JSON-LD structured data, dynamic XML sitemaps, canonical tags, and Open Graph metadata</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--text-heading)", backgroundColor: "var(--bg-light-blue)" }}>Security & Data Integrity</th>
                    <td style={{ padding: "0.85rem 1rem", color: "var(--text-body)" }}>SSL / TLS encryption, strict CORS, authenticated SMTP form delivery via Nodemailer, and edge isolation</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--text-heading)", backgroundColor: "var(--bg-light-blue)" }}>Ownership & Licensing</th>
                    <td style={{ padding: "0.85rem 1rem", color: "var(--text-body)" }}>100% full repository source code and asset ownership transferred upon project delivery</td>
                  </tr>
                  <tr>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--text-heading)", backgroundColor: "var(--bg-light-blue)" }}>Delivery & Verification</th>
                    <td style={{ padding: "0.85rem 1rem", color: "var(--text-body)" }}>Pre-launch Lighthouse audit, Google Rich Results validation, and live automated lead notification testing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Geographic Search Authority & Delivery Scope (Mumbai, Maharashtra, India & Worldwide) */}
          <div style={{ backgroundColor: "var(--bg-light-blue)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-xl)", padding: "clamp(1.5rem, 4vw, 2.75rem) clamp(1.25rem, 3.5vw, 2.25rem)", marginBottom: "4rem" }}>
            <div style={{ width: "100%", marginBottom: "1.5rem" }}>
              <span className="badge badge-navy">Geographic Search Authority</span>
              <h3 style={{ fontSize: "1.6rem", marginBottom: "0.85rem" }}>
                Delivering {service.title} in Mumbai, Maharashtra, Pan-India & Global Markets
              </h3>
              <p style={{ color: "var(--text-body)", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "1.25rem", textAlign: "justify", textJustify: "inter-word" }}>
                Prime Developer Solution engineers <strong>{service.title.toLowerCase()}</strong> to rank on the first page of Google for clients searching in <strong>Mumbai, Thane, Navi Mumbai, Pune, and throughout Maharashtra</strong>. Every build carries connected Schema.org LocalBusiness microdata, geographic coordinates, and targeted meta keywords that signal immediate regional relevance to Googlebot.
              </p>
              <p style={{ color: "var(--text-body)", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "1.5rem", textAlign: "justify", textJustify: "inter-word" }}>
                Beyond regional search dominance in India, our Next.js and cloud architectures are engineered for international commercial discovery. Clients in the <strong>United States, United Kingdom, UAE / Dubai, and Europe</strong> benefit from global edge serverless CDN routing, sub-second TTFB, and strict compliance with international search crawler directives.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", fontSize: "0.85rem", color: "var(--color-primary)", fontWeight: 600 }}>
                <span>✓ Mumbai Corporate Delivery</span>
                <span>•</span>
                <span>✓ Maharashtra Industrial MIDC Coverage</span>
                <span>•</span>
                <span>✓ Pan-India Service Scope</span>
                <span>•</span>
                <span>✓ Global International Deployments</span>
              </div>
            </div>
          </div>

          {/* Common Problems Solved Section */}
          {service.commonProblemsSolved && service.commonProblemsSolved.length > 0 && (
            <div className="section-bg-neutral" style={{ padding: "3.5rem 2.5rem", borderRadius: "var(--radius-xl)", marginBottom: "4rem", border: "1px solid var(--border-subtle)" }}>
              <div style={{ maxWidth: "720px", marginBottom: "2.5rem" }}>
                <span className="badge badge-navy">Challenges Resolved</span>
                <h2 style={{ fontSize: "1.85rem", marginBottom: "0.5rem" }}>Common Problems Solved by This Service</h2>
                <p style={{ color: "var(--text-body)", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>
                  We engineer durable solutions that eliminate these frequent technical roadblocks and revenue bottlenecks.
                </p>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    service.commonProblemsSolved.length === 4
                      ? "repeat(auto-fit, minmax(min(100%, 300px), 1fr))"
                      : "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                  gap: "1.5rem",
                }}
              >
                {service.commonProblemsSolved.map((prob, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      backgroundColor: "var(--bg-card)",
                      padding: "1.75rem",
                      borderRadius: "var(--radius-lg)",
                      border: "1px solid var(--border-subtle)",
                      borderTop: "3px solid var(--color-primary)",
                      boxShadow: "var(--shadow-sm)",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "1rem",
                        paddingBottom: "0.75rem",
                        borderBottom: "1px solid var(--border-subtle)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          color: "var(--color-primary)",
                          backgroundColor: "var(--bg-light-blue)",
                          padding: "0.25rem 0.6rem",
                          borderRadius: "var(--radius-sm)",
                          border: "1px solid var(--border-subtle)",
                        }}
                      >
                        Challenge 0{idx + 1}
                      </span>
                      <IconShield size={16} color="var(--color-primary)" />
                    </div>
                    <p
                      style={{
                        fontSize: "0.95rem",
                        color: "var(--text-heading)",
                        lineHeight: 1.65,
                        margin: 0,
                        textAlign: "justify",
                        textJustify: "inter-word",
                        fontWeight: 500,
                      }}
                    >
                      {prob}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Capabilities */}
          <div style={{ marginBottom: "4rem" }}>
            <div className="section-header">
              <span className="badge badge-navy">Related Capabilities</span>
              <h2 className="section-title">Frequently Paired Services</h2>
            </div>
            <div className="grid-3">
              {relatedServices.map((rel) => (
                <div key={rel.slug} className="card">
                  <span className="badge badge-cyan" style={{ marginBottom: "0.5rem" }}>{rel.category}</span>
                  <h4 style={{ fontSize: "1.15rem", marginBottom: "0.5rem" }}>{rel.title}</h4>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: "1rem", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    {rel.shortDescription}
                  </p>
                  <Link
                    href={`/services/${rel.slug}`}
                    style={{ fontWeight: 600, color: "var(--color-primary)", fontSize: "0.9rem", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
                  >
                    Learn More <IconArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Dedicated FAQs for this Service (Positioned at the Very End Before the Footer) */}
          {service.faqs && service.faqs.length > 0 && (
            <div style={{ maxWidth: "860px", margin: "0 auto" }}>
              <div className="section-header">
                <span className="badge">Service FAQs</span>
                <h2 className="section-title">Frequently Asked Questions</h2>
                <p className="section-subtitle">
                  Key answers regarding deliverables, technical specifications, and timelines for {service.title.toLowerCase()}.
                </p>
              </div>
              <FaqAccordion items={service.faqs.slice(0, 4)} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
