"use client";

import Image from "next/image";
import { type CSSProperties, useState } from "react";
import { shot } from "../../lib/shoot";
import { clamp, part, smooth, useAfterLoad, useScrolled } from "../../lib/useScrolled";
import Photo from "../mag/Photo";

type Frame = { src: string; id?: string; tall?: string; c: string; alt: string; label: string };

const render = (name: string, alt: string, c = "#3a3128"): Frame => ({ src: "/renders/" + name + ".webp", c, alt, label: "Artist’s impression" });
const photo = (id: string, tall?: string): Frame => {
  const s = shot(id);
  return { src: s.src, id, tall, c: s.c, alt: s.alt, label: "Real photo from the towers, 28 October 2026" };
};

/* ——— The rise: from the street to the view ——— */

const rise = [
  render("towers-night", "Artist's impression of the towers at Swaminarayan City lit at dusk", "#2c2a3a"),
  render("balcony-view", "Artist's impression of a balcony with a hanging chair, a timber deck and the river beyond", "#6b5a44"),
  photo("175613", "175605"),
];

/**
 * The homes page opens at the foot of the towers. Scrolling rises through them: each frame is wiped up by
 * the next, from the towers to a balcony to the real view from the floors going up, where the price is.
 */
export function Rise({ price }: { price: string }) {
  const ready = useAfterLoad();
  const [on, setOn] = useState(0);
  const ref = useScrolled<HTMLElement>((p, el) => {
    const n = rise.length - 1;
    const q = clamp((p - 0.08) / 0.7, 0, 1) * n;
    el.querySelectorAll<HTMLElement>(".rs-layer").forEach((layer, i) => {
      const t = i === 0 ? 1 : smooth(clamp(q - (i - 1), 0, 1));
      const z = i === n ? 0 : smooth(clamp(q - i, 0, 1));
      layer.style.setProperty("--t", t.toFixed(4));
      layer.style.setProperty("--z", z.toFixed(4));
    });
    el.style.setProperty("--q", (q / n).toFixed(4));
    const now = Math.round(q);
    if (String(now) !== el.dataset.on) {
      el.dataset.on = String(now);
      setOn(now);
    }
  });

  return (
    <section className="rs" ref={ref} data-ground="dark" data-on="0" aria-labelledby="page-title">
      <div className="rs-stage">
        {rise.map((f, i) => (
          <div key={f.src} className="rs-layer" style={{ backgroundColor: f.c, zIndex: i }}>
            {i > 0 && !ready ? null : f.id ? (
              <Photo id={f.id} tall={f.tall} sizes="100vw" quality={85} decorative={i !== on} />
            ) : (
              <Image src={f.src} alt={i === on ? f.alt : ""} fill sizes="100vw" quality={85} preload={i === 0} />
            )}
          </div>
        ))}
        <div className="rs-shade" aria-hidden="true" />

        <div className="rs-copy" data-on={on === 0 ? "" : undefined}>
          <h1 id="page-title">
            Homes
            <br />
            <em>&amp; prices.</em>
          </h1>
          <p>1, 2 and 3 BHK homes at Tower Calista, Swaminarayan City, Dombivli West. Scroll down to see more.</p>
        </div>
        <div className="rs-copy" data-on={on === 1 ? "" : undefined} aria-hidden={on !== 1}>
          <p className="rs-big">
            Step out
            <br />
            <em>onto the balcony.</em>
          </p>
        </div>
        <div className="rs-copy is-last" data-on={on === 2 ? "" : undefined} aria-hidden={on !== 2}>
          <p className="rs-big">
            With a view
            <br />
            <em>of the river.</em>
          </p>
          <p className="rs-price">
            From <b>{price}</b>
          </p>
          <div className="rs-ctas">
            <a className="pill is-solid" href="#visit" tabIndex={on === 2 ? 0 : -1}>
              Get floor plans and prices
            </a>
            <a className="pill" href="#plans" tabIndex={on === 2 ? 0 : -1}>
              Choose your home
            </a>
          </div>
        </div>

        <p className="rs-label" aria-hidden="true">
          {rise[on].label}
        </p>
        <span className="rs-rail" aria-hidden="true">
          <i />
        </span>
      </div>
    </section>
  );
}

/* ——— Three homes, as panels that open ——— */

type Plan = { bhk: string; name: string; copy: string };

const planLooks = [
  { img: "25", alt: "Artist's impression of a living room with a television wall and a white console", has: ["Living room", "Kitchen", "One bedroom", "Balcony"] },
  { img: "22", alt: "Artist's impression of a living and dining room with timber panelling and a balcony door", has: ["Living and dining", "Kitchen", "Two bedrooms", "Balcony"] },
  { img: "23", alt: "Artist's impression of a living room with a sofa, a dining table and timber panelling", has: ["Living and dining", "Kitchen", "Three bedrooms", "Balcony"] },
];

/**
 * The three homes side by side, each a tall panel with a furnished room in it. Point at one, or tap it, and
 * it opens to say what it is; on a phone they stack and open downwards.
 */
export function Plans({ plans }: { plans: Plan[] }) {
  const [on, setOn] = useState(1);
  return (
    <section className="pl" id="plans" data-ground="light" aria-labelledby="pl-title">
      <div className="pl-head">
        <h2 id="pl-title">
          Three home sizes.
          <br />
          <em>Choose yours.</em>
        </h2>
        <p>Every home at Tower Calista gets good light and fresh air, and has a balcony. Choose the size that suits your family.</p>
      </div>
      <ul className="pl-row">
        {plans.map((plan, n) => {
          const look = planLooks[n];
          const open = n === on;
          return (
            <li key={plan.bhk} data-on={open ? "" : undefined} style={{ "--i": n } as CSSProperties} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(n)}>
              <button type="button" className="pl-hit" aria-expanded={open} aria-controls={"pl-" + n} onClick={() => setOn(n)}>
                <span className="sr">{plan.bhk + ", " + plan.name}</span>
              </button>
              <div className="pl-img">
                <Image src={"/renders/" + look.img + ".webp"} alt={look.alt} fill sizes="(max-width: 820px) 100vw, 60vw" quality={80} />
              </div>
              <b className="pl-n" aria-hidden="true">
                {plan.bhk.split(" ")[0]}
                <small>BHK</small>
              </b>
              <div className="pl-body" id={"pl-" + n}>
                <h3>{plan.name}</h3>
                <p>{plan.copy}</p>
                <ul>
                  {look.has.map((room) => (
                    <li key={room}>{room}</li>
                  ))}
                </ul>
                <a className="pill" href="#visit" tabIndex={open ? 0 : -1}>
                  Ask for the {plan.bhk} plan
                </a>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="pl-fine">Artist’s impressions. Furniture and interiors are only for reference and do not come with the home. Ask us for floor plans and room sizes.</p>
    </section>
  );
}

/* ——— Around the home: the rooms on a turning ring ——— */

const rooms = [
  { room: "The living room", line: "Bright, with daylight from the balcony door.", img: "22", alt: "Artist's impression of a living room with a dining table, a sofa and a balcony door" },
  { room: "The dining area", line: "Space for the whole family to eat together.", img: "24", alt: "Artist's impression of a laid dining table under a wall clock" },
  { room: "The kitchen", line: "A window over the counter for light and fresh air.", img: "26", alt: "Artist's impression of a kitchen with a window above the counter" },
  { room: "The master bedroom", line: "A calm, quiet room for a good night’s sleep.", img: "30", alt: "Artist's impression of a bedroom with a panelled wall and a round mirror" },
  { room: "The second bedroom", line: "A full wardrobe wall, and space to set it up your way.", img: "31", alt: "Artist's impression of a bedroom with a wardrobe wall and curtains" },
  { room: "The balcony", line: "Your own space to sit outside under the open sky.", img: "balcony", alt: "Artist's impression of a balcony with a hanging chair and a timber deck" },
];
const step = 360 / rooms.length;

/**
 * The home's rooms, each shown whole, stood round a ring that turns as you scroll: one room faces you at a
 * time while the next comes round from the side.
 */
export function Round() {
  const ready = useAfterLoad();
  const [on, setOn] = useState(0);
  const ref = useScrolled<HTMLElement>((p, el) => {
    const q = clamp((p - 0.05) / 0.85, 0, 1) * (rooms.length - 1);
    el.style.setProperty("--a", (q * step).toFixed(3));
    el.querySelectorAll<HTMLElement>(".rg-card").forEach((card, k) => {
      card.style.setProperty("--d", Math.min(Math.abs(q - k), 2).toFixed(4));
    });
    const now = Math.round(q);
    if (String(now) !== el.dataset.on) {
      el.dataset.on = String(now);
      setOn(now);
    }
  });

  return (
    <section className="rg" ref={ref} data-ground="dark" aria-labelledby="rg-title">
      <div className="rg-stage">
        <h2 id="rg-title">
          Walk around
          <br />
          <em>the home.</em>
        </h2>

        <div className="rg-ring">
          {rooms.map((item, k) => (
            <figure key={item.img} className="rg-card" style={{ "--k": k * step } as CSSProperties} aria-hidden={k !== on}>
              {(k <= 1 || ready) && <Image src={"/renders/" + item.img + ".webp"} alt={item.alt} fill sizes="(max-width: 820px) 84vw, 52vw" quality={80} />}
            </figure>
          ))}
        </div>

        <div className="rg-name" aria-live="polite">
          <b>
            {String(on + 1).padStart(2, "0")} / {String(rooms.length).padStart(2, "0")}
          </b>
          <p>{rooms[on].room}</p>
          <span>{rooms[on].line}</span>
        </div>
        <p className="rg-fine">Artist’s impressions. Furniture and interiors are only for reference and do not come with the home.</p>
      </div>
    </section>
  );
}

/* ——— What the price buys: a receipt ——— */

const lines: [string, string][] = [
  ["A 1, 2 or 3 BHK home at Tower Calista", "from ₹44.99 L*"],
  ["A big clubhouse", "Ready and open"],
  ["A railway station", "Inside the township"],
  ["Singhania International School", "Inside the township"],
  ["Maharashtra’s biggest Swaminarayan temple", "Inside the township"],
  ["Shops of well-known brands", "Inside the township"],
  ["Gardens and walking paths", "Next to the river"],
  ["The sunset over the river", "Every evening"],
];

/**
 * What comes with the address, printed as a receipt: it feeds out line by line as you scroll, and the total
 * is the call to ask for today's price.
 */
export function Receipt() {
  const ref = useScrolled<HTMLElement>((p, el) => {
    el.style.setProperty("--r", part(p, 0.05, 0.62).toFixed(4));
    const shown = Math.floor(part(p, 0.05, 0.62) * (lines.length + 2));
    el.querySelectorAll<HTMLElement>(".rc-line").forEach((li, i) => li.toggleAttribute("data-on", i < shown));
  });

  return (
    <section className="rc" ref={ref} data-ground="light" aria-labelledby="rc-title">
      <div className="rc-stage">
        <div className="rc-copy">
          <h2 id="rc-title">
            What you get
            <br />
            <em>with your home.</em>
          </h2>
          <p>When you buy a home at Swaminarayan City, you also get a railway station, a school, a temple, shops and a ready clubhouse, all inside the township.</p>
          <a className="pill is-solid" href="#visit">
            Get today’s price
          </a>
        </div>
        <div className="rc-slot">
          <div className="rc-paper">
            <div className="rc-top">
              <Image src="/brand/sc-logo.png" alt="Swaminarayan City" width={1400} height={510} sizes="220px" />
              <p>Tower Calista · Neo Thane, Dombivli West</p>
            </div>
            <ol>
              {lines.map(([what, how]) => (
                <li key={what} className="rc-line">
                  <span>{what}</span>
                  <i aria-hidden="true" />
                  <b>{how}</b>
                </li>
              ))}
              <li className="rc-line is-total">
                <span>Your new home</span>
                <i aria-hidden="true" />
                <b>Ask for today’s price</b>
              </li>
            </ol>
            <p className="rc-fine">*All-inclusive offers are available. Terms and conditions apply.</p>
            <span className="rc-code" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
