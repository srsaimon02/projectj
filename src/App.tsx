import { useEffect, useMemo, useState } from "react";
import { QUESTIONS } from "./data/jobs";
import Frog, { type Mood } from "./Frog";
import MissedJob from "./MissedJob";
import { loadSavedJobs, saveJob, type SavedJob } from "./savedJobs";
import {
  ANSWERS,
  applyAnswer,
  jobsFromPlayers,
  nextMove,
  rejectGuess,
  startingCandidates,
  topCandidate,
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
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);

  // The game still works if saved jobs can't be loaded, it just won't know them
  useEffect(() => {
    loadSavedJobs().then(setSavedJobs).catch(() => {});
  }, []);

  // Checking every question against 2,400 jobs is the slow part, so only redo it after a move
  const move = useMemo(
    () => nextMove(candidates, answers.map((a) => a.question), wrongGuesses),
    [candidates, answers, wrongGuesses],
  );
  const guess = phase === "playing" && move.type === "guess" ? move.guess : null;
  const question = phase === "playing" && move.type === "ask" ? move.question : null;
  const top = topCandidate(candidates);
  const topJob = top?.job;
  const confidence = Math.round((top?.p ?? 0) * 100);

  let mood: Mood = "idle";
  if (phase === "won" || phase === "learned") mood = "celebrating";
  else if (phase === "lost") mood = "defeated";
  else if (guess) mood = "confident";
  else if (phase === "playing") mood = confidence < 30 ? "curious" : "thinking";

  function save() {
    setHistory([...history, { candidates, answers, wrongGuesses }]);
  }

  function startGame() {
    setCandidates(startingCandidates(jobsFromPlayers(savedJobs)));
    setAnswers([]);
    setWrongGuesses(0);
    setHistory([]);
    setPhase("playing");
  }

  function answer(value: number) {
    if (question === null) return;
    save();
    setCandidates(applyAnswer(candidates, question, value));
    setAnswers([...answers, { question, value }]);
  }

  function confirmGuess(isRight: boolean) {
    if (!guess) return;
    if (isRight) return setPhase("won");
    save();
    const remaining = rejectGuess(candidates, guess.job.name);
    setCandidates(remaining);
    setWrongGuesses(wrongGuesses + 1);
    if (wrongGuesses + 1 >= MAX_WRONG_GUESSES || !topCandidate(remaining)) setPhase("lost");
  }

  function saveMissedJob(name: string) {
    const job = {
      name,
      answers: Object.fromEntries(answers.map((a) => [QUESTIONS[a.question].id, a.value])),
    };
    setSavedJobs([...savedJobs, job]);
    saveJob(job).catch(() => {});
    setPhase("learned");
  }

  function goBack() {
    const last = history.at(-1);
    if (!last) return;
    setCandidates(last.candidates);
    setAnswers(last.answers);
    setWrongGuesses(last.wrongGuesses);
    setHistory(history.slice(0, -1));
    setPhase("playing");
  }

  return (
    <div className="page">
      <main className="card">
        <div className="mascot" key={mood}>
          <Frog mood={mood} size={128} />
        </div>
        {phase === "start" && (
          <div className="screen" key="start">
            <h1>projectj</h1>
            <p className="lead">Think of a job. I'll ask a few questions and try to guess it.</p>
            <button className="btn btn-primary btn-wide" onClick={startGame}>Start</button>
          </div>
        )}

        {phase === "playing" && (
          <div className="meter" aria-label={`${confidence}% sure`}>
            <div className="meter-head">
              <span>{guess ? `Guess ${wrongGuesses + 1} of ${MAX_WRONG_GUESSES}` : `Question ${answers.length + 1}`}</span>
              <span>{confidence}% sure</span>
            </div>
            <div className="meter-track">
              <div className="meter-fill" style={{ width: `${confidence}%` }} />
            </div>
          </div>
        )}

        {question !== null && (
          <div className="screen" key={question}>
            <h2>{QUESTIONS[question].text}</h2>
            <div className="answers">
              {ANSWERS.map((a) => (
                <button
                  key={a.label}
                  className={a.value === 1 ? "btn btn-primary" : "btn btn-soft"}
                  onClick={() => answer(a.value)}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {guess && (
          <div className="screen" key={`guess-${guess.job.name}`}>
            <p className="eyebrow">I think you're a…</p>
            <h2 className="guess-name">{guess.job.name}</h2>
            {guess.job.alt.length > 0 && <p className="alt">Also called: {guess.job.alt.join(", ")}</p>}
            <div className="answers answers-row">
              <button className="btn btn-primary" onClick={() => confirmGuess(true)}>That's me!</button>
              <button className="btn btn-soft" onClick={() => confirmGuess(false)}>Nope</button>
            </div>
          </div>
        )}

        {phase === "won" && (
          <div className="screen" key="won">
            <p className="eyebrow">Got it in {answers.length} questions</p>
            <h2 className="guess-name">{topJob?.name} 🎉</h2>
            <button className="btn btn-primary btn-wide" onClick={startGame}>Play again</button>
          </div>
        )}

        {(phase === "lost" || phase === "learned") && (
          <MissedJob onSave={saveMissedJob} onPlayAgain={startGame} />
        )}

        {phase !== "start" && phase !== "learned" && history.length > 0 && (
          <button className="back" onClick={goBack}>← Back</button>
        )}
      </main>

      <footer className="credit">
        Job data from <a href="https://www.onetcenter.org/" target="_blank" rel="noreferrer">O*NET 31.1</a>, U.S. Department of Labor (CC BY 4.0). This game uses the <a href="https://esco.ec.europa.eu/" target="_blank" rel="noreferrer">ESCO</a> classification of the European Commission.
      </footer>
    </div>
  );
}
