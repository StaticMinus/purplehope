import type { CSSProperties } from "react";
import { media, alts } from "../content/media";

type Props = {
  /** media key or /Images/... path */
  src: string;
  alt?: string;
  className?: string;
  /** aspect ratio like "4/5"; defaults to the photo's own */
  ratio?: string;
  /** object-position, e.g. "50% 20%" */
  focus?: string;
  sizes?: string;
  eager?: boolean;
  reveal?: "clip" | "mount" | "fade" | false;
  tilt?: number;
  parallax?: number;
  caption?: React.ReactNode;
  /** mounted like a passbook photo: white border and shadow */
  mounted?: boolean;
  style?: CSSProperties;
  children?: React.ReactNode;
};

export function Photo({
  src,
  alt,
  className = "",
  ratio,
  focus,
  sizes = "(max-width: 760px) 100vw, 50vw",
  eager,
  reveal = "clip",
  tilt,
  parallax,
  caption,
  mounted,
  style,
  children,
}: Props) {
  const m = media(src);
  const key = src.replace(/^\/?(Images|img)\//i, "").replace(/\.(jpe?g|webp|png)$/i, "").toLowerCase();
  const text = alt ?? alts[key] ?? "";
  const img = (
    <img
      src={m.src}
      srcSet={`${m.srcSm} 720w, ${m.src} ${m.w}w`}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={text}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
      style={{ objectPosition: focus }}
      data-parallax={parallax}
    />
  );
  return (
    <figure
      className={`photo ${mounted ? "photo--mounted" : ""} ${className}`}
      style={{ ...(ratio ? { aspectRatio: ratio } : { aspectRatio: `${m.w}/${m.h}` }), ...style }}
      data-reveal={reveal || undefined}
      data-tilt={tilt}
      data-stamp-surface={mounted ? "" : undefined}
    >
      <div className="photo__frame">{img}</div>
      {children}
      {caption ? <figcaption className="photo__caption">{caption}</figcaption> : null}
    </figure>
  );
}
