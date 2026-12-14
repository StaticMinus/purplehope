import { impact, voices, partnerLogos, partners, programsStrip, donateCta } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { Ledger } from "../../components/Ledger";
import { CtaBand } from "../../components/PageBits";
import { usePageTitle } from "../../usePageTitle";
import { WwdNav, WwdPager, wwdCrumbs } from "./shared";

export default function Impact() {
  usePageTitle("Impact", impact.lede);
  return (
    <>
      <PageHero title={impact.title} lede={impact.lede} crumbs={wwdCrumbs("Impact")} photo="member-smiling" />
      <WwdNav />
      <section className="section on-paper" aria-label="Reach in numbers">
        <div className="wrap split">
          <div className="split__text impact-ledger">
            <Ledger rows={impact.stats} large />
          </div>
          <div className="split__media impact-photos" data-stamp-surface>
            <Photo src="assembly-purple" ratio="4/5" mounted reveal="mount" tilt={-2} sizes="(max-width: 960px) 80vw, 36vw" />
          </div>
        </div>
      </section>
      <section className="strip on-paper-2" aria-label="Programs at a glance">
        <ul className="wrap strip__list" data-reveal="stagger">
          {programsStrip.map((s) => (
            <li key={s.label} className="strip__item">
              <span className="strip__value hand">{s.value}</span>
              <span className="strip__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="section on-cover" aria-labelledby="words-title">
        <div className="wrap">
          <h2 id="words-title" className="h2 block-title" data-reveal="lines">
            {impact.voicesTitle}
          </h2>
          <ul className="quote-grid" data-reveal="stagger">
            {voices.items.map((v) => (
              <li key={v.name}>
                <figure className="quote-card">
                  <blockquote>“{v.quote}”</blockquote>
                  <figcaption>
                    <span className="hand">{v.name}</span>
                    <span>{v.role}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--tight on-paper" aria-labelledby="collab-title">
        <div className="wrap partners-home__grid">
          <div>
            <h2 id="collab-title" className="h3" data-reveal="lines">
              {impact.partnersTitle}
            </h2>
            <p className="body" data-reveal="fade">
              {partners.note}
            </p>
          </div>
          <ul className="partners" data-reveal="stagger">
            {partnerLogos.map((p) => (
              <li key={p.name} className="partners__item">
                {p.src ? <img src={p.src} alt={p.name} width={p.w} height={p.h} loading="lazy" /> : <span className="partners__word">{p.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={donateCta.title} body={donateCta.body} primary={donateCta.cta} />
      <WwdPager href="/what-we-do/impact" />
    </>
  );
}
