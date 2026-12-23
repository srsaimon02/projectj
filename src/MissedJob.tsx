import { useState } from "react";
import Bubble, { JobName } from "./Bubble";
import HomeButton from "./HomeButton";
import { cleanJobName, findJob, searchJobs } from "./jobSearch";
import { WORDS } from "./words";

type Props = {
  onSave: (name: string) => void;
  onPlayAgain: () => void;
  onHome: () => void;
};

export default function MissedJob({ onSave, onPlayAgain, onHome }: Props) {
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
    const words = saved.isNew ? WORDS.learned : WORDS.alreadyKnew;
    return (
      <>
        <Bubble key="saved">
          <p className="intro">{words.intro}</p>
          <JobName name={saved.name} />
          <p className="note">{words.outro}</p>
        </Bubble>
        <div className="end-buttons">
          <button className="btn btn-main btn-play" onClick={onPlayAgain}>{WORDS.won.again}</button>
          <HomeButton onClick={onHome} />
        </div>
      </>
    );
  }

  return (
    <>
      <Bubble key="ask">
        <p className="intro">{WORDS.lost.intro}</p>
        <h2>{WORDS.lost.ask}</h2>
        <p className="note">{WORDS.lost.why}</p>
      </Bubble>
      <form
        className="job-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (known) save(known.name, false);
          else if (name) save(name, true);
        }}
      >
        <label htmlFor="job">{WORDS.lost.label}</label>
        <input
          id="job"
          placeholder={WORDS.lost.placeholder}
          autoComplete="off"
          maxLength={40}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {suggestions.length > 0 && (
          <ul className="suggestions" aria-label="Jobs I know">
            {suggestions.map((s) => (
              <li key={s.job.name}>
                <button type="button" onClick={() => save(s.job.name, false)}>
                  {s.job.name}
                  {s.alsoCalled && <small>{s.alsoCalled}</small>}
                </button>
              </li>
            ))}
          </ul>
        )}
        {name && !known && (
          <button type="submit" className="btn btn-main">{WORDS.lost.add(name)}</button>
        )}
      </form>
      <div className="end-buttons">
        <button className="btn" onClick={onPlayAgain}>{WORDS.lost.skip}</button>
        <HomeButton onClick={onHome} />
      </div>
    </>
  );
}
