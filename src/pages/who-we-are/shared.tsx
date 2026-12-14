import { nav } from "../../content/site";
import { SectionNav, PageTurn } from "../../components/PageBits";

const who = nav.primary[0];
export const whoPages = [{ href: who.href, label: "Overview" }, ...("children" in who ? who.children : [])] as { href: string; label: string }[];
export const whoCrumbs = (label?: string) =>
  label ? [{ label: "Home", href: "/" }, { label: "Who We Are", href: "/who-we-are" }, { label }] : [{ label: "Home", href: "/" }, { label: "Who We Are" }];

export function WhoNav() {
  return <SectionNav label="Who We Are pages" items={whoPages} />;
}

export function WhoPager({ href }: { href: string }) {
  const i = whoPages.findIndex((p) => p.href === href);
  const prev = i > 0 ? whoPages[i - 1] : undefined;
  const next = i < whoPages.length - 1 ? whoPages[i + 1] : { href: "/what-we-do/programs", label: "Our programs" };
  return <PageTurn prev={prev} next={next} />;
}
