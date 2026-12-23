import type { ReactNode } from "react";
import { OUTFITS, type Look, type Outfit } from "./outfits";

export type Mood = "idle" | "curious" | "thinking" | "confident" | "celebrating" | "defeated";

const SKIN = "#3fd17a";
const SHADE = "#2fb366";
const LINE = "#1c8f4d";
const INK = "#0d1420";

type Eye = { lid: number; px: number; py: number; happy?: boolean };
type Face = { eye: Eye; brows: [string, string]; mouth: string; open?: boolean; tilt?: string };

const FACES: Record<Mood, Face> = {
  idle: {
    eye: { lid: 0, px: 6, py: 2 },
    brows: ["M52 34 Q82 22 112 32", "M148 32 Q178 22 208 34"],
    mouth: "M94 156 Q130 190 166 156",
  },
  curious: {
    eye: { lid: 0, px: 14, py: 2 },
    brows: ["M52 38 Q82 30 112 36", "M150 20 Q180 6 208 22"],
    mouth: "M104 164 Q132 180 158 162",
    tilt: "rotate(4 130 200)",
  },
  thinking: {
    eye: { lid: 28, px: 14, py: 8 },
    brows: ["M52 36 Q82 26 112 34", "M148 30 Q178 20 208 32"],
    mouth: "M100 168 L142 164",
  },
  confident: {
    eye: { lid: 18, px: 12, py: 4 },
    brows: ["M52 40 Q82 34 112 38", "M148 24 Q178 12 208 26"],
    mouth: "M96 156 Q134 188 168 150",
  },
  celebrating: {
    eye: { lid: 0, px: 0, py: 0, happy: true },
    brows: ["M52 22 Q82 8 112 20", "M148 20 Q178 8 208 22"],
    mouth: "M94 150 Q130 150 166 150 Q162 198 130 198 Q98 198 94 150 Z",
    open: true,
  },
  defeated: {
    eye: { lid: 26, px: 2, py: 16 },
    brows: ["M54 42 Q84 40 110 26", "M150 26 Q176 40 206 42"],
    mouth: "M104 176 Q130 160 156 176",
    tilt: "translate(0 14)",
  },
};

function FrogEye({ cx, eye }: { cx: number; eye: Eye }) {
  if (eye.happy) {
    return <path d={`M${cx - 24} 102 Q${cx} 70 ${cx + 24} 102`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />;
  }
  const lidY = 52 + eye.lid;
  const half = Math.sqrt(40 ** 2 - (lidY - 92) ** 2);
  return (
    <>
      <circle cx={cx} cy={92} r={40} fill="#fff" />
      <circle cx={cx + eye.px} cy={96 + eye.py} r={18} fill={INK} />
      <circle cx={cx + eye.px + 6} cy={89 + eye.py} r={6} fill="#fff" />
      <circle cx={cx + eye.px - 6} cy={102 + eye.py} r={2.5} fill="#fff" />
      {eye.lid > 0 && (
        <>
          <path d={`M${cx - half} ${lidY} A40 40 0 0 1 ${cx + half} ${lidY} Z`} fill={SHADE} stroke={SHADE} strokeWidth={3} />
          <path d={`M${cx - half - 2} ${lidY} H${cx + half + 2}`} stroke={LINE} strokeWidth={5} strokeLinecap="round" />
        </>
      )}
    </>
  );
}

// A sleeve is one thick line from the shoulder, with a darker edge so it stands out from the shirt
function Arm({ from: [x, y], to, look, width = 40 }: { from: [number, number]; to: string; look: Look; width?: number }) {
  const line = { d: `M${x} ${y} ${to}`, fill: "none", strokeLinecap: "round" } as const;
  return (
    <>
      <path {...line} stroke={look.sleeveEdge} strokeWidth={width + 7} />
      <path {...line} stroke={look.sleeve} strokeWidth={width} />
      <circle cx={x} cy={y} r={width / 2 + 3.6} fill={look.sleeve} />
    </>
  );
}

type HandProps = { x: number; y: number; turn: number; shape: "open" | "point" | "grip"; look: Look; edge?: boolean };

const FINGERS = {
  open: [[-46, 34], [-6, 42], [34, 38]],
  point: [[0, 46], [-62, 24]],
  grip: [],
};

function Hand({ x, y, turn, shape, look, edge }: HandProps) {
  const [skin, shade] = look.gloves ?? [SKIN, SHADE];
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} strokeLinecap="round">
      {edge && <path d="M0 0 V-46 M0 0 L-21 -11 M0 0 V1" stroke={LINE} strokeWidth={28} />}
      {FINGERS[shape].map(([angle, length]) => (
        <g key={angle} transform={`rotate(${angle})`} fill={skin}>
          <path d={`M0 0 V${-length}`} stroke={skin} strokeWidth={13} />
          <circle cy={-length} r={9.5} />
        </g>
      ))}
      {shape === "grip" ? <rect x={-20} y={-20} width={40} height={40} rx={17} fill={skin} /> : <circle r={21} fill={skin} />}
      <path
        d={{ open: "M-11 8 Q0 16 11 8", point: "M4 -8 H16 M5 2 H18 M4 12 H15", grip: "M-13 -7 H11 M-13 5 H11" }[shape]}
        stroke={shade}
        strokeWidth={4}
        fill="none"
      />
    </g>
  );
}

function Clipboard({ at }: { at: string }) {
  return (
    <g transform={at} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x={-44} y={-56} width={88} height={112} rx={9} fill="#a9713f" />
      <rect x={-36} y={-44} width={72} height={92} rx={4} fill="#fff" />
      <rect x={-18} y={-64} width={36} height={20} rx={6} fill="#8fa1b8" />
      <path d="M-14 -22 H24 M-14 -2 H24 M-14 18 H12" stroke="#c9d5e4" strokeWidth={6} />
      <path d="M-28 -22 l4 4 l6 -8 M-28 -2 l4 4 l6 -8" stroke={SHADE} strokeWidth={4} />
    </g>
  );
}

function Pen() {
  return (
    <g transform="translate(152 274) rotate(28)">
      <path d="M-5 -46 H5 V18 H-5 Z" fill="#ff6b2c" />
      <path d="M-5 18 L0 32 L5 18 Z" fill={INK} />
    </g>
  );
}

// back is behind the body, front is over the body, top is over the head
type Pose = { back?: ReactNode; front?: ReactNode; top?: ReactNode };

function poseFor(mood: Mood, look: Look): Pose {
  const onHip = (
    <>
      <Arm look={look} from={[74, 246]} to="C20 268 16 312 58 332" />
      <Hand look={look} x={70} y={338} turn={60} shape="grip" />
    </>
  );
  switch (mood) {
    case "idle":
      return {
        back: <Arm look={look} from={[186, 246]} to="C224 256 252 236 262 198" />,
        front: (
          <>
            <Clipboard at="translate(116 306) rotate(-7)" />
            <Arm look={look} from={[72, 246]} to="C34 272 34 306 58 326" />
            <Hand look={look} x={74} y={334} turn={60} shape="grip" />
          </>
        ),
        top: (
          <g className="frog-wave">
            <Hand look={look} x={268} y={160} turn={14} shape="open" />
          </g>
        ),
      };
    case "curious":
      return {
        front: (
          <>
            <Clipboard at="translate(118 304) rotate(6)" />
            <Arm look={look} from={[72, 246]} to="C32 274 34 312 62 326" />
            <Hand look={look} x={78} y={334} turn={60} shape="grip" />
            <Pen />
            <Arm look={look} from={[188, 246]} to="C228 270 222 292 192 290" />
            <Hand look={look} x={166} y={284} turn={-40} shape="grip" />
          </>
        ),
      };
    case "thinking":
      return {
        front: (
          <>
            <Arm look={look} from={[74, 246]} to="C32 290 70 330 140 318" />
            <Hand look={look} x={164} y={316} turn={80} shape="grip" />
          </>
        ),
        top: (
          <>
            <Arm look={look} from={[192, 250]} to="C236 300 216 316 186 262" width={36} />
            <Hand look={look} x={178} y={216} turn={-24} shape="point" edge />
          </>
        ),
      };
    case "confident":
      if (!look.prop) {
        return {
          front: (
            <>
              {onHip}
              <Arm look={look} from={[188, 246]} to="C220 262 244 258 268 246" />
              <Hand look={look} x={290} y={238} turn={74} shape="point" />
            </>
          ),
        };
      }
      return {
        front: onHip,
        top: (
          <>
            <Arm look={look} from={[190, 250]} to="C232 270 262 254 268 222" />
            <g transform="translate(276 180) rotate(12)">{look.prop}</g>
            <Hand look={look} x={275} y={190} turn={8} shape="grip" />
          </>
        ),
      };
    case "celebrating":
      return {
        back: (
          <>
            <Arm look={look} from={[72, 244]} to="C30 252 4 226 -6 184" />
            <Arm look={look} from={[188, 244]} to="C230 252 256 226 266 184" />
          </>
        ),
        top: (
          <>
            <Hand look={look} x={-12} y={146} turn={-14} shape="open" />
            {look.prop && <g transform="translate(274 134) rotate(14)">{look.prop}</g>}
            <Hand look={look} x={272} y={146} turn={14} shape={look.prop ? "grip" : "open"} />
          </>
        ),
      };
    case "defeated":
      return {
        front: (
          <>
            <Arm look={look} from={[74, 250]} to="C44 276 34 302 32 326" />
            <Hand look={look} x={30} y={356} turn={180} shape="open" />
            <Arm look={look} from={[186, 250]} to="C216 276 226 302 228 326" />
            <Hand look={look} x={230} y={356} turn={180} shape="open" />
          </>
        ),
      };
  }
}

function Foot() {
  return (
    <>
      <path d="M112 420 C96 412 72 414 56 424 C36 434 14 444 14 456 C14 468 32 468 44 461 C48 471 66 471 74 462 C82 471 100 470 106 460 C120 458 124 432 112 420 Z" fill={SKIN} />
      <path d="M44 461 Q52 446 64 440 M74 462 Q80 448 88 442" stroke={SHADE} strokeWidth={5} fill="none" strokeLinecap="round" />
    </>
  );
}

export function LilyPad() {
  return (
    <>
      <g className="ripples" fill="none" stroke="#5fe0d2" strokeWidth={3}>
        <ellipse cx={130} cy={472} rx={258} ry={57} opacity={0.16} />
        <ellipse cx={130} cy={470} rx={224} ry={48} opacity={0.32} />
      </g>
      <ellipse cx={130} cy={472} rx={190} ry={38} fill="#14603f" />
      <path d="M234.5 493.7 A190 38 0 1 1 293.4 481.4 L168 466 Z" fill="#2a9d5c" />
      <path d="M130 462 L-22 451 M130 462 L12 483 M130 462 L272 447" stroke="#238a50" strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={130} cy={462} rx={122} ry={14} fill="#0b3a27" fillOpacity={0.45} />
    </>
  );
}

type Props = { mood: Mood; outfit?: Outfit };

export default function Frog({ mood, outfit = "suit" }: Props) {
  const face = FACES[mood];
  const look = OUTFITS[outfit];
  const { back, front, top } = poseFor(mood, look);
  return (
    <svg
      className="frog"
      viewBox="-90 -70 440 590"
      role="img"
      aria-label={outfit === "suit" ? `Frog looking ${mood}` : `Frog looking ${mood}, dressed as a ${outfit}`}
    >
      <LilyPad />
      <g className="frog-body" key={`${mood}-${outfit}`}>
        {back}
        <Foot />
        <g transform="translate(260 0) scale(-1 1)">
          <Foot />
        </g>
        <path d="M56 344 H204 L208 424 Q176 434 142 424 L134 392 H126 L118 424 Q84 434 52 424 Z" fill={look.legs} />
        <path d="M182 356 H205 L208 424 Q194 429 180 429 Z M116 392 H126 L118 424 Q110 427 102 428 Z" fill={INK} fillOpacity={0.22} />
        {look.body}
        {front}

        <g transform={face.tilt}>
          <path d="M58 206 Q130 240 202 206 L196 190 H64 Z" fill={INK} fillOpacity={0.18} />
          <path d="M22 150 C22 96 64 72 130 72 C196 72 238 96 238 150 C238 200 196 214 130 214 C64 214 22 200 22 150 Z" fill={SKIN} />
          <path d="M40 176 C70 204 190 204 220 176 C210 206 176 214 130 214 C84 214 50 206 40 176 Z" fill={SHADE} />
          {look.hidesBrows && <path d="M82 36 H178 V92 H82 Z" fill={SHADE} />}
          <circle cx={82} cy={92} r={48} fill={SKIN} />
          <circle cx={178} cy={92} r={48} fill={SKIN} />
          <FrogEye cx={82} eye={face.eye} />
          <FrogEye cx={178} eye={face.eye} />

          <ellipse cx={54} cy={156} rx={14} ry={8} fill="#ff9b8f" fillOpacity={0.85} />
          <ellipse cx={206} cy={156} rx={14} ry={8} fill="#ff9b8f" fillOpacity={0.85} />
          <path
            d={face.mouth}
            stroke={INK}
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={face.open ? INK : "none"}
          />
          {face.open && <path d="M110 182 Q130 171 150 182 Q142 195 130 195 Q118 195 110 182 Z" fill="#ff6b6b" />}

          {!look.hidesBrows &&
            face.brows.map((d) => <path key={d} d={d} stroke={LINE} strokeWidth={14} fill="none" strokeLinecap="round" />)}
          {look.head}
          {mood === "defeated" && <path d="M226 74 q13 20 0 29 q-13 -9 0 -29 Z" fill="#7cc8ff" />}
        </g>
        {top}
      </g>
    </svg>
  );
}
