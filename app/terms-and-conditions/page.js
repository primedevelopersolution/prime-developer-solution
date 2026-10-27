import Breadcrumbs from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Terms and Conditions | Prime Developer Solution",
  description: "Standard terms and conditions governing project engagements, deliverables, payment terms, and intellectual property for Prime Developer Solution.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Terms & Conditions", href: "/terms-and-conditions" },
  ];

  return (
    <>
      <section className="section-sm section-bg-light">
        <div className="container" style={{ maxWidth: "860px" }}>
          <Breadcrumbs items={breadcrumbItems} />
          <span className="badge">Terms of Service</span>
          <h1 style={{ marginBottom: "0.5rem" }}>Terms and Conditions</h1>
          <p style={{ color: "var(--text-muted)" }}>Last updated: October 2026</p>
        </div>
      </section>

      <div className="section">
        <div className="container" style={{ maxWidth: "860px", lineHeight: 1.75, fontSize: "1rem" }}>
          <div
            style={{
              backgroundColor: "#FFFBEB",
              border: "1px solid #FDE68A",
              padding: "1rem 1.25rem",
              borderRadius: "var(--radius-md)",
              marginBottom: "2rem",
              fontSize: "0.875rem",
              color: "#92400E",
            }}
          >
            <strong>Standard Terms Notice:</strong> These terms govern the use of our public website and general engagement outlines. Specific client projects are governed by individual written proposals and statements of work.
          </div>

          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing or using the website of <strong>{siteConfig.name}</strong> (<code>{siteConfig.url}</code>), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should discontinue using our website.
          </p>

          <h2 style={{ marginTop: "2rem" }}>2. Scope of Services & Project Proposals</h2>
          <p>
            {siteConfig.name} provides professional digital services including custom web development, Next.js application development, e-commerce implementation, technical SEO audits, and cloud infrastructure setup.
          </p>
          <p>
            Any formal project engagement is governed by a mutually agreed proposal, statement of work (SOW), or written agreement outlining the project scope, technical milestones, deliverable deadlines, and commercial fees. Information on this website is for informational purposes and does not constitute a binding unilateral contract.
          </p>

          <h2 style={{ marginTop: "2rem" }}>3. Intellectual Property Ownership</h2>
          <p>
            Unless specified otherwise in a custom written agreement:
          </p>
          <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.25rem" }}>
            <li>
              <strong>Client Deliverables:</strong> Upon receipt of full and final payment for a contracted project, 100% ownership of custom source code, written copy, and visual design assets developed specifically for the client is transferred to the client.
            </li>
            <li>
              <strong>Pre-Existing Tools & Libraries:</strong> Open-source libraries (e.g. Next.js, React, Node.js packages) remain subject to their respective open-source licenses (MIT, Apache 2.0).
            </li>
            <li>
              <strong>Website Content:</strong> All branding, logos, trademarks, and original marketing content on this website are the property of {siteConfig.name}.
            </li>
          </ul>

          <h2 style={{ marginTop: "2rem" }}>4. Client Responsibilities</h2>
          <p>
            Clients engaging our services agree to provide necessary project assets (such as brand assets, copy, server credentials, or third-party API keys) in a timely manner. Delays in providing necessary credentials or approvals may affect agreed delivery schedules.
          </p>

          <h2 style={{ marginTop: "2rem" }}>5. Limitation of Liability</h2>
          <p>
            In no event shall {siteConfig.name} be liable for any indirect, incidental, special, or consequential damages resulting from the use of our website, server downtime caused by external third-party hosting providers, or algorithmic search engine ranking updates outside our direct control.
          </p>

          <h2 style={{ marginTop: "2rem" }}>6. Contact Information</h2>
          <p>
            For questions regarding these terms, contact us at:
          </p>
          <p style={{ backgroundColor: "var(--bg-light-blue)", padding: "1rem", borderRadius: "var(--radius-md)" }}>
            Email: <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--color-primary)" }}>{siteConfig.email}</a><br />
            Phone: <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} style={{ color: "var(--color-primary)" }}>{siteConfig.phoneFormatted}</a>
          </p>
        </div>
      </div>
    </>
  );
}
