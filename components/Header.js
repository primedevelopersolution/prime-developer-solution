"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig, serviceMegaMenu } from "@/lib/siteConfig";
import { IconArrowRight } from "./Icons";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

const headerLinks = siteConfig.navLinks.flatMap(link =>
  link.href === "/services" ? [link, { label: "Pricing", href: "/pricing" }] : [link]
);

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  // Prevent background scroll when mobile drawer is open, and handle ESC key
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // Hide public header on all admin routes (placed after all hooks)
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className={styles.header}>
      {/* Top Utility Header (Small Header) */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarContainer}`}>
          {/* Left Side: Call & Email */}
          <div className={styles.topBarLeft}>
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className={styles.topBarItem}
              title={`Call Prime Developer Solution: ${siteConfig.phoneFormatted}`}
            >
              <span className={styles.iconCircle}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className={styles.topBarLabel}>Call:</span>
              <strong className={styles.topBarValue}>{siteConfig.phoneFormatted}</strong>
            </a>

            <span className={styles.topBarDivider} aria-hidden="true">/</span>

            <a
              href={`mailto:${siteConfig.email}`}
              className={`${styles.topBarItem} ${styles.topBarMail}`}
              title={`Email Us: ${siteConfig.email}`}
            >
              <span className={styles.iconCircle}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <span className={styles.topBarLabel}>Email:</span>
              <strong className={styles.topBarValue}>{siteConfig.email}</strong>
            </a>
          </div>

          {/* Right Side: Working Hours & Location Badge */}
          <div className={styles.topBarRight}>
            <div className={`${styles.topBarItem} ${styles.topBarHours}`}>
              <span className={styles.iconCircle}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <span className={styles.topBarLabel}>Hours:</span>
              <span className={styles.topBarHoursText}>Mon – Sat: 9:00 AM – 7:00 PM (IST)</span>
            </div>

            <div className={styles.locationBadge} title="Registered Office: Mumbai, Maharashtra, India">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Mumbai, Maharashtra</span>
            </div>
          </div>
        </div>
      </div>

      <div className={`container ${styles.headerContainer}`}>
        {/* Brand Official Logo - Contained in Header */}
        <Link href="/" className={styles.logoLink} onClick={closeMenu} aria-label="Prime Developer Solution Homepage">
          <div className={styles.logoWrapper}>
            <Image
              src="/logo-trimmed-dark.png"
              alt="Prime Developer Solution - Next.js Full Stack Web Development & Technical SEO Agency"
              title="Prime Developer Solution - High-Performance Web Engineering & Technical SEO"
              width={903}
              height={534}
              style={{ height: "46px", width: "auto", maxHeight: "46px" }}
              className={styles.logoImage}
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav} aria-label="Main Navigation">
          {headerLinks.map((item) => {
            if (item.isMega) {
              return (
                <div
                  key={item.label}
                  className={`${styles.navItem} ${styles.navItemMega}`}
                >
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${styles.dropdownTrigger}`}
                    aria-haspopup="true"
                  >
                    <span>{item.label}</span>
                    <svg
                      className={styles.dropdownIcon}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>

                  {/* Mega Menu Dropdown */}
                  <div
                    className={styles.megaMenu}
                    role="menu"
                    aria-label="Services Mega Menu"
                  >
                    <div className={styles.megaMenuGrid}>
                      {serviceMegaMenu.map((cat) => (
                        <div key={cat.category} className={styles.megaColumn}>
                          <div className={styles.categoryHeader}>
                            <span className={styles.categoryTitle}>{cat.category}</span>
                            <span className={styles.categoryBadge}>{cat.services.length} Services</span>
                          </div>

                          <div className={styles.serviceList}>
                            {cat.services.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className={styles.serviceLink}
                                onClick={closeMenu}
                                role="menuitem"
                              >
                                <span className={styles.serviceLinkTitle}>{service.title}</span>
                                <span className={styles.serviceLinkTagline}>{service.tagline}</span>
                              </Link>
                            ))}
                          </div>

                          {cat.category === "Backend & AI" && (
                            <div className={styles.customArchBox}>
                              <div className={styles.customArchBadge}>Tailored Stack</div>
                              <div className={styles.customArchTitle}>Custom Architecture</div>
                              <p className={styles.customArchDesc}>
                                Combining custom Node.js APIs, dedicated VPS hosting, and AI workflows.
                              </p>
                              <Link href="/contact" className={styles.customArchLink} onClick={closeMenu}>
                                <span>Schedule Scoping</span>
                                <IconArrowRight size={13} />
                              </Link>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Bottom Bar in Mega Menu */}
                    <div className={styles.megaMenuFooter}>
                      <div className={styles.megaMenuFooterLeft}>
                        <span className={styles.pulseDot} />
                        <span>All 18 Specialized Web Engineering & Technical SEO Offerings</span>
                      </div>
                      <Link href="/services" className={styles.viewAllServicesLink} onClick={closeMenu}>
                        <span>Explore Complete 18-Service Directory</span>
                        <IconArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div key={item.href} className={styles.navItem}>
                <Link href={item.href} className={styles.navLink}>
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Header Actions: Theme Toggle + CTA */}
        <div className={styles.headerActions}>
          <ThemeToggle />

          <Link href="/contact" className={`btn btn-primary btn-sm ${styles.desktopCta}`}>
            Consult With Us
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className={styles.mobileToggle}
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Smooth Open/Close Animation */}
      <div
        className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.mobileDrawerOpen : ""}`}
        aria-hidden={!mobileMenuOpen}
      >
        <ul className={styles.mobileNavList}>
          {headerLinks.map((item) => (
            <li key={item.label}>
              {item.isMega ? (
                <>
                  <div className={styles.mobileServicesHeader}>
                    <Link
                      href={item.href}
                      className={styles.mobileNavLink}
                      onClick={closeMenu}
                    >
                      Services (All 18)
                    </Link>
                    <button
                      type="button"
                      onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                      className={styles.mobileAccordionBtn}
                      aria-label="Toggle all 18 services"
                      aria-expanded={servicesDropdownOpen}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        style={{
                          transform: servicesDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.25s ease",
                        }}
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>

                  {servicesDropdownOpen && (
                    <div className={styles.mobileMegaMenu}>
                      {serviceMegaMenu.map((cat) => (
                        <div key={cat.category} className={styles.mobileCategoryBlock}>
                          <div className={styles.mobileCategoryHeading}>
                            <span>{cat.category}</span>
                            <span className={styles.mobileCategoryBadge}>{cat.services.length}</span>
                          </div>
                          <div className={styles.mobileCategoryList}>
                            {cat.services.map((sub) => (
                              <Link
                                key={sub.slug}
                                href={`/services/${sub.slug}`}
                                className={styles.mobileServiceItem}
                                onClick={closeMenu}
                              >
                                <span className={styles.mobileServiceTitle}>{sub.title}</span>
                                <span className={styles.mobileServiceTagline}>{sub.tagline}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                      <Link
                        href="/services"
                        className={styles.mobileAllLink}
                        onClick={closeMenu}
                      >
                        <span>View All 18 Services Directory</span>
                        <IconArrowRight size={16} />
                      </Link>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  className={styles.mobileNavLink}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className={styles.mobileActionWrap}>
          <Link
            href="/contact"
            className="btn btn-primary btn-lg"
            onClick={closeMenu}
            style={{ width: "100%", textAlign: "center", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}
          >
            Consult With Us <IconArrowRight size={16} />
          </Link>
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className="btn btn-secondary btn-lg"
            style={{ width: "100%", textAlign: "center" }}
          >
            Call: {siteConfig.phoneFormatted}
          </a>
        </div>
      </div>
    </header>
  );
}
