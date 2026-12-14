import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { popularSearches } from "../content/site";
import { searchSite } from "../components/SearchOverlay";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { usePageTitle } from "../usePageTitle";

export default function Search() {
  usePageTitle("Search", "Search across every page of the website.");
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  useEffect(() => setQ(params.get("q") ?? ""), [params]);
  const results = q.trim() ? searchSite(q) : [];
  return (
    <>
      <PageHero title="Find your way." lede="Search across every page of the website." crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <section className="section on-paper" aria-label="Search the website">
        <div className="wrap search-page">
          <form
            role="search"
            className="search-page__form"
            onSubmit={(e) => {
              e.preventDefault();
              setParams(q ? { q } : {});
            }}
          >
            <label htmlFor="search-page-input" className="visually-hidden">
              Search the website
            </label>
            <Icon name="search" size={24} />
            <input id="search-page-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “donate”, “programs”, “leadership”…" autoComplete="off" />
            <button type="submit" className="btn btn--ink btn--md">
              <span className="btn__label">Search</span>
              <span className="btn__icon search-page__go" aria-hidden="true">
                <Icon name="arrow" size={18} />
              </span>
            </button>
          </form>
          {q.trim() ? (
            <>
              <p className="search-page__count" aria-live="polite">
                {results.length ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${q}”` : `No page matches “${q}”. Try “donate”, “programs” or “leadership”.`}
              </p>
              <ul className="search-page__results">
                {results.map((r) => (
                  <li key={r.href}>
                    <Link to={r.href} className="search__result">
                      <span className="label">{r.section}</span>
                      <span className="search__title">{r.title}</span>
                      <Icon name="arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <div className="search__popular search-page__popular">
            <span className="label">Popular:</span>
            {popularSearches.map((p) => (
              <button key={p} type="button" className="chip" onClick={() => setParams({ q: p })}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
