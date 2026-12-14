import { Link } from "react-router-dom";
import { whatWeDo, programs, programMeta, donateCta } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { Icon } from "../../components/Icon";
import { IndexList, CtaBand } from "../../components/PageBits";
import { usePageTitle } from "../../usePageTitle";
import { WwdNav, wwdCrumbs } from "./shared";

export default function WhatWeDo() {
  usePageTitle("What We Do", whatWeDo.lede);
  return (
    <>
      <PageHero title={whatWeDo.title} lede={whatWeDo.lede} crumbs={wwdCrumbs()} photo="member-writing" stamp={["Education · Advocacy · Skills · Inclusion", "4", "programs"]} />
      <WwdNav />
      <section className="section on-paper" aria-labelledby="four-title">
        <div className="wrap">
          <h2 id="four-title" className="h2 block-title" data-reveal="lines">
            Where the mission becomes daily work.
          </h2>
          <ul className="prog-cards" data-reveal="stagger">
            {programs.items.map((p) => {
              const meta = programMeta[p.id as keyof typeof programMeta];
              return (
                <li key={p.id}>
                  <Link to={`/what-we-do/programs#${p.id}`} className="prog-card">
                    <Photo src={meta.img} alt={meta.alt} ratio="4/5" reveal={false} sizes="(max-width: 760px) 92vw, 25vw" />
                    <span className="prog-card__index hand">{p.index}</span>
                    <span className="prog-card__title">{p.title}</span>
                    <span className="prog-card__more">
                      Open full program <Icon name="arrow" size={18} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="section on-paper-2" aria-labelledby="deeper-title">
        <div className="wrap">
          <h2 id="deeper-title" className="h2 block-title" data-reveal="lines">
            Go deeper
          </h2>
          <IndexList items={whatWeDo.pages} />
        </div>
      </section>
      <CtaBand title={donateCta.title} body={donateCta.body} primary={donateCta.cta} secondary={donateCta.secondary} />
    </>
  );
}
