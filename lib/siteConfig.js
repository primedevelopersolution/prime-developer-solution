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
      dropdown: [
        { label: "Business Website Development", href: "/services/business-website-development" },
        { label: "Next.js & React Development", href: "/services/nextjs-react-development" },
        { label: "E-Commerce Web Solutions", href: "/services/ecommerce-development" },
        { label: "Technical SEO & Speed Audits", href: "/services/technical-seo" },
        { label: "VPS & Cloud Deployment", href: "/services/vps-server-setup" },
        { label: "Business Email & DNS Setup", href: "/services/business-email-setup" },
        { label: "All 18 Services", href: "/services" },
      ],
    },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
};
