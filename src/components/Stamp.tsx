/* A rubber stamp. Ink is uneven (SVG turbulence), edges are doubled like a
   real self-inking stamp. Round stamps carry a ring of text; rectangular
   stamps carry one or two lines. */
import { useId } from "react";

type Props = {
  lines: string[];
  shape?: "round" | "rect";
  tone?: "violet" | "olive" | "gold" | "paper";
  rotate?: number;
  size?: number;
  className?: string;
  /** animate with the thud when scrolled into view */
  animate?: boolean;
  label?: string;
};

export function Stamp({ lines, shape = "round", tone = "violet", rotate = -8, size = 168, className = "", animate = true, label }: Props) {
  const id = useId().replace(/:/g, "");
  const ring = lines[0] ?? "";
  const center = lines.slice(1);
  const common = {
    className: `stamp stamp--${tone} stamp--${shape} ${className}`,
    "data-reveal": animate ? "stamp" : undefined,
    "data-rotate": rotate,
    style: { transform: animate ? undefined : `rotate(${rotate}deg)`, width: size },
    role: label ? "img" : undefined,
    "aria-label": label,
    "aria-hidden": label ? undefined : true,
  } as const;

  const ink = (
    <defs>
      <filter id={`ink-${id}`} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.7" result="m" />
        <feComposite in="SourceGraphic" in2="m" operator="in" />
      </filter>
      <path id={`ring-${id}`} d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0" />
    </defs>
  );

  if (shape === "rect") {
    return (
      <span {...common}>
        <svg viewBox="0 0 220 96" width="100%">
          {ink}
          <g filter={`url(#ink-${id})`} fill="none" stroke="currentColor">
            <rect x="4" y="4" width="212" height="88" rx="10" strokeWidth="5" />
            <rect x="13" y="13" width="194" height="70" rx="6" strokeWidth="1.6" />
            <text x="110" y={lines.length > 1 ? 47 : 58} textAnchor="middle" className="stamp__big" fill="currentColor" stroke="none">
              {lines[0]}
            </text>
            {lines[1] ? (
              <text x="110" y="70" textAnchor="middle" className="stamp__small" fill="currentColor" stroke="none">
                {lines[1]}
              </text>
            ) : null}
          </g>
        </svg>
      </span>
    );
  }

  return (
    <span {...common}>
      <svg viewBox="0 0 200 200" width="100%">
        {ink}
        <g filter={`url(#ink-${id})`} fill="none" stroke="currentColor">
          <circle cx="100" cy="100" r="94" strokeWidth="5" />
          <circle cx="100" cy="100" r="84" strokeWidth="1.6" />
          <circle cx="100" cy="100" r="52" strokeWidth="1.6" />
          <text className="stamp__ring" fill="currentColor" stroke="none">
            <textPath href={`#ring-${id}`} startOffset="0" textLength={432} lengthAdjust="spacing">
              {`${ring} • `}
            </textPath>
          </text>
          {center.map((t, i) => (
            <text
              key={t}
              x="100"
              y={100 + (i - (center.length - 1) / 2) * 22 + 7}
              textAnchor="middle"
              className={i === 0 ? "stamp__big" : "stamp__small"}
              fill="currentColor"
              stroke="none"
            >
              {t}
            </text>
          ))}
        </g>
      </svg>
    </span>
  );
}
