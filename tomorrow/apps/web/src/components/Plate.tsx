import type { PlateKind } from "@/data/mock";

// Story plates: abstract, atmospheric illustrations that stand in for
// licensed editorial photography in the demo edition. They never depict a
// real event. Each is a horizon scene so imagery shares the brand's sky.
const PALETTES: Record<PlateKind, { top: string; low: string; ground: string; ink: string }> = {
  window: { top: "#7DB9EA", low: "#DCEEFB", ground: "#16212E", ink: "#0F1722" },
  launch: { top: "#8CC4EE", low: "#EAF5FD", ground: "#D8E2EA", ink: "#1B2733" },
  wafer: { top: "#B9DDF6", low: "#F1F8FE", ground: "#C9D6E1", ink: "#23303D" },
  roofline: { top: "#9FD0F2", low: "#F3F9FE", ground: "#E7DFD3", ink: "#27313B" },
  screen: { top: "#5E9FDD", low: "#CFE6F8", ground: "#101820", ink: "#0B1118" },
  ocean: { top: "#A8D8F5", low: "#E4F2FC", ground: "#2C6A9E", ink: "#163F63" },
  runway: { top: "#93C8EF", low: "#EEF6FD", ground: "#BFC9D2", ink: "#2A3440" },
  fold: { top: "#C4E2F7", low: "#F6FAFE", ground: "#E3E9EF", ink: "#111820" },
};

function Scene({ kind, ink, ground }: { kind: PlateKind; ink: string; ground: string }) {
  switch (kind) {
    case "window": // a dark room, a tall window of daylight, a monitor's edge
      return (
        <>
          <rect x="0" y="0" width="800" height="500" fill={ground} />
          <rect x="430" y="60" width="250" height="340" fill="url(#sky)" />
          <rect x="430" y="60" width="250" height="340" fill="url(#cloud)" opacity=".9" />
          <path d="M553 60v340M430 230h250" stroke={ground} strokeWidth="5" />
          <path d="M0 400h800v100H0z" fill="#0C141D" />
          <path d="M680 400 800 470V400z M430 400 250 500h430l-0-100z" fill="#A8D8F5" opacity=".13" />
          <rect x="120" y="250" width="210" height="130" rx="6" fill="#0A1018" stroke="#2B3A4B" />
          <path d="M150 345h90M150 325h140M150 305h60" stroke="#A8D8F5" strokeWidth="3" strokeLinecap="round" opacity=".55" />
          <path d="M215 380v20M170 400h110" stroke="#2B3A4B" strokeWidth="6" />
        </>
      );
    case "launch":
      return (
        <>
          <ellipse cx="250" cy="170" rx="210" ry="38" fill="#fff" opacity=".8" filter="url(#soft)" />
          <ellipse cx="610" cy="250" rx="170" ry="26" fill="#fff" opacity=".7" filter="url(#soft)" />
          <rect x="0" y="410" width="800" height="90" fill={ground} />
          <path d="M0 410h800" stroke="#fff" strokeWidth="2" opacity=".7" />
          <path d="M505 410V150l14-34 14 34v260z" fill="#F7FAFC" stroke={ink} strokeWidth="1.5" />
          <path d="M505 290h28M505 220h28" stroke={ink} strokeWidth="1.5" />
          <path d="M450 410V180h8v230zM458 200h47M458 260h47M458 330h47" stroke={ink} strokeWidth="3" fill={ink} />
          <path d="M440 180h30l-15-22z" fill={ink} />
          <path d="M519 116V84" stroke={ink} strokeWidth="1.5" />
        </>
      );
    case "wafer":
      return (
        <>
          <rect x="0" y="380" width="800" height="120" fill={ground} />
          <circle cx="400" cy="250" r="170" fill="#EAF2F8" stroke={ink} strokeWidth="1.5" />
          <clipPath id="wf"><circle cx="400" cy="250" r="160" /></clipPath>
          <g clipPath="url(#wf)" stroke={ink} strokeWidth=".8" opacity=".45">
            {Array.from({ length: 13 }, (_, i) => (
              <path key={i} d={`M${232 + i * 28} 80v340M230 ${82 + i * 28}h340`} />
            ))}
          </g>
          <circle cx="400" cy="250" r="160" fill="url(#sheen)" />
          <rect x="344" y="222" width="28" height="28" fill="#2466C2" opacity=".85" />
        </>
      );
    case "roofline":
      return (
        <>
          <ellipse cx="560" cy="150" rx="200" ry="30" fill="#fff" opacity=".85" filter="url(#soft)" />
          <path d="M0 500V360l90-70 90 70v-40l110-86 110 86v30l80-62 80 62v-50l120-94 120 94v200z" fill={ground} />
          <path d="M0 360l90-70 90 70M180 320l110-86 110 86M400 350l80-62 80 62M560 300l120-94 120 94" stroke={ink} strokeWidth="2" fill="none" />
          <path d="M270 500V390h44v110M620 500V360h60v140" fill={ink} opacity=".85" />
          <rect x="70" y="400" width="34" height="40" fill="#A8D8F5" /><rect x="460" y="400" width="34" height="40" fill="#A8D8F5" />
          <rect x="735" y="380" width="34" height="40" fill="#A8D8F5" />
        </>
      );
    case "screen":
      return (
        <>
          <rect x="0" y="0" width="800" height="500" fill={ground} />
          <path d="M150 90h500l40 250H110z" fill="url(#sky)" />
          <path d="M150 90h500l40 250H110z" fill="url(#cloud)" opacity=".8" />
          <g fill="#05090E">
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M${40 + i * 86} 500v-70a26 26 0 0 1 52 0v70z`} />
            ))}
          </g>
          <path d="M0 440h800" stroke="#1C2835" />
        </>
      );
    case "ocean":
      return (
        <>
          <ellipse cx="300" cy="140" rx="230" ry="30" fill="#fff" opacity=".85" filter="url(#soft)" />
          <rect x="0" y="300" width="800" height="200" fill={ground} />
          <rect x="0" y="300" width="800" height="200" fill="url(#depth)" />
          <path d="M0 300h800" stroke="#fff" opacity=".6" />
          <path d="M520 300v-22h18l8-26h10v26h44l12 22z" fill={ink} />
          <path d="M546 252v-40M596 278v-18" stroke={ink} strokeWidth="2" />
          <g stroke="#DCEEFB" strokeWidth="1.5" opacity=".35">
            <path d="M80 350h120M330 380h200M600 345h90M150 430h260M520 450h180" />
          </g>
        </>
      );
    case "runway":
      return (
        <>
          <ellipse cx="200" cy="210" rx="220" ry="30" fill="#fff" opacity=".85" filter="url(#soft)" />
          <rect x="0" y="360" width="800" height="140" fill={ground} />
          <path d="M340 360h120l200 140H140z" fill={ink} opacity=".9" />
          <path d="M400 372v20M400 410v28M400 458v42" stroke="#F4F8FB" strokeWidth="5" />
          <path d="M470 150l150-22 60-34 12 4-40 40 70-10 20-18 8 2-14 30-170 30z" fill="#F7FAFC" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
        </>
      );
    case "fold":
      return (
        <>
          <rect x="0" y="400" width="800" height="100" fill={ground} />
          <path d="M260 120h140v300H260z" fill={ink} />
          <path d="M400 120l150 26v248l-150 26z" fill="#1E2A37" />
          <path d="M272 134h116v272H272z" fill="url(#sky)" />
          <path d="M412 138l126 20v224l-126 20z" fill="url(#sky)" opacity=".8" />
          <path d="M400 120v300" stroke="#3A4958" strokeWidth="2" />
          <ellipse cx="400" cy="424" rx="190" ry="8" fill="#111820" opacity=".12" />
        </>
      );
  }
}

export function Plate({ kind, caption, className = "" }: { kind: PlateKind; caption?: string; className?: string }) {
  const p = PALETTES[kind];
  const id = `pl-${kind}`;
  return (
    <figure className={`plate ${className}`}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Abstract illustration">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6FB4EA" />
            <stop offset="1" stopColor="#E6F3FC" />
          </linearGradient>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.top} />
            <stop offset=".85" stopColor={p.low} />
          </linearGradient>
          <linearGradient id="depth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".25" />
            <stop offset="1" stopColor="#0B2D4A" stopOpacity=".55" />
          </linearGradient>
          <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#A8D8F5" stopOpacity=".55" />
            <stop offset=".5" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#2466C2" stopOpacity=".18" />
          </linearGradient>
          <radialGradient id="cloud" cx=".3" cy=".75" r=".6">
            <stop offset="0" stopColor="#fff" stopOpacity=".95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <filter id="soft" x="-20%" y="-80%" width="140%" height="260%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0" />
          </filter>
        </defs>
        <rect width="800" height="500" fill={`url(#${id}-bg)`} />
        <Scene kind={kind} ink={p.ink} ground={p.ground} />
        <rect width="800" height="500" filter="url(#grain)" />
      </svg>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
