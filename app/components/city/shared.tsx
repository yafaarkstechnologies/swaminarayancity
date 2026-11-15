import type { ReactNode } from "react";

export type Pic = { src: string; alt: string; pos?: string; w?: number; h?: number };

export const SHOT = "Shot at Swaminarayan City";
export const RENDER = "Artist’s impression";

/** A chapter opener: a roman numeral, a small rule and the feeling the chapter is about. */
export function ChapterMark({ no, title, tone = "dark" }: { no: string; title: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={"ct-mark" + (tone === "light" ? " is-light" : "")}>
      <span>{no}</span>
      <i aria-hidden="true" />
      {title}
    </p>
  );
}
