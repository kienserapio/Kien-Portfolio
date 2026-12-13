import { Reveal } from "@/components/fx/Reveal";
import { PRESS_LOGOS, type PressLogo } from "@/data/press-logos";
import { pauseOffscreen } from "@/lib/pause-offscreen";

/** Every logo covers about the same area, so a long wordmark and a square badge read at one size. */
const size = ({ aspect, weight = 1 }: PressLogo) => {
  const height = Math.min(Math.sqrt(3400 / aspect), 50) * weight;
  return { width: Math.round(height * aspect), height: Math.round(height) };
};

const ROWS = [PRESS_LOGOS.filter((_, i) => i % 2 === 0), PRESS_LOGOS.filter((_, i) => i % 2 === 1)];
/** The loop shifts by half the track, so each half repeats its row until it is wider than any screen. */
const COPIES = 6;

const Row = ({ logos, reverse }: { logos: PressLogo[]; reverse?: boolean }) => (
  <div
    className={`${reverse ? "marquee-reverse" : "marquee-slow"} flex w-max items-center opacity-70 [animation-duration:82s] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6 motion-reduce:![animation:none]`}
  >
    {Array.from({ length: COPIES }, (_, c) =>
      logos.map((l) => (
        <img
          key={`${c}-${l.name}`}
          src={l.src}
          alt=""
          {...size(l)}
          decoding="async"
          className={`mr-12 shrink-0 object-contain sm:mr-20 ${c ? "motion-reduce:hidden" : ""}`}
          style={size(l)}
        />
      )),
    )}
  </div>
);

/** Right below the hero: the outlets that featured Wika PH, in two lines that drift opposite ways on the bare page. */
const FeaturedBy = () => (
  <section aria-labelledby="featured-by" className="relative z-10 pt-16 sm:pb-8 sm:pt-24">
    <Reveal>
      <h2 id="featured-by" className="text-center font-hn text-base font-medium text-ink">
        Featured by
      </h2>
      <p className="sr-only">{PRESS_LOGOS.map((l) => l.name).join(", ")}</p>
      <div
        ref={pauseOffscreen}
        aria-hidden
        className="marquee-pause mt-10 flex flex-col gap-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] sm:mt-12 sm:gap-12"
      >
        <Row logos={ROWS[0]} />
        <Row logos={ROWS[1]} reverse />
      </div>
    </Reveal>
  </section>
);

export default FeaturedBy;
