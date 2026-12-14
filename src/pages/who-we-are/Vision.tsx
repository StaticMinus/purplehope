import { vision } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { usePageTitle } from "../../usePageTitle";
import { WhoNav, WhoPager, whoCrumbs } from "./shared";

const outcomePhotos = ["group-photo", "member-smiling", "podium-speaker"];

export default function Vision() {
  usePageTitle("Vision", vision.statement);
  return (
    <>
      <PageHero title={vision.title} crumbs={whoCrumbs("Vision")} photo="scholars-table" />
      <WhoNav />
      <section className="section on-paper ruled-page" aria-label="Vision statement">
        <div className="wrap">
          <p className="statement" data-reveal="words">
            {vision.statement}
          </p>
          <p className="body vision__body" data-reveal="fade">
            {vision.body}
          </p>
        </div>
      </section>
      <section className="section on-paper-2" aria-labelledby="outcomes-title">
        <div className="wrap">
          <h2 id="outcomes-title" className="h2 block-title" data-reveal="lines">
            What it looks like when it’s real.
          </h2>
          <ul className="outcomes">
            {vision.outcomes.map((o, n) => (
              <li key={o.title} className="outcome" data-reveal="fade" data-delay={String(n * 0.08)}>
                <Photo src={outcomePhotos[n]} ratio="4/3" reveal={false} sizes="(max-width: 900px) 92vw, 30vw" />
                <h3 className="h3">{o.title}</h3>
                <p className="body">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WhoPager href="/who-we-are/vision" />
    </>
  );
}
