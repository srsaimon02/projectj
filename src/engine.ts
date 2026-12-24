import { JOBS, type Job } from "./data/jobs";
import { QUESTIONS } from "./data/questions";

export const ANSWERS = [
  { label: "Yes", value: 1 },
  { label: "No", value: 0 },
  { label: "Probably", value: 0.75 },
  { label: "Probably not", value: 0.25 },
  { label: "Don't know", value: 0.5 },
] as const;

export type Answer = { question: number; value: number };
export type Candidate = { job: Job; p: number };

// A small chance that any answer is just a mistake, so nothing is ever ruled out for good
const MISTAKE_CHANCE = 0.05;
const CONFIDENT = 0.5;
// First guess by question 25, then 5 more questions after each wrong guess
const FIRST_GUESS_BY = 25;
const EXTRA_QUESTIONS = 5;
// Skip questions that hardly anyone still in the running would say yes to
const UNLIKELY = 0.15;
// "Do you work in healthcare?" and the like
const FIELD_QUESTIONS = QUESTIONS.flatMap((question, i) => (question.id.startsWith("cat") ? [i] : []));
// The one entry in the job list that isn't a job
export const UNEMPLOYED = "Unemployed";

function normalise(candidates: Candidate[]): Candidate[] {
  const total = candidates.reduce((sum, c) => sum + c.p, 0);
  if (total === 0) return candidates;
  return candidates.map((c) => ({ ...c, p: c.p / total }));
}

// Everyday jobs start with a higher chance than obscure ones
export function startingCandidates(jobs: Job[] = JOBS): Candidate[] {
  return normalise(jobs.map((job) => ({ job, p: job.weight })));
}

// How likely is this answer from someone in this job?
function likelihood(job: Job, q: number, answer: number): number {
  // "Don't know" fits every job equally, so someone who keeps saying it probably doesn't have one
  if (answer === 0.5 && job.name === UNEMPLOYED) return 0.9;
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

// The chance of a Yes to every question from someone in this job. bestQuestion needs these for every
// job, every turn, so work them out once per job.
type Chances = { yes: Float64Array; logYes: Float64Array; logNo: Float64Array };
const chancesByJob = new WeakMap<Job, Chances>();

function chancesFor(job: Job): Chances {
  let chances = chancesByJob.get(job);
  if (!chances) {
    const yes = Float64Array.from(job.p, (_, q) => likelihood(job, q, 1));
    chances = { yes, logYes: yes.map(Math.log2), logNo: yes.map((p) => Math.log2(1 - p)) };
    chancesByJob.set(job, chances);
  }
  return chances;
}

// Information gain: pick the question whose answer should leave us least unsure.
// "Unsure" is entropy: 0 = certain, higher = the chances are more spread out.
// dontKnow[q] is how often people answer "Don't know" to question q.
export function bestQuestion(candidates: Candidate[], asked: number[], dontKnow: number[]): number | null {
  const alive = candidates.filter((c) => c.p > 1e-5);
  if (alive.length === 0) return null;
  const count = QUESTIONS.length;
  const yesTotal = new Float64Array(count);
  const yesSum = new Float64Array(count);
  const noSum = new Float64Array(count);
  let total = 0;
  let before = 0;
  for (const c of alive) {
    const { yes, logYes, logNo } = chancesFor(c.job);
    const logP = Math.log2(c.p);
    total += c.p;
    before -= c.p * logP;
    for (let q = 0; q < count; q++) {
      const saysYes = c.p * yes[q];
      yesTotal[q] += saysYes;
      yesSum[q] += saysYes * (logP + logYes[q]);
      noSum[q] += (c.p - saysYes) * (logP + logNo[q]);
    }
  }

  let best: number | null = null;
  let bestGain = 0.01;
  for (let q = 0; q < count; q++) {
    if (asked.includes(q) || yesTotal[q] < UNLIKELY) continue;
    const noTotal = total - yesTotal[q];
    // Entropy after each answer, weighted by how likely that answer is
    const after = yesTotal[q] * Math.log2(yesTotal[q]) - yesSum[q] + noTotal * Math.log2(noTotal) - noSum[q];
    // "Don't know" tells us nothing, so a question that often gets it is worth less
    const gain = (before - after) * (1 - dontKnow[q]);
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
export function nextMove(candidates: Candidate[], answers: Answer[], wrongGuesses: number, dontKnow: number[]): Move {
  const top = topCandidate(candidates);
  if (!top) return { type: "giveUp" };
  const outOfQuestions = answers.length >= FIRST_GUESS_BY + EXTRA_QUESTIONS * wrongGuesses;
  if (top.p >= CONFIDENT || outOfQuestions) return { type: "guess", guess: top };
  // Once someone says yes to a field, stay in it. A wrong guess means that yes may have misled us.
  const skip = answers.map((a) => a.question);
  if (wrongGuesses === 0 && answers.some((a) => a.value === 1 && FIELD_QUESTIONS.includes(a.question))) skip.push(...FIELD_QUESTIONS);
  const question = bestQuestion(candidates, skip, dontKnow);
  return question === null ? { type: "guess", guess: top } : { type: "ask", question };
}
