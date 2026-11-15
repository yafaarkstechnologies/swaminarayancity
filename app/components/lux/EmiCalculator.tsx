"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/** Rolls the displayed number smoothly towards its new value. */
function useRolling(value: number) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const origin = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 600, 1);
      const next = origin + (value - origin) * (1 - Math.pow(1 - t, 3));
      from.current = next;
      setShown(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return shown;
}

const inr = (value: number) => "₹" + Math.round(value).toLocaleString("en-IN");

// ₹ in lacs / crores, the way buyers in India read prices.
const lacs = (value: number) =>
  value >= 1e7 ? "₹" + (value / 1e7).toFixed(2).replace(/\.00$/, "") + " Cr" : "₹" + (value / 1e5).toFixed(2).replace(/\.00$/, "") + " Lacs";

type Field = { key: "price" | "down" | "years" | "rate"; label: string; min: number; max: number; step: number; show: (v: number) => string };

const fields: Field[] = [
  { key: "price", label: "Home price", min: 3000000, max: 20000000, step: 100000, show: lacs },
  { key: "down", label: "Down payment", min: 10, max: 50, step: 5, show: (v) => v + "%" },
  { key: "years", label: "Loan tenure", min: 5, max: 30, step: 1, show: (v) => v + " years" },
  { key: "rate", label: "Interest rate", min: 7, max: 11, step: 0.05, show: (v) => v.toFixed(2) + "%" },
];

export default function EmiCalculator() {
  const [values, setValues] = useState({ price: 5000000, down: 20, years: 20, rate: 8.5 });

  const loan = values.price * (1 - values.down / 100);
  const monthlyRate = values.rate / 12 / 100;
  const months = values.years * 12;
  const emi = (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  const interest = emi * months - loan;
  const rolling = useRolling(emi);

  return (
    <section className="lx-section lx-emi" aria-labelledby="lx-emi-title">
      <div className="lx-shell lx-emi-grid">
        <div>
          <p className="lx-label">Plan your home</p>
          <h2 id="lx-emi-title" data-reveal>See what your <em>monthly</em> looks like.</h2>
          <div className="lx-emi-fields">
            {fields.map((field) => {
              const value = values[field.key];
              const fill = ((value - field.min) / (field.max - field.min)) * 100;
              return (
                <label key={field.key} className="lx-range">
                  <span className="lx-range-head">
                    <span>{field.label}</span>
                    <output>{field.show(value)}</output>
                  </span>
                  <input
                    type="range"
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    value={value}
                    style={{ "--fill": fill + "%" } as React.CSSProperties}
                    onChange={(event) => setValues((current) => ({ ...current, [field.key]: Number(event.target.value) }))}
                  />
                </label>
              );
            })}
          </div>
        </div>

        <div className="lx-emi-result" aria-live="polite">
          <span className="lx-label lx-label-light lx-keep">Estimated EMI</span>
          <strong>{inr(rolling)}<small>/month</small></strong>
          <dl>
            <div><dt>Loan amount</dt><dd>{lacs(loan)}</dd></div>
            <div><dt>Total interest</dt><dd>{lacs(interest)}</dd></div>
            <div><dt>Down payment</dt><dd>{lacs(values.price - loan)}</dd></div>
          </dl>
          <Link className="lx-btn lx-btn-light" href="/contact">Talk to a home-loan advisor</Link>
          <p>Indicative only. Actual rates and eligibility depend on your lender.</p>
        </div>
      </div>
    </section>
  );
}
