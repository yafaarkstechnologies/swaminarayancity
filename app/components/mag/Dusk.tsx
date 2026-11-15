import type { ReactNode } from "react";
import { shot } from "../../lib/shoot";
import Photo from "./Photo";
import Pin from "./Pin";

// On a phone the landscape frame is shown at the stage's height and panned across, so it is drawn about
// two and a half screens wide: ask for an image that size, not a phone-width one that would blur.
const SIZES = "(max-width: 820px) 250vw, 100vw";

/**
 * Two frames of the same view, one by day and one after dark, pinned full screen. Scrolling turns the
 * day into the night: the stylesheet fades the second frame in from the section's progress. On a phone the
 * photograph sits in a frame below the words and pans across the building as the evening falls.
 */
export default function Dusk({ day, night, label, before, after }: { day: string; night: string; label: string; before: ReactNode; after: ReactNode }) {
  return (
    <Pin className="dsk" label={label}>
      <div className="dsk-stage" data-ground="dark" style={{ backgroundColor: shot(day).c }}>
        <div className="dsk-img">
          <Photo id={day} sizes={SIZES} quality={85} />
        </div>
        <div className="dsk-img is-night">
          <Photo id={night} sizes={SIZES} quality={85} decorative />
        </div>
        <div className="dsk-copy is-day">{before}</div>
        <div className="dsk-copy is-night">{after}</div>
        <div className="dsk-dial" aria-hidden="true">
          <span>Day</span>
          <i />
          <span>Night</span>
        </div>
      </div>
    </Pin>
  );
}
