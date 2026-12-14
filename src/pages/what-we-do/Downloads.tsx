import { downloads, org } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { ArrowLink } from "../../components/Button";
import { usePageTitle } from "../../usePageTitle";
import { WwdNav, WwdPager, wwdCrumbs } from "./shared";

export default function Downloads() {
  usePageTitle("Downloads", downloads.lede);
  return (
    <>
      <PageHero title={downloads.title} lede={downloads.lede} crumbs={wwdCrumbs("Downloads")} />
      <WwdNav />
      <section className="section on-paper" aria-label="Documents">
        <div className="wrap downloads">
          {downloads.groups.map((g) => (
            <div key={g.title} className="downloads__group">
              <h2 className="h3" data-reveal="lines">
                {g.title}
              </h2>
              <ul className="doc-list" data-reveal="stagger">
                {g.items.map((d) => (
                  <li key={d.title} className="doc-row">
                    <span className="doc-row__type">{d.format}</span>
                    <span className="doc-row__title">{d.title}</span>
                    <span className="doc-row__status">{d.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="downloads__ask" data-reveal="fade">
            <p className="body">Need a document before it is published here?</p>
            <ArrowLink to={`mailto:${org.email}?subject=Document%20request`}>Ask the office</ArrowLink>
          </div>
        </div>
      </section>
      <WwdPager href="/what-we-do/downloads" />
    </>
  );
}
