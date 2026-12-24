// Finished games, which the frog learns from. This is the only file that knows about storage.
// Right now they stay on the player's own device. To learn from everyone, replace the two
// functions at the bottom with calls to a server; nothing else has to change. Once there are
// thousands of games, run learnFromGames() on the server too and send players only the result.
//
// If you do, have someone check new job names before loadSavedGames returns them to everyone,
// and apply MAX_PER_JOB to each player on the server too, because browsers can be tricked.

export type SavedGame = {
  // The job the player turned out to have
  name: string;
  // Question id from data/questions.ts -> answer, from 1 (Yes) to 0 (No)
  answers: Record<string, number>;
};

const STORAGE_KEY = "job-hopper:saved-jobs";
const MAX_SAVED = 500;
// Only a player's latest games for a job count, so nobody can change it by playing over and over
const MAX_PER_JOB = 3;

export function addGame(games: SavedGame[], game: SavedGame): SavedGame[] {
  const sameJob = games.filter((g) => g.name.toLowerCase() === game.name.toLowerCase());
  const tooOld = sameJob.slice(0, 1 - MAX_PER_JOB);
  return [...games.filter((g) => !tooOld.includes(g)), game].slice(-MAX_SAVED);
}

export async function loadSavedGames(): Promise<SavedGame[]> {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  if (!Array.isArray(saved)) return [];
  return saved
    .filter((game) => typeof game?.name === "string" && typeof game.answers === "object" && game.answers)
    .reduce(addGame, []);
}

export async function saveGame(game: SavedGame): Promise<void> {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(addGame(await loadSavedGames(), game)));
}
