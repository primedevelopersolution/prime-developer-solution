import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { IconArrowRight } from "@/components/Icons";
import { getAllPosts } from "@/lib/blogStorage";
import { siteConfig } from "@/lib/siteConfig";

export const revalidate = 0; // Always serve fresh posts dynamically from JSON

export const metadata = {
  title: "Knowledge Center & Technical SEO Insights",
  description:
    "Authoritative guides, architectural comparisons, and technical SEO checklists for modern business websites, written by the Prime Developer Solution engineering team.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Knowledge Center", href: "/blog" },
  ];

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Prime Developer Solution Knowledge Center",
    description: "Technical articles on web development, Core Web Vitals, and Technical SEO.",
    url: `${siteConfig.url}/blog`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/prime-developer-solution-logo.png`,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      url: `${siteConfig.url}/blog/${post.slug}`,
      datePublished: post.publishedAt || post.date,
      dateModified: post.updatedAt || post.publishedAt || post.date,
      author: {
        "@type": "Organization",
        name: post.author,
      },
    })),
  };

  return (
    <>
      <JsonLd data={blogSchema} />

      {/* Hero Header */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
        badge="Engineering Insights"
        title="Knowledge Center & Technical Guides"
        subtitle="In-depth guides on modern web architecture, Core Web Vitals optimization, Schema structured data, and website migration protocols."
      />

      {/* Articles Grid */}
      <section className="section">
        <div className="container">
          {posts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
              <h3>No articles published yet</h3>
              <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
                Check back soon or visit our admin panel to publish articles.
              </p>
            </div>
          ) : (
            <div className="grid-3">
              {posts.map((article) => (
                <article
                  key={article.id || article.slug}
                  className="card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: 0,
                    overflow: "hidden",
                  }}
                >
                  <div style={{ position: "relative", width: "100%", height: "200px" }}>
                    <Image
                      src={article.image || "/images/service-business-web.jpg"}
                      alt={article.imageAlt || `${article.title} - Technical Guide`}
                      title={`${article.title} - Prime Developer Solution`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                      <span className="badge badge-cyan" style={{ marginBottom: 0, fontSize: "0.725rem" }}>
                        {article.category}
                      </span>
                      <span style={{ fontSize: "0.775rem", color: "var(--text-muted)" }}>
                        {article.readTime}
                      </span>
                    </div>

                    <h2 style={{ fontSize: "1.25rem", lineHeight: 1.35, marginBottom: "0.75rem" }}>
                      <Link
                        href={`/blog/${article.slug}`}
                        style={{ color: "var(--text-heading)", textDecoration: "none" }}
                      >
                        {article.title}
                      </Link>
                    </h2>

                    <p style={{ fontSize: "0.9rem", color: "var(--text-body)", lineHeight: 1.6, marginBottom: "1.25rem", flexGrow: 1 }}>
                      {article.summary}
                    </p>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-subtle)", paddingTop: "1rem" }}>
                      <span style={{ fontSize: "0.775rem", color: "var(--text-muted)" }}>
                        {article.date}
                      </span>
                      <Link
                        href={`/blog/${article.slug}`}
                        style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-primary)", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
                      >
                        Read Guide <IconArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
