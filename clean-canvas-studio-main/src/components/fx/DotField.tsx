import { pauseOffscreen } from "@/lib/pause-offscreen";

/**
 * Fixed dot background that drifts diagonally on a loop. Pure CSS (see .dot-field). It drifts on a page's first
 * screen and rests below it, where every move would make the glass above it redraw.
 */
const DotField = () => (
  <>
    <span ref={pauseOffscreen} aria-hidden className="pointer-events-none absolute left-0 top-0 h-[100svh] w-px" />
    <div aria-hidden className="dot-field" />
  </>
);

export default DotField;
