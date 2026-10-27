import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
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
          url: service.image || "/images/hero-main.jpg",
          width: 1200,
          height: 630,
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
      logo: `${siteConfig.url}/prime-developer-solution-logo.jpg`,
    },
    areaServed: {
      "@type": "Country",
      name: "Worldwide",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.category,
      itemListElement: service.deliverables.map((item, idx) => ({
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

      {/* Header Banner */}
      <section className="section-sm section-bg-light">
        <div className="container">
          <Breadcrumbs items={breadcrumbItems} />
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
            <span className="badge">{service.category}</span>
            {service.badge && <span className="badge badge-cyan">{service.badge}</span>}
          </div>
          <h1 style={{ marginBottom: "1rem" }}>{service.title}</h1>
          <p style={{ fontSize: "1.2rem", maxWidth: "800px", color: "var(--text-body)", lineHeight: 1.6 }}>
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "flex-start", gap: "3rem", marginBottom: "4rem" }}>
            {/* Left Column: Overview & Deliverables */}
            <div>
              <div style={{ marginBottom: "2.5rem" }}>
                <span className="badge badge-navy">Strategic Overview</span>
                <h2 style={{ fontSize: "1.85rem", marginBottom: "1rem" }}>Engineering Capabilities & Approach</h2>
                <p style={{ fontSize: "1.05rem", lineHeight: 1.7, color: "var(--text-body)" }}>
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
                      <span
                        style={{
                          color: "var(--color-primary)",
                          fontWeight: "bold",
                          fontSize: "1.1rem",
                          lineHeight: 1,
                        }}
                      >
                        ✓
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

            {/* Right Column: Visual Card & Quick Action */}
            <div>
              <div
                style={{
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-lg)",
                  border: "1px solid var(--border-subtle)",
                  marginBottom: "2rem",
                }}
              >
                <Image
                  src={service.image || "/images/hero-main.jpg"}
                  alt={`${service.title} - Prime Developer Solution`}
                  width={600}
                  height={400}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>

              {/* Business Value Highlight Card */}
              <div
                className="card"
                style={{
                  backgroundColor: "var(--bg-light-neutral)",
                  borderLeft: "4px solid var(--color-primary)",
                  marginBottom: "2rem",
                }}
              >
                <h4 style={{ color: "var(--color-primary)", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                  Expected Business Impact
                </h4>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--color-navy)", margin: 0 }}>
                  {service.businessBenefit}
                </p>
              </div>

              {/* Direct Project Inquiry Card */}
              <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
                <h4 style={{ marginBottom: "0.5rem" }}>Need This Service for Your Business?</h4>
                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                  Get in touch with our engineering team for an in-depth technical consultation and customized proposal.
                </p>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="btn btn-primary"
                  style={{ width: "100%", marginBottom: "0.75rem" }}
                >
                  Request a Consultation →
                </Link>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="btn btn-secondary"
                  style={{ width: "100%" }}
                >
                  Call: {siteConfig.phoneFormatted}
                </a>
              </div>
            </div>
          </div>

          {/* Common Problems Solved Section */}
          {service.commonProblemsSolved && service.commonProblemsSolved.length > 0 && (
            <div className="section-bg-neutral" style={{ padding: "3rem", borderRadius: "var(--radius-xl)", marginBottom: "4rem" }}>
              <div style={{ maxWidth: "700px", marginBottom: "2rem" }}>
                <span className="badge badge-navy">Challenges Resolved</span>
                <h2>Common Problems Solved by This Service</h2>
              </div>
              <div className="grid-2">
                {service.commonProblemsSolved.map((prob, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.75rem",
                      backgroundColor: "var(--color-white)",
                      padding: "1.25rem",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    <span style={{ color: "#EF4444", fontSize: "1.2rem", lineHeight: 1 }}>✕</span>
                    <span style={{ fontSize: "0.925rem", color: "var(--text-body)", lineHeight: 1.55 }}>
                      {prob}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQs for this Service */}
          {service.faqs && service.faqs.length > 0 && (
            <div style={{ maxWidth: "840px", margin: "0 auto 4rem auto" }}>
              <div className="section-header">
                <span className="badge">Specific Answers</span>
                <h2 className="section-title">Frequently Asked Questions</h2>
                <p className="section-subtitle">
                  Common questions regarding {service.title.toLowerCase()}.
                </p>
              </div>
              <FaqAccordion items={service.faqs} />
            </div>
          )}

          {/* Related Capabilities */}
          <div>
            <div className="section-header">
              <span className="badge badge-navy">Related Capabilities</span>
              <h2 className="section-title">Frequently Paired Services</h2>
            </div>
            <div className="grid-3">
              {relatedServices.map((rel) => (
                <div key={rel.slug} className="card">
                  <span className="badge badge-cyan" style={{ marginBottom: "0.5rem" }}>{rel.category}</span>
                  <h4 style={{ fontSize: "1.15rem", marginBottom: "0.5rem" }}>{rel.title}</h4>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                    {rel.shortDescription}
                  </p>
                  <Link
                    href={`/services/${rel.slug}`}
                    style={{ fontWeight: 600, color: "var(--color-primary)", fontSize: "0.9rem" }}
                  >
                    Learn More →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
