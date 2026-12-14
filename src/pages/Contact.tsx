import { useState } from "react";
import { contact, org } from "../content/site";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Field, isEmail, openMail } from "../components/Form";
import { usePageTitle } from "../usePageTitle";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact() {
  usePageTitle("Contact", contact.lede);
  const f = contact.form;
  const [v, setV] = useState({ name: "", email: "", topic: f.topics[0] as string, message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Errors = {};
    if (!v.name.trim()) err.name = "Please tell us your name.";
    if (!isEmail(v.email)) err.email = "Enter an email address we can reply to, like name@example.com.";
    if (v.message.trim().length < 10) err.message = "Write a short message, at least a sentence, so the office can help.";
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(`contact-${Object.keys(err)[0]}`)?.querySelector<HTMLElement>("input,textarea")?.focus();
      return;
    }
    openMail(org.email, `${v.topic}: message from ${v.name}`, `${v.message}\n\n${v.name}\n${v.email}`);
    setSent(true);
  };

  return (
    <>
      <PageHero title={contact.title} lede={contact.lede} crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="section on-paper" aria-label="Contact details and form">
        <div className="wrap contact-grid">
          <div className="contact-side">
            <h2 className="h3" data-reveal="lines">
              Direct lines
            </h2>
            <ul className="contact-lines" data-reveal="stagger">
              {contact.channels.map((c) => (
                <li key={c.label}>
                  {"href" in c && c.href ? (
                    <a href={c.href} className="contact-line">
                      <Icon name={c.label === "Email" ? "mail" : "phone"} />
                      <span>
                        <span className="label">{c.label}</span>
                        {c.value}
                      </span>
                    </a>
                  ) : (
                    <p className="contact-line">
                      <Icon name="pin" />
                      <span>
                        <span className="label">{c.label}</span>
                        {c.value}
                      </span>
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <div className="hours" data-reveal="fade">
              <h3 className="label">Office hours</h3>
              <dl>
                {org.hours.map((h) => (
                  <div key={h.days} className="hours__row">
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="sheet-card form-card" data-reveal="fade">
            {sent ? (
              <div className="form-done" role="status">
                <Icon name="check" size={32} />
                <h2 className="h3">Your message is on its way</h2>
                <p className="body">Your email app should now be open with the message addressed to {org.email}. Press send there to deliver it.</p>
                <button type="button" className="text-link" onClick={() => setSent(false)}>
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="form">
                <h2 className="h3">{f.title}</h2>
                <div className="form__row">
                  <div id="contact-name">
                    <Field label={f.name} required value={v.name} onChange={set("name")} error={errors.name} autoComplete="name" />
                  </div>
                  <div id="contact-email">
                    <Field label={f.email} required type="email" value={v.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                  </div>
                </div>
                <Field label={f.topic} as="select" options={f.topics} value={v.topic} onChange={set("topic")} />
                <div id="contact-message">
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
