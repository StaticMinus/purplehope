import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Pin = { id: string; x: number; y: number };
type States = Record<string, { d: string }>;
/* The state outlines (80 KB) load on demand, so they stay out of the first page load. */
let cache: States | null = null;
/* Label placement around each pin, so the south-east cluster stays legible: [dx, dy, anchor] */
const labelAt: Record<string, [number, number, "start" | "middle" | "end"]> = {
  Lagos: [0, -30, "middle"],
  Enugu: [-4, -22, "end"],
  Ebonyi: [20, -4, "start"],
  Imo: [-20, 10, "end"],
  Abia: [18, 30, "start"],
};

/** Nigeria by state. Chapter states are inked violet; the headquarters state carries a gold pin. */
export function NigeriaMap({ chapters, hq, active, className = "" }: { chapters: readonly string[]; hq?: string; active?: string | null; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const [pins, setPins] = useState<Pin[]>([]);
  const [states, setStates] = useState<States | null>(cache);
  useEffect(() => {
    if (cache) return;
    let live = true;
    import("../content/nigeria-map.json").then((m) => {
      cache = m.default.states as States;
      if (live) setStates(cache);
    });
    return () => {
      live = false;
    };
  }, []);
  useLayoutEffect(() => {
    const root = svg.current;
    if (!root) return;
    const next: Pin[] = [];
    chapters.forEach((id) => {
      const p = root.querySelector<SVGPathElement>(`[data-state="${id}"]`);
      if (!p) return;
      const b = p.getBBox();
      next.push({ id, x: b.x + b.width / 2, y: b.y + b.height / 2 });
    });
    setPins(next);
  }, [chapters, states]);

  return (
    <svg ref={svg} className={`nmap ${className}`} viewBox="0 0 1000 809" role="img" aria-label={`Map of Nigeria. Chapters in ${chapters.join(", ")}.`}>
      <g className="nmap__states">
        {Object.entries(states ?? {}).map(([name, s]) => {
          const isChapter = chapters.includes(name);
          return (
            <path
              key={name}
              d={s.d}
              data-state={name}
              className={`nmap__state ${isChapter ? "is-chapter" : ""} ${active === name ? "is-active" : ""}`}
            />
          );
        })}
      </g>
      <g className="nmap__pins" aria-hidden="true">
        {pins.map((p) => (
          <g key={p.id} transform={`translate(${p.x} ${p.y})`} className={`nmap__pin ${p.id === hq ? "is-hq" : ""} ${active === p.id ? "is-active" : ""}`}>
            <circle r={p.id === hq ? 16 : 10} className="nmap__dot" />
            {p.id === hq ? <circle r={30} className="nmap__halo" /> : null}
            <text x={(labelAt[p.id] ?? [0, -20])[0]} y={(labelAt[p.id] ?? [0, -20])[1]} textAnchor={(labelAt[p.id] ?? [0, 0, "middle"])[2]} className="nmap__label">
              {p.id}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
