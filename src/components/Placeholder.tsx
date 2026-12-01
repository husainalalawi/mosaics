// Stand-in for photography that doesn't exist yet.
export function Placeholder({ label, ratio = "4 / 5", tone = "dark" }: { label: string; ratio?: string; tone?: "dark" | "light" }) {
  return (
    <div className={`ph ph--${tone}`} style={{ aspectRatio: ratio }} role="img" aria-label={`${label} (photo placeholder)`}>
      <span>{label}</span>
    </div>
  );
}
