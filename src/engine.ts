// Import the list of facts and the FactKey type from our data files
import { FACTS, type FactKey } from "./data/questions";
// Import the Career type so TypeScript knows what a job looks like
import type { Career } from "./data/careers";

// Check one fact for one job: true if the fact is in the job's "yes" list
export function hasFact(career: Career, fact: FactKey): boolean {
  // includes() looks through the array and returns true if it finds the fact
  return career.yes.includes(fact);
}

// Pick the question that splits the remaining jobs most evenly.
// Returns null when no question left can tell the jobs apart
export function bestQuestion(careers: Career[], asked: FactKey[]): FactKey | null {
  // Start with "no best question yet"
  let best: FactKey | null = null;
  // The best split we've seen so far; -1 means "nothing yet"
  let bestScore = -1;
  // Loop over every fact we know about
  for (const fact of FACTS) {
    // Skip facts we already asked about in this game
    if (asked.includes(fact)) continue;
    // filter() keeps only the jobs that would answer "yes"; .length counts them
    const yes = careers.filter((career) => hasFact(career, fact)).length;
    // Every other job would answer "no"
    const no = careers.length - yes;
    // The smaller side is how many jobs we're GUARANTEED to rule out;
    // a 20/20 split scores 20, a 39/1 split scores only 1
    const score = Math.min(yes, no);
    // Keep this fact if it beats the best one so far
    if (score > bestScore) {
      // Remember the new best fact
      best = fact;
      // And how good it was
      bestScore = score;
    }
  }
  // A score of 0 means every job answers the same way, so the question is useless
  return bestScore > 0 ? best : null;
}

// Keep only the jobs that match the player's answer
export function filterCareers(careers: Career[], fact: FactKey, answerIsYes: boolean): Career[] {
  // Keep a job when its fact matches the answer (yes === yes, or no === no)
  return careers.filter((career) => hasFact(career, fact) === answerIsYes);
}
