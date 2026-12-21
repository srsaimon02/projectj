import { useState } from "react";
import { QUESTIONS, type FactKey } from "./data/questions";
import {
  ANSWERS,
  applyAnswer,
  bestQuestion,
  rejectGuess,
  shouldGuess,
  startingCandidates,
  topCandidate,
  type Candidate,
} from "./engine";

type Phase = "start" | "playing" | "won" | "lost";

const MAX_WRONG_GUESSES = 3;

export default function App() {
  const [phase, setPhase] = useState<Phase>("start");
  const [candidates, setCandidates] = useState<Candidate[]>(startingCandidates);
  const [asked, setAsked] = useState<FactKey[]>([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);

  // Worked out on every render: either we're confident enough to guess, or we ask the best question
  const guessing = phase === "playing" && shouldGuess(candidates, asked);
  const guess = guessing ? topCandidate(candidates) : null;
  const question = phase === "playing" && !guessing ? bestQuestion(candidates, asked) : null;

  function startGame() {
    setCandidates(startingCandidates());
    setAsked([]);
    setWrongGuesses(0);
    setPhase("playing");
  }

  function answer(value: number) {
    if (!question) return;
    setCandidates(applyAnswer(candidates, question, value));
    setAsked([...asked, question]);
  }

  function confirmGuess(isRight: boolean) {
    if (!guess) return;
    if (isRight) return setPhase("won");
    const remaining = rejectGuess(candidates, guess.career.name);
    setCandidates(remaining);
    setWrongGuesses(wrongGuesses + 1);
    if (wrongGuesses + 1 >= MAX_WRONG_GUESSES || !topCandidate(remaining)) setPhase("lost");
  }

  return (
    <main className="card">
      {phase === "start" && (
        <>
          <h1>projectj</h1>
          <p>Think of a job. I'll ask a few questions and guess it.</p>
          <button className="primary" onClick={startGame}>Start</button>
        </>
      )}

      {question && (
        <>
          <p className="count">Question {asked.length + 1}</p>
          <h2>{QUESTIONS[question]}</h2>
          <div className="answers">
            {ANSWERS.map((a) => (
              <button key={a.label} onClick={() => answer(a.value)}>
                {a.label}
              </button>
            ))}
          </div>
        </>
      )}

      {guess && (
        <>
          <p className="count">
            After {asked.length} questions · {Math.round(guess.p * 100)}% sure
          </p>
          <h2>Are you a {guess.career.name}?</h2>
          <div className="answers guess">
            <button onClick={() => confirmGuess(true)}>Yes!</button>
            <button onClick={() => confirmGuess(false)}>No</button>
          </div>
        </>
      )}

      {phase === "won" && (
        <>
          <h2>Got it in {asked.length} questions 🎉</h2>
          <button className="primary" onClick={startGame}>Play again</button>
        </>
      )}

      {phase === "lost" && (
        <>
          <h2>You beat me! I don't know that job yet.</h2>
          <button className="primary" onClick={startGame}>Play again</button>
        </>
      )}
    </main>
  );
}
