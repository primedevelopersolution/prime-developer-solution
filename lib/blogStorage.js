import fs from "fs";
import path from "path";

const BLOGS_FILE_PATH = path.join(process.cwd(), "data", "blogs.json");
const TMP_BLOGS_PATH = path.join("/tmp", "blogs.json");

/**
 * Helper to ensure the data directory and blogs.json file exist.
 */
function ensureFileExists() {
  try {
    const dir = path.dirname(BLOGS_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(BLOGS_FILE_PATH)) {
      fs.writeFileSync(BLOGS_FILE_PATH, JSON.stringify([], null, 2), "utf8");
    }
  } catch {
    // Read-only filesystem in serverless environments (e.g. Vercel)
  }
}

/**
 * Generate a clean, URL-safe slug from a string.
 */
export function slugify(text) {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Read raw blogs from data/blogs.json.
 */
export async function readBlogsRaw() {
  ensureFileExists();
  // Check if a modified version exists in /tmp (for serverless environments)
  try {
    if (fs.existsSync(TMP_BLOGS_PATH)) {
      const tmpData = await fs.promises.readFile(TMP_BLOGS_PATH, "utf8");
      return JSON.parse(tmpData || "[]");
    }
  } catch {}

  try {
    const data = await fs.promises.readFile(BLOGS_FILE_PATH, "utf8");
    return JSON.parse(data || "[]");
  } catch (error) {
    console.error("[blogStorage] Error reading blogs.json:", error);
    return [];
  }
}

/**
 * Atomically write blogs array to data/blogs.json.
 */
export async function writeBlogsRaw(blogs) {
  ensureFileExists();
  const tempPath = `${BLOGS_FILE_PATH}.tmp`;
  const content = JSON.stringify(blogs, null, 2);

  try {
    await fs.promises.writeFile(tempPath, content, "utf8");
    await fs.promises.rename(tempPath, BLOGS_FILE_PATH);
  } catch {
    // If standard write fails (e.g. EROFS on Vercel serverless), write to /tmp
    try {
      await fs.promises.writeFile(TMP_BLOGS_PATH, content, "utf8");
    } catch (tmpErr) {
      console.error("[blogStorage] Failed to write to /tmp:", tmpErr);
    }
  }
}

/**
 * Automatically check and transition scheduled posts whose time has passed to 'published'.
 * Returns true if any post was transitioned and file was updated.
 */
export async function resolveScheduledPosts() {
  const blogs = await readBlogsRaw();
  const now = new Date();
  let changed = false;

  const updatedBlogs = blogs.map((post) => {
    if (post.status === "scheduled" && post.scheduledAt) {
      const scheduledDate = new Date(post.scheduledAt);
      if (scheduledDate <= now) {
        changed = true;
        return {
          ...post,
          status: "published",
          publishedAt: post.scheduledAt,
          date: post.scheduledAt.split("T")[0],
          updatedAt: now.toISOString(),
        };
      }
    }
    return post;
  });

  if (changed) {
    await writeBlogsRaw(updatedBlogs);
  }

  return updatedBlogs;
}

/**
 * Ensure a slug is unique across all posts.
 */
export async function getUniqueSlug(desiredSlug, currentPostId = null) {
  const blogs = await readBlogsRaw();
  const baseSlug = slugify(desiredSlug) || "post";
  let slug = baseSlug;
  let counter = 1;

  while (
    blogs.some(
      (p) => p.slug === slug && (!currentPostId || p.id !== currentPostId)
    )
  ) {
    counter++;
    slug = `${baseSlug}-${counter}`;
  }

  return slug;
}

/**
 * Estimate reading time from content text.
 */
export function calculateReadTime(content) {
  if (!content) return "1 min read";
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

/**
 * Retrieve all blog posts with filtering options.
 *
 * @param {Object} options
 * @param {boolean} [options.includeDrafts=false] - Include draft posts (for admin)
 * @param {boolean} [options.includeScheduled=false] - Include future-scheduled posts (for admin)
 * @param {string} [options.category] - Filter by category
 * @param {string} [options.search] - Search term across title, summary, content
 * @param {string} [options.status] - Exact status match ('published', 'scheduled', 'draft', or 'all')
 */
export async function getAllPosts(options = {}) {
  const {
    includeDrafts = false,
    includeScheduled = false,
    category,
    search,
    status,
  } = options;

  // Resolve scheduled posts first
  const blogs = await resolveScheduledPosts();
  const now = new Date();

  return blogs
    .filter((post) => {
      // Status filter
      if (status && status !== "all") {
        if (post.status !== status) return false;
      } else {
        if (!includeDrafts && post.status === "draft") return false;
        if (!includeScheduled && post.status === "scheduled") {
          // If scheduled for future, exclude
          if (post.scheduledAt && new Date(post.scheduledAt) > now) {
            return false;
          }
        }
      }

      // Category filter
      if (category && category !== "all") {
        if (post.category?.toLowerCase() !== category.toLowerCase()) return false;
      }

      // Search filter
      if (search && search.trim()) {
        const query = search.toLowerCase();
        const inTitle = post.title?.toLowerCase().includes(query);
        const inSummary = post.summary?.toLowerCase().includes(query);
        const inContent = post.content?.toLowerCase().includes(query);
        const inCategory = post.category?.toLowerCase().includes(query);
        const inTags = Array.isArray(post.tags) && post.tags.some(t => t.toLowerCase().includes(query));
        if (!inTitle && !inSummary && !inContent && !inCategory && !inTags) return false;
      }

      return true;
    })
    .sort((a, b) => {
      const dateA = new Date(a.publishedAt || a.scheduledAt || a.createdAt || a.date || 0);
      const dateB = new Date(b.publishedAt || b.scheduledAt || b.createdAt || b.date || 0);
      return dateB - dateA;
    });
}

/**
 * Retrieve a single post by slug.
 */
export async function getPostBySlug(slug, options = {}) {
  const { allowUnpublished = false } = options;
  const blogs = await resolveScheduledPosts();
  const post = blogs.find((p) => p.slug === slug);

  if (!post) return null;

  if (!allowUnpublished) {
    if (post.status === "draft") return null;
    if (post.status === "scheduled" && post.scheduledAt) {
      if (new Date(post.scheduledAt) > new Date()) return null;
    }
  }

  return post;
}

/**
 * Retrieve a post by its unique ID.
 */
export async function getPostById(id) {
  const blogs = await readBlogsRaw();
  return blogs.find((p) => p.id === id) || null;
}

/**
 * Create a new post.
 */
export async function createPost(data) {
  const blogs = await readBlogsRaw();
  const now = new Date().toISOString();

  const title = (data.title || "Untitled Post").trim();
  const desiredSlug = data.slug ? slugify(data.slug) : slugify(title);
  const slug = await getUniqueSlug(desiredSlug);

  const status = ["published", "scheduled", "draft"].includes(data.status)
    ? data.status
    : "draft";

  let scheduledAt = null;
  let publishedAt = null;
  let date = data.date || now.split("T")[0];

  if (status === "scheduled") {
    scheduledAt = data.scheduledAt ? new Date(data.scheduledAt).toISOString() : now;
    publishedAt = scheduledAt;
    date = scheduledAt.split("T")[0];
  } else if (status === "published") {
    publishedAt = data.publishedAt ? new Date(data.publishedAt).toISOString() : now;
    date = publishedAt.split("T")[0];
  }

  const content = data.content || "";
  const readTime = data.readTime || calculateReadTime(content);

  const id = `post-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

  const newPost = {
    id,
    slug,
    title,
    summary: data.summary || "",
    content,
    category: data.category || "Web Development",
    tags: Array.isArray(data.tags)
      ? data.tags
      : (data.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
    author: data.author || "Prime Developer Solution Technical Team",
    readTime,
    image: data.image || "/images/service-business-web.jpg",
    imageAlt: data.imageAlt || `${title} - Prime Developer Solution`,
    status,
    date,
    publishedAt,
    scheduledAt,
    createdAt: now,
    updatedAt: now,
    seo: {
      metaTitle: data.seo?.metaTitle || `${title} | Prime Developer Solution`,
      metaDescription: data.seo?.metaDescription || data.summary || "",
      metaKeywords: data.seo?.metaKeywords || "",
      canonicalUrl: data.seo?.canonicalUrl || `/blog/${slug}`,
      ogImage: data.seo?.ogImage || data.image || "/prime-developer-solution-logo.png",
      noIndex: Boolean(data.seo?.noIndex),
    },
  };

  blogs.unshift(newPost);
  await writeBlogsRaw(blogs);

  return newPost;
}

/**
 * Update an existing post by ID.
 */
export async function updatePost(id, data) {
  const blogs = await readBlogsRaw();
  const index = blogs.findIndex((p) => p.id === id);

  if (index === -1) {
    throw new Error(`Post with ID ${id} not found.`);
  }

  const existing = blogs[index];
  const now = new Date().toISOString();

  // If slug is changing, verify uniqueness
  let slug = existing.slug;
  if (data.slug && data.slug !== existing.slug) {
    slug = await getUniqueSlug(data.slug, id);
  }

  const status = ["published", "scheduled", "draft"].includes(data.status)
    ? data.status
    : existing.status;

  let scheduledAt = existing.scheduledAt;
  let publishedAt = existing.publishedAt;
  let date = data.date || existing.date;

  if (status === "scheduled") {
    scheduledAt = data.scheduledAt ? new Date(data.scheduledAt).toISOString() : existing.scheduledAt || now;
    publishedAt = scheduledAt;
    date = scheduledAt.split("T")[0];
  } else if (status === "published") {
    if (!existing.publishedAt || existing.status !== "published") {
      publishedAt = data.publishedAt ? new Date(data.publishedAt).toISOString() : now;
      date = publishedAt.split("T")[0];
    }
    scheduledAt = null;
  } else if (status === "draft") {
    scheduledAt = null;
  }

  const content = data.content !== undefined ? data.content : existing.content;
  const readTime = data.readTime || calculateReadTime(content);

  const updatedPost = {
    ...existing,
    ...data,
    id: existing.id, // preserve ID
    slug,
    status,
    content,
    readTime,
    date,
    publishedAt,
    scheduledAt,
    createdAt: existing.createdAt || now,
    updatedAt: now,
    tags: Array.isArray(data.tags)
      ? data.tags
      : typeof data.tags === "string"
      ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : existing.tags || [],
    seo: {
      ...existing.seo,
      ...(data.seo || {}),
      metaTitle: data.seo?.metaTitle || data.title || existing.seo?.metaTitle,
      metaDescription: data.seo?.metaDescription || data.summary || existing.seo?.metaDescription,
      canonicalUrl: data.seo?.canonicalUrl || `/blog/${slug}`,
      ogImage: data.seo?.ogImage || data.image || existing.seo?.ogImage,
    },
  };

  blogs[index] = updatedPost;
  await writeBlogsRaw(blogs);

  return updatedPost;
}

/**
 * Delete a post by ID.
 */
export async function deletePost(id) {
  const blogs = await readBlogsRaw();
  const index = blogs.findIndex((p) => p.id === id);

  if (index === -1) {
    return false;
  }

  const removed = blogs.splice(index, 1);
  await writeBlogsRaw(blogs);
  return true;
}

/**
 * Get aggregated statistics for the admin dashboard.
 */
export async function getBlogStats() {
  const blogs = await resolveScheduledPosts();
  const now = new Date();

  let published = 0;
  let scheduled = 0;
  let drafts = 0;
  const categories = {};

  blogs.forEach((post) => {
    if (post.status === "published") {
      published++;
    } else if (post.status === "scheduled") {
      if (post.scheduledAt && new Date(post.scheduledAt) <= now) {
        published++;
      } else {
        scheduled++;
      }
    } else if (post.status === "draft") {
      drafts++;
    }

    const cat = post.category || "Uncategorized";
    categories[cat] = (categories[cat] || 0) + 1;
  });

  return {
    total: blogs.length,
    published,
    scheduled,
    drafts,
    categories,
  };
}
