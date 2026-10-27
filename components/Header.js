"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, serviceMegaMenu } from "@/lib/siteConfig";
import { IconArrowRight } from "./Icons";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuTimeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setMegaMenuOpen(true);
  };

  const handleMouseLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (megaMenuTimeoutRef.current) {
        clearTimeout(megaMenuTimeoutRef.current);
      }
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setMegaMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        {/* Brand Official Logo - Contained in Header */}
        <Link href="/" className={styles.logoLink} onClick={closeMenu} aria-label="Prime Developer Solution Homepage">
          <div className={styles.logoWrapper}>
            <Image
              src="/logo-trimmed-dark.png"
              alt="Prime Developer Solution - Next.js Full Stack Web Development & Technical SEO Agency"
              title="Prime Developer Solution - High-Performance Web Engineering & Technical SEO"
              width={180}
              height={46}
              style={{ height: "46px", width: "auto", maxHeight: "46px" }}
              className={styles.logoImage}
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav} aria-label="Main Navigation">
          {siteConfig.navLinks.map((item) => {
            if (item.isMega) {
              return (
                <div
                  key={item.label}
                  className={`${styles.navItem} ${styles.navItemMega}`}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${styles.dropdownTrigger}`}
                    aria-haspopup="true"
                    aria-expanded={megaMenuOpen}
                    onClick={() => setMegaMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <svg
                      className={`${styles.dropdownIcon} ${megaMenuOpen ? styles.dropdownIconOpen : ""}`}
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
                    className={`${styles.megaMenu} ${megaMenuOpen ? styles.megaMenuVisible : ""}`}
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

          <Link href="/contact" className="btn btn-primary btn-sm">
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

      {/* Mobile Drawer */}
      <div className={mobileMenuOpen ? styles.mobileDrawerOpen : styles.mobileDrawer}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255, 255, 255, 0.75)", textTransform: "uppercase" }}>
            Display Theme
          </span>
          <ThemeToggle />
        </div>

        <ul className={styles.mobileNavList}>
          {siteConfig.navLinks.map((item) => (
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
          <Link href="/contact" className="btn btn-primary" onClick={closeMenu}>
            Discuss Your Project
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
    </header>
  );
}
