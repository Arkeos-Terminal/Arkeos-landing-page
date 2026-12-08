import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { PokeballArt } from "@/lib/app/mock-data";

/**
 * All art on /app is hand-drawn inline SVG + CSS gradients — no image files.
 * The mockup's rendered art (Pokéball renders, game banners, hero scene,
 * slab photos) does not exist as files yet; these stand-ins match the style
 * (playful, bubbly, Christmas/winter) until real art is uploaded.
 */

/* ------------------------------------------------------------------ */
/* Pokéballs                                                           */
/* ------------------------------------------------------------------ */

const BALL_GRADIENTS: Record<
  PokeballArt,
  { from: string; to: string; accent: string }
> = {
  nova: { from: "#4c3a9e", to: "#0b1030", accent: "#7dd3fc" },
  radiant: { from: "#f9a8d4", to: "#7c3aed", accent: "#fde68a" },
  inferno: { from: "#fb923c", to: "#7f1d1d", accent: "#fbbf24" },
  luxe: { from: "#44403c", to: "#0c0a09", accent: "#f59e0b" },
  royal: { from: "#8b5cf6", to: "#2e1065", accent: "#fbbf24" },
};

export function PokeballArt({
  variant,
  className,
}: {
  variant: PokeballArt;
  className?: string;
}) {
  const g = BALL_GRADIENTS[variant];
  const id = `pb-${variant}`;
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label={`${variant} Pokéball`}
    >
      <defs>
        <radialGradient id={`${id}-top`} cx="35%" cy="28%" r="85%">
          <stop offset="0%" stopColor={g.from} />
          <stop offset="100%" stopColor={g.to} />
        </radialGradient>
        <linearGradient id={`${id}-band`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <circle cx="60" cy="60" r="56" />
        </clipPath>
      </defs>
      <circle
        cx="60"
        cy="60"
        r="56"
        fill={`url(#${id}-top)`}
        stroke="#14110f"
        strokeWidth="3"
      />
      <g clipPath={`url(#${id}-clip)`}>
        {variant === "nova" && (
          <g fill="#fff">
            <circle cx="34" cy="30" r="2.4" />
            <circle cx="52" cy="20" r="1.8" />
            <circle cx="76" cy="28" r="2.8" />
            <circle cx="90" cy="44" r="1.6" />
            <circle cx="44" cy="46" r="1.5" />
            <circle cx="66" cy="14" r="1.4" />
            <path
              d="M84 18 l1.6 4.4 4.4 1.6 -4.4 1.6 -1.6 4.4 -1.6 -4.4 -4.4 -1.6 4.4 -1.6 z"
              opacity="0.9"
            />
          </g>
        )}
        {variant === "radiant" && (
          <g stroke="#fff" strokeWidth="1.4" opacity="0.55">
            <polygon points="30,10 52,26 34,48" fill="#fff" opacity="0.35" />
            <polygon points="56,8 78,30 58,50" fill="#fff" opacity="0.25" />
            <polygon points="82,14 102,32 86,52" fill="#fff" opacity="0.3" />
            <polygon points="40,48 66,52 52,30" fill="#fff" opacity="0.2" />
          </g>
        )}
        {variant === "inferno" && (
          <path
            d="M60 12 C66 24 78 28 78 42 C78 50 70 54 60 54 C50 54 42 50 42 42 C42 34 50 30 52 22 C56 28 58 28 60 22 C60 18 60 14 60 12 Z"
            fill="#fbbf24"
            opacity="0.95"
          />
        )}
        {variant === "luxe" && (
          <g fill="none" stroke="#f59e0b" strokeWidth="2.4" opacity="0.9">
            <path d="M28 18 Q60 2 92 18" />
            <path d="M22 30 Q60 12 98 30" />
            <circle cx="60" cy="20" r="4" fill="#f59e0b" stroke="none" />
          </g>
        )}
        {variant === "royal" && (
          <path
            d="M34 44 L30 20 L46 32 L60 14 L74 32 L90 20 L86 44 Z"
            fill="#fbbf24"
            opacity="0.95"
          />
        )}
        <rect
          x="0"
          y="54"
          width="120"
          height="12"
          fill={`url(#${id}-band)`}
          stroke="#14110f"
          strokeWidth="2.5"
        />
        <ellipse
          cx="42"
          cy="32"
          rx="17"
          ry="9"
          fill="#fff"
          opacity="0.28"
          transform="rotate(-24 42 32)"
        />
      </g>
      <circle cx="60" cy="60" r="14" fill="#fff" stroke="#14110f" strokeWidth="3" />
      <circle
        cx="60"
        cy="60"
        r="6.5"
        fill={g.accent}
        stroke="#14110f"
        strokeWidth="2"
      />
    </svg>
  );
}

/** Small flat Pokéball for nav rails and tabs. */
export function PokeballMini({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#fff" stroke="currentColor" strokeWidth="2" />
      <path d="M2 12 A10 10 0 0 1 22 12 Z" fill="#ff0082" />
      <path d="M2 12 H22" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="3.6" fill="#fff" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Logo mark — card + bolt, drawn to match the brand mark              */
/* ------------------------------------------------------------------ */

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g transform="rotate(-8 24 24)">
        <rect
          x="11"
          y="5"
          width="26"
          height="38"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <path d="M27 10 L16 26 h7 L21 39 L33 22 h-7 z" fill="currentColor" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Graded slab cards (abstract art — no real card images)              */
/* ------------------------------------------------------------------ */

export type SlabTone = "fire" | "water" | "electric" | "psychic";

const SLAB_TONES: Record<SlabTone, { from: string; to: string }> = {
  fire: { from: "#f97316", to: "#7f1d1d" },
  water: { from: "#38bdf8", to: "#1e3a8a" },
  electric: { from: "#facc15", to: "#b45309" },
  psychic: { from: "#c084fc", to: "#4c1d95" },
};

export function SlabCard({
  tone,
  label = "PSA 10",
  name,
  className,
}: {
  tone: SlabTone;
  label?: string;
  name?: string;
  className?: string;
}) {
  const t = SLAB_TONES[tone];
  const id = `slab-${tone}`;
  return (
    <svg
      viewBox="0 0 120 168"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label={name ? `${name} graded slab` : "graded slab"}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.from} />
          <stop offset="100%" stopColor={t.to} />
        </linearGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="114"
        height="162"
        rx="10"
        fill="#f8fafc"
        stroke="#14110f"
        strokeWidth="3"
      />
      <path
        d="M3 13 a10 10 0 0 1 10 -10 h94 a10 10 0 0 1 10 10 v18 H3 Z"
        fill="#d92632"
      />
      <text
        x="60"
        y="22"
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill="#fff"
        fontFamily="Nunito, sans-serif"
      >
        {label}
      </text>
      <rect x="9" y="37" width="102" height="94" rx="6" fill={`url(#${id})`} />
      {tone === "fire" && (
        <path
          d="M60 52 C68 66 84 72 84 90 C84 102 73 110 60 110 C47 110 36 102 36 90 C36 80 46 74 48 62 C53 70 56 70 58 64 C59 59 60 55 60 52 Z"
          fill="#fde68a"
          opacity="0.95"
        />
      )}
      {tone === "water" && (
        <g fill="none" stroke="#e0f2fe" strokeWidth="5" strokeLinecap="round">
          <path d="M28 78 Q44 66 60 78 T92 78" />
          <path d="M28 94 Q44 82 60 94 T92 94" />
          <path d="M28 110 Q44 98 60 110 T92 110" />
        </g>
      )}
      {tone === "electric" && (
        <path
          d="M68 48 L44 88 h14 L52 122 L80 80 h-14 z"
          fill="#fff"
          opacity="0.95"
        />
      )}
      {tone === "psychic" && (
        <g>
          <circle cx="60" cy="84" r="26" fill="#f5d0fe" opacity="0.9" />
          <circle cx="60" cy="84" r="14" fill="#fff" opacity="0.9" />
          <circle cx="60" cy="84" r="6" fill="#a855f7" />
        </g>
      )}
      <g fill="#fff" opacity="0.85">
        <circle cx="26" cy="52" r="2" />
        <circle cx="96" cy="60" r="2.6" />
        <circle cx="88" cy="120" r="1.8" />
      </g>
      {name ? (
        <text
          x="60"
          y="152"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#1a120c"
          fontFamily="Nunito, sans-serif"
        >
          {name}
        </text>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Winter bits                                                         */
/* ------------------------------------------------------------------ */

export function Snowflake({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2 v20 M2 12 h20 M4.5 4.5 l15 15 M19.5 4.5 l-15 15" />
      </g>
    </svg>
  );
}

/** Icicle edge — hangs from the top of the footer. */
export function Icicles({ className }: { className?: string }) {
  const points: string[] = [];
  for (let x = 1200; x >= 0; x -= 40) {
    const depth = 12 + ((x * 37) % 26);
    points.push(`L${x} ${depth}`);
  }
  const d = `M0 0 H1200 V6 ${points.join(" ")} L0 10 Z`;
  return (
    <svg
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export function GiftBox({
  className,
  body = "#ff0082",
  ribbon = "#fab416",
}: {
  className?: string;
  body?: string;
  ribbon?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="10" y="26" width="44" height="32" rx="4" fill={body} stroke="#14110f" strokeWidth="2.5" />
      <rect x="6" y="18" width="52" height="12" rx="3" fill={body} stroke="#14110f" strokeWidth="2.5" />
      <rect x="29" y="18" width="6" height="40" fill={ribbon} stroke="#14110f" strokeWidth="1.5" />
      <ellipse cx="24" cy="13" rx="8" ry="6" fill={ribbon} stroke="#14110f" strokeWidth="2" transform="rotate(-24 24 13)" />
      <ellipse cx="40" cy="13" rx="8" ry="6" fill={ribbon} stroke="#14110f" strokeWidth="2" transform="rotate(24 40 13)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* VIP tier glyphs (abstract — phoenix flame / dragon)                 */
/* ------------------------------------------------------------------ */

export function PhoenixMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 4 C28 12 38 14 38 26 C38 34 31 40 24 40 C17 40 10 34 10 26 C10 20 14 16 16 12 C18 17 20 18 22 16 C22 12 23 8 24 4 Z"
        fill="#e11d48"
      />
      <path
        d="M24 18 C26 22 30 23 30 28 C30 32 27 34 24 34 C21 34 18 32 18 28 C18 24 21 22 24 18 Z"
        fill="#fbbf24"
      />
    </svg>
  );
}

export function DragonMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M8 32 L28 8 L32 28 Z" fill="#2563eb" />
      <path
        d="M6 36 Q24 42 42 26"
        fill="none"
        stroke="#2563eb"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="42" cy="24" r="5" fill="#2563eb" />
      <circle cx="44" cy="22" r="1.4" fill="#fff" />
    </svg>
  );
}

/** Small pink XP gem, as shown under the VIP bar in the mockup. */
export function XpGem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2 L20 8 V16 L12 22 L4 16 V8 Z"
        fill="#ff0082"
        stroke="#14110f"
        strokeWidth="1.6"
      />
      <path d="M12 6 L16 9 V15 L12 18 L8 15 V9 Z" fill="#fbbf24" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Christmas hero scene (background of the home hero banner)           */
/* ------------------------------------------------------------------ */

export function ChristmasScene({ className }: { className?: string }) {
  const stars: [number, number, number][] = [
    [40, 40, 2.2], [150, 26, 1.8], [260, 60, 2.4], [380, 30, 1.6],
    [500, 52, 2.2], [620, 28, 1.8], [740, 58, 2.4], [860, 30, 1.7],
    [980, 48, 2.2], [1100, 26, 1.8], [1160, 70, 2], [90, 96, 1.6],
    [330, 100, 1.8], [560, 96, 1.5], [700, 104, 1.9], [1040, 108, 1.6],
  ];
  return (
    <svg
      viewBox="0 0 1200 380"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d2f63" />
          <stop offset="55%" stopColor="#0a2350" />
          <stop offset="100%" stopColor="#071733" />
        </linearGradient>
        <radialGradient id="hero-glow" cx="78%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-ball" cx="35%" cy="30%" r="85%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>
      </defs>
      <rect width="1200" height="380" fill="url(#hero-sky)" />
      <rect width="1200" height="380" fill="url(#hero-glow)" />
      {stars.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity="0.85" />
      ))}
      {/* string lights */}
      <path
        d="M0 44 Q300 92 600 44 T1200 44"
        fill="none"
        stroke="#0f172a"
        strokeWidth="3"
      />
      {[
        [120, 66, "#ef4444"], [240, 76, "#22c55e"], [360, 76, "#facc15"],
        [480, 66, "#3b82f6"], [600, 60, "#ef4444"], [720, 66, "#22c55e"],
        [840, 76, "#facc15"], [960, 76, "#3b82f6"], [1080, 66, "#ef4444"],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={c as string} />
      ))}
      {/* holly, top left */}
      <g>
        <ellipse cx="60" cy="120" rx="26" ry="10" fill="#166534" transform="rotate(-32 60 120)" />
        <ellipse cx="92" cy="132" rx="26" ry="10" fill="#15803d" transform="rotate(18 92 132)" />
        <circle cx="70" cy="140" r="7" fill="#dc2626" />
        <circle cx="86" cy="148" r="6" fill="#dc2626" />
        <circle cx="100" cy="138" r="5" fill="#dc2626" />
      </g>
      {/* ornaments */}
      <g>
        <circle cx="330" cy="150" r="12" fill="#facc15" />
        <circle cx="326" cy="146" r="4" fill="#fff" opacity="0.8" />
        <circle cx="700" cy="140" r="10" fill="#ef4444" />
        <circle cx="696" cy="136" r="3" fill="#fff" opacity="0.8" />
        <circle cx="80" cy="220" r="9" fill="#22c55e" />
      </g>
      {/* big Pokéball, right */}
      <g>
        <circle cx="1000" cy="250" r="92" fill="url(#hero-ball)" stroke="#14110f" strokeWidth="5" />
        <rect x="908" y="238" width="184" height="22" fill="#e2e8f0" stroke="#14110f" strokeWidth="3" />
        <circle cx="1000" cy="249" r="24" fill="#fff" stroke="#14110f" strokeWidth="4" />
        <circle cx="1000" cy="249" r="11" fill="#f59e0b" stroke="#14110f" strokeWidth="3" />
        <ellipse cx="960" cy="200" rx="28" ry="14" fill="#fff" opacity="0.25" transform="rotate(-24 960 200)" />
      </g>
      {/* slabs leaning on the ball */}
      <g transform="translate(830 170) rotate(-8)">
        <rect x="0" y="0" width="86" height="122" rx="8" fill="#f8fafc" stroke="#14110f" strokeWidth="3" />
        <rect x="0" y="0" width="86" height="22" rx="8" fill="#d92632" />
        <rect x="6" y="28" width="74" height="66" rx="5" fill="#f97316" />
        <path d="M43 40 C48 50 58 54 58 66 C58 74 51 78 43 78 C35 78 28 74 28 66 C28 60 34 56 36 48 C39 53 41 53 42 49 Z" fill="#fde68a" />
      </g>
      <g transform="translate(1090 190) rotate(8)">
        <rect x="0" y="0" width="86" height="122" rx="8" fill="#f8fafc" stroke="#14110f" strokeWidth="3" />
        <rect x="0" y="0" width="86" height="22" rx="8" fill="#d92632" />
        <rect x="6" y="28" width="74" height="66" rx="5" fill="#38bdf8" />
        <path d="M14 58 Q26 48 38 58 T62 58 M14 74 Q26 64 38 74 T62 74 M14 90 Q26 80 38 90 T62 90" fill="none" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* snow drifts */}
      <path
        d="M0 330 Q200 306 420 330 T820 326 T1200 332 V380 H0 Z"
        fill="#fff"
        opacity="0.95"
      />
      <path
        d="M0 356 Q300 336 620 356 T1200 352 V380 H0 Z"
        fill="#e0f2fe"
      />
    </svg>
  );
}
