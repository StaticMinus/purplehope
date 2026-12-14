import { Link } from "react-router-dom";

/** The Dove of Hope with the wordmark. Both dove files are present; CSS shows the
 *  white one on purple and in the night theme, the colour one on paper. */
export function Logo({ onDark = false, onClick }: { onDark?: boolean; onClick?: () => void }) {
  return (
    <Link to="/" className={`logo ${onDark ? "logo--on-dark" : ""}`} aria-label="Purple Hope Women Empowerment Initiative Nigeria — home" onClick={onClick}>
      <span className="logo__dove" aria-hidden="true">
        <img className="logo__dove-color" src="/brand/logo-color.webp" alt="" width={43} height={52} />
        <img className="logo__dove-white" src="/brand/logo-white.webp" alt="" width={43} height={52} />
      </span>
      <span className="logo__text">
        <span className="logo__name">Purple Hope</span>
        <span className="logo__sub">Women Empowerment Initiative</span>
      </span>
    </Link>
  );
}
