import { whoWeAre, brandMark, donateCta } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { IndexList, CtaBand } from "../../components/PageBits";
import { usePageTitle } from "../../usePageTitle";
import { WhoNav, whoCrumbs } from "./shared";

export default function WhoWeAre() {
  usePageTitle("Who We Are", whoWeAre.lede);
  return (
    <>
      <PageHero title={whoWeAre.title} crumbs={whoCrumbs()} photo="assembly-purple" photoFocus="50% 35%" stamp={["Established 10 October 2018", "Est.", "2018"]} />
      <WhoNav />
      <section className="section on-paper">
        <div className="wrap intro">
          <p className="intro__lede" data-reveal="fade">
            {whoWeAre.lede}
          </p>
          <div className="intro__body">
            {whoWeAre.body.map((b) => (
              <p key={b} className="body" data-reveal="fade">
                {b}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-paper-2 mark-section" aria-labelledby="mark-title">
        <div className="wrap mark-section__grid">
          <div className="mark-section__dove" data-reveal="mount" data-tilt="0">
            <img src="/brand/logo-color.webp" alt="The Dove of Hope, Purple Hope’s emblem: a white dove carrying an olive branch" width={430} height={515} loading="lazy" />
          </div>
          <div className="split__text">
            <h2 id="mark-title" className="h2" data-reveal="lines">
              {brandMark.markName}
            </h2>
            <p className="lede" data-reveal="fade">
              {brandMark.markMeaning}
            </p>
            <p className="mark-section__acronym" data-reveal="fade">
              <span className="hand">{brandMark.acronym}</span>
              <span>{brandMark.acronymFull}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section on-paper" aria-labelledby="who-index">
        <div className="wrap">
          <h2 id="who-index" className="h2 block-title" data-reveal="lines">
            Get to know Purple Hope.
          </h2>
          <IndexList items={whoWeAre.pages} />
        </div>
      </section>
      <CtaBand title={donateCta.title} body={donateCta.body} primary={donateCta.cta} secondary={{ label: "Volunteer", href: "/volunteer" }} />
    </>
  );
}
