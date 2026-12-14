/* Purple Hope motion engine.
   Pages describe motion with data attributes; this file performs it.

     data-reveal="lines"     headline lines rise out of a mask
     data-reveal="words"     words ink in as the paragraph scrolls through
     data-reveal="fade"      block rises and fades in
     data-reveal="clip"      photograph uncovered from below while it settles
     data-reveal="mount"     photograph pasted into the passbook: tilts and settles
     data-reveal="rule"      a ruled line draws across, left to right
     data-reveal="stamp"     a rubber stamp thuds onto the page
     data-reveal="stagger"   direct children enter one after another (capped)
     data-delay="0.2"        extra delay in seconds
     data-parallax="0.15"    drift against the scroll (-1..1)
     data-count="550"        number counts up on entry (data-suffix, data-prefix)
     data-weeks              children [data-week] light up with the scroll
     data-hrack              pinned horizontal rack; child [data-hrack-track]
     data-draw               SVG paths inside draw with the scroll
     data-magnetic           button leans toward the pointer

   Content is always visible by default: start states are set by GSAP at
   init, before paint, and never by CSS. With prefers-reduced-motion nothing
   moves; numbers show their final value and Lenis is not started. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ overwrite: "auto" });
ScrollTrigger.config({ ignoreMobileResize: true });

const qa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

export const prefersReduced = () =>
  typeof window !== "undefined" &&
  (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    // Dev only: add ?still to a URL to preview the reduced-motion page.
    (import.meta.env.DEV && new URLSearchParams(window.location.search).has("still")));

/* ---------- Smooth scroll (one instance for the whole app) ---------- */
let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || prefersReduced()) return lenis;
  lenis = new Lenis({ lerp: 0.12, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  if (import.meta.env.DEV) (window as unknown as { __lenis: Lenis }).__lenis = lenis;
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function scrollToTarget(target: number | string | HTMLElement, immediate = false) {
  if (lenis) {
    lenis.scrollTo(target as never, { offset: typeof target === "number" ? 0 : -88, immediate, force: true });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: immediate || prefersReduced() ? "auto" : "smooth", block: "start" });
  }
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/* ---------- Helpers ---------- */
const onScreen = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.95;
const num = (el: Element, attr: string, fallback = 0) => {
  const v = parseFloat(el.getAttribute(attr) || "");
  return Number.isFinite(v) ? v : fallback;
};

/** Delay for elements already on screen when the page arrives, so they wait for the page-turn. */
let arrivalDelay = 0;
export function setArrivalDelay(seconds: number) {
  arrivalDelay = seconds;
}
const delayFor = (el: Element) => num(el, "data-delay") + (onScreen(el) ? arrivalDelay : 0);

/* ---------- Reveals ---------- */
function revealLines(el: HTMLElement) {
  const delay = delayFor(el);
  SplitText.create(el, {
    type: "lines",
    mask: "lines",
    linesClass: "split-line",
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 112,
        rotate: 1.2,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.09,
        delay,
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    },
  });
}

function revealWords(el: HTMLElement) {
  const split = SplitText.create(el, { type: "words", wordsClass: "split-word" });
  gsap.fromTo(
    split.words,
    { opacity: 0.16 },
    {
      opacity: 1,
      ease: "none",
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
    }
  );
}

function revealFade(el: HTMLElement) {
  gsap.from(el, {
    autoAlpha: 0,
    y: 28,
    duration: 0.95,
    ease: "power3.out",
    delay: delayFor(el),
    scrollTrigger: { trigger: el, start: "top 92%", once: true },
  });
}

function revealStagger(el: HTMLElement) {
  const kids = Array.from(el.children) as HTMLElement[];
  if (!kids.length) return;
  const each = Math.min(0.09, 0.6 / kids.length);
  gsap.from(kids, {
    autoAlpha: 0,
    y: 32,
    duration: 0.9,
    ease: "power3.out",
    stagger: each,
    delay: delayFor(el),
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
  });
}

function revealClip(el: HTMLElement) {
  const delay = delayFor(el);
  const inner = el.querySelector("img,video");
  const st = { trigger: el, start: "top 90%", once: true };
  gsap.fromTo(
    el,
    { clipPath: "inset(100% 0% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "expo.out", delay, scrollTrigger: st, clearProps: "clipPath" }
  );
  if (inner) gsap.fromTo(inner, { scale: 1.22 }, { scale: 1, duration: 1.7, ease: "expo.out", delay, scrollTrigger: st });
}

function revealMount(el: HTMLElement) {
  const tilt = num(el, "data-tilt", -2.5);
  gsap.fromTo(
    el,
    { autoAlpha: 0, y: 60, rotate: tilt * 3, scale: 0.94 },
    {
      autoAlpha: 1,
      y: 0,
      rotate: tilt,
      scale: 1,
      duration: 1.2,
      ease: "expo.out",
      delay: delayFor(el),
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    }
  );
}

function revealRule(el: HTMLElement) {
  gsap.fromTo(
    el,
    { scaleX: 0, transformOrigin: "0% 50%" },
    {
      scaleX: 1,
      duration: 1.3,
      ease: "expo.inOut",
      delay: delayFor(el),
      scrollTrigger: { trigger: el, start: "top 94%", once: true },
    }
  );
}

/* The signature: a rubber stamp thuds down, overshoots its ink, and nudges the paper it lands on. */
function revealStamp(el: HTMLElement) {
  const rot = num(el, "data-rotate", -8);
  const target = el.closest<HTMLElement>("[data-stamp-surface]");
  const tl = gsap.timeline({
    delay: delayFor(el) + 0.15,
    scrollTrigger: { trigger: el, start: "top 85%", once: true },
  });
  tl.fromTo(
    el,
    { autoAlpha: 0, scale: 1.9, rotate: rot - 14, filter: "blur(3px)" },
    { autoAlpha: 1, scale: 1, rotate: rot, filter: "blur(0px)", duration: 0.42, ease: "power4.in" }
  );
  tl.to(el, { scale: 1.035, duration: 0.07, ease: "power1.out" });
  tl.to(el, { scale: 1, duration: 0.35, ease: "elastic.out(1, 0.6)" });
  if (target) {
    tl.fromTo(target, { y: 0 }, { y: 3, duration: 0.07, ease: "power2.out", yoyo: true, repeat: 1 }, 0.4);
  }
}

/* ---------- Numbers ---------- */
function count(el: HTMLElement) {
  const end = num(el, "data-count");
  const prefix = el.getAttribute("data-prefix") || "";
  const suffix = el.getAttribute("data-suffix") || "";
  const fmt = (v: number) => prefix + Math.round(v).toLocaleString("en-NG") + suffix;
  const state = { v: 0 };
  el.textContent = fmt(0);
  gsap.to(state, {
    v: end,
    duration: Math.min(2.2, 0.9 + end / 600),
    ease: "power2.out",
    delay: delayFor(el),
    scrollTrigger: { trigger: el, start: "top 90%", once: true },
    onUpdate: () => {
      el.textContent = fmt(state.v);
    },
    onComplete: () => {
      el.textContent = fmt(end);
    },
  });
}

/* ---------- Parallax ---------- */
function parallax(el: HTMLElement) {
  const speed = num(el, "data-parallax");
  const span = () => speed * Math.min(window.innerHeight, 900) * 0.35;
  gsap.fromTo(
    el,
    { y: () => span() },
    {
      y: () => -span(),
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    }
  );
}

/* ---------- Weekly rhythm: weeks light one after another as the row scrolls through ---------- */
function weeks(el: HTMLElement) {
  const cells = qa("[data-week]", el);
  if (!cells.length) return;
  gsap.set(cells, { "--lit": 0 });
  gsap.to(cells, {
    "--lit": 1,
    ease: "none",
    stagger: { each: 1 / cells.length, from: "start" },
    scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 40%", scrub: 0.4 },
  });
}

/* ---------- Horizontal rack (wide screens): the section pins and the track slides ---------- */
function hrack(el: HTMLElement, mm: gsap.MatchMedia) {
  const track = el.querySelector<HTMLElement>("[data-hrack-track]");
  if (!track) return;
  mm.add("(min-width: 960px) and (min-height: 640px)", () => {
    el.classList.add("is-pinned");
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    qa("[data-hrack-card]", track).forEach((card) => {
      gsap.from(card, {
        rotate: 3,
        y: 40,
        ease: "none",
        scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "left 55%", scrub: true },
      });
    });
    return () => el.classList.remove("is-pinned");
  });
}

/* ---------- SVG lines that draw with the scroll ---------- */
function draw(el: HTMLElement) {
  qa<SVGPathElement>("path,line,polyline,circle", el).forEach((p) => {
    const len = typeof p.getTotalLength === "function" ? p.getTotalLength() : 0;
    if (!len) return;
    gsap.fromTo(
      p,
      { strokeDasharray: len, strokeDashoffset: len },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.8 },
      }
    );
  });
}

/* ---------- Magnetic buttons (fine pointers only) ---------- */
function magnetic(el: HTMLElement) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
    yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const leave = () => {
    xTo(0);
    yTo(0);
  };
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  return () => {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", leave);
  };
}

/* ---------- Page init ---------- */
export function initMotion(root: HTMLElement) {
  if (prefersReduced()) {
    qa("[data-count]", root).forEach((el) => {
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      el.textContent = prefix + num(el, "data-count").toLocaleString("en-NG") + suffix;
    });
    qa("[data-weeks] [data-week]", root).forEach((c) => c.style.setProperty("--lit", "1"));
    // Still pages keep their composition: mounted photos and stamps sit at their angle.
    qa('[data-reveal="mount"]', root).forEach((el) => gsap.set(el, { rotate: num(el, "data-tilt", -2.5) }));
    qa('[data-reveal="stamp"]', root).forEach((el) => gsap.set(el, { rotate: num(el, "data-rotate", -8) }));
    return () => {};
  }

  const cleanups: Array<() => void> = [];
  const mm = gsap.matchMedia();
  const ctx = gsap.context(() => {
    qa("[data-reveal]", root).forEach((el) => {
      switch (el.getAttribute("data-reveal")) {
        case "lines":
          return revealLines(el);
        case "words":
          return revealWords(el);
        case "clip":
          return revealClip(el);
        case "mount":
          return revealMount(el);
        case "rule":
          return revealRule(el);
        case "stamp":
          return revealStamp(el);
        case "stagger":
          return revealStagger(el);
        default:
          return revealFade(el);
      }
    });
    qa("[data-count]", root).forEach(count);
    qa("[data-parallax]", root).forEach(parallax);
    qa("[data-weeks]", root).forEach(weeks);
    qa("[data-hrack]", root).forEach((el) => hrack(el, mm));
    qa("[data-draw]", root).forEach(draw);
    qa("[data-magnetic]", root).forEach((el) => cleanups.push(magnetic(el)));
  }, root);

  // Images arriving late change heights: re-measure once they land.
  const imgs = qa<HTMLImageElement>("img", root).filter((i) => !i.complete);
  let pending = imgs.length;
  const onImg = () => {
    pending -= 1;
    if (pending <= 0) ScrollTrigger.refresh();
  };
  imgs.forEach((i) => i.addEventListener("load", onImg, { once: true }));
  const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);

  return () => {
    window.clearTimeout(t);
    imgs.forEach((i) => i.removeEventListener("load", onImg));
    cleanups.forEach((fn) => fn());
    mm.revert();
    ctx.revert();
  };
}

export { gsap, ScrollTrigger };
