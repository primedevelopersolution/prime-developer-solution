import Link from "next/link";
import PageHero from "@/components/PageHero";
import { IconCheck, IconArrowRight } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import packages from "./packages.json";
import s from "./pricing.module.css";


const url = new URL("/pricing", siteConfig.url).href;
const title = "Website Development & CRM Pricing";
const [basic, medium, advanced] = packages.plans;
const description = `Compare static websites at ${basic.price}, dynamic or starter e-commerce sites at ${medium.price}, and full-stack websites with custom CRM from ${advanced.price.slice(0,-1)}. See maintenance terms.`;
const images = ["/prime-developer-solution-logo.png"];

export const metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: siteConfig.name, type: "website", images },
  twitter: { card: "summary", title, description, images },
};

const provider = { "@id": siteConfig.url + "/#organization" };
const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": url + "#page",
  url, name: title, description,
  isPartOf: { "@id": siteConfig.url + "/#website" },
  publisher: provider,
  mainEntity: {
    "@type": "OfferCatalog",
    name: title,
    itemListElement: packages.plans.map(plan => {
      const amount = Number(plan.price.replace(/[^0-9]/g, ""));
      const link = url + "#" + plan.name.toLowerCase();
      return {
        "@type": "Offer",
        name: plan.name,
        url: link,
        seller: provider,
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          ...(plan.price.endsWith("+") ? { minPrice: amount } : { price: amount }),
        },
        itemOffered: {
          "@type": "Service",
          name: plan.title,
          provider,
          description: plan.details.join(" "),
        },
      };
    }),
  },
};

function Feature({ text }) {
  const [label, body] = text.split(": ");
  return <li><strong><IconCheck size={17} />{label}</strong>{body}</li>;
}

export default function PricingPage() {
  return (
    <div className={s.pricing}>
      <JsonLd data={schema} />
      <PageHero
        breadcrumbItems={[{ name: "Home", href: "/" }, { name: "Pricing", href: "/pricing" }]}
        badge="Service Packages & Proposal Terms"
        title={title}
        subtitle={packages.subtitle}
      />
      <div className={`container ${s.page}`}>
        <section aria-label="Package overview" className={s.grid}>
          {packages.plans.map((plan, index) => {
            const [solution, stack] = plan.title.split(" • ");
            return (
              <article id={plan.name.toLowerCase()} key={plan.name} className={s.plan}>
                <header>
                  <h2>{plan.name}<span className={s.level} aria-hidden="true">
                    {[0, 1, 2].map(i => <i key={i} className={i <= index ? s.filled : undefined} />)}
                  </span></h2>
                  <div className={s.price}><sup>{plan.price[0]}</sup>{plan.price.slice(1)}</div>
                  <p>{plan.fee}</p>
                </header>
                <div className={s.body}>
                  <div><h3>{solution}</h3><p>{stack}</p></div>
                  <ul>{plan.details.slice(0,-1).map(text => <Feature key={text} text={text} />)}</ul>
                  <p className={s.fit}><strong>Best For</strong> {plan.details.at(-1).slice(10)}</p>
                  <Link className="btn btn-primary" href="/contact">Discuss {plan.name} <IconArrowRight size={18} /></Link>
                </div>
              </article>
            );
          })}
        </section>
        <section className={s.shared}>
          <h2>What Is Included Across All Packages</h2>
          <ul className={s.grid}>{packages.included.map(text => <Feature key={text} text={text} />)}</ul>
        </section>
        <section className={s.terms}>
          <h2>Annual Maintenance & Third-Party Billing Terms</h2>
          <p>{packages.billing}</p>
          <div className={s.pair}>
            <article>
              <h3>Annual Maintenance Plan</h3>
              <p><strong>Billing Cycle:</strong> Charged as one set fee per year (annual billing).</p>
              <strong>Covers essential upkeep:</strong>
              <ul>
                <li>Routine software and security updates</li>
                <li>SSL certificate renewal management</li>
                <li>Regular database backups</li>
                <li>Ongoing server monitoring</li>
              </ul>
              <strong>Annual fee agreed separately (optional)</strong>
            </article>
            <article>
              <h3>Domain & Server Renewal Policy</h3>
              <p><strong>Direct Pass-Through:</strong> All third-party renewal costs are passed directly to the client and are not included in package or maintenance fees.</p>
              <ul>
                <li>Domain registration & annual renewals</li>
                <li>Web hosting, VPS, or cloud server bills</li>
                <li>Paid third-party APIs, SMS/email, or plugins</li>
              </ul>
              <strong>Accounts and billing stay with the client.</strong>
            </article>
          </div>
          <h3>Scope of Work & Additional Changes Disclaimer</h3>
          <p>{packages.scope}</p>
          <h3>SEO Scope Note</h3>
          <p>{packages.seo}</p>
        </section>
      </div>
    </div>
  );
}
