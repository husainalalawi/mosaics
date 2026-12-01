import type { Drop } from "@/content/types";

/*
 * The Drop bottle, drawn as a vector from the chosen design draft: a tall chrome cap, an amber glass shoulder,
 * and a round base laid in mosaic tiles that pictures the destination. Each drop gets its own base scene
 * (see `scenes` below); a drop without one gets plain tiles in its accent colour.
 * Until product renders and photography exist, this is the bottle everywhere on the site.
 */

const BASE = "M36 214 C18 234 12 272 24 302 C34 328 52 346 72 351 L128 351 C148 346 166 328 176 302 C188 272 182 234 164 214 Z";
const CREAM = "#F1E4C8";
const TERRACOTTA = "#B9481F";
const BLUE = "#2D5E9E";

// Bahrain: a fort with its flag, a date palm, and the sea in scalloped waves.
function BahrainScene() {
  const scallops = (y: number, offset: number, blueFrom: number) =>
    Array.from({ length: 9 }, (_, i) => {
      const x = offset + i * 28;
      return (
        <path
          key={`${y}-${i}`}
          d={`M${x - 14} ${y} A14 14 0 0 1 ${x + 14} ${y} Z`}
          fill={x >= blueFrom ? BLUE : TERRACOTTA}
          stroke={CREAM}
          strokeWidth="3"
        />
      );
    });
  const merlons = (x0: number, x1: number, y: number) =>
    Array.from({ length: Math.floor((x1 - x0) / 9) + 1 }, (_, i) => <rect key={i} x={x0 + i * 9} y={y - 6} width="5" height="7" fill={CREAM} />);
  return (
    <g>
      {/* flag */}
      <line x1="76" y1="222" x2="76" y2="252" stroke={CREAM} strokeWidth="2" />
      <path d="M77 223 L93 226 L88 230 L93 234 L77 235 Z" fill={CREAM} />
      {/* fort: keep, curtain wall, tower */}
      <rect x="56" y="252" width="40" height="52" fill={CREAM} />
      {merlons(56, 92, 252)}
      <rect x="94" y="270" width="34" height="34" fill={CREAM} />
      {merlons(94, 124, 270)}
      <path d="M68 304 V288 A8 8 0 0 1 84 288 V304 Z" fill={BLUE} />
      <rect x="63" y="262" width="5" height="7" fill={BLUE} />
      <rect x="74" y="262" width="5" height="7" fill={BLUE} />
      <rect x="85" y="262" width="5" height="7" fill={BLUE} />
      <rect x="104" y="280" width="5" height="7" fill={BLUE} />
      <rect x="114" y="280" width="5" height="7" fill={BLUE} />
      {/* date palm */}
      <path d="M150 304 C151 288 150 270 146 254" fill="none" stroke={CREAM} strokeWidth="3.5" strokeLinecap="round" />
      <g fill="none" stroke={CREAM} strokeWidth="3" strokeLinecap="round">
        <path d="M146 254 C138 246 128 246 121 252" />
        <path d="M146 254 C140 240 130 236 124 238" />
        <path d="M146 254 C148 240 156 234 164 234" />
        <path d="M146 254 C156 246 166 248 171 256" />
        <path d="M146 254 C146 244 144 236 140 230" />
      </g>
      {/* the sea */}
      {scallops(318, 30, 134)}
      {scallops(334, 16, 148)}
      {scallops(350, 30, 400)}
    </g>
  );
}

const scenes: Partial<Record<string, () => React.ReactElement>> = { bahrain: BahrainScene };

export function Bottle({ drop, className = "" }: { drop: Drop; className?: string }) {
  const id = `b-${drop.slug}`;
  const Scene = scenes[drop.slug];
  return (
    <svg className={`bottle ${className}`} viewBox="0 0 200 356" role="img" aria-label={`${drop.fragrance.name} bottle`}>
      <defs>
        <linearGradient id={`${id}-chrome`} x1="0" x2="1">
          <stop offset="0" stopColor="#5E5E62" />
          <stop offset=".16" stopColor="#D9D9DC" />
          <stop offset=".34" stopColor="#8E8E93" />
          <stop offset=".52" stopColor="#F4F4F5" />
          <stop offset=".72" stopColor="#9A9A9F" />
          <stop offset="1" stopColor="#38383C" />
        </linearGradient>
        <linearGradient id={`${id}-juice`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6D394" />
          <stop offset=".5" stopColor="#E7AC55" />
          <stop offset="1" stopColor="#C98632" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".12" stopColor="#fff" stopOpacity=".05" />
          <stop offset=".8" stopColor="#fff" stopOpacity=".02" />
          <stop offset=".93" stopColor="#fff" stopOpacity=".3" />
          <stop offset="1" stopColor="#fff" stopOpacity=".08" />
        </linearGradient>
        <radialGradient id={`${id}-clay`} cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor={Scene ? "#CF5B2E" : drop.theme.accent} />
          <stop offset="1" stopColor={Scene ? "#7E2A12" : "#4a3420"} />
        </radialGradient>
        <radialGradient id={`${id}-round`} cx=".32" cy=".26" r=".9">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".38" />
        </radialGradient>
        {/* Grout lines: every base is laid in small square tiles. */}
        <pattern id={`${id}-tiles`} width="6.5" height="6.5" patternUnits="userSpaceOnUse">
          <path d="M0 0 H6.5 M0 0 V6.5" stroke="#3a140a" strokeOpacity=".22" strokeWidth=".8" />
        </pattern>
        <clipPath id={`${id}-base`}>
          <path d={BASE} />
        </clipPath>
        <clipPath id={`${id}-shoulder`}>
          <rect x="30" y="96" width="140" height="118" rx="12" />
        </clipPath>
      </defs>

      {/* cap and collar */}
      <rect x="58" y="6" width="84" height="74" rx="4" fill={`url(#${id}-chrome)`} />
      <rect x="58" y="6" width="84" height="5" rx="2" fill="#fff" opacity=".35" />
      <rect x="66" y="80" width="68" height="16" fill={`url(#${id}-chrome)`} opacity=".85" />
      <rect x="66" y="80" width="68" height="2" fill="#000" opacity=".35" />

      {/* glass shoulder with the juice */}
      <g clipPath={`url(#${id}-shoulder)`}>
        <rect x="30" y="96" width="140" height="118" fill="#1a120a" opacity=".25" />
        <rect className="bottle-juice" x="30" y="106" width="140" height="108" fill={`url(#${id}-juice)`} opacity=".93" />
        <rect x="30" y="96" width="140" height="118" fill={`url(#${id}-glass)`} />
        <rect className="bottle-sheen" x="-60" y="96" width="34" height="118" fill="#fff" opacity=".2" transform="skewX(-12)" />
      </g>
      <rect x="30" y="96" width="140" height="118" rx="12" fill="none" stroke="#fff" strokeOpacity=".45" />

      {/* mosaic base */}
      <g clipPath={`url(#${id}-base)`}>
        <path d={BASE} fill={`url(#${id}-clay)`} />
        {Scene ? <Scene /> : null}
        <path d={BASE} fill={`url(#${id}-tiles)`} />
        <path d={BASE} fill={`url(#${id}-round)`} />
      </g>
      <path d="M36 214 H164" stroke="#E9C98F" strokeWidth="2" opacity=".8" />
    </svg>
  );
}
