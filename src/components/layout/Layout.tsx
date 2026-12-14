import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SearchOverlay } from "../SearchOverlay";
import { gsap, initMotion, prefersReduced, scrollToTarget, setArrivalDelay, startSmoothScroll, ScrollTrigger } from "../../motion/engine";

export function Layout() {
  const location = useLocation();
  const pageRef = useRef<HTMLDivElement>(null);
  const turnRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  // Every page arrival: jump to the top (or the hash), turn the page, start the page's motion.
  useLayoutEffect(() => {
    startSmoothScroll();
    const main = pageRef.current;
    const turn = turnRef.current;
    if (!main) return;
    const isFirst = first.current;
    first.current = false;

    if (!location.hash) scrollToTarget(0, true);

    const reduced = prefersReduced();
    if (turn && !reduced && !isFirst) {
      setArrivalDelay(0.4);
      gsap.killTweensOf(turn);
      gsap.fromTo(
        turn,
        { clipPath: "inset(0% 0% 0% 0%)", visibility: "visible" },
        { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "expo.inOut", delay: 0.06, onComplete: () => void gsap.set(turn, { visibility: "hidden" }) }
      );
      gsap.fromTo(turn.querySelector("img"), { y: 0, autoAlpha: 1 }, { y: -40, autoAlpha: 0, duration: 0.45, ease: "power2.in" });
    } else {
      setArrivalDelay(isFirst && !reduced ? 0.1 : 0);
    }

    const cleanup = initMotion(main);
    let hashTimer = 0;
    if (location.hash) {
      hashTimer = window.setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (el) scrollToTarget(el);
      }, 450);
    }
    return () => {
      window.clearTimeout(hashTimer);
      cleanup();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [location.pathname, location.search, location.hash]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header onSearch={openSearch} />
      <div className="page" ref={pageRef}>
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </div>
      <SearchOverlay open={searchOpen} onClose={closeSearch} />
      <div className="page-turn" ref={turnRef} aria-hidden="true">
        <img src="/brand/logo-white.webp" alt="" width={64} height={77} />
      </div>
    </>
  );
}
