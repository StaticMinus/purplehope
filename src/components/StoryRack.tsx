import { Link } from "react-router-dom";
import { stories } from "../content/news";
import { Photo } from "./Photo";
import { Icon } from "./Icon";

/** Field reports in a horizontal rack. Wide screens pin the section and slide the track with the scroll;
 *  narrow screens get a native swipe row with snap points. */
export function StoryRack({ children }: { children?: React.ReactNode }) {
  return (
    <section className="rack on-cover" data-hrack aria-labelledby="rack-title">
      <div className="rack__inner">
        <div className="rack__track" data-hrack-track>
          <div className="rack__intro">{children}</div>
          {stories.map((s, i) => (
            <article className="rack__card" key={s.id} data-hrack-card>
              <Link to={`/latest?story=${s.id}`} className="rack__link">
                <Photo src={s.leadImage} alt="" ratio="4/3" reveal={false} sizes="(max-width: 760px) 82vw, 420px" />
                <div className="rack__meta">
                  <span className="tag tag--gold">{s.categoryLabel}</span>
                  <span className="rack__date">{s.date}</span>
                </div>
                <h3 className="rack__title h3">{s.shortTitle}</h3>
                <span className="rack__more">
                  Read report <Icon name="arrow" size={18} />
                </span>
                <span className="rack__no tabular" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            </article>
          ))}
          <Link to="/latest" className="rack__all">
            <span className="h3">All field reports</span>
            <Icon name="arrow" size={28} />
          </Link>
        </div>
      </div>
    </section>
  );
}
