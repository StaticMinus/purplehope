import { Link, NavLink } from "react-router-dom";
import { Icon } from "./Icon";
import { Button } from "./Button";

/** Passbook entries: numbered rows of title and body, ruled between. */
export function Entries({
  items,
  numbering = "number",
  className = "",
  tone = "paper",
}: {
  items: readonly { title: string; body: string; index?: string }[];
  numbering?: "number" | "roman" | "none";
  className?: string;
  tone?: "paper" | "cover";
}) {
  const roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];
  return (
    <ol className={`entries entries--${tone} ${className}`}>
      {items.map((it, n) => (
        <li className="entry" key={it.title} data-reveal="fade" data-delay={String(Math.min(n, 4) * 0.06)}>
          {numbering !== "none" ? (
            <span className="entry__num hand" aria-hidden="true">
              {numbering === "roman" ? roman[n] : it.index ?? String(n + 1).padStart(2, "0")}
            </span>
          ) : null}
          <h3 className="entry__title">{it.title}</h3>
          <p className="entry__body">{it.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** A list of pages within a section, set as index rows. */
export function IndexList({ items }: { items: readonly { href: string; title: string; desc: string }[] }) {
  return (
    <ul className="index-list" data-reveal="stagger">
      {items.map((p) => (
        <li key={p.href}>
          <Link to={p.href} className="index-row">
            <span className="index-row__title">{p.title}</span>
            <span className="index-row__desc">{p.desc}</span>
            <span className="index-row__icon" aria-hidden="true">
              <Icon name="arrow" size={22} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Sibling pages of a section, under the page hero. */
export function SectionNav({ label, items }: { label: string; items: readonly { href: string; label?: string; title?: string }[] }) {
  return (
    <nav className="section-nav" aria-label={label}>
      <div className="wrap">
        <ul className="section-nav__list">
          {items.map((i) => (
            <li key={i.href}>
              <NavLink to={i.href} end className="section-nav__link">
                {i.label ?? i.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/** Closing band: one ask, set large, on the cover board. */
export function CtaBand({
  title,
  body,
  primary,
  secondary,
}: {
  title: string;
  body?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="cta-band on-cover" aria-label={title}>
      <div className="cta-band__ruled ruled" aria-hidden="true" />
      <div className="wrap cta-band__inner">
        <h2 className="cta-band__title h1" data-reveal="lines">
          {title}
        </h2>
        <div className="cta-band__side">
          {body ? (
            <p className="lede" data-reveal="fade">
              {body}
            </p>
          ) : null}
          <div className="cta-band__actions" data-reveal="fade" data-delay="0.1">
            <Button to={primary.href} size="lg" magnetic>
              {primary.label}
            </Button>
            {secondary ? (
              <Button to={secondary.href} variant="ghost" size="lg" icon={null}>
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Previous / next page within a section. */
export function PageTurn({ prev, next }: { prev?: { href: string; label: string }; next?: { href: string; label: string } }) {
  return (
    <nav className="page-pager wrap" aria-label="More in this section">
      {prev ? (
        <Link to={prev.href} className="page-pager__link page-pager__link--prev">
          <span className="label">Previous</span>
          <span className="page-pager__title">
            <Icon name="arrowLeft" size={22} /> {prev.label}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.href} className="page-pager__link page-pager__link--next">
          <span className="label">Next</span>
          <span className="page-pager__title">
            {next.label} <Icon name="arrow" size={22} />
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
