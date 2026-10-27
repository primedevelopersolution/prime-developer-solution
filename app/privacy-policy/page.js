import Breadcrumbs from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Privacy Policy | Prime Developer Solution",
  description: "Privacy policy detailing data collection, contact form processing, email transmission, and data protection practices of Prime Developer Solution.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Privacy Policy", href: "/privacy-policy" },
  ];

  return (
    <>
      <section className="section-sm section-bg-light">
        <div className="container" style={{ maxWidth: "860px" }}>
          <Breadcrumbs items={breadcrumbItems} />
          <span className="badge">Legal & Privacy</span>
          <h1 style={{ marginBottom: "0.5rem" }}>Privacy Policy</h1>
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
            <strong>Note for Website Administration:</strong> This privacy policy is tailored to the exact features of this web application (contact form data, email routing, and hosting logs). Please review and adjust any jurisdictional specifics prior to official launch.
          </div>

          <h2>1. Introduction</h2>
          <p>
            <strong>{siteConfig.name}</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the website located at <code>{siteConfig.url}</code>. We respect your privacy and are committed to handling your personal information transparently and responsibly.
          </p>

          <h2 style={{ marginTop: "2rem" }}>2. Information We Collect</h2>
          <p>
            We collect information only when you voluntarily provide it to us through our online contact form, direct email inquiries, or telephone calls:
          </p>
          <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.25rem" }}>
            <li><strong>Personal & Business Identification:</strong> Name, business email address, phone number, and company name.</li>
            <li><strong>Project Inquiries:</strong> Selected service requirements, estimated budget ranges, and project descriptions.</li>
            <li><strong>Technical Server Data:</strong> Anonymous technical logs generated automatically by our cloud hosting platform (Vercel), including IP addresses for rate limiting and spam prevention, browser type, and timestamps.</li>
          </ul>

          <h2 style={{ marginTop: "2rem" }}>3. How We Use Your Information</h2>
          <p>We use the submitted information exclusively for the following legitimate business purposes:</p>
          <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.25rem" }}>
            <li>To review, evaluate, and respond directly to your project inquiry or consultation request.</li>
            <li>To dispatch an automated confirmation email verifying that your inquiry has been received.</li>
            <li>To prevent malicious bot spam, automated form abuse, and denial-of-service attempts via server-side rate limiting.</li>
          </ul>
          <p>
            We do <strong>not</strong> sell, rent, monetize, or trade your personal contact details to third-party advertisers or data brokers.
          </p>

          <h2 style={{ marginTop: "2rem" }}>4. Data Storage & Email Transmission</h2>
          <p>
            This website does <strong>not</strong> maintain a persistent public user database. When you submit a project enquiry, the data is packaged and securely transmitted via SMTP (Simple Mail Transfer Protocol) using Nodemailer to our official business inbox (<code>{siteConfig.email}</code>) and a confirmation copy to your provided email address.
          </p>

          <h2 style={{ marginTop: "2rem" }}>5. Cookies and Tracking Technologies</h2>
          <p>
            This website does <strong>not</strong> use invasive third-party tracking cookies or cross-site tracking scripts. Only essential session-based cookies strictly necessary for server-side security, rate limiting, and core web application delivery may be utilized.
          </p>

          <h2 style={{ marginTop: "2rem" }}>6. Third-Party Hosting & Infrastructure</h2>
          <p>
            Our web application is deployed using modern cloud infrastructure (Vercel Edge Network) and secured with automated SSL/TLS encryption. While data transmitted across the Internet cannot be guaranteed 100% immune from external security incidents, we implement rigorous industry standards including input sanitization, HTML escaping, and rate limiting to protect your information.
          </p>

          <h2 style={{ marginTop: "2rem" }}>7. Your Privacy Rights</h2>
          <p>
            You have the right to request access to the information you have submitted to us, request its correction, or ask that we delete your communication records from our email inboxes. To exercise these rights, contact us at:
          </p>
          <p style={{ backgroundColor: "var(--bg-light-blue)", padding: "1rem", borderRadius: "var(--radius-md)" }}>
            <strong>Official Privacy Contact:</strong><br />
            Email: <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--color-primary)" }}>{siteConfig.email}</a><br />
            Phone: <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} style={{ color: "var(--color-primary)" }}>{siteConfig.phoneFormatted}</a>
          </p>
        </div>
      </div>
    </>
  );
}
