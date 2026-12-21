// Import the FactKey type so each job can only list facts that really exist
import type { FactKey } from "./questions";

// The shape of one job: its name, plus the list of facts that are TRUE for it.
// Any fact NOT in the list counts as "no" for that job
export type Career = {
  name: string;
  yes: FactKey[];
};

// Our starter list of jobs (the same 43 as the Python version)
export const CAREERS: Career[] = [
  { name: "Software developer", yes: ["needsDegree", "mostlyComputer", "creative"] },
  { name: "Data scientist", yes: ["needsDegree", "mostlyComputer"] },
  { name: "Nurse", yes: ["worksWithPublic", "healthcare", "needsDegree", "physicalWork", "uniform", "shiftsNights", "publicSector"] },
  { name: "Doctor", yes: ["worksWithPublic", "healthcare", "needsDegree", "shiftsNights", "publicSector"] },
  { name: "Dentist", yes: ["worksWithPublic", "healthcare", "needsDegree", "uniform"] },
  { name: "Paramedic", yes: ["worksWithPublic", "healthcare", "needsDegree", "outdoors", "physicalWork", "uniform", "shiftsNights", "publicSector", "drivesForWork"] },
  { name: "Pharmacist", yes: ["worksWithPublic", "healthcare", "needsDegree"] },
  { name: "Primary school teacher", yes: ["worksWithPublic", "needsDegree", "creative", "worksWithChildren", "publicSector", "enforcesRules"] },
  { name: "University lecturer", yes: ["worksWithPublic", "needsDegree", "mostlyComputer", "publicSector"] },
  { name: "Police officer", yes: ["worksWithPublic", "outdoors", "physicalWork", "uniform", "shiftsNights", "publicSector", "enforcesRules", "drivesForWork"] },
  { name: "Firefighter", yes: ["worksWithPublic", "outdoors", "physicalWork", "uniform", "shiftsNights", "publicSector", "drivesForWork"] },
  { name: "Soldier", yes: ["outdoors", "physicalWork", "uniform", "shiftsNights", "publicSector", "enforcesRules"] },
  { name: "Chef", yes: ["physicalWork", "creative", "uniform", "shiftsNights"] },
  { name: "Waiter", yes: ["worksWithPublic", "physicalWork", "uniform", "shiftsNights", "dealsWithMoney"] },
  { name: "Barista", yes: ["worksWithPublic", "physicalWork", "creative", "uniform", "dealsWithMoney"] },
  { name: "Retail assistant", yes: ["worksWithPublic", "physicalWork", "uniform", "dealsWithMoney"] },
  { name: "Accountant", yes: ["needsDegree", "mostlyComputer", "dealsWithMoney"] },
  { name: "Bank cashier", yes: ["worksWithPublic", "mostlyComputer", "uniform", "dealsWithMoney"] },
  { name: "Lawyer", yes: ["worksWithPublic", "needsDegree", "mostlyComputer"] },
  { name: "Electrician", yes: ["worksWithPublic", "physicalWork", "drivesForWork"] },
  { name: "Builder", yes: ["outdoors", "physicalWork"] },
  { name: "Farmer", yes: ["outdoors", "physicalWork", "worksWithAnimals", "drivesForWork"] },
  { name: "Gardener", yes: ["worksWithPublic", "outdoors", "physicalWork", "creative"] },
  { name: "Delivery driver", yes: ["worksWithPublic", "outdoors", "physicalWork", "uniform", "drivesForWork"] },
  { name: "Bus driver", yes: ["worksWithPublic", "uniform", "shiftsNights", "drivesForWork"] },
  { name: "Pilot", yes: ["needsDegree", "uniform", "shiftsNights", "drivesForWork"] },
  { name: "Flight attendant", yes: ["worksWithPublic", "physicalWork", "uniform", "shiftsNights"] },
  { name: "Graphic designer", yes: ["mostlyComputer", "creative"] },
  { name: "Photographer", yes: ["worksWithPublic", "outdoors", "creative"] },
  { name: "Musician", yes: ["worksWithPublic", "creative", "shiftsNights"] },
  { name: "Journalist", yes: ["worksWithPublic", "needsDegree", "mostlyComputer", "creative"] },
  { name: "Hairdresser", yes: ["worksWithPublic", "physicalWork", "creative", "dealsWithMoney"] },
  { name: "Personal trainer", yes: ["worksWithPublic", "physicalWork", "uniform"] },
  { name: "Vet", yes: ["worksWithPublic", "healthcare", "needsDegree", "physicalWork", "uniform", "worksWithAnimals"] },
  { name: "Architect", yes: ["worksWithPublic", "needsDegree", "mostlyComputer", "outdoors", "creative"] },
  { name: "Mechanic", yes: ["physicalWork", "uniform"] },
  { name: "Cleaner", yes: ["physicalWork", "uniform", "shiftsNights"] },
  { name: "Social worker", yes: ["worksWithPublic", "needsDegree", "worksWithChildren", "publicSector", "drivesForWork"] },
  { name: "Estate agent", yes: ["worksWithPublic", "dealsWithMoney", "drivesForWork"] },
  { name: "Librarian", yes: ["worksWithPublic", "needsDegree", "mostlyComputer", "worksWithChildren", "publicSector"] },
  { name: "Nursery worker", yes: ["worksWithPublic", "physicalWork", "creative", "worksWithChildren"] },
  { name: "Traffic warden", yes: ["worksWithPublic", "outdoors", "uniform", "publicSector", "enforcesRules"] },
  { name: "Zookeeper", yes: ["worksWithPublic", "outdoors", "physicalWork", "uniform", "worksWithAnimals"] },
];
