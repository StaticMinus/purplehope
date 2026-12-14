import { ourStory, brandMark } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { usePageTitle } from "../../usePageTitle";
import { WhoNav, WhoPager, whoCrumbs } from "./shared";

export default function OurStory() {
  usePageTitle("Our Story", ourStory.lede);
  return (
    <>
      <PageHero title={ourStory.title} lede={ourStory.lede} crumbs={whoCrumbs("Our Story")} photo="training-circle" />
      <WhoNav />
      <section className="section on-paper" aria-labelledby="journey-title">
        <div className="wrap story">
          <div className="story__head">
            <h2 id="journey-title" className="h2" data-reveal="lines">
              Five movements, one story.
            </h2>
            <p className="lede" data-reveal="fade">
              From a grassroots circle of women to a five-state association: the milestones that shaped Purple Hope.
            </p>
            <Photo src="women-purple" ratio="4/5" mounted reveal="mount" tilt={-2} className="story__photo" sizes="(max-width: 960px) 70vw, 30vw" />
          </div>
          <ol className="timeline">
            <svg className="timeline__line" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true" data-draw>
              <path d="M1 0 V100" />
            </svg>
            {ourStory.milestones.map((m) => (
              <li key={m.index} className="timeline__item" data-reveal="fade">
                <span className="timeline__dot hand" aria-hidden="true">
                  {m.index}
                </span>
                <h3 className="timeline__title">{m.title}</h3>
                <p className="timeline__body">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section on-paper-2 mark-section" aria-labelledby="symbol-title">
        <div className="wrap mark-section__grid">
          <div className="mark-section__dove" data-reveal="mount" data-tilt="0">
            <img src="/brand/logo-color.webp" alt="The Dove of Hope emblem" width={430} height={515} loading="lazy" />
          </div>
          <div className="split__text">
            <h2 id="symbol-title" className="h2" data-reveal="lines">
              {brandMark.markName}
            </h2>
            <p className="lede" data-reveal="fade">
              {brandMark.markMeaning}
            </p>
          </div>
        </div>
      </section>

      <section className="section on-cover closing-quote" aria-label="Closing words">
        <div className="wrap">
          <blockquote className="closing-quote__text" data-reveal="lines">
            “{ourStory.quote.text}”
          </blockquote>
          <p className="closing-quote__by hand" data-reveal="fade">
            {ourStory.quote.role}
          </p>
        </div>
      </section>
      <WhoPager href="/who-we-are/our-story" />
    </>
  );
}
