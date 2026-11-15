import Image from "next/image";
import { shot } from "../../lib/shoot";

/**
 * Two rows of photographs drifting in opposite directions. Each row is rendered twice so the loop has no
 * seam; the second copy is hidden from assistive technology.
 */
export default function Band({ top, bottom }: { top: string[]; bottom: string[] }) {
  return (
    <div className="bnd">
      {[top, bottom].map((row, r) => (
        <div className="bnd-row" key={r}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {row.map((id) => {
                const s = shot(id);
                return (
                  <li key={id} style={{ aspectRatio: s.w + " / " + s.h, backgroundColor: s.c }}>
                    <Image src={s.src} alt={copy ? "" : s.alt} fill sizes="(max-width: 820px) 60vw, 30vw" quality={75} />
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
