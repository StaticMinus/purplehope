/* Passbook ledger rows: label, dotted leader, value. Values count up. */
type Row = { value: number; suffix?: string; prefix?: string; label: string; note?: string };

export function Ledger({ rows, className = "", large = false }: { rows: readonly Row[]; className?: string; large?: boolean }) {
  return (
    <dl className={`ledger ${large ? "ledger--large" : ""} ${className}`}>
      {rows.map((r) => (
        <div className="ledger__row" key={r.label}>
          <dt className="ledger__label">
            <span>{r.label}</span>
            {r.note ? <span className="ledger__note">{r.note}</span> : null}
          </dt>
          <span className="ledger__leader" aria-hidden="true" data-reveal="rule" />
          <dd className="ledger__value tabular">
            <span data-count={r.value} data-suffix={r.suffix || undefined} data-prefix={r.prefix || undefined}>
              {(r.prefix || "") + r.value.toLocaleString("en-NG") + (r.suffix || "")}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
