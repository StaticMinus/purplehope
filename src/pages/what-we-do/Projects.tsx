import { Link } from "react-router-dom";
import { projects, scholars } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { Stamp } from "../../components/Stamp";
import { Icon } from "../../components/Icon";
import { usePageTitle } from "../../usePageTitle";
import { WwdNav, WwdPager, wwdCrumbs } from "./shared";

export default function Projects() {
  usePageTitle("Projects", projects.lede);
  return (
    <>
      <PageHero title={projects.title} lede={projects.lede} crumbs={wwdCrumbs("Projects")} photo="banner-event" />
      <WwdNav />
      <section className="section on-paper" aria-labelledby="headline-title">
        <div className="wrap">
          <Link to={scholars.href} className="headline-project on-cover" data-stamp-surface>
            <div className="headline-project__text">
              <span className="tag tag--gold">{scholars.kicker}</span>
              <h2 id="headline-title" className="h2">
                {scholars.title}
              </h2>
              <p className="headline-project__lede">{scholars.lede}</p>
              <span className="headline-project__more">
                Read about the program <Icon name="arrow" size={20} />
              </span>
            </div>
            <div className="headline-project__media">
              <Photo src="scholars-banner" ratio="4/3" reveal="clip" sizes="(max-width: 960px) 92vw, 44vw" />
              <Stamp lines={["Sasakawa Leprosy Initiative", "Selected", "2026"]} tone="gold" rotate={-10} size={128} className="headline-project__stamp" />
            </div>
          </Link>
        </div>
      </section>
      <section className="section on-paper-2" aria-labelledby="running-title">
        <div className="wrap">
          <h2 id="running-title" className="h2 block-title" data-reveal="lines">
            Running in the chapters
          </h2>
          <ul className="project-list">
            {projects.items.map((p) => (
              <li key={p.id} id={p.id} className="project" data-reveal="fade">
                <div className="project__head">
                  <h3 className="project__title">{p.title}</h3>
                  <span className="tag tag--olive">{p.status}</span>
                </div>
                <dl className="project__facts">
                  <div>
                    <dt className="label">Theme</dt>
                    <dd>{p.theme}</dd>
                  </div>
                  <div>
                    <dt className="label">Coverage</dt>
                    <dd>{p.coverage}</dd>
                  </div>
                </dl>
                <p className="project__body">{p.body}</p>
                <p className="project__result hand">{p.result}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WwdPager href="/what-we-do/projects" />
    </>
  );
}
