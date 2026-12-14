import { governance } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { usePageTitle } from "../../usePageTitle";
import { WhoNav, WhoPager, whoCrumbs } from "./shared";

export default function Governance() {
  usePageTitle("Governance", governance.lede);
  return (
    <>
      <PageHero title={governance.title} lede={governance.lede} crumbs={whoCrumbs("Governance")} photo="meeting-table" />
      <WhoNav />
      <section className="section on-paper" aria-labelledby="structure-title">
        <div className="wrap split">
          <div className="split__text">
            <h2 id="structure-title" className="h2" data-reveal="lines">
              How the organisation is structured
            </h2>
            <p className="lede" data-reveal="fade">
              {governance.lede}
            </p>
          </div>
          <ol className="tiers">
            {governance.tiers.map((t, n) => (
              <li key={t.title} className={`tier tier--${n + 1}`} data-reveal="fade" data-delay={String(n * 0.12)}>
                <h3 className="tier__title">{t.title}</h3>
                <p className="tier__body">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section on-cover" aria-labelledby="practice-title">
        <div className="wrap">
          <h2 id="practice-title" className="h2 block-title" data-reveal="lines">
            Accountability in practice
          </h2>
          <p className="lede" data-reveal="fade">
            The habits that keep the structure honest.
          </p>
          <ul className="ruled-grid ruled-grid--3 practices" data-reveal="stagger">
            {governance.practices.map((p) => (
              <li key={p.title}>
                <h3 className="h3">{p.title}</h3>
                <p className="practices__body">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WhoPager href="/who-we-are/governance" />
    </>
  );
}
