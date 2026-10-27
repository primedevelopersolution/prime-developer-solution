"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        {/* Brand Official Logo - Wider & Pure Transparent */}
        <Link href="/" className={styles.logoLink} onClick={closeMenu} aria-label="Prime Developer Solution Homepage">
          <div className={styles.logoWrapper}>
            {/* Light mode logo */}
            <Image
              src="/logo-trimmed.png"
              alt={`${siteConfig.name} Official Logo`}
              width={200}
              height={56}
              className={`${styles.logoImage} ${styles.logoLight}`}
              priority
            />
            {/* Dark mode logo with crisp white/silver lettering */}
            <Image
              src="/logo-trimmed-dark.png"
              alt={`${siteConfig.name} Official Logo`}
              width={200}
              height={56}
              className={`${styles.logoImage} ${styles.logoDark}`}
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav} aria-label="Main Navigation">
          {siteConfig.navLinks.map((item) => {
            if (item.dropdown) {
              return (
                <div key={item.label} className={styles.navItem}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${styles.dropdownTrigger}`}
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    {item.label}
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
                  <div className={styles.dropdownMenu} role="menu">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className={styles.dropdownItem}
                        role="menuitem"
                        onClick={closeMenu}
                      >
                        {subItem.label}
                      </Link>
                    ))}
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase" }}>
            Theme
          </span>
          <ThemeToggle />
        </div>

        <ul className={styles.mobileNavList}>
          {siteConfig.navLinks.map((item) => (
            <li key={item.label}>
              {item.dropdown ? (
                <>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Link
                      href={item.href}
                      className={styles.mobileNavLink}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                      style={{
                        background: "none",
                        border: "none",
                        padding: "0.5rem",
                        cursor: "pointer",
                        color: "var(--text-heading)",
                      }}
                      aria-label="Toggle services submenu"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        style={{
                          transform: servicesDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s ease",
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
                    <div className={styles.mobileSublinks}>
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={styles.mobileSublink}
                          onClick={closeMenu}
                        >
                          {sub.label}
                        </Link>
                      ))}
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
