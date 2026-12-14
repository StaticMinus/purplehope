import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { gsap, prefersReduced } from "../motion/engine";

type Voice = { quote: string; name: string; role: string };

/** One voice at a time, set large. Arrows, dots and arrow keys move between them. */
export function VoiceCarousel({ items }: { items: readonly Voice[] }) {
  const [i, setI] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = quoteRef.current;
    if (!el || prefersReduced()) return;
    gsap.fromTo(el.querySelectorAll(".voice__line, .voice__by"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.06 });
  }, [i]);

  const v = items[i];
  return (
    <div
      className="voices"
      role="region"
      aria-roledescription="carousel"
      aria-label="Community voices"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="voices__stage" ref={quoteRef} aria-live="polite">
        <figure className="voice" key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
          <Icon name="quote" size={40} className="voice__mark" />
          <blockquote className="voice__line">{v.quote}</blockquote>
          <figcaption className="voice__by">
            <span className="hand voice__name">{v.name}</span>
            <span className="voice__role">{v.role}</span>
          </figcaption>
        </figure>
      </div>
      <div className="voices__controls">
        <button type="button" className="tool-btn voices__btn" onClick={() => go(-1)} aria-label="Previous voice">
          <Icon name="arrowLeft" />
        </button>
        <ol className="voices__dots">
          {items.map((_, n) => (
            <li key={n}>
              <button type="button" className={`voices__dot ${n === i ? "is-active" : ""}`} aria-label={`Voice ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} />
            </li>
          ))}
        </ol>
        <button type="button" className="tool-btn voices__btn" onClick={() => go(1)} aria-label="Next voice">
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
