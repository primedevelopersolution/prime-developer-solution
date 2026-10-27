"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import {
  IconCheck,
  IconZap,
  IconClock,
  IconShield,
  IconChevronLeft,
  IconChevronRight,
  IconArrowRight,
} from "./Icons";
import styles from "./HeroSlider.module.css";

const slides = [
  {
    id: 1,
    bgClass: styles.bgSlide1,
    badge: "Full-Stack Web Development & Engineering",
    titleLead: "We Build Fast, High-Converting Websites That ",
    titleHighlight: "Rank on Google",
    subtitle:
      "Prime Developer Solution designs and deploys corporate-grade web applications using Next.js, React, and Node.js. Sub-second speed, clean technical SEO, and reliable cloud infrastructure.",
    ctaPrimary: "Discuss Your Project",
    ctaSecondary: "Explore All 18 Services",
    pill1: "Next.js 16 App Router",
    pill2: "Server-Side Pre-Rendering",
    pill3: "Schema.org JSON-LD",
    pill4: "Automated 2-Way Email",
  },
  {
    id: 2,
    bgClass: styles.bgSlide2,
    badge: "Technical SEO & Search Optimization",
    titleLead: "Search-Engine Architectures Engineered for ",
    titleHighlight: "Organic Market Visibility",
    subtitle:
      "Deep technical audits, canonical URL mapping, dynamic XML sitemaps, and Core Web Vitals optimization that convert search queries into high-value customer inquiries.",
    ctaPrimary: "Request a Technical SEO Audit",
    ctaSecondary: "View SEO Capabilities",
    pill1: "Google Rich Snippets",
    pill2: "0.8s LCP Core Web Vitals",
    pill3: "Zero Crawl Bottlenecks",
    pill4: "Permanent 301 Schedules",
  },
  {
    id: 3,
    bgClass: styles.bgSlide3,
    badge: "Headless E-Commerce & Cloud Infrastructure",
    titleLead: "Scalable Online Storefronts & Mission-Critical ",
    titleHighlight: "Linux Cloud Deployments",
    subtitle:
      "Ultra-fast headless Shopify platforms, custom Stripe checkout integrations, Ubuntu Linux VPS reverse proxy routing, and automated zero-downtime Vercel deployments.",
    ctaPrimary: "Explore E-Commerce Solutions",
    ctaSecondary: "View Cloud Infrastructure",
    pill1: "Headless Shopify Storefronts",
    pill2: "Stripe & Custom Portals",
    pill3: "Nginx & SSL Hardening",
    pill4: "Global Edge CDN Caching",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section
      className={styles.sliderContainer}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Prime Developer Solution Core Services Carousel"
    >
      <div className={styles.slideWrapper}>
        {slides.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              className={`${styles.slide} ${isActive ? styles.slideActive : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${idx + 1} of ${slides.length}`}
              aria-hidden={!isActive}
            >
              {/* Authentic Tech Background with Architectural Grid Overlay */}
              <div className={`${styles.slideBackground} ${slide.bgClass}`} />
              <div className={styles.gridOverlay} />

              <div className={styles.slideContentWrapper}>
                <div className={`container ${styles.slideGrid}`}>
                  {/* Left Column: Text & CTAs */}
                  <div className={styles.slideTextCol}>
                    <span className="badge">{slide.badge}</span>
                    <h1 className={styles.slideHeading}>
                      {slide.titleLead}{slide.titleHighlight}
                    </h1>
                    <p className={styles.slideSubtitle}>{slide.subtitle}</p>

                    <div className={styles.ctaGroup}>
                      <Link href="/contact" className="btn btn-primary btn-lg">
                        {slide.ctaPrimary} <IconArrowRight size={18} />
                      </Link>
                      <Link href="/services" className="btn btn-secondary btn-lg">
                        {slide.ctaSecondary}
                      </Link>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1.5rem",
                        flexWrap: "wrap",
                        paddingTop: "1.5rem",
                        borderTop: "1px solid var(--border-subtle)",
                        fontSize: "0.875rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <IconCheck size={16} color="var(--color-primary)" />
                        <span>Sub-Second Page Loads</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <IconCheck size={16} color="var(--color-primary)" />
                        <span>Zero Database Bloat</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <IconCheck size={16} color="var(--color-primary)" />
                        <span>Schema & Technical SEO Built-In</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Branded Official Logo Card */}
                  <div className={styles.brandCard}>
                    <div className={styles.logoBox}>
                      <Image
                        src="/logo-trimmed.png"
                        alt="Prime Developer Solution - Next.js Full Stack Web Development & Technical SEO Services"
                        title="Prime Developer Solution - Modern React, Next.js & Technical SEO Engineering"
                        width={280}
                        height={110}
                        style={{ width: "auto", height: "auto" }}
                        priority
                        className={`${styles.logoImg} ${styles.logoLight}`}
                      />
                      <Image
                        src="/logo-trimmed-dark.png"
                        alt="Prime Developer Solution - Enterprise Web Applications, E-Commerce & SEO Architecture"
                        title="Prime Developer Solution - Custom Web Applications & Production Cloud Deployments"
                        width={280}
                        height={110}
                        style={{ width: "auto", height: "auto" }}
                        priority
                        className={`${styles.logoImg} ${styles.logoDark}`}
                      />
                    </div>

                    <div className={styles.badgeRow}>
                      <div className={styles.badgeItem}>
                        <span className={styles.liveIndicator} />
                        <span>{slide.pill1}</span>
                      </div>
                      <div className={styles.badgeItem}>
                        <span className={styles.liveIndicator} />
                        <span>{slide.pill2}</span>
                      </div>
                      <div className={styles.badgeItem}>
                        <span className={styles.liveIndicator} />
                        <span>{slide.pill3}</span>
                      </div>
                      <div className={styles.badgeItem}>
                        <span className={styles.liveIndicator} />
                        <span>{slide.pill4}</span>
                      </div>
                    </div>

                    <div className={styles.metricsBar}>
                      <div className={styles.metricsItem}>
                        <IconZap size={16} color="#FFFFFF" />
                        <span>99/100 Vitals</span>
                      </div>
                      <div className={styles.metricsItem}>
                        <IconClock size={16} color="#FFFFFF" />
                        <span>&lt; 0.9s LCP</span>
                      </div>
                      <div className={styles.metricsItem}>
                        <IconShield size={16} color="#FFFFFF" />
                        <span>100% Type-Safe</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slider Controls: Next/Prev & Pill Indicators */}
      <div className={styles.controlsWrapper}>
        <button
          type="button"
          onClick={goToPrev}
          className={styles.navArrowBtn}
          aria-label="Previous Slide"
        >
          <IconChevronLeft size={20} />
        </button>

        <div className={styles.indicatorsList}>
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className={`${styles.indicatorDot} ${
                idx === currentSlide ? styles.indicatorActive : ""
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goToNext}
          className={styles.navArrowBtn}
          aria-label="Next Slide"
        >
          <IconChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
