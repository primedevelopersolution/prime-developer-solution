// Centralized configuration for Prime Developer Solution
// Strictly adheres to privacy guidelines: No personal identities, founder names, or personal emails.

export const siteConfig = {
  name: "Prime Developer Solution",
  legalName: "Prime Developer Solution",
  tagline: "High-Performance Web Development & Technical SEO for Modern Businesses",
  description:
    "Prime Developer Solution is a digital engineering and technical SEO agency specializing in fast Next.js & React web applications, custom e-commerce, cloud deployment, and search visibility optimization.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://primedevelopersolution.com",
  email: "primedevelopersolution@gmail.com",
  phone: "+91 9322577858",
  phoneFormatted: "+91 93225 77858",
  whatsapp: {
    number: "919322577858",
    message: "Hello Prime Developer Solution, I'd like to inquire about your web development and SEO services.",
  },
  businessHours: "Mon - Sat: 9:00 AM - 7:00 PM (IST)",
  location: "Mumbai, Maharashtra, India",
  servingAreas: "Mumbai, Maharashtra, Pan-India & Worldwide (USA, UK, UAE)",
  socials: {
    instagram: "https://www.instagram.com/primedevelopersolution/",
    // Placeholders awaiting verified official company handles:
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/prime-developer-solution",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/prime-developer-solution",
    x: process.env.NEXT_PUBLIC_X_URL || "https://x.com/primedevsol",
  },
  themeColors: {
    primaryBlue: "#0878F9",
    brightCyan: "#08B8F5",
    darkNavy: "#172536",
    surfaceWhite: "#FFFFFF",
    bgLightBlue: "#F2F8FF",
    bgLightNeutral: "#F7F9FC",
    bodyText: "#465366",
    borderSubtle: "#E2EAF3",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Services",
      href: "/services",
      isMega: true,
    },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};

export const serviceMegaMenu = [
  {
    category: "Web Development",
    icon: "code",
    services: [
      {
        title: "Business Website Development",
        slug: "business-website-development",
        tagline: "High-converting corporate platforms",
      },
      {
        title: "Custom Website Development",
        slug: "custom-website-development",
        tagline: "Bespoke full-stack web applications",
      },
      {
        title: "Next.js & React.js Development",
        slug: "nextjs-react-development",
        tagline: "Server-rendered sub-second speed",
      },
      {
        title: "E-Commerce Website Development",
        slug: "ecommerce-development",
        tagline: "Headless storefronts & checkouts",
      },
      {
        title: "Landing Page Development",
        slug: "landing-page-development",
        tagline: "High-speed conversion funnels",
      },
      {
        title: "Website Redesign & Modernization",
        slug: "website-redesign",
        tagline: "Upgrade legacy code & layouts",
      },
    ],
  },
  {
    category: "Technical SEO",
    icon: "search",
    services: [
      {
        title: "Technical SEO Services",
        slug: "technical-seo",
        tagline: "Crawl diagnostics & indexation fixes",
      },
      {
        title: "On-Page SEO & Content Optimization",
        slug: "on-page-seo",
        tagline: "Semantic hierarchy & ranking signals",
      },
      {
        title: "Keyword Research & SEO Strategy",
        slug: "keyword-research-strategy",
        tagline: "High-intent organic market capture",
      },
      {
        title: "Schema Markup & Structured Data",
        slug: "schema-markup",
        tagline: "JSON-LD rich snippets & AI citations",
      },
      {
        title: "Website Speed & Core Web Vitals",
        slug: "speed-core-web-vitals",
        tagline: "Sub-1.2s mobile Lighthouse tuning",
      },
    ],
  },
  {
    category: "Cloud & Support",
    icon: "cloud",
    services: [
      {
        title: "VPS Server Setup & Hardening",
        slug: "vps-server-setup",
        tagline: "Ubuntu LTS & Nginx reverse proxy",
      },
      {
        title: "Website Deployment & Hosting Setup",
        slug: "deployment-hosting",
        tagline: "Vercel edge & CI/CD pipelines",
      },
      {
        title: "Website Maintenance & Support",
        slug: "website-maintenance",
        tagline: "24/7 security & SLA uptime care",
      },
      {
        title: "Domain, DNS, SSL & Migration",
        slug: "domain-dns-migration",
        tagline: "Zero-downtime cutover management",
      },
      {
        title: "Business Email Administration",
        slug: "business-email-setup",
        tagline: "Google Workspace & DNS SPF/DKIM",
      },
    ],
  },
  {
    category: "Backend & AI",
    icon: "server",
    services: [
      {
        title: "API & Backend Development",
        slug: "api-backend-development",
        tagline: "Node.js REST microservices & auth",
      },
      {
        title: "AI API & LLM Integration",
        slug: "ai-llm-integration",
        tagline: "Groq LLM & intelligent workflows",
      },
    ],
  },
];
