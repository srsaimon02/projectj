import type { CSSProperties, ReactNode } from "react";
import { WORDS } from "./words";

type Props = { badge?: string; sure?: number; children: ReactNode };

// What the frog is saying. sure adds the confidence bar.
export default function Bubble({ badge, sure, children }: Props) {
  return (
    <section className="bubble" aria-live="polite">
      {badge && <p className="badge">{badge}</p>}
      {children}
      {sure !== undefined && (
        <div className="sure">
          <div className="sure-track" aria-hidden="true">
            <div className="sure-fill" style={{ width: `${sure}%` }} />
          </div>
          {WORDS.question.sure(sure)}
        </div>
      )}
    </section>
  );
}

// Job names run from "Vet" to "Special educational needs teacher", so long ones get smaller text
export function JobName({ name }: { name: string }) {
  // M and W are wide, so they count for more
  const longestWord = Math.max(...name.split(/[\s-]/).map((word) => word.length + (word.match(/[mw]/gi)?.length ?? 0) * 0.6));
  const scale = name.length > 22 ? 0.52 : name.length > 12 ? 0.7 : 1;
  return (
    <h2 className="job-name" style={{ "--letters": longestWord, "--scale": scale } as CSSProperties}>
      {name}
    </h2>
  );
}
