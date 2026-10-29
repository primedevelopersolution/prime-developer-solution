import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { servicesData } from "@/data/servicesData";
import { faqCategories } from "@/data/faqData";
import ServiceCard from "@/components/ServiceCard";
import FaqAccordion from "@/components/FaqAccordion";
import HeroSlider from "@/components/HeroSlider";
import JsonLd from "@/components/JsonLd";
import {
  IconAlertTriangle,
  IconCheck,
  IconZap,
  IconSearch,
  IconCloud,
  IconShield,
  IconArrowRight,
} from "@/components/Icons";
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
  // Keep exactly 4 curated high-impact FAQs on the homepage
  const homeFaqs = faqCategories.flatMap((cat) => cat.faqs).slice(0, 4);

  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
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
      <JsonLd data={homeFaqSchema} />
      {/* 1. Interactive Hero Slider with Authentic Background & Official Brand Logo */}
      <HeroSlider />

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
                <IconSearch size={24} color="var(--color-primary)" />
              </div>
              <h3>Deep Technical SEO Foundations</h3>
              <p>
                Search visibility is built into the architecture from day one. We implement clean semantic HTML, Schema.org JSON-LD structured data, dynamic XML sitemaps, canonical tags, and mobile-first responsive rendering.
              </p>
            </div>

            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <IconShield size={24} color="var(--color-primary)" />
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
            <Link href="/services" className="btn btn-secondary btn-lg" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              View All 18 Specialized Services <IconArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3.5. Geographic Scope & Keyword-Optimized Authority Section */}
      <section className="section section-bg-light">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-navy">Global & Regional Authority</span>
            <h2 className="section-title">Premier Web Engineering & Technical SEO in Mumbai, India & Global Markets</h2>
            <p className="section-subtitle">
              Engineered to dominate Google search results locally in Mumbai and Maharashtra, across all Indian commercial hubs, and in competitive international markets.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "2rem", marginBottom: "3rem" }}>
            <div style={{ backgroundColor: "var(--bg-card)", padding: "clamp(1.25rem, 3.5vw, 2.25rem)", borderRadius: "var(--radius-xl)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <span className="badge" style={{ margin: 0 }}>Local & Pan-India Search Dominance</span>
              </div>
              <h3 style={{ fontSize: "1.45rem", marginBottom: "1rem", color: "var(--text-heading)" }}>
                Rank on the First Page of Google in Mumbai, Maharashtra & India
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "var(--text-body)", marginBottom: "1rem" }}>
                When corporate buyers, industrial procurement heads, and local customers search for your commercial solutions in <strong>Mumbai, Thane, Navi Mumbai, Pune, and across Maharashtra</strong>, your website must appear on the first page of Google. We specialize in building authoritative <Link href="/services/business-website-development" style={{ fontWeight: 600, color: "var(--color-primary)" }}>business websites</Link> that rank top for high-intent search queries.
              </p>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "var(--text-body)", marginBottom: "1rem" }}>
                By pairing bespoke <Link href="/services/nextjs-react-development" style={{ fontWeight: 600, color: "var(--color-primary)" }}>Next.js and React development</Link> with rigorous <Link href="/services/technical-seo" style={{ fontWeight: 600, color: "var(--color-primary)" }}>technical SEO audits</Link>, we eliminate crawl errors, optimize canonical tags, and implement verified <Link href="/services/schema-markup" style={{ fontWeight: 600, color: "var(--color-primary)" }}>Schema.org JSON-LD microdata</Link> that guarantees Google understands your exact location, services, and commercial offerings.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", fontSize: "0.825rem", color: "var(--text-muted)" }}>
                <span style={{ backgroundColor: "var(--bg-light-blue)", padding: "0.3rem 0.65rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>Mumbai Web Development</span>
                <span style={{ backgroundColor: "var(--bg-light-blue)", padding: "0.3rem 0.65rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>Maharashtra Technical SEO</span>
                <span style={{ backgroundColor: "var(--bg-light-blue)", padding: "0.3rem 0.65rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>Pan-India Corporate Portals</span>
              </div>
            </div>

            <div style={{ backgroundColor: "var(--bg-card)", padding: "clamp(1.25rem, 3.5vw, 2.25rem)", borderRadius: "var(--radius-xl)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <span className="badge badge-cyan" style={{ margin: 0 }}>International & Export Engineering</span>
              </div>
              <h3 style={{ fontSize: "1.45rem", marginBottom: "1rem", color: "var(--text-heading)" }}>
                Global Search Visibility for United States, UK, UAE & Worldwide Clients
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "var(--text-body)", marginBottom: "1rem" }}>
                For enterprises competing in North America, the United Kingdom, the Middle East (Dubai/UAE), and Europe, search algorithms prioritize lightning-fast page experience and clean server response times. We build edge-cached <Link href="/services/ecommerce-development" style={{ fontWeight: 600, color: "var(--color-primary)" }}>headless e-commerce storefronts</Link> and scalable corporate web architectures designed to rank globally.
              </p>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "var(--text-body)", marginBottom: "1rem" }}>
                Our proprietary optimization methodologies target sub-1.0s <Link href="/services/speed-core-web-vitals" style={{ fontWeight: 600, color: "var(--color-primary)" }}>Core Web Vitals</Link>, zero layout shifts, and hardened <Link href="/services/vps-server-setup" style={{ fontWeight: 600, color: "var(--color-primary)" }}>Ubuntu Linux VPS hosting</Link> with Nginx reverse proxy routing. Whether your customer is searching in New York, London, Dubai, or Mumbai, your pages load instantly and rank higher than sluggish competitors.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", fontSize: "0.825rem", color: "var(--text-muted)" }}>
                <span style={{ backgroundColor: "var(--bg-light-blue)", padding: "0.3rem 0.65rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>Global Edge CDN</span>
                <span style={{ backgroundColor: "var(--bg-light-blue)", padding: "0.3rem 0.65rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>International Schema</span>
                <span style={{ backgroundColor: "var(--bg-light-blue)", padding: "0.3rem 0.65rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}>Sub-1.0s Global Speed</span>
              </div>
            </div>
          </div>

          {/* Quick Service Anchor Directory */}
          <div style={{ backgroundColor: "var(--bg-card)", padding: "1.75rem 2rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-subtle)" }}>
            <div style={{ fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-primary)", marginBottom: "0.75rem" }}>
              Explore Specific Commercial Capabilities & Targeted Solutions:
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem 1.25rem", fontSize: "0.9rem" }}>
              <Link href="/services/business-website-development" style={{ color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                Business Website Development Mumbai
              </Link>
              <Link href="/services/nextjs-react-development" style={{ color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                Next.js & React Web Apps India
              </Link>
              <Link href="/services/technical-seo" style={{ color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                Technical SEO Audits Maharashtra
              </Link>
              <Link href="/services/ecommerce-development" style={{ color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                Headless E-Commerce Storefronts
              </Link>
              <Link href="/services/speed-core-web-vitals" style={{ color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                Core Web Vitals Speed Optimization
              </Link>
              <Link href="/services/vps-server-setup" style={{ color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                Ubuntu Linux VPS & Nginx Setup
              </Link>
              <Link href="/services/business-email-setup" style={{ color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                Business Email & DNS Security
              </Link>
              <Link href="/services/api-backend-development" style={{ color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                Custom REST API & Webhooks
              </Link>
            </div>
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
                <IconAlertTriangle size={20} color="var(--color-primary)" />
                <span>Sluggish Websites & Poor Mobile Usability</span>
              </h4>
              <p className={styles.problemDesc}>
                Heavy templates and unoptimized plugins push load times above 5 seconds, causing mobile visitors to abandon your site before reading a single line.
              </p>
              <div className={styles.solutionText} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <IconCheck size={16} color="var(--color-primary)" />
                <span>Our Solution: Bespoke Next.js builds with code-splitting, WebP compression, and sub-1.2s LCP load speeds.</span>
              </div>
            </div>

            <div className={styles.problemCard}>
              <h4 className={styles.problemTitle}>
                <IconAlertTriangle size={20} color="var(--color-primary)" />
                <span>Pages Stuck as &quot;Discovered - Currently Not Indexed&quot;</span>
              </h4>
              <p className={styles.problemDesc}>
                Googlebot fails to index important service pages due to client-side rendering delays, canonical conflicts, or missing sitemap directives.
              </p>
              <div className={styles.solutionText} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <IconCheck size={16} color="var(--color-primary)" />
                <span>Our Solution: Server-Side Pre-Rendering (SSR), clean canonical headers, and validated JSON-LD schema graphs.</span>
              </div>
            </div>

            <div className={styles.problemCard}>
              <h4 className={styles.problemTitle}>
                <IconAlertTriangle size={20} color="var(--color-primary)" />
                <span>Broken Form Submissions & Silent Lead Drops</span>
              </h4>
              <p className={styles.problemDesc}>
                Contact forms stop delivering emails without notice due to unauthenticated mail servers, sending client leads into the void.
              </p>
              <div className={styles.solutionText} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <IconCheck size={16} color="var(--color-primary)" />
                <span>Our Solution: Server-side Nodemailer integration with automated 2-way verification, rate limiting, and spam traps.</span>
              </div>
            </div>

            <div className={styles.problemCard}>
              <h4 className={styles.problemTitle}>
                <IconAlertTriangle size={20} color="var(--color-primary)" />
                <span>Disastrous Website Migrations & Traffic Collapses</span>
              </h4>
              <p className={styles.problemDesc}>
                Rebuilding a website often results in catastrophic 50%+ organic traffic drops because legacy URLs were not mapped with 301 redirects.
              </p>
              <div className={styles.solutionText} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <IconCheck size={16} color="var(--color-primary)" />
                <span>Our Solution: Systematic legacy crawl audits and permanent 301 redirect schedules that preserve domain authority.</span>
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

          <div className="grid-4" style={{ marginBottom: "3.5rem" }}>
            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.75rem" }}>
                <IconZap size={32} color="var(--color-primary)" />
              </div>
              <h4 style={{ marginBottom: "0.35rem" }}>Next.js & React</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                Hybrid SSR and static pre-rendering for instant page loads and crawler indexation.
              </p>
            </div>

            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.75rem" }}>
                <IconSearch size={32} color="var(--color-primary)" />
              </div>
              <h4 style={{ marginBottom: "0.35rem" }}>Technical SEO</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                Schema.org JSON-LD, XML sitemaps, robots hygiene, and canonical tag enforcement.
              </p>
            </div>

            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.75rem" }}>
                <IconCloud size={32} color="var(--color-primary)" />
              </div>
              <h4 style={{ marginBottom: "0.35rem" }}>Vercel & Cloud</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                Global edge CDN routing, automated atomic deploys, and serverless API execution.
              </p>
            </div>

            <div className="card" style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.75rem" }}>
                <IconShield size={32} color="var(--color-primary)" />
              </div>
              <h4 style={{ marginBottom: "0.35rem" }}>Linux VPS & Nginx</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                Reverse proxy routing, automated SSL certificates, and PM2 process resilience.
              </p>
            </div>
          </div>

          {/* Architecture Comparison Table */}
          <div style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-xl)", padding: "clamp(1.25rem, 3.5vw, 2.5rem) clamp(1rem, 3vw, 2rem)", overflow: "hidden" }}>
            <div style={{ maxWidth: "700px", marginBottom: "2rem" }}>
              <span className="badge">Engineering Advantage</span>
              <h3 style={{ fontSize: "1.65rem", marginBottom: "0.5rem" }}>Why Growing Companies Choose Custom Next.js Architecture</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                See how our bespoke engineering approach directly outperforms traditional template-based website builders.
              </p>
            </div>

            <div className="table-responsive">
              <table style={{ width: "100%", minWidth: "560px", borderCollapse: "collapse", textAlign: "left", fontSize: "0.925rem" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid var(--border-medium)" }}>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--text-heading)", fontWeight: 700 }}>Performance & Architecture Factor</th>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--color-primary)", fontWeight: 700, backgroundColor: "var(--bg-light-blue)", borderRadius: "var(--radius-md) var(--radius-md) 0 0" }}>Prime Developer Solution</th>
                    <th style={{ padding: "0.85rem 1rem", color: "var(--text-muted)", fontWeight: 600 }}>Legacy Template Builders (WordPress/Wix)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "1rem", fontWeight: 600, color: "var(--text-heading)" }}>Page Load Speed & Mobile Vitals</td>
                    <td style={{ padding: "1rem", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", fontWeight: 700 }}>Sub-1.0s LCP, 98+ PageSpeed Score</td>
                    <td style={{ padding: "1rem", color: "var(--text-muted)" }}>4.0s - 7.5s, heavy plugin bloat</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "1rem", fontWeight: 600, color: "var(--text-heading)" }}>Google Search Engine Crawlability</td>
                    <td style={{ padding: "1rem", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", fontWeight: 700 }}>Pre-rendered semantic HTML & linked JSON-LD</td>
                    <td style={{ padding: "1rem", color: "var(--text-muted)" }}>Empty client shells, missing schema graphs</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "1rem", fontWeight: 600, color: "var(--text-heading)" }}>Security & Attack Vulnerability</td>
                    <td style={{ padding: "1rem", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", fontWeight: 700 }}>Zero database attack surface, edge isolated</td>
                    <td style={{ padding: "1rem", color: "var(--text-muted)" }}>Frequent plugin exploits & SQL injections</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "1rem", fontWeight: 600, color: "var(--text-heading)" }}>Code Ownership & Data Portability</td>
                    <td style={{ padding: "1rem", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", fontWeight: 700 }}>100% full GitHub repository ownership</td>
                    <td style={{ padding: "1rem", color: "var(--text-muted)" }}>Locked into monthly proprietary builder fees</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "1rem", fontWeight: 600, color: "var(--text-heading)" }}>Lead Capture & Form Reliability</td>
                    <td style={{ padding: "1rem", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", fontWeight: 700 }}>Authenticated 2-way Nodemailer with spam traps</td>
                    <td style={{ padding: "1rem", color: "var(--text-muted)" }}>Unauthenticated PHP mailers landing in spam</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "1rem", fontWeight: 600, color: "var(--text-heading)" }}>Traffic Spike Scalability</td>
                    <td style={{ padding: "1rem", backgroundColor: "var(--bg-light-blue)", color: "var(--color-primary)", fontWeight: 700, borderRadius: "0 0 var(--radius-md) var(--radius-md)" }}>Global Edge CDN absorbs 100k+ hits seamlessly</td>
                    <td style={{ padding: "1rem", color: "var(--text-muted)" }}>Database crashes & 503 gateway errors</td>
                  </tr>
                </tbody>
              </table>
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
            <Link href="/contact" style={{ fontWeight: 600, color: "var(--color-primary)", display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              Have more questions? Discuss your requirements with our engineers <IconArrowRight size={16} />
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
              <Link href="/contact" className="btn btn-primary btn-lg" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                Get a Free Consultation <IconArrowRight size={18} />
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
