import { useEffect, useMemo, useState } from "react";
import Bubble, { JobName } from "./Bubble";
import type { Job } from "./data/jobs";
import { QUESTIONS } from "./data/questions";
import Frog, { type Mood } from "./Frog";
import HomeButton from "./HomeButton";
import Logo from "./Logo";
import MissedJob from "./MissedJob";
import { outfitFor } from "./outfitFor";
import { Confetti, HatPads, Lake, Sky } from "./Scene";
import SoundButton from "./SoundButton";
import { findJob } from "./jobSearch";
import { learnFromGames, worthLearning } from "./learning";
import { addGame, loadSavedGames, saveGame, type SavedGame } from "./savedGames";
import { playSound } from "./sounds";
import { WORDS } from "./words";
import {
  ANSWERS,
  applyAnswer,
  nextMove,
  rejectGuess,
  startingCandidates,
  topCandidate,
  UNEMPLOYED,
  type Answer,
  type Candidate,
} from "./engine";

type Phase = "start" | "playing" | "won" | "lost" | "learned";
type Snapshot = { candidates: Candidate[]; answers: Answer[]; wrongGuesses: number };

const MAX_WRONG_GUESSES = 5;

export default function App() {
  const [phase, setPhase] = useState<Phase>("start");
  const [candidates, setCandidates] = useState<Candidate[]>(() => startingCandidates());
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  // Every move saves the state it came from, so Back can step to it
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [savedGames, setSavedGames] = useState<SavedGame[]>([]);
  // The job the frog dresses up for once the game is over
  const [finalJob, setFinalJob] = useState<Job | null>(null);

  // The game still works if saved games can't be loaded, it just won't learn from them
  useEffect(() => {
    loadSavedGames().then(setSavedGames).catch(() => {});
  }, []);

  // Everything the frog knows, including what finished games have taught it
  const knowledge = useMemo(() => learnFromGames(savedGames), [savedGames]);

  // Checking every question against every job is the slow part, so only redo it after a move
  const move = useMemo(
    () => nextMove(candidates, answers, wrongGuesses, knowledge.dontKnow),
    [candidates, answers, wrongGuesses, knowledge],
  );
  const guess = phase === "playing" && move.type === "guess" ? move.guess.job : null;
  const question = phase === "playing" && move.type === "ask" ? move.question : null;
  const sure = Math.round((topCandidate(candidates)?.p ?? 0) * 100);
  const dressedFor = guess ?? finalJob;

  const guessName = guess?.name;
  useEffect(() => {
    if (guessName) playSound("guess");
  }, [guessName]);

  let mood: Mood = "idle";
  if (phase === "won" || phase === "learned") mood = "celebrating";
  else if (phase === "lost") mood = "defeated";
  else if (guess) mood = "confident";
  else if (phase === "playing") mood = sure < 30 ? "curious" : "thinking";

  function save() {
    setHistory([...history, { candidates, answers, wrongGuesses }]);
  }

  function startGame() {
    playSound("start");
    setCandidates(startingCandidates(knowledge.jobs));
    setAnswers([]);
    setWrongGuesses(0);
    setHistory([]);
    setFinalJob(null);
    setPhase("playing");
  }

  function answer(value: number) {
    if (question === null) return;
    playSound("answer");
    save();
    setCandidates(applyAnswer(candidates, question, value));
    setAnswers([...answers, { question, value }]);
  }

  function confirmGuess(isRight: boolean) {
    if (!guess) return;
    if (isRight) {
      playSound("won");
      if (move.type === "guess" && worthLearning(move.guess, wrongGuesses)) learn(guess.name);
      setFinalJob(guess);
      setPhase("won");
      return;
    }
    save();
    const remaining = rejectGuess(candidates, guess.name);
    setCandidates(remaining);
    setWrongGuesses(wrongGuesses + 1);
    const isLost = wrongGuesses + 1 >= MAX_WRONG_GUESSES || !topCandidate(remaining);
    playSound(isLost ? "lost" : "wrong");
    if (isLost) setPhase("lost");
  }

  // Keep this game's answers, so the next guess for this job is a better one
  function learn(name: string) {
    const game = {
      name,
      answers: Object.fromEntries(answers.map((a) => [QUESTIONS[a.question].id, a.value])),
    };
    setSavedGames(addGame(savedGames, game));
    saveGame(game).catch(() => {});
    return game;
  }

  function saveMissedJob(name: string) {
    playSound("learned");
    const game = learn(name);
    setFinalJob(findJob(name) ?? learnFromGames([game]).jobs.at(-1) ?? null);
    setPhase("learned");
  }

  // startGame() clears everything else
  function goHome() {
    playSound("back");
    setFinalJob(null);
    setPhase("start");
  }

  function goBack() {
    const last = history.at(-1);
    if (!last) return goHome();
    playSound("back");
    setCandidates(last.candidates);
    setAnswers(last.answers);
    setWrongGuesses(last.wrongGuesses);
    setHistory(history.slice(0, -1));
    setPhase("playing");
  }

  return (
    <div className={`game is-${phase}`}>
      <Sky />
      {mood === "celebrating" && <Confetti />}

      <main className="stage">
        {phase === "start" ? (
          <h1 className="logo"><Logo /></h1>
        ) : (
          <button className="logo-small" onClick={goHome} title="Home">
            {WORDS.name} <span>{WORDS.nameEnd}</span>
          </button>
        )}
        <SoundButton />

        <div className="perch">
          <Lake />
          <Frog mood={mood} outfit={dressedFor ? outfitFor(dressedFor) : "suit"} />
        </div>

        <div className="talk">
          {phase === "start" && (
            <>
              <Bubble>
                <h2>{WORDS.start.hello}</h2>
                <p className="note">{WORDS.start.how}</p>
              </Bubble>
              <PlayButton label={WORDS.start.play} onClick={startGame} />
            </>
          )}

          {question !== null && (
            <>
              <Bubble key={question} badge={WORDS.question.count(answers.length + 1)} sure={sure}>
                <h2 className="question">{QUESTIONS[question].text}</h2>
              </Bubble>
              <div className="answers">
                {ANSWERS.map((a) => (
                  <button key={a.label} className={a.value === 1 ? "btn btn-main" : "btn"} onClick={() => answer(a.value)}>
                    {a.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {guess && (
            <>
              <Bubble key={guess.name} badge={WORDS.guess.count(wrongGuesses + 1, MAX_WRONG_GUESSES)} sure={sure}>
                <p className="intro">{(guess.name === UNEMPLOYED ? WORDS.unemployed : WORDS.guess).intro}</p>
                <JobName name={guess.name} />
                {guess.alt.length > 0 && (
                  <p className="note">
                    {WORDS.guess.alsoCalled} {guess.alt.join(", ")}
                  </p>
                )}
              </Bubble>
              <div className="right-or-wrong">
                <button className="btn btn-main" onClick={() => confirmGuess(true)}>{WORDS.guess.right}</button>
                <button className="btn" onClick={() => confirmGuess(false)}>{WORDS.guess.wrong}</button>
              </div>
            </>
          )}

          {phase === "won" && finalJob && (
            <>
              <Bubble>
                <p className="intro">{WORDS.won.intro(answers.length)}</p>
                <JobName name={finalJob.name} />
                <p className="note">{(finalJob.name === UNEMPLOYED ? WORDS.unemployed : WORDS.won).outro}</p>
              </Bubble>
              <div className="end-buttons">
                <PlayButton label={WORDS.won.again} onClick={startGame} />
                <HomeButton onClick={goHome} />
              </div>
            </>
          )}

          {(phase === "lost" || phase === "learned") && <MissedJob onSave={saveMissedJob} onPlayAgain={startGame} onHome={goHome} />}

          {(phase === "playing" || phase === "lost") && (
            <button className="back" onClick={goBack}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M15 9 H4 M9 3.5 L3.5 9 L9 14.5" stroke="currentColor" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {WORDS.question.back}
            </button>
          )}
        </div>

        {phase === "start" && <HatPads />}
      </main>
    </div>
  );
}

function PlayButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="btn btn-main btn-play" onClick={onClick}>
      <svg viewBox="0 0 26 28" aria-hidden="true">
        <path d="M4 3 L23 14 L4 25 Z" fill="currentColor" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />
      </svg>
      {label}
    </button>
  );
}
