import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import { faqCategories } from "@/data/faqData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Frequently Asked Questions | Prime Developer Solution",
  description:
    "Find straightforward answers to common questions about our web development process, Next.js tech stack, technical SEO audits, pricing estimates, and cloud hosting.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FaqPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "FAQ", href: "/faq" },
  ];

  // Flatten all FAQs for Schema.org FAQPage
  const allFaqs = faqCategories.flatMap((cat) => cat.faqs);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* Header Banner */}
      <section className="section-sm section-bg-light">
        <div className="container">
          <Breadcrumbs items={breadcrumbItems} />
          <span className="badge">Knowledge & Answers</span>
          <h1 style={{ marginBottom: "1rem" }}>Frequently Asked Questions</h1>
          <p style={{ fontSize: "1.15rem", maxWidth: "800px", color: "var(--text-body)" }}>
            Clear, honest answers to common technical, operational, and commercial questions about our web development and technical SEO services.
          </p>
        </div>
      </section>

      {/* Categorized FAQs */}
      <section className="section">
        <div className="container" style={{ maxWidth: "900px" }}>
          {faqCategories.map((category, idx) => (
            <div
              key={category.id}
              style={{
                marginBottom: idx === faqCategories.length - 1 ? 0 : "3.5rem",
              }}
            >
              <div style={{ marginBottom: "1.5rem" }}>
                <span className="badge badge-navy">{category.title}</span>
                <h2 style={{ fontSize: "1.75rem" }}>{category.title} Questions</h2>
              </div>
              <FaqAccordion items={category.faqs} />
            </div>
          ))}

          {/* Still Have Questions CTA */}
          <div
            className="card"
            style={{
              marginTop: "4rem",
              textAlign: "center",
              padding: "3rem 2rem",
              backgroundColor: "var(--bg-light-blue)",
              border: "1px solid var(--border-medium)",
            }}
          >
            <h3 style={{ fontSize: "1.6rem", marginBottom: "0.75rem" }}>Still Have Questions About Your Project?</h3>
            <p style={{ maxWidth: "600px", margin: "0 auto 1.5rem auto", color: "var(--text-body)" }}>
              We are always happy to discuss specific architectural details, timelines, or feasibility constraints for your business.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Contact Our Team →
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn btn-secondary btn-lg"
              >
                Send Us an Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
