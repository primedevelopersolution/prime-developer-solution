"use client";

import { usePathname } from "next/navigation";
import styles from "./WhatsAppButton.module.css";
import { IconWhatsApp } from "./Icons";
import { siteConfig } from "@/lib/siteConfig";

export default function WhatsAppButton() {
  const pathname = usePathname();

  // Hide WhatsApp floating button on admin routes
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }
  const number = siteConfig.whatsapp?.number || "919322577858";
  const message = siteConfig.whatsapp?.message || "Hello Prime Developer Solution, I'd like to inquire about your web development and SEO services.";
  const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  return (
    <aside aria-label="WhatsApp quick contact">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappFloat}
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <span className={styles.tooltip}>Chat with us</span>
        <div className={styles.whatsappButton}>
          <span className={styles.pulseRing} aria-hidden="true" />
          <IconWhatsApp size={32} color="#FFFFFF" />
        </div>
      </a>
    </aside>
  );
}
