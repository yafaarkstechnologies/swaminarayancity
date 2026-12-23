"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, Fragment, useEffect, useRef } from "react";
import { awards, beingBuilt, completed } from "../../lib/site";
import { shot } from "../../lib/shoot";
import { clamp, part, useScrolled } from "../../lib/useScrolled";

/* ——— Content, from the group's company profile and the Swaminarayan City brochure ——— */

/* Words wrapped in *asterisks* are the emphasised phrase. */
const story =
  "Swaminarayan Group started in 2006 with one simple idea: big, comfortable homes with good amenities, *at a price families can afford.* Today, more than 3,600 families in Kalyan–Dombivli live in homes we have built. We build the amenities first, *so you can see them before you buy.*";

/** The story as words, each knowing whether it sits in an emphasised phrase. */
const words = (() => {
  let em = false;
  return story.split(" ").map((raw) => {
    if (raw.startsWith("*")) em = true;
    const word = { text: raw.replace(/\*/g, ""), em };
    if (raw.endsWith("*")) em = false;
    return word;
  });
})();

const frames = [
  { id: "181129", cap: "The clubhouse, built before the towers" },
  { id: "175632", cap: "New towers being built, October 2026" },
];

/**
 * The amenities that gather round the line "in your own backyard". x and y place each photograph's centre
 * in percent of the screen on a desktop; px and py on a phone. w is its width in vw (phones double it).
 */
const yard = [
  { id: "162750", name: "The Mini Theatre", x: 13, y: 24, px: 22, py: 12, w: 15, r: -6 },
  { id: "171046", name: "The gym", x: 33, y: 13, px: 64, py: 10, w: 12, r: 4 },
  { id: "160738", name: "Hidden Oak restaurant", x: 68, y: 14, px: 84, py: 22, w: 14, r: -3 },
  { id: "175605", name: "The river", x: 88, y: 30, px: 56, py: 77, w: 9, r: 6, tall: true },
  { id: "173952", name: "The garden", x: 85, y: 76, px: 80, py: 87, w: 15, r: -4 },
  { id: "164727", name: "Kids’ play room", x: 63, y: 88, px: 36, py: 90, w: 12, r: 5 },
  { id: "163941", name: "The library", x: 34, y: 86, px: 15, py: 78, w: 13, r: -5 },
  { id: "161735", name: "The banquet hall", x: 12, y: 70, px: 40, py: 23, w: 12, r: 3 },
];

const craft = [
  ["Good quality", "Vaastu", "Fresh air", "Natural light"],
  ["No wasted space", "Fair prices", "Great amenities"],
];

const beliefs = [
  {
    title: "Premium homes, fair prices",
    copy: "We never cut corners on quality to save money. Our homes look and feel premium, at a price more families can afford.",
  },
  {
    title: "Houses that feel like homes",
    copy: "Friendly places where neighbours meet, children play and everything you need is close by, not across the city.",
  },
  {
    title: "Built to last",
    copy: "Careful work and good materials, so every home we build stays strong for many years.",
  },
];

/* ——— Motion helpers ——— */

/**
 * How far (0 → 1) an element has travelled across the screen, from its top entering at the bottom to its
 * bottom leaving at the top, on every frame. For sections that scroll by rather than pin.
 */
function useCrossing<T extends HTMLElement>(onFrame: (t: number, el: T) => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onFrame);
  useEffect(() => {
    cb.current = onFrame;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (box.bottom < -vh || box.top > vh * 2) return;
      cb.current(clamp((vh - box.top) / (vh + box.height), 0, 1), el);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

/* ——— Chapters ——— */

/** A framed photograph opens out while the group's story lights up word by word as it is read. */
function Story() {
  const ref = useScrolled<HTMLDivElement>((p, el) => {
    el.style.setProperty("--o", part(p, 0, 0.3).toFixed(4));
    el.style.setProperty("--q", part(p, 0.12, 0.7).toFixed(4));
  });

  return (
    <div className="abu-pin" ref={ref}>
      <div className="abu-stage">
        <div className="abu-frame">
          {frames.map((f, n) => {
            const s = shot(f.id);
            return (
              <figure key={f.id} className={"abu-pic is-" + n} style={{ backgroundColor: s.c }}>
                <Image src={s.src} alt={s.alt} fill sizes="(max-width: 820px) 92vw, 44vw" quality={82} />
                <figcaption>{f.cap}</figcaption>
              </figure>
            );
          })}
        </div>

        <div className="abu-copy">
          <h2 id="abu-title">
            Trusted by families
            <br />
            <em>for 20 years.</em>
          </h2>
          <p className="abu-read">
            {words.map((w, i) => {
              const span = <span style={{ "--i": (i / words.length).toFixed(4) } as CSSProperties}>{w.text}</span>;
              return (
                <Fragment key={i}>
                  {w.em ? <em>{span}</em> : span}{" "}
                </Fragment>
              );
            })}
          </p>
          <p className="abu-sign">
            Started by Mr. Sachin Patel, Chief Managing Director, <span>to give families in Kalyan–Dombivli better homes.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * The finer things in life, in your own backyard: photographs of the clubhouse's rooms fly in from beyond
 * the edges of the screen and settle, slightly askew, in a ring around the line.
 */
function Backyard() {
  const ref = useScrolled<HTMLDivElement>((p, el) => {
    el.style.setProperty("--s", part(p, 0.02, 0.62).toFixed(4));
  });

  return (
    <div className="aby" ref={ref}>
      <div className="aby-stage">
        {yard.map((item) => {
          const s = shot(item.id);
          return (
            <figure
              key={item.id}
              className={"aby-pic" + (item.tall ? " is-tall" : "")}
              style={
                {
                  "--x": item.x - 50,
                  "--y": item.y - 50,
                  "--px": item.px - 50,
                  "--py": item.py - 50,
                  "--w": item.w,
                  "--r": item.r + "deg",
                } as CSSProperties
              }
            >
              <span style={{ backgroundColor: s.c }}>
                <Image src={s.src} alt={s.alt} fill sizes="(max-width: 820px) 30vw, 16vw" quality={75} />
              </span>
              <figcaption>{item.name}</figcaption>
            </figure>
          );
        })}

        <div className="aby-copy">
          <h2>
            Everything you need,
            <br />
            <em>right next to home.</em>
          </h2>
          <p>
            A mini theatre, a gym, a restaurant, a library and the river, all a short walk from your home. Every resident can use them. It is a place
            where neighbours meet and become friends.
          </p>
        </div>
      </div>
    </div>
  );
}

/** What the group gets right, as two lines of large words that slide past each other as the page scrolls. */
function Craft() {
  const ref = useCrossing<HTMLDivElement>((t, el) => el.style.setProperty("--t", t.toFixed(4)));

  return (
    <div className="abc" ref={ref}>
      <div className="abc-lines" aria-hidden="true">
        {craft.map((line, n) => (
          <p key={n} className={"abc-line is-" + n}>
            {[0, 1].map((copy) => (
              <Fragment key={copy}>
                {line.map((word) => (
                  <Fragment key={word}>
                    <span>{word}</span>
                    <i />
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </p>
        ))}
      </div>

      <div className="abc-body">
        <h2>
          Modern homes,
          <br />
          <em>planned with care.</em>
        </h2>
        <p>
          Families trust us because we get the basics right: good quality, vaastu, fresh air, natural light and floor plans with no wasted space,
          at prices real families can afford. On top of that, we give you amenities to enjoy every day.
        </p>
      </div>

      <ul className="abu-why">
        {beliefs.map((b) => (
          <li key={b.title} data-rv>
            <h3>{b.title}</h3>
            <p>{b.copy}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The group's own line, set large, with the recognition behind it; then the clubhouse doors. */
function Close({ href }: { href: string }) {
  return (
    <div className="abz">
      <p className="abz-line" data-rv>
        <span>
          <span>Transform your life</span>
        </span>
        <span>
          <span>with Swaminarayan Group,</span>
        </span>
        <span>
          <em>where dreams come alive.</em>
        </span>
      </p>

      <div className="abz-proof" id="projects">
        <dl>
          <div data-rv>
            <dt>Completed</dt>
            <dd>
              {completed.map((name) => (
                <b key={name}>{name}</b>
              ))}
            </dd>
          </div>
          <div data-rv>
            <dt>Being built</dt>
            <dd>
              {beingBuilt.map((name) => (
                <b key={name}>{name}</b>
              ))}
            </dd>
          </div>
          <div data-rv>
            <dt>Awards</dt>
            <dd>
              {awards.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </dd>
          </div>
        </dl>
        <Link className="pill" href={href}>
          More about us
        </Link>
      </div>
    </div>
  );
}

/**
 * About the group, on the night ground that carries on into the clubhouse doors, in four movements: the
 * story read by scrolling, the amenities gathering round, what the group gets right, and its own line.
 */
export function AboutUs({ href }: { href: string }) {
  return (
    <section className="abu tn" data-tone="night" data-ground="dark" aria-labelledby="abu-title">
      <Story />
      <Backyard />
      <Craft />
      <Close href={href} />
    </section>
  );
}
