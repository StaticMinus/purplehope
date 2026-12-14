import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { donate, org } from "../content/site";
import { PageHero } from "../components/PageHero";
import { Stamp } from "../components/Stamp";
import { Icon } from "../components/Icon";
import { usePageTitle } from "../usePageTitle";
import { openMail } from "../components/Form";

const naira = (n: number) => "₦" + n.toLocaleString("en-NG");

export default function Donate() {
  usePageTitle("Donate", donate.lede);
  const [params] = useSearchParams();
  const preset = Number(params.get("amount"));
  const [amount, setAmount] = useState<number>(donate.amounts.includes(preset as never) ? preset : 25000);
  const [custom, setCustom] = useState<string>(preset && !donate.amounts.includes(preset as never) ? String(preset) : "");
  const value = custom ? Number(custom.replace(/[^\d]/g, "")) || 0 : amount;

  useEffect(() => {
    if (preset && donate.amounts.includes(preset as never)) setAmount(preset);
  }, [preset]);

  const use = useMemo(() => [...donate.uses].reverse().find((u) => value >= u.amount), [value]);
  const phoneHref = `tel:${org.phoneIntl.replace(/\s/g, "")}`;

  const request = () =>
    openMail(
      org.email,
      `Donation: bank details request (${naira(value)})`,
      `Hello Purple Hope team,\n\nI would like to give ${naira(value)} to support the work of Purple Hope Women Empowerment Initiative Nigeria. Please send me the bank transfer details.\n\nThank you.`
    );

  return (
    <>
      <PageHero title={donate.title} lede={donate.lede} crumbs={[{ label: "Home", href: "/" }, { label: "Donate" }]} photo="group-photo" stamp={["Purple Hope · Restoring dignity", "Thank", "you"]} />
      <section className="section on-paper give-page" aria-labelledby="amount-title">
        <div className="wrap give-page__grid">
          <div className="give-form sheet-card" data-stamp-surface>
            <h2 id="amount-title" className="h3">
              Choose your impact
            </h2>
            <div className="amounts" role="radiogroup" aria-label="Donation amount">
              {donate.amounts.map((a) => (
                <button
                  key={a}
                  type="button"
                  role="radio"
                  aria-checked={!custom && amount === a}
                  className="amount"
                  onClick={() => {
                    setAmount(a);
                    setCustom("");
                  }}
                >
                  <span className="tabular">{naira(a)}</span>
                </button>
              ))}
            </div>
            <div className="field amount-custom">
              <label htmlFor="custom-amount">Custom amount</label>
              <div className="amount-custom__input">
                <span aria-hidden="true">₦</span>
                <input id="custom-amount" inputMode="numeric" placeholder="Enter any amount" value={custom} onChange={(e) => setCustom(e.target.value.replace(/[^\d,]/g, ""))} />
              </div>
            </div>
            <div className="amount-use" aria-live="polite">
              <p className="label">What {value ? naira(value) : "your gift"} can do</p>
              <p className="amount-use__text hand">{use ? use.label : "Every gift supports the weekly circles and the programs they run."}</p>
            </div>
            <div className="give-form__actions">
              <button type="button" className="btn btn--gold btn--lg" onClick={request} disabled={!value}>
                <span className="btn__label">Request bank details</span>
                <span className="btn__icon" aria-hidden="true">
                  <Icon name="mail" size={18} />
                </span>
              </button>
              <p className="give-form__or">
                or call <a href={phoneHref} className="text-link">{org.phone}</a>
              </p>
            </div>
            <p className="field__hint">This opens your email app with a message addressed to the office. Nothing is stored on this website.</p>
          </div>

          <aside id="bank-transfer" className="bank on-cover" aria-labelledby="bank-title">
            <h2 id="bank-title" className="h3">
              {donate.bankTransfer.title}
            </h2>
            <p className="bank__body">{donate.bankTransfer.body}</p>
            <p className="bank__note">{donate.bankTransfer.note}</p>
            <a className="btn btn--ghost btn--md" href={`mailto:${org.email}?subject=${encodeURIComponent("Bank transfer details")}`}>
              <span className="btn__label">Email the office</span>
            </a>
            <Stamp shape="rect" lines={["Pending", "confirmation"]} tone="gold" rotate={-6} size={170} className="bank__stamp" />
          </aside>
        </div>
      </section>

      <section className="section on-paper-2" aria-labelledby="confidence-title">
        <div className="wrap">
          <h2 id="confidence-title" className="h2 block-title" data-reveal="lines">
            Give with confidence
          </h2>
          <ul className="ruled-grid ruled-grid--3" data-reveal="stagger">
            {donate.assurance.map((a) => (
              <li key={a.title}>
                <h3 className="h3">{a.title}</h3>
                <p className="body" style={{ marginTop: 10 }}>
                  {a.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight on-paper" aria-labelledby="questions-title">
        <div className="wrap give-questions">
          <h2 id="questions-title" className="h2" data-reveal="lines">
            Questions about giving?
          </h2>
          <div className="give-questions__links" data-reveal="fade">
            <a href={`mailto:${org.email}`} className="contact-line">
              <Icon name="mail" />
              <span>{org.email}</span>
            </a>
            <a href={phoneHref} className="contact-line">
              <Icon name="phone" />
              <span>{org.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
