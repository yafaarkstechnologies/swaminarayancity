import type { ClubPhoto } from "../../lib/club-data";

export type Frame = { photo: ClubPhoto; caption?: string };

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const smooth = (x: number) => x * x * (3 - 2 * x);

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The quiet chapter mark laid over a photograph: a number, a name and at most one short line. */
export function WalkTag({ no, title, line, tone = "light" }: { no: string; title: string; line?: string; tone?: "light" | "dark" }) {
  return (
    <div className={"wk-tag" + (tone === "dark" ? " is-dark" : "")}>
      <span>{no}</span>
      <h2>{title}</h2>
      {line && <em>{line}</em>}
    </div>
  );
}
