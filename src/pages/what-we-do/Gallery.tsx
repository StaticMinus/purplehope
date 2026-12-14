import { useMemo, useState } from "react";
import { gallery, galleryItems } from "../../content/site";
import { fieldPhotos } from "../../content/news";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { Lightbox } from "../../components/Lightbox";
import { usePageTitle } from "../../usePageTitle";
import { WwdNav, WwdPager, wwdCrumbs } from "./shared";

type Item = { src: string; label: string; category: string };
const FIELD = "Field reports";
const all: Item[] = [
  ...galleryItems.map((g) => ({ src: g.src, label: g.label, category: g.category })),
  ...fieldPhotos.map((f) => ({ src: f.src, label: f.label, category: FIELD })),
];
const filters = [...gallery.filters, FIELD];

export default function Gallery() {
  usePageTitle("Gallery", "Field photography from the Purple Hope chapters, the Young Scholars and partner visits.");
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(() => (filter === "All" ? all : all.filter((i) => i.category === filter)), [filter]);
  return (
    <>
      <PageHero title={gallery.title} crumbs={wwdCrumbs("Gallery")} lede={`${all.length} photographs from the chapters, the Young Scholars and partner visits.`} />
      <WwdNav />
      <section className="section on-paper" aria-label="Photographs">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter photographs">
            {filters.map((f) => {
              const count = f === "All" ? all.length : all.filter((i) => i.category === f).length;
              return (
                <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f} <span className="filters__count tabular">{count}</span>
                </button>
              );
            })}
          </div>
          <ul className="masonry" key={filter}>
            {items.map((g, n) => (
              <li key={g.src} className="masonry__item">
                <button type="button" className="masonry__btn" onClick={() => setOpen(n)} aria-label={`View photo: ${g.label}`}>
                  <Photo src={g.src} alt={g.label} reveal={n < 12 ? "clip" : "fade"} sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 25vw" />
                  <span className="masonry__label">
                    <span className="label">{g.category}</span>
                    {g.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Lightbox items={items.map((g) => ({ src: g.src, alt: g.label, caption: `${g.label} · ${g.category}` }))} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
      <WwdPager href="/what-we-do/gallery" />
    </>
  );
}
