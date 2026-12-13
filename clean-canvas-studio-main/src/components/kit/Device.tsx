import { Safari } from "@/components/ui/safari";
import { Img } from "@/components/kit/Img";
import { LazyVideo } from "@/components/kit/LazyVideo";
import { cn } from "@/lib/utils";

/**
 * The original phone frame: a graphite slab with a thin bezel. The screen
 * area has the exact aspect of an iPhone screenshot (1206×2622), so captures
 * sit edge to edge inside it, nothing cropped or letterboxed.
 */
export const Phone = ({
  src,
  videoSrc,
  alt = "",
  className,
  sizes = "250px",
}: {
  src?: string;
  videoSrc?: string;
  alt?: string;
  className?: string;
  sizes?: string;
}) => (
  <div
    className={cn("w-full rounded-[2.6rem] bg-ink p-[5px] shadow-[0_28px_50px_-22px_rgba(29,29,31,0.55)]", className)}
    data-sfx-hover="hoverImage"
  >
    <div className="relative aspect-[1206/2622] overflow-hidden rounded-[2.3rem] bg-neutral-900 [transform:translateZ(0)]">
      {videoSrc ? (
        <LazyVideo className="absolute inset-0 h-full w-full object-cover" src={videoSrc} poster={src} sizes={sizes} />
      ) : src ? (
        <Img className="absolute inset-0 h-full w-full object-cover object-top" src={src} alt={alt} sizes={sizes} />
      ) : (
        <div className="ph-tile absolute inset-0" />
      )}
    </div>
  </div>
);

/** A product shot in the right frame: the phone for apps, Safari for the web. */
export const Device = ({
  kind,
  src,
  videoSrc,
  url,
  alt,
  className,
  sizes,
}: {
  kind: "phone" | "desktop";
  src?: string;
  videoSrc?: string;
  url?: string;
  alt?: string;
  className?: string;
  /** Width the shot is shown at, for picking the right file size. */
  sizes?: string;
}) =>
  kind === "phone" ? (
    <Phone src={src} videoSrc={videoSrc} alt={alt} className={className} sizes={sizes} />
  ) : (
    // box-shadow, not a drop-shadow filter: it doesn't re-rasterize while the frame animates
    <div className={cn("rounded-xl shadow-[0_30px_60px_-28px_rgba(29,29,31,0.35)]", className)} data-sfx-hover="hoverImage">
      <Safari imageSrc={src} videoSrc={videoSrc} url={url} mode="simple" sizes={sizes} />
    </div>
  );

export default Device;
