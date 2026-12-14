/** A section opening: a passbook margin label beside the heading (never above it), optional lede. */
export function SectionHead({
  label,
  title,
  lede,
  id,
  as: Tag = "h2",
  className = "",
  align = "split",
}: {
  label?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  id?: string;
  as?: "h2" | "h3";
  className?: string;
  align?: "split" | "stack";
}) {
  return (
    <header className={`section-head section-head--${align} ${className}`}>
      {label ? (
        <p className="section-head__label label" aria-hidden="true">
          {label}
        </p>
      ) : null}
      <div className="section-head__main">
        <Tag className="section-head__title h2" id={id} data-reveal="lines">
          {title}
        </Tag>
        {lede ? (
          <p className="section-head__lede lede" data-reveal="fade" data-delay="0.15">
            {lede}
          </p>
        ) : null}
      </div>
    </header>
  );
}
