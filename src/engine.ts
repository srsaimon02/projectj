import { JOBS, type Job } from "./data/jobs";
import { QUESTIONS } from "./data/questions";
import type { SavedGame } from "./savedGames";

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
// Someone here has this job, so treat it like an everyday one (see data/jobs.ts)
const ADDED_JOB_WEIGHT = 16;
// Our own answers in data/jobs.ts count as much as this many players
const OUR_ANSWER_COUNTS_AS = 4;
// However many games there are, players can only move our answers this far
const MAX_SHIFT = 0.3;
// If the frog was this sure and right first time, the game has nothing to teach it
const SURE_ENOUGH = 0.8;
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
    if (yesTotal < UNLIKELY) continue;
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
export function nextMove(candidates: Candidate[], answers: Answer[], wrongGuesses: number): Move {
  const top = topCandidate(candidates);
  if (!top) return { type: "giveUp" };
  const outOfQuestions = answers.length >= FIRST_GUESS_BY + EXTRA_QUESTIONS * wrongGuesses;
  if (top.p >= CONFIDENT || outOfQuestions) return { type: "guess", guess: top };
  // Once someone says yes to a field, stay in it. A wrong guess means that yes may have misled us.
  const skip = answers.map((a) => a.question);
  if (wrongGuesses === 0 && answers.some((a) => a.value === 1 && FIELD_QUESTIONS.includes(a.question))) skip.push(...FIELD_QUESTIONS);
  const question = bestQuestion(candidates, skip);
  return question === null ? { type: "guess", guess: top } : { type: "ask", question };
}

export function worthLearning(guess: Candidate, wrongGuesses: number): boolean {
  return wrongGuesses > 0 || guess.p < SURE_ENOUGH;
}

// Get better from finished games: adjust the jobs on our list, and add the ones players taught us
export function learnFromGames(games: SavedGame[]): Job[] {
  const byJob = new Map<string, SavedGame[]>();
  for (const game of games) {
    const key = game.name.toLowerCase();
    byJob.set(key, [...(byJob.get(key) ?? []), game]);
  }
  const known = JOBS.map((job) => {
    const played = byJob.get(job.name.toLowerCase());
    byJob.delete(job.name.toLowerCase());
    // People who get "Unemployed" are often just clicking around, so don't learn from them
    return played && job.name !== UNEMPLOYED ? adjustJob(job, played) : job;
  });
  return [...known, ...[...byJob.values()].map(newJob)];
}

const answersTo = (id: string, games: SavedGame[]) =>
  games.map((game) => game.answers[id]).filter((answer) => typeof answer === "number");

const sum = (numbers: number[]) => numbers.reduce((a, b) => a + b, 0);

// Mix the players' answers with ours. The more games there are, the more the players count.
function adjustJob(job: Job, games: SavedGame[]): Job {
  const p = job.p.map((ours, q) => {
    const answers = answersTo(QUESTIONS[q].id, games);
    const mixed = (ours * OUR_ANSWER_COUNTS_AS + sum(answers)) / (OUR_ANSWER_COUNTS_AS + answers.length);
    return Math.min(ours + MAX_SHIFT, Math.max(ours - MAX_SHIFT, mixed));
  });
  // Jobs that come up a lot also start with a higher chance, up to double
  return { ...job, weight: Math.min(job.weight + games.length, job.weight * 2), p };
}

function newJob(games: SavedGame[]): Job {
  // Which jobs on our list would give answers like these?
  let similar = startingCandidates();
  const average = QUESTIONS.map((question) => {
    const answers = answersTo(question.id, games);
    return answers.length > 0 ? sum(answers) / answers.length : null;
  });
  average.forEach((value, q) => {
    if (value !== null) similar = applyAnswer(similar, q, value);
  });

  // Use the player's own answers, and borrow the rest from those similar jobs
  const p = average.map((value, q) =>
    value !== null
      ? Math.min(0.95, Math.max(0.05, value))
      : sum(similar.map((c) => c.p * c.job.p[q])),
  );
  return { name: games[0].name, alt: [], weight: ADDED_JOB_WEIGHT, p };
}
