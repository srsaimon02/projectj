// usual: the chance that a job says yes when jobs.ts doesn't mention the question
export type Question = { id: string; text: string; usual: number };

// Clear topics: nearly every job that isn't about them says no
const TOPICS = {
  // Fields
  catManagement: "Is managing people or a business the main part of your job?",
  catBusiness: "Do you work in business, finance or HR?",
  catComputing: "Do you work in tech or IT?",
  catEngineering: "Do you work in engineering or architecture?",
  catScience: "Are you a scientist or researcher?",
  catSocial: "Do you work in social care, charity or religion?",
  catLegal: "Do you work in law?",
  catEducation: "Do you work in education, museums or libraries?",
  catArts: "Do you work in arts, media, entertainment or sport?",
  catHealth: "Do you work in healthcare?",
  catProtective: "Do you work in the police, fire service, security or military?",
  catFood: "Do you make or serve food or drinks?",
  catCleaning: "Do you clean or look after buildings or gardens?",
  catPersonal: "Do you offer personal services, like hair, beauty, childcare or pet care?",
  catSales: "Do you work in sales or a shop?",
  catOffice: "Do you do admin or office support?",
  catFarming: "Do you work in farming, fishing or forestry?",
  catConstruction: "Do you work in construction or mining?",
  catRepair: "Do you install or repair things?",
  catProduction: "Do you work in a factory or workshop?",
  catTransport: "Do you work in transport, travel or delivery?",

  // Places
  inShop: "Do you work in a shop?",
  school: "Do you work in a school?",
  university: "Do you work at a university?",
  inHospital: "Do you work in a hospital?",
  restaurant: "Do you work in a restaurant, café or bar?",
  warehouse: "Do you work with deliveries, stock or a warehouse?",
  buildingSite: "Do you work on building sites?",
  inHomes: "Do you work inside other people's homes?",
  labWork: "Do you work in a laboratory?",
  hotels: "Do you work in hotels, travel or tourism?",
  stage: "Do you perform, or work on live shows?",

  // Vehicles
  aircraft: "Does your job involve planes or airports?",
  trains: "Does your job involve trains, trams or railways?",
  boats: "Does your job involve boats or ships?",
  roadVehicles: "Do you work with cars, vans, buses or motorbikes?",
  fixMachines: "Do you fix machines or engines?",

  // Living things
  animals: "Do you work with animals?",
  fish: "Does your job involve fish or the sea?",
  plants: "Do you work with plants, crops or trees?",
  smallChildren: "Do you mostly work with children under 11?",
  children: "Do you work with children or teenagers?",
  elderly: "Do you support older or disabled people?",

  // Health
  patients: "Do you treat patients?",
  medicines: "Do you work with medicines?",
  teeth: "Do you work with teeth?",
  eyes: "Do you work with eyes or glasses?",
  birth: "Do you help with pregnancy and birth?",
  mentalHealth: "Do you help people with their mental health?",
  disease: "Are you often around people who are ill?",
  funerals: "Does your job involve funerals or death?",

  // Materials and making
  metal: "Do you work with metal?",
  wood: "Do you work with wood?",
  stoneGlass: "Do you work with stone, glass, brick or clay?",
  plastics: "Do you work with paint, plastic or rubber?",
  paper: "Do you work with paper, books or printing?",
  clothes: "Do you work with clothes, fabric or leather?",
  jewellery: "Do you work with jewellery or watches?",
  hotMaterials: "Do you use an oven, furnace or kiln?",
  handCraft: "Do you make things by hand as a craft?",
  electrics: "Do you work with wiring or electronics?",
  pipes: "Do you work with pipes, water or heating?",
  chemistry: "Do you work with chemicals?",
  runsMachine: "Do you run the same machine all day?",
  assembling: "Do you put products together from parts?",
  heights: "Do you work high up, like on ladders or roofs?",
  machinery: "Do you use or work near dangerous machines?",

  // Food, beauty and home
  cooking: "Do you cook or bake?",
  foodDrink: "Does your job involve food or drink in any way?",
  food: "Do you grow, catch or produce food?",
  hairBeauty: "Do you work in hair, beauty or tattoos?",
  cleaningTopic: "Is cleaning or washing your main task?",
  property: "Do you work with houses or property?",

  // Tech and science
  software: "Do you write code or build software?",
  itSystems: "Do you look after computers, networks or data?",
  games: "Does your job involve games or toys?",
  research: "Do you do research?",
  space: "Do you work with space or the weather?",
  maps: "Do you study or measure land, rocks or maps?",
  mining: "Do you work in mining, oil or gas?",
  greenEnergy: "Do you work with energy, waste or the environment?",

  // Arts, media and sport
  drawing: "Do you design or draw things?",
  music: "Do you work with music or sound?",
  filmTv: "Do you work in film, TV, radio or online video?",
  photos: "Do you take or edit photos or videos?",
  sport: "Do you work in sport or fitness?",
  languages: "Do you translate or use another language at work?",
  history: "Do you work with history, museums or old things?",
  fineArt: "Are you an artist?",
  events: "Do you work at events, like weddings or concerts?",
  famous: "Could you become famous for doing your job?",

  // Business, law and public life
  banking: "Do you work with banking, tax, insurance or investments?",
  advertising: "Do you work in marketing, adverts or social media?",
  hiring: "Do you hire people or deal with staff matters?",
  importExport: "Do you buy, ship or trade goods for a business?",
  phoneHelp: "Do you help customers by phone or online chat?",
  politics: "Do you work in politics or for the government?",
  religion: "Is your job religious or spiritual?",
  crime: "Do you deal with crime, courts or prisons?",
  guarding: "Do you guard people, buildings or events?",
  military: "Are you in the military?",
  emergency: "Do you respond to emergencies?",
  violent: "Do you sometimes deal with violent or aggressive people?",

  // Job titles
  isEngineer: 'Is "engineer" in your job title?',
  isTechnician: 'Is "technician" in your job title?',
};

// Things that people in almost any job might say yes to now and then
const EVERYDAY = {
  officeJob: "Do you work in an office most of the time?",
  makesThings: "Do you make, build or fix physical things?",
  helpsPeople: "Is helping, teaching or looking after people the main part of your job?",
  outdoors: "Do you mostly work outside?",
  inVehicle: "Do you spend a lot of the day in a vehicle?",
  driving: "Do you drive or steer something as part of your job?",
  public: "Do you deal with customers or the public?",
  appointment: "Do people book an appointment to see you?",
  closeContact: "Do you touch people as part of your job?",
  speaking: "Do you often speak to a class, crowd or audience?",
  teaching: "Do you teach, train or coach people?",
  phone: "Are you on the phone a lot?",
  selling: "Is selling things a big part of your job?",
  computer: "Do you use a computer for most of your work?",
  sitting: "Do you sit down for most of the day?",
  hands: "Do you work with your hands or tools?",
  lifting: "Do you lift or carry heavy things a lot?",
  dirt: "Do you get dirty at work?",
  temperature: "Is it often very hot or very cold where you work?",
  safetyGear: "Do you wear safety gear, like gloves, boots or a hard hat?",
  uniform: "Do you wear a uniform?",
  suit: "Do you dress smartly for work, like in a suit?",
  irregular: "Do you often work nights, weekends or odd hours?",
  abroad: "Does your job take you to other countries?",
  tips: "Do people ever tip you?",
  selfEmployed: "Are most people in your job self-employed?",
  creative: "Is your job creative?",
  writing: "Do you write a lot for your job?",
  analysing: "Do you study data to find answers?",
  maths: "Do you use maths a lot?",
  money: "Do you handle money, accounts or budgets?",
  law: "Do you need to know the law well?",
  inspecting: "Do you check that things are safe or up to standard?",
  safety: "Is keeping people safe a big part of your job?",
  seriousErrors: "Could a mistake at your job put someone's life at risk?",
  degree: "Do you usually need a degree for your job?",
  isManager: "Are you in charge of other people at work?",
  isAssistant: "Do you assist someone more senior?",
};

const list = (texts: Record<string, string>, usual: number) =>
  Object.entries(texts).map(([id, text]) => ({ id, text, usual }));

export const QUESTIONS: Question[] = [...list(TOPICS, 0.03), ...list(EVERYDAY, 0.12)];
