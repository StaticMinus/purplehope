import { coreValues } from "../../content/site";
import { PageHero } from "../../components/PageHero";
import { usePageTitle } from "../../usePageTitle";
import { WhoNav, WhoPager, whoCrumbs } from "./shared";

export default function CoreValues() {
  usePageTitle("Core Values", coreValues.lede);
  return (
    <>
      <PageHero title={coreValues.title} lede={coreValues.lede} crumbs={whoCrumbs("Core Values")} />
      <WhoNav />
      <section className="section on-paper" aria-label="Values">
        <div className="wrap">
          <ol className="values ruled-grid ruled-grid--3" data-reveal="stagger">
            {coreValues.items.map((v, n) => (
              <li key={v.title} className="value">
                <span className="value__num hand" aria-hidden="true">
                  {n + 1}
                </span>
                <h2 className="value__title">{v.title}</h2>
                <p className="body">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <WhoPager href="/who-we-are/core-values" />
    </>
  );
}
