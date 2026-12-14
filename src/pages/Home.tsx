import { useState } from "react";
import { Link } from "react-router-dom";
import {
  hero,
  ribbon,
  missionQuote,
  overview,
  whyItMatters,
  programsSummary,
  reach,
  chapters,
  approach,
  voices,
  fieldSection,
  videoFeature,
  partners,
  partnerLogos,
  volunteerCta,
  donateCta,
  contactCta,
  donate,
  scholars,
  galleryItems,
  org,
} from "../content/site";
import { videos } from "../content/media";
import { stories } from "../content/news";
import { Photo } from "../components/Photo";
import { Stamp } from "../components/Stamp";
import { Button, ArrowLink } from "../components/Button";
import { Ledger } from "../components/Ledger";
import { SectionHead } from "../components/SectionHead";
import { NigeriaMap } from "../components/NigeriaMap";
import { StoryRack } from "../components/StoryRack";
import { VoiceCarousel } from "../components/VoiceCarousel";
import { VideoPlayer } from "../components/VideoPlayer";
import { Lightbox } from "../components/Lightbox";
import { Icon } from "../components/Icon";
import { usePageTitle } from "../usePageTitle";

const naira = (n: number) => "₦" + n.toLocaleString("en-NG");

const programPhotos: Record<string, { src: string; focus?: string }> = {
  education: { src: "group-photo", focus: "50% 35%" },
  advocacy: { src: "microphone-advocacy", focus: "50% 30%" },
  vocational: { src: "member-writing", focus: "50% 40%" },
  inclusion: { src: "women-purple", focus: "50% 30%" },
};

export default function Home() {
  usePageTitle();
  const chapterStates = chapters.chapters.map((c) => c.state);
  const [activeState, setActiveState] = useState<string | null>(null);
  const [openProgram, setOpenProgram] = useState(0);
  const mosaic = galleryItems.slice(0, 6);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const film = videos.shfTour;
  const tour = stories.find((s) => s.id === film.story)!;

  return (
    <>
      {/* 1. The cover: hard purple board, ruled lines, the promise set large */}
      <section className="hero on-cover" aria-labelledby="hero-title">
        <div className="hero__ruled ruled" aria-hidden="true" />
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1 id="hero-title" className="hero__title">
              <span className="hero__title-main display" data-reveal="lines">
                {hero.titleA} <span className="mark">{hero.titleB}</span>
              </span>
              <span className="hero__title-sub hand" data-reveal="fade" data-delay="0.45">
                {hero.sub}
              </span>
            </h1>
            <p className="hero__body lede" data-reveal="fade" data-delay="0.6">
              {hero.body}
            </p>
            <div className="hero__ctas" data-reveal="fade" data-delay="0.75">
              <Button to={hero.primaryCta.href} size="lg" magnetic>
                {hero.primaryCta.label}
              </Button>
              <Button to="/what-we-do/programs" variant="ghost" size="lg" icon={null}>
                {hero.secondaryCta.label}
              </Button>
            </div>
            <ul className="hero__chips" data-reveal="stagger" data-delay="0.9" aria-label="Focus areas">
              {hero.chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="hero__media">
            <Photo
              src="hero-portrait"
              ratio="4/5"
              focus="50% 25%"
              mounted
              reveal="mount"
              tilt={-2}
              eager
              sizes="(max-width: 960px) 86vw, 40vw"
              className="hero__photo"
            >
              <Stamp
                lines={["Lagos · Imo · Enugu · Abia · Ebonyi", "5", "chapters"]}
                tone="gold"
                rotate={-14}
                size={150}
                className="hero__stamp"
                label="Five state chapters: Lagos, Imo, Enugu, Abia and Ebonyi"
              />
            </Photo>
            <p className="hero__caption hand" data-reveal="fade" data-delay="1.1">
              Since {org.founded}
            </p>
          </div>
        </div>
        <a href="#mission" className="hero__scroll label">
          <span>{hero.scrollHint}</span>
          <Icon name="arrowDown" size={16} />
        </a>
      </section>

      {/* 2. Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon__track">
          {[0, 1].map((g) => (
            <div className="ribbon__group" key={g}>
              {ribbon.map((r) => (
                <span className="ribbon__item" key={r + g}>
                  {r}
                  <img src="/brand/logo-white.webp" alt="" width={22} height={26} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Mission: the passage inks in as you read */}
      <section id="mission" className="section mission on-paper ruled-page" aria-label={missionQuote.kicker}>
        <div className="wrap mission__grid">
          <p className="mission__label label" aria-hidden="true">
            {missionQuote.kicker}
          </p>
          <div>
            <p className="mission__statement" data-reveal="words">
              {missionQuote.statement}
            </p>
            <p className="mission__by" data-reveal="fade">
              <span className="hand mission__quote">{missionQuote.attribution}</span>
              <span className="mission__role">{missionQuote.attributionRole}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 4. Headline project: Sasakawa Young Scholars */}
      <section className="section scholars-feature on-paper-2" aria-labelledby="scholars-title">
        <div className="wrap scholars-feature__grid">
          <div className="scholars-feature__media">
            <Photo src="scholars-banner" ratio="4/3" mounted reveal="mount" tilt={1.5} sizes="(max-width: 960px) 92vw, 46vw">
              <Stamp lines={["Sasakawa Leprosy Initiative", "Selected", "2026"]} tone="olive" rotate={10} size={140} className="scholars-feature__stamp" label="Selected for the Sasakawa Young Scholars Program" />
            </Photo>
            <Photo src="scholars-table" ratio="1/1" reveal="clip" className="scholars-feature__inset" sizes="240px" parallax={0.15} />
          </div>
          <div className="scholars-feature__text">
            <h2 id="scholars-title" className="h2" data-reveal="lines">
              {scholars.title}
            </h2>
            <p className="lede" data-reveal="fade">
              {scholars.lede}
            </p>
            <p className="body" data-reveal="fade">
              {scholars.recognition}
            </p>
            <Ledger rows={scholars.stats} />
            <div className="scholars-feature__cta" data-reveal="fade">
              <Button to={scholars.href} variant="ink">
                Meet the scholars
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Who we are */}
      <section className="section overview on-paper" aria-labelledby="overview-title">
        <div className="wrap">
          <SectionHead label={overview.kicker} title={overview.title} id="overview-title" />
          <div className="overview__grid">
            <div className="overview__photos" data-stamp-surface>
              <Photo src="training-circle" ratio="4/5" mounted reveal="mount" tilt={-2.5} className="overview__p1" sizes="(max-width: 760px) 70vw, 30vw" />
              <Photo src="women-purple" ratio="1/1" mounted reveal="mount" tilt={3} className="overview__p2" sizes="(max-width: 760px) 56vw, 22vw" />
            </div>
            <div className="overview__text">
              {overview.body.map((b) => (
                <p className="body overview__body" key={b} data-reveal="fade">
                  {b}
                </p>
              ))}
              <Ledger rows={overview.facts} large />
              <ArrowLink to="/who-we-are">More about who we are</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why it matters */}
      <section className="section why on-cover" aria-labelledby="why-title">
        <div className="wrap">
          <SectionHead label={whyItMatters.kicker} title={whyItMatters.title} lede={whyItMatters.lede} id="why-title" />
          <ol className="why__list">
            {whyItMatters.points.map((p, n) => (
              <li className="why__item" key={p.title} data-reveal="fade" data-delay={String(n * 0.08)}>
                <span className="why__num hand" aria-hidden="true">
                  {["i", "ii", "iii"][n]}
                </span>
                <h3 className="why__title h3">{p.title}</h3>
                <p className="why__body">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Programs: four panels, one opens at a time */}
      <section className="section programs-home on-paper" aria-labelledby="programs-title">
        <div className="wrap">
          <SectionHead label={programsSummary.kicker} title={programsSummary.title} lede={programsSummary.lede} id="programs-title" />
          <div className="panels" data-reveal="stagger">
            {programsSummary.items.map((p, n) => {
              const ph = programPhotos[p.id];
              const open = openProgram === n;
              return (
                <article
                  key={p.id}
                  className={`panel ${open ? "is-open" : ""}`}
                  onMouseEnter={() => setOpenProgram(n)}
                  onFocus={() => setOpenProgram(n)}
                >
                  <Photo src={ph.src} alt="" focus={ph.focus} reveal={false} className="panel__photo" sizes="(max-width: 960px) 92vw, 50vw" />
                  <div className="panel__shade" aria-hidden="true" />
                  <div className="panel__body">
                    <span className="panel__index hand" aria-hidden="true">
                      {p.index}
                    </span>
                    <h3 className="panel__title">{p.title}</h3>
                    <div className="panel__more">
                      <p>{p.body}</p>
                      <ul className="panel__tags">
                        {p.tags.map((t) => (
                          <li key={t} className="tag tag--gold">
                            {t}
                          </li>
                        ))}
                      </ul>
                      <Link to={`/what-we-do/programs#${p.id}`} className="panel__link">
                        <span>About {p.title.toLowerCase()}</span>
                        <Icon name="arrow" size={18} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8–9. Reach and chapters: a ledger beside the map */}
      <section className="section chapters-home on-paper-2" aria-labelledby="chapters-title">
        <div className="wrap">
          <SectionHead label={chapters.kicker} title={chapters.title} lede={chapters.lede} id="chapters-title" />
          <div className="chapters-home__grid">
            <div className="chapters-home__map" data-reveal="fade">
              <NigeriaMap chapters={chapterStates} hq="Lagos" active={activeState} />
            </div>
            <div className="chapters-home__side">
              <h3 className="chapters-home__reach h3" data-reveal="lines">
                {reach.title}
              </h3>
              <Ledger rows={reach.stats} />
              <ul className="chapter-list" aria-label="State chapters">
                {chapters.chapters.map((c) => (
                  <li
                    key={c.id}
                    className="chapter-list__item"
                    tabIndex={0}
                    onMouseEnter={() => setActiveState(c.state)}
                    onMouseLeave={() => setActiveState(null)}
                    onFocus={() => setActiveState(c.state)}
                    onBlur={() => setActiveState(null)}
                  >
                    <span className="chapter-list__name">
                      {c.name}
                      {"hq" in c && c.hq ? <span className="tag tag--gold">Headquarters</span> : null}
                    </span>
                    <span className="chapter-list__detail">{c.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="weeks" data-weeks aria-hidden="true">
            <div className="weeks__row">
              {Array.from({ length: 52 }, (_, n) => (
                <span key={n} className="weeks__cell" data-week />
              ))}
            </div>
            <p className="weeks__note hand">Every week, every chapter, the circles meet.</p>
          </div>
        </div>
      </section>

      {/* 10. Approach */}
      <section className="section approach on-paper" aria-labelledby="approach-title">
        <div className="wrap">
          <SectionHead label={approach.kicker} title={approach.title} id="approach-title" />
          <ol className="steps">
            <svg className="steps__line" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true" data-draw>
              <path d="M0 10 H1000" />
            </svg>
            {approach.steps.map((s, n) => (
              <li className="step" key={s.title} data-reveal="fade" data-delay={String(n * 0.12)}>
                <span className="step__num" aria-hidden="true">
                  {s.index}
                </span>
                <h3 className="step__title h3">{s.title}</h3>
                <p className="step__body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11. Voices */}
      <section className="section voices-home on-paper-2" aria-labelledby="voices-title">
        <div className="wrap voices-home__grid">
          <div className="voices-home__head">
            <h2 id="voices-title" className="h2" data-reveal="lines">
              {voices.title}
            </h2>
            <p className="body" data-reveal="fade">
              {voices.lede}
            </p>
          </div>
          <VoiceCarousel items={voices.items} />
        </div>
      </section>

      {/* 12. Field reports, racked */}
      <StoryRack>
        <h2 id="rack-title" className="h2" data-reveal="lines">
          {fieldSection.title}
        </h2>
        <p className="lede" data-reveal="fade">
          Reports from the chapters, the Young Scholars and the board.
        </p>
        <ArrowLink to="/latest">All field reports</ArrowLink>
      </StoryRack>

      {/* 13. Film */}
      <section className="section film on-paper" aria-labelledby="film-title">
        <div className="wrap film__grid">
          <div className="film__text">
            <h2 id="film-title" className="h2" data-reveal="lines">
              {videoFeature.title}
            </h2>
            <p className="body" data-reveal="fade">
              {tour.standfirst}
            </p>
            <div className="film__links">
              <ArrowLink to={`/latest?story=${tour.id}`}>Read the report</ArrowLink>
              <ArrowLink to="/what-we-do/videos">All videos</ArrowLink>
            </div>
          </div>
          <VideoPlayer src={film.src} poster={film.poster} title={film.title} duration={film.duration} w={film.w} h={film.h} className="film__player" />
        </div>
      </section>

      {/* 14. Gallery mosaic */}
      <section className="section section--tight mosaic-home on-paper" aria-labelledby="mosaic-title">
        <div className="wrap">
          <div className="mosaic-home__head">
            <h2 id="mosaic-title" className="h2" data-reveal="lines">
              Moments from the chapters.
            </h2>
            <ArrowLink to="/what-we-do/gallery">Open the gallery</ArrowLink>
          </div>
          <ul className="mosaic" data-reveal="stagger">
            {mosaic.map((g, n) => (
              <li key={g.src} className={`mosaic__item mosaic__item--${n + 1}`}>
                <button type="button" className="mosaic__btn" onClick={() => setLightbox(n)} aria-label={`View photo: ${g.label}`}>
                  <Photo src={g.src} alt={g.label} reveal={false} sizes="(max-width: 760px) 50vw, 33vw" />
                  <span className="mosaic__label">
                    <span className="label">{g.category}</span>
                    {g.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Lightbox
          items={mosaic.map((g) => ({ src: g.src, alt: g.label, caption: `${g.label} · ${g.category}` }))}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndex={setLightbox}
        />
      </section>

      {/* 15. Partners */}
      <section className="section section--tight partners-home on-paper" aria-labelledby="partners-title">
        <div className="wrap partners-home__grid">
          <div>
            <h2 id="partners-title" className="h3" data-reveal="lines">
              {partners.title}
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

      {/* 16. Give: what each amount becomes */}
      <section className="section give on-cover" aria-labelledby="give-title" data-stamp-surface>
        <div className="give__ruled ruled" aria-hidden="true" />
        <div className="wrap give__grid">
          <div className="give__text">
            <h2 id="give-title" className="h1" data-reveal="lines">
              {donateCta.title}
            </h2>
            <p className="lede" data-reveal="fade">
              {donateCta.body}
            </p>
            <div className="give__ctas" data-reveal="fade">
              <Button to={donateCta.cta.href} size="lg" magnetic>
                {donateCta.cta.label}
              </Button>
              <Button to={donateCta.secondary.href} variant="ghost" size="lg" icon={null}>
                {donateCta.secondary.label}
              </Button>
            </div>
          </div>
          <div className="give__book">
            <ul className="give__list">
              {donate.uses.map((u) => (
                <li key={u.amount} data-reveal="fade">
                  <Link to={`/donate?amount=${u.amount}`} className="give__row">
                    <span className="give__amount hand tabular">{naira(u.amount)}</span>
                    <span className="give__use">{u.label}</span>
                    <Icon name="arrow" size={18} />
                  </Link>
                </li>
              ))}
            </ul>
            <Stamp lines={["Purple Hope · Restoring dignity", "Thank", "you"]} tone="gold" rotate={12} size={128} className="give__stamp" />
          </div>
        </div>
      </section>

      <section className="section section--tight engage on-paper" aria-label="Get involved">
        <div className="wrap engage__grid">
          <div className="engage__card" data-reveal="fade">
            <h2 className="h3">{volunteerCta.title}</h2>
            <p className="body">{volunteerCta.body}</p>
            <ArrowLink to={volunteerCta.cta.href}>{volunteerCta.cta.label}</ArrowLink>
          </div>
          <div className="engage__card" data-reveal="fade" data-delay="0.1">
            <h2 className="h3">{contactCta.title}</h2>
            <p className="body">{contactCta.lede}</p>
            <ArrowLink to="/contact">Contact the office</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
