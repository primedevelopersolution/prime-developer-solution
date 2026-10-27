# Prime Developer Solution — Production Website

> **High-Performance Web Development & Technical SEO for Modern Businesses**

Official Business Website for **Prime Developer Solution**, engineered with **Next.js (App Router)**, **React**, **Plain CSS Variables Design Tokens**, **Node.js Serverless Route Handlers**, and **Nodemailer**.

Built for zero database maintenance, sub-second load times, flawless Core Web Vitals, and turnkey deployment on **Vercel** and **GitHub**.

---

## 📁 Project Architecture & Directory Layout

The codebase has been organized with clean separation of concerns so you can easily understand, customize, and edit any file manually:

```text
├── app/                                  # Next.js App Router root
│   ├── layout.js                         # Root HTML layout, Header, Footer, font variables, and Global JSON-LD Schema
│   ├── globals.css                       # Design system tokens (colors, typography, spacing, responsive grid, buttons)
│   ├── page.js                           # Homepage (Hero, Capabilities, Problems Solved, 4-Step Process, FAQ, CTA)
│   ├── page.module.css                   # Homepage specific styles
│   ├── about/page.js                     # Corporate About Page (Mission, Principles, Target Industries)
│   ├── services/
│   │   ├── page.js                       # 18-Service Directory categorized into 4 core pillars
│   │   └── [slug]/page.js                # Dedicated, static pre-rendered individual service pages
│   ├── portfolio/page.js                 # Work Capabilities & Architecture Case Studies (B2B, Headless Shopify, AI)
│   ├── contact/page.js                   # Contact page (Click-to-call, click-to-email, business hours, interactive form)
│   ├── faq/page.js                       # Comprehensive categorized FAQ page with accessible accordions
│   ├── blog/
│   │   ├── page.js                       # Knowledge Center index
│   │   └── [slug]/page.js                # Detailed, long-form technical guides & checklists
│   ├── privacy-policy/page.js            # Compliant Privacy Policy covering contact form processing & data rights
│   ├── terms-and-conditions/page.js      # Standard commercial Terms & Conditions
│   ├── disclaimer/page.js                # Search engine ranking and performance disclaimer
│   ├── not-found.js                      # Custom 404 Error Page
│   ├── sitemap.js                        # Dynamic XML Sitemap generator (auto-indexes all 40 routes)
│   └── robots.js                         # Dynamic robots.txt with absolute sitemap reference
│
├── components/                           # Reusable UI Components
│   ├── Header.js                         # Sticky accessible navigation bar with mobile drawer
│   ├── Header.module.css
│   ├── Footer.js                         # Comprehensive footer with links, contact info, legal, and copyright
│   ├── Footer.module.css
│   ├── ContactForm.js                    # Lead form with honeypot spam protection, validation, and status alerts
│   ├── ContactForm.module.css
│   ├── ServiceCard.js                    # Reusable service card with badge, icon, description, and direct link
│   ├── ServiceCard.module.css
│   ├── FaqAccordion.js                   # Interactive, accessible accordion for FAQs
│   ├── FaqAccordion.module.css
│   ├── Breadcrumbs.js                    # Breadcrumbs UI with embedded BreadcrumbList JSON-LD schema
│   └── JsonLd.js                         # Safe serialization script injector for Schema.org JSON-LD
│
├── data/                                 # Easily Editable Content & Datasets
│   ├── servicesData.js                   # Complete specifications for all 18 services (titles, deliverables, FAQs, SEO)
│   ├── portfolioData.js                  # Capability case studies (challenges, solutions, tech stacks, and results)
│   ├── faqData.js                        # Categorized FAQs across 4 business domains
│   └── blogData.js                       # 6 Authoritative technical guides with complete text and headings
│
├── lib/                                  # Backend, Utilities & Global Config
│   ├── siteConfig.js                     # Centralized brand identity (company name, email, phone, social URLs, hours)
│   ├── mailer.js                         # Nodemailer transporter and dual-email workflow (company alert + user receipt)
│   └── rateLimiter.js                    # Sliding-window IP rate limiter to protect serverless functions from abuse
│
├── public/                               # Static Assets
│   ├── prime-developer-solution-logo.jpg # Official Brand Logo
│   └── images/                           # Photorealistic commercial photography images
│
├── .env.example                          # Environment variable template
├── next.config.mjs                       # Stable production Next.js configuration
└── package.json                          # Dependencies & scripts
```

---

## 🎨 Brand Design Tokens

The visual style is built directly from the official **Prime Developer Solution** logo:

- **Primary Blue:** `#0878F9` (Buttons, key links, active badges)
- **Bright Cyan:** `#08B8F5` (Accent highlights, secondary badges, gradients)
- **Dark Navy:** `#172536` (Headings, footer background, primary contrast)
- **Deep Navy:** `#0D1726` (Hero contrast, code blocks)
- **Light Blue Background:** `#F2F8FF` (Hero backdrop, subtle banners)
- **Light Neutral Background:** `#F7F9FC` (Card backgrounds, alternating sections)
- **Body Text:** `#465366` (Readable, accessible body copy)
- **Subtle Borders:** `#E2EAF3` (Refined component separators)

To edit any color across the entire website, simply open [app/globals.css](file:///c:/Users/Admin/Videos/Captures/t/app/globals.css) and update the corresponding CSS variable in `:root`.

---

## 📬 Automated Contact Form & Dual-Email System

When a visitor submits the contact form:
1. **Server-Side Validation:** Validates required fields, email format regex, and sanitizes input to prevent HTML/header injection.
2. **Spam & Abuse Protection:** Uses a hidden honeypot field (`website_hp`) to catch bots, combined with a sliding-window in-memory IP rate limiter (maximum 5 submissions per 10 minutes).
3. **Email 1 (Lead Alert to Company):** Dispatches a structured lead notification email to `primedevelopersolution@gmail.com` with the client's name, email, phone, company, requested service, budget, message, and timestamp. The visitor's email is set as `Reply-To`.
4. **Email 2 (Receipt Confirmation to Visitor):** Dispatches an automated confirmation email to the visitor thanking them for contacting Prime Developer Solution, confirming receipt of their request, and providing company contact details.
5. **Graceful Fallback:** If SMTP credentials have not been configured yet (such as during local development), the system safely logs the simulated email to the console without throwing errors or falsely displaying failure to the user.

---

## 🚀 Step-by-Step Vercel & GitHub Deployment

### Step 1: Push Code to GitHub
1. Open your terminal in this directory:
   ```bash
   git add .
   git commit -m "feat: complete production website for Prime Developer Solution"
   ```
2. Create a new private or public repository on your GitHub account (e.g. `prime-developer-solution`).
3. Link and push to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/prime-developer-solution.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Import into Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **Add New...** → **Project**.
3. Select your GitHub repository (`prime-developer-solution`) and click **Import**.
4. Framework Preset will be automatically detected as **Next.js**.

### Step 3: Configure Environment Variables in Vercel
Before clicking Deploy, expand **Environment Variables** in Vercel Project Settings and add:

| Key | Example Value | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://primedevelopersolution.com` | Your live production domain |
| `CONTACT_EMAIL` | `primedevelopersolution@gmail.com` | Where lead notifications arrive |
| `SMTP_HOST` | `smtp.gmail.com` | SMTP host (e.g. Gmail or custom mail server) |
| `SMTP_PORT` | `587` | 587 (TLS) or 465 (SSL) |
| `SMTP_SECURE` | `false` | `false` for port 587, `true` for port 465 |
| `SMTP_USER` | `primedevelopersolution@gmail.com` | Your SMTP username / email |
| `SMTP_PASS` | `xxxx xxxx xxxx xxxx` | Google App Password (16 characters) |
| `MAIL_FROM` | `"Prime Developer Solution" <primedevelopersolution@gmail.com>` | Sender envelope header |
| `NEXT_PUBLIC_LINKEDIN_URL` | `https://www.linkedin.com/company/...` | Official Company LinkedIn |
| `NEXT_PUBLIC_GITHUB_URL` | `https://github.com/...` | Official Company GitHub |
| `NEXT_PUBLIC_X_URL` | `https://x.com/...` | Official Company X handle |

> **Note on Gmail SMTP Passwords:** If using a Google Workspace or Gmail address, generate an **App Password** at:  
> Google Account → Security → 2-Step Verification → App Passwords → Name it "Website Contact Form".

### Step 4: Deploy & Verify
1. Click **Deploy**. Vercel will build the 40 static pages and deploy the serverless contact endpoint in under 2 minutes.
2. Navigate to your custom domain in Vercel Project Settings → **Domains**, and add `primedevelopersolution.com`.
3. Test submitting the contact form on your live URL to verify both emails arrive.

---

## 🔍 Google Search Console & SEO Verification

1. Once your domain is live, visit [Google Search Console](https://search.google.com/search-console).
2. Add your domain property (`primedevelopersolution.com`).
3. Verify ownership via DNS TXT record or HTML meta tag.
4. Navigate to **Sitemaps** in the left sidebar.
5. Enter `sitemap.xml` and click **Submit**.
6. Google will automatically crawl all 40 indexable URLs listed in your dynamic sitemap.

---

## 🔒 Strict Privacy Guarantee

This website strictly adheres to privacy requirements:
- **Zero personal names, personal photos, or personal biographies** are present anywhere in public-facing markup, source comments, metadata, or JSON-LD schema.
- All services, case studies, and articles are attributed strictly to **Prime Developer Solution** and its technical team.
- No client secrets, private repository URLs, or unauthorized employee credentials are exposed.
