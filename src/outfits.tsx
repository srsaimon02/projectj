import type { ReactNode } from "react";

// body covers the chest, head sits on top of the face, prop is held up in one hand (0,0 is the grip).
// hidesBrows is for hats that come down over the eyebrows. gloves are [colour, shade].
export type Look = {
  sleeve: string;
  sleeveEdge: string;
  legs: string;
  body: ReactNode;
  head?: ReactNode;
  prop?: ReactNode;
  hidesBrows?: boolean;
  gloves?: [string, string];
};

const INK = "#0d1420";
const WHITE = "#eef3fa";
const STEEL = "#c9d5e4";
const GOLD = "#ffd84d";
const WOOD = "#a9713f";

const CHEST = "M60 252 C62 212 92 194 130 194 C168 194 198 212 200 252 L206 352 C206 366 186 372 130 372 C74 372 54 366 54 352 Z";

function torso(fill: string, details?: ReactNode) {
  return (
    <>
      <path d={CHEST} fill={fill} />
      {details}
      <path d="M178 214 C194 224 199 238 200 252 L206 352 C206 362 194 368 168 370 C182 320 186 262 178 214 Z" fill={INK} fillOpacity={0.12} />
    </>
  );
}

const belt = (
  <>
    <path d="M54 348 H206 V356 C206 368 186 374 130 374 C74 374 54 368 54 356 Z" fill={INK} />
    <rect x={118} y={349} width={24} height={20} rx={4} fill={GOLD} />
  </>
);

const collar = <path d="M92 200 L130 236 L168 200 L176 214 L146 244 L130 230 L114 244 L84 214 Z" fill="#fff" stroke="#bccadb" strokeWidth={3} strokeLinejoin="round" />;

const tie = (colour: string, knot: string) => (
  <>
    <path d="M119 228 H141 L138 244 H122 Z" fill={knot} />
    <path d="M122 244 H138 L149 318 L130 338 L111 318 Z" fill={colour} />
  </>
);

// Bib and straps, for aprons and dungarees
const bib = (colour: string, straps: string) => (
  <>
    <path d="M84 206 L92 262 M176 206 L168 262" stroke={straps} strokeWidth={14} />
    <path d="M84 256 H176 L182 318 H204 L208 372 Q130 386 52 372 L56 318 H78 Z" fill={colour} />
  </>
);

const glasses = (frame: string, lens = "none") => (
  <g fill={lens} stroke={frame} strokeWidth={7}>
    <circle cx={82} cy={94} r={46} />
    <circle cx={178} cy={94} r={46} />
    <path d="M124 84 Q130 78 136 84" fill="none" />
  </g>
);

const sleeves = (sleeve: string, sleeveEdge: string) => ({ sleeve, sleeveEdge });

const outfits = {
  suit: {
    ...sleeves(WHITE, "#bccadb"),
    legs: "#294164",
    body: <>{torso(WHITE, <>{collar}{tie("#ff6b2c", "#e0551c")}</>)}{belt}</>,
  },

  chef: {
    ...sleeves("#fff", "#bccadb"),
    legs: "#4a5870",
    body: (
      <>
        {torso("#fff")}
        <path d="M84 210 Q130 240 176 210 L172 232 Q130 256 88 232 Z" fill="#e5484d" />
        <path d="M120 238 L140 238 L152 264 L130 256 L108 264 Z" fill="#c73a40" />
        <path d="M112 282 v.1 M148 282 v.1 M112 304 v.1 M148 304 v.1" stroke="#26364d" strokeWidth={10} strokeLinecap="round" />
        <path d="M56 322 H204 L212 396 Q130 414 48 396 Z" fill={WHITE} />
        <path d="M56 322 H204 L205 334 H55 Z" fill={STEEL} />
        <path d="M96 350 H164 V376 Q130 388 96 376 Z" fill="none" stroke={STEEL} strokeWidth={4} />
      </>
    ),
    head: (
      <>
        <g fill="#fff">
          <circle cx={84} cy={-8} r={32} />
          <circle cx={130} cy={-24} r={38} />
          <circle cx={176} cy={-8} r={32} />
          <path d="M72 4 H188 L182 52 H78 Z" />
        </g>
        <path d="M104 4 V28 M130 0 V28 M156 4 V28" stroke={STEEL} strokeWidth={5} strokeLinecap="round" />
        <path d="M74 32 Q130 44 186 32 L184 56 Q130 68 76 56 Z" fill="#dde6f1" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 36 V-84" stroke="#8fa1b8" strokeWidth={11} strokeLinecap="round" />
        <path d="M0 36 V8" stroke={WOOD} strokeWidth={16} strokeLinecap="round" />
        <path d="M-10 -106 H56 A33 33 0 0 1 -10 -106 Z" fill={STEEL} />
      </>
    ),
  },

  builder: {
    ...sleeves("#35549b", "#22345c"),
    legs: "#3c4a63",
    body: torso(
      "#35549b",
      <>
        <path d="M60 252 C62 220 80 204 100 198 L118 372 C74 371 54 366 54 352 Z M200 252 C198 220 180 204 160 198 L142 372 C186 371 206 366 206 352 Z" fill="#ff8a1f" />
        <path d="M56 306 H112 M148 306 H204 M80 214 L88 370 M180 214 L172 370" stroke="#f4f7b0" strokeWidth={12} />
      </>,
    ),
    head: (
      <>
        <path d="M52 46 C52 -14 88 -40 130 -40 C172 -40 208 -14 208 46 Z" fill="#ffd02e" />
        <path d="M172 -30 C194 -14 208 10 208 46 H182 C184 12 182 -8 172 -30 Z" fill="#e9b008" />
        <path d="M114 -44 H146 L150 44 H110 Z" fill="#ffe071" />
        <path d="M34 44 Q130 22 226 44 Q230 58 218 60 Q130 42 42 60 Q30 58 34 44 Z" fill="#f2bb12" />
        <path d="M72 14 Q78 -10 96 -20" stroke="#fff" strokeOpacity={0.7} strokeWidth={7} fill="none" strokeLinecap="round" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 -46 V-16" stroke="#8fa1b8" strokeWidth={9} />
        <path d="M0 -122 L30 -56 Q28 -44 0 -44 Q-28 -44 -30 -56 Z" fill={STEEL} />
        <path d="M0 -122 L30 -56 Q28 -44 0 -44 Z" fill="#a9b8cb" />
        <path d="M0 -18 V30" stroke={WOOD} strokeWidth={16} strokeLinecap="round" />
      </>
    ),
  },

  medic: {
    ...sleeves("#2aa7b8", "#1c7886"),
    legs: "#23909f",
    body: torso(
      "#2aa7b8",
      <>
        <path d="M94 198 L130 252 L166 198 Z" fill="#2fb366" stroke="#1f8796" strokeWidth={8} />
        <path d="M80 206 C76 262 100 274 116 276 M180 206 C184 246 172 262 166 280" stroke="#26364d" strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={166} cy={292} r={14} fill={STEEL} />
        <circle cx={166} cy={292} r={7} fill="#8fa1b8" />
        <path d="M72 312 H112 V344 H72 Z" fill="none" stroke="#1f8796" strokeWidth={5} />
      </>,
    ),
    head: (
      <>
        <path d="M46 56 C40 -6 82 -36 130 -36 C178 -36 220 -6 214 56 Q130 34 46 56 Z" fill="#35bccd" />
        <path d="M46 56 Q44 42 46 32 Q130 8 214 32 Q216 42 214 56 Q130 34 46 56 Z" fill="#1f8796" />
        <path d="M118 -28 H142 V-16 H154 V0 H142 V10 H118 V0 H106 V-16 H118 Z" fill="#fff" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 26 V-88" stroke="#fff" strokeWidth={24} strokeLinecap="round" />
        <path d="M0 -30 V-62" stroke="#e5484d" strokeWidth={8} strokeLinecap="round" />
        <path d="M4 -88 H14 M4 -74 H14 M4 -60 H14 M4 -46 H14" stroke="#8fa1b8" strokeWidth={3} />
      </>
    ),
  },

  farmer: {
    ...sleeves("#d9484d", "#8f2a31"),
    legs: "#3b6fc4",
    body: torso(
      "#d9484d",
      <>
        <path d="M58 236 H202 M56 266 H204 M112 198 V260 M148 198 V260" stroke="#a8323a" strokeWidth={7} strokeOpacity={0.7} />
        {bib("#3b6fc4", "#3b6fc4")}
        <path d="M104 292 H156 V326 Q130 336 104 326 Z" fill="none" stroke="#2c56a0" strokeWidth={5} />
        <path d="M94 268 v.1 M166 268 v.1" stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
      </>,
    ),
    head: (
      <>
        <path d="M68 40 C68 -20 90 -40 130 -34 C170 -40 192 -20 192 40 Z" fill="#f0c75e" />
        <path d="M67 26 Q130 44 193 26 V48 H67 Z" fill="#d9484d" />
        <path d="M-4 34 Q130 62 264 34 Q244 70 130 72 Q16 70 -4 34 Z" fill="#f0c75e" />
        <path d="M30 54 Q130 70 230 54 M88 -8 L104 6 M118 -18 L134 -2 M150 -14 L166 2" stroke="#d2a53a" strokeWidth={4} fill="none" strokeLinecap="round" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 110 V-60" stroke={WOOD} strokeWidth={12} strokeLinecap="round" />
        <path d="M-26 -112 V-80 Q-26 -60 0 -60 Q26 -60 26 -80 V-112 M0 -60 V-116" stroke={STEEL} strokeWidth={8} fill="none" strokeLinecap="round" />
      </>
    ),
  },

  police: {
    ...sleeves("#35549b", "#22345c"),
    legs: "#22345c",
    body: (
      <>
        {torso(
          "#35549b",
          <>
            <path d="M94 200 L130 236 L166 200 L172 214 L146 240 L130 230 L114 240 L88 214 Z" fill={WHITE} />
            {tie(INK, INK)}
            <path d="M166 256 L182 263 V278 Q180 290 166 296 Q152 290 150 278 V263 Z" fill={STEEL} />
            <circle cx={166} cy={276} r={6} fill={GOLD} />
          </>,
        )}
        {belt}
      </>
    ),
    head: (
      <>
        <path d="M20 -2 C40 -42 84 -48 130 -48 C176 -48 220 -42 240 -2 C230 18 216 24 206 28 H54 C44 24 30 18 20 -2 Z" fill="#35549b" />
        <path d="M54 22 H206 V48 H54 Z" fill={INK} />
        <path d="M58 28.5 H202" stroke="#fff" strokeWidth={11} strokeDasharray="12 12" />
        <path d="M70 39.5 H202" stroke="#fff" strokeWidth={11} strokeDasharray="12 12" />
        <path d="M44 46 Q130 32 216 46 Q212 72 130 66 Q48 72 44 46 Z" fill={INK} />
        <path d="M66 54 Q120 44 160 48" stroke="#5b6f92" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M130 -36 L150 -28 V-10 Q148 6 130 14 Q112 6 110 -10 V-28 Z" fill={STEEL} />
        <circle cx={130} cy={-12} r={8} fill={GOLD} />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M-12 -60 V-104" stroke="#8fa1b8" strokeWidth={8} strokeLinecap="round" />
        <rect x={-23} y={-70} width={46} height={96} rx={9} fill="#4a5e7a" stroke="#8fa1b8" strokeWidth={4} />
        <path d="M-11 -54 H11 M-11 -44 H11 M-11 -34 H11" stroke="#c9d5e4" strokeWidth={4} strokeLinecap="round" />
      </>
    ),
  },

  blacksmith: {
    ...sleeves("#6b7a90", "#465266"),
    legs: "#3c4a63",
    body: torso(
      "#6b7a90",
      <>
        {bib("#8a5a34", "#6d4425")}
        <path d="M100 318 H160 V350 H100 Z" fill="#6d4425" />
      </>,
    ),
    head: (
      <>
        <path d="M212 40 Q240 34 246 52 Q232 56 222 50 Q238 66 230 78 Q214 68 210 50 Z" fill="#a22c33" />
        <path d="M44 54 C40 0 80 -26 130 -26 C180 -26 220 0 216 54 Q130 24 44 54 Z" fill="#c73a40" />
        <path d="M44 54 Q42 44 44 34 Q130 6 216 34 Q218 44 216 54 Q130 24 44 54 Z" fill="#a22c33" />
        <path d="M92 2 v.1 M130 -8 v.1 M168 2 v.1" stroke="#fff" strokeOpacity={0.85} strokeWidth={10} strokeLinecap="round" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 44 V-60" stroke={WOOD} strokeWidth={15} strokeLinecap="round" />
        <path d="M-36 -96 H34 Q42 -96 42 -88 V-64 Q42 -56 34 -56 H-36 L-46 -66 V-86 Z" fill="#8fa1b8" />
        <path d="M-36 -96 H34 Q42 -96 42 -88 V-80 H-46 V-86 Z" fill={STEEL} />
      </>
    ),
  },

  firefighter: {
    ...sleeves("#d9a441", "#8a6420"),
    legs: "#b98931",
    body: torso(
      "#d9a441",
      <>
        <path d="M130 200 V372" stroke="#8a6420" strokeWidth={5} />
        <path d="M58 266 H202 M55 334 H205" stroke="#f4f7b0" strokeWidth={17} />
        <path d="M58 266 H202 M55 334 H205" stroke={STEEL} strokeWidth={6} />
        <path d="M92 200 L130 226 L168 200 L174 216 L130 242 L86 216 Z" fill="#8a6420" />
      </>,
    ),
    head: (
      <>
        <path d="M46 46 C46 -18 84 -44 130 -44 C176 -44 214 -18 214 46 Z" fill="#e5484d" />
        <path d="M118 -50 H142 L148 44 H112 Z" fill="#f1767a" />
        <path d="M22 48 Q130 20 238 48 Q236 66 224 66 Q130 46 36 66 Q24 66 22 48 Z" fill="#b9333a" />
        <path d="M130 -26 L150 -18 V2 Q148 18 130 26 Q112 18 110 2 V-18 Z" fill={GOLD} />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 60 V-104" stroke={WOOD} strokeWidth={12} strokeLinecap="round" />
        <path d="M6 -104 H-10 L-44 -114 Q-54 -88 -44 -62 L-10 -74 H6 Z" fill="#e5484d" />
        <path d="M-44 -114 Q-54 -88 -44 -62 L-36 -65 Q-44 -88 -36 -111 Z" fill={STEEL} />
        <path d="M6 -98 L34 -88 L6 -78 Z" fill={STEEL} />
      </>
    ),
  },

  scientist: {
    ...sleeves("#fff", "#bccadb"),
    legs: "#294164",
    body: (
      <>
        {torso("#4b8fd6", <path d="M60 252 C62 220 78 206 98 199 L124 372 C74 371 54 366 54 352 Z M200 252 C198 220 182 206 162 199 L136 372 C186 371 206 366 206 352 Z" fill="#fff" />)}
        <path d="M56 350 L50 398 Q88 408 122 396 L122 366 Z M204 350 L210 398 Q172 408 138 396 L138 366 Z" fill={WHITE} />
        <path d="M98 199 L84 250 L112 284 M162 199 L176 250 L148 284" stroke="#bccadb" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <path d="M164 296 H190" stroke="#bccadb" strokeWidth={5} />
        <path d="M170 280 V296 M180 284 V296" stroke="#e5484d" strokeWidth={5} />
      </>
    ),
    head: (
      <>
        <g fill="#f4f8fb">
          <path d="M36 66 Q4 70 2 44 Q14 48 20 42 Q4 28 16 10 Q24 24 36 20 Q32 4 48 -2 Q50 20 62 28 Q42 40 36 66 Z" />
          <path d="M224 66 Q256 70 258 44 Q246 48 240 42 Q256 28 244 10 Q236 24 224 20 Q228 4 212 -2 Q210 20 198 28 Q218 40 224 66 Z" />
        </g>
        {glasses(INK, "rgba(124, 200, 255, 0.16)")}
      </>
    ),
    prop: (
      <>
        <path d="M-11 -22 V-6 L-40 40 H40 L11 -6 V-22 Z" transform="translate(0 -70)" fill="#dff1ff" fillOpacity={0.55} />
        <path d="M-25 -52 H25 L40 -30 H-40 Z" fill="#83ee80" />
        <path d="M-11 -92 V-76 L-40 -30 H40 L11 -76 V-92 M-18 -92 H18" stroke="#dff1ff" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M-6 -108 v.1 M10 -120 v.1" stroke="#83ee80" strokeWidth={13} strokeLinecap="round" />
        <path d="M0 -28 V12" stroke="#dff1ff" strokeOpacity={0.5} strokeWidth={12} />
      </>
    ),
  },

  teacher: {
    ...sleeves("#8c5bb5", "#5d3a7d"),
    legs: "#4a5870",
    body: torso(
      WHITE,
      <>
        {collar}
        {tie("#2aa7b8", "#1f8796")}
        <path d="M60 252 C62 220 78 206 96 200 L118 330 V372 C74 371 54 366 54 352 Z M200 252 C198 220 182 206 164 200 L142 330 V372 C186 371 206 366 206 352 Z" fill="#8c5bb5" />
        <path d="M66 318 H102 M158 318 H194" stroke="#5d3a7d" strokeWidth={5} strokeLinecap="round" />
      </>,
    ),
    head: glasses("#5b3a1e"),
    prop: (
      <>
        <path d="M-34 -78 H30 Q38 -78 38 -70 V10 Q38 18 30 18 H-34 Z" fill="#c73a40" />
        <path d="M-24 6 H38 V10 Q38 18 30 18 H-24 Q-30 12 -24 6 Z" fill={WHITE} />
        <path d="M-12 -54 H20 M-12 -40 H12" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      </>
    ),
  },

  artist: {
    ...sleeves("#f4f8fb", "#bccadb"),
    legs: "#294164",
    body: torso(
      "#f4f8fb",
      <>
        <path d="M70 226 H190 M60 250 H200 M59 274 H202 M58 298 H203 M56 322 H204 M55 346 H205" stroke="#294164" strokeWidth={9} />
        <path d="M88 204 Q130 236 172 204 L166 224 Q130 250 94 224 Z" fill="#e5484d" />
        <path d="M96 226 L82 262 L106 252 Z" fill="#c73a40" />
      </>,
    ),
    head: (
      <>
        <path d="M52 40 Q20 10 72 -18 Q140 -48 206 -12 Q236 10 208 38 Q130 20 52 40 Z" fill="#e5484d" />
        <path d="M54 34 Q130 14 208 34 L206 48 Q130 28 56 48 Z" fill="#a22c33" />
        <path d="M130 -32 Q132 -46 142 -50" stroke="#a22c33" strokeWidth={9} strokeLinecap="round" fill="none" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 48 L0 -58" stroke={WOOD} strokeWidth={11} strokeLinecap="round" />
        <path d="M-8 -78 H8 V-54 H-8 Z" fill="#8fa1b8" />
        <path d="M-10 -78 Q-16 -104 4 -124 Q18 -100 10 -78 Z" fill="#ff6b2c" />
      </>
    ),
  },

  mechanic: {
    ...sleeves("#8fa1b8", "#5f7088"),
    legs: "#2f62b3",
    body: torso(
      "#8fa1b8",
      <>
        {bib("#2f62b3", "#234a89")}
        <rect x={106} y={280} width={48} height={24} rx={5} fill={WHITE} />
        <path d="M114 292 H146" stroke="#e5484d" strokeWidth={5} strokeLinecap="round" />
        <path d="M94 268 v.1 M166 268 v.1" stroke={STEEL} strokeWidth={12} strokeLinecap="round" />
      </>,
    ),
    head: (
      <>
        <path d="M54 44 C50 -10 86 -34 130 -34 C174 -34 210 -10 206 44 Q130 20 54 44 Z" fill="#2f62b3" />
        <path d="M50 44 Q130 18 206 44 Q242 48 248 62 Q200 60 130 50 Q80 48 50 56 Z" fill="#234a89" />
        <path d="M130 -36 v.1" stroke="#234a89" strokeWidth={14} strokeLinecap="round" />
        <circle cx={130} cy={2} r={17} fill="#ff6b2c" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 40 V-66" stroke={STEEL} strokeWidth={17} strokeLinecap="round" />
        <path d="M-14 -118 L-14 -96 L0 -86 L14 -96 L14 -118 Q32 -108 30 -88 Q26 -62 0 -62 Q-26 -62 -30 -88 Q-32 -108 -14 -118 Z" fill={STEEL} />
      </>
    ),
  },

  driver: {
    ...sleeves("#a9cdf0", "#6d95bd"),
    legs: "#294164",
    body: (
      <>
        {torso(
          "#a9cdf0",
          <>
            <path d="M60 252 C62 220 78 206 98 199 L128 290 V372 C74 371 54 366 54 352 Z M200 252 C198 220 182 206 162 199 L132 290 V372 C186 371 206 366 206 352 Z" fill="#294164" />
            <path d="M130 312 v.1 M130 334 v.1" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
            <path d="M68 270 H98" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
          </>,
        )}
      </>
    ),
    head: (
      <>
        <path d="M46 40 Q40 -6 84 -22 Q150 -40 204 -6 Q222 10 214 40 Q130 14 46 40 Z" fill="#4a6791" />
        <path d="M44 44 Q130 14 216 44 Q214 66 130 60 Q46 66 44 44 Z" fill="#1d3150" />
        <path d="M130 -30 V14" stroke="#1d3150" strokeWidth={4} strokeOpacity={0.5} />
      </>
    ),
    hidesBrows: true,
    prop: (
      <g transform="translate(0 -44)" fill="none" stroke="#5b6f92" strokeWidth={13}>
        <circle r={44} />
        <path d="M-42 -4 H42 M0 0 V42" strokeWidth={10} />
        <circle r={10} fill={STEEL} stroke="none" />
      </g>
    ),
  },

  pilot: {
    ...sleeves("#fff", "#bccadb"),
    legs: "#1d2c47",
    body: (
      <>
        {torso(
          "#fff",
          <>
            {collar}
            {tie("#1d2c47", INK)}
            <path d="M60 236 L88 210 L98 220 L68 248 Z M200 236 L172 210 L162 220 L192 248 Z" fill="#1d2c47" />
            <path d="M72 232 L82 242 M80 224 L90 234 M188 232 L178 242 M180 224 L170 234" stroke={GOLD} strokeWidth={4} />
            <path d="M150 278 L170 270 L190 278 L170 286 Z" fill={GOLD} />
          </>,
        )}
        {belt}
      </>
    ),
    head: (
      <>
        <path d="M18 0 C40 -44 84 -50 130 -50 C176 -50 220 -44 242 0 C230 18 216 24 206 28 H54 C44 24 30 18 18 0 Z" fill="#fff" />
        <path d="M54 20 H206 V48 H54 Z" fill="#1d2c47" />
        <path d="M54 44 H206" stroke={GOLD} strokeWidth={6} />
        <path d="M44 48 Q130 34 216 48 Q212 74 130 68 Q48 74 44 48 Z" fill={INK} />
        <path d="M84 -8 L118 -16 H142 L176 -8 L142 4 L130 16 L118 4 Z" fill={GOLD} />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M-46 -70 L60 -112 L16 -14 L-2 -50 Z" fill="#fff" />
        <path d="M60 -112 L-2 -50 L-4 -14 L8 -32 Z" fill={STEEL} />
      </>
    ),
  },

  shopkeeper: {
    ...sleeves("#f6e3b4", "#c7ab6b"),
    legs: "#4a5870",
    body: torso(
      "#f6e3b4",
      <>
        {bib("#2a9d5c", "#1f7a46")}
        <rect x={104} y={270} width={52} height={22} rx={5} fill={WHITE} />
        <path d="M112 281 H148" stroke="#8fa1b8" strokeWidth={5} strokeLinecap="round" />
        <path d="M96 326 H164 V352 Q130 362 96 352 Z" fill="none" stroke="#1f7a46" strokeWidth={5} />
      </>,
    ),
    head: (
      <>
        <path d="M46 44 Q50 16 130 12 Q210 16 214 44 Q130 22 46 44 Z" fill="#1f7a46" />
        <path d="M34 58 Q40 40 130 36 Q220 40 226 58 Q130 44 34 58 Z" fill="#2a9d5c" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <g transform="translate(4 -58) rotate(-20)">
        <path d="M-10 62 V40" stroke={STEEL} strokeWidth={5} />
        <path d="M-34 -30 L-10 -54 H30 Q38 -54 38 -46 V38 Q38 46 30 46 H-26 Q-34 46 -34 38 Z" fill="#ff6b2c" />
        <circle cx={-8} cy={-28} r={8} fill="#7a2f10" />
        <path d="M12 -14 Q-4 -20 -4 -4 Q-4 4 -8 24 H16 M-12 4 H8" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  },

  judge: {
    ...sleeves("#3a2d4d", "#6b5a86"),
    legs: "#241b32",
    body: (
      <>
        {torso("#3a2d4d", <path d="M76 212 L96 372 M184 212 L164 372" stroke="#a22c33" strokeWidth={18} />)}
        <path d="M56 340 H204 L214 410 Q130 430 46 410 Z" fill="#3a2d4d" />
        <path d="M84 340 L78 416 M176 340 L182 416" stroke="#a22c33" strokeWidth={18} />
        <path d="M104 214 H156 L150 236 H110 Z M112 236 H128 L124 284 H104 Z M132 236 H148 L156 284 H136 Z" fill="#fff" />
      </>
    ),
    head: (
      <>
        <path d="M34 130 Q8 130 14 96 Q4 60 34 44 Q36 -4 84 -16 Q130 -36 176 -16 Q224 -4 226 44 Q256 60 246 96 Q252 130 226 130 Q214 118 224 92 Q214 44 178 46 Q130 26 82 46 Q46 44 36 92 Q46 118 34 130 Z" fill="#e6e0d2" />
        <path d="M56 22 Q68 10 80 22 M92 6 Q104 -6 116 6 M144 6 Q156 -6 168 6 M180 22 Q192 10 204 22 M18 82 Q28 72 34 84 M226 84 Q232 72 242 82 M18 110 Q26 100 34 112 M226 112 Q234 100 242 110" stroke="#b9b09b" strokeWidth={5} fill="none" strokeLinecap="round" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <g transform="rotate(14)">
        <path d="M0 44 V-66" stroke="#8a5a34" strokeWidth={12} strokeLinecap="round" />
        <rect x={-38} y={-98} width={76} height={42} rx={8} fill="#a9713f" />
        <path d="M-24 -98 V-56 M24 -98 V-56" stroke={GOLD} strokeWidth={7} />
      </g>
    ),
  },

  cleaner: {
    ...sleeves("#6fb7e6", "#3f7fab"),
    legs: "#4a5870",
    gloves: ["#ffd84d", "#d2a53a"],
    body: torso(
      "#6fb7e6",
      <>
        {bib("#f4f8fb", STEEL)}
        <path d="M96 318 H164 V348 Q130 358 96 348 Z" fill="none" stroke={STEEL} strokeWidth={5} />
      </>,
    ),
    head: (
      <>
        <path d="M44 54 C40 0 80 -26 130 -26 C180 -26 220 0 216 54 Q130 24 44 54 Z" fill="#ff9fb8" />
        <path d="M44 54 Q42 44 44 34 Q130 6 216 34 Q218 44 216 54 Q130 24 44 54 Z" fill="#e0708f" />
        <path d="M130 14 Q96 -22 92 4 Q92 24 130 14 Q168 24 168 4 Q164 -22 130 14 Z" fill="#e0708f" />
        <circle cx={130} cy={12} r={9} fill="#ff9fb8" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M-22 30 V-30 Q-22 -46 -8 -50 V-62 H8 V-50 Q22 -46 22 -30 V30 Z" fill="#7cc8ff" />
        <path d="M-34 -84 H16 V-62 H-16 L-22 -54 L-28 -58 L-24 -70 H-34 Z" fill="#e5484d" />
        <path d="M-50 -92 v.1 M-60 -78 v.1 M-52 -64 v.1" stroke="#dff1ff" strokeWidth={9} strokeLinecap="round" />
      </>
    ),
  },

  coach: {
    ...sleeves("#e5484d", "#9c2a30"),
    legs: "#294164",
    body: torso(
      "#e5484d",
      <>
        <path d="M130 200 V372" stroke="#fff" strokeWidth={5} />
        <path d="M74 214 L66 366 M186 214 L194 366" stroke="#fff" strokeWidth={7} />
        <path d="M94 204 Q104 270 130 284 Q156 270 166 204" stroke={GOLD} strokeWidth={5} fill="none" />
        <path d="M116 280 H148 V292 A14 14 0 1 1 122 300 L116 296 Z" fill={STEEL} />
      </>,
    ),
    head: (
      <>
        <path d="M38 62 Q36 46 44 34 Q82 18 130 30 Q178 18 216 34 Q224 46 222 62 Q178 38 130 50 Q82 38 38 62 Z" fill="#fff" />
        <path d="M40 52 Q82 28 130 40 Q178 28 220 52" stroke="#e5484d" strokeWidth={6} fill="none" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <g transform="translate(0 -54)" fill="none" stroke="#a5491b" strokeWidth={4}>
        <circle r={40} fill="#ff8a3d" />
        <path d="M-40 0 H40 M0 -40 V40 M-29 -28 Q-6 0 -29 28 M29 -28 Q6 0 29 28" />
      </g>
    ),
  },

  programmer: {
    ...sleeves("#7257c9", "#4b3792"),
    legs: "#294164",
    body: torso(
      "#7257c9",
      <>
        <path d="M80 208 Q130 262 180 208 L170 196 H90 Z" fill="#5a43a8" />
        <path d="M112 236 V286 M148 236 V280" stroke={WHITE} strokeWidth={5} strokeLinecap="round" />
        <path d="M84 316 H176 L188 360 H72 Z" fill="#5a43a8" />
      </>,
    ),
    head: (
      <>
        <path d="M30 118 C18 24 78 2 130 2 C182 2 242 24 230 118" stroke="#26364d" strokeWidth={13} fill="none" />
        <rect x={10} y={94} width={34} height={58} rx={15} fill="#26364d" />
        <rect x={216} y={94} width={34} height={58} rx={15} fill="#26364d" />
        <path d="M234 146 Q232 186 184 188" stroke="#26364d" strokeWidth={6} fill="none" />
        <circle cx={182} cy={188} r={8} fill="#83ee80" />
      </>
    ),
    prop: (
      <>
        <path d="M22 -46 Q48 -46 46 -24 Q44 -4 20 -6" stroke={WHITE} strokeWidth={9} fill="none" />
        <path d="M-28 -62 H28 V4 Q28 16 16 16 H-16 Q-28 16 -28 4 Z" fill={WHITE} />
        <path d="M-10 -36 L-18 -26 L-10 -16 M8 -36 L16 -26 L8 -16" stroke="#7257c9" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-10 -76 Q-18 -88 -10 -98 M10 -76 Q2 -88 10 -98" stroke="#cfe3e8" strokeOpacity={0.7} strokeWidth={5} fill="none" strokeLinecap="round" />
      </>
    ),
  },

  stylist: {
    ...sleeves("#ff9fb8", "#c26681"),
    legs: "#294164",
    body: torso(
      "#ff9fb8",
      <>
        {bib("#26364d", "#1a2536")}
        <path d="M96 314 H164 V348 H96 Z" fill="none" stroke="#4a5e7a" strokeWidth={5} />
        <path d="M112 330 V296 M124 330 V300" stroke={STEEL} strokeWidth={7} strokeLinecap="round" />
      </>,
    ),
    head: (
      <path d="M72 40 Q48 -4 92 -26 Q150 -56 206 -34 Q232 -20 222 4 Q214 -8 200 -4 Q212 14 190 40 Q164 18 130 30 Q96 18 72 40 Z M100 14 Q134 -18 186 -14" fill="#7257c9" stroke="#4b3792" strokeWidth={5} strokeLinejoin="round" transform="translate(-4 18)" />
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M-6 -30 L22 -112 M6 -30 L-22 -112" stroke={STEEL} strokeWidth={12} strokeLinecap="round" />
        <circle cy={-46} r={6} fill="#5b6f92" />
        <path d="M-20 -14 a15 15 0 1 0 .1 0 M20 -14 a15 15 0 1 0 .1 0" stroke="#e5484d" strokeWidth={9} fill="none" />
      </>
    ),
  },

  soldier: {
    ...sleeves("#6f7f45", "#465228"),
    legs: "#5f6d3a",
    body: (
      <>
        {torso(
          "#6f7f45",
          <>
            <path d="M70 236 q24 -16 40 6 q-6 22 -34 16 Z M150 226 q30 -10 38 14 q-14 20 -36 6 Z M84 306 q30 -14 42 8 q-12 22 -40 12 Z M150 296 q24 -16 44 2 q-4 26 -36 20 Z" fill="#4c5a2b" />
            <path d="M112 262 q20 -10 30 6 q-10 16 -30 8 Z M64 280 q14 -8 22 4 q-8 10 -22 6 Z" fill="#a3a36a" />
            <path d="M94 200 L130 232 L166 200" stroke="#465228" strokeWidth={9} fill="none" />
          </>,
        )}
        {belt}
      </>
    ),
    head: (
      <>
        <path d="M38 58 C30 -14 78 -42 130 -42 C182 -42 230 -14 222 58 Q130 30 38 58 Z" fill="#6f7f45" />
        <path d="M66 -4 q28 -22 48 0 q-10 24 -44 16 Z M150 -20 q36 -4 44 22 q-22 18 -42 0 Z M178 28 q22 -10 34 8 q-8 14 -32 6 Z" fill="#4c5a2b" />
        <path d="M38 58 Q36 48 37 40 Q130 12 223 40 Q224 48 222 58 Q130 30 38 58 Z" fill="#4c5a2b" />
      </>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M-34 -72 L-30 -10 H-6 L-4 -72 Z M4 -72 L6 -10 H30 L34 -72 Z" fill="#8b9468" />
        <path d="M-6 -50 H6 V-30 H-6 Z" fill="#5f6d3a" />
        <path d="M-36 -76 H-2 M2 -76 H36" stroke="#7cc8ff" strokeWidth={9} strokeLinecap="round" />
      </>
    ),
  },

  astronaut: {
    ...sleeves("#f4f8fb", "#a9b8cb"),
    legs: "#dbe4ef",
    gloves: ["#ff8a3d", "#c75f1c"],
    body: torso(
      "#f4f8fb",
      <>
        <rect x={88} y={262} width={84} height={58} rx={10} fill="#8fa1b8" />
        <path d="M104 280 v.1 M124 280 v.1" stroke="#e5484d" strokeWidth={12} strokeLinecap="round" />
        <path d="M104 302 H156 M144 280 H156" stroke={WHITE} strokeWidth={7} strokeLinecap="round" />
        <path d="M56 346 H204" stroke="#ff8a3d" strokeWidth={11} />
        <path d="M66 208 Q130 248 194 208 L198 226 Q130 268 62 226 Z" fill="#8fa1b8" />
      </>,
    ),
    head: (
      <>
        <circle cx={130} cy={104} r={132} fill="#cfe9ff" fillOpacity={0.16} stroke="#f4f8fb" strokeWidth={9} />
        <path d="M34 60 Q56 6 104 -4" stroke="#fff" strokeOpacity={0.75} strokeWidth={10} fill="none" strokeLinecap="round" />
      </>
    ),
    prop: (
      <>
        <path d="M0 50 V-112" stroke={STEEL} strokeWidth={8} strokeLinecap="round" />
        <path d="M2 -112 H64 L54 -88 L64 -64 H2 Z" fill="#7257c9" />
        <path d="M30 -102 l4.5 9.5 l10 1 l-7.5 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7.5 -7 l10 -1 Z" fill={GOLD} />
      </>
    ),
  },

  performer: {
    ...sleeves("#a83fa0", "#6f2369"),
    legs: "#26364d",
    body: torso(
      "#fff",
      <>
        <path d="M60 252 C62 220 78 206 98 199 L124 310 V372 C74 371 54 366 54 352 Z M200 252 C198 220 182 206 162 199 L136 310 V372 C186 371 206 366 206 352 Z" fill="#a83fa0" />
        <path d="M98 199 L82 256 L122 304 M162 199 L178 256 L138 304" stroke={GOLD} strokeWidth={8} fill="none" strokeLinejoin="round" />
        <path d="M130 234 L104 220 V250 Z M130 234 L156 220 V250 Z" fill={GOLD} strokeLinejoin="round" />
        <path d="M76 300 v.1 M92 330 v.1 M184 300 v.1 M168 330 v.1" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
      </>,
    ),
    head: (
      <g transform="rotate(-7 130 40)">
        <path d="M78 34 L72 -54 Q130 -68 188 -54 L182 34 Z" fill="#6f2369" />
        <path d="M78 34 L76 8 Q130 22 184 8 L182 34 Z" fill={GOLD} />
        <path d="M36 36 Q130 60 224 36 Q222 58 130 62 Q38 58 36 36 Z" fill="#a83fa0" />
      </g>
    ),
    hidesBrows: true,
    prop: (
      <>
        <path d="M0 44 V-58" stroke="#5b6f92" strokeWidth={17} strokeLinecap="round" />
        <path d="M-15 -60 H15" stroke={GOLD} strokeWidth={9} strokeLinecap="round" />
        <circle cy={-86} r={26} fill="#8fa1b8" />
        <path d="M-22 -96 H22 M-25 -84 H25 M-20 -72 H20 M-10 -109 V-63 M10 -109 V-63" stroke="#5b6f92" strokeWidth={3} />
      </>
    ),
  },

  carer: {
    ...sleeves("#b48be0", "#7f59aa"),
    legs: "#4a5870",
    body: torso(
      "#b48be0",
      <>
        <path d="M96 198 L130 240 L164 198" stroke="#fff" strokeWidth={9} fill="none" strokeLinejoin="round" />
        <path d="M130 240 V372" stroke="#7f59aa" strokeWidth={4} />
        <rect x={148} y={266} width={38} height={26} rx={5} fill="#fff" />
        <path d="M156 279 H178" stroke="#e5484d" strokeWidth={5} strokeLinecap="round" />
        <path d="M70 318 H112 V352 H72 Z M148 318 H190 L189 352 H148 Z" fill="none" stroke="#7f59aa" strokeWidth={5} />
      </>,
    ),
    prop: (
      <>
        <path d="M0 40 Q-10 0 0 -44" stroke={STEEL} strokeWidth={4} fill="none" />
        <path d="M0 -44 C-60 -82 -44 -126 -18 -122 Q-4 -120 0 -106 Q4 -120 18 -122 C44 -126 60 -82 0 -44 Z" fill="#ff5d73" />
        <path d="M-26 -100 Q-24 -110 -14 -110" stroke="#fff" strokeOpacity={0.7} strokeWidth={6} fill="none" strokeLinecap="round" />
      </>
    ),
  },

  sailor: {
    ...sleeves("#fff", "#bccadb"),
    legs: "#294164",
    body: (
      <>
        {torso("#fff", <path d="M84 206 L130 268 L176 206 L200 232 L136 290 L124 290 L60 232 Z" fill="#294164" />)}
        <path d="M66 236 L128 292 M194 236 L132 292" stroke="#fff" strokeWidth={4} />
        <path d="M130 274 L112 316 L128 306 L130 274 L148 316 L132 306 Z" fill="#e5484d" />
        {belt}
      </>
    ),
    head: (
      <>
        <path d="M66 30 Q64 -26 130 -30 Q196 -26 194 30 Z" fill="#fff" />
        <path d="M56 6 Q130 30 204 6 L200 48 Q130 66 60 48 Z" fill={WHITE} stroke={STEEL} strokeWidth={4} />
      </>
    ),
    hidesBrows: true,
    prop: (
      <g transform="translate(0 -50)" fill="none">
        <circle r={36} stroke="#fff" strokeWidth={23} />
        <circle r={36} stroke="#e5484d" strokeWidth={23} strokeDasharray="28.3 28.24" strokeDashoffset={14} />
      </g>
    ),
  },
} satisfies Record<string, Look>;

export type Outfit = keyof typeof outfits;
export const OUTFITS: Record<Outfit, Look> = outfits;
