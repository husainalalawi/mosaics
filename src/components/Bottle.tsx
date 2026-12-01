import type { Drop } from "@/content/types";

// PLACEHOLDER BOTTLE: an illustrated stand-in until product photography and renders exist.
export function Bottle({ drop, className = "" }: { drop: Drop; className?: string }) {
  const id = `b-${drop.slug}`;
  return (
    <svg className={`bottle ${className}`} viewBox="0 0 200 320" role="img" aria-label={`${drop.fragrance.name} bottle (placeholder)`}>
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".10" />
          <stop offset=".18" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".06" />
          <stop offset=".85" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity=".28" />
        </linearGradient>
        <linearGradient id={`${id}-juice`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={drop.theme.accentSoft} />
          <stop offset=".55" stopColor={drop.theme.accent} />
          <stop offset="1" stopColor="#7A5428" />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" x2="1">
          <stop offset="0" stopColor="#2A2A2E" />
          <stop offset=".4" stopColor="#5A5A60" />
          <stop offset="1" stopColor="#1A1A1D" />
        </linearGradient>
        <pattern id={`${id}-tiles`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="12" height="12" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth=".8" />
        </pattern>
        <clipPath id={`${id}-body`}>
          <rect x="22" y="96" width="156" height="214" rx="14" />
        </clipPath>
      </defs>
      {/* cap: a block of mosaic tiles */}
      <rect x="62" y="10" width="76" height="66" rx="4" fill={`url(#${id}-cap)`} />
      <rect x="62" y="10" width="76" height="66" rx="4" fill={`url(#${id}-tiles)`} />
      <rect x="80" y="76" width="40" height="20" fill="#cfc6b4" opacity=".55" />
      {/* body */}
      <g clipPath={`url(#${id}-body)`}>
        <rect x="22" y="96" width="156" height="214" fill="#0f1114" opacity=".35" />
        <rect className="bottle-juice" x="22" y="122" width="156" height="200" fill={`url(#${id}-juice)`} opacity=".92" />
        <rect x="22" y="96" width="156" height="214" fill={`url(#${id}-glass)`} />
        <rect className="bottle-sheen" x="-60" y="96" width="40" height="214" fill="#fff" opacity=".18" transform="skewX(-12)" />
      </g>
      <rect x="22" y="96" width="156" height="214" rx="14" fill="none" stroke="#fff" strokeOpacity=".35" />
      {/* label */}
      <g fill="#14110d" textAnchor="middle" fontFamily="var(--font-sans), sans-serif">
        <rect x="52" y="188" width="96" height="74" fill="#f4efe4" opacity=".92" />
        <text x="100" y="208" fontSize="9" letterSpacing="3.2">MOSAICS</text>
        <text x="100" y="234" fontSize="20" fontFamily="var(--font-serif), serif">{drop.number}</text>
        <text x="100" y="252" fontSize="7" letterSpacing="2.6">{drop.destination.toUpperCase()}</text>
      </g>
    </svg>
  );
}
