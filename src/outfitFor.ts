import type { Job } from "./data/jobs";
import { QUESTIONS } from "./data/questions";
import type { Outfit } from "./outfits";

type Rule = { outfit: Outfit; title?: RegExp; yesTo?: string };

// The first rule that fits wins. title is checked against the job's name, and yesTo is a question
// id from data/questions.ts that someone in the job would say yes to. A rule with both needs both.
const RULES: Rule[] = [
  // Jobs with a uniform of their own
  { outfit: "astronaut", title: /astronaut/i },
  { outfit: "firefighter", title: /\bfire ?(fighter|officer|service|commissioner|safety)|firefight/i },
  { outfit: "judge", title: /\b(judge|barrister|lawyer|solicitor|magistrate)\b/i },
  { outfit: "soldier", title: /\b(soldier|army|armed forces|infantry|sergeant|colonel|brigadier|artillery|special forces|bomb|paratrooper|military)\b/i },
  { outfit: "sailor", title: /\b(sailor|seaman|navy|ship|ship's|boat|vessel|skipper|boatswain|deck|ferry|marine engineer|coastguard|lifeguard|diver|fisher|fisherman|fishing)\b/i },
  { outfit: "pilot", title: /\b(pilot|flight|air traffic|airline|airspace|cabin crew|air force|co-pilot|aviation)\b/i },
  { outfit: "driver", title: /\b(driver|chauffeur|postman|courier|delivery|train conductor|driving instructor)\b/i },
  { outfit: "chef", title: /\b(chef|cook|baker|pastry|pizza|chocolatier|confectioner|butcher|sandwich|kitchen assistant|cake)\b/i },
  { outfit: "blacksmith", title: /\b(blacksmith|smith|farrier|forge|foundry|furnace|welder|anvil|metal \w+er)\b/i },
  { outfit: "stylist", title: /\b(hair\w*|barber|beautician|stylist|make-up|nail|tattoo\w*|wig|tailor|dressmaker|seamstress|milliner|shoemaker|shoe repairer)\b/i },
  { outfit: "coach", title: /\b(football\w*|athlete|(?<!life |business |speaking )coach|referee|sports?|personal trainer|jockey|fitness|ski|golf|tennis|swimming|boxer)\b/i },
  { outfit: "programmer", title: /\b(call centre|help ?desk|customer service|live chat|telephone)\b/i },
  { outfit: "carer", title: /\b(care|carer|childcare|nanny|psycholog\w*|psychotherapist|counsellor|social worker|babysitter|companion|midwife)\b/i },
  { outfit: "farmer", title: /\b(gardener|horticultur\w*|farm\w*|tree surgeon|zookeeper|groom|beekeeper|vineyard|horse|animal|dog)\b/i },
  { outfit: "builder", title: /\b(builder|surveyor|site manager)\b/i },
  { outfit: "shopkeeper", title: /\bflorist\b/i },
  { outfit: "artist", title: /\b(video|photo\w*|art director)\b/i },
  { outfit: "suit", title: /\b(manager|director|head|priest|monk|chaplain|missionary|imam|legal assistant|economist|town planner|private detective|bodyguard|bouncer|politician|minister|architect|writer|journalist|reporter|editor|translator|interpreter|author|speechwriter)\b/i },
  { outfit: "medic", title: /\b(doctor|nurse|surgeon|dentist|paramedic|vet|therapist|pharmacist)\b/i },
  { outfit: "teacher", title: /\b(teacher|teaching|lecturer|tutor|professor|librarian)\b/i },
  { outfit: "police", title: /\b(police|detective|security guard)\b/i },
  { outfit: "programmer", title: /\b(software|programmer|web developer)\b/i },

  // Jobs whose field would give them the wrong outfit
  { outfit: "scientist", title: /^(forensic scientist|quality inspector)$/i },
  { outfit: "builder", title: /^shelf stacker$/i },
  { outfit: "mechanic", title: /^solar panel installer$/i },
  { outfit: "chef", title: /^(chocolate or sweet maker|food factory worker)$/i },
  { outfit: "stylist", title: /^(clothes factory worker|hat maker)$/i },
  { outfit: "artist", title: /^(printer|woodworker|toymaker|instrument maker|taxidermist)$/i },
  { outfit: "coach", title: /^mountain guide$/i },
  { outfit: "programmer", title: /^esports player$/i },
  { outfit: "suit", title: /^newsreader$/i },

  // Everyone else goes by the field they work in
  { outfit: "medic", yesTo: "catHealth" },
  { outfit: "police", yesTo: "catProtective" },
  { outfit: "judge", yesTo: "catLegal" },
  { outfit: "teacher", yesTo: "catEducation" },
  { outfit: "scientist", yesTo: "catScience" },
  { outfit: "programmer", yesTo: "catComputing" },
  { outfit: "carer", yesTo: "catSocial" },
  { outfit: "builder", title: /\b(civil|construction|mining|surveyor|geotechnical|site)\b/i, yesTo: "catEngineering" },
  { outfit: "mechanic", yesTo: "catEngineering" },
  { outfit: "performer", title: /\b(actor|actress|singer|dancer|dance|dj|musician|composer|conductor|choreographer|comedian|performer|magician|puppeteer|presenter|host|circus|stunt|music\w*|stage|youtuber|disc jockey|clown|model|anchor)\b/i, yesTo: "catArts" },
  { outfit: "artist", yesTo: "catArts" },
  { outfit: "shopkeeper", yesTo: "catFood" },
  { outfit: "farmer", yesTo: "catFarming" },
  { outfit: "cleaner", yesTo: "catCleaning" },
  { outfit: "mechanic", title: /\b(electric\w*|plumb\w*|lift|technician|heating|gas)\b/i, yesTo: "catConstruction" },
  { outfit: "builder", yesTo: "catConstruction" },
  { outfit: "mechanic", yesTo: "catRepair" },
  { outfit: "stylist", title: /\b(garment|leather|fabric|sewing|upholster\w*|clothing|footwear|textile|embroid\w*|cutter)\b/i, yesTo: "catProduction" },
  { outfit: "artist", title: /\b(jewell\w*|goldsmith|silversmith|potter\w*|glass-blower|engraver|furniture|carver|weaver|craft\w*|restorer)\b/i, yesTo: "catProduction" },
  { outfit: "mechanic", yesTo: "catProduction" },
  { outfit: "pilot", yesTo: "aircraft" },
  { outfit: "cleaner", title: /\b(sweep|sweeper|cleaner)\b/i },
  { outfit: "builder", title: /\b(warehouse|refuse|crane|forklift|loader|packer|handler|removals|mover)\b/i },
  { outfit: "driver", yesTo: "catTransport" },
  { outfit: "shopkeeper", title: /\b(shop|cashier|vendor|seller|market|sales assistant|florist|checkout|store)\b/i },
  { outfit: "shopkeeper", yesTo: "inShop" },
  { outfit: "farmer", title: /\bforest/i },
  { outfit: "scientist", title: /(ologist|botanist|scientist)\b/i },
];

const questionNumber = new Map(QUESTIONS.map((question, i) => [question.id, i]));

export function outfitFor(job: Job): Outfit {
  const saysYes = (id: string) => job.p[questionNumber.get(id) ?? -1] >= 0.5;
  const rule = RULES.find((r) => (!r.title || r.title.test(job.name)) && (!r.yesTo || saysYes(r.yesTo)));
  return rule?.outfit ?? "suit";
}
