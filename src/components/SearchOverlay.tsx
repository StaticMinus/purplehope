import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { searchIndex, popularSearches } from "../content/site";
import { stories } from "../content/news";
import { Icon } from "./Icon";
import { gsap, lockScroll, prefersReduced } from "../motion/engine";

export type SearchEntry = { title: string; href: string; section: string; keywords: string };

/** Every page plus every field report, searchable by title, section and keywords. */
export const fullIndex: SearchEntry[] = [
  ...searchIndex,
  ...stories.map((s) => ({
    title: s.title,
    href: `/latest?story=${s.id}`,
    section: "Latest",
    keywords: `${s.categoryLabel} ${s.standfirst} ${s.date}`.toLowerCase(),
  })),
];

export function searchSite(q: string) {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return fullIndex
    .map((e) => {
      const hay = `${e.title} ${e.section} ${e.keywords}`.toLowerCase();
      const score = terms.reduce((s, t) => s + (e.title.toLowerCase().includes(t) ? 3 : hay.includes(t) ? 1 : -99), 0);
      return { e, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.e);
}

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const results = useMemo(() => searchSite(q).slice(0, 8), [q]);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    lockScroll(open);
    if (open) {
      el.hidden = false;
      setQ("");
      window.setTimeout(() => inputRef.current?.focus(), 30);
      if (!prefersReduced()) {
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 });
        gsap.fromTo(el.querySelector(".search__box"), { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out" });
      }
    } else if (!el.hidden) {
      if (prefersReduced()) el.hidden = true;
      else gsap.to(el, { autoAlpha: 0, duration: 0.2, onComplete: () => void (el.hidden = true) });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div className="search" ref={panelRef} hidden role="dialog" aria-modal="true" aria-label="Search">
      <button type="button" className="search__scrim" aria-label="Close search" onClick={onClose} tabIndex={-1} />
      <div className="search__box wrap">
        <form
          className="search__form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
            navigate(`/search?q=${encodeURIComponent(q)}`);
          }}
        >
          <Icon name="search" size={24} />
          <label htmlFor="site-search" className="visually-hidden">
            Search the website
          </label>
          <input
            id="site-search"
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the site…"
            autoComplete="off"
            type="search"
          />
          <button type="button" className="tool-btn" onClick={onClose} aria-label="Close search">
            <Icon name="close" />
          </button>
        </form>
        {q ? (
          <ul className="search__results" aria-live="polite">
            {results.length ? (
              results.map((r) => (
                <li key={r.href}>
                  <Link to={r.href} className="search__result" onClick={onClose}>
                    <span className="label">{r.section}</span>
                    <span className="search__title">{r.title}</span>
                    <Icon name="arrow" />
                  </Link>
                </li>
              ))
            ) : (
              <li className="search__empty">No page matches “{q}”. Try “donate”, “programs” or “leadership”.</li>
            )}
          </ul>
        ) : (
          <div className="search__popular">
            <span className="label">Popular:</span>
            {popularSearches.map((p) => (
              <button key={p} type="button" className="chip" onClick={() => setQ(p)}>
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
