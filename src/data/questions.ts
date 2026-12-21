// Every yes/no fact the game knows about. `as const` freezes the list so
// TypeScript knows the exact names and can catch typos for us
export const FACTS = [
  "worksWithPublic",
  "healthcare",
  "needsDegree",
  "mostlyComputer",
  "outdoors",
  "physicalWork",
  "creative",
  "worksWithChildren",
  "uniform",
  "shiftsNights",
  "dealsWithMoney",
  "publicSector",
  "enforcesRules",
  "worksWithAnimals",
  "drivesForWork",
] as const;

// A FactKey is any one of the names in FACTS, e.g. "uniform" or "healthcare"
export type FactKey = (typeof FACTS)[number];

// The question shown to the player for each fact.
// Record<FactKey, string> means: one string for EVERY fact, or TypeScript complains
export const QUESTIONS: Record<FactKey, string> = {
  // Yes means you deal with customers, patients, clients or the public most days
  worksWithPublic: "Do you deal with the public or clients most days?",
  // Yes means the job is about keeping people (or animals) healthy
  healthcare: "Do you work in healthcare?",
  // Yes means you normally need a university degree to get the job
  needsDegree: "Did you need a degree for this job?",
  // Yes means you spend most of your working day on a computer
  mostlyComputer: "Do you spend most of the day on a computer?",
  // Yes means a big part of the job happens outside
  outdoors: "Do you work outdoors a lot?",
  // Yes means the job is physically tiring: on your feet, lifting, moving
  physicalWork: "Is your job physically demanding?",
  // Yes means you make or design things as part of the job
  creative: "Is your job creative?",
  // Yes means you work with children
  worksWithChildren: "Do you work with children?",
  // Yes means you wear a uniform or special clothing
  uniform: "Do you wear a uniform?",
  // Yes means you work shifts, nights or weekends
  shiftsNights: "Do you work shifts, nights or weekends?",
  // Yes means you handle money, payments or prices as part of the job
  dealsWithMoney: "Do you handle money or payments?",
  // Yes means you're paid by the government, like the NHS, police or a council
  publicSector: "Are you paid by the government?",
  // Yes means part of your job is making people follow rules
  enforcesRules: "Do you make people follow rules?",
  // Yes means you work with animals
  worksWithAnimals: "Do you work with animals?",
  // Yes means you drive or fly a vehicle as part of the job
  drivesForWork: "Do you drive or fly as part of your job?",
};
