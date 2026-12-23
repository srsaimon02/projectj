"""Combine O*NET (how workers rate their job) and ESCO (a longer job list) into src/data/jobs.ts.

Usage:  python3 scripts/build_jobs.py path/to/db_31_1_text path/to/esco_dir
esco_dir holds occupations.json (made by fetch_esco.py) and crosswalk.csv (ESCO's official O*NET matching table).
Sources: O*NET 31.1, U.S. Department of Labor (CC BY 4.0). ESCO v1.2.1, European Commission.
"""
import csv
import json
import math
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

from esco_rules import BEST_MATCH, BROAD_JOBS, FAMILIES, HIDDEN_NICKNAMES, NOT_ALLOWED, POPULARITY, REMOVE, RENAME, TOPICS, split_names

DB = Path(sys.argv[1])
ESCO = Path(sys.argv[2])
OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "jobs.ts"

# Job families from the first two digits of the job code. Healthcare has two codes (29 and 31).
CATEGORIES = [
    ("catManagement", ["11"], "Is your job mainly managing people or a business?"),
    ("catBusiness", ["13"], "Do you work in business, finance or HR?"),
    ("catComputing", ["15"], "Do you work in computing, IT or maths?"),
    ("catEngineering", ["17"], "Do you work in engineering or architecture?"),
    ("catScience", ["19"], "Are you a scientist or researcher?"),
    ("catSocial", ["21"], "Do you work in social work, counselling or the community?"),
    ("catLegal", ["23"], "Do you work in law?"),
    ("catEducation", ["25"], "Do you work in education, like teaching or libraries?"),
    ("catArts", ["27"], "Do you work in arts, design, media, entertainment or sport?"),
    ("catHealth", ["29", "31"], "Do you work in healthcare?"),
    ("catProtective", ["33"], "Do you work in police, fire, security or rescue?"),
    ("catFood", ["35"], "Do you cook or serve food or drinks?"),
    ("catCleaning", ["37"], "Do you clean or look after buildings or grounds?"),
    ("catPersonal", ["39"], "Do you give personal care or services, like hair, fitness or childcare?"),
    ("catSales", ["41"], "Do you work in sales or retail?"),
    ("catOffice", ["43"], "Do you do office or admin support work?"),
    ("catFarming", ["45"], "Do you work in farming, fishing or forestry?"),
    ("catConstruction", ["47"], "Do you work in construction or mining?"),
    ("catRepair", ["49"], "Do you install, maintain or repair things?"),
    ("catProduction", ["51"], "Do you work in a factory or production?"),
    ("catTransport", ["53"], "Do you work in transport or moving goods?"),
]

# Broad questions that split the whole list early: job code -> chance of a yes
BROAD = [
    ("officeJob", "Is yours mainly an office job?", {"11": 0.6, "13": 0.92, "15": 0.92, "17": 0.8, "19": 0.4, "21": 0.3, "23": 0.92, "25": 0.2, "27": 0.4, "43": 0.92}),
    ("makesThings", "Do you make, build or fix physical things?", {"17": 0.3, "27": 0.2, "35": 0.2, "45": 0.2, "47": 0.92, "49": 0.92, "51": 0.92}),
    ("helpsPeople", "Do you mainly help, teach or look after people?", {"21": 0.92, "25": 0.92, "29": 0.92, "31": 0.92, "33": 0.5, "35": 0.3, "39": 0.85, "41": 0.3}),
]

# Work Context: the share of real workers who picked these answer categories becomes P(yes)
CONTEXT = [
    ("outdoors", "Outdoors, Exposed to All Weather Conditions", [4, 5], "Do you work outdoors, out in the weather?"),
    ("inVehicle", "In an Enclosed Vehicle or Operate Enclosed Equipment", [4, 5], "Do you spend work time inside a vehicle?"),
    ("public", "Deal With External Customers or the Public in General", [4, 5], "Do you deal with customers or the public?"),
    ("speaking", "Public Speaking", [4, 5], "Do you speak in front of groups every week?"),
    ("phone", "Telephone Conversations", [5], "Are you on the phone every day?"),
    ("rude", "Dealing With Unpleasant, Angry, or Discourteous People", [4, 5], "Do you often deal with angry or rude people?"),
    ("violent", "Dealing with Violent or Physically Aggressive People", [3, 4, 5], "Do you sometimes face violent or aggressive people?"),
    ("disease", "Exposed to Disease or Infections", [4, 5], "Are you exposed to illness or infections?"),
    ("heights", "Exposed to High Places", [3, 4, 5], "Do you work at heights?"),
    ("machinery", "Exposed to Hazardous Equipment", [4, 5], "Do you work around dangerous machinery?"),
    ("dirt", "Exposed to Contaminants", [4, 5], "Are you around dirt, fumes or chemicals?"),
    ("temperature", "Exposed to Very Hot or Cold Temperatures", [4, 5], "Is your workplace very hot or very cold?"),
    ("sitting", "Spend Time Sitting", [4, 5], "Do you sit down for most of the day?"),
    ("standing", "Spend Time Standing", [4, 5], "Are you on your feet most of the day?"),
    ("hands", "Spend Time Using Your Hands to Handle, Control, or Feel Objects, Tools, or Controls", [4, 5], "Do you use your hands or tools most of the day?"),
    ("safetyGear", "Wear Common Protective or Safety Equipment such as Safety Shoes, Glasses, Gloves, Hearing Protection, Hard Hats, or Life Jackets", [4, 5], "Do you wear safety gear like gloves, boots or a hard hat?"),
    ("closeContact", "Physical Proximity", [5], "Do you work so close to people you almost touch them?"),
    ("leads", "Coordinate or Lead Others in Accomplishing Work Activities", [4, 5], "Do you lead or coordinate other people?"),
    ("irregular", "Work Schedules", [2, 3], "Do your hours change a lot, like seasonal or irregular work?"),
    ("longHours", "Duration of Typical Work Week", [3], "Do you usually work more than 40 hours a week?"),
    ("seriousErrors", "Consequence of Error", [4, 5], "Could a mistake in your job seriously hurt someone?"),
]

# Work Activities and Knowledge: an importance score from 1 to 5, squashed into a probability
IMPORTANCE = [
    ("Work Activities.txt", "computer", "Working with Computers", "Do you use a computer for most of your work?"),
    ("Work Activities.txt", "caring", "Assisting and Caring for Others", "Is caring for people a main part of your job?"),
    ("Work Activities.txt", "selling", "Selling or Influencing Others", "Do you sell things or persuade people?"),
    ("Work Activities.txt", "creative", "Thinking Creatively", "Is your job creative?"),
    ("Work Activities.txt", "teaching", "Training and Teaching Others", "Do you teach or train people?"),
    ("Work Activities.txt", "driving", "Operating Vehicles, Mechanized Devices, or Equipment", "Do you drive or operate vehicles or machinery?"),
    ("Work Activities.txt", "fixMachines", "Repairing and Maintaining Mechanical Equipment", "Do you fix machines or mechanical things?"),
    ("Work Activities.txt", "fixElectronics", "Repairing and Maintaining Electronic Equipment", "Do you fix electronics?"),
    ("Work Activities.txt", "lifting", "Handling and Moving Objects", "Do you lift or move things a lot?"),
    ("Work Activities.txt", "analysing", "Analyzing Data or Information", "Do you analyse data or information?"),
    ("Work Activities.txt", "technicalDrawing", "Drafting, Laying Out, and Specifying Technical Devices, Parts, and Equipment", "Do you design or draw technical plans?"),
    ("Work Activities.txt", "managesTeam", "Guiding, Directing, and Motivating Subordinates", "Do you manage a team?"),
    ("Work Activities.txt", "records", "Documenting/Recording Information", "Do you write reports or keep records a lot?"),
    ("Work Activities.txt", "inspecting", "Inspecting Equipment, Structures, or Materials", "Do you inspect things to check they're safe or correct?"),
    ("Work Activities.txt", "negotiating", "Resolving Conflicts and Negotiating with Others", "Do you negotiate or sort out arguments?"),
    ("Work Activities.txt", "advice", "Providing Consultation and Advice to Others", "Do you give expert advice?"),
    ("Work Activities.txt", "physical", "Performing General Physical Activities", "Is your job physically demanding?"),
    ("Knowledge.txt", "medicine", "Medicine and Dentistry", "Do you need medical knowledge?"),
    ("Knowledge.txt", "maths", "Mathematics", "Do you use maths a lot?"),
    ("Knowledge.txt", "law", "Law and Government", "Do you need to know the law?"),
    ("Knowledge.txt", "food", "Food Production", "Does your job involve growing or producing food?"),
    ("Knowledge.txt", "biology", "Biology", "Do you work with living things like plants, animals or cells?"),
    ("Knowledge.txt", "chemistry", "Chemistry", "Do you work with chemicals?"),
    ("Knowledge.txt", "building", "Building and Construction", "Do you need to know how buildings are built?"),
    ("Knowledge.txt", "computing", "Computers and Electronics", "Do you need to know a lot about computers?"),
    ("Knowledge.txt", "engineering", "Engineering and Technology", "Do you use engineering knowledge?"),
    ("Knowledge.txt", "fineArts", "Fine Arts", "Do you work in music, art, dance or drama?"),
    ("Knowledge.txt", "media", "Communications and Media", "Do you work in media, writing or broadcasting?"),
    ("Knowledge.txt", "money", "Economics and Accounting", "Do you work with money, accounts or budgets?"),
    ("Knowledge.txt", "psychology", "Psychology", "Do you need to understand how people think?"),
    ("Knowledge.txt", "therapy", "Therapy and Counseling", "Do you give therapy or counselling?"),
    ("Knowledge.txt", "transport", "Transportation", "Do you need to know about transport, like roads, rail, air or sea?"),
    ("Knowledge.txt", "safety", "Public Safety and Security", "Is keeping people safe part of your job?"),
    ("Knowledge.txt", "language", "Foreign Language", "Do you use another language at work?"),
]


def read(name):
    with open(DB / name, encoding="utf-8") as f:
        return list(csv.DictReader(f, delimiter="\t"))


def clamp(p):
    return min(0.97, max(0.03, p))


def importance_to_p(score):
    # 1 = not important, 3 = important, 5 = extremely important
    # Pulled towards 50/50, because "important to the job" is a weaker hint than how people spend their day
    p = 1 / (1 + math.exp(-2.5 * (score - 3.4)))
    return 0.5 + 0.7 * (p - 0.5)


# per occupation code -> question id -> probability
probs = defaultdict(dict)

for row in read("Education.txt"):
    if row["Element Name"] == "Required Level of Education" and row["Scale ID"] == "RL" and int(row["Category"]) >= 6:
        code = row["O*NET-SOC Code"]
        probs[code]["degree"] = probs[code].get("degree", 0) + float(row["Data Value"]) / 100

wanted = {name: (qid, cats) for qid, name, cats, _ in CONTEXT}
for row in read("Work Context.txt"):
    name = row["Element Name"]
    if name in wanted and row["Scale ID"] in ("CXP", "CTP"):
        qid, cats = wanted[name]
        if int(row["Category"]) in cats:
            code = row["O*NET-SOC Code"]
            probs[code][qid] = probs[code].get(qid, 0) + float(row["Data Value"]) / 100

for filename in sorted({f for f, *_ in IMPORTANCE}):
    lookup = {name: qid for f, qid, name, _ in IMPORTANCE if f == filename}
    for row in read(filename):
        if row["Element Name"] in lookup and row["Scale ID"] == "IM":
            probs[row["O*NET-SOC Code"]][lookup[row["Element Name"]]] = importance_to_p(float(row["Data Value"]))

questions = [(qid, text) for qid, _, text in CATEGORIES]
questions += [(qid, text) for qid, _, _, text in CONTEXT]
questions += [(qid, text) for _, qid, _, text in IMPORTANCE]
questions.append(("degree", "Did you need a university degree?"))
ids = [qid for qid, _ in questions]  # the O*NET questions; ESCO's topic questions come after
questions += [(qid, text) for qid, text, _ in TOPICS]
questions += [(qid, text) for qid, text, _ in BROAD]

# --- O*NET: one row of ratings per main job code (specialist codes like 29-1141.01 fold into 29-1141) ---
groups = defaultdict(list)
for code, p in probs.items():
    if len(p) >= len(ids) - len(CATEGORIES) - 3:
        groups[code[:7]].append(code)

onet = {}
for base, codes in groups.items():
    row = [0.92 if base[:2] in families else 0.04 for _, families, _ in CATEGORIES]
    for qid in ids[len(CATEGORIES):]:
        values = [probs[c][qid] for c in codes if qid in probs[c]]
        row.append(clamp(sum(values) / len(values)) if values else 0.5)
    onet[base] = row + [chances.get(base[:2], 0.05) for _, _, chances in BROAD]


def average(rows_and_weights):
    total = sum(w for _, w in rows_and_weights)
    size = len(rows_and_weights[0][0])
    return [sum(row[i] * w for row, w in rows_and_weights) / total for i in range(size)]


# --- ESCO: borrow ratings from the O*NET jobs the official table matches it to ---
occupations = json.loads((ESCO / "occupations.json").read_text(encoding="utf-8"))
MATCH_WEIGHT = {"broadMatch": 3, "narrowMatch": 1.5, "closeMatch": 0.5}
exact = defaultdict(list)
related = defaultdict(list)
with open(ESCO / "crosswalk.csv", encoding="utf-8-sig", errors="replace") as f:
    for row in csv.reader(f):
        if len(row) < 7 or row[0][:7] not in onet:
            continue
        if row[6] == "exactMatch":
            exact[row[3]].append((onet[row[0][:7]], 1))
        elif row[6] in MATCH_WEIGHT:
            related[row[3]].append((onet[row[0][:7]], MATCH_WEIGHT[row[6]]))

ratings = {}
for uri, o in occupations.items():
    if o["name"] in BEST_MATCH:
        ratings[uri] = onet[BEST_MATCH[o["name"]]]
    elif uri in exact or uri in related:
        ratings[uri] = average(exact.get(uri) or related[uri])

# Jobs the table misses (blacksmith is one) borrow from the jobs that share the most skills with them
skill_count = Counter(s for o in occupations.values() for s in o["essential"])
rarity = {s: math.log(len(occupations) / n) for s, n in skill_count.items()}
norm = {u: math.sqrt(sum(rarity[s] ** 2 for s in set(o["essential"]))) or 1 for u, o in occupations.items()}


skills = {u: set(o["essential"]) for u, o in occupations.items()}


def similarity(a, b):
    return sum(rarity[s] ** 2 for s in skills[a] & skills[b]) / (norm[a] * norm[b])


known = list(ratings)
for uri, o in occupations.items():
    if uri in ratings:
        continue
    near = sorted(((similarity(uri, k) + (0.15 if occupations[k]["code"][:4] == o["code"][:4] else 0), k) for k in known), reverse=True)[:5]
    near = [(ratings[k], s * s) for s, k in near if s > 0]
    ratings[uri] = average(near) if near else [0.5] * (len(ids) + len(BROAD))


# --- Topic questions: look for tell-tale words in the ESCO job text ---
for o in occupations.values():
    o["text"] = {k: o[k].lower() for k in ("name", "description")}
    o["text"]["skills"] = [s.lower() for s in o["essential"]]
    o["text"]["joined"] = "\n".join(o["text"]["skills"])


def topic_p(text, pattern):
    if pattern.startswith("NAME:"):
        return 0.95 if re.search(pattern[5:], text["name"]) else 0.04
    if re.search(pattern, text["name"]):
        return 0.95
    mentions = len(re.findall(pattern, text["description"]))
    if mentions:
        return 0.85 if mentions > 1 else 0.65
    if not re.search(pattern, text["joined"]):
        return 0.04
    share = sum(1 for s in text["skills"] if re.search(pattern, s)) / len(text["skills"])
    return 0.8 if share >= 0.25 else 0.45 if share >= 0.1 else 0.12


vectors = {}
for u, o in occupations.items():
    topics = [topic_p(o["text"], pattern) for _, _, pattern in TOPICS]
    vectors[u] = ratings[u][:len(ids)] + topics + ratings[u][len(ids):]

# --- Fold together jobs a player couldn't tell apart ---
buckets = defaultdict(list)
for uri, o in occupations.items():
    if o["name"] in REMOVE or re.search(NOT_ALLOWED, o["name"], re.I):
        continue
    family = next((label for pattern, label in FAMILIES if re.search(pattern, o["name"], re.I)), None)
    buckets[family or uri].append(uri)

by_code = defaultdict(list)
for key in buckets:
    if key in occupations and occupations[key]["name"] not in POPULARITY:
        by_code[occupations[key]["code"][:4]].append(key)
for keys in by_code.values():
    leaders = []
    for key in sorted(keys, key=lambda k: len(occupations[k]["name"])):
        twin = next((l for l in leaders if similarity(key, l) >= 0.6), None)
        if twin:
            buckets[twin] += buckets.pop(key)
        else:
            leaders.append(key)


def tidy(name):
    name = RENAME.get(name, name).replace("/", " / ")
    return name[0].upper() + name[1:]


def nicknames(names, job):
    unique = dict.fromkeys(n for n in map(tidy, names) if n.lower() != job.lower() and not re.search(HIDDEN_NICKNAMES, n, re.I))
    return list(unique)[:3]


def pack(row):
    return "".join(chr(35 + round(clamp(v) * 50)) for v in row)


jobs = []
obscure = []
known_codes = set()
for key, uris in buckets.items():
    names = [occupations[u]["name"] for u in uris]
    name = tidy(names[0]) if key in occupations else key
    others = names[1:] + ([names[0]] if tidy(names[0]) != name or names[0] in RENAME else []) + occupations[uris[0]]["alt"]
    row = average([(vectors[u], 1) for u in uris])
    weight = max(POPULARITY.get(n, 1) for n in names) if key in occupations else POPULARITY.get(key, 1)
    code = occupations[uris[0]]["code"]
    if weight > 1:
        jobs.append((name, nicknames(others, name), weight, pack(row)))
        known_codes.add(code[:4])
    else:
        obscure.append((code, row))

# --- Fold the obscure jobs into broad ones, unless a job people know already covers them ---
broad = defaultdict(list)
label_of = {code: label for label, (codes, _) in BROAD_JOBS.items() for code in codes.split()}
for code, row in obscure:
    if code[:4] not in known_codes and code[:3] in label_of:
        broad[label_of[code[:3]]].append(row)


def main_field(row):
    return max(range(len(CATEGORIES)), key=lambda i: row[i])


for label, rows in broad.items():
    # Leave out the odd ones from another field, or the average gets too vague to guess
    field = Counter(main_field(row) for row in rows).most_common(1)[0][0]
    typical = [(row, 1) for row in rows if main_field(row) == field]
    jobs.append((label, split_names(BROAD_JOBS[label][1]), 5, pack(average(typical))))
# Not a job, but people will try it. They'd say no to every question (see likelihood in engine.ts too)
jobs.append(("Unemployed", ["Between jobs", "Job seeker"], 5, "%" * len(questions)))
jobs.sort()
assert len({j[0] for j in jobs}) == len(jobs), [n for n, c in Counter(j[0] for j in jobs).items() if c > 1]

lines = [
    "// GENERATED by scripts/build_jobs.py. Don't edit by hand.",
    "// Sources: O*NET 31.1 (U.S. Department of Labor, CC BY 4.0) and ESCO v1.2.1 (European Commission).",
    "",
    "export type Question = { id: string; text: string };",
    "// weight: how common the job is. p[i]: chance (0-1) that someone in this job says yes to QUESTIONS[i]",
    "export type Job = { name: string; alt: string[]; weight: number; p: number[] };",
    "",
    "export const QUESTIONS: Question[] = " + json.dumps([{"id": q, "text": t} for q, t in questions], indent=2) + ";",
    "",
    "// Each job's chances are packed into one string, one character per question, to keep the download small",
    "const PACKED: [string, string[], number, string][] = [",
]
lines += ["  " + json.dumps(j, ensure_ascii=False) + "," for j in jobs]
lines += [
    "];",
    "",
    "export const JOBS: Job[] = PACKED.map(([name, alt, weight, packed]) => ({",
    "  name,",
    "  alt,",
    "  weight,",
    "  p: Array.from(packed, (c) => (c.charCodeAt(0) - 35) / 50),",
    "}));",
    "",
]
OUT.write_text("\n".join(lines), encoding="utf-8")
print(f"{len(occupations)} ESCO jobs -> {len(jobs)} ({len(broad)} of them broad), x {len(questions)} questions -> {OUT.name}")
