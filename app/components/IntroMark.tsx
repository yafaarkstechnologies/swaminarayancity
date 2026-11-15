/* eslint-disable @next/next/no-img-element -- small static brand PNG, animated with CSS. */

/**
 * The intro logo: the gold S draws itself (a stroke traced along its centreline masks the
 * official artwork), the red dot drops into place, then the wordmark unveils.
 */
export default function IntroMark() {
  return (
    <span className="lx-intro-mark" aria-label="Swaminarayan Group" role="img">
      <svg viewBox="0 0 110 240" width="110" height="240" aria-hidden="true">
        <defs>
          <mask id="lx-intro-s" maskUnits="userSpaceOnUse" x="0" y="0" width="110" height="240">
            <path
              className="lx-intro-trace"
              d="M101 62 C101 24 78 8 54 8 C24 8 9 32 12 60 C16 96 58 108 80 130 C100 150 106 178 100 202 C96 220 86 232 72 240"
              pathLength={1}
            />
          </mask>
        </defs>
        <image href="/brand/sg-mark-s.png" width="110" height="240" mask="url(#lx-intro-s)" />
        <image className="lx-intro-dot" href="/brand/sg-mark-dot.png" width="110" height="240" />
      </svg>
      <img className="lx-intro-word" src="/brand/sg-word-dark.png" alt="" width={808} height={160} />
    </span>
  );
}
