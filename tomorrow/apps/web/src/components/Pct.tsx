export function Pct({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`pct ${className}`}>
      {value}
      <span className="pct-sign">%</span>
    </span>
  );
}
