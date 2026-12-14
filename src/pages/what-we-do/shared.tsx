import { whatWeDo } from "../../content/site";
import { SectionNav, PageTurn } from "../../components/PageBits";

export const wwdPages = [{ href: "/what-we-do", label: "Overview" }, ...whatWeDo.pages.map((p) => ({ href: p.href, label: p.title }))];
export const wwdCrumbs = (label?: string, extra?: { label: string; href: string }) => {
  const base = [{ label: "Home", href: "/" }];
  if (!label) return [...base, { label: "What We Do" }];
  return [...base, { label: "What We Do", href: "/what-we-do" }, ...(extra ? [extra] : []), { label }];
};

export function WwdNav() {
  return <SectionNav label="What We Do pages" items={wwdPages} />;
}

export function WwdPager({ href }: { href: string }) {
  const i = wwdPages.findIndex((p) => p.href === href);
  const prev = i > 0 ? wwdPages[i - 1] : undefined;
  const next = i >= 0 && i < wwdPages.length - 1 ? wwdPages[i + 1] : { href: "/latest", label: "Latest field reports" };
  return <PageTurn prev={prev} next={next} />;
}
