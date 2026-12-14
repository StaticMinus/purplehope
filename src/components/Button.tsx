import { Link } from "react-router-dom";
import { Icon, type IconName } from "./Icon";

type Variant = "gold" | "ink" | "ghost" | "paper";
type Props = {
  to: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: IconName | null;
  magnetic?: boolean;
  className?: string;
  size?: "md" | "lg";
  onClick?: () => void;
};

const external = (to: string) => /^(https?:|mailto:|tel:)/.test(to);

export function Button({ to, children, variant = "gold", icon = "arrow", magnetic, className = "", size = "md", onClick }: Props) {
  const cls = `btn btn--${variant} btn--${size} ${className}`;
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {icon ? (
        <span className="btn__icon" aria-hidden="true">
          <Icon name={icon} size={18} />
        </span>
      ) : null}
    </>
  );
  if (external(to)) {
    return (
      <a href={to} className={cls} data-magnetic={magnetic ? "" : undefined} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <Link to={to} className={cls} data-magnetic={magnetic ? "" : undefined} onClick={onClick}>
      {inner}
    </Link>
  );
}

/** A text link with an arrow that slides on hover. */
export function ArrowLink({ to, children, className = "" }: { to: string; children: React.ReactNode; className?: string }) {
  const inner = (
    <>
      <span>{children}</span>
      <Icon name="arrow" size={18} />
    </>
  );
  return external(to) ? (
    <a href={to} className={`arrow-link ${className}`}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={`arrow-link ${className}`}>
      {inner}
    </Link>
  );
}
