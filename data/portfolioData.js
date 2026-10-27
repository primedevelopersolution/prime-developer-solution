// Production Work Capabilities & Architecture Case Studies
// Strictly anonymized: No personal names, zero private credentials, no personal employment history.

export const portfolioData = [
  {
    slug: "enterprise-b2b-industrial-platform",
    title: "Industrial B2B Portal & Ventilation Platform",
    clientType: "Industrial Engineering & Equipment Manufacturer",
    badge: "Enterprise Web App",
    deliverables: ["Next.js App Router", "Express.js REST Services", "Interactive CFM Calculator", "Technical SEO & 301 Redirects"],
    summary:
      "A high-performance B2B web platform engineered for an industrial manufacturer. Features an interactive airflow (CFM) sizing calculator, lead generation funnels, and enterprise-grade technical SEO.",
    challenge:
      "The client possessed an outdated legacy web presence with sluggish loading times, non-responsive pages, and over 50 legacy URLs with fragmented link equity, leading to missed corporate procurement inquiries.",
    solution:
      "Engineered an enterprise Next.js platform with modular product catalogs, dynamic metadata, canonical URL tagging, and an interactive CFM calculation tool for facility engineers. Mapped and implemented over 50 server-side 301 redirects to consolidate historical domain authority.",
    results: [
      "Sub-second page load times across mobile and desktop devices",
      "Consolidated organic ranking equity across regional commercial searches",
      "Streamlined engineering lead acquisition via automated lead forms"
    ],
    techStack: ["Next.js", "React.js", "Express.js", "Node.js", "Nodemailer", "Technical SEO", "JSON-LD Schema"],
    metrics: {
      loadTime: "< 0.9s",
      redirectsManaged: "50+ Legacy 301s",
      architecture: "SSR & Static Hybrid"
    }
  },
  {
    slug: "headless-shopify-ecommerce",
    title: "Headless E-Commerce & Fitness Lifestyle Store",
    clientType: "Consumer Retail & Lifestyle Brand",
    badge: "Headless Commerce",
    deliverables: ["Next.js Frontend", "Shopify Storefront API", "OAuth 2.0 / PKCE Customer Portal", "GST-Compliant Checkout"],
    summary:
      "An ultra-fast headless e-commerce store decoupling frontend customer browsing from backend commerce logic using Next.js and Shopify Storefront GraphQL APIs.",
    challenge:
      "Standard Shopify themes were bogged down with multi-second load times, rigid layout limitations, and slow checkout transitions that harmed conversion rates on mobile devices.",
    solution:
      "Architected a custom headless Next.js frontend consuming Shopify's Storefront GraphQL API. Implemented client-side cart synchronization, secure OAuth 2.0 / PKCE customer authentication, and localized GST pricing calculation before handing off to secure Shopify checkout.",
    results: [
      "Drastic reduction in Largest Contentful Paint (LCP) from 4.2s to 1.1s",
      "Frictionless mobile navigation and instant product filtering",
      "High security standard preserving PCI compliance via tokenized checkout"
    ],
    techStack: ["Next.js", "React.js", "Shopify Storefront API", "GraphQL", "OAuth 2.0 / PKCE", "Vercel"],
    metrics: {
      loadTime: "< 1.2s",
      checkoutSpeed: "Instant Cart Sync",
      architecture: "Headless GraphQL"
    }
  },
  {
    slug: "digital-art-ecommerce-platform",
    title: "High-Resolution Digital Marketplace Platform",
    clientType: "Digital Media & Interior Aesthetics Store",
    badge: "Full-Stack Commerce",
    deliverables: ["Next.js Catalog", "Stripe API Integration", "Responsive Gallery UI", "Automated Digital Delivery"],
    summary:
      "A full-stack e-commerce marketplace platform for high-resolution digital assets, featuring instantaneous asset previews and secure Stripe payment processing.",
    challenge:
      "Serving high-resolution image assets without slowing down browsing speed or exposing downloadable assets prior to payment verification.",
    solution:
      "Engineered a Next.js web application with next-gen image optimization (WebP/AVIF), serverless Stripe payment webhook processing, and secure automated email asset delivery using Node.js.",
    results: [
      "Smooth browsing of hundreds of media items with zero layout shifts",
      "Automated order fulfillment requiring zero manual merchant intervention",
      "100% secure PCI-compliant checkout"
    ],
    techStack: ["Next.js", "Node.js", "Stripe API", "Responsive CSS", "WebP Optimization", "Nodemailer"],
    metrics: {
      loadTime: "< 1.0s",
      fulfillment: "100% Automated",
      architecture: "Serverless Webhooks"
    }
  },
  {
    slug: "ai-powered-recommendation-portal",
    title: "AI-Powered Product Recommendation Portal",
    clientType: "Niche Fragrance & Luxury Retailer",
    badge: "AI / LLM Integration",
    deliverables: ["Groq Llama 3.1 LLM Integration", "Prompt Engineering", "SEO Optimization", "Automated Inquiries"],
    summary:
      "An interactive web platform featuring an intelligent AI recommendation engine powered by Groq Llama 3.1 that suggests products based on user mood, preferences, and occasions.",
    challenge:
      "Visitors struggled to identify suitable scent profiles online without physical sampling, resulting in hesitation and low online purchase conversion.",
    solution:
      "Integrated an ultra-low latency Groq Llama 3.1 LLM via a secure Node.js proxy endpoint. Engineered domain-specific prompt models to match user lifestyle preferences with fragrance notes in real-time.",
    results: [
      "Sub-second AI inference responses delivering immediate conversational recommendations",
      "Significantly higher visitor engagement time on site",
      "Enhanced organic visibility through structured search content"
    ],
    techStack: ["Groq Llama 3.1", "Prompt Engineering", "Next.js", "Node.js", "Nodemailer", "JSON-LD"],
    metrics: {
      inferenceSpeed: "< 600ms",
      architecture: "Secure Backend Proxy",
      aiModel: "Llama 3.1 Engine"
    }
  }
];
