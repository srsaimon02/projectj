import { useState } from "react";
import { cleanJobName, findJob, searchJobs } from "./jobSearch";

type Props = {
  onSave: (name: string) => void;
  onPlayAgain: () => void;
};

export default function MissedJob({ onSave, onPlayAgain }: Props) {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState<{ name: string; isNew: boolean } | null>(null);

  const name = cleanJobName(text);
  const suggestions = searchJobs(name);
  const known = findJob(name);

  function save(jobName: string, isNew: boolean) {
    onSave(jobName);
    setSaved({ name: jobName, isNew });
  }

  if (saved) {
    return (
      <div className="screen" key="saved" role="status">
        <p className="eyebrow">{saved.isNew ? "New job learned" : "So close"}</p>
        <h2 className="guess-name saved-name">{saved.name}</h2>
        <p className="lead">
          {saved.isNew
            ? "Thanks! I'll remember it next time you play on this device."
            : "I know that one, I just didn't spot it."}
        </p>
        <button className="btn btn-primary btn-wide" onClick={onPlayAgain}>Play again</button>
      </div>
    );
  }

  return (
    <div className="screen" key="ask">
      <p className="eyebrow">You win this one</p>
      <h2>What's your job?</h2>
      <form
        className="job-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (known) save(known.name, false);
          else if (name) save(name, true);
        }}
      >
        <input
          className="job-input"
          aria-label="Your job"
          placeholder="Type your job"
          autoComplete="off"
          maxLength={40}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {suggestions.length > 0 && (
          <ul className="suggestions" aria-label="Jobs I know">
            {suggestions.map((s) => (
              <li key={s.job.name}>
                <button type="button" className="suggestion" onClick={() => save(s.job.name, false)}>
                  {s.job.name}
                  {s.alsoCalled && <span className="suggestion-alt">{s.alsoCalled}</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
        {name && !known && (
          <button type="submit" className="btn btn-primary">Add "{name}"</button>
        )}
      </form>
      <button className="btn btn-soft btn-wide" onClick={onPlayAgain}>Skip and play again</button>
    </div>
  );
}
