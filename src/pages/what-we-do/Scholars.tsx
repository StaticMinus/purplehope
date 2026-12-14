import { Link } from "react-router-dom";
import { scholars, donateCta } from "../../content/site";
import { stories } from "../../content/news";
import { videos } from "../../content/media";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { Stamp } from "../../components/Stamp";
import { Ledger } from "../../components/Ledger";
import { Entries, CtaBand } from "../../components/PageBits";
import { VideoPlayer } from "../../components/VideoPlayer";
import { Icon } from "../../components/Icon";
import { usePageTitle } from "../../usePageTitle";
import { WwdNav, WwdPager, wwdCrumbs } from "./shared";

export default function Scholars() {
  usePageTitle(scholars.title, scholars.lede);
  const reports = stories.filter((s) => (s.categories as readonly string[]).includes("scholars"));
  const film = videos.scholarsSpeech;
  return (
    <>
      <PageHero
        title={scholars.title}
        lede={scholars.lede}
        crumbs={wwdCrumbs("Sasakawa Young Scholars", { label: "Projects", href: "/what-we-do/projects" })}
        photo="scholars-banner"
        stamp={["Sasakawa Leprosy Initiative", "Selected", "2026"]}
      />
      <WwdNav />
      <section className="section on-paper" aria-labelledby="announce-title">
        <div className="wrap intro">
          <div className="split__text">
            <h2 id="announce-title" className="h3 scholars-announce" data-reveal="lines">
              {scholars.announcement}
            </h2>
            <Ledger rows={scholars.stats} large />
          </div>
          <div className="intro__body">
            <p className="lede" data-reveal="fade">
              {scholars.recognition}
            </p>
            <p className="body" data-reveal="fade">
              {scholars.story}
            </p>
          </div>
        </div>
      </section>

      <section className="section on-paper-2" aria-labelledby="meet-title">
        <div className="wrap">
          <h2 id="meet-title" className="h2 block-title" data-reveal="lines">
            Meet the scholars
          </h2>
          <ul className="scholar-cards" data-reveal="stagger">
            {scholars.scholarsList.map((s) => (
              <li key={s.name} className="scholar-card">
                <Stamp shape="rect" lines={[s.state.replace(" State", ""), `Age ${s.age}`]} tone="olive" rotate={-4} size={168} className="scholar-card__stamp" animate={false} />
                <h3 className="scholar-card__name">{s.name}</h3>
                <p className="scholar-card__meta label">{s.state}</p>
                <blockquote className="scholar-card__quote">“{s.quote}”</blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section on-paper" aria-labelledby="about-title">
        <div className="wrap split split--top">
          <div className="split__text">
            <h2 id="about-title" className="h2" data-reveal="lines">
              About the programme
            </h2>
            <p className="lede" data-reveal="fade">
              {scholars.about}
            </p>
            <Photo src="scholars-table" ratio="4/3" reveal="clip" sizes="(max-width: 960px) 92vw, 44vw" />
          </div>
          <Entries items={scholars.pillars} numbering="roman" />
        </div>
      </section>

      <section className="section on-cover" aria-labelledby="scholar-film">
        <div className="wrap scholar-film">
          <div className="split__text">
            <h2 id="scholar-film" className="h2" data-reveal="lines">
              {film.title}
            </h2>
            <ul className="scholar-reports" data-reveal="stagger">
              {reports.map((r) => (
                <li key={r.id}>
                  <Link to={`/latest?story=${r.id}`} className="scholar-reports__link">
                    <span className="label">{r.date}</span>
                    <span className="scholar-reports__title">{r.shortTitle}</span>
                    <Icon name="arrow" size={20} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <VideoPlayer src={film.src} poster={film.poster} title={film.title} duration={film.duration} w={film.w} h={film.h} className="scholar-film__player" />
        </div>
      </section>

      <section className="section on-paper closing-quote closing-quote--paper" aria-label="Closing words">
        <div className="wrap">
          <blockquote className="closing-quote__text closing-quote__text--long" data-reveal="lines">
            “{scholars.closingQuote}”
          </blockquote>
          <p className="closing-quote__by hand" data-reveal="fade">
            {scholars.closingQuoteRole}
          </p>
        </div>
      </section>
      <CtaBand title={donateCta.title} body={donateCta.body} primary={donateCta.cta} />
      <WwdPager href="/what-we-do/projects" />
    </>
  );
}
