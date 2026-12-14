import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav, org } from "../../content/site";
import { Logo } from "../Logo";
import { Icon } from "../Icon";
import { gsap, lockScroll, prefersReduced } from "../../motion/engine";
import { useTheme } from "./theme";

export function Header({ onSearch }: { onSearch: () => void }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const sheetRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 320 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropOpen(false);
  }, [pathname]);

  // Mobile sheet: open and close with a staggered sweep of links.
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    lockScroll(menuOpen);
    if (prefersReduced()) {
      sheet.style.visibility = menuOpen ? "visible" : "hidden";
      return;
    }
    const links = sheet.querySelectorAll(".sheet__big, .sheet__sub, .sheet__foot");
    if (menuOpen) {
      gsap.set(sheet, { visibility: "visible" });
      gsap.fromTo(sheet, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "expo.inOut" });
      gsap.fromTo(links, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out", stagger: 0.035, delay: 0.25 });
    } else {
      gsap.to(sheet, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.45,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(sheet, { visibility: "hidden" });
        },
      });
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const whoWeAre = nav.primary[0];
  const rest = nav.primary.slice(1);
  const isWho = pathname.startsWith("/who-we-are");

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${hidden && !menuOpen ? "is-hidden" : ""} ${menuOpen ? "is-menu" : ""}`}>
        <div className="site-header__bar wrap">
          <Logo onDark={!scrolled || menuOpen} />

          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__list">
              <li
                className={`site-nav__item has-drop ${dropOpen ? "is-open" : ""}`}
                onMouseEnter={() => setDropOpen(true)}
                onMouseLeave={() => setDropOpen(false)}
              >
                <Link to={whoWeAre.href} className={`site-nav__link ${isWho ? "is-active" : ""}`}>
                  {whoWeAre.label}
                </Link>
                <button
                  type="button"
                  className="site-nav__caret"
                  aria-expanded={dropOpen}
                  aria-controls="drop-who"
                  aria-label={`${whoWeAre.label} pages`}
                  onClick={() => setDropOpen((v) => !v)}
                >
                  <Icon name="chevronDown" size={16} />
                </button>
                <div className="drop" id="drop-who" hidden={!dropOpen}>
                  <ul className="drop__list">
                    {"children" in whoWeAre &&
                      whoWeAre.children.map((c) => (
                        <li key={c.href}>
                          <NavLink to={c.href} className="drop__link">
                            {c.label}
                          </NavLink>
                        </li>
                      ))}
                  </ul>
                </div>
              </li>
              {rest.map((l) => (
                <li className="site-nav__item" key={l.href}>
                  <NavLink to={l.href} className="site-nav__link">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__tools">
            <NavLink to={nav.utility.href} className="site-nav__link site-header__contact">
              {nav.utility.label}
            </NavLink>
            <button type="button" className="tool-btn tool-btn--wide" onClick={onSearch} aria-label="Search the site">
              <Icon name="search" />
            </button>
            <button
              type="button"
              className="tool-btn tool-btn--wide"
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
            <Link to={nav.cta.href} className="btn btn--gold btn--sm site-header__donate">
              <span className="btn__label">{nav.cta.label}</span>
            </Link>
            <button
              type="button"
              className="tool-btn menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-sheet"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>

      <div className="sheet on-cover" id="site-sheet" ref={sheetRef} aria-hidden={!menuOpen} style={{ visibility: "hidden" }}>
        <nav className="sheet__inner wrap" aria-label="Mobile">
          <ul className="sheet__list">
            {nav.primary.map((l) => (
              <li key={l.href}>
                <NavLink to={l.href} className="sheet__big" tabIndex={menuOpen ? 0 : -1}>
                  {l.label}
                </NavLink>
                {"children" in l ? (
                  <ul className="sheet__subs">
                    {l.children.map((c) => (
                      <li key={c.href}>
                        <NavLink to={c.href} className="sheet__sub" tabIndex={menuOpen ? 0 : -1}>
                          {c.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            <li>
              <NavLink to={nav.utility.href} className="sheet__big" tabIndex={menuOpen ? 0 : -1}>
                {nav.utility.label}
              </NavLink>
            </li>
          </ul>
          <div className="sheet__foot">
            <Link to={nav.cta.href} className="btn btn--gold btn--lg" tabIndex={menuOpen ? 0 : -1}>
              <span className="btn__label">{nav.cta.label}</span>
              <span className="btn__icon" aria-hidden="true">
                <Icon name="arrow" size={18} />
              </span>
            </Link>
            <div className="sheet__tools">
              <button
                type="button"
                className="btn btn--ghost btn--md"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false);
                  onSearch();
                }}
              >
                <span className="btn__label">Search</span>
                <span className="btn__icon" aria-hidden="true">
                  <Icon name="search" size={18} />
                </span>
              </button>
              <button type="button" className="btn btn--ghost btn--md" tabIndex={menuOpen ? 0 : -1} onClick={toggle}>
                <span className="btn__label">{theme === "dark" ? "Light mode" : "Dark mode"}</span>
                <span className="btn__icon" aria-hidden="true">
                  <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
                </span>
              </button>
            </div>
            <a href={`mailto:${org.email}`} className="sheet__contact" tabIndex={menuOpen ? 0 : -1}>
              {org.email}
            </a>
            <a href={`tel:${org.phoneIntl.replace(/\s/g, "")}`} className="sheet__contact" tabIndex={menuOpen ? 0 : -1}>
              {org.phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
