# Job Hopper

A browser game that guesses your job. Answer a few questions and a frog in a tie works out what you do.

- Knows about 400 jobs and 143 questions
- Works with touch, mouse or keyboard, on phones and computers
- No AI, no ads, no tracking and no account
- Learns as you play. It remembers the answers from every finished game, and you can teach it jobs it doesn't know. This is all saved on your own device.

## How it works

Every job has a chance of "yes" for every question. For example, almost every chef says yes to "Do you cook or bake?".

1. All jobs start out possible, with common ones slightly ahead.
2. After each answer, jobs that fit it move up and jobs that don't move down (naive Bayes). One wrong answer doesn't rule a job out.
3. The next question is the one expected to narrow the list down the most (information gain).
4. The frog guesses once it is at least 50% sure, or after 25 questions. It gets five guesses, with up to five more questions after each wrong one.
5. Once it knows your job, that job's chances move towards your answers. The first few games make the biggest difference.

This all lives in [`src/engine.ts`](src/engine.ts).

## Run it yourself

```
npm install
npm run dev
```

`npm run build` makes the finished site in `dist/`.

## Where things are

| File | What it does |
| --- | --- |
| `src/engine.ts` | Picks questions and guesses |
| `src/words.ts` | Everything the game says |
| `src/Logo.tsx` | The logo |
| `src/Frog.tsx`, `src/outfits.tsx` | The frog and its outfits |
| `src/sounds.ts` | Sound effects, made in code |
| `src/savedGames.ts` | Saves finished games to learn from |
| `src/data/jobs.ts` | The job list, one job per line |
| `src/data/questions.ts` | The questions |

## Add or change a job

Each job is one line in `src/data/jobs.ts`: its name, its nicknames, and the questions it says yes to.

```
Beekeeper | Honey maker | animals food+ safetyGear selfEmployed+
```

`+` means probably, `?` means sometimes, and `-` in front means no. A `*` before the name marks an everyday job.

Built with React, TypeScript and Vite.

## Credits

- Fonts: Bricolage Grotesque and Figtree (SIL Open Font License).
