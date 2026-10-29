const fs = require('fs');
const path = require('path');

// Read data/blogData.js
const blogDataRaw = fs.readFileSync(path.join(__dirname, '..', 'data', 'blogData.js'), 'utf8');

// Match articles
// Instead of complex eval, we can temporarily require or parse it
// Since blogData.js uses "export const blogData = [ ... ]", let's make a temp commonjs version
const cjsCode = blogDataRaw.replace('export const blogData =', 'module.exports =');
const tempFilePath = path.join(__dirname, '..', 'data', '_temp_blogData.cjs');
fs.writeFileSync(tempFilePath, cjsCode, 'utf8');

const rawPosts = require(tempFilePath);
fs.unlinkSync(tempFilePath);

const keywordMap = {
  "small-business-website-essential-checklist": "small business website, website conversion, core web vitals, UX checklist, commercial website",
  "technical-seo-checklist-for-business-websites": "technical SEO checklist, website crawlability, XML sitemaps, canonical tags, schema markup, Core Web Vitals",
  "website-speed-core-web-vitals-guide": "website speed, Core Web Vitals, LCP optimization, CLS reduction, INP responsiveness, page speed",
  "nextjs-vs-traditional-websites": "Next.js vs WordPress, headless CMS, React website architecture, modern web development, SSR vs SSG",
  "how-structured-data-schema-helps-search-engines": "schema markup, JSON-LD structured data, rich snippets, Google search schema, technical SEO",
  "what-to-check-before-migrating-a-website": "website migration checklist, 301 redirects, DNS cutover, SEO migration, zero downtime transfer"
};

const blogs = rawPosts.map((post, index) => {
  const publishedDate = post.date ? new Date(post.date).toISOString() : new Date().toISOString();
  return {
    id: `post-${index + 1}`,
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    content: post.content.trim(),
    category: post.category || "Web Development",
    tags: [post.category || "Web Development", "Technical Guide"],
    author: post.author || "Prime Developer Solution Technical Team",
    readTime: post.readTime || "7 min read",
    image: post.image || "/images/service-business-web.jpg",
    imageAlt: `${post.title} - Technical Guide`,
    status: "published",
    date: post.date || "2026-10-15",
    publishedAt: publishedDate,
    scheduledAt: null,
    createdAt: publishedDate,
    updatedAt: new Date().toISOString(),
    seo: {
      metaTitle: `${post.title} | Prime Developer Solution`,
      metaDescription: post.summary,
      metaKeywords: keywordMap[post.slug] || "web development, technical SEO, Next.js",
      canonicalUrl: `/blog/${post.slug}`,
      ogImage: post.image || "/prime-developer-solution-logo.png",
      noIndex: false
    }
  };
});

fs.writeFileSync(
  path.join(__dirname, '..', 'data', 'blogs.json'),
  JSON.stringify(blogs, null, 2),
  'utf8'
);

console.log(`Successfully generated data/blogs.json with ${blogs.length} articles!`);
