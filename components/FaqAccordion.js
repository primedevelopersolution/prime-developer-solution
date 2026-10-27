"use client";

import { useState } from "react";
import styles from "./FaqAccordion.module.css";

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  if (!items || items.length === 0) return null;

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const q = item.question || item.q;
        const a = item.answer || item.a;

        return (
          <div
            key={index}
            className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
          >
            <button
              type="button"
              className={styles.trigger}
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              id={`faq-btn-${index}`}
            >
              <span>{q}</span>
              <svg
                className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-btn-${index}`}
              className={`${styles.panelWrapper} ${isOpen ? styles.panelOpen : ""}`}
            >
              <div className={styles.panelInner}>
                <p className={styles.answerText}>{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
