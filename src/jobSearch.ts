import { JOBS, type Job } from "./data/jobs";

export type Suggestion = { job: Job; alsoCalled?: string };

// "  dog   groomer " -> "Dog groomer". Returns "" if it can't be a job title.
export function cleanJobName(text: string): string {
  const name = text.trim().replace(/\s+/g, " ");
  if (name.length < 2 || !/^[\p{L}\p{M}\d '’&/().,+#-]+$/u.test(name) || !/\p{L}/u.test(name)) return "";
  return name[0].toUpperCase() + name.slice(1);
}

export function findJob(name: string): Job | undefined {
  const wanted = name.toLowerCase();
  return (
    JOBS.find((job) => job.name.toLowerCase() === wanted) ??
    JOBS.find((job) => job.alt.some((alt) => alt.toLowerCase() === wanted))
  );
}

// Best matches first: names that start with the text, then other names, then "also called" names
export function searchJobs(name: string, limit = 4): Suggestion[] {
  const wanted = name.toLowerCase();
  if (!wanted) return [];
  const found: { suggestion: Suggestion; rank: number }[] = [];
  for (const job of JOBS) {
    const title = job.name.toLowerCase();
    const alsoCalled = job.alt.find((alt) => alt.toLowerCase().includes(wanted));
    if (title === wanted) found.push({ suggestion: { job }, rank: 0 });
    else if (title.startsWith(wanted)) found.push({ suggestion: { job }, rank: 1 });
    else if (title.includes(wanted)) found.push({ suggestion: { job }, rank: 2 });
    else if (alsoCalled) found.push({ suggestion: { job, alsoCalled }, rank: 3 });
  }
  return found
    .sort((a, b) => a.rank - b.rank || b.suggestion.job.weight - a.suggestion.job.weight)
    .slice(0, limit)
    .map((f) => f.suggestion);
}
