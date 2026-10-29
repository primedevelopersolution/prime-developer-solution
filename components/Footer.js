"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { IconArrowRight } from "./Icons";
import styles from "./Footer.module.css";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // Hide public footer on all admin routes
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        {/* Brand Column */}
        <div className={styles.brandCol}>
          <Link href="/" aria-label="Prime Developer Solution Homepage">
            <Image
              src="/logo-trimmed-dark.png"
              alt="Prime Developer Solution - Enterprise Web Development, Technical SEO Audits & Linux Cloud Hosting"
              title="Prime Developer Solution - Global Web Engineering & Search Dominance Agency"
              width={903}
              height={534}
              style={{ height: "72px", width: "auto", maxHeight: "72px" }}
              className={styles.footerLogo}
            />
          </Link>
          <p className={styles.brandDesc}>
            Prime Developer Solution is a digital engineering agency delivering high-performance Next.js web applications, custom e-commerce platforms, technical SEO, and reliable cloud infrastructure.
          </p>
          <div className={styles.socialRow}>
            {/* Instagram */}
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIconLink}
              aria-label="Prime Developer Solution on Instagram"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            {/* LinkedIn Placeholder */}
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIconLink}
              aria-label="Prime Developer Solution on LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>

            {/* GitHub Placeholder */}
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIconLink}
              aria-label="Prime Developer Solution on GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>

            {/* X (formerly Twitter) Placeholder */}
            <a
              href={siteConfig.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIconLink}
              aria-label="Prime Developer Solution on X"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Core Services Column */}
        <div>
          <h4 className={styles.footerHeading}>Core Services</h4>
          <ul className={styles.footerList}>
            <li>
              <Link href="/services/business-website-development" className={styles.footerLink}>
                Business Websites
              </Link>
            </li>
            <li>
              <Link href="/services/nextjs-react-development" className={styles.footerLink}>
                Next.js & React Apps
              </Link>
            </li>
            <li>
              <Link href="/services/ecommerce-development" className={styles.footerLink}>
                E-Commerce Solutions
              </Link>
            </li>
            <li>
              <Link href="/services/technical-seo" className={styles.footerLink}>
                Technical SEO Audits
              </Link>
            </li>
            <li>
              <Link href="/services/speed-core-web-vitals" className={styles.footerLink}>
                Core Web Vitals Speed
              </Link>
            </li>
            <li>
              <Link href="/services/vps-server-setup" className={styles.footerLink}>
                Linux VPS Setup
              </Link>
            </li>
            <li>
              <Link href="/services" className={styles.footerLink} style={{ color: "var(--color-cyan)", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                Explore All 18 Services <IconArrowRight size={14} />
              </Link>
            </li>
          </ul>
        </div>

        {/* Company & Resources */}
        <div>
          <h4 className={styles.footerHeading}>Company & Resources</h4>
          <ul className={styles.footerList}>
            <li>
              <Link href="/about" className={styles.footerLink}>
                About the Company
              </Link>
            </li>
            <li>
              <Link href="/blog" className={styles.footerLink}>
                Knowledge Center
              </Link>
            </li>
            <li>
              <Link href="/contact" className={styles.footerLink}>
                Get a Free Consultation
              </Link>
            </li>
          </ul>
        </div>

        {/* Official Contact Info */}
        <div>
          <h4 className={styles.footerHeading}>Official Contact</h4>
          <div className={styles.contactItem}>
            <svg className={styles.contactIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <div>
              <a href={`mailto:${siteConfig.email}`} className={styles.footerLink}>
                {siteConfig.email}
              </a>
              <div style={{ fontSize: "0.8rem", color: "#94A3B8" }}>Direct Project Inquiries</div>
            </div>
          </div>

          <div className={styles.contactItem}>
            <svg className={styles.contactIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <div>
              <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className={styles.footerLink}>
                {siteConfig.phoneFormatted}
              </a>
              <div style={{ fontSize: "0.8rem", color: "#94A3B8" }}>{siteConfig.businessHours}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Regional & Global Geographic SEO Directory */}
      <div className="container" style={{ paddingTop: "2rem", paddingBottom: "2rem", borderTop: "1px solid rgba(255, 255, 255, 0.1)", marginBottom: "1rem" }}>
        <div style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-cyan)", marginBottom: "0.75rem" }}>
          Targeted Search Capabilities & Regional Coverage (Mumbai, Maharashtra, India & Worldwide):
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem 1.25rem", fontSize: "0.85rem", color: "#94A3B8", lineHeight: 1.6 }}>
          <Link href="/services/business-website-development" className={styles.footerLink}>
            Web Development Company Mumbai
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/nextjs-react-development" className={styles.footerLink}>
            Next.js Web Development India
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/technical-seo" className={styles.footerLink}>
            Technical SEO Agency Maharashtra
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/ecommerce-development" className={styles.footerLink}>
            Headless E-Commerce Development India
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/speed-core-web-vitals" className={styles.footerLink}>
            Website Speed & Core Web Vitals Mumbai
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/vps-server-setup" className={styles.footerLink}>
            Ubuntu Linux VPS & Nginx Setup India
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/business-email-setup" className={styles.footerLink}>
            Business Email & DNS Security Setup
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/schema-markup" className={styles.footerLink}>
            Schema.org JSON-LD Structured Data
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/api-backend-development" className={styles.footerLink}>
            Custom REST API & Webhook Engineering
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>•</span>
          <Link href="/services/landing-page-development" className={styles.footerLink}>
            High-Converting Landing Pages Mumbai
          </Link>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Legal */}
      <div className={`container ${styles.bottomBar}`}>
        <div>
          © {currentYear} {siteConfig.name}. All rights reserved. Professional Web Engineering & Technical SEO.
        </div>
        <div className={styles.legalLinks}>
          <Link href="/privacy-policy" className={styles.legalLink}>
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className={styles.legalLink}>
            Terms & Conditions
          </Link>
          <Link href="/disclaimer" className={styles.legalLink}>
            Disclaimer
          </Link>
        </div>
      </div>
    </footer>
  );
}
