import { Link } from "react-router-dom";
import { videos as videoPage } from "../../content/site";
import { videos } from "../../content/media";
import { stories } from "../../content/news";
import { PageHero } from "../../components/PageHero";
import { VideoPlayer } from "../../components/VideoPlayer";
import { Icon } from "../../components/Icon";
import { usePageTitle } from "../../usePageTitle";
import { WwdNav, WwdPager, wwdCrumbs } from "./shared";

const films = [videos.shfTour, videos.resourceMobilization, videos.scholarsSpeech];

export default function Videos() {
  usePageTitle("Videos", "Field films from the Purple Hope chapters, the Young Scholars and partner visits.");
  return (
    <>
      <PageHero title={videoPage.title} lede="Field films from the chapters, the Young Scholars and partner visits." crumbs={wwdCrumbs("Videos")} />
      <WwdNav />
      <section className="section on-paper" aria-label="Video library">
        <div className="wrap films">
          {films.map((f, n) => {
            const story = stories.find((s) => s.id === f.story)!;
            return (
              <article key={f.src} className={`film-row ${f.h > f.w ? "film-row--portrait" : ""}`}>
                <VideoPlayer src={f.src} poster={f.poster} title={f.title} duration={f.duration} w={f.w} h={f.h} />
                <div className="film-row__text">
                  <span className="label">
                    {story.categoryLabel} · {story.date}
                  </span>
                  <h2 className="h3" data-reveal="lines">
                    {f.title}
                  </h2>
                  <p className="body" data-reveal="fade">
                    {story.standfirst}
                  </p>
                  <Link to={`/latest?story=${story.id}`} className="arrow-link">
                    <span>Read the report</span>
                    <Icon name="arrow" size={18} />
                  </Link>
                </div>
                <span className="film-row__no hand" aria-hidden="true">
                  {n + 1}
                </span>
              </article>
            );
          })}
        </div>
      </section>
      <WwdPager href="/what-we-do/videos" />
    </>
  );
}
