import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import BlogContentRenderer from "@/components/BlogContentRenderer";
import { IconArrowRight } from "@/components/Icons";
import { getPostBySlug } from "@/lib/blogStorage";
import { siteConfig } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getPostBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const metaTitle = article.seo?.metaTitle || `${article.title} | ${siteConfig.name}`;
  const metaDescription = article.seo?.metaDescription || article.summary;
  const metaKeywords = article.seo?.metaKeywords
    ? article.seo.metaKeywords.split(",").map((k) => k.trim())
    : article.tags || [];
  const canonicalUrl = article.seo?.canonicalUrl || `/blog/${article.slug}`;
  const ogImageUrl = article.seo?.ogImage || article.image || "/prime-developer-solution-logo.png";

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: metaKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !article.seo?.noIndex,
      follow: !article.seo?.noIndex,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${siteConfig.url}/blog/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt || article.date,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      tags: article.tags,
      images: [
        {
          url: ogImageUrl.startsWith("http") ? ogImageUrl : `${siteConfig.url}${ogImageUrl}`,
          width: 1200,
          height: 630,
          alt: article.imageAlt || article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImageUrl.startsWith("http") ? ogImageUrl : `${siteConfig.url}${ogImageUrl}`],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const article = await getPostBySlug(slug);

  if (!article) {
    notFound();
  }

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Knowledge Center", href: "/blog" },
    { name: article.title, href: `/blog/${article.slug}` },
  ];

  const ogImageUrl = article.seo?.ogImage || article.image || "/prime-developer-solution-logo.png";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    image: ogImageUrl.startsWith("http") ? ogImageUrl : `${siteConfig.url}${ogImageUrl}`,
    datePublished: article.publishedAt || article.date,
    dateModified: article.updatedAt || article.publishedAt || article.date,
    keywords: article.seo?.metaKeywords || (article.tags || []).join(", "),
    articleSection: article.category,
    author: {
      "@type": "Organization",
      name: article.author || siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/prime-developer-solution-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${article.slug}`,
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      {/* Hero Header */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
        badge={article.category || "Technical Guide"}
        badgeType="cyan"
        title={article.title}
        subtitle={`Published on ${article.date} • ${article.readTime} • Written by ${article.author}`}
      />

      {/* Article Body */}
      <article className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container" style={{ maxWidth: "860px" }}>
          {/* Featured Image */}
          {article.image && (
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "400px",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                marginBottom: "2.5rem",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <Image
                src={article.image}
                alt={article.imageAlt || `${article.title} - Technical Guide`}
                title={`${article.title} - Prime Developer Solution`}
                fill
                priority
                sizes="(max-width: 860px) 100vw, 860px"
                style={{ objectFit: "cover" }}
              />
            </div>
          )}

          {/* Article Summary Box */}
          {article.summary && (
            <div
              style={{
                backgroundColor: "var(--bg-light-blue)",
                borderLeft: "4px solid var(--color-primary)",
                padding: "1.25rem 1.5rem",
                borderRadius: "0 var(--radius-md) var(--radius-md) 0",
                fontSize: "1.05rem",
                lineHeight: 1.65,
                color: "var(--text-heading)",
                marginBottom: "2.5rem",
              }}
            >
              <strong>Executive Summary:</strong> {article.summary}
            </div>
          )}

          {/* Render formatted content with full rich blocks */}
          <BlogContentRenderer content={article.content} />

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginTop: "2.5rem",
                paddingTop: "1.5rem",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-muted)", alignSelf: "center" }}>
                Tags:
              </span>
              {article.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="badge"
                  style={{
                    backgroundColor: "var(--bg-light-neutral)",
                    color: "var(--text-body)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Related Service Cross-Link Banner */}
          <div
            className="card"
            style={{
              marginTop: "3.5rem",
              backgroundColor: "var(--bg-light-neutral)",
              border: "1px solid var(--border-medium)",
              padding: "2rem",
            }}
          >
            <span className="badge badge-navy">Implementation Support</span>
            <h3 style={{ fontSize: "1.35rem", marginBottom: "0.5rem" }}>
              Need Help Implementing These Standards?
            </h3>
            <p style={{ fontSize: "0.95rem", color: "var(--text-body)", marginBottom: "1.25rem" }}>
              Prime Developer Solution provides end-to-end technical execution—including Next.js development, Core Web Vitals optimization, and Schema.org structured data deployment.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-sm" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                Discuss Your Requirements <IconArrowRight size={14} />
              </Link>
              <Link href="/services" className="btn btn-secondary btn-sm">
                Explore All Services
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
