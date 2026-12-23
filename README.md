# Job Hopper

A browser game that guesses your job. Answer a few questions and a frog in a tie works out what you do.

**Play it: https://srsaimon02.github.io/projectj/**

- Knows 2,420 jobs and 158 questions
- Works with touch, mouse or keyboard, on phones and computers
- No AI, no ads, no tracking and no account
- If it can't guess your job, you can teach it. New jobs are saved on your own device.

## How it works

Every job has a chance of "yes" for every question. For example, almost every chef says yes to "Do you cook or bake?".

1. All jobs start out possible, with common ones slightly ahead.
2. After each answer, jobs that fit it move up and jobs that don't move down (naive Bayes). One wrong answer doesn't rule a job out.
3. The next question is the one expected to narrow the list down the most (information gain).
4. The frog guesses once it is at least 50% sure, or after 25 questions. It gets five guesses, with up to five more questions after each wrong one.

This all lives in [`src/engine.ts`](src/engine.ts).

## Run it yourself

```
npm install
npm run dev
```

`npm run build` makes the finished site in `dist/`. Pushing to `main` puts it online.

## Where things are

| File | What it does |
| --- | --- |
| `src/engine.ts` | Picks questions and guesses |
| `src/words.ts` | Everything the game says |
| `src/Logo.tsx` | The logo |
| `src/Frog.tsx`, `src/outfits.tsx` | The frog and its outfits |
| `src/sounds.ts` | Sound effects, made in code |
| `src/savedJobs.ts` | Saves the jobs players add |
| `src/data/jobs.ts` | The job list, made by `scripts/build_jobs.py` |

Built with React, TypeScript and Vite.

## Credits

- Job ratings from [O*NET 31.1](https://www.onetcenter.org/) by the U.S. Department of Labor, Employment and Training Administration, used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed for this game. O*NET is a trademark of USDOL/ETA.
- This game uses the [ESCO](https://esco.ec.europa.eu/) classification of the European Commission.
- Fonts: Bricolage Grotesque and Figtree (SIL Open Font License).
