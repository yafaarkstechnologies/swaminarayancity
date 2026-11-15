import Link from "next/link";
import type { ReactNode } from "react";

/** The beige welcome panel: an ornament, a centred serif statement, a row of figures and calls to action. */
export default function WelcomePanel({
  id,
  label,
  title,
  sub,
  copy,
  stats,
  actions,
}: {
  id?: string;
  label?: string;
  title: ReactNode;
  sub?: string;
  copy?: ReactNode;
  stats?: { value: ReactNode; label: string }[];
  actions?: { href: string; label: string }[];
}) {
  const headingId = (id ?? "cb-welcome") + "-title";
  return (
    <section className="cb-welcome" id={id} aria-labelledby={headingId}>
      <div className="cb-shell cb-welcome-inner">
        <svg className="cb-ornament" viewBox="0 0 160 64" aria-hidden="true">
          <path d="M8 60h144M14 60V30h132v30M10 30h140M22 30l58-22 58 22M80 8v-4M34 60V36M50 60V36M66 60V36M94 60V36M110 60V36M126 60V36M72 60V44a8 8 0 0 1 16 0v16M68 22h24" />
        </svg>
        {label && <p className="cb-label">{label}</p>}
        <h2 id={headingId} data-reveal>
          {title}
          {sub && <span>{sub}</span>}
        </h2>
        {copy && (
          <p className="cb-welcome-copy" data-reveal>
            {copy}
          </p>
        )}
        {stats && (
          <dl className={"cb-stats is-" + stats.length} data-reveal>
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        )}
        {actions && (
          <div className="cb-actions" data-reveal>
            {actions.map((action) => (
              <Link key={action.href} className="cb-btn" href={action.href}>
                {action.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
