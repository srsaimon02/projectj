
// Everything the game says, apart from the questions (scripts/build_jobs.py) and answers (engine.ts)
export const WORDS = {
  name: "Job",
  nameEnd: "Hopper", // the orange part

  start: {
    hello: "Hi! I am Hop.",
    how: `Answer my questions and I'll guess what your job is.`,
    play: "Play",
  },
  question: {
    count: (n: number) => `Question ${n}`,
    sure: (percent: number) => `${percent}% sure`,
    back: "Back",
  },
  guess: {
    count: (n: number, max: number) => `Guess ${n} of ${max}`,
    intro: "I think you're a…",
    alsoCalled: "Also called:",
    right: "That's me!",
    wrong: "Nope",
  },
  won: {
    intro: (questions: number) => `Got it in ${questions} questions`,
    outro: "I knew it. Bet you can't stump me on the next one.",
    again: "Play again",
  },
  unemployed: {
    intro: "I think you're…",
    outro: "Good luck out there! And if you were just testing me, nice try.",
  },
  lost: {
    intro: "You win this one",
    ask: "What's your job?",
    why: "Tell me and I'll remember it for next time.",
    label: "Your job",
    placeholder: "Type your job",
    add: (name: string) => `Add “${name}”`,
    skip: "Skip and play again",
  },
  learned: {
    intro: "New job learned",
    outro: "Thanks! I'll remember it next time you play on this device.",
  },
  alreadyKnew: {
    intro: "So close",
    outro: "I know that one, I just didn't spot it.",
  },
};
