/* eslint-disable @next/next/no-img-element -- small static brand PNGs; plain <img> keeps both tones swappable via CSS. */

/**
 * Swaminarayan Group logo, cut from the official artwork into transparent pieces:
 * /brand/sg-mark.png (the S and red dot) and the wordmark in dark and light.
 * `tone="auto"` renders both wordmarks so a parent can switch them with CSS.
 */
export default function GroupLogo({
  layout = "inline",
  tone = "auto",
}: {
  layout?: "inline" | "stacked";
  tone?: "light" | "dark" | "auto";
}) {
  return (
    <span className={"lx-logo lx-logo-" + layout} aria-label="Swaminarayan Group" role="img">
      <img className="lx-logo-mark" src="/brand/sg-mark.png" alt="" width={110} height={240} />
      {tone !== "dark" && <img className="lx-logo-word is-light" src="/brand/sg-word-light.png" alt="" width={808} height={160} />}
      {tone !== "light" && <img className="lx-logo-word is-dark" src="/brand/sg-word-dark.png" alt="" width={808} height={160} />}
    </span>
  );
}
