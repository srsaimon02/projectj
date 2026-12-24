// Finished games, which the frog learns from. This is the only file that knows about storage.
// Right now they stay on the player's own device. To learn from everyone, replace the two
// functions at the bottom with calls to a server; nothing else has to change.
//
// If you do, have someone check new job names before loadSavedGames returns them to everyone.

export type SavedGame = {
  // The job the player turned out to have
  name: string;
  // Question id from data/questions.ts -> answer, from 1 (Yes) to 0 (No)
  answers: Record<string, number>;
};

const STORAGE_KEY = "job-hopper:saved-jobs";
const MAX_SAVED = 500;

export async function loadSavedGames(): Promise<SavedGame[]> {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  if (!Array.isArray(saved)) return [];
  return saved.filter((game) => typeof game?.name === "string" && typeof game.answers === "object" && game.answers);
}

export async function saveGame(game: SavedGame): Promise<void> {
  const all = [...(await loadSavedGames()), game].slice(-MAX_SAVED);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
