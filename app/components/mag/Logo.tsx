/* eslint-disable @next/next/no-img-element -- small brand PNGs; plain <img> lets CSS swap the light and dark wordmarks. */

/**
 * The Swaminarayan Group logo: the gold S with its red sun, beside the spaced wordmark. Both wordmark
 * tones are drawn and the stylesheet shows the one that suits the ground (see `.logo` in tone.css).
 */
export default function Logo({ className = "", large = false }: { className?: string; large?: boolean }) {
  return (
    <span className={"logo " + className} role="img" aria-label="Swaminarayan Group">
      <img className="logo-mark" src={large ? "/brand/sg-mark-large.png" : "/brand/sg-mark.png"} alt="" width={110} height={240} />
      <img className="logo-word is-light" src="/brand/sg-word-light.png" alt="" width={808} height={160} />
      <img className="logo-word is-dark" src="/brand/sg-word-dark.png" alt="" width={808} height={160} />
    </span>
  );
}
