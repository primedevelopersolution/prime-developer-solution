import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import JsonLd from "./JsonLd";

export default function Breadcrumbs({ items }) {
  if (!items || items.length === 0) return null;

  const breadcrumbListSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.href ? `${siteConfig.url}${item.href}` : siteConfig.url,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbListSchema} />
      <nav aria-label="Breadcrumb" style={{ marginBottom: "1.5rem" }}>
        <ol
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            listStyle: "none",
            gap: "0.5rem",
            fontSize: "0.875rem",
            color: "var(--text-muted)",
          }}
        >
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                {index > 0 && <span aria-hidden="true">/</span>}
                {isLast ? (
                  <span
                    style={{
                      color: "var(--text-heading)",
                      fontWeight: 600,
                    }}
                    aria-current="page"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    style={{
                      color: "var(--text-muted)",
                      textDecoration: "none",
                    }}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
