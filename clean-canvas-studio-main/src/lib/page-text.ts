/**
 * Build only (vite.config.ts, `route-html`): page text and structured data for crawlers, and the list of every page.
 * Never import this from a component, it would put all of it in the visitor's download.
 */
import { answers } from "@/data/answers";
import { CLIENT_WORK, RESULTS, TEAMS } from "@/data/clients";
import { LINK_CARDS } from "@/data/profile";
import { projectBySlug, projects } from "@/data/projects";
import { ALL_FAQS, OFFERS } from "@/data/services";
import { articles } from "@/data/writing";
import { answerMeta, articleMeta, PAGES, projectMeta, type PageMeta } from "@/lib/page-meta";
import { PERSON_ID, SITE_URL } from "@/lib/site";

const EXTRA: { [K in keyof typeof PAGES]?: Pick<PageMeta, "ld" | "text"> } = {
  links: {
    text: [{ h: "Links", p: LINK_CARDS.map((l) => `${l.site}: ${l.name}, ${l.handle} (${l.href})`) }],
  },
  contact: {
    ld: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        url: `${SITE_URL}/contact`,
        name: "Contact Kien Serapio",
        about: { "@id": PERSON_ID },
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI product and custom software development",
        url: `${SITE_URL}/contact`,
        provider: { "@id": PERSON_ID },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Ways to start",
          itemListElement: OFFERS.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.name, description: o.blurb } })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        url: `${SITE_URL}/contact#faqs`,
        mainEntity: ALL_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
    text: [
      { h: "Results", p: RESULTS.map((r) => `${r.company}: ${r.value.toLocaleString("en-US")}${r.suffix ?? ""} ${r.label}`) },
      {
        h: "Companies I’ve worked with, and what I built for them",
        p: [...CLIENT_WORK.map((c) => `${projectBySlug(c.slug)!.name}: ${c.built}`), ...TEAMS.map((t) => `${t.company}: ${t.built}`)],
      },
      ...OFFERS.map((o) => ({ h: o.name, p: [o.blurb, ...o.gets] })),
      ...ALL_FAQS.map((f) => ({ h: f.q, p: f.help ? [f.a, `How I can help: ${f.help}`] : [f.a] })),
    ],
  },
};

export const allPages = (): PageMeta[] => [
  ...Object.entries(PAGES).map(([k, p]) => ({ ...p, ...EXTRA[k as keyof typeof PAGES] })),
  ...answers.map(answerMeta),
  ...projects.map(projectMeta),
  ...articles.map(articleMeta),
];
