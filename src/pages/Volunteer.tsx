import { useState } from "react";
import { volunteer, org } from "../content/site";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Field, isEmail, openMail } from "../components/Form";
import { scrollToTarget } from "../motion/engine";
import { usePageTitle } from "../usePageTitle";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Volunteer() {
  usePageTitle("Volunteer", volunteer.lede);
  const f = volunteer.form;
  const interests = volunteer.ways.map((w) => w.title);
  const [v, setV] = useState({ name: "", email: "", phone: "", interest: interests[0] as string, message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value });

  const choose = (title: string) => {
    setV((s) => ({ ...s, interest: title }));
    setSent(false);
    const form = document.getElementById("apply");
    if (form) scrollToTarget(form);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Errors = {};
    if (!v.name.trim()) err.name = "Please tell us your full name.";
    if (!isEmail(v.email)) err.email = "Enter an email address we can reply to, like name@example.com.";
    if (v.message.trim().length < 10) err.message = "Tell us a little about yourself, at least a sentence.";
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(`vol-${Object.keys(err)[0]}`)?.querySelector<HTMLElement>("input,textarea")?.focus();
      return;
    }
    openMail(
      org.email,
      `Volunteer application: ${v.interest}`,
      `${v.message}\n\nName: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone || "not given"}\nArea of interest: ${v.interest}`
    );
    setSent(true);
  };

  return (
    <>
      <PageHero title={volunteer.title} lede={volunteer.lede} crumbs={[{ label: "Home", href: "/" }, { label: "Volunteer" }]} photo="training-circle" />
      <section className="section on-paper" aria-labelledby="ways-title">
        <div className="wrap">
          <h2 id="ways-title" className="h2 block-title" data-reveal="lines">
            Four ways to stand with the community.
          </h2>
          <ul className="ways" data-reveal="stagger">
            {volunteer.ways.map((w, n) => (
              <li key={w.title}>
                <button type="button" className={`way ${v.interest === w.title ? "is-chosen" : ""}`} onClick={() => choose(w.title)} aria-pressed={v.interest === w.title}>
                  <span className="way__num hand" aria-hidden="true">
                    {["i", "ii", "iii", "iv"][n]}
                  </span>
                  <span className="way__title">{w.title}</span>
                  <span className="way__body">{w.body}</span>
                  <span className="way__choose">
                    {v.interest === w.title ? (
                      <>
                        <Icon name="check" size={18} /> Chosen
                      </>
                    ) : (
                      <>
                        Choose this <Icon name="arrow" size={18} />
                      </>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section on-paper-2" id="apply" aria-labelledby="apply-title">
        <div className="wrap contact-grid">
          <div className="contact-side">
            <h2 id="apply-title" className="h2" data-reveal="lines">
              Application
            </h2>
            <p className="body" data-reveal="fade">
              Tell us who you are and how you’d like to help. The office responds during working hours: Monday to Friday, 9am to 5pm.
            </p>
          </div>
          <div className="sheet-card form-card">
            {sent ? (
              <div className="form-done" role="status">
                <Icon name="check" size={32} />
                <h2 className="h3">Application received</h2>
                <p className="body">Your email app should now be open with your application addressed to {org.email}. Press send there to deliver it.</p>
                <button type="button" className="text-link" onClick={() => setSent(false)}>
                  Edit the application
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="form">
                <h3 className="h3">{f.title}</h3>
                <div className="form__row">
                  <div id="vol-name">
                    <Field label={f.name} required value={v.name} onChange={set("name")} error={errors.name} autoComplete="name" />
                  </div>
                  <div id="vol-email">
                    <Field label={f.email} required type="email" value={v.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                  </div>
                </div>
                <div className="form__row">
                  <Field label={f.phone} type="tel" value={v.phone} onChange={set("phone")} autoComplete="tel" />
                  <Field label={f.interest} as="select" options={interests} value={v.interest} onChange={set("interest")} />
                </div>
                <div id="vol-message">
                  <Field label={f.message} as="textarea" required value={v.message} onChange={set("message")} error={errors.message} />
                </div>
                <button type="submit" className="btn btn--gold btn--lg">
                  <span className="btn__label">{f.submit}</span>
                  <span className="btn__icon" aria-hidden="true">
                    <Icon name="arrow" size={18} />
                  </span>
                </button>
                <p className="field__hint">{f.note}</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
