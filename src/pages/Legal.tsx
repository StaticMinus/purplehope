import { privacy, terms, org } from "../content/site";
import { PageHero } from "../components/PageHero";
import { usePageTitle } from "../usePageTitle";

export default function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const doc = kind === "privacy" ? privacy : terms;
  usePageTitle(doc.title);
  return (
    <>
      <PageHero title={doc.title} lede={doc.updated} crumbs={[{ label: "Home", href: "/" }, { label: doc.title }]} />
      <section className="section on-paper" aria-label={doc.title}>
        <div className="wrap legal">
          <nav className="legal__toc" aria-label="On this page">
            <p className="label">On this page</p>
            <ol>
              {doc.sections.map((s, n) => (
                <li key={s.title}>
                  <a href={`#s-${n}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="legal__body">
            {doc.sections.map((s, n) => (
              <section key={s.title} id={`s-${n}`} className="legal__section">
                <h2 className="h3">{s.title}</h2>
                <p className="body">{s.body}</p>
              </section>
            ))}
            <p className="legal__contact body">
              {org.address} · <a href={`mailto:${org.email}`} className="text-link">{org.email}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
