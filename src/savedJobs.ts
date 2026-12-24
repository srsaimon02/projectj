// Where jobs from players are kept. This is the only file that knows about storage.
// Right now they stay on the player's own device. To share them between players, replace
// the two functions at the bottom with calls to a server; nothing else has to change.
//
// If you do, have someone check new names before loadSavedJobs returns them to everyone.

export type SavedJob = {
  name: string;
  // Question id from data/questions.ts -> answer, from 1 (Yes) to 0 (No)
  answers: Record<string, number>;
};

const STORAGE_KEY = "job-hopper:saved-jobs";
const MAX_SAVED = 200;

export async function loadSavedJobs(): Promise<SavedJob[]> {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  if (!Array.isArray(saved)) return [];
  return saved.filter((job) => typeof job?.name === "string" && typeof job.answers === "object" && job.answers);
}

export async function saveJob(job: SavedJob): Promise<void> {
  const all = [...(await loadSavedJobs()), job].slice(-MAX_SAVED);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
