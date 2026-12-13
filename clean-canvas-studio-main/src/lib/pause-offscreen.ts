/**
 * Endless CSS animations keep the browser drawing even when nobody can see them. Pass this as a `ref` to the box
 * around one: while the box is off screen it carries `data-offscreen`, and index.css pauses everything inside.
 */
const io =
  typeof IntersectionObserver === "undefined"
    ? null
    : new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            if (!target.isConnected) {
              io?.unobserve(target);
              continue;
            }
            target.toggleAttribute("data-offscreen", !isIntersecting);
            // <animateMotion> ignores CSS, so SVGs are paused by hand
            target.querySelectorAll("svg").forEach((s) => (isIntersecting ? s.unpauseAnimations() : s.pauseAnimations()));
          }
        },
        { rootMargin: "100px" },
      );

export const pauseOffscreen = (el: Element | null) => {
  if (el) io?.observe(el);
};
