import { useCallback, useEffect, useRef } from "react";
import { media } from "../content/media";
import { Icon } from "./Icon";
import { gsap, lockScroll, prefersReduced } from "../motion/engine";

export type LightboxItem = { src: string; alt: string; caption?: string };

/** Full-screen photo viewer: arrows, swipe, Escape, focus kept inside. */
export function Lightbox({ items, index, onClose, onIndex }: { items: LightboxItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const open = index !== null;
  const item = open ? items[index] : null;
  const go = useCallback((d: number) => index !== null && onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLButtonElement>(".lightbox__close")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, go, onClose]);

  useEffect(() => {
    if (!open || prefersReduced() || !imgRef.current) return;
    gsap.fromTo(imgRef.current, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "expo.out" });
  }, [index, open]);

  const touch = useRef<number | null>(null);
  if (!item) return null;
  const m = media(item.src);
  return (
    <div
      className="lightbox"
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <button type="button" className="lightbox__scrim" onClick={onClose} aria-label="Close viewer" tabIndex={-1} />
      <figure className="lightbox__figure">
        <img ref={imgRef} src={m.src} alt={item.alt} width={m.w} height={m.h} />
        <figcaption className="lightbox__caption">
          <span>{item.caption || item.alt}</span>
          <span className="tabular">
            {index! + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
      <button type="button" className="lightbox__close tool-btn" onClick={onClose} aria-label="Close viewer">
        <Icon name="close" />
      </button>
      {items.length > 1 ? (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev tool-btn" onClick={() => go(-1)} aria-label="Previous image">
            <Icon name="chevronLeft" />
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next tool-btn" onClick={() => go(1)} aria-label="Next image">
            <Icon name="chevronRight" />
          </button>
        </>
      ) : null}
    </div>
  );
}
