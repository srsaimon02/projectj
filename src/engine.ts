import { FACTS, type FactKey } from "./data/questions";
import { CAREERS, type Career } from "./data/careers";

// Each answer is "how likely is it that the fact is true", from 1 (Yes) to 0 (No)
export const ANSWERS = [
  { label: "Yes", value: 1 },
  { label: "Probably", value: 0.75 },
  { label: "Don't know", value: 0.5 },
  { label: "Probably not", value: 0.25 },
  { label: "No", value: 0 },
] as const;

// Every job keeps a probability instead of being deleted
export type Candidate = { career: Career; p: number };

// Even a flat-out wrong "Yes"/"No" only shrinks a job, it never wipes it out
const MISTAKE_CHANCE = 0.05;
// Guess once one job holds this much of the probability
const CONFIDENT = 0.9;
// Give up asking and guess after this many questions
export const MAX_QUESTIONS = 20;

export function hasFact(career: Career, fact: FactKey): boolean {
  return career.yes.includes(fact);
}

export function startingCandidates(): Candidate[] {
  return CAREERS.map((career) => ({ career, p: 1 / CAREERS.length }));
}

// Make the probabilities add up to 1 again
function normalise(candidates: Candidate[]): Candidate[] {
  const total = candidates.reduce((sum, c) => sum + c.p, 0);
  if (total === 0) return candidates;
  return candidates.map((c) => ({ ...c, p: c.p / total }));
}

// Bayes' rule: multiply each job's probability by how well it fits the answer
export function applyAnswer(candidates: Candidate[], fact: FactKey, answer: number): Candidate[] {
  const updated = candidates.map((c) => {
    const fits = hasFact(c.career, fact) ? answer : 1 - answer;
    const likelihood = MISTAKE_CHANCE + (1 - 2 * MISTAKE_CHANCE) * fits;
    return { ...c, p: c.p * likelihood };
  });
  return normalise(updated);
}

// A wrong guess rules that job out for good
export function rejectGuess(candidates: Candidate[], name: string): Candidate[] {
  return normalise(candidates.map((c) => (c.career.name === name ? { ...c, p: 0 } : c)));
}

// Same "most even split" idea as before, but weighted by probability:
// a likely job counts for more than one we've almost ruled out
export function bestQuestion(candidates: Candidate[], asked: FactKey[]): FactKey | null {
  let best: FactKey | null = null;
  let bestScore = 0.01;
  for (const fact of FACTS) {
    if (asked.includes(fact)) continue;
    const yes = candidates
      .filter((c) => hasFact(c.career, fact))
      .reduce((sum, c) => sum + c.p, 0);
    const score = Math.min(yes, 1 - yes);
    if (score > bestScore) {
      best = fact;
      bestScore = score;
    }
  }
  return best;
}

export function topCandidate(candidates: Candidate[]): Candidate | null {
  const alive = candidates.filter((c) => c.p > 0);
  if (alive.length === 0) return null;
  return alive.reduce((top, c) => (c.p > top.p ? c : top));
}

export function shouldGuess(candidates: Candidate[], asked: FactKey[]): boolean {
  const top = topCandidate(candidates);
  if (!top) return false;
  return top.p >= CONFIDENT || asked.length >= MAX_QUESTIONS || !bestQuestion(candidates, asked);
}
