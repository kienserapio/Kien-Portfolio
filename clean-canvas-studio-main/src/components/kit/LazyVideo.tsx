import { useEffect, useRef, useState } from "react";
import { Img } from "@/components/kit/Img";

/** A silent looping demo. Only the poster loads until it's nearly on screen, and a hidden copy never downloads. */
export const LazyVideo = ({ src, poster, className, sizes }: { src: string; poster?: string; className?: string; sizes: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setNear(true);
        const v = el.querySelector("video");
        if (e.isIntersecting) v?.play().catch(() => {});
        else v?.pause();
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {poster && <Img src={poster} alt="" sizes={sizes} className={className} />}
      {near && <video className={className} src={src} autoPlay loop muted playsInline preload="metadata" />}
    </div>
  );
};
