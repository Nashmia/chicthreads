export function ArrowUpRight({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 19L19 5M9 5h10v10" />
    </svg>
  );
}

const STAR = "12 2 15.1 8.6 22 9.3 16.8 14 18.3 21 12 17.3 5.7 21 7.2 14 2 9.3 8.9 8.6";

export function Stars({ label }: { label: string }) {
  return (
    <svg width="120" height="24" viewBox="0 0 120 24" fill="#FF5B1F" stroke="#0E0E0C" strokeWidth="1.5" role="img" aria-label={label}>
      {[0, 24, 48, 72, 96].map((x) => (
        <polygon key={x} points={STAR} transform={`translate(${x} 0)`} />
      ))}
    </svg>
  );
}
