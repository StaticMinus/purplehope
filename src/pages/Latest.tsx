import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { newsCategories, stories, type Story } from "../content/news";
import { Photo } from "../components/Photo";
import { Icon } from "../components/Icon";
import { Stamp } from "../components/Stamp";
import { Lightbox, type LightboxItem } from "../components/Lightbox";
import { VideoPlayer } from "../components/VideoPlayer";
import { CtaBand } from "../components/PageBits";
import { media, videos } from "../content/media";
import { gsap, prefersReduced, scrollToTarget } from "../motion/engine";
import { usePageTitle } from "../usePageTitle";

/* ---------- Helpers shared by the register and the report ---------- */

type Section = { heading: string; text: string; images?: readonly string[] };
const sectionsOf = (s: Story) => s.sections as readonly Section[];
const galleryOf = (s: Story) => s.gallery as readonly string[];
const filmOf = (s: Story) => Object.values(videos).find((v) => v.story === s.id);
const numberOf = (s: Story) => String(stories.findIndex((x) => x.id === s.id) + 1).padStart(2, "0");
const photoCount = (s: Story) => sectionsOf(s).reduce((n, sec) => n + (sec.images?.length ?? 0), 0) + galleryOf(s).length;
/** "October 21–22, 2026" → "Oct 2026" */
const shortDate = (d: string) => {
  const year = d.match(/\d{4}/)?.[0] ?? "";
  return `${d.slice(0, 3)} ${year}`;
};
const slug = (t: string) =>
  t
    .replace(/^\d+\.\s*/, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const clean = (t: string) => t.replace(/^\d+\.\s*/, "");

export default function Latest() {
  const [params] = useSearchParams();
  const id = params.get("story");
  const story = id ? stories.find((s) => s.id === id) : undefined;
  return story ? <Report story={story} /> : <Register />;
}

/* =========================================================================
   The register: every field report, filed in order, like entries in a book
   ========================================================================= */

function Register() {
  usePageTitle("Latest", "Official reports from Sasakawa Young Scholars workshops, state chapter visitations, and advocacy missions.");
  const [cat, setCat] = useState("all");
  const [filtered, setFiltered] = useState(false);
  const list = useMemo(() => (cat === "all" ? stories : stories.filter((s) => (s.categories as readonly string[]).includes(cat))), [cat]);
  const lead = stories[0];
  const films = Object.values(videos);
  const totalPhotos = stories.reduce((n, s) => n + photoCount(s), 0);

  return (
    <>
      <header className="register-hero on-cover">
        <div className="register-hero__ruled ruled" aria-hidden="true" />
        <div className="wrap register-hero__grid">
          <div className="register-hero__text">
            <nav aria-label="Breadcrumb" className="crumbs" data-reveal="fade">
              <ol>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <span aria-current="page">Latest</span>
                </li>
              </ol>
            </nav>
            <h1 className="register-hero__title" data-reveal="lines">
              News and field reports <span className="mark">across Nigeria.</span>
            </h1>
            <p className="lede register-hero__lede" data-reveal="fade" data-delay="0.2">
              Official reports from Sasakawa Young Scholars workshops, state chapter visitations, and advocacy missions.
            </p>
          </div>
          <dl className="register-tally" data-reveal="stagger" aria-label="The register at a glance">
            <div>
              <dt className="label">Reports filed</dt>
              <dd className="tabular" data-count={stories.length}>
                {stories.length}
              </dd>
            </div>
            <div>
              <dt className="label">Field films</dt>
              <dd className="tabular" data-count={films.length}>
                {films.length}
              </dd>
            </div>
            <div>
              <dt className="label">Photographs</dt>
              <dd className="tabular" data-count={totalPhotos}>
                {totalPhotos}
              </dd>
            </div>
            <div>
              <dt className="label">Latest entry</dt>
              <dd className="hand register-tally__date">{lead.date}</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* The newest report, pinned to the cover like a photograph in the book */}
      <section className="dispatch" aria-labelledby="dispatch-title">
        <div className="wrap dispatch__grid">
          <Link to={`/latest?story=${lead.id}`} className="dispatch__photo" aria-hidden="true" tabIndex={-1}>
            <Photo src={lead.leadImage} alt="" ratio="4/3" mounted reveal="mount" tilt={-1.5} eager sizes="(max-width: 960px) 92vw, 56vw" />
            <Stamp lines={["Purple Hope · Field report", "No.", numberOf(lead)]} tone="gold" rotate={-12} size={124} className="dispatch__stamp" />
            <span className="dispatch__note hand">The latest entry in the register</span>
          </Link>
          <div className="dispatch__text">
            <h2 id="dispatch-title" className="dispatch__title" data-reveal="lines">
              <Link to={`/latest?story=${lead.id}`}>{lead.title}</Link>
            </h2>
            <div className="story-meta" data-reveal="fade">
              <span className="tag">{lead.categoryLabel}</span>
              <span>{lead.date}</span>
              <span>
                <Icon name="clock" size={16} /> {lead.readingTime}
              </span>
            </div>
            <p className="body" data-reveal="fade">
              {lead.standfirst}
            </p>
            <div data-reveal="fade" data-delay="0.1">
              <Link to={`/latest?story=${lead.id}`} className="btn btn--ink btn--lg">
                <span className="btn__label">Read the report</span>
                <span className="btn__icon" aria-hidden="true">
                  <Icon name="arrow" size={18} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section on-paper register" aria-labelledby="register-title">
        <div className="wrap">
          <div className="register__head">
            <h2 id="register-title" className="h2" data-reveal="lines">
              The register
            </h2>
            <div className="filters" role="group" aria-label="Filter reports by category" data-reveal="fade">
              {newsCategories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="chip"
                  aria-pressed={cat === c.id}
                  onClick={() => {
                    setCat(c.id);
                    setFiltered(true);
                  }}
                >
                  {c.label} <span className="filters__count tabular">{c.count}</span>
                </button>
              ))}
            </div>
          </div>
          <RegisterList key={cat} items={list} animateIn={filtered} />
          <p className="register__status visually-hidden" aria-live="polite">
            {list.length} {list.length === 1 ? "report" : "reports"} shown
          </p>
        </div>
      </section>

      <section className="section on-paper-2 films" aria-labelledby="films-title">
        <div className="wrap">
          <div className="films__head">
            <h2 id="films-title" className="h2" data-reveal="lines">
              Films from the field
            </h2>
            <p className="body" data-reveal="fade">
              Recorded on site by the chapters. Each film opens its report.
            </p>
          </div>
          <div className="films__strip">
            {films.map((f) => {
              const s = stories.find((x) => x.id === f.story)!;
              return (
                <VideoPlayer
                  key={f.src}
                  src={f.src}
                  poster={f.poster}
                  title={f.title}
                  duration={f.duration}
                  w={f.w}
                  h={f.h}
                  className="films__item"
                  caption={
                    <>
                      <span className="films__title">{f.title}</span>
                      <Link to={`/latest?story=${s.id}`} className="arrow-link films__link">
                        <span>Report No. {numberOf(s)}</span>
                        <Icon name="arrow" size={16} />
                      </Link>
                    </>
                  }
                />
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Help fund the next report."
        body="Field work like this is made possible by partners and donors. Your gift keeps the chapters meeting every week."
        primary={{ label: "Donate", href: "/donate" }}
        secondary={{ label: "Volunteer", href: "/volunteer" }}
      />
    </>
  );
}

/** Rows of the register. On wide screens with a mouse, the hovered report's photograph follows the cursor. */
function RegisterList({ items, animateIn, exclude }: { items: readonly Story[]; animateIn?: boolean; exclude?: string }) {
  const listRef = useRef<HTMLOListElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<string | null>(null);
  const rows = exclude ? items.filter((s) => s.id !== exclude) : items;

  useEffect(() => {
    const list = listRef.current;
    const float = floatRef.current;
    if (!list || !float || prefersReduced()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1000px)").matches) return;
    const x = gsap.quickTo(float, "x", { duration: 0.55, ease: "power3" });
    const y = gsap.quickTo(float, "y", { duration: 0.55, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = list.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
    };
    list.addEventListener("pointermove", move);
    return () => list.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="reg">
      <ol ref={listRef} className={`reg__list ${animateIn ? "is-entering" : ""}`} data-reveal={animateIn ? undefined : "stagger"} onPointerLeave={() => setHover(null)}>
        {rows.map((s, i) => {
          const film = filmOf(s);
          return (
            <li key={s.id} style={{ ["--i" as string]: i }}>
              <Link to={`/latest?story=${s.id}`} className="reg-row" onPointerEnter={() => setHover(s.id)} onFocus={() => setHover(null)}>
                <span className="reg-row__no tabular" aria-hidden="true">
                  {numberOf(s)}
                </span>
                <span className="reg-row__date hand">{shortDate(s.date)}</span>
                <span className="reg-row__thumb" aria-hidden="true">
                  <Photo src={s.leadImage} alt="" ratio="4/3" reveal={false} sizes="96px" />
                </span>
                <span className="reg-row__main">
                  <span className="reg-row__title">{s.shortTitle}</span>
                  <span className="reg-row__stand">{s.standfirst}</span>
                </span>
                <span className="reg-row__meta">
                  <span className="tag">{s.categoryLabel}</span>
                  <span className="reg-row__time">{s.readingTime}</span>
                  {film ? (
                    <span className="reg-row__film">
                      <Icon name="play" size={12} /> Film
                    </span>
                  ) : null}
                </span>
                <span className="reg-row__arrow" aria-hidden="true">
                  <Icon name="arrowUpRight" size={22} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <div ref={floatRef} className={`reg__float ${hover ? "is-on" : ""}`} aria-hidden="true">
        {rows.map((s) => (
          <div key={s.id} className={`reg__float-img ${hover === s.id ? "is-current" : ""}`}>
            <Photo src={s.leadImage} alt="" ratio="4/3" reveal={false} sizes="340px" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   A single report
   ========================================================================= */

function Report({ story }: { story: Story }) {
  usePageTitle(story.shortTitle, story.standfirst);
  const i = stories.findIndex((s) => s.id === story.id);
  const next = stories[(i + 1) % stories.length];
  const film = filmOf(story);
  const sections = sectionsOf(story);
  const gallery = galleryOf(story);
  const highlights = (story.highlights as readonly string[]).map(clean);
  const photosTotal = photoCount(story);

  // Contents: every section, then the film and photo documentation when present.
  const toc = useMemo(() => {
    const t = sections.map((s) => ({ id: slug(s.heading), label: clean(s.heading) }));
    if (gallery.length) t.push({ id: "photo-documentation", label: "Photo documentation" });
    return t;
  }, [sections, gallery.length]);

  // One lightbox for every photograph in the report, in reading order.
  const photos: LightboxItem[] = useMemo(() => {
    const all: LightboxItem[] = [];
    sections.forEach((sec) => sec.images?.forEach((src) => all.push({ src, alt: clean(sec.heading), caption: clean(sec.heading) })));
    gallery.forEach((src, n) => all.push({ src, alt: `${story.shortTitle}, photo ${n + 1}`, caption: story.shortTitle }));
    return all;
  }, [sections, gallery, story.shortTitle]);
  const [open, setOpen] = useState<number | null>(null);
  const at = (src: string) => photos.findIndex((p) => p.src === src);

  // Reading progress and the contents entry for the section being read.
  const articleRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(toc[0]?.id);
  useEffect(() => {
    const article = articleRef.current;
    const bar = barRef.current;
    if (!article || !bar) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = article.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    toc.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [toc]);

  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      /* clipboard refused: the address bar still has the link */
    }
  };

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      scrollToTarget(el);
      el.focus({ preventScroll: true });
    }
  };

  return (
    <>
      <div className="read-progress" aria-hidden="true">
        <div ref={barRef} className="read-progress__bar" />
      </div>
      <article ref={articleRef} className="report" aria-labelledby="report-title">
        <header className="report__hero on-cover">
          <div className="report__ruled ruled" aria-hidden="true" />
          <div className="wrap report__hero-grid">
            <div className="report__hero-text">
              <nav aria-label="Breadcrumb" className="crumbs" data-reveal="fade">
                <ol>
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/latest">Latest</Link>
                  </li>
                  <li>
                    <span aria-current="page">Report No. {numberOf(story)}</span>
                  </li>
                </ol>
              </nav>
              <h1 id="report-title" className="report__title" data-reveal="lines">
                {story.title}
              </h1>
              <p className="report__kind" data-reveal="fade" data-delay="0.2">
                <span className="tag tag--gold">{story.categoryLabel}</span>
                <span className="report__no tabular">
                  Report No. {numberOf(story)} <span aria-hidden="true">of</span> {String(stories.length).padStart(2, "0")}
                </span>
              </p>
            </div>
            <Stamp lines={["Purple Hope · Official report", "Filed", shortDate(story.date)]} tone="gold" rotate={9} size={150} className="report__stamp" />
          </div>
          <div className="wrap">
            <dl className="report__facts" data-reveal="stagger">
              <div>
                <dt className="label">Date</dt>
                <dd>{story.date}</dd>
              </div>
              <div>
                <dt className="label">Reading time</dt>
                <dd>{story.readingTime}</dd>
              </div>
              <div>
                <dt className="label">Photographs</dt>
                <dd className="tabular">{photosTotal || "None"}</dd>
              </div>
              <div>
                <dt className="label">Film</dt>
                <dd>{film ? film.duration.replace(/^00:/, "0:") : "None"}</dd>
              </div>
            </dl>
          </div>
        </header>

        <figure className="report__lead wrap">
          <Photo src={story.heroImage} alt={story.shortTitle} ratio="16/9" eager reveal="clip" sizes="(max-width: 1320px) 96vw, 1240px" className="report__photo" />
          <figcaption className="report__lead-cap">
            <span className="hand">{story.shortTitle}</span>
            <span className="label">{story.date}</span>
          </figcaption>
        </figure>

        <div className="wrap report__body">
          <p className="report__stand" data-reveal="fade">
            {story.standfirst}
          </p>
          <aside className="report__aside" aria-label="About this report">
            <nav className="report__toc" aria-label="In this report">
              <h2 className="label">In this report</h2>
              <ol>
                {toc.map((t, n) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} onClick={jump(t.id)} aria-current={active === t.id ? "true" : undefined}>
                      <span className="report__toc-no tabular">{String(n + 1).padStart(2, "0")}</span>
                      <span>{t.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="report__share">
              <button type="button" className="btn btn--ghost btn--md" onClick={copy}>
                <span className="btn__label">{copied ? "Link copied" : "Copy link"}</span>
                <span className="btn__icon" aria-hidden="true">
                  <Icon name={copied ? "check" : "arrowUpRight"} size={18} />
                </span>
              </button>
              <span className="visually-hidden" aria-live="polite">
                {copied ? "Link to this report copied" : ""}
              </span>
              <Link to="/latest" className="arrow-link report__back">
                <Icon name="arrowLeft" size={18} />
                <span>All reports</span>
              </Link>
            </div>
          </aside>

          <div className="report__main">

            <section className="report__glance" aria-labelledby="glance-title" data-reveal="fade">
              <h2 id="glance-title" className="label">
                Key takeaways
              </h2>
              <ol>
                {highlights.map((h, n) => (
                  <li key={h}>
                    <span className="report__glance-no hand" aria-hidden="true">
                      {n + 1}
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ol>
            </section>

            {film ? (
              <section className="report__film" aria-label="Film" data-reveal="fade">
                <h2 className="label">Official video documentation</h2>
                <VideoPlayer src={film.src} poster={film.poster} title={film.title} duration={film.duration} w={film.w} h={film.h} caption={film.title} />
              </section>
            ) : null}

            {sections.map((sec, n) => {
              const id = slug(sec.heading);
              const imgs = sec.images ?? [];
              return (
                <section key={id} id={id} tabIndex={-1} className="report__section" aria-labelledby={`${id}-h`}>
                  <div className="report__section-head">
                    <span className="report__section-no tabular" aria-hidden="true">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <h2 id={`${id}-h`} className="report__section-title" data-reveal="lines">
                      {clean(sec.heading)}
                    </h2>
                  </div>
                  <p className="body report__text" data-reveal="fade">
                    {sec.text}
                  </p>
                  {imgs.length ? <PhotoSet srcs={imgs} caption={clean(sec.heading)} onOpen={(src) => setOpen(at(src))} /> : null}
                </section>
              );
            })}

            {gallery.length ? (
              <section id="photo-documentation" tabIndex={-1} className="report__section" aria-labelledby="photo-documentation-h">
                <div className="report__section-head">
                  <span className="report__section-no tabular" aria-hidden="true">
                    {String(sections.length + 1).padStart(2, "0")}
                  </span>
                  <h2 id="photo-documentation-h" className="report__section-title" data-reveal="lines">
                    Photo documentation
                  </h2>
                </div>
                <PhotoSet srcs={gallery} caption={story.shortTitle} onOpen={(src) => setOpen(at(src))} />
              </section>
            ) : null}

            <footer className="report__sign" data-reveal="fade">
              <Stamp lines={["Purple Hope Women Empowerment Initiative", "Official", "report"]} tone="violet" rotate={-8} size={112} />
              <p>
                <span className="hand report__sign-line">Purple Hope Women Empowerment Initiative Nigeria</span>
                <span className="label">
                  Report No. {numberOf(story)} · {story.date}
                </span>
              </p>
            </footer>
          </div>
        </div>
      </article>

      <section className="next-report on-cover" aria-labelledby="next-title">
        <Link to={`/latest?story=${next.id}`} className="next-report__link">
          <div className="next-report__photo" aria-hidden="true">
            <Photo src={next.leadImage} alt="" reveal={false} focus="50% 30%" sizes="100vw" />
          </div>
          <div className="wrap next-report__inner">
            <p className="label next-report__label">Next report · No. {numberOf(next)}</p>
            <h2 id="next-title" className="next-report__title" data-reveal="lines">
              {next.shortTitle}
            </h2>
            <span className="next-report__cta">
              <span>Read it</span>
              <Icon name="arrow" size={22} />
            </span>
          </div>
        </Link>
      </section>

      <section className="section on-paper register register--more" aria-labelledby="more-title">
        <div className="wrap">
          <div className="register__head">
            <h2 id="more-title" className="h2" data-reveal="lines">
              More from the register
            </h2>
            <Link to="/latest" className="arrow-link" data-reveal="fade">
              <span>All reports</span>
              <Icon name="arrow" size={18} />
            </Link>
          </div>
          <RegisterList items={stories.filter((s) => s.id !== next.id)} exclude={story.id} />
        </div>
      </section>

      <CtaBand
        title="Help fund the next report."
        body="Field work like this is made possible by partners and donors. Your gift keeps the chapters meeting every week."
        primary={{ label: "Donate", href: "/donate" }}
        secondary={{ label: "Volunteer", href: "/volunteer" }}
      />

      <Lightbox items={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}

/** A section's photographs: an odd count opens on one wide frame, then pairs. */
function PhotoSet({ srcs, caption, onOpen }: { srcs: readonly string[]; caption: string; onOpen: (src: string) => void }) {
  const odd = srcs.length % 2 === 1;
  return (
    <figure className="photo-set">
      <ul className={`photo-set__grid ${odd ? "is-odd" : ""}`} data-reveal="stagger">
        {srcs.map((src, n) => {
          const wide = odd && n === 0;
          const tall = media(src).h > media(src).w;
          return (
            <li key={src} className={wide ? "is-wide" : ""}>
              <button type="button" className="photo-set__btn" onClick={() => onOpen(src)} aria-label={`Enlarge photo ${n + 1} of ${srcs.length}: ${caption}`}>
                <Photo src={src} alt="" ratio={wide ? "16/9" : tall ? "4/5" : "4/3"} reveal={false} sizes={wide ? "(max-width: 1000px) 92vw, 760px" : "(max-width: 1000px) 46vw, 380px"} />
                <span className="photo-set__zoom" aria-hidden="true">
                  <Icon name="expand" size={16} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <figcaption className="photo-set__cap">
        <span className="label">
          {srcs.length} {srcs.length === 1 ? "photograph" : "photographs"}
        </span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
