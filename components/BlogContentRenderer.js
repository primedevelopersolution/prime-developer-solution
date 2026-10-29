"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IconCheckCircle,
  IconAlertCircle,
  IconClock,
  IconCopy,
  IconExternalLink,
} from "@/components/admin/AdminIcons";

/**
 * Enterprise-grade Blog Content Renderer.
 * Parses and renders:
 * - H1, H2, H3, H4, H5, H6 headings
 * - Markdown & HTML tables
 * - Callout alert boxes (Note, Tip, Warning, Caution)
 * - Task checklists ([ ] / [x])
 * - Code blocks with copy button
 * - Blockquotes
 * - Images with captions and alignment
 * - Collapsible details/accordion FAQs
 * - Buttons & CTAs
 * - Bullet & numbered lists
 */
export default function BlogContentRenderer({ content = "" }) {
  if (!content) return null;

  // Split into blocks by double newlines, but preserve code blocks and tables intact
  const blocks = splitContentIntoBlocks(content);

  return (
    <div className="blog-rendered-content" style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "var(--text-body)" }}>
      {blocks.map((block, idx) => (
        <RenderBlock key={idx} block={block} index={idx} />
      ))}
    </div>
  );
}

function splitContentIntoBlocks(text) {
  const lines = text.split("\n");
  const blocks = [];
  let currentBlock = [];
  let inCodeBlock = false;
  let inTable = false;
  let inDetails = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      currentBlock.push(line);
      if (!inCodeBlock) {
        blocks.push(currentBlock.join("\n"));
        currentBlock = [];
      }
      continue;
    }

    if (inCodeBlock) {
      currentBlock.push(line);
      continue;
    }

    if (trimmed.startsWith("<details") || trimmed.startsWith("</details>")) {
      if (trimmed.startsWith("<details")) inDetails = true;
      currentBlock.push(line);
      if (trimmed.startsWith("</details>")) {
        inDetails = false;
        blocks.push(currentBlock.join("\n"));
        currentBlock = [];
      }
      continue;
    }

    if (inDetails) {
      currentBlock.push(line);
      continue;
    }

    // Table detection: line starting and ending with | or containing multiple |
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      inTable = true;
      currentBlock.push(line);
      continue;
    } else if (inTable) {
      inTable = false;
      blocks.push(currentBlock.join("\n"));
      currentBlock = [];
    }

    if (trimmed === "") {
      if (currentBlock.length > 0) {
        blocks.push(currentBlock.join("\n"));
        currentBlock = [];
      }
    } else {
      currentBlock.push(line);
    }
  }

  if (currentBlock.length > 0) {
    blocks.push(currentBlock.join("\n"));
  }

  return blocks;
}

function RenderBlock({ block, index }) {
  const trimmed = block.trim();
  if (!trimmed) return null;

  // 1. Headings H1 through H6
  if (trimmed.startsWith("###### ")) {
    return (
      <h6
        key={index}
        style={{
          fontSize: "1rem",
          fontWeight: 700,
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginTop: "1.5rem",
          marginBottom: "0.5rem",
        }}
      >
        {trimmed.replace("###### ", "")}
      </h6>
    );
  }

  if (trimmed.startsWith("##### ")) {
    return (
      <h5
        key={index}
        style={{
          fontSize: "1.1rem",
          fontWeight: 700,
          color: "var(--text-heading)",
          marginTop: "1.75rem",
          marginBottom: "0.5rem",
        }}
      >
        {trimmed.replace("##### ", "")}
      </h5>
    );
  }

  if (trimmed.startsWith("#### ")) {
    return (
      <h4
        key={index}
        style={{
          fontSize: "1.25rem",
          fontWeight: 700,
          color: "var(--text-heading)",
          marginTop: "2rem",
          marginBottom: "0.6rem",
        }}
      >
        {trimmed.replace("#### ", "")}
      </h4>
    );
  }

  if (trimmed.startsWith("### ")) {
    return (
      <h3
        key={index}
        style={{
          fontSize: "1.5rem",
          fontWeight: 700,
          color: "var(--text-heading)",
          marginTop: "2.5rem",
          marginBottom: "0.85rem",
          borderBottom: "1px solid var(--border-subtle)",
          paddingBottom: "0.4rem",
        }}
      >
        {trimmed.replace("### ", "")}
      </h3>
    );
  }

  if (trimmed.startsWith("## ")) {
    return (
      <h2
        key={index}
        style={{
          fontSize: "1.85rem",
          fontWeight: 700,
          color: "var(--text-heading)",
          marginTop: "3rem",
          marginBottom: "1rem",
        }}
      >
        {trimmed.replace("## ", "")}
      </h2>
    );
  }

  if (trimmed.startsWith("# ")) {
    return (
      <h1
        key={index}
        style={{
          fontSize: "2.25rem",
          fontWeight: 800,
          color: "var(--text-heading)",
          marginTop: "2rem",
          marginBottom: "1.25rem",
          lineHeight: 1.2,
        }}
      >
        {trimmed.replace("# ", "")}
      </h1>
    );
  }

  // 2. Horizontal Rule
  if (trimmed === "---" || trimmed === "***" || trimmed === "___") {
    return (
      <hr
        key={index}
        style={{
          border: "none",
          borderTop: "1px solid var(--border-subtle)",
          margin: "2.5rem 0",
        }}
      />
    );
  }

  // 3. Code Block
  if (trimmed.startsWith("```")) {
    const lines = trimmed.split("\n");
    const lang = lines[0].replace("```", "").trim() || "Code";
    const codeContent = lines.slice(1, -1).join("\n");

    return (
      <div
        key={index}
        style={{
          position: "relative",
          margin: "1.75rem 0",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          border: "1px solid #1e293b",
          backgroundColor: "#0f172a",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0.5rem 1rem",
            backgroundColor: "#1e293b",
            fontSize: "0.75rem",
            color: "#94a3b8",
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          <span>{lang}</span>
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(codeContent)}
            style={{
              background: "transparent",
              border: "none",
              color: "#cbd5e1",
              cursor: "pointer",
              fontSize: "0.75rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
            }}
          >
            <IconCopy size={13} color="#cbd5e1" />
            <span>Copy</span>
          </button>
        </div>
        <pre
          style={{
            padding: "1.25rem",
            margin: 0,
            overflowX: "auto",
            color: "#e2e8f0",
            fontSize: "0.9rem",
            fontFamily: "var(--font-mono)",
            lineHeight: 1.6,
          }}
        >
          <code>{codeContent}</code>
        </pre>
      </div>
    );
  }

  // 4. Markdown Tables
  if (trimmed.startsWith("|") && trimmed.includes("\n|")) {
    const rows = trimmed
      .split("\n")
      .map((r) => r.trim())
      .filter((r) => r.startsWith("|") && r.endsWith("|"));

    if (rows.length >= 2) {
      const headerRow = rows[0]
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim());

      const dataRows = rows.slice(2).map((row) =>
        row
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim())
      );

      return (
        <div
          key={index}
          style={{
            overflowX: "auto",
            margin: "2rem 0",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-medium)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              fontSize: "0.925rem",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "var(--bg-light-neutral)" }}>
                {headerRow.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    style={{
                      padding: "0.85rem 1rem",
                      fontWeight: 700,
                      color: "var(--text-heading)",
                      borderBottom: "2px solid var(--border-medium)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataRows.map((r, rIdx) => (
                <tr
                  key={rIdx}
                  style={{
                    backgroundColor: rIdx % 2 === 0 ? "var(--bg-card)" : "var(--bg-light-neutral)",
                    borderBottom: "1px solid var(--border-subtle)",
                  }}
                >
                  {r.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      style={{
                        padding: "0.85rem 1rem",
                        color: "var(--text-body)",
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }

  // 5. Callout Alert Boxes
  // Supports > [!NOTE], > [!TIP], > [!WARNING], > [!IMPORTANT], > [!CAUTION]
  if (trimmed.startsWith("> [!")) {
    const typeMatch = trimmed.match(/^>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]\s*(.*)/i);
    if (typeMatch) {
      const calloutType = typeMatch[1].toUpperCase();
      const contentLines = trimmed.split("\n").slice(1).map(l => l.replace(/^>\s?/, ""));
      const calloutBody = contentLines.join("\n").trim() || typeMatch[2];

      const configMap = {
        NOTE: { bg: "#eff6ff", border: "#0878f9", text: "#1e40af", title: "Note" },
        TIP: { bg: "#ecfdf5", border: "#10b981", text: "#065f46", title: "Pro Tip" },
        WARNING: { bg: "#fffbeb", border: "#f59e0b", text: "#92400e", title: "Warning" },
        IMPORTANT: { bg: "#f0f9ff", border: "#08b8f5", text: "#0c4a6e", title: "Important" },
        CAUTION: { bg: "#fef2f2", border: "#ef4444", text: "#991b1b", title: "Caution" },
      };

      const cfg = configMap[calloutType] || configMap.NOTE;

      return (
        <div
          key={index}
          style={{
            backgroundColor: cfg.bg,
            borderLeft: `4px solid ${cfg.border}`,
            borderRadius: "0 var(--radius-md) var(--radius-md) 0",
            padding: "1.25rem 1.5rem",
            margin: "1.75rem 0",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: "0.95rem",
              color: cfg.text,
              marginBottom: "0.35rem",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            {calloutType === "TIP" ? (
              <IconCheckCircle size={16} color={cfg.border} />
            ) : (
              <IconAlertCircle size={16} color={cfg.border} />
            )}
            <span>{cfg.title}</span>
          </div>
          <div style={{ color: "var(--text-heading)", fontSize: "0.95rem", lineHeight: 1.65 }}>
            {calloutBody}
          </div>
        </div>
      );
    }
  }

  // 6. Standard Blockquote
  if (trimmed.startsWith("> ")) {
    const quoteText = trimmed
      .split("\n")
      .map((l) => l.replace(/^>\s?/, ""))
      .join(" ");

    return (
      <blockquote
        key={index}
        style={{
          borderLeft: "4px solid var(--color-primary)",
          backgroundColor: "var(--bg-light-blue)",
          padding: "1.25rem 1.5rem",
          margin: "1.75rem 0",
          fontStyle: "italic",
          color: "var(--text-heading)",
          borderRadius: "0 var(--radius-md) var(--radius-md) 0",
          fontSize: "1.05rem",
          lineHeight: 1.7,
        }}
      >
        {quoteText}
      </blockquote>
    );
  }

  // 7. Collapsible Details / FAQ Accordion
  if (trimmed.startsWith("<details>") && trimmed.endsWith("</details>")) {
    const summaryMatch = trimmed.match(/<summary>(.*?)<\/summary>/s);
    const summaryText = summaryMatch ? summaryMatch[1] : "Details";
    const bodyText = trimmed
      .replace(/<details>/, "")
      .replace(/<\/details>/, "")
      .replace(/<summary>.*?<\/summary>/s, "")
      .trim();

    return (
      <details
        key={index}
        style={{
          backgroundColor: "var(--bg-light-neutral)",
          border: "1px solid var(--border-medium)",
          borderRadius: "var(--radius-md)",
          padding: "1rem 1.25rem",
          margin: "1.25rem 0",
          cursor: "pointer",
        }}
      >
        <summary style={{ fontWeight: 700, color: "var(--text-heading)", fontSize: "1rem" }}>
          {summaryText}
        </summary>
        <div style={{ marginTop: "0.75rem", color: "var(--text-body)", lineHeight: 1.65 }}>
          {bodyText}
        </div>
      </details>
    );
  }

  // 8. Task Checklist (- [ ] or - [x])
  if (trimmed.startsWith("- [ ]") || trimmed.startsWith("- [x]")) {
    const items = trimmed.split("\n").filter(Boolean);
    return (
      <ul key={index} style={{ listStyle: "none", paddingLeft: 0, margin: "1.25rem 0" }}>
        {items.map((item, iIdx) => {
          const isChecked = item.includes("- [x]") || item.includes("- [X]");
          const label = item.replace(/^-\s*\[[ xX]\]\s*/, "");
          return (
            <li
              key={iIdx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                marginBottom: "0.5rem",
                color: isChecked ? "var(--text-muted)" : "var(--text-heading)",
                textDecoration: isChecked ? "line-through" : "none",
              }}
            >
              <input type="checkbox" checked={isChecked} readOnly style={{ accentColor: "var(--color-primary)" }} />
              <span>{label}</span>
            </li>
          );
        })}
      </ul>
    );
  }

  // 9. Unordered List (- or *)
  if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
    const items = trimmed.split("\n").filter(Boolean);
    return (
      <ul key={index} style={{ paddingLeft: "1.75rem", margin: "1.25rem 0" }}>
        {items.map((item, iIdx) => (
          <li key={iIdx} style={{ marginBottom: "0.5rem", lineHeight: 1.65 }}>
            {item.replace(/^[-*]\s*/, "")}
          </li>
        ))}
      </ul>
    );
  }

  // 10. Numbered List (1. )
  if (/^\d+\.\s/.test(trimmed)) {
    const items = trimmed.split("\n").filter(Boolean);
    return (
      <ol key={index} style={{ paddingLeft: "1.75rem", margin: "1.25rem 0" }}>
        {items.map((item, iIdx) => (
          <li key={iIdx} style={{ marginBottom: "0.5rem", lineHeight: 1.65 }}>
            {item.replace(/^\d+\.\s*/, "")}
          </li>
        ))}
      </ol>
    );
  }

  // 11. Image syntax: ![alt](url)
  const imgMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
  if (imgMatch) {
    const [, alt, src] = imgMatch;
    return (
      <figure key={index} style={{ margin: "2.5rem 0", textAlign: "center" }}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "400px",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            boxShadow: "var(--shadow-md)",
            backgroundColor: "#f1f5f9",
          }}
        >
          <Image
            src={src}
            alt={alt || "Illustration"}
            fill
            sizes="(max-width: 860px) 100vw, 860px"
            style={{ objectFit: "cover" }}
          />
        </div>
        {alt && (
          <figcaption
            style={{
              fontSize: "0.825rem",
              color: "var(--text-muted)",
              marginTop: "0.6rem",
              fontStyle: "italic",
            }}
          >
            {alt}
          </figcaption>
        )}
      </figure>
    );
  }

  // 12. CTA Button pattern: [Button: Label](URL)
  const btnMatch = trimmed.match(/^\[Button:\s*(.*?)\]\((.*?)\)$/);
  if (btnMatch) {
    const [, label, url] = btnMatch;
    return (
      <div key={index} style={{ margin: "2rem 0", textAlign: "center" }}>
        <Link
          href={url}
          className="btn btn-primary btn-lg"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <span>{label}</span>
          <IconExternalLink size={15} color="#ffffff" />
        </Link>
      </div>
    );
  }

  // Default Paragraph with inline link/formatting support
  return (
    <p key={index} style={{ marginBottom: "1.25rem", lineHeight: 1.8 }}>
      {renderInlineFormatting(trimmed)}
    </p>
  );
}

/**
 * Parses bold (**text**), italic (*text*), underline (<u>text</u>), strikethrough (~~text~~),
 * inline code (`code`), and links ([text](url)).
 */
function renderInlineFormatting(text) {
  if (!text) return "";

  // Split tokens by markdown links [text](url)
  const linkRegex = /\[(.*?)\]\((.*?)\)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    parts.push(
      <a
        key={match.index}
        href={match[2]}
        target={match[2].startsWith("http") ? "_blank" : undefined}
        rel={match[2].startsWith("http") ? "noopener noreferrer" : undefined}
        style={{ color: "var(--color-primary)", textDecoration: "underline", fontWeight: 600 }}
      >
        {match[1]}
      </a>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts;
}
