import { JOBS, type Job } from "./data/jobs";
import { QUESTIONS } from "./data/questions";
import { applyAnswer, startingCandidates, UNEMPLOYED, type Candidate } from "./engine";
import type { SavedGame } from "./savedGames";

// Our own answers in data/jobs.ts count as much as this many players
const OUR_ANSWER_COUNTS_AS = 8;
// With only a few games for a job, players can only move our answers this far...
const MAX_SHIFT = 0.3;
// ...and from this many games on, the limit loosens, because lots of people agree
const PLENTY_OF_GAMES = 10;
// If the frog was this sure and right first time, the game has nothing to teach it
const SURE_ENOUGH = 0.8;
// Someone here has this job, so treat it like an everyday one (see data/jobs.ts)
const ADDED_JOB_WEIGHT = 16;
// Before a question has many answers, assume 1 in 20 people say "Don't know" to it
const USUAL_DONT_KNOW = 0.05;
const DONT_KNOW_COUNTS_AS = 40;

// What the frog knows: every job's answers, and how often each question gets "Don't know"
export type Knowledge = { jobs: Job[]; dontKnow: number[] };

export function worthLearning(guess: Candidate, wrongGuesses: number): boolean {
  return wrongGuesses > 0 || guess.p < SURE_ENOUGH;
}

export function learnFromGames(games: SavedGame[]): Knowledge {
  // People who get "Unemployed" are often just clicking around, so don't learn from them
  const useful = games.filter((game) => game.name !== UNEMPLOYED);
  const byJob = new Map<string, SavedGame[]>();
  for (const game of useful) {
    const key = game.name.toLowerCase();
    byJob.set(key, [...(byJob.get(key) ?? []), game]);
  }
  const known = JOBS.map((job) => {
    const played = byJob.get(job.name.toLowerCase());
    byJob.delete(job.name.toLowerCase());
    return played ? adjustJob(job, played) : job;
  });
  return { jobs: [...known, ...[...byJob.values()].map(newJob)], dontKnow: countDontKnows(useful) };
}

const answersTo = (id: string, games: SavedGame[]) =>
  games.map((game) => game.answers[id]).filter((answer) => typeof answer === "number");

const sum = (numbers: number[]) => numbers.reduce((a, b) => a + b, 0);

// Mix the players' answers with ours. The more games there are, the more the players count.
function adjustJob(job: Job, games: SavedGame[]): Job {
  const maxShift = MAX_SHIFT * Math.max(1, games.length / PLENTY_OF_GAMES);
  const p = job.p.map((ours, q) => {
    const answers = answersTo(QUESTIONS[q].id, games);
    const mixed = (ours * OUR_ANSWER_COUNTS_AS + sum(answers)) / (OUR_ANSWER_COUNTS_AS + answers.length);
    return Math.min(ours + maxShift, Math.max(ours - maxShift, mixed));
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

// Questions that confuse people get asked less (see bestQuestion in engine.ts)
function countDontKnows(games: SavedGame[]): number[] {
  return QUESTIONS.map((question) => {
    const answers = answersTo(question.id, games);
    const dontKnows = answers.filter((answer) => answer === 0.5).length;
    return (USUAL_DONT_KNOW * DONT_KNOW_COUNTS_AS + dontKnows) / (DONT_KNOW_COUNTS_AS + answers.length);
  });
}
