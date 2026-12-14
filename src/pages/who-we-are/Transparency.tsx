import { transparency, partnerLogos, org } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { ArrowLink } from "../../components/Button";
import { usePageTitle } from "../../usePageTitle";
import { WhoNav, WhoPager, whoCrumbs } from "./shared";

export default function Transparency() {
  usePageTitle("Transparency", transparency.lede);
  return (
    <>
      <PageHero title={transparency.title} lede={transparency.lede} crumbs={whoCrumbs("Transparency")} />
      <WhoNav />
      <section className="section on-paper" aria-labelledby="collab-title">
        <div className="wrap split">
          <div className="split__text">
            <h2 id="collab-title" className="h2" data-reveal="lines">
              {transparency.partnersTitle}
            </h2>
            <p className="lede" data-reveal="fade">
              {transparency.partnersNote}
            </p>
          </div>
          <ul className="partner-cards" data-reveal="stagger">
            {partnerLogos.map((p) => (
              <li key={p.name} className="partner-card">
                {p.src ? <img src={p.src} alt="" width={p.w} height={p.h} loading="lazy" /> : null}
                <span className="partner-card__name">{p.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section on-paper-2" aria-labelledby="docs-title">
        <div className="wrap split split--top">
          <div className="split__text">
            <h2 id="docs-title" className="h2" data-reveal="lines">
              Documents we publish
            </h2>
            <p className="body" data-reveal="fade">
              Each document appears here as soon as it is released.
            </p>
            <ArrowLink to={`mailto:${org.email}?subject=Document%20request`}>Ask the office about a document</ArrowLink>
          </div>
          <ul className="doc-list" data-reveal="stagger">
            {transparency.downloads.map((d) => (
              <li key={d.title} className="doc-row">
                <span className="doc-row__type">{d.format}</span>
                <span className="doc-row__title">{d.title}</span>
                <span className="doc-row__status">{d.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WhoPager href="/who-we-are/transparency" />
    </>
  );
}
