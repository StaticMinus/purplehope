import { Link } from "react-router-dom";
import { Photo } from "./Photo";
import { Stamp } from "./Stamp";

type Crumb = { label: string; href?: string };
type Props = {
  title: string;
  lede?: string;
  crumbs: Crumb[];
  photo?: string;
  photoAlt?: string;
  photoFocus?: string;
  stamp?: string[];
  children?: React.ReactNode;
};

/** The cover page every inner route opens on: purple board, ruled faintly, title set large. */
export function PageHero({ title, lede, crumbs, photo, photoAlt, photoFocus, stamp, children }: Props) {
  return (
    <section className={`page-hero on-cover ${photo ? "page-hero--photo" : ""}`}>
      <div className="page-hero__ruled ruled" aria-hidden="true" />
      <div className="wrap page-hero__grid">
        <div className="page-hero__text">
          <nav aria-label="Breadcrumb" className="crumbs" data-reveal="fade">
            <ol>
              {crumbs.map((c, i) => (
                <li key={c.label}>
                  {c.href && i < crumbs.length - 1 ? <Link to={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="page-hero__title h1" data-reveal="lines">
            {title}
          </h1>
          {lede ? (
            <p className="page-hero__lede lede" data-reveal="fade" data-delay="0.25">
              {lede}
            </p>
          ) : null}
          {children ? (
            <div className="page-hero__extra" data-reveal="fade" data-delay="0.35">
              {children}
            </div>
          ) : null}
        </div>
        {photo ? (
          <div className="page-hero__media">
            <Photo src={photo} alt={photoAlt} focus={photoFocus} ratio="4/5" mounted reveal="mount" tilt={2} eager sizes="(max-width: 960px) 80vw, 34vw" />
            {stamp ? <Stamp lines={stamp} className="page-hero__stamp" tone="gold" rotate={-12} size={132} /> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
