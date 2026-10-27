import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { IconArrowRight } from "@/components/Icons";
import { blogData } from "@/data/blogData";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  return blogData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = blogData.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.title} | ${siteConfig.name}`,
    description: article.summary,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: `${siteConfig.url}/blog/${article.slug}`,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      images: [
        {
          url: "/prime-developer-solution-logo.png",
          width: 1024,
          height: 1024,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: ["/prime-developer-solution-logo.png"],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const article = blogData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Knowledge Center", href: "/blog" },
    { name: article.title, href: `/blog/${article.slug}` },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    image: `${siteConfig.url}/prime-developer-solution-logo.png`,
    datePublished: article.date,
    dateModified: article.date,
    author: {
      "@type": "Organization",
      name: article.author,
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

      {/* Hero Header with Non-AI Tech Background */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
        badge={article.category}
        badgeType="cyan"
        title={article.title}
        subtitle={`Published on ${article.date} • ${article.readTime} • Written by ${article.author}`}
      />

      {/* Article Body */}
      <article className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container" style={{ maxWidth: "860px" }}>
          {/* Featured Image */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "380px",
              borderRadius: "var(--radius-xl)",
              overflow: "hidden",
              marginBottom: "2.5rem",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <Image
              src={article.image || "/images/service-business-web.jpg"}
              alt={`${article.title} - Comprehensive Engineering & Technical SEO Guide`}
              title={`${article.title} - Prime Developer Solution Architecture`}
              fill
              priority
              sizes="(max-width: 860px) 100vw, 860px"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Article Summary Box */}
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

          {/* Render formatted content */}
          <div
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.8,
              color: "var(--text-body)",
            }}
          >
            {article.content.split("\n\n").map((block, idx) => {
              const trimmed = block.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith("### ")) {
                return (
                  <h3
                    key={idx}
                    style={{
                      fontSize: "1.5rem",
                      color: "var(--text-heading)",
                      marginTop: "2.5rem",
                      marginBottom: "1rem",
                      borderBottom: "1px solid var(--border-subtle)",
                      paddingBottom: "0.5rem",
                    }}
                  >
                    {trimmed.replace("### ", "")}
                  </h3>
                );
              }

              if (trimmed.startsWith("#### ")) {
                return (
                  <h4
                    key={idx}
                    style={{
                      fontSize: "1.2rem",
                      color: "var(--text-heading)",
                      marginTop: "1.75rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {trimmed.replace("#### ", "")}
                  </h4>
                );
              }

              if (trimmed.startsWith("```")) {
                const codeContent = trimmed.replace(/```[a-z]*\n?/g, "");
                return (
                  <pre
                    key={idx}
                    style={{
                      backgroundColor: "var(--color-navy)",
                      color: "#E2E8F0",
                      padding: "1.25rem",
                      borderRadius: "var(--radius-md)",
                      overflowX: "auto",
                      fontSize: "0.875rem",
                      fontFamily: "var(--font-mono)",
                      margin: "1.5rem 0",
                    }}
                  >
                    <code>{codeContent}</code>
                  </pre>
                );
              }

              return (
                <p key={idx} style={{ marginBottom: "1.25rem" }}>
                  {trimmed}
                </p>
              );
            })}
          </div>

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
