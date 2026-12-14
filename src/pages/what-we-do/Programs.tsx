import { programs, programMeta, programsStrip, donateCta } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { Icon } from "../../components/Icon";
import { CtaBand } from "../../components/PageBits";
import { usePageTitle } from "../../usePageTitle";
import { WwdNav, WwdPager, wwdCrumbs } from "./shared";

export default function Programs() {
  usePageTitle("Programs", programs.lede);
  return (
    <>
      <PageHero
        title={programs.title}
        lede="Purple Hope Women Empowerment Initiative provides education assistance, health advocacy, skills training, and community reintegration programs across Nigeria."
        crumbs={wwdCrumbs("Programs")}
      >
        <ul className="prog-jump" aria-label="Jump to a program">
          {programs.items.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="chip prog-jump__chip">
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>
      <WwdNav />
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
      <div className="programs-list on-paper">
        {programs.items.map((p, n) => {
          const meta = programMeta[p.id as keyof typeof programMeta];
          return (
            <section key={p.id} id={p.id} className="section program" aria-labelledby={`${p.id}-title`}>
              <div className={`wrap split ${n % 2 ? "split--reverse" : ""}`}>
                <div className="split__text program__text">
                  <span className="program__index hand" aria-hidden="true">
                    {p.index}
                  </span>
                  <h2 id={`${p.id}-title`} className="h2" data-reveal="lines">
                    {p.title}
                  </h2>
                  <span className="tag" data-reveal="fade">
                    {meta.tag}
                  </span>
                  <p className="lede program__summary" data-reveal="fade">
                    {p.summary}
                  </p>
                  <ul className="program__includes" data-reveal="stagger">
                    {p.includes.map((inc) => (
                      <li key={inc}>
                        <Icon name="check" size={20} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="program__metric" data-reveal="fade">
                    {meta.metric}
                  </p>
                </div>
                <div className="split__media program__media">
                  <Photo src={meta.img} alt={meta.alt} ratio="4/5" mounted reveal="mount" tilt={n % 2 ? 2 : -2} sizes="(max-width: 960px) 86vw, 44vw" />
                  <blockquote className="program__voice" data-reveal="fade" data-delay="0.2">
                    <p className="hand">“{p.voice.quote}”</p>
                    <cite>{p.voice.source}</cite>
                  </blockquote>
                </div>
              </div>
            </section>
          );
        })}
      </div>
      <CtaBand title={donateCta.title} body={donateCta.body} primary={donateCta.cta} secondary={{ label: "See the projects", href: "/what-we-do/projects" }} />
      <WwdPager href="/what-we-do/programs" />
    </>
  );
}
