import Breadcrumbs from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Disclaimer | Prime Developer Solution",
  description: "Official business and technical disclaimer regarding search engine rankings, performance estimates, and web engineering advice.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Disclaimer", href: "/disclaimer" },
  ];

  return (
    <>
      <section className="section-sm section-bg-light">
        <div className="container" style={{ maxWidth: "860px" }}>
          <Breadcrumbs items={breadcrumbItems} />
          <span className="badge">Notice</span>
          <h1 style={{ marginBottom: "0.5rem" }}>Website & Business Disclaimer</h1>
          <p style={{ color: "var(--text-muted)" }}>Last updated: October 2026</p>
        </div>
      </section>

      <div className="section">
        <div className="container" style={{ maxWidth: "860px", lineHeight: 1.75, fontSize: "1rem" }}>
          <h2>1. General Information</h2>
          <p>
            The technical guides, service descriptions, and materials provided on the website of <strong>{siteConfig.name}</strong> (<code>{siteConfig.url}</code>) are prepared in good faith for general informational and educational purposes only.
          </p>

          <h2 style={{ marginTop: "2rem" }}>2. Search Engine Ranking Disclaimer</h2>
          <p>
            While our Technical SEO, schema markup, Core Web Vitals optimization, and keyword mapping strategies follow industry best practices and official search engine webmaster guidelines, <strong>{siteConfig.name} makes no representations or guarantees of specific number-one rankings, guaranteed organic traffic volumes, or immediate commercial revenue</strong>.
          </p>
          <p>
            Search engine ranking algorithms are complex, proprietary, and subject to continuous algorithmic updates by Google and other search engines. Actual search rankings are influenced by numerous dynamic factors outside any single agency&apos;s direct control, including competitor activity, domain age, historical authority, and external search demand.
          </p>

          <h2 style={{ marginTop: "2rem" }}>3. Technical Performance & Speed Estimates</h2>
          <p>
            Performance metrics cited across this website (such as sub-second load times or 98+ PageSpeed ratings) reflect results achieved in controlled engineering environments and actual client production deployments using modern architectures (such as Next.js, Vercel edge networks, and optimized assets). Actual performance on third-party user devices may vary based on client network connectivity, device CPU capabilities, and third-party tracking scripts introduced by the client.
          </p>

          <h2 style={{ marginTop: "2rem" }}>4. External Links & Third-Party Platforms</h2>
          <p>
            This website may contain links to external third-party tools, social platforms (such as Instagram), or software providers (such as Shopify, Google Workspace, or Vercel). {siteConfig.name} does not exercise control over the content, security, or privacy policies of third-party websites and assumes no liability for their operations.
          </p>

          <h2 style={{ marginTop: "2rem" }}>5. Contact Us</h2>
          <p>
            If you require clarification regarding any statement on this website, please contact:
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
