import {
  FacebookLogoIcon,
  GithubLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MediumLogoIcon,
  TiktokLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
  type Icon,
} from "@phosphor-icons/react";
import { QRCodeSVG } from "qrcode.react";
import { Img } from "@/components/kit/Img";
import Seo from "@/components/Seo";
import { Reveal } from "@/components/fx/Reveal";
import Crumbs from "@/components/kit/Crumbs";
import SectionHead from "@/components/kit/SectionHead";
import { LINK_CARDS, NAME } from "@/data/profile";
import { PAGES } from "@/lib/page-meta";

type LinkCard = (typeof LINK_CARDS)[number];

/** Wika PH uses its own logo file. */
const ICON: Record<Exclude<LinkCard["id"], "wika">, Icon> = {
  linkedin: LinkedinLogoIcon,
  github: GithubLogoIcon,
  x: XLogoIcon,
  instagram: InstagramLogoIcon,
  tiktok: TiktokLogoIcon,
  youtube: YoutubeLogoIcon,
  facebook: FacebookLogoIcon,
  medium: MediumLogoIcon,
};

const Logo = ({ id }: { id: LinkCard["id"] }) => {
  if (id === "wika") return <Img src="/logos/icon.png" alt="" loading="eager" sizes="48px" width={48} height={48} className="h-12 w-12 rounded-xl object-cover" />;
  const Mark = ICON[id];
  return (
    <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-white">
      <Mark size={26} weight="fill" aria-hidden />
    </span>
  );
};

const Card = ({ card }: { card: LinkCard }) => (
  <a
    href={card.href}
    target="_blank"
    rel="noreferrer"
    data-sfx="tap"
    aria-label={`${card.site}: ${card.name}, ${card.handle} (opens in a new tab)`}
    className="link-card no-scale liquid-glass grid h-full grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 rounded-[1.5rem] p-4 outline-none focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-2"
  >
    <Logo id={card.id} />
    <span className="min-w-0">
      <span className="block truncate font-hn text-lg font-medium leading-snug tracking-[-0.02em] text-ink">{card.name}</span>
      <span className="block text-sm leading-snug text-ink/70 [overflow-wrap:anywhere]">{card.handle}</span>
    </span>
    {/* Solid white with a margin, so phone cameras read it on glass. */}
    <QRCodeSVG value={card.href} size={96} level="M" marginSize={2} fgColor="#1d1d1f" aria-hidden className="h-24 w-24 rounded-xl" />
  </a>
);

/** Every profile as a tap target and a QR code. Reached from the footer or the address only. */
const Links = () => (
  <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-10 sm:pt-36">
    <Seo {...PAGES.links} />
    <Crumbs here="Links" />
    <SectionHead
      as="h1"
      className="mt-8 [&_h1]:text-[2.6rem] sm:[&_h1]:text-6xl"
      title={NAME}
      lede={
        <>
          <span className="block">Founder &amp; CEO of Wika PH.</span>
          <span className="block">Tap a card, or scan its code.</span>
        </>
      }
    />
    <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {LINK_CARDS.map((card, i) => (
        // Nine cards: the last one fills its row when there are two columns.
        <Reveal as="li" key={card.id} y={28} delay={Math.min(i, 5) * 0.05} className="last:md:col-span-2 last:lg:col-span-1">
          <Card card={card} />
        </Reveal>
      ))}
    </ul>
  </main>
);

export default Links;
