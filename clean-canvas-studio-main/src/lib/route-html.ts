import type { PageMeta } from "./page-meta";
import { DEFAULT_OG_IMAGE, OG_IMAGE_ALT, absoluteUrl } from "./site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Replaces exactly one match; a template that changed shape fails the build instead of shipping wrong tags. */
const swap = (html: string, re: RegExp, to: string) => {
  if ((html.match(new RegExp(re.source, "g")) ?? []).length !== 1) throw new Error(`route-html: expected one ${re}`);
  return html.replace(re, () => to);
};

const meta = (html: string, attr: "name" | "property", key: string, value: string) =>
  swap(html, new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`), `<meta ${attr}="${key}" content="${esc(value)}" />`);

/** Home / section / page, from the address itself. */
const crumbs = (p: PageMeta) => {
  const parts = p.path.split("/").filter(Boolean);
  const name = (i: number) => (i === parts.length - 1 ? p.title.split(/ [|—] /)[0] : parts[i][0].toUpperCase() + parts[i].slice(1));
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      ...parts.map((_, i) => ({ "@type": "ListItem", position: i + 2, name: name(i), item: absoluteUrl(`/${parts.slice(0, i + 1).join("/")}`) })),
    ],
  };
};

/** `<` is escaped so page text can never close the script tag. */
const ldTag = (o: unknown) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

const textHtml = (t: NonNullable<PageMeta["text"]>) =>
  t.map((s) => `\n      <h2>${esc(s.h)}</h2>${s.p.map((x) => `\n      <p>${esc(x)}</p>`).join("")}`).join("");

const body = (html: string, title: string, description: string, text: PageMeta["text"] = []) =>
  swap(html, /<noscript>\s*<h1>[\s\S]*?<\/h1>/, `<noscript>\n      <h1>${esc(title)}</h1>\n      <p>${esc(description)}</p>${textHtml(text)}`);

/** The hero portrait is only on the home page, so no other page should fetch it early. */
const dropHeroPreload = (html: string) => swap(html, /\s*<!-- The hero portrait[^>]*-->\s*<link rel="preload" as="image"[^>]*>/, "");

/** index.html with this route's own head tags. */
export const routeHtml = (template: string, p: PageMeta) => {
  const url = absoluteUrl(p.path);
  const image = p.image ?? DEFAULT_OG_IMAGE;
  const alt = p.imageAlt ?? OG_IMAGE_ALT;
  let h = swap(template, /<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`);
  h = swap(h, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${esc(url)}" />`);
  h = meta(h, "name", "description", p.description);
  h = meta(h, "property", "og:type", p.type ?? "website");
  h = meta(h, "property", "og:url", url);
  h = meta(h, "property", "og:title", p.title);
  h = meta(h, "property", "og:description", p.description);
  h = meta(h, "property", "og:image", image);
  h = meta(h, "property", "og:image:alt", alt);
  h = meta(h, "name", "twitter:title", p.title);
  h = meta(h, "name", "twitter:description", p.description);
  h = meta(h, "name", "twitter:image", image);
  h = meta(h, "name", "twitter:image:alt", alt);
  // The template states the size of the default share image only.
  if (image !== DEFAULT_OG_IMAGE) h = h.replace(/\s*<meta property="og:image:(?:width|height)" content="[^"]*"\s*\/?>/g, "");
  if (p.path !== "/") h = dropHeroPreload(h);
  const ld = [...(p.ld ?? []), ...(p.path === "/" ? [] : [crumbs(p)])];
  if (ld.length) h = swap(h, /<\/head>/, `${ld.map(ldTag).join("\n    ")}\n  </head>`);
  return body(h, p.title, p.description, p.text);
};

/** 404.html: Vercel serves it with status 404 and the app then draws its own not-found page. */
export const notFoundHtml = (template: string) => {
  const title = "Page not found — Kien Serapio";
  const text = "This page got lost in translation.";
  let h = swap(template, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  h = dropHeroPreload(swap(h, /\s*<link rel="canonical" href="[^"]*"\s*\/?>/, ""));
  h = meta(h, "name", "robots", "noindex, nofollow");
  h = meta(h, "name", "description", text);
  h = meta(h, "property", "og:title", title);
  h = meta(h, "property", "og:description", text);
  h = meta(h, "name", "twitter:title", title);
  h = meta(h, "name", "twitter:description", text);
  h = swap(h, /\s*<meta property="og:url" content="[^"]*"\s*\/?>/, "");
  return body(h, title, text);
};
