import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import { servicesData } from "@/data/servicesData";
import { faqCategories } from "@/data/faqData";
import ServiceCard from "@/components/ServiceCard";
import FaqAccordion from "@/components/FaqAccordion";
import styles from "./page.module.css";

export const metadata = {
  title: "Prime Developer Solution | Web Development & Technical SEO Agency",
  description:
    "We engineer high-performance business websites, Next.js web applications, custom e-commerce, and technical SEO strategies that drive measurable organic growth.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  // Select 6 featured core services for the homepage grid
  const featuredServices = servicesData.slice(0, 6);
  const homeFaqs = faqCategories.flatMap((cat) => cat.faqs).slice(0, 5);

  return (
    <>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <span className="badge">
              Full-Stack Engineering & Technical SEO
            </span>
            <h1 className={styles.heroHeading}>
              We Build Fast, High-Converting Websites That{" "}
              <span className={styles.heroHighlight}>Rank on Google</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Prime Developer Solution designs and deploys corporate-grade web applications using Next.js, React, and Node.js. No slow templates, no plugin bloat—just sub-second speed, clean technical SEO, and reliable cloud infrastructure.
            </p>
            <div className={styles.heroCtaGroup}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Discuss Your Project →
              </Link>
              <Link href="/services" className="btn btn-secondary btn-lg">
                Explore All Services
              </Link>
            </div>
            <div className={styles.trustPoints}>
              <div className={styles.trustItem}>
                <svg className={styles.trustIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>Sub-Second Page Loads</span>
              </div>
              <div className={styles.trustItem}>
                <svg className={styles.trustIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>Zero Database Bloat</span>
              </div>
              <div className={styles.trustItem}>
                <svg className={styles.trustIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>Schema & Technical SEO Built-In</span>
              </div>
            </div>
          </div>

          {/* Hero Brand & Architecture Console (Features Official Logo) */}
          <div className={styles.heroVisual}>
            <div className={styles.brandShowcaseCard}>
              <div className={styles.brandLogoContainer}>
                <Image
                  src="/prime-developer-solution-logo.jpg"
                  alt={`${siteConfig.name} Official Brand Logo`}
                  width={280}
                  height={200}
                  priority
                  className={styles.brandMainLogo}
                />
              </div>

              {/* Live Technical Pillars */}
              <div className={styles.techPillGrid}>
                <div className={styles.techPill}>
                  <span className={styles.techPillDot} />
                  <span>Next.js 16 App Router</span>
                </div>
                <div className={styles.techPill}>
                  <span className={styles.techPillDot} />
                  <span>Server-Side Pre-Rendering</span>
                </div>
                <div className={styles.techPill}>
                  <span className={styles.techPillDot} />
                  <span>Schema.org JSON-LD</span>
                </div>
                <div className={styles.techPill}>
                  <span className={styles.techPillDot} />
                  <span>Automated 2-Way Email</span>
                </div>
              </div>

              {/* Live Performance Audit */}
              <div className={styles.techMetricsBanner}>
                <div>⚡ 99/100 Core Vitals</div>
                <div>⏱️ &lt; 0.9s LCP</div>
                <div>🛡️ 100% Type-Safe</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How We Help Businesses (Value Proposition) */}
      <section className="section section-bg-light">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-navy">Business Impact</span>
            <h2 className="section-title">Engineered for Commercial Growth & Reliability</h2>
            <p className="section-subtitle">
              We eliminate the common frustrations businesses face with web development agencies: bloated code, missed deadlines, broken email systems, and stagnant search rankings.
            </p>
          </div>

          <div className={styles.valueGrid}>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
              </div>
              <h3>Conversion-Focused Engineering</h3>
              <p>
                Every page is engineered around your sales funnel. We implement intuitive navigation, frictionless contact forms, and sticky call-to-actions that turn casual visitors into phone calls and booked consultations.
              </p>
            </div>

            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <h3>Deep Technical SEO Foundations</h3>
              <p>
                Search visibility is built into the architecture from day one. We implement clean semantic HTML, Schema.org JSON-LD structured data, dynamic XML sitemaps, canonical tags, and mobile-first responsive rendering.
              </p>
            </div>

            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                  <line x1="6" y1="6" x2="6.01" y2="6"></line>
                  <line x1="6" y1="18" x2="6.01" y2="18"></line>
                </svg>
              </div>
              <h3>Rock-Solid Cloud Infrastructure</h3>
              <p>
                From global Vercel serverless deployments to custom Ubuntu Linux VPS instances with Nginx reverse proxies and SSL hardening, we ensure your business web properties stay fast, secure, and 99.9% online.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Services Overview */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge">Featured Capabilities</span>
            <h2 className="section-title">Specialized Web Development & Technical SEO</h2>
            <p className="section-subtitle">
              Explore our core digital engineering services designed to give your company an edge in performance and organic search presence.
            </p>
          </div>

          <div className="grid-3" style={{ marginBottom: "2.5rem" }}>
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <Link href="/services" className="btn btn-secondary btn-lg">
              View All 18 Specialized Services →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Common Problems We Solve */}
      <section className="section section-bg-neutral">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-navy">Problem Solving</span>
            <h2 className="section-title">Real Challenges We Solve for Business Owners</h2>
            <p className="section-subtitle">
              We diagnose the underlying technical issues holding your digital presence back and implement durable engineering solutions.
            </p>
          </div>

          <div className={styles.problemsGrid}>
            <div className={styles.problemCard}>
              <h4 className={styles.problemTitle}>
                <span>⚠️</span> Sluggish Websites & Poor Mobile Usability
              </h4>
              <p className={styles.problemDesc}>
                Heavy templates and unoptimized plugins push load times above 5 seconds, causing mobile visitors to abandon your site before reading a single line.
              </p>
              <div className={styles.solutionText}>
                ✓ Our Solution: Bespoke Next.js builds with code-splitting, WebP compression, and sub-1.2s LCP load speeds.
              </div>
            </div>

            <div className={styles.problemCard}>
              <h4 className={styles.problemTitle}>
                <span>⚠️</span> Pages Stuck as &quot;Discovered - Currently Not Indexed&quot;
              </h4>
              <p className={styles.problemDesc}>
                Googlebot fails to index important service pages due to client-side rendering delays, canonical conflicts, or missing sitemap directives.
              </p>
              <div className={styles.solutionText}>
                ✓ Our Solution: Server-Side Pre-Rendering (SSR), clean canonical headers, and validated JSON-LD schema graphs.
              </div>
            </div>

            <div className={styles.problemCard}>
              <h4 className={styles.problemTitle}>
                <span>⚠️</span> Broken Form Submissions & Silent Lead Drops
              </h4>
              <p className={styles.problemDesc}>
                Contact forms stop delivering emails without notice due to unauthenticated mail servers, sending client leads into the void.
              </p>
              <div className={styles.solutionText}>
                ✓ Our Solution: Server-side Nodemailer integration with automated 2-way verification, rate limiting, and spam traps.
              </div>
            </div>

            <div className={styles.problemCard}>
              <h4 className={styles.problemTitle}>
                <span>⚠️</span> Disastrous Website Migrations & Traffic Collapses
              </h4>
              <p className={styles.problemDesc}>
                Rebuilding a website often results in catastrophic 50%+ organic traffic drops because legacy URLs were not mapped with 301 redirects.
              </p>
              <div className={styles.solutionText}>
                ✓ Our Solution: Systematic legacy crawl audits and permanent 301 redirect schedules that preserve domain authority.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Project Delivery Process */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge">Transparent Workflow</span>
            <h2 className="section-title">Our 4-Step Project Delivery Process</h2>
            <p className="section-subtitle">
              No guesswork or unexpected surprises. We follow a disciplined engineering workflow from initial consultation to production handoff.
            </p>
          </div>

          <div className={styles.processGrid}>
            <div className={styles.processCard}>
              <div className={styles.processStep}>01</div>
              <h3 className={styles.processTitle}>Discovery & Scoping</h3>
              <p className={styles.processDesc}>
                We analyze your commercial goals, target audience, competitive landscape, and technical requirements to define a concrete roadmap.
              </p>
            </div>

            <div className={styles.processCard}>
              <div className={styles.processStep}>02</div>
              <h3 className={styles.processTitle}>Architecture & UI</h3>
              <p className={styles.processDesc}>
                We design clean, conversion-focused wireframes and structure your site hierarchy, semantic components, and design tokens.
              </p>
            </div>

            <div className={styles.processCard}>
              <div className={styles.processStep}>03</div>
              <h3 className={styles.processTitle}>Development & SEO</h3>
              <p className={styles.processDesc}>
                We build the application using Next.js and plain CSS, implement JSON-LD schema, configure APIs, and verify responsive behavior across devices.
              </p>
            </div>

            <div className={styles.processCard}>
              <div className={styles.processStep}>04</div>
              <h3 className={styles.processTitle}>Testing & Deployment</h3>
              <p className={styles.processDesc}>
                We perform speed audits, test email delivery, link custom domains with SSL, submit XML sitemaps to Google, and hand over 100% of the code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Technical Strengths & Stack */}
      <section className="section section-bg-light">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-navy">Modern Technology Stack</span>
            <h2 className="section-title">Built on Battle-Tested Production Technologies</h2>
            <p className="section-subtitle">
              We leverage modern, reliable developer tooling that ensures longevity, security, and exceptional performance.
            </p>
          </div>

          <div className="grid-4">
            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⚡</div>
              <h4 style={{ marginBottom: "0.35rem" }}>Next.js & React</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                Hybrid SSR and static pre-rendering for instant page loads and crawler indexation.
              </p>
            </div>

            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔍</div>
              <h4 style={{ marginBottom: "0.35rem" }}>Technical SEO</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                Schema.org JSON-LD, XML sitemaps, robots hygiene, and canonical tag enforcement.
              </p>
            </div>

            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>☁️</div>
              <h4 style={{ marginBottom: "0.35rem" }}>Vercel & Cloud</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                Global edge CDN routing, automated atomic deploys, and serverless API execution.
              </p>
            </div>

            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🛡️</div>
              <h4 style={{ marginBottom: "0.35rem" }}>Linux VPS & Nginx</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                Reverse proxy routing, automated SSL certificates, and PM2 process resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Homepage FAQs */}
      <section className="section">
        <div className="container" style={{ maxWidth: "860px" }}>
          <div className="section-header">
            <span className="badge">Common Questions</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Straightforward answers about our development standards, technical SEO, and project engagements.
            </p>
          </div>

          <FaqAccordion items={homeFaqs} />

          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link href="/faq" style={{ fontWeight: 600, color: "var(--color-primary)" }}>
              Have more questions? Read our full FAQ guide →
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Call to Action Banner */}
      <section className="section-sm">
        <div className="container">
          <div className={styles.ctaBanner}>
            <div>
              <h2 className={styles.ctaBannerHeading}>Ready to Build a High-Performance Website?</h2>
              <p className={styles.ctaBannerText}>
                Let&apos;s discuss your project goals, technical requirements, and how we can elevate your online visibility. No pushy sales pitch—just clear technical advice.
              </p>
            </div>
            <div className={styles.ctaBannerActions}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Get a Free Consultation →
              </Link>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="btn btn-secondary"
                style={{ textAlign: "center" }}
              >
                Call: {siteConfig.phoneFormatted}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
