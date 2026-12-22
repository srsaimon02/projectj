import { JOBS, type Job } from "./data/jobs";

export const ANSWERS = [
  { label: "Yes", value: 1 },
  { label: "Probably", value: 0.75 },
  { label: "Don't know", value: 0.5 },
  { label: "Probably not", value: 0.25 },
  { label: "No", value: 0 },
] as const;

export type Candidate = { job: Job; p: number };

// A small chance that any answer is just a mistake, so nothing is ever ruled out for good
const MISTAKE_CHANCE = 0.05;
const CONFIDENT = 0.5;
// First guess by question 20, then 5 more questions after each wrong guess
const FIRST_GUESS_BY = 20;
const EXTRA_QUESTIONS = 5;

function normalise(candidates: Candidate[]): Candidate[] {
  const total = candidates.reduce((sum, c) => sum + c.p, 0);
  if (total === 0) return candidates;
  return candidates.map((c) => ({ ...c, p: c.p / total }));
}

// Everyday jobs start with a higher chance than obscure ones
export function startingCandidates(): Candidate[] {
  return normalise(JOBS.map((job) => ({ job, p: job.weight })));
}

// How likely is this answer from someone in this job?
function likelihood(job: Job, q: number, answer: number): number {
  const yes = job.p[q];
  const fits = answer * yes + (1 - answer) * (1 - yes);
  return MISTAKE_CHANCE + (1 - 2 * MISTAKE_CHANCE) * fits;
}

// Bayes' rule: new chance = old chance x how well the job explains the answer
export function applyAnswer(candidates: Candidate[], q: number, answer: number): Candidate[] {
  return normalise(candidates.map((c) => ({ ...c, p: c.p * likelihood(c.job, q, answer) })));
}

export function rejectGuess(candidates: Candidate[], name: string): Candidate[] {
  return normalise(candidates.map((c) => (c.job.name === name ? { ...c, p: 0 } : c)));
}

// Information gain: pick the question whose answer should leave us least unsure.
// "Unsure" is entropy: 0 = certain, higher = the chances are more spread out.
export function bestQuestion(candidates: Candidate[], asked: number[]): number | null {
  const alive = candidates.filter((c) => c.p > 1e-5);
  if (alive.length === 0) return null;
  const before = -alive.reduce((sum, c) => sum + c.p * Math.log2(c.p), 0);

  let best: number | null = null;
  let bestGain = 0.01;
  for (let q = 0; q < alive[0].job.p.length; q++) {
    if (asked.includes(q)) continue;
    let yesTotal = 0;
    let noTotal = 0;
    let yesSum = 0;
    let noSum = 0;
    for (const c of alive) {
      const yes = c.p * likelihood(c.job, q, 1);
      const no = c.p - yes;
      yesTotal += yes;
      noTotal += no;
      yesSum += yes * Math.log2(yes);
      noSum += no * Math.log2(no);
    }
    // Entropy after each answer, weighted by how likely that answer is
    const after = yesTotal * Math.log2(yesTotal) - yesSum + noTotal * Math.log2(noTotal) - noSum;
    const gain = before - after;
    if (gain > bestGain) {
      best = q;
      bestGain = gain;
    }
  }
  return best;
}

export function topCandidate(candidates: Candidate[]): Candidate | null {
  const top = candidates.reduce((best, c) => (c.p > best.p ? c : best));
  return top.p > 0 ? top : null;
}

export type Move = { type: "ask"; question: number } | { type: "guess"; guess: Candidate } | { type: "giveUp" };

// Decide what to do next: make a guess if we're sure enough or out of questions, otherwise ask
export function nextMove(candidates: Candidate[], asked: number[], wrongGuesses: number): Move {
  const top = topCandidate(candidates);
  if (!top) return { type: "giveUp" };
  const outOfQuestions = asked.length >= FIRST_GUESS_BY + EXTRA_QUESTIONS * wrongGuesses;
  if (top.p >= CONFIDENT || outOfQuestions) return { type: "guess", guess: top };
  const question = bestQuestion(candidates, asked);
  return question === null ? { type: "guess", guess: top } : { type: "ask", question };
}
