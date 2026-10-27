import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Prime Developer Solution | Web Development & Technical SEO",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "web development company",
    "business website development",
    "custom web development",
    "Next.js development services",
    "React.js developers",
    "technical SEO services",
    "website speed optimization",
    "Core Web Vitals audit",
    "headless e-commerce development",
    "Linux VPS setup",
    "business email configuration",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Prime Developer Solution | Web Development & Technical SEO",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/hero-main.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Web Engineering & Technical SEO`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Developer Solution | Web Development & Technical SEO",
    description: siteConfig.description,
    images: ["/images/hero-main.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/prime-developer-solution-logo.jpg",
    apple: "/prime-developer-solution-logo.jpg",
  },
};

export const viewport = {
  themeColor: "#0878F9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  // Global Schema.org Organization & WebSite JSON-LD
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          "@id": `${siteConfig.url}/#logo`,
          url: `${siteConfig.url}/prime-developer-solution-logo.jpg`,
          caption: siteConfig.name,
        },
        image: {
          "@id": `${siteConfig.url}/#logo`,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.phone,
            contactType: "customer service",
            email: siteConfig.email,
            areaServed: ["IN", "US", "AE", "Worldwide"],
            availableLanguage: ["English", "Hindi"],
          },
        ],
        sameAs: [
          siteConfig.socials.instagram,
          siteConfig.socials.linkedin,
          siteConfig.socials.github,
          siteConfig.socials.x,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <JsonLd data={organizationSchema} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
