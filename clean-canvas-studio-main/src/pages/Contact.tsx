import { useSearchParams, Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRightIcon, CompassToolIcon, EnvelopeSimpleIcon, HammerIcon, LifebuoyIcon, LinkedinLogoIcon, type Icon } from "@phosphor-icons/react";
import { Img } from "@/components/kit/Img";
import Seo from "@/components/Seo";
import InquiryForm from "@/components/InquiryForm";
import { CountUp } from "@/components/fx/CountUp";
import { Reveal } from "@/components/fx/Reveal";
import Crumbs from "@/components/kit/Crumbs";
import Cta from "@/components/kit/Cta";
import Faqs from "@/components/kit/Faqs";
import ProjectLogo from "@/components/kit/ProjectLogo";
import SectionHead from "@/components/kit/SectionHead";
import { answers } from "@/data/answers";
import { CLIENT_WORK, RESULTS, TEAMS } from "@/data/clients";
import { EMAIL, LINKS } from "@/data/profile";
import { mediaFor, projectBySlug } from "@/data/projects";
import { BOOKING_URL, FAQ_GROUPS, OFFERS, STEPS, type Offer } from "@/data/services";
import { PAGES } from "@/lib/page-meta";

const ICON: Record<Offer["id"], Icon> = { scope: CompassToolIcon, build: HammerIcon, support: LifebuoyIcon };

const H2 = "max-w-[24ch] font-hn text-3xl font-medium leading-tight tracking-[-0.03em] text-ink sm:text-4xl";
const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-2";
const CONTACT_LINK = `no-scale group inline-flex min-h-11 items-center gap-3 rounded-lg font-medium text-ink ${FOCUS}`;

/** How long one routine task takes at Equilife, drawn to scale with the published 88% cut. */
const TIMES = [
  { label: "Before", value: "About 2 hours", width: "100%", bar: "bg-ink/15" },
  { label: "With ATLAS", value: "Under 10 minutes", width: "12%", bar: "bg-ink" },
];

const Atlas = () => {
  const reduced = useReducedMotion();
  return (
    <Link to="/work/atlas" data-sfx="navigate" className={`no-scale group liquid-glass grid overflow-hidden rounded-[1.5rem] lg:grid-cols-[1.25fr_1fr] ${FOCUS}`}>
      <div className="flex flex-col justify-center gap-8 border-b border-ink/10 bg-white/70 p-6 sm:p-10 lg:border-b-0 lg:border-r">
        <p className="text-sm font-medium text-ink/70">One routine task</p>
        {TIMES.map((t, i) => (
          <div key={t.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-sm text-ink/70">{t.label}</span>
              <span className="font-hn text-2xl font-medium tracking-[-0.03em] text-ink sm:text-4xl">{t.value}</span>
            </div>
            <div aria-hidden className="mt-3 h-4 overflow-hidden rounded-full bg-ink/[0.06]">
              <motion.div
                className={`h-full origin-left rounded-full ${t.bar}`}
                style={{ width: t.width }}
                initial={reduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.15, ease: [0.23, 1, 0.32, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <img src="/logos/equilife.webp" alt="" width={44} height={44} className="h-11 w-11 rounded-xl bg-white object-contain ring-1 ring-ink/10" />
          <h3 className="font-hn text-2xl font-medium tracking-[-0.03em] text-ink">Equilife Medical</h3>
        </div>
        <p className="mt-5 leading-relaxed text-ink/70">
          ATLAS, the platform that runs the whole company. I led its design and build: inventory, dispatch, maintenance and billing, working even when the internet drops.
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6 lg:mt-8">
          {[
            ["9,790", "assets tracked"],
            ["17", "departments on one system"],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm leading-snug text-ink/70">{l}</dt>
              <dd className="font-hn text-3xl font-medium tracking-[-0.03em] text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-6 inline-flex items-center gap-2 font-medium text-ink">
          See how ATLAS works
          <ArrowRightIcon size={17} aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
};

const ContactPage = () => {
  const [params] = useSearchParams();
  return (
    <main className="relative z-10 mx-auto max-w-6xl px-6 pb-40 pt-28 sm:px-10 sm:pt-36">
      <Seo {...PAGES.contact} />
      <Crumbs here="Contact" />

      <div id="start" className="mt-8 grid scroll-mt-24 gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHead
            as="h1"
            className="[&_h1]:text-[2.6rem] sm:[&_h1]:text-6xl"
            title="Tell me what slows your team down."
            lede="I’m the Founder and CEO of Wika PH and an AI engineer. I build AI products and custom software for businesses."
          />
          <Reveal delay={0.2} className="mt-8 flex flex-col items-start">
            <a href={`mailto:${EMAIL}`} data-sfx="tap" className={CONTACT_LINK}>
              <EnvelopeSimpleIcon size={20} aria-hidden /> {EMAIL}
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" data-sfx="tap" className={CONTACT_LINK}>
              <LinkedinLogoIcon size={20} aria-hidden /> LinkedIn
            </a>
            {BOOKING_URL && (
              <Cta href={BOOKING_URL} variant="secondary" className="mt-4">
                Book A Call
              </Cta>
            )}
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <InquiryForm subject={params.get("subject")} />
        </Reveal>
      </div>

      <section aria-labelledby="results" className="mt-28">
        <h2 id="results" className={H2}>
          What changed for the teams I’ve helped
        </h2>
        <ul className="mt-10 grid gap-x-8 gap-y-10 border-t border-ink pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {RESULTS.map((r, i) => (
            <Reveal as="li" key={r.label} delay={i * 0.06} className="flex flex-col">
              <div className="font-hn text-5xl font-medium tracking-[-0.04em] text-ink">
                <CountUp value={r.value} suffix={r.suffix ?? ""} ticks={false} />
              </div>
              <p className="mt-3 max-w-[30ch] leading-snug text-ink/70">{r.label}</p>
              <p className="mt-4 flex items-center gap-2.5 text-sm font-medium text-ink lg:mt-auto lg:pt-5">
                <Img src={r.logo} alt="" sizes="28px" width={28} height={28} className="h-7 w-7 rounded-lg bg-white object-contain ring-1 ring-ink/10" />
                {r.company}
              </p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="companies" className="mt-28">
        <h2 id="companies" className={H2}>
          Companies I’ve worked with, and what I built for them
        </h2>
        <Reveal className="mt-10">
          <Atlas />
        </Reveal>
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENT_WORK.map((c, i) => {
            const p = projectBySlug(c.slug)!;
            const cover = mediaFor(c.slug).cover;
            return (
              <Reveal as="li" key={c.slug} delay={(i % 3) * 0.06} y={24}>
                <Link to={`/work/${c.slug}`} data-sfx="navigate" data-sfx-hover="hoverImage" className={`no-scale group block rounded-3xl ${FOCUS}`}>
                  <div className="overflow-hidden rounded-3xl bg-[#f2f2f4] ring-1 ring-ink/5">
                    <Img
                      src={cover}
                      alt=""
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                      className={`aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none ${p.device === "phone" ? "object-top" : "object-left-top"}`}
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-2.5">
                    <ProjectLogo slug={c.slug} name={p.name} className="h-8 w-8" />
                    <h3 className="font-hn text-xl font-medium tracking-[-0.02em] text-ink">{p.name}</h3>
                  </div>
                  <p className="mt-2 max-w-[38ch] leading-relaxed text-ink/70">{c.built}</p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-ink/70">
                    <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${p.status === "Live" ? "bg-ink" : "border border-ink"}`} />
                    {p.status}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </ul>
        <ul className="mt-16 divide-y divide-ink/10 border-y border-ink/10">
          {TEAMS.map((t) => (
            <Reveal as="li" key={t.company} y={20} className="grid gap-3 py-6 md:grid-cols-[1fr_1.6fr] md:items-center md:gap-12">
              <div className="flex items-center gap-3">
                <Img src={t.logo} alt="" width={40} height={40} sizes="40px" className="h-10 w-10 rounded-xl bg-white object-contain ring-1 ring-ink/10" />
                <h3 className="font-hn text-lg font-medium tracking-[-0.02em] text-ink">{t.company}</h3>
              </div>
              <p className="max-w-[60ch] leading-relaxed text-ink/70">{t.built}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-8">
          <Cta to="/work" variant="secondary">
            See All My Work
          </Cta>
        </Reveal>
      </section>

      <section aria-labelledby="offers" className="mt-28">
        <h2 id="offers" className={H2}>
          Three ways to start
        </h2>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {OFFERS.map((o, i) => {
            const OfferIcon = ICON[o.id];
            return (
              <Reveal as="li" key={o.id} delay={i * 0.06} className="flex">
                <div className="liquid-glass flex w-full flex-col rounded-[1.5rem] p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                      <OfferIcon size={24} aria-hidden />
                    </span>
                    <h3 className="font-hn text-2xl font-medium tracking-[-0.03em] text-ink">{o.name}</h3>
                  </div>
                  <p className="mt-5 leading-relaxed text-ink/70">{o.blurb}</p>
                  <ul className="mt-5 flex flex-col gap-2 border-t border-ink/10 pt-5 text-[15px] text-ink">
                    {o.gets.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="steps" className="mt-28">
        <h2 id="steps" className={H2}>
          How it goes
        </h2>
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="border-t border-ink pt-5">
              <h3 className="font-hn text-lg font-medium tracking-[-0.02em] text-ink">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-2 leading-relaxed text-ink/65">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="faqs" aria-labelledby="faqs-title" className="mt-28 scroll-mt-24">
        <h2 id="faqs-title" className={H2}>
          FAQs
        </h2>
        <div className="mt-8">
          <Faqs groups={FAQ_GROUPS} />
        </div>
      </section>

      <section aria-labelledby="guides" className="mt-28">
        <h2 id="guides" className={H2}>
          Longer answers
        </h2>
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {answers.map((a) => (
            <li key={a.path}>
              <Link to={a.path} data-sfx="navigate" className={`no-scale group flex min-h-14 items-center justify-between gap-6 rounded-lg py-4 text-lg text-ink ${FOCUS}`}>
                {a.question}
                <ArrowRightIcon size={18} aria-hidden className="shrink-0 text-ink/50 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default ContactPage;
