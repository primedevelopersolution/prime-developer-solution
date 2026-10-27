import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Contact Us | Prime Developer Solution",
  description:
    "Get in touch with Prime Developer Solution for web development, custom Next.js applications, technical SEO audits, and cloud deployment. Free consultation.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Contact Us", href: "/contact" },
  ];

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Prime Developer Solution",
    description: "Official contact options and consultation request for Prime Developer Solution.",
    url: `${siteConfig.url}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      url: siteConfig.url,
      sameAs: [
        siteConfig.socials.instagram,
        siteConfig.socials.linkedin,
        siteConfig.socials.github,
        siteConfig.socials.x,
      ],
    },
  };

  return (
    <>
      <JsonLd data={contactPageSchema} />

      {/* Hero Header with Non-AI Tech Background */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
        badge="Direct Inquiries"
        title="Start Your Project Consultation"
        subtitle="Discuss your technical requirements, website goals, or SEO challenges directly with our engineering team. We deliver transparent, actionable proposals."
      />

      {/* Contact Grid Section */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "flex-start", gap: "3.5rem" }}>
            {/* Left Column: Direct Details & Process */}
            <div>
              <span className="badge badge-navy">Direct Communication</span>
              <h2 style={{ fontSize: "2rem", marginBottom: "1.25rem" }}>We Are Here to Assist Your Business</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: 1.65, color: "var(--text-body)", marginBottom: "2rem" }}>
                Whether you have a fully scoped technical brief or simply want to explore how modern web engineering and SEO can improve your bottom line, reach out using any channel below.
              </p>

              {/* Direct Communication Cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
                {/* Email Box */}
                <div
                  className="card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    padding: "1.25rem 1.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "var(--radius-md)",
                      backgroundColor: "var(--bg-light-blue)",
                      color: "var(--color-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 600 }}>
                      Official Email
                    </div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      style={{ fontSize: "1.1rem", fontWeight: 600, color: "var(--color-primary)" }}
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                {/* Phone Box */}
                <div
                  className="card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    padding: "1.25rem 1.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "var(--radius-md)",
                      backgroundColor: "var(--bg-light-blue)",
                      color: "var(--color-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 600 }}>
                      Business Phone & Direct Support
                    </div>
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                      style={{ fontSize: "1.1rem", fontWeight: 600, color: "var(--color-primary)" }}
                    >
                      {siteConfig.phoneFormatted}
                    </a>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "2px" }}>
                      {siteConfig.businessHours}
                    </div>
                  </div>
                </div>

                {/* Regional & Global Coverage */}
                <div
                  className="card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    padding: "1.25rem 1.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "var(--radius-md)",
                      backgroundColor: "var(--bg-light-blue)",
                      color: "var(--color-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 600 }}>
                      Operational Hub & Global Coverage
                    </div>
                    <div style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--text-heading)" }}>
                      Mumbai, Maharashtra, India
                    </div>
                    <div style={{ fontSize: "0.825rem", color: "var(--text-muted)" }}>
                      Serving Mumbai, Maharashtra, Pan-India & Worldwide (USA, UK, UAE)
                    </div>
                  </div>
                </div>

                {/* Social Connect Box */}
                <div
                  className="card"
                  style={{
                    padding: "1.25rem 1.5rem",
                    backgroundColor: "var(--bg-light-neutral)",
                  }}
                >
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.5rem" }}>
                    Verified Social Channels
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                    <a
                      href={siteConfig.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                      Instagram Profile
                    </a>
                  </div>
                </div>
              </div>

              {/* What Happens Next */}
              <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "1.5rem" }}>
                <h4 style={{ marginBottom: "0.75rem" }}>What to Expect After Submitting:</h4>
                <ol style={{ paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.925rem", color: "var(--text-body)" }}>
                  <li>You receive an immediate email confirmation verifying our receipt of your enquiry.</li>
                  <li>Our technical team reviews your requirements and evaluates technical feasibility.</li>
                  <li>We reply with a structured scope overview, recommendations, and clear next steps.</li>
                </ol>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div>
              <div style={{ marginBottom: "1rem" }}>
                <span className="badge">Online Request</span>
                <h3 style={{ fontSize: "1.6rem" }}>Send a Project Enquiry</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.925rem" }}>
                  Fill in your details below and we will prepare a tailored consultation response.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
