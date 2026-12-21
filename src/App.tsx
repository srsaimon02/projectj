import { useState } from "react";
import { CAREERS, type Career } from "./data/careers";
import { QUESTIONS, type FactKey } from "./data/questions";
import { bestQuestion, filterCareers } from "./engine";

type Phase = "start" | "asking" | "guessing" | "won" | "lost";

export default function App() {
  const [phase, setPhase] = useState<Phase>("start");
  const [candidates, setCandidates] = useState<Career[]>(CAREERS);
  const [asked, setAsked] = useState<FactKey[]>([]);

  // Derived from state on every render, so it never needs its own useState
  const question = phase === "asking" ? bestQuestion(candidates, asked) : null;

  function startGame() {
    setCandidates(CAREERS);
    setAsked([]);
    setPhase("asking");
  }

  function answer(isYes: boolean) {
    if (!question) return;
    const remaining = filterCareers(candidates, question, isYes);
    const nowAsked = [...asked, question];
    setCandidates(remaining);
    setAsked(nowAsked);

    if (remaining.length === 0) setPhase("lost");
    else if (remaining.length === 1 || !bestQuestion(remaining, nowAsked)) setPhase("guessing");
  }

  function confirmGuess(isRight: boolean) {
    if (isRight) return setPhase("won");
    // Wrong guess: drop that job and keep going with whatever is left
    const remaining = candidates.slice(1);
    setCandidates(remaining);
    if (remaining.length === 0) setPhase("lost");
    else if (remaining.length > 1 && bestQuestion(remaining, asked)) setPhase("asking");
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

      {phase === "asking" && question && (
        <>
          <p className="count">Question {asked.length + 1}</p>
          <h2>{QUESTIONS[question]}</h2>
          <div className="answers">
            <button onClick={() => answer(true)}>Yes</button>
            <button onClick={() => answer(false)}>No</button>
          </div>
        </>
      )}

      {phase === "guessing" && (
        <>
          <p className="count">After {asked.length} questions…</p>
          <h2>Are you a {candidates[0].name}?</h2>
          <div className="answers">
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
