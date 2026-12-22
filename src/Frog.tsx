export type Mood = "idle" | "curious" | "thinking" | "confident" | "celebrating" | "defeated";

type Palette = { skin: string; shade: string; line: string };

const FROG_GREEN: Palette = { skin: "#3fd17a", shade: "#2fb366", line: "#1c8f4d" };

type Eye = { lid: number; px: number; py: number; happy?: boolean };

// Everything that changes between moods lives in this table
const FACES: Record<Mood, { eye: Eye; brows: [string, string]; mouth: string; mouthFill?: boolean }> = {
  idle: {
    eye: { lid: 0, px: 4, py: 4 },
    brows: ["M52 34 Q82 22 112 32", "M148 32 Q178 22 208 34"],
    mouth: "M100 160 Q130 182 160 160",
  },
  curious: {
    eye: { lid: 0, px: 10, py: -8 },
    brows: ["M52 38 Q82 30 112 36", "M150 20 Q180 6 208 22"],
    mouth: "M122 168 a8 9 0 1 0 16 0 a8 9 0 1 0 -16 0",
    mouthFill: true,
  },
  thinking: {
    eye: { lid: 46, px: 12, py: 14 },
    brows: ["M52 36 Q82 26 112 34", "M148 34 Q178 26 208 36"],
    mouth: "M104 168 L150 172",
  },
  confident: {
    eye: { lid: 36, px: 2, py: 8 },
    brows: ["M52 40 Q82 34 112 38", "M148 24 Q178 12 208 26"],
    mouth: "M98 158 Q134 186 166 152",
  },
  celebrating: {
    eye: { lid: 0, px: 0, py: 0, happy: true },
    brows: ["M52 22 Q82 8 112 20", "M148 20 Q178 8 208 22"],
    mouth: "M96 152 Q130 152 164 152 Q160 196 130 196 Q100 196 96 152 Z",
    mouthFill: true,
  },
  defeated: {
    eye: { lid: 40, px: 0, py: 18 },
    brows: ["M54 42 Q84 40 110 26", "M150 26 Q176 40 206 42"],
    mouth: "M106 176 Q130 162 154 176",
  },
};

function FrogEye({ cx, eye, p, id }: { cx: number; eye: Eye; p: Palette; id: string }) {
  if (eye.happy) {
    return (
      <>
        <circle cx={cx} cy={92} r={40} fill={p.skin} />
        <path d={`M${cx - 24} 102 Q${cx} 70 ${cx + 24} 102`} stroke="#0d1420" strokeWidth={10} fill="none" strokeLinecap="round" />
      </>
    );
  }
  return (
    <>
      <clipPath id={id}>
        <circle cx={cx} cy={92} r={40} />
      </clipPath>
      <circle cx={cx} cy={92} r={40} fill="#fff" />
      <g clipPath={`url(#${id})`}>
        <circle cx={cx + eye.px} cy={96 + eye.py} r={17} fill="#0d1420" />
        <circle cx={cx + eye.px + 6} cy={90 + eye.py} r={5.5} fill="#fff" />
        <circle cx={cx + eye.px - 5} cy={102 + eye.py} r={2.5} fill="#fff" />
        {eye.lid > 0 && <rect x={cx - 42} y={40} width={84} height={eye.lid} fill={p.shade} />}
      </g>
      {eye.lid > 0 && <path d={`M${cx - 40} ${40 + eye.lid} H${cx + 40}`} stroke={p.line} strokeWidth={5} strokeLinecap="round" />}
    </>
  );
}

export default function Frog({ mood, palette = FROG_GREEN, size = 160 }: { mood: Mood; palette?: Palette; size?: number }) {
  const face = FACES[mood];
  const p = palette;
  return (
    <svg viewBox="0 0 260 260" width={size} height={size} role="img" aria-label={`Frog looking ${mood}`}>
      <path d="M30 260 C34 214 70 196 130 196 C190 196 226 214 230 260 Z" fill="#eef3fa" />
      <path d="M121 214 L139 214 L146 260 L114 260 Z" fill="#ff6b2c" />
      <path d="M118 202 L142 202 L139 216 L121 216 Z" fill="#e0551c" />

      <path d="M22 150 C22 96 64 72 130 72 C196 72 238 96 238 150 C238 200 196 214 130 214 C64 214 22 200 22 150 Z" fill={p.skin} />
      <path d="M40 176 C70 204 190 204 220 176 C210 206 176 214 130 214 C84 214 50 206 40 176 Z" fill={p.shade} />
      <circle cx={82} cy={92} r={48} fill={p.skin} />
      <circle cx={178} cy={92} r={48} fill={p.skin} />
      <path d="M50 74 q14 -22 40 -26" stroke="#fff" strokeOpacity={0.5} strokeWidth={7} fill="none" strokeLinecap="round" />

      <FrogEye cx={82} eye={face.eye} p={p} id={`eyeL-${mood}`} />
      <FrogEye cx={178} eye={face.eye} p={p} id={`eyeR-${mood}`} />

      {face.brows.map((d) => (
        <path key={d} d={d} stroke={p.line} strokeWidth={14} fill="none" strokeLinecap="round" />
      ))}

      <ellipse cx={58} cy={160} rx={14} ry={8} fill="#ff9b8f" opacity={0.85} />
      <ellipse cx={202} cy={160} rx={14} ry={8} fill="#ff9b8f" opacity={0.85} />

      <path
        d={face.mouth}
        stroke="#0d1420"
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={face.mouthFill ? "#0d1420" : "none"}
      />
      {mood === "celebrating" && <path d="M112 182 Q130 172 148 182 Q140 194 130 194 Q120 194 112 182 Z" fill="#ff6b6b" />}

      {mood === "curious" && (
        <text x={222} y={60} fontSize={56} fontWeight={800} fill="#83ee80" fontFamily="var(--font-display)">?</text>
      )}
      {mood === "confident" && (
        <path d="M226 52 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 Z" fill="#ffd84d" />
      )}
      {mood === "defeated" && <path d="M224 70 q12 18 0 26 q-12 -8 0 -26 Z" fill="#7cc8ff" />}
      {mood === "celebrating" && (
        <g>
          <rect x={14} y={30} width={10} height={16} rx={2} fill="#ffd84d" transform="rotate(-20 19 38)" />
          <rect x={232} y={40} width={10} height={16} rx={2} fill="#ff6b2c" transform="rotate(25 237 48)" />
          <circle cx={30} cy={110} r={6} fill="#1fd1c1" />
          <circle cx={236} cy={120} r={6} fill="#83ee80" />
          <rect x={120} y={4} width={10} height={16} rx={2} fill="#1fd1c1" transform="rotate(15 125 12)" />
        </g>
      )}
    </svg>
  );
}
