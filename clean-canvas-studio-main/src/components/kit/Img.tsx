import type { ImgHTMLAttributes } from "react";
import sizes from "@/data/image-sizes.json";

const WIDTHS = sizes as Record<string, number[]>;

/** Every width a photo exists in, so the browser downloads only the one it needs. Made by `npm run images`. */
export const srcSetFor = (src?: string) => {
  const w = src ? WIDTHS[src] : undefined;
  if (!src || !w) return undefined;
  const full = w[w.length - 1];
  return [...w.slice(0, -1).map((n) => `/r/${n}${src.replace(/\.\w+$/, ".webp")} ${n}w`), `${src} ${full}w`].join(", ");
};

/** An <img> in the right size. `sizes` is the width it's shown at, like in plain HTML. Lazy unless told otherwise. */
export const Img = ({ src, sizes, alt, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { sizes: string; alt: string }) => {
  const srcSet = srcSetFor(src);
  return <img loading="lazy" decoding="async" {...rest} alt={alt} sizes={srcSet ? sizes : undefined} srcSet={srcSet} src={src} />;
};

export default Img;
