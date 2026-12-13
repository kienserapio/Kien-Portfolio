/**
 * Head metadata for every public route, in one place. Pages pass it to <Seo>, and the build
 * (vite.config.ts, `route-html`) writes it into each route's own HTML file, so crawlers get the right
 * title and canonical before any JavaScript runs. A route missing here has no file and returns 404.
 * Long text and structured data that only the build needs live in page-text.ts, so visitors never download them.
 */
import type { Answer } from "@/data/answers";
import { mediaFor, type Project } from "@/data/projects";
import type { ArticleMeta } from "@/data/writing";
import { SITE_URL } from "@/lib/site";

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  image?: string;
  imageAlt?: string;
  /** Structured data written into this page's HTML at build time. */
  ld?: Record<string, unknown>[];
  /** Page text for readers without JavaScript, which includes most AI crawlers. */
  text?: { h: string; p: string[] }[];
};

const clip = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).replace(/[\s,.;:]+\S*$/, "")}…`);

export const PAGES = {
  home: {
    title: "Kien Serapio | Wika PH Founder & AI Engineer in the Philippines",
    description:
      "Kien Serapio is the Founder & CEO of Wika PH, a PH100 Brightest Minds Under 30 honoree, and an AI engineer and software developer in the Philippines who builds AI products and custom software.",
    path: "/",
    type: "profile",
  },
  about: {
    title: "About — Kien Serapio",
    description:
      "Kien Leriss R. Serapio is the Founder & CEO of Wika PH, a PH100 Brightest Minds Under 30 honoree, and an AI Engineer & Software Developer from Quezon City, Philippines.",
    path: "/about",
    type: "profile",
  },
  work: {
    title: "Work — Kien Serapio",
    description:
      "Products by Kien Serapio: Wika PH, Dialecto, ATLAS, EverythingOS, OneTUP and more. AI systems, client work and community platforms, with the impact behind each.",
    path: "/work",
  },
  events: {
    title: "Speaking & Events — Kien Serapio",
    description:
      "Talks, hackathon judging and events by Kien Serapio, Founder & CEO of Wika PH: AI, Philippine languages, and building products as a young founder. Invite him to speak.",
    path: "/events",
  },
  awards: {
    title: "Awards — Kien Serapio",
    description:
      "Awards and recognition of Kien Serapio: StellarPH PH100 Brightest Minds Under 30, 1st Runner-Up at Developer Camp Manila 2026, 1st Place at Founders Live Manila and Silver at StartUp QC 2026.",
    path: "/awards",
  },
  writing: {
    title: "Writing — Kien Serapio",
    description: "Essays by Kien Serapio on AI, software craft, startups and building products for the Philippines.",
    path: "/writing",
  },
  links: {
    title: "Links | Kien Serapio",
    description: "Every place to find Kien Serapio, Founder & CEO of Wika PH: LinkedIn, GitHub, X, Instagram, TikTok, YouTube, Facebook, Medium and wikaph.com. Tap a card or scan its QR code.",
    path: "/links",
  },
  contact: {
    title: "Contact Kien Serapio | AI engineer in the Philippines",
    description: "Tell Kien Serapio, Founder & CEO of Wika PH, what slows your team down. See the companies he has built for, how projects work, and answers to common questions.",
    path: "/contact",
  },
} satisfies Record<string, PageMeta>;

export const answerMeta = (a: Answer): PageMeta => ({
  title: a.title,
  description: a.description,
  path: a.path,
  type: "article",
  text: [{ h: a.question, p: [a.short] }, ...a.sections.map((s) => ({ h: s.h, p: [...(s.p ? [s.p] : []), ...(s.list ?? [])] }))],
});

export const projectMeta = (p: Project): PageMeta => {
  const m = mediaFor(p.slug);
  const cover = m.cover ?? m.images[0]?.src;
  return {
    title: clip(`${p.name} — Kien Serapio`, 60),
    description: clip(`${p.tagline} ${p.problem}`, 155),
    path: `/work/${p.slug}`,
    type: "article",
    image: cover ? `${SITE_URL}${cover}` : undefined,
    imageAlt: `${p.name}: ${p.tagline}`,
  };
};

export const articleMeta = (a: ArticleMeta): PageMeta => ({
  title: `${a.title} — Kien Serapio`,
  description: a.description,
  path: `/writing/${a.slug}`,
  type: "article",
  image: a.cover ? `${SITE_URL}${a.cover}` : undefined,
  imageAlt: a.coverAlt,
});
