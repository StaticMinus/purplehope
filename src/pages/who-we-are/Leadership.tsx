import { leadership, ourStory } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { usePageTitle } from "../../usePageTitle";
import { WhoNav, WhoPager, whoCrumbs } from "./shared";

export default function Leadership() {
  usePageTitle("Leadership", leadership.lede);
  const [national, ...chapters] = leadership.roles;
  return (
    <>
      <PageHero title={leadership.title} lede={leadership.lede} crumbs={whoCrumbs("Leadership")} photo="women-purple" />
      <WhoNav />
      <section className="section on-paper" aria-labelledby="team-title">
        <div className="wrap">
          <h2 id="team-title" className="h2 block-title" data-reveal="lines">
            Leadership team
          </h2>
          <div className="leaders">
            <article className="leader leader--national on-cover" data-reveal="fade">
              <span className="label">National</span>
              <h3 className="leader__role h2">{national.role}</h3>
              <p className="leader__scope">{national.scope}</p>
              <p className="leader__note">{national.note}</p>
              <blockquote className="leader__quote">
                <span className="hand">“{ourStory.quote.text}”</span>
              </blockquote>
            </article>
            <ul className="leaders__grid ruled-grid ruled-grid--2" data-reveal="stagger">
              {chapters.map((r) => (
                <li key={r.role} className="leader">
                  <h3 className="leader__role">{r.role}</h3>
                  <p className="leader__scope label">{r.scope}</p>
                  <p className="body">{r.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="leaders__note" data-reveal="fade">
            Names are published here once the official leadership directory is released.
          </p>
        </div>
      </section>
      <WhoPager href="/who-we-are/leadership" />
    </>
  );
}
