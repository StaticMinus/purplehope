import { mission } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { Entries } from "../../components/PageBits";
import { Photo } from "../../components/Photo";
import { Stamp } from "../../components/Stamp";
import { ArrowLink } from "../../components/Button";
import { usePageTitle } from "../../usePageTitle";
import { WhoNav, WhoPager, whoCrumbs } from "./shared";

export default function Mission() {
  usePageTitle("Mission", mission.statement);
  return (
    <>
      <PageHero title={mission.title} crumbs={whoCrumbs("Mission")} photo="podium-speaker" />
      <WhoNav />
      <section className="section on-paper ruled-page" aria-label="Mission statement">
        <div className="wrap" data-stamp-surface>
          <p className="statement" data-reveal="words">
            {mission.statement}
          </p>
          <div className="statement-stamp">
            <Stamp lines={["Purple Hope Women Empowerment Initiative", "Our", "mission"]} tone="violet" rotate={-10} size={150} />
          </div>
        </div>
      </section>
      <section className="section on-paper-2" aria-labelledby="pillars-title">
        <div className="wrap split">
          <div className="split__text">
            <h2 id="pillars-title" className="h2" data-reveal="lines">
              {mission.howTitle}
            </h2>
            <p className="lede" data-reveal="fade">
              Four commitments, carried into every state chapter and every weekly circle.
            </p>
            <ArrowLink to="/what-we-do/programs">See the programs</ArrowLink>
          </div>
          <Photo src="meeting-discussion" ratio="5/4" reveal="clip" parallax={0.12} sizes="(max-width: 960px) 92vw, 46vw" className="split__media" />
        </div>
        <div className="wrap" style={{ marginTop: "clamp(48px, 6vw, 88px)" }}>
          <Entries items={mission.pillars} />
        </div>
      </section>
      <WhoPager href="/who-we-are/mission" />
    </>
  );
}
