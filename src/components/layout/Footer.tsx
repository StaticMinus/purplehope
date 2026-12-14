import { Link } from "react-router-dom";
import { footer, org, brandMark } from "../../content/site";
import { Icon } from "../Icon";
import { scrollToTarget } from "../../motion/engine";

export function Footer() {
  return (
    <footer className="site-footer on-cover" aria-label="Footer">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__mark">
            <img src="/brand/logo-white.webp" alt="" width={86} height={103} loading="lazy" />
            <p className="site-footer__mission h2" data-reveal="lines">
              {footer.mission}
            </p>
          </div>
          <div className="site-footer__cta">
            <Link to="/donate" className="btn btn--gold btn--lg" data-magnetic="">
              <span className="btn__label">Donate</span>
              <span className="btn__icon" aria-hidden="true">
                <Icon name="arrow" size={18} />
              </span>
            </Link>
            <Link to="/volunteer" className="btn btn--ghost btn--lg">
              <span className="btn__label">Volunteer</span>
            </Link>
          </div>
        </div>

        <div className="site-footer__rule" data-reveal="rule" />

        <div className="site-footer__grid">
          {footer.columns.map((col) => (
            <div key={col.title} className="site-footer__col">
              <h2 className="label site-footer__heading">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="site-footer__link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="site-footer__col site-footer__contact">
            <h2 className="label site-footer__heading">Office</h2>
            <address>
              <p>{org.address}</p>
              <p>
                <a className="site-footer__link" href={`mailto:${org.email}`}>
                  {org.email}
                </a>
              </p>
              <p>
                <a className="site-footer__link" href={`tel:${org.phoneIntl.replace(/\s/g, "")}`}>
                  {org.phone}
                </a>
              </p>
              {org.hours.map((h) => (
                <p key={h.days} className="site-footer__hours">
                  <span>{h.days}</span> <span>{h.time}</span>
                </p>
              ))}
            </address>
          </div>
        </div>

        <div className="site-footer__base">
          <p className="site-footer__copy">
            {footer.copyright}
            <span className="site-footer__acronym"> · {brandMark.acronym}</span>
          </p>
          <ul className="site-footer__legal">
            {footer.legal.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="site-footer__link">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" className="site-footer__link site-footer__top-btn" onClick={() => scrollToTarget(0)}>
                Back to top <Icon name="arrowUpRight" size={16} />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
