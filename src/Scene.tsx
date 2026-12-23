import type { ReactNode } from "react";
import { OUTFITS, type Outfit } from "./outfits";

const between = (min: number, max: number) => min + Math.random() * (max - min);

const STARS = Array.from({ length: 60 }, () => ({
  x: between(0, 100),
  y: between(0, 56),
  size: between(0.9, 2.2),
  glow: between(0.3, 0.85),
}));

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <svg width="100%" height="100%" fill="#dff1ff">
        {STARS.map((star, i) => (
          <circle key={i} cx={`${star.x}%`} cy={`${star.y}%`} r={star.size} opacity={star.glow} />
        ))}
      </svg>
      <svg className="moon" viewBox="-80 -80 160 160">
        <circle r={78} fill="#f6ecc9" opacity={0.07} />
        <circle r={46} fill="#f6ecc9" />
        <path d="M-14 -9 v.1 M14 12 v.1 M12 -21 v.1" stroke="#e3d5a6" strokeWidth={18} strokeLinecap="round" />
      </svg>
    </div>
  );
}

const PINES: [x: number, scale: number][] = [
  [180, 1.2], [238, 0.95], [300, 1.3], [366, 0.85], [470, 1], [530, 0.8], [590, 0.95], [1100, 0.8], [1440, 1.2], [1390, 0.85], [1530, 1],
];

// A house, an office block, a hospital, a factory and a school: all places people work
function Town({ at }: { at: string }) {
  const near = "#24506a";
  const far = "#1c4058";
  return (
    <g transform={at}>
      <path d="M0 0 V-46 L34 -72 L68 -46 V0 Z" fill={near} />
      <path d="M84 0 V-150 H146 V0 Z M112 -150 h4 v-26 h-4 Z" fill={far} />
      <path d="M158 0 V-86 H252 V0 Z" fill={near} />
      <path d="M205 -80 V-58 M194 -69 H216" stroke="#eef3fa" strokeWidth={7} />
      <path d="M266 0 V-60 L292 -78 V-60 L318 -78 V-60 L344 -78 V-40 H350 V-122 H366 V-40 H372 V0 Z" fill={far} />
      <g fill="#3a6680">
        <circle cx={362} cy={-134} r={9} />
        <circle cx={374} cy={-150} r={13} />
        <circle cx={394} cy={-164} r={17} />
      </g>
      <path d="M388 0 V-52 H476 V0 Z M430 -72 V-104 H434 V-72 Z" fill={near} />
      <path d="M380 -50 H484 L472 -72 H392 Z" fill="#2f6480" />
      <path d="M434 -104 h24 l-6 7 l6 7 h-24 Z" fill="#ff6b2c" />
      <path
        d="M26 0 V-34 H42 V0 Z M94 -127 v-11 h8 v11 Z M112 -127 v-11 h8 v11 Z M130 -107 v-11 h8 v11 Z M94 -87 v-11 h8 v11 Z M112 -67 v-11 h8 v11 Z M130 -67 v-11 h8 v11 Z M94 -47 v-11 h8 v11 Z M130 -27 v-11 h8 v11 Z M168 -33 v-11 h8 v11 Z M186 -33 v-11 h8 v11 Z M222 -33 v-11 h8 v11 Z M168 -13 v-11 h8 v11 Z M222 -13 v-11 h8 v11 Z M196 0 V-26 H214 V0 Z M276 -30 v-10 h14 v10 Z M300 -30 v-10 h14 v10 Z M324 -30 v-10 h14 v10 Z M398 -25 v-11 h8 v11 Z M416 -25 v-11 h8 v11 Z M444 -25 v-11 h8 v11 Z M460 -25 v-11 h8 v11 Z"
        fill="#ffd98a"
      />
    </g>
  );
}

function Pad({ children }: { children?: ReactNode }) {
  return (
    <>
      <ellipse cy={8} rx={150} ry={30} fill="#14603f" />
      <path d="M82 25 A150 30 0 1 1 129 15 L30 3 Z" fill="#2a9d5c" />
      {children}
    </>
  );
}

function Ripple({ className }: { className: string }) {
  return (
    <svg className={`ripple ${className}`} viewBox="-100 -26 200 52" fill="none" stroke="#5fe0d2" strokeWidth={2.5}>
      <ellipse rx={96} ry={23} opacity={0.18} />
      <ellipse rx={62} ry={15} opacity={0.26} />
      <ellipse rx={30} ry={7} opacity={0.34} />
    </svg>
  );
}

// Sits behind the frog, so the waterline always stays level with its lily pad
export function Lake() {
  return (
    <div className="lake" aria-hidden="true">
      <svg className="shore" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice">
        <path d="M0 260 V150 C260 60 440 210 700 150 C980 80 1240 200 1600 110 V260 Z" fill="#1d4660" />
        <Town at="translate(616 260) scale(0.86)" />
        <Town at="translate(990 260) scale(0.8)" />
        {PINES.map(([x, scale]) => (
          <path key={x} transform={`translate(${x} 254) scale(${scale})`} d="M0 -110 L26 -66 H14 L36 -30 H20 L44 6 H-44 L-20 -30 H-36 L-14 -66 H-26 Z" fill="#123547" />
        ))}
      </svg>
      <div className="water">
        <svg className="waves" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 30 Q30 22 60 32 T100 26 V100 H0 Z" fill="#0d3741" />
          <path d="M0 68 Q35 58 62 70 T100 62 V100 H0 Z" fill="#0a2c36" />
        </svg>
        <Ripple className="ripple-a" />
        <Ripple className="ripple-b" />
        <svg className="flower" viewBox="-152 -80 304 120">
          <Pad>
            <path d="M-50 -8 C-125 -13 -125 -58 -105 -68 C-80 -58 -60 -33 -50 -8 C-40 -33 -20 -58 5 -68 C25 -58 25 -13 -50 -8 Z" fill="#ff9fb8" />
            <path d="M-50 -8 C-85 -38 -75 -83 -50 -98 C-25 -83 -15 -38 -50 -8 Z" fill="#ffc4d3" transform="translate(0 6)" />
          </Pad>
        </svg>
      </div>
    </div>
  );
}

const HATS: [outfit: Outfit, x: number, y: number][] = [
  ["chef", 160, 130],
  ["builder", 530, 80],
  ["police", 910, 138],
  ["farmer", 1270, 80],
];

export function HatPads() {
  return (
    <svg className="hats" viewBox="0 0 1430 180" overflow="visible" aria-hidden="true">
      {HATS.map(([outfit, x, y]) => (
        <g key={outfit} transform={`translate(${x} ${y})`}>
          <Pad />
          <g transform="translate(-130 -62)">{OUTFITS[outfit].head}</g>
        </g>
      ))}
    </svg>
  );
}

const CONFETTI_COLOURS = ["#ffd84d", "#ff6b2c", "#6bd98f", "#5fe0d2", "#ff9fb8", "#f4f8fb"];
const CONFETTI = Array.from({ length: 70 }, (_, i) => ({
  left: `${between(0, 100)}%`,
  top: `${between(0, 80)}%`,
  rotate: `${between(0, 180)}deg`,
  background: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
  animationDelay: `${between(0, 0.5)}s`,
}));

export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {CONFETTI.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  );
}
