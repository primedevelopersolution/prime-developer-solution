// Exhaustive catalogue of all 18 supported service offerings
// Backed directly by verified production engineering capabilities

export const servicesData = [
  {
    slug: "business-website-development",
    category: "Web Development",
    title: "Business Website Development",
    shortDescription: "Modern, high-converting corporate and small-business websites built for speed, credibility, and organic search visibility.",
    badge: "Core Service",
    icon: "briefcase",
    businessBenefit: "Establishes institutional trust, delivers sub-second load times, and converts qualified inquiries into customer phone calls and emails.",
    image: "/images/service-business-web.jpg",
    overview:
      "A commercial business website is the central engine of your online credibility and customer acquisition. We develop bespoke, corporate-grade websites engineered for companies that want professional brand presentation, high search visibility, and seamless mobile responsiveness. Every build is customized from scratch—no bloated page builders or fragile plugins.",
    deliverables: [
      "Custom responsive design tailored to your industry and brand identity",
      "Semantic HTML5 and CSS variable design systems for lightweight rendering",
      "Lead generation contact forms with dual email notifications (client confirmation + company lead dispatch)",
      "Technical SEO foundations including XML sitemaps, canonical tags, and Open Graph metadata",
      "Full mobile, tablet, and ultra-wide desktop responsiveness",
      "Click-to-call, click-to-email, and integrated business enquiry funnels"
    ],
    technicalHighlights: ["Next.js App Router", "Server-Side Rendering (SSR)", "Zero Database Overhead", "Modern CSS Architecture", "Accessible WCAG Standards"],
    commonProblemsSolved: [
      "Replacing sluggish WordPress sites suffering from plugin conflicts and security vulnerabilities",
      "Eliminating poor mobile layouts that cause potential clients to bounce immediately",
      "Fixing broken enquiry forms that fail to deliver customer emails to business inboxes",
      "Providing clear navigation structures so commercial buyers find your capabilities quickly"
    ],
    faqs: [
      {
        question: "How long does a typical business website take to build?",
        answer: "Most standard business websites are completed within 2 to 4 weeks depending on the number of pages, custom interactive features, and content readiness."
      },
      {
        question: "Can I host the business website on Vercel or my own VPS?",
        answer: "Yes. Our architecture is 100% portable. We can deploy to Vercel for zero-maintenance global CDN delivery or configure your private Ubuntu VPS with Nginx and SSL."
      },
      {
        question: "Will our website look good on smartphones and tablets?",
        answer: "Every single layout is engineered responsive-first and tested rigorously across standard mobile widths, iPads, laptops, and large desktop screens."
      }
    ],
    metaTitle: "Business Website Development Services | Prime Developer Solution",
    metaDescription: "Professional business website development company. We build fast, responsive, and SEO-optimized corporate websites engineered for conversions."
  },
  {
    slug: "custom-website-development",
    category: "Web Development",
    title: "Custom Website Development",
    shortDescription: "Bespoke web applications built from scratch with Next.js, React, and Node.js for workflows that off-the-shelf templates cannot support.",
    badge: "Tailored Architecture",
    icon: "code",
    businessBenefit: "Gives your business a competitive advantage with proprietary tools, custom calculators, interactive portals, and zero software bloat.",
    image: "/images/service-custom-dev.jpg",
    overview:
      "When standard website templates and generic platforms fail to meet your operational requirements, custom development delivers the exact functionality your company needs. We build scalable web applications with clean JavaScript architecture, bespoke UI components, and tailored backend services designed for your exact operational workflow.",
    deliverables: [
      "Custom component architectures tailored to specialized business workflows",
      "Interactive tools such as cost estimators, product configurators, and CFM calculators",
      "Serverless or RESTful backend endpoints running on Node.js",
      "Modular codebases designed for easy long-term maintenance and expansion",
      "Clean separation of frontend interface and data processing logic"
    ],
    technicalHighlights: ["React.js", "Next.js App Router", "Node.js REST Services", "Clean ES6+ Architecture", "Custom CSS Variables"],
    commonProblemsSolved: [
      "Overcoming rigid template limitations that prevent unique product presentation",
      "Replacing expensive monthly SaaS subscriptions with proprietary internal tools",
      "Removing slow third-party scripts that drag down page load speeds"
    ],
    faqs: [
      {
        question: "Why choose custom development over a CMS like WordPress?",
        answer: "Custom development eliminates security vulnerabilities, plugin incompatibilities, slow database queries, and rigid layout locks, delivering faster, more secure, and fully customized web experiences."
      },
      {
        question: "Is the source code owned entirely by my business?",
        answer: "Yes, 100% of the repository source code and assets are delivered to you upon project signoff."
      }
    ],
    metaTitle: "Custom Web Development Services | Prime Developer Solution",
    metaDescription: "Bespoke custom web development using Next.js, React, and Node.js. Tailored solutions, interactive business tools, and lightning-fast web apps."
  },
  {
    slug: "nextjs-react-development",
    category: "Web Development",
    title: "Next.js & React.js Development",
    shortDescription: "Modern React and Next.js applications featuring hybrid static rendering, server-side data fetching, and exceptional Core Web Vitals.",
    badge: "Modern Stack",
    icon: "react",
    businessBenefit: "Delivers instant page transitions, perfect search crawler readability, and enterprise-grade performance that outpaces legacy frameworks.",
    image: "/images/service-nextjs.jpg",
    overview:
      "Next.js is the premier React framework for production-grade websites. We leverage Server Components, Static Site Generation (SSG), and Server-Side Rendering (SSR) to ensure your web pages load instantly for human visitors while delivering clean, pre-rendered semantic HTML to search engine spiders for maximum organic ranking power.",
    deliverables: [
      "Modern Next.js App Router implementation with modular routing",
      "Hybrid rendering strategy maximizing static caching and dynamic server capabilities",
      "Optimized React client components for interactive elements",
      "Built-in Next.js image optimization, font preloading, and code-splitting",
      "Edge-ready serverless API routes for form submissions and third-party webhooks"
    ],
    technicalHighlights: ["Next.js 14/15/16+", "React Server Components", "Vercel Edge Network", "Native App Router", "Zero Layout Shift (CLS)"],
    commonProblemsSolved: [
      "Single Page Applications (SPAs) failing to index properly on Google",
      "Sluggish client-side hydration causing poor Interaction to Next Paint (INP)",
      "High server memory costs caused by unoptimized monolithic backends"
    ],
    faqs: [
      {
        question: "Why is Next.js superior for SEO compared to vanilla React?",
        answer: "Vanilla React generates blank HTML and relies on client browsers to execute JavaScript, which search engines often delay crawling. Next.js pre-renders fully populated HTML on the server so crawlers read your content immediately."
      },
      {
        question: "Can existing React projects be migrated to Next.js?",
        answer: "Yes, we specialize in refactoring legacy Single Page Applications into modern Next.js App Router codebases with minimal disruption."
      }
    ],
    metaTitle: "Next.js & React.js Development Services | Prime Developer Solution",
    metaDescription: "Expert Next.js and React.js development company. High-performance SSR, static generation, serverless backends, and flawless Core Web Vitals."
  },
  {
    slug: "ecommerce-development",
    category: "Web Development",
    title: "E-Commerce Website Development",
    shortDescription: "Custom online storefronts, headless Shopify architectures, and secure payment integrations engineered to convert shoppers.",
    badge: "Revenue Driving",
    icon: "shopping-bag",
    businessBenefit: "Provides frictionless checkout flows, sub-second product page loads, and flexible catalog management that increases average order value.",
    image: "/images/service-ecommerce.jpg",
    overview:
      "Modern digital shoppers abandon slow or clunky stores. We engineer ultra-fast e-commerce platforms using headless architectures (such as Next.js frontends powered by Shopify Storefront API or custom Node.js backends with Stripe). By separating the storefront interface from backend commerce engines, your store gains unmatched speed and conversion rates.",
    deliverables: [
      "Custom responsive product catalog pages and search filtering",
      "Dynamic shopping cart with real-time state management",
      "Secure payment gateway integrations (Stripe, Razorpay, or Shopify Checkout)",
      "GST, tax calculations, and localized currency formatting",
      "Product schema markup for Google Shopping and organic search rich snippets",
      "Optimized high-resolution product imagery and gallery sliders"
    ],
    technicalHighlights: ["Headless Commerce", "Shopify Storefront API", "Stripe API Integration", "GraphQL / REST", "Secure Customer Auth (OAuth 2.0 / PKCE)"],
    commonProblemsSolved: [
      "High cart abandonment caused by slow loading checkout flows",
      "Template bloat from excessive Shopify apps degrading mobile usability",
      "Lack of custom product configuration or B2B volume pricing models"
    ],
    faqs: [
      {
        question: "What is headless e-commerce and why should I consider it?",
        answer: "Headless e-commerce decouples the frontend customer experience (built with Next.js) from the backend inventory system (like Shopify). This makes your site up to 5x faster, completely customizable, and immune to template limitations."
      },
      {
        question: "Are customer payments secure?",
        answer: "Yes. Payment credentials never touch your application server; all transactions are processed through PCI-compliant tokenized gateways such as Stripe or Shopify Checkout."
      }
    ],
    metaTitle: "E-Commerce Website Development Services | Prime Developer Solution",
    metaDescription: "Custom e-commerce and headless Shopify development services. Fast loading storefronts, Stripe integration, and optimized checkout funnels."
  },
  {
    slug: "landing-page-development",
    category: "Web Development",
    title: "Landing Page Development",
    shortDescription: "High-impact, laser-focused landing pages engineered specifically for advertising campaigns, product launches, and lead capture.",
    badge: "High Conversion",
    icon: "target",
    businessBenefit: "Maximizes the return on your paid advertising budget (Google Ads, Meta Ads) by eliminating distractions and guiding visitors to take action.",
    image: "/images/service-landing-page.jpg",
    overview:
      "Sending paid campaign traffic to a generic homepage wastes advertising capital. Our custom landing pages are engineered with conversion-first visual hierarchy, psychological trust triggers, persuasive copy structure, and frictionless lead forms that turn casual clicks into qualified business enquiries.",
    deliverables: [
      "Distraction-free landing page layouts with zero header menu leakage",
      "Sticky mobile call-to-action buttons for instantaneous contact",
      "Lightweight assets for rapid 0.8s load times that boost Google Ads Quality Scores",
      "A/B testing-ready component architecture",
      "Direct webhook / email dispatch to your sales inbox upon submission"
    ],
    technicalHighlights: ["Single-Screen Impact", "Micro-Interactions", "Sub-Second FCP", "Spam-Resistant Lead Capture", "Conversion Tracking Ready"],
    commonProblemsSolved: [
      "High bounce rates from slow landing pages draining marketing spend",
      "Confusing layouts that distract prospects from the core value proposition",
      "Broken analytics tracking preventing attribution of ad spend"
    ],
    faqs: [
      {
        question: "How does landing page speed affect Google Ads costs?",
        answer: "Google calculates Ad Rank and Cost Per Click (CPC) using landing page experience. Faster, more relevant landing pages achieve higher Quality Scores, directly lowering your advertising costs."
      }
    ],
    metaTitle: "Landing Page Development Services | Prime Developer Solution",
    metaDescription: "High-converting landing page development for PPC campaigns, product launches, and lead generation. Fast, mobile-optimized, and conversion-focused."
  },
  {
    slug: "website-redesign",
    category: "Web Development",
    title: "Website Redesign & Modernization",
    shortDescription: "Transform outdated, sluggish websites into sleek, modern, mobile-first web platforms without losing existing SEO rankings.",
    badge: "Growth Upgrade",
    icon: "refresh",
    businessBenefit: "Restores modern brand perception, elevates trust with prospective enterprise clients, and safeguards your hard-earned organic traffic.",
    image: "/images/service-redesign.jpg",
    overview:
      "If your website looks outdated, fails Google's Core Web Vitals, or is difficult to navigate on mobile devices, you are silently losing deals to competitors. We systematically redesign and modernize legacy websites, overhauling user experience while meticulously mapping 301 redirects to protect and expand your historical SEO equity.",
    deliverables: [
      "Comprehensive audit of existing site performance and content structure",
      "Modern, polished visual design aligned with modern UI/UX expectations",
      "Meticulous 301 redirect map for all legacy URLs to prevent 404 errors",
      "Migration from outdated CMS platforms to lightweight modern frameworks",
      "Full preservation and expansion of high-ranking keyword landing pages"
    ],
    technicalHighlights: ["Legacy 301 Redirection", "Zero SEO Equity Loss", "Modern Responsive Layouts", "Asset Optimization", "Content Restructuring"],
    commonProblemsSolved: [
      "Preventing catastrophic traffic drops during website migrations",
      "Overhauling embarrassing outdated designs that hurt corporate credibility",
      "Eliminating non-responsive pages that fail Google's mobile-first indexing"
    ],
    faqs: [
      {
        question: "Will my current Google rankings drop if I redesign my website?",
        answer: "Not when done properly. We create a complete URL mapping schedule and implement server-side 301 redirects for every indexed page, preserving your historical search authority."
      }
    ],
    metaTitle: "Website Redesign & Modernization Services | Prime Developer Solution",
    metaDescription: "Professional website redesign services. Modernize your outdated site with Next.js, improve Core Web Vitals, and preserve your existing SEO rankings."
  },
  {
    slug: "website-maintenance",
    category: "Cloud & Support",
    title: "Website Maintenance & Technical Support",
    shortDescription: "Proactive server maintenance, security monitoring, SSL renewals, bug fixing, and continuous technical performance tuning.",
    badge: "Continuous Uptime",
    icon: "shield-check",
    businessBenefit: "Ensures continuous 99.9% uptime, guarantees immediate remediation if issues arise, and frees your team to focus on core business operations.",
    image: "/images/service-maintenance.jpg",
    overview:
      "A website is an active digital asset that requires regular technical oversight. From unexpected SSL certificate expirations and DNS propagation errors to broken forms and performance regressions, our ongoing technical support services keep your web properties fast, secure, and operational 24/7.",
    deliverables: [
      "Scheduled SSL certificate checks and automated renewal validation",
      "Form submission monitoring to guarantee leads reach your inbox",
      "Server log analysis, 404 / 500 error diagnosing, and rapid hotfixes",
      "Security hardening against unauthorized access and malicious bot traffic",
      "Regular dependency upgrades and minor feature enhancements"
    ],
    technicalHighlights: ["Uptime Monitoring", "SSL Auto-Renewal (Certbot)", "PM2 Process Logs", "Nginx Diagnostics", "Rapid Bug Fixes"],
    commonProblemsSolved: [
      "Websites showing 'Not Secure' browser warnings due to lapsed SSL certificates",
      "Silent email delivery failures causing lost sales opportunities for weeks",
      "Server memory exhaustion leading to unexpected website downtime"
    ],
    faqs: [
      {
        question: "What happens if our website goes down?",
        answer: "We diagnose the root cause immediately—whether it is a server process crash, DNS issue, or SSL conflict—and restore service swiftly."
      }
    ],
    metaTitle: "Website Maintenance & Support Services | Prime Developer Solution",
    metaDescription: "Reliable website maintenance and technical support. SSL renewal, server monitoring, bug fixes, and continuous performance tuning."
  },
  {
    slug: "technical-seo",
    category: "Technical SEO",
    title: "Technical SEO Services",
    shortDescription: "Deep search engine optimization focused on crawlability, indexation, site architecture, canonicalization, and Core Web Vitals.",
    badge: "High ROI",
    icon: "search",
    businessBenefit: "Removes hidden technical barriers preventing Google from discovering, indexing, and ranking your highest-value commercial pages.",
    image: "/images/service-technical-seo.jpg",
    overview:
      "Content alone is insufficient if search engine crawlers encounter indexation roadblocks, duplicate content loops, or sluggish server responses. Our technical SEO services audit and optimize every architectural layer of your web application—from server response headers and canonical tags to schema graphs and internal link equity.",
    deliverables: [
      "Comprehensive technical crawl analysis identifying 404s, redirect chains, and orphaned URLs",
      "Canonical URL configuration to prevent duplicate content penalties",
      "Dynamic XML sitemaps and robots.txt configuration with proper search engine directives",
      "Open Graph and Twitter Card protocol implementation for rich social sharing",
      "International search targeting and regional visibility optimization"
    ],
    technicalHighlights: ["Schema.org JSON-LD", "Robots.txt & Sitemap Directives", "Canonical Tags", "HTTP Status Optimization (200, 301, 410)", "Log File Analysis"],
    commonProblemsSolved: [
      "Pages stuck in 'Crawled - currently not indexed' status in Google Search Console",
      "Search engines indexing duplicate URL variations with tracking parameters",
      "Broken internal links and 301 redirect chains diluting PageRank equity"
    ],
    faqs: [
      {
        question: "How is Technical SEO different from standard SEO?",
        answer: "Standard SEO focuses on writing keywords and blog articles. Technical SEO ensures search engine bots can efficiently crawl, render, index, and understand your website architecture without errors."
      },
      {
        question: "Can technical SEO fix indexing issues in Google Search Console?",
        answer: "Yes, identifying and rectifying canonical conflicts, robots directives, server response issues, and low-quality rendering is the primary objective of technical SEO."
      }
    ],
    metaTitle: "Technical SEO Services & Audits | Prime Developer Solution",
    metaDescription: "Comprehensive technical SEO services. Solve crawling, indexing, canonical, and speed bottlenecks to unlock organic search visibility."
  },
  {
    slug: "on-page-seo",
    category: "Technical SEO",
    title: "On-Page SEO & Content Optimization",
    shortDescription: "Strategic metadata, heading hierarchies, semantic HTML structures, and search-intent alignment for maximum keyword relevance.",
    badge: "Search Relevance",
    icon: "file-text",
    businessBenefit: "Positions your service and product pages directly in front of buyers actively searching for your exact commercial solutions.",
    image: "/images/service-on-page-seo.jpg",
    overview:
      "On-page SEO aligns your visible content and underlying HTML tags with the exact queries your potential clients type into search engines. We structure your H1-H6 headings, craft compelling title tags and meta descriptions, and embed relevant commercial terminology naturally to maximize both search visibility and click-through rates.",
    deliverables: [
      "Compelling, unique meta titles and descriptions for every indexable page",
      "Semantic H1, H2, and H3 heading hierarchies structured around user intent",
      "Contextual internal linking maps to distribute page authority effectively",
      "Image alt text optimization describing visuals accurately without keyword stuffing",
      "Clear call-to-action integration to convert search visitors into active leads"
    ],
    technicalHighlights: ["Semantic HTML5", "Keyword Intent Mapping", "CTR-Optimized Snippets", "Internal Anchor Text Strategy", "Zero Keyword Stuffing"],
    commonProblemsSolved: [
      "Duplicate title tags and generic meta descriptions causing low search click-through rates",
      "Mismatched search intent where landing pages fail to answer the user's specific query",
      "Missing image alt tags causing missed Google Image search traffic"
    ],
    faqs: [
      {
        question: "Do you write spammy or keyword-stuffed text?",
        answer: "Never. We write clean, professional, human-focused copy that sounds natural to decision-makers while using relevant technical and commercial terms in proper context."
      }
    ],
    metaTitle: "On-Page SEO & Content Optimization Services | Prime Developer Solution",
    metaDescription: "Professional on-page SEO services. Heading hierarchies, metadata optimization, search intent alignment, and high-converting copy structure."
  },
  {
    slug: "keyword-research-strategy",
    category: "Technical SEO",
    title: "Keyword Research & SEO Strategy",
    shortDescription: "Data-driven keyword mapping targeting high-intent commercial searches, long-tail problem solving, and regional market opportunities.",
    badge: "Commercial Intent",
    icon: "compass",
    businessBenefit: "Prevents wasted effort on vanity keywords and focuses your web pages on searches performed by decision-makers with ready budgets.",
    image: "/images/service-keyword-research.jpg",
    overview:
      "High search volume means nothing if the searchers have zero intent to purchase your services. Our strategic keyword research identifies high-intent transactional and commercial search queries, analyzes competitor gaps, and maps specific search queries to dedicated landing pages, preventing keyword cannibalization.",
    deliverables: [
      "Targeted keyword clustering covering primary, secondary, and long-tail terms",
      "Comprehensive keyword map linking queries to specific URLs and H1 targets",
      "Search intent classification (Commercial, Transactional, Informational)",
      "Competitor gap analysis identifying under-served market queries",
      "Regional and international market keyword targeting"
    ],
    technicalHighlights: ["Intent-Based Clustering", "Cannibalization Auditing", "SERP Feature Mapping", "Long-Tail Optimization", "Commercial Query Prioritization"],
    commonProblemsSolved: [
      "Multiple pages competing against each other for the same search phrase (cannibalization)",
      "Targeting excessively broad terms with low commercial conversion rates",
      "Failing to capture high-value niche queries searched by B2B buyers"
    ],
    faqs: [
      {
        question: "How do you select keywords for our business?",
        answer: "We analyze your core services, target customer profile, regional markets, and actual search intent to prioritize keywords that indicate a genuine need to hire a developer or agency."
      }
    ],
    metaTitle: "Keyword Research & SEO Strategy | Prime Developer Solution",
    metaDescription: "Data-driven keyword research and SEO strategy for businesses. Target high-intent commercial queries and eliminate keyword cannibalization."
  },
  {
    slug: "schema-markup",
    category: "Technical SEO",
    title: "Schema Markup & Structured Data",
    shortDescription: "Custom JSON-LD schema implementation helping search engines understand your business entity, services, FAQs, and breadcrumbs.",
    badge: "Semantic Web",
    icon: "layers",
    businessBenefit: "Helps search engines unambiguously understand your business entity and qualifies your listings for enhanced rich results in search pages.",
    image: "/images/service-schema.jpg",
    overview:
      "Structured data provides explicit clues about the meaning of a page to search engine algorithms. We implement clean, error-free Schema.org JSON-LD markup across your website—defining Organization entities, Service offerings, Breadcrumbs, FAQs, and Articles in full compliance with Google's structured data guidelines.",
    deliverables: [
      "Organization and WebSite JSON-LD schemas linking official brand profiles",
      "Granular Service schemas on dedicated service pages detailing capabilities",
      "BreadcrumbList markup for navigational clarity in search snippets",
      "Compliant FAQPage and Article schemas matching visible content exactly",
      "Rigorous syntax validation via Google's Rich Results Testing Tool"
    ],
    technicalHighlights: ["JSON-LD Format", "Schema.org Standards", "Entity Reconciliation", "Safe Escaping", "Google Rich Results Compliant"],
    commonProblemsSolved: [
      "Syntax errors and missing required fields in auto-generated schema plugins",
      "Discrepancies between structured data and visible page content triggering manual actions",
      "Search engines misidentifying company details or confusing corporate entities"
    ],
    faqs: [
      {
        question: "Does adding schema markup guarantee rich snippets in Google?",
        answer: "No agency can guarantee rich results, as Google's algorithm decides when to display them based on search context. However, valid Schema.org JSON-LD is the essential technical prerequisite."
      }
    ],
    metaTitle: "Schema Markup & Structured Data Services | Prime Developer Solution",
    metaDescription: "Expert Schema.org JSON-LD implementation. Organization, Service, Breadcrumb, and FAQ schemas configured cleanly for Google Search."
  },
  {
    slug: "speed-core-web-vitals",
    category: "Technical SEO",
    title: "Website Speed & Core Web Vitals",
    shortDescription: "Comprehensive performance optimization eliminating slow load times, layout shifts, and unresponsive interactions.",
    badge: "Performance First",
    icon: "zap",
    businessBenefit: "Increases conversions, lowers bounce rates, and satisfies Google's Core Web Vitals ranking factor for better mobile visibility.",
    image: "/images/service-speed.jpg",
    overview:
      "Modern visitors expect web pages to load in under two seconds; every additional second costs you potential leads. We diagnose and eliminate performance bottlenecks across the entire rendering pipeline—optimizing Largest Contentful Paint (LCP), eliminating Cumulative Layout Shift (CLS), and improving Interaction to Next Paint (INP).",
    deliverables: [
      "Comprehensive performance audit identifying render-blocking scripts and heavy assets",
      "Image conversion to next-gen formats (WebP/AVIF) with responsive srcset sizing",
      "CSS and JavaScript minification, code-splitting, and critical CSS inlining",
      "Font preloading and layout stabilization to achieve near-zero CLS",
      "Browser caching headers, Gzip/Brotli compression, and CDN edge optimization"
    ],
    technicalHighlights: ["LCP Optimization", "Zero Cumulative Layout Shift (CLS)", "Fast Interaction to Next Paint (INP)", "WebP / AVIF Compression", "Edge Caching"],
    commonProblemsSolved: [
      "Websites failing Google PageSpeed Insights mobile tests",
      "Sudden content shifting that causes visitors to click the wrong buttons",
      "Bloated multi-megabyte images draining mobile visitor data"
    ],
    faqs: [
      {
        question: "What are Core Web Vitals?",
        answer: "Core Web Vitals are three metrics defined by Google that evaluate user experience: LCP (loading speed), INP (interaction responsiveness), and CLS (visual layout stability)."
      }
    ],
    metaTitle: "Website Speed & Core Web Vitals Optimization | Prime Developer Solution",
    metaDescription: "Speed up your website and pass Google Core Web Vitals. Expert LCP, CLS, and INP optimization for Next.js, React, and corporate web platforms."
  },
  {
    slug: "deployment-hosting",
    category: "Cloud & Support",
    title: "Website Deployment & Hosting Setup",
    shortDescription: "Zero-downtime production deployment to modern platforms including Vercel and GitHub CI/CD automation pipelines.",
    badge: "DevOps Ready",
    icon: "upload-cloud",
    businessBenefit: "Ensures continuous global availability, automated rollbacks, and instant deployment previews whenever updates are pushed.",
    image: "/images/service-deployment.jpg",
    overview:
      "Deploying a modern web application requires proper environment variable handling, SSL certificates, build optimization, and automated continuous delivery. We configure bulletproof deployment pipelines on platforms like Vercel and GitHub, ensuring your code builds reliably and deploys globally in seconds without downtime.",
    deliverables: [
      "Automated GitHub to Vercel deployment pipeline configuration",
      "Custom production domain linking with automatic SSL certificate provisioning",
      "Secure environment variable management for production and preview stages",
      "Edge caching and global CDN edge routing configuration",
      "Zero-downtime atomic deployments and instant rollback capabilities"
    ],
    technicalHighlights: ["Vercel Edge Platform", "GitHub Actions / Git Integration", "Automated HTTPS / SSL", "Atomic Deploys", "Environment Encryption"],
    commonProblemsSolved: [
      "Deployment failures caused by misconfigured environment variables or build scripts",
      "Downtime during website updates due to lack of atomic deployment workflows",
      "Complicated hosting setups requiring unnecessary monthly maintenance fees"
    ],
    faqs: [
      {
        question: "Why do you recommend Vercel for Next.js websites?",
        answer: "Vercel was created by the creators of Next.js and provides native edge network distribution, automated SSL, zero-configuration serverless routes, and git-triggered deployments."
      }
    ],
    metaTitle: "Website Deployment & Hosting Setup | Prime Developer Solution",
    metaDescription: "Production website deployment to Vercel and cloud platforms. GitHub integration, custom domain routing, SSL provisioning, and CI/CD pipelines."
  },
  {
    slug: "vps-server-setup",
    category: "Cloud & Support",
    title: "VPS Server Setup & Configuration",
    shortDescription: "Production-ready Linux VPS setup (Ubuntu), Apache/Nginx reverse proxies, PM2 process management, and SSL hardening.",
    badge: "Infrastructure",
    icon: "server",
    businessBenefit: "Provides dedicated server resources, complete system control, and maximum privacy for mission-critical web applications.",
    image: "/images/service-vps.jpg",
    overview:
      "When applications require persistent background processes, custom database services, or private server environments, a Virtual Private Server (VPS) is the ideal solution. We set up, harden, and configure Ubuntu Linux servers (on providers like Contabo, Hetzner, or DigitalOcean) with Nginx/Apache reverse proxies, PM2 process daemons, and automated firewall security.",
    deliverables: [
      "Ubuntu Linux server provisioning and SSH key authentication hardening",
      "Nginx or Apache Virtual Hosts configured with reverse proxy routing to Node.js apps",
      "PM2 process manager configuration for automatic app restarts and cluster scaling",
      "Automated Let's Encrypt SSL/TLS certificates with auto-renewal cron tasks",
      "UFW firewall configuration and port security"
    ],
    technicalHighlights: ["Ubuntu Linux", "Nginx Reverse Proxy", "Apache Virtual Hosts", "PM2 Daemon Management", "Certbot SSL", "UFW Security"],
    commonProblemsSolved: [
      "Node.js apps crashing silently and staying offline when servers reboot",
      "SSL certificate conflicts and mixed content HTTPS warnings",
      "403 Forbidden and 502 Bad Gateway proxy routing errors"
    ],
    faqs: [
      {
        question: "Which VPS hosting providers do you support?",
        answer: "We configure Linux VPS instances across all major cloud providers, including Contabo, DigitalOcean, Linode, AWS EC2, and Hetzner."
      }
    ],
    metaTitle: "Linux VPS Server Setup & Configuration | Prime Developer Solution",
    metaDescription: "Ubuntu Linux VPS setup services. Apache/Nginx reverse proxy, PM2 process management, SSL certificate hardening, and server security."
  },
  {
    slug: "domain-dns-migration",
    category: "Cloud & Support",
    title: "Domain, DNS, SSL & Website Migration",
    shortDescription: "Zero-downtime domain transfers, DNS record management (A, CNAME, MX, TXT), and seamless website data migrations.",
    badge: "Seamless Transfer",
    icon: "globe",
    businessBenefit: "Prevents embarrassing website blackouts, broken email routing, and traffic loss during hosting transfers or rebranding.",
    image: "/images/service-domain-dns.jpg",
    overview:
      "Migrating a website or changing DNS records can disrupt business operations if executed carelessly. We manage end-to-end domain routing, DNS zone file configuration (A, CNAME, MX, SPF, DKIM, TXT), and website migrations—ensuring your email continues flowing and your visitors experience zero downtime.",
    deliverables: [
      "Comprehensive DNS zone audit prior to initiating migration",
      "Seamless migration of web files, static assets, and configurations",
      "Configuration of SPF, DKIM, and DMARC records to guarantee email deliverability",
      "Zero-downtime TTL reduction and coordinated DNS propagation",
      "Post-migration SSL certificate installation and link verification"
    ],
    technicalHighlights: ["DNS Records (A, CNAME, MX, TXT)", "SPF / DKIM / DMARC", "Zero-Downtime Cutover", "SSL Handshake Verification"],
    commonProblemsSolved: [
      "Company emails stopping completely after changing web hosts or name servers",
      "Downtime lasting days due to misconfigured DNS record TTLs",
      "Security warnings caused by mismatched SSL domain certificates"
    ],
    faqs: [
      {
        question: "Will our business emails stop working when we switch website hosting?",
        answer: "No. We audit your existing MX and mail routing records before making any DNS changes, ensuring your email services remain 100% active and uninterrupted."
      }
    ],
    metaTitle: "Domain, DNS, SSL & Website Migration | Prime Developer Solution",
    metaDescription: "Zero-downtime domain, DNS, and website migration services. A, CNAME, MX, SPF/DKIM records, SSL certificates, and seamless server cutover."
  },
  {
    slug: "business-email-setup",
    category: "Cloud & Support",
    title: "Business Email Setup & Administration",
    shortDescription: "Professional domain-based email configuration on Google Workspace and Microsoft 365 with spam authentication (SPF, DKIM, DMARC).",
    badge: "Brand Authority",
    icon: "mail",
    businessBenefit: "Replaces unprofessional @gmail.com addresses with verified @yourcompany.com accounts, preventing customer emails from landing in spam folders.",
    image: "/images/service-business-email.jpg",
    overview:
      "Communicating with corporate clients using free webmail addresses diminishes professional authority. We configure business email environments on Google Workspace and Microsoft 365—provisioning domain accounts, setting up secure desktop/mobile clients, and configuring strict SPF, DKIM, and DMARC DNS authentication to protect your domain reputation.",
    deliverables: [
      "Google Workspace or Microsoft 365 organization provisioning and domain verification",
      "Domain-based user accounts and aliases (e.g., info@, sales@, contact@)",
      "Strict SPF, DKIM, and DMARC DNS record implementation to prevent spoofing",
      "Migration of existing webmail inbox archives to your new cloud workspace",
      "Step-by-step guidance for configuring Gmail, Apple Mail, and Outlook apps"
    ],
    technicalHighlights: ["Google Workspace", "Microsoft 365", "SPF / DKIM / DMARC Authentication", "MX Priority Routing", "Webmail Migration"],
    commonProblemsSolved: [
      "Sent business emails consistently landing in client spam or junk folders",
      "Domain spoofing and unauthorized senders impersonating your company",
      "Loss of historical email archives when switching hosting providers"
    ],
    faqs: [
      {
        question: "What is the difference between SPF, DKIM, and DMARC?",
        answer: "SPF specifies which mail servers can send emails for your domain; DKIM cryptographically signs outgoing emails to prove they were not altered; DMARC tells receiving mail servers what to do if an email fails authentication. Together, they prevent your emails from being flagged as spam."
      }
    ],
    metaTitle: "Business Email Setup & Administration | Prime Developer Solution",
    metaDescription: "Professional business email setup on Google Workspace and Microsoft 365. Domain-based emails, SPF/DKIM/DMARC authentication, and webmail migration."
  },
  {
    slug: "api-backend-development",
    category: "Backend & Integration",
    title: "API Integration & Backend Development",
    shortDescription: "Secure RESTful APIs, third-party webhook integrations, payment gateways, and automated serverless workflows.",
    badge: "Seamless Data",
    icon: "database",
    businessBenefit: "Connects your website directly with payment processors, CRM systems, accounting platforms, and internal tools for automated operations.",
    image: "/images/service-api-backend.jpg",
    overview:
      "A modern web application often needs to exchange information with external services—such as billing gateways, inventory software, or customer management systems. We develop secure, maintainable Node.js / Express backend endpoints and serverless functions that process data reliably, validate inputs, and automate your repetitive business workflows.",
    deliverables: [
      "Custom REST API endpoints with robust JSON payload validation and sanitization",
      "Third-party integrations including Stripe, EmailJS, Nodemailer, and external CRMs",
      "Serverless route handlers optimized for Vercel and Node.js runtimes",
      "Rate limiting and lightweight spam prevention to protect server resources",
      "Secure API key management and environment variable encryption"
    ],
    technicalHighlights: ["Node.js", "Express.js", "REST APIs", "Serverless Handlers", "Payload Sanitization", "Nodemailer Automation"],
    commonProblemsSolved: [
      "Manual data entry between your website contact forms and CRM software",
      "Insecure frontend code exposing sensitive private API keys to the browser",
      "Backend API endpoints failing under unexpected request spikes"
    ],
    faqs: [
      {
        question: "How do you protect API credentials in web applications?",
        answer: "We ensure all private keys, SMTP secrets, and payment tokens are stored exclusively in server-side environment variables, never exposing them in client-side JavaScript bundles."
      }
    ],
    metaTitle: "API Integration & Backend Development | Prime Developer Solution",
    metaDescription: "Custom API integration and Node.js backend development services. Secure REST endpoints, Stripe payments, serverless handlers, and automated workflows."
  },
  {
    slug: "ai-llm-integration",
    category: "Backend & Integration",
    title: "AI API & LLM Integration",
    shortDescription: "Integrate intelligent LLM capabilities, smart recommendation engines, and automated conversational assistants into your web platform.",
    badge: "Next Generation",
    icon: "cpu",
    businessBenefit: "Augments your customer experience with 24/7 intelligent answers, dynamic product recommendations, and automated inquiry triage.",
    image: "/images/service-ai-integration.jpg",
    overview:
      "Artificial Intelligence is transforming how businesses interact with prospective clients online. We integrate leading Large Language Model APIs (such as Groq Llama 3.1, OpenAI, and Anthropic) into your web applications—creating intelligent product recommendation systems, smart lead triage tools, and interactive business assistants that deliver real utility.",
    deliverables: [
      "Integration of ultra-fast inference APIs (Groq Llama 3.1, modern LLMs)",
      "Engineered prompt architectures tailored to your company's domain knowledge",
      "Interactive recommendation engines based on user inputs and preferences",
      "Secure backend token proxying preventing API key leaks to visitors",
      "Graceful fallback handling when external AI providers experience downtime"
    ],
    technicalHighlights: ["Groq Llama 3.1", "LLM Prompt Engineering", "Streaming Responses", "Secure Server Proxying", "Input Sanitization"],
    commonProblemsSolved: [
      "Static product catalogs that fail to help undecided customers choose the right item",
      "Exposing costly AI API keys in client-side browser code",
      "Slow AI response latency frustrating web visitors"
    ],
    faqs: [
      {
        question: "What kind of AI features can be added to our website?",
        answer: "We can add intelligent product recommendation finders, automated inquiry classifiers, interactive technical calculators, and domain-trained FAQ assistants."
      }
    ],
    metaTitle: "AI API & LLM Integration Services | Prime Developer Solution",
    metaDescription: "AI API and Large Language Model (LLM) integration services. Groq Llama, prompt engineering, smart product recommendations, and automated assistants."
  }
];
