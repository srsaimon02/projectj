import { QUESTIONS } from "./questions";

// weight: how common the job is. p[i]: chance (0-1) that someone in this job says yes to QUESTIONS[i]
export type Job = { name: string; alt: string[]; weight: number; p: number[] };

// Everything the game knows about jobs. One job per line:
//
//   Name | nicknames | question ids that fit it
//
// * in front of a name = an everyday job, guessed before rarer ones
// id = yes, id+ = probably, id? = sometimes, -id = no
// A [Group] line lists ids shared by every job below it. A job can overrule them.
// Question ids are in questions.ts. Any id that isn't mentioned counts as an unlikely yes.
const JOB_LIST = `
[Doctors, nurses and hospitals] catHealth helpsPeople public patients seriousErrors+ safety? hands? computer? disease+ closeContact+ safetyGear? writing?
*Doctor (GP) | Family doctor, Physician, General practitioner | degree appointment sitting+ medicines+ closeContact disease mentalHealth? phone? elderly? children? suit? officeJob? analysing? irregular?
*Hospital doctor | Consultant, Cardiologist, Anaesthetist | degree inHospital disease closeContact medicines appointment+ irregular+ emergency+ research? isManager? analysing? suit? phone? uniform?
*Surgeon | Heart surgeon, Brain surgeon, Plastic surgeon | degree inHospital hands closeContact seriousErrors safetyGear uniform+ appointment+ medicines+ irregular+ emergency+ isManager? teaching?
*Nurse | Staff nurse, Ward nurse, District nurse | degree+ inHospital+ uniform disease closeContact medicines irregular+ hands+ lifting+ elderly+ emergency+ safetyGear+ mentalHealth? safety+ violent? phone?
*Healthcare assistant | Nursing assistant, Nurse assistant, Hospital support worker | inHospital+ uniform disease closeContact irregular+ hands+ lifting+ elderly isAssistant+ safetyGear+ safety+ dirt? medicines? violent? -computer
*Midwife | Maternity nurse | birth inHospital+ uniform degree closeContact irregular medicines+ hands+ emergency+ appointment+ inHomes? safetyGear+ smallChildren? teaching?
*Paramedic | Ambulance driver, Ambulance worker | emergency uniform disease closeContact irregular medicines+ inVehicle driving roadVehicles+ lifting+ hands+ safetyGear+ safety+ degree+ outdoors? violent+ elderly+ inHospital? inHomes+
*Psychologist | Clinical psychologist | mentalHealth appointment degree sitting officeJob+ analysing+ research+ writing+ -disease -closeContact -hands -safetyGear -seriousErrors catScience? children? suit? patients+ selfEmployed?
Psychiatrist | Mental health doctor | mentalHealth appointment degree sitting+ medicines disease+ -closeContact -hands -safetyGear inHospital+ officeJob? writing+ suit+ violent?
Therapist or counsellor | Psychotherapist, Counsellor, Marriage counsellor | mentalHealth appointment sitting catSocial? degree+ selfEmployed+ officeJob+ -disease -closeContact -hands -safetyGear -seriousErrors patients+ children? phone?
*Dentist | Orthodontist, Dental surgeon | teeth appointment degree hands closeContact safetyGear+ medicines? uniform+ children? selfEmployed? -disease makesThings?
Dental nurse | Dental assistant | teeth hands+ closeContact safetyGear+ uniform isAssistant appointment+ children? -disease -seriousErrors
Dental hygienist | Teeth cleaner | teeth hands closeContact safetyGear+ uniform appointment degree+ cleaningTopic? -disease -seriousErrors
Dental technician | Denture maker | teeth isTechnician makesThings hands labWork+ handCraft+ plastics+ metal? stoneGlass? -patients -public -helpsPeople -closeContact -disease -seriousErrors catProduction? sitting+ inspecting?
*Pharmacist | High street chemist, Hospital pharmacist | medicines degree inShop+ chemistry+ -patients -closeContact -hands selling+ uniform? catSales? inHospital? disease? inspecting? phone? isManager? irregular? money?
Pharmacy technician | Pharmacy assistant, Dispenser | medicines isTechnician inShop+ -patients -closeContact hands? selling+ isAssistant+ uniform? chemistry? inHospital? catSales? warehouse?
*Physiotherapist | Physio, Sports therapist | appointment degree closeContact hands sport+ inHospital? uniform+ elderly+ teaching? -disease -seriousErrors selfEmployed? -safetyGear
Occupational therapist | OT | appointment+ degree elderly inHospital? inHomes+ teaching? uniform? mentalHealth+ children? -seriousErrors disease? closeContact? writing+
Speech and language therapist | Speech therapist | appointment degree children+ smallChildren? teaching+ school? inHospital? elderly? writing+ -disease -closeContact -hands -seriousErrors -safetyGear
Radiographer | X-ray operator, Sonographer | inHospital isTechnician? appointment+ degree uniform runsMachine+ photos? closeContact+ safety+ birth? safetyGear? hands? catScience?
Blood taker | Phlebotomist | inHospital+ appointment+ uniform hands closeContact safetyGear labWork? disease+ isTechnician? -computer
Chiropractor or osteopath | Back specialist | appointment degree+ hands closeContact selfEmployed+ -disease -safetyGear -medicines lifting? uniform?
Podiatrist | Foot doctor, Chiropodist | appointment degree hands closeContact uniform+ elderly+ selfEmployed? safetyGear+ -disease
Dietitian or nutritionist | Food adviser | foodDrink appointment degree inHospital? sport? sitting+ officeJob? writing+ analysing? -closeContact disease? -hands -seriousErrors -safetyGear selfEmployed? teaching?
Acupuncturist | Needle therapist | appointment hands closeContact selfEmployed -medicines -disease catPersonal? seriousErrors? -computer
Hearing specialist | Audiologist | appointment degree music? electrics? elderly+ closeContact+ -disease -seriousErrors -safetyGear selling?
*Optician | Optometrist, Eye doctor | eyes appointment degree+ inShop+ closeContact+ selling+ catSales? suit+ -disease -seriousErrors -safetyGear sitting? children? irregular? uniform?
*Vet | Veterinary surgeon, Animal doctor | animals degree hands closeContact? medicines appointment+ safetyGear+ uniform+ emergency? irregular? lifting? dirt? -disease selfEmployed? patients+ -helpsPeople phone? driving? outdoors?
Veterinary nurse | Vet nurse, Vet assistant | animals hands medicines+ safetyGear+ uniform isAssistant+ lifting+ dirt+ -disease degree? patients+ -helpsPeople irregular? cleaningTopic?
Hospital porter | Porter | inHospital uniform lifting irregular+ -patients -computer hands+ -seriousErrors closeContact? disease+ catTransport? -writing
999 call handler | Emergency dispatcher, Ambulance call handler | emergency phone phoneHelp sitting computer uniform? officeJob+ irregular catProtective? catHealth+ -patients -disease -closeContact -hands -safetyGear seriousErrors safety violent? catOffice?
Biomedical scientist | Medical lab scientist | catScience labWork degree inHospital+ -patients -public research+ chemistry+ analysing safetyGear+ disease+ hands+ -closeContact inspecting+ -helpsPeople runsMachine?

[Care, charity and faith] catSocial helpsPeople public
*Care worker | Carer, Support worker, Care assistant | catHealth+ elderly closeContact uniform+ lifting+ inHomes+ irregular+ cooking? medicines+ disease+ hands+ cleaningTopic? catPersonal+ safety? safetyGear+ dirt? driving? phone?
*Social worker | Family support worker, Child protection worker | degree law+ writing+ phone+ children+ elderly? violent+ inHomes+ officeJob? computer+ mentalHealth+ safety+ appointment? crime? driving? politics? sitting? irregular?
*Youth worker | Youth leader | children teaching+ sport? events? mentalHealth? speaking? irregular+ violent? school? creative? degree? safety?
Care home manager | Home manager | catManagement isManager elderly catHealth+ officeJob+ money+ hiring+ safety+ inspecting+ phone+ computer+ law? disease+ patients?
Probation officer | Parole officer | crime law violent+ writing+ officeJob+ degree+ computer+ appointment+ catLegal? catProtective? politics? safety+ phone+
Life coach | Personal coach, Wellness coach | teaching selfEmployed appointment mentalHealth+ speaking+ phone+ sitting+ catPersonal+ catSocial? writing? creative? selling? advertising?
Careers adviser | Careers advisor, School counsellor | children+ school+ teaching+ hiring? catEducation+ appointment sitting+ officeJob+ degree+ speaking? computer+
Charity worker | Fundraiser, Charity volunteer | selling? money+ phone+ events+ officeJob? speaking? outdoors? advertising? computer? hiring? abroad?
*Priest, imam or minister | Vicar, Rabbi, Pastor | religion speaking writing+ funerals+ events+ teaching+ suit? uniform? mentalHealth? famous? music? degree? isManager? computer? irregular+
Chaplain | Hospital chaplain, Army chaplain, Prison chaplain | religion speaking+ funerals+ mentalHealth+ inHospital+ military? crime? disease? school? degree?
Monk / nun | Friar | religion uniform+ teaching? -public plants? food? speaking? history? music? -computer
Missionary | Aid worker | religion abroad speaking teaching+ languages+ children? outdoors? buildingSite? helpsPeople
Funeral director | Undertaker | funerals suit events+ catPersonal+ driving+ isManager? lifting+ phone+ religion? selling? catSocial? roadVehicles?
Embalmer | Mortician | funerals hands chemistry closeContact+ safetyGear catPersonal+ -public hairBeauty? catHealth? catSocial? helpsPeople? catScience? inHospital?

[Teaching and libraries] catEducation
*Primary school teacher | Elementary school teacher, Year 6 teacher | school smallChildren children helpsPeople teaching speaking degree writing? creative+ safety? drawing? sport? music? public? computer? hands? outdoors?
*Secondary school teacher | High school teacher, Maths teacher, PE teacher | school children helpsPeople teaching speaking degree writing? computer? maths? sport? languages? public? creative? violent? sitting? safety?
*Teaching assistant | TA, Classroom assistant | school children smallChildren+ helpsPeople teaching+ isAssistant safety? creative? speaking? elderly? public? computer? hands?
Head teacher | Headteacher, School principal | school children smallChildren? helpsPeople+ speaking degree isManager catManagement hiring+ money+ officeJob+ suit+ teaching+ phone+ computer+ writing+ law? safety+ inspecting? public?
Special needs teacher | SEN teacher, SENCO | school children smallChildren+ helpsPeople teaching speaking+ degree elderly+ mentalHealth+ writing? closeContact? violent? safety+
*Nursery worker | Early years teacher, Childminder, Nursery nurse | smallChildren children helpsPeople catPersonal+ teaching+ closeContact+ uniform+ creative+ safety+ games+ school? music? cleaningTopic? foodDrink? dirt? lifting? public? hands+ degree?
College teacher | Sixth form teacher, Further education teacher | children+ helpsPeople teaching speaking degree writing? computer+ school? hands?
*University lecturer | Professor, Academic | university teaching speaking research+ degree writing helpsPeople+ analysing+ catScience? computer+ officeJob+ abroad? isManager? public? sitting? irregular? creative?
*Tutor | Private tutor, Maths tutor | teaching children+ helpsPeople selfEmployed+ appointment+ inHomes+ sitting+ maths+ smallChildren? languages? writing? school? computer? degree? public? irregular+
Music teacher | Piano teacher, Guitar teacher | music teaching children+ helpsPeople selfEmployed+ creative+ catArts+ school? smallChildren? stage? appointment+ hands? inHomes? speaking? degree?
Dance teacher | Dance instructor, Ballet teacher | teaching children+ helpsPeople+ catArts+ music+ stage? sport+ creative+ speaking+ smallChildren+ selfEmployed+ closeContact? events? -sitting
Driving instructor | Driving teacher | teaching helpsPeople roadVehicles inVehicle driving sitting selfEmployed appointment+ catTransport+ safety+ seriousErrors+ children? public+ catEducation+ -school
Swimming teacher | Swimming instructor | teaching children smallChildren+ helpsPeople+ sport safety+ catArts? uniform+ speaking? temperature? catEducation? seriousErrors? events?
Workplace trainer | Corporate trainer, Learning and development officer | teaching speaking helpsPeople+ catBusiness+ officeJob+ computer+ hiring+ suit? writing? public?
*Librarian | School librarian | paper public helpsPeople+ computer+ history? children? school? university? degree+ catOffice? research? isManager? sitting?
Library assistant | Library worker | paper public helpsPeople? computer+ isAssistant+ children? catOffice+ warehouse?
Museum curator | Gallery curator | history research writing+ degree catArts+ events+ officeJob+ public? speaking+ fineArt? creative+ isManager? money? importExport?
Museum worker | Gallery assistant, Museum guide | history public uniform+ guarding+ speaking+ hotels? teaching? inShop? events?
Archivist | Records manager | history paper research+ computer+ degree writing? officeJob+ catOffice+ analysing? itSystems?
Conservator | Art restorer, Painting restorer | history hands handCraft+ fineArt+ makesThings+ chemistry+ catArts+ plastics? degree+ paper? wood? catRepair+ creative? safetyGear? inspecting?

[Science] catScience research degree analysing computer+ writing+
Biologist | Zoologist, Geneticist, Microbiologist | labWork+ animals+ plants+ outdoors? university? safetyGear? chemistry? maths?
Marine biologist | Ocean scientist | fish animals boats+ outdoors+ labWork+ abroad? plants? greenEnergy? safetyGear?
Botanist | Plant scientist | plants labWork+ outdoors+ university? food? greenEnergy?
Biochemist | Molecular biologist | chemistry labWork medicines+ safetyGear+ hands? university? catHealth? animals?
*Scientist | Researcher, Research scientist | labWork+ chemistry+ safetyGear+ maths+ university+ hands? speaking? sitting? uniform+ safety? creative? seriousErrors?
Chemist | Chemical scientist | chemistry labWork safetyGear medicines? maths+ hands+ university? plastics? seriousErrors?
Physicist | Nuclear physicist, Quantum physicist | maths labWork+ space? university+ software? teaching? catEngineering? electrics?
Astronomer | Astrophysicist | space maths university+ software? irregular? photos? teaching?
Geologist | Rock scientist, Seismologist | maps outdoors+ mining+ stoneGlass+ labWork? safetyGear+ greenEnergy? catConstruction? abroad?
Fossil expert | Palaeontologist, Dinosaur scientist | history maps+ stoneGlass+ outdoors+ animals? university+ dirt+ hands+ labWork? abroad+
Weather forecaster | Meteorologist, Weather presenter | space filmTv+ maths+ speaking+ catArts? famous? officeJob+ suit? irregular? research+ writing?
Environmental scientist | Ecologist, Climate scientist | greenEnergy outdoors+ plants+ animals+ labWork? maps+ chemistry? politics? inspecting?
Forensic scientist | Crime scene investigator, CSI | crime labWork safetyGear chemistry+ catProtective+ law? funerals+ photos+ hands+ emergency? inspecting+ irregular?
Archaeologist | Digger of ancient ruins | history outdoors dirt hands+ maps+ stoneGlass+ buildingSite? abroad+ university+ safetyGear? labWork?
Anthropologist | Sociologist, Culture researcher | history+ university+ abroad+ languages? maths? speaking? teaching? catSocial?
Historian | History expert | history university+ paper+ teaching+ speaking+ catEducation+ filmTv? politics? -labWork computer?
Economist | Economics expert | maths banking+ catBusiness+ politics+ money+ officeJob sitting university? speaking? -labWork
Criminologist | Crime researcher | crime law university+ officeJob+ catProtective? catLegal? mentalHealth? sitting+ politics? teaching?
Mathematician | Statistician | maths university+ software+ sitting teaching+ officeJob+ catComputing? catEducation? -labWork banking?
Philosopher | Thinker | university+ teaching+ speaking+ sitting analysing? religion? catEducation+ famous? -labWork -maths computer?
Lab technician | Laboratory assistant, Science technician | labWork isTechnician chemistry+ hands+ safetyGear isAssistant+ inspecting+ school? catHealth? writing? degree? runsMachine? research+ disease?
Astronaut | Space explorer, Cosmonaut | space aircraft famous uniform driving seriousErrors safetyGear+ sitting? maths+ labWork+ catTransport? abroad heights+ military? speaking? emergency? catEngineering?

[Tech] catComputing computer officeJob+ sitting
*Software developer | Programmer, Software engineer, App developer | software isEngineer? itSystems+ analysing? maths? creative? degree+ irregular?
*Web developer | Website builder, Front-end developer | software drawing? creative+ advertising? itSystems? selfEmployed? degree? irregular?
*Game developer | Video game programmer | software games creative drawing? catArts? maths+ degree? itSystems?
*Data scientist | Machine learning scientist | software analysing maths research+ degree itSystems+ catScience+ banking? advertising?
Data analyst | Business intelligence analyst | analysing maths+ itSystems+ catBusiness+ money? degree+ writing? software? advertising?
AI engineer | Machine learning engineer | software isEngineer maths analysing+ research+ degree itSystems+ catEngineering? catScience? creative?
Cloud engineer | DevOps engineer, Systems engineer | itSystems isEngineer software+ degree? irregular? phone? catEngineering?
Cyber security analyst | IT security specialist | itSystems analysing+ crime? guarding? catProtective? safety+ software? inspecting+ irregular? law? degree+
Ethical hacker | Penetration tester | itSystems software+ crime+ inspecting+ selfEmployed? safety+ creative? analysing? catProtective?
*IT support worker | IT help desk, IT support analyst | itSystems phone phoneHelp helpsPeople+ public+ catOffice? catRepair+ electrics? isTechnician? appointment? hands? makesThings? irregular? degree?
IT technician | Computer repair technician | itSystems isTechnician electrics catRepair hands+ makesThings+ helpsPeople? public+ phone? school? inHomes? sitting? inShop? assembling+
Network engineer | Network administrator | itSystems isEngineer electrics+ catRepair? irregular? phone? hands? catEngineering+ isTechnician?
System administrator | Sysadmin, IT administrator | itSystems catRepair? phone+ irregular? helpsPeople? software? catOffice?
Database administrator | DBA, Database developer | itSystems software+ analysing+ maths?
IT manager | IT director, Head of IT | itSystems isManager catManagement money+ hiring+ phone+ suit? speaking? software?
App or website designer | UX designer, UI designer | drawing creative software? research+ catArts+ advertising? selfEmployed? degree?
Games tester | Video game tester, QA tester | games inspecting software? irregular? -degree writing? analysing?
Product manager | Product owner | isManager+ catBusiness catManagement+ software? speaking+ advertising? phone+ research? analysing+ money? creative? suit?
Robotics engineer | Robot builder | isEngineer catEngineering software makesThings electrics assembling+ maths hands+ metal+ drawing+ research? degree fixMachines+ officeJob? sitting?

[Engineering and architecture] catEngineering degree computer+ maths+ drawing+
*Civil engineer | Structural engineer, Bridge engineer | isEngineer buildingSite+ safetyGear+ catConstruction+ outdoors? officeJob+ safety+ seriousErrors inspecting+ isManager? stoneGlass? trains? heights? maps? phone? sitting+ money? makesThings+
*Mechanical engineer | Machine designer | isEngineer makesThings+ fixMachines+ metal+ machinery+ officeJob+ seriousErrors? hands? safetyGear? catProduction? roadVehicles? inspecting? assembling? phone? sitting+ safety? creative?
*Electrical engineer | Power engineer | isEngineer electrics makesThings+ officeJob+ seriousErrors+ safetyGear? hands? greenEnergy? inspecting? fixMachines? buildingSite? phone? sitting+ safety? creative?
Electronics engineer | Circuit designer, Hardware engineer | isEngineer electrics makesThings+ assembling+ officeJob+ catComputing? hands+ software? labWork? inspecting?
Chemical engineer | Process engineer | isEngineer chemistry labWork+ catProduction+ safetyGear+ safety+ seriousErrors+ mining? plastics? greenEnergy? foodDrink? medicines? catScience?
Aerospace engineer | Aircraft engineer, Rocket scientist | isEngineer aircraft space+ makesThings+ metal? officeJob+ seriousErrors software? research+ military? inspecting? fixMachines?
Biomedical engineer | Medical equipment engineer | isEngineer catHealth+ makesThings+ inHospital+ research+ labWork+ electrics+ fixMachines? catScience? seriousErrors?
Environmental engineer | Water engineer | isEngineer greenEnergy officeJob+ outdoors? pipes+ chemistry? inspecting+ maps? plants? buildingSite? safetyGear?
Marine engineer | Naval architect, Ship designer | isEngineer boats fish? makesThings+ metal+ fixMachines+ safetyGear+ seriousErrors+ machinery+ military? hands+ officeJob?
Nuclear engineer | Nuclear power engineer | isEngineer greenEnergy safety seriousErrors safetyGear+ officeJob+ catScience? inspecting+ research? chemistry? machinery?
Engineer | Design engineer, Project engineer | isEngineer makesThings+ officeJob+ fixMachines+ metal? machinery? inspecting+ safetyGear? isManager? hands?
Engineering technician | Technical assistant | isTechnician makesThings+ hands fixMachines+ electrics+ machinery+ metal+ safetyGear+ isAssistant+ inspecting+ -degree catRepair+ catProduction? assembling+
Car designer | Automotive engineer | roadVehicles isEngineer+ creative+ makesThings+ officeJob+ metal? plastics? fixMachines? catArts?
*Architect | Building designer | property+ creative officeJob+ sitting+ buildingSite+ catConstruction+ law? selfEmployed? suit? -isEngineer appointment? inspecting? public? phone? money? makesThings? writing?
Landscape architect | Garden designer, Park designer | plants creative outdoors? officeJob+ buildingSite? catCleaning? selfEmployed? greenEnergy? maps+
Town planner | City planner, Urban planner | politics+ maps+ property+ officeJob law+ writing+ drawing? sitting+ greenEnergy? catConstruction? speaking? roadVehicles?
Land surveyor | Map maker, Building surveyor | maps property+ outdoors+ buildingSite+ catConstruction+ safetyGear+ inspecting+ inVehicle? law? hands? analysing+
Quantity surveyor | Construction cost manager | money buildingSite+ catConstruction+ officeJob+ catBusiness+ drawing? property+ safetyGear? phone+ law? sitting+
Product designer | Industrial designer, Furniture designer | creative makesThings+ officeJob+ catArts+ hands? plastics+ wood? assembling? maths? games? selfEmployed?

[Business, money and offices] catBusiness computer officeJob sitting+ suit?
*Accountant | Chartered accountant, Auditor | money maths banking+ analysing+ law? degree+ writing? appointment? inspecting? catOffice? suit+ public? phone?
*Business owner | Entrepreneur, Company founder | catManagement isManager selfEmployed money selling+ hiring+ phone+ advertising+ officeJob? public+ speaking? creative? irregular? famous? sitting? degree?
*Chief executive | CEO, Managing director, Company director | catManagement isManager money speaking hiring+ suit phone+ law? abroad+ writing? famous? degree+ irregular? analysing?
*Project manager | Programme manager | isManager catManagement+ money+ phone+ speaking+ writing? catComputing? catConstruction? buildingSite? hiring? degree? public?
*HR officer | Human resources manager, HR manager | hiring law+ phone+ writing+ helpsPeople? catOffice+ degree? teaching? isManager? appointment? speaking? public? money?
*Recruiter | Recruitment consultant, Headhunter | hiring phone selling+ public+ helpsPeople? catSales? appointment? advertising? suit+ writing? degree?
*Marketing manager | Brand manager, Marketing executive | advertising creative writing+ isManager+ selling+ catSales? catArts? analysing+ speaking? events? drawing? catManagement? degree? money? public? phone+
Social media manager | Digital marketer, Online marketer | advertising creative writing photos+ filmTv? catArts? phone? analysing? drawing? selfEmployed? selling?
Public relations officer | PR manager, Press officer | advertising writing phone+ speaking+ creative+ events+ catArts? filmTv? politics? selling? degree+ public?
Management consultant | Business consultant, Strategy consultant | analysing speaking+ writing+ suit abroad+ degree money+ phone+ maths? catManagement? selfEmployed? catComputing? public?
Business analyst | Systems analyst | analysing writing+ catComputing+ maths+ money? degree+ speaking? itSystems? research?
Actuary | Insurance risk analyst | maths banking analysing money+ degree suit? research? software?
Financial analyst | Investment analyst, Investment banker | banking money maths+ analysing suit degree writing+ irregular? research+ phone? speaking?
Financial adviser | Financial planner, Wealth manager | banking money appointment public helpsPeople+ phone+ suit maths+ selling+ law? analysing? selfEmployed? degree?
Stock trader | Stockbroker, Forex trader, Crypto trader | banking money maths+ analysing+ phone+ suit? importExport? selling? selfEmployed? irregular? degree?
Insurance worker | Insurance broker, Claims handler, Loans officer | banking phone money+ selling+ public+ phoneHelp+ law? inspecting? catSales? catOffice? maths? suit?
Mortgage adviser | Mortgage broker | banking property money phone+ appointment public selling+ helpsPeople+ law? maths+ suit+ selfEmployed?
Tax adviser | Tax consultant | banking money maths law+ appointment+ phone+ degree+ public? suit+ writing? catLegal? helpsPeople?
Tax inspector | Tax officer | banking politics money maths+ law+ inspecting+ crime? phone+ writing? analysing+ degree? catLegal?
Payroll or accounts clerk | Bookkeeper, Finance assistant | money maths+ catOffice banking? hiring? isAssistant? selfEmployed? phone? -suit
Bank manager | Branch manager | banking money isManager catManagement public suit appointment? hiring+ selling+ phone+ uniform?
*Bank cashier | Bank clerk, Bank teller | banking money public uniform+ suit+ selling+ helpsPeople? catSales? catOffice+ maths? phone? officeJob?
Buyer | Purchasing manager, Procurement officer | importExport money+ phone+ selling? warehouse? catSales? abroad? law? analysing? clothes? inShop?
Import export agent | Freight agent, Shipping agent | importExport phone+ warehouse+ catTransport+ boats? aircraft? law+ abroad? languages? catOffice? paper? money?
Logistics planner | Supply chain manager, Transport planner | warehouse catTransport phone+ roadVehicles+ importExport+ analysing? isManager? catOffice+ maths? irregular?
Event planner | Event manager, Party planner | events creative phone+ isManager+ -sitting irregular+ hotels+ public+ foodDrink? advertising? money+ selfEmployed? catArts? music? selling?
Wedding planner | Wedding organiser | events creative phone+ -sitting irregular+ hotels? public helpsPeople? catPersonal+ selfEmployed+ foodDrink? appointment+ money+ officeJob? selling? plants?
Health and safety officer | Safety inspector | safety inspecting law+ safetyGear+ writing+ teaching+ seriousErrors+ buildingSite? catConstruction? catProduction? officeJob? -sitting catProtective? speaking? chemistry?
Quality inspector | Quality controller, Food inspector | inspecting safetyGear+ catProduction+ writing? safety+ officeJob? -sitting analysing? foodDrink? labWork? assembling? hands? catBusiness?
Debt collector | Bailiff | money phone law+ violent+ public banking? crime? inHomes? officeJob? inVehicle? driving? sitting? catLegal? uniform?
Auctioneer | Auction house worker | selling speaking public history? property? money+ catSales+ events+ fineArt? jewellery? suit+ computer? -sitting officeJob?
Office manager | Admin manager | isManager catOffice catManagement+ phone+ hiring+ money+ helpsPeople? writing? catBusiness? warehouse?
Manager | Team leader, Operations manager | isManager catManagement hiring+ phone+ money+ speaking? officeJob? public? teaching? analysing? sitting?
Civil servant | Government officer, Council worker | politics catOffice+ writing+ catBusiness? phone? law? public? helpsPeople? analysing? degree?
*Secretary or PA | Personal assistant, Executive assistant, Medical secretary | catOffice phone isAssistant writing+ public? catBusiness? appointment? helpsPeople? paper? suit+
*Receptionist | Front desk worker, Hotel receptionist | catOffice phone public appointment? hotels? helpsPeople? uniform? suit+ catBusiness? catHealth? catPersonal? officeJob? phoneHelp+ money? irregular?
*Office worker | Admin assistant, Office clerk, Administrator | catOffice phone+ isAssistant+ writing? paper? money? catBusiness? public?
Data entry clerk | Typist | catOffice itSystems? writing? -suit catBusiness? isAssistant? catComputing? analysing? runsMachine?
*Call centre worker | Customer service adviser, Telesales agent | phone phoneHelp public selling+ helpsPeople+ catSales+ catOffice+ violent? -suit catBusiness? irregular? banking?

[Law and politics] officeJob+ computer+ writing+ sitting+ suit law public+ speaking+ degree+ phone+
*Lawyer or solicitor | Attorney, Legal adviser | catLegal law crime+ appointment+ helpsPeople? property? catBusiness? research? money? seriousErrors? irregular?
Barrister | Defence lawyer, Prosecutor | catLegal law crime speaking uniform+ selfEmployed+ research+ helpsPeople? officeJob? phone?
*Judge | Magistrate | catLegal crime speaking uniform+ isManager? politics? violent? seriousErrors? -phone officeJob? famous? computer?
Legal assistant | Paralegal, Legal secretary | catLegal isAssistant catOffice+ research+ crime? -speaking paper+ degree? public?
Notary | Public notary | catLegal appointment+ property+ paper+ -speaking selfEmployed? catOffice? languages? inspecting? -crime
Court reporter | Court clerk, Court stenographer | catLegal crime catOffice+ -speaking -phone isAssistant? degree? writing
*Politician | MP, Councillor, Senator | politics speaking famous+ catManagement? events? irregular? violent? helpsPeople? isManager? filmTv? catLegal? computer? money?
Government minister | Prime Minister, President | politics speaking famous isManager catManagement+ abroad+ filmTv? events? money? irregular+ seriousErrors? catLegal? -computer
Mayor | Lord Mayor | politics speaking famous+ events+ isManager+ catManagement+ money? public property? catLegal? computer?
Diplomat | Ambassador | politics abroad languages speaking+ events+ isManager? catLegal? hotels? famous? military?

[Police, army and safety] catProtective safety uniform+ irregular+ public+
*Police officer | Policeman, Policewoman, PCSO | crime emergency violent uniform guarding+ law+ driving+ inVehicle+ roadVehicles+ outdoors+ helpsPeople+ writing+ seriousErrors+ politics? safetyGear? closeContact? speaking? phone? computer? sitting? degree? lifting?
*Detective | Police detective, Inspector | crime violent+ law+ analysing+ -uniform suit+ writing+ research? emergency+ phone+ computer+ officeJob? driving? politics? funerals? sitting? degree?
*Firefighter | Fireman, Firewoman | emergency safetyGear uniform heights+ temperature seriousErrors roadVehicles+ inVehicle? lifting+ helpsPeople+ hands+ dirt+ machinery? driving? outdoors+ teaching? pipes?
*Security guard | Security officer, CCTV operator | guarding uniform violent+ crime+ sitting? events? inspecting? inShop? phone? outdoors? emergency? catCleaning? computer?
Bouncer | Door supervisor, Nightclub security | guarding violent irregular events+ restaurant+ music? closeContact? outdoors? suit? uniform? crime? hands? foodDrink?
Bodyguard | Close protection officer | guarding violent+ suit+ famous? events+ abroad+ driving? inVehicle? crime? seriousErrors+ uniform? closeContact? military? selfEmployed?
Store detective | Loss prevention officer, Shop security | guarding inShop crime violent+ catSales+ uniform? inspecting? closeContact?
Private detective | Private investigator | crime+ selfEmployed+ analysing+ research+ photos+ writing+ -uniform safety? law? inVehicle+ driving+ phone+ catLegal? sitting? appointment?
Spy or intelligence officer | Secret agent, MI5 officer, MI6 officer | politics analysing+ crime+ military+ abroad+ languages? research+ computer+ -uniform public? suit+ officeJob? writing+ guarding? law? itSystems?
*Soldier | Army soldier, Infantry soldier | military uniform violent+ guarding+ outdoors+ safetyGear+ abroad+ lifting+ -public dirt+ emergency? seriousErrors+ driving? hands? politics? heights? machinery? temperature?
Army officer | Captain, Colonel, Major | military uniform isManager catManagement+ violent? guarding? abroad+ speaking+ teaching+ outdoors? -public seriousErrors+ politics? degree?
Special forces soldier | SAS soldier, Commando, Paratrooper | military uniform+ violent outdoors aircraft+ heights+ boats? abroad safetyGear+ -public emergency? guarding+ seriousErrors dirt+ lifting? hands? temperature+
Navy sailor | Naval officer, Royal Navy | military boats fish+ uniform abroad+ -public guarding+ catTransport+ seriousErrors+ isManager? safetyGear+ outdoors? hands? machinery? driving?
Air force pilot | Fighter pilot, RAF pilot | military aircraft uniform driving inVehicle sitting+ seriousErrors heights catTransport+ -public abroad+ safetyGear+ violent? degree? guarding?
*Prison officer | Prison guard | crime violent guarding uniform law+ inspecting? helpsPeople? closeContact? emergency? politics? catSocial? irregular?
Border or customs officer | Immigration officer, Passport control | politics+ law+ aircraft+ inspecting uniform guarding+ importExport+ crime+ boats? violent? languages? hotels? computer? sitting?
Coastguard | Lifeboat crew | emergency boats fish+ uniform helpsPeople+ outdoors+ phone? seriousErrors driving? safetyGear+ closeContact? temperature+ catTransport? politics?
Lifeguard | Pool attendant, Beach lifeguard | emergency+ sport helpsPeople+ uniform seriousErrors+ children+ closeContact? outdoors? fish? temperature? catArts? sitting? teaching? cleaningTopic? irregular?
Traffic warden | Parking officer | roadVehicles outdoors uniform money? violent+ law+ inspecting+ guarding? crime? politics? catTransport? irregular? writing?
Lollipop person | Crossing guard | children school+ outdoors uniform roadVehicles+ smallChildren+ helpsPeople+ -irregular catTransport? catEducation? safetyGear? seriousErrors?

[Food and drink] catFood foodDrink hands+ public+ irregular+ uniform+
*Chef | Sous chef, Head chef | restaurant cooking hotMaterials temperature creative+ isManager+ food? hotels? famous? inspecting? lifting? dirt? machinery? public? catManagement? money? makesThings?
*Cook | School cook, Dinner lady, Canteen cook | cooking hotMaterials temperature restaurant+ school? food? hotels? lifting? dirt? public? children? creative? makesThings?
*Baker | Bread maker | cooking hotMaterials inShop+ food+ temperature+ makesThings? catProduction+ selling+ restaurant? lifting+ dirt? catSales? machinery? money? creative+
Pastry chef | Cake decorator, Cake maker | cooking hotMaterials creative handCraft+ makesThings? events? restaurant+ inShop? temperature+ hotels? selling? drawing? selfEmployed? food+
Pizza chef | Pizza maker | cooking hotMaterials restaurant temperature+ makesThings? selling? food? creative?
Chocolate or sweet maker | Chocolatier, Confectioner | cooking+ handCraft+ makesThings+ creative+ inShop+ selling+ food+ hotMaterials? temperature? catProduction+ -restaurant catSales?
*Butcher | Meat cutter | inShop+ selling+ food+ animals? catSales+ machinery+ temperature+ dirt+ safetyGear+ lifting+ catProduction? cooking? irregular? -restaurant money? makesThings?
Fishmonger | Fish seller | fish inShop selling+ food+ catSales+ temperature+ dirt+ safetyGear+ cooking? animals? -restaurant lifting?
*Barista | Coffee maker, Coffee shop worker | restaurant public temperature? selling+ money+ tips+ runsMachine+ catSales? -cooking inShop+ makesThings? cleaningTopic? creative? lifting?
*Bartender | Barman, Barmaid, Bar staff | restaurant public irregular selling+ money+ tips hotels? events? violent? music? uniform? -cooking makesThings? creative? lifting?
*Waiter / waitress | Server, Restaurant staff | restaurant public tips money+ hotels? events? selling? lifting? -cooking helpsPeople?
*Kitchen assistant | Pot washer, Kitchen porter, Dishwasher | restaurant cooking? cleaningTopic+ isAssistant dirt+ temperature+ lifting+ hotels? -public hotMaterials? catCleaning? school?
*Fast food worker | McDonald's worker, KFC worker, Burger maker | restaurant cooking+ public money+ hotMaterials+ temperature+ selling+ catSales? cleaningTopic? inShop? makesThings? lifting?
Street food seller | Food truck owner, Ice cream seller, Kebab seller | cooking+ public outdoors+ selling money selfEmployed+ hotMaterials+ temperature+ catSales+ events+ inVehicle? roadVehicles? restaurant? -uniform
Sommelier | Wine expert, Wine waiter | restaurant+ hotels+ tips+ selling+ suit+ teaching? events+ food? inShop? hands? abroad? importExport? plants?
Restaurant manager | Pub landlord, Café owner | restaurant isManager catManagement public money+ hiring+ selling+ phone+ hotels? cooking? uniform? inspecting? selfEmployed?
Hotel manager | Hotel owner | hotels isManager catManagement public money+ hiring+ phone+ suit+ catFood? -hands restaurant? property? computer+ catCleaning? events? catPersonal?
Hotel concierge | Doorman, Bellboy | hotels public tips suit+ helpsPeople+ phone+ -catFood foodDrink? -hands lifting? catPersonal+ catOffice? languages?
Food factory worker | Food maker, Cheese maker, Brewer | food catProduction runsMachine+ machinery+ -public safetyGear+ temperature+ cooking? makesThings+ inspecting? lifting+ assembling? warehouse? chemistry?

[Cleaning, gardens and buildings] hands
*Cleaner | Office cleaner, House cleaner | catCleaning cleaningTopic chemistry? uniform+ inHomes+ dirt+ lifting? irregular? school? inHospital? hotels? safetyGear? selfEmployed? public?
Hotel housekeeper | Room attendant, Maid | catCleaning cleaningTopic hotels uniform tips? catPersonal? lifting? inHomes? clothes? chemistry? dirt?
Caretaker | Janitor, School caretaker | catCleaning school+ catRepair+ property+ cleaningTopic+ makesThings+ dirt+ lifting+ outdoors? electrics? pipes? wood? plastics? children? uniform? plants?
Window cleaner | Window washer | catCleaning cleaningTopic heights stoneGlass+ outdoors selfEmployed+ inHomes? property? public+ temperature? inVehicle? driving?
Chimney sweep | Chimney cleaner | catCleaning cleaningTopic+ heights+ dirt inHomes selfEmployed+ safetyGear+ property+ stoneGlass? catRepair? outdoors? temperature? appointment+ hotMaterials? public+
Street sweeper | Road sweeper | catCleaning cleaningTopic outdoors dirt uniform+ safetyGear+ greenEnergy+ roadVehicles? driving? politics? temperature?
Bin man / bin woman | Refuse collector, Dustman, Recycling worker | catCleaning+ outdoors dirt uniform+ safetyGear greenEnergy+ roadVehicles+ inVehicle+ lifting catTransport+ machinery+ driving? temperature? irregular?
Pest controller | Rat catcher, Exterminator | animals chemistry inHomes+ catCleaning+ safetyGear+ public+ property? inVehicle? dirt+ driving+ appointment+ inspecting+ selfEmployed? plants?
Laundry worker | Dry cleaner, Ironing service | clothes cleaningTopic catCleaning+ chemistry? temperature+ runsMachine+ inShop? hotels? inHospital? catPersonal? machinery? public? lifting?
Car wash worker | Vehicle cleaner, Car valeter | roadVehicles cleaningTopic catCleaning+ dirt+ outdoors+ tips+ public+ catTransport? chemistry? money? selling? temperature?
*Gardener | Landscape gardener, Groundskeeper | plants outdoors catCleaning+ catFarming+ dirt+ selfEmployed+ lifting+ inHomes? makesThings? creative? property? machinery? public? temperature? safetyGear+ stoneGlass? wood? uniform? driving?

[Beauty, fitness, pets and personal services] catPersonal public
*Hairdresser | Hairstylist, Hair stylist | hairBeauty appointment closeContact hands creative+ tips+ inShop+ selfEmployed+ chemistry? helpsPeople? selling? cleaningTopic? events? handCraft? irregular? uniform? money? lifting?
*Barber | Men's hairdresser | hairBeauty closeContact hands tips+ inShop+ selfEmployed+ appointment+ creative+ helpsPeople? money? handCraft? irregular? uniform?
*Beautician | Beauty therapist, Nail technician, Lash technician | hairBeauty appointment closeContact hands isTechnician? creative+ tips+ inShop+ selfEmployed+ chemistry+ selling+ uniform+ drawing? helpsPeople? sitting? irregular? money?
Make-up artist | MUA | hairBeauty appointment+ closeContact hands creative selfEmployed+ events+ filmTv+ catArts+ stage? fineArt+ drawing? photos? famous? tips? inShop?
*Tattoo artist | Tattooist, Piercer | hairBeauty drawing appointment closeContact hands creative fineArt+ selfEmployed+ tips+ safetyGear+ inShop+ catArts+ sitting+ handCraft? irregular+ money?
Massage therapist | Masseuse, Masseur, Spa therapist | closeContact hands appointment selfEmployed+ catHealth? hotels? tips+ helpsPeople+ hairBeauty? uniform? patients? sport? temperature?
*Nanny | Babysitter, Au pair | smallChildren children helpsPeople inHomes closeContact+ cooking+ safety+ games+ teaching? driving? cleaningTopic? irregular? abroad? foodDrink? public? hands? creative? lifting?
*Personal trainer | Fitness instructor, Gym instructor, Yoga teacher | sport teaching appointment+ helpsPeople selfEmployed+ closeContact? lifting+ catArts? uniform? speaking? events? foodDrink? selling? hands? catHealth? phone? computer? irregular+ safety? driving? creative? outdoors?
Dog groomer | Pet groomer | animals hairBeauty+ hands closeContact? cleaningTopic+ appointment inShop+ selfEmployed+ dirt+ uniform? tips? -helpsPeople
Dog walker or pet sitter | Pet sitter | animals outdoors+ selfEmployed+ inHomes+ dirt? public+ catCleaning? driving? temperature? hands?
Dog trainer | Pet behaviourist | animals teaching outdoors+ selfEmployed+ appointment+ public hands? speaking? guarding? sport?
Personal stylist or shopper | Fashion stylist, Personal shopper | clothes appointment+ creative inShop+ hairBeauty+ selfEmployed+ selling+ catArts+ filmTv? photos? catSales+ closeContact? tips? importExport? helpsPeople?
Fortune teller or psychic | Astrologer, Medium, Tarot reader | religion+ appointment selfEmployed sitting+ helpsPeople+ space? phone+ stage? speaking? events? famous? funerals? catArts? mentalHealth? creative?
*Tour guide | Tourist guide, Museum tour guide | hotels speaking history+ outdoors+ tips+ teaching+ helpsPeople? languages? abroad? inVehicle? catTransport+ catPersonal? selling? irregular? uniform? money?
Mountain guide | Climbing instructor, Outdoor instructor | sport+ outdoors heights hotels+ safety teaching+ seriousErrors+ helpsPeople+ safetyGear+ children? emergency? temperature+ hands? maps? abroad? catArts? catPersonal? speaking?

[Shops and sales] catSales public selling
*Shop assistant | Sales assistant, Retail assistant, Clothes shop worker | inShop money+ uniform+ clothes? helpsPeople+ warehouse? lifting? irregular? hands? isAssistant+ foodDrink?
*Cashier | Checkout assistant, Supermarket worker, Till worker | inShop money uniform sitting+ foodDrink+ irregular? hands? lifting? helpsPeople? maths? runsMachine?
*Shop manager | Store manager, Shopkeeper, Shop owner | inShop isManager catManagement money hiring+ phone+ warehouse+ uniform? foodDrink? selfEmployed? suit? computer? clothes? irregular? lifting?
Shelf stacker | Stock assistant, Supermarket night worker | inShop warehouse lifting uniform irregular+ foodDrink+ hands+ selling? public? isAssistant?
Petrol station worker | Gas station attendant | inShop roadVehicles+ money uniform+ irregular+ mining? foodDrink+ sitting? catTransport? chemistry?
*Estate agent | Letting agent, Realtor | property phone suit appointment+ driving+ computer+ officeJob+ photos? law? money? catBusiness? advertising? speaking? writing? inHomes+ sitting? irregular+ outdoors?
*Sales rep | Sales executive, Account manager, Salesperson | phone suit+ catBusiness+ computer+ officeJob? driving+ inVehicle? speaking+ money? advertising? isManager? appointment? sitting? abroad? irregular? degree?
Car salesperson | Car dealer | roadVehicles suit+ phone+ money+ driving? inShop+ computer? appointment? banking? sitting?
Door-to-door seller | Charity street fundraiser | outdoors+ inHomes? suit? -inShop speaking? phone? money? irregular? advertising?
Market trader | Market stall holder, Street seller | outdoors+ money selfEmployed+ foodDrink+ lifting+ events? inShop? clothes? temperature+ jewellery? hands? irregular?
*Florist | Flower seller, Flower arranger | plants inShop creative events+ hands handCraft+ selfEmployed+ funerals+ makesThings+ money+ catFarming? phone? temperature? drawing? computer? irregular? uniform? lifting?
*Travel agent | Holiday planner | hotels phone computer aircraft+ sitting officeJob+ inShop+ abroad? helpsPeople+ boats? languages? catTransport+ appointment? uniform? phoneHelp+ money+

[Farms, forests, fishing and animals] catFarming outdoors hands+
*Farmer | Dairy farmer, Crop farmer, Fruit grower | food animals+ plants+ selfEmployed+ dirt machinery+ driving+ lifting+ irregular+ roadVehicles? fixMachines+ catManagement? isManager? money? temperature+ inVehicle? foodDrink+ public? makesThings?
Farm worker | Fruit picker, Farm labourer | food plants+ animals+ dirt lifting machinery+ temperature+ driving? safetyGear+ irregular? foodDrink+ isAssistant?
Shepherd | Sheep farmer, Goat herder | animals food+ dirt+ irregular+ temperature+ clothes? selfEmployed? plants? driving? -machinery birth?
Beekeeper | Honey maker | animals food+ safetyGear plants+ selfEmployed+ foodDrink+ handCraft? selling? makesThings? catFood?
Fisherman / fisherwoman | Fishing boat captain | fish boats animals+ food dirt+ irregular+ temperature+ selfEmployed+ safetyGear+ lifting+ machinery? driving? foodDrink+ catTransport?
Fish farm worker | Salmon farmer | fish animals+ food boats? temperature+ safetyGear+ lifting+ dirt+ foodDrink+
Forest ranger | Park ranger, Countryside ranger | plants animals+ greenEnergy+ guarding+ uniform+ safety+ public+ speaking? emergency? driving+ teaching? catProtective? hotels? heights? inspecting+ hands?
Tree surgeon | Arborist, Lumberjack | plants wood heights machinery safetyGear lifting+ selfEmployed+ dirt+ public? catCleaning? greenEnergy? inHomes? seriousErrors+ roadVehicles? safety?
Vineyard worker | Winemaker | plants food foodDrink dirt+ temperature+ lifting+ catFood? chemistry? selling? makesThings?
Groom | Stable hand, Horse carer | animals dirt+ lifting+ sport+ cleaningTopic? irregular+ -food catPersonal? closeContact? hairBeauty?
Horse trainer | Horse riding instructor | animals sport teaching+ dirt+ selfEmployed+ -food safetyGear? driving? children? public? catArts? catPersonal? helpsPeople? seriousErrors?
Farrier | Horseshoe fitter | animals metal hotMaterials handCraft+ hands selfEmployed+ dirt+ appointment? makesThings+ temperature+ safetyGear+ -food clothes? catRepair? catProduction?
Zookeeper | Zoo worker, Aquarium keeper | animals uniform+ dirt+ public+ cleaningTopic+ lifting+ speaking? teaching? fish? safetyGear+ safety+ food? hotels? catPersonal? plants? seriousErrors? children?
Animal shelter worker | Animal rescuer, RSPCA inspector | animals dirt+ cleaningTopic+ catPersonal? uniform? public+ -food catSocial+ medicines? outdoors? emergency? helpsPeople? catHealth? inspecting? lifting?

[Building trades] catConstruction hands makesThings buildingSite safetyGear dirt+ lifting+ selfEmployed+ safety? seriousErrors?
*Builder | House builder, Handyman | property+ outdoors+ stoneGlass+ wood+ inHomes+ heights+ machinery+ isManager? catRepair? pipes? plastics? public+ phone? irregular? money? driving? creative? appointment?
*Bricklayer | Brickie | stoneGlass outdoors heights+ inHomes? handCraft? property? machinery? temperature? public?
*Carpenter | Joiner | wood inHomes+ handCraft+ machinery+ heights? property? drawing? catProduction? assembling+ catRepair? creative? maths? public+ driving? appointment?
*Construction worker | Labourer, Demolition worker | outdoors lifting dirt machinery+ heights+ stoneGlass+ selfEmployed? property? isAssistant? wood? metal? runsMachine? temperature? driving?
*Electrician | Sparky | electrics inHomes+ catRepair+ public+ heights+ seriousErrors+ safety+ inspecting+ dirt? lifting? property? driving? appointment? isTechnician? phone? irregular? uniform? outdoors?
*Plumber | Bathroom fitter | pipes inHomes catRepair+ public+ property? emergency? driving+ metal+ appointment+ irregular? plastics? phone? uniform? outdoors?
Gas engineer | Heating engineer, Boiler engineer, Air conditioning engineer | pipes isEngineer inHomes catRepair fixMachines+ public+ driving+ seriousErrors safety+ inspecting+ appointment+ catEngineering? metal? emergency? electrics+ buildingSite?
*Painter and decorator | House painter, Decorator | plastics inHomes property+ heights+ paper? creative? public+ chemistry? lifting? -machinery outdoors? safetyGear? uniform? driving?
Plasterer | Drywaller | inHomes+ property? heights? stoneGlass? handCraft? plastics? -outdoors
*Roofer | Roof tiler | heights outdoors property+ stoneGlass+ wood+ seriousErrors+ safety+ temperature+ metal? hotMaterials? public? driving?
Tiler | Tile fitter | stoneGlass inHomes+ handCraft? property? -heights -outdoors creative? public?
Scaffolder | Scaffold builder | heights metal outdoors lifting seriousErrors+ safety+ assembling+ temperature? uniform? selfEmployed?
Crane or digger operator | Crane driver, Excavator driver | machinery driving inVehicle sitting+ runsMachine outdoors+ heights+ seriousErrors+ makesThings? lifting? roadVehicles? hands? mining? selfEmployed?
Road worker | Road builder | roadVehicles+ outdoors machinery+ stoneGlass? temperature+ irregular+ uniform+ driving? politics? pipes? -selfEmployed safety+
Site manager | Foreman, Construction manager | isManager catManagement+ outdoors+ phone+ inspecting+ safety hiring? money? property? hands? makesThings? -lifting computer? officeJob? catEngineering? selfEmployed? speaking? law?
Stonemason | Stone carver | stoneGlass handCraft history+ outdoors+ funerals? creative+ heights? fineArt? machinery? property? drawing? catProduction?
Carpet fitter | Flooring installer | inHomes clothes+ property+ wood? public+ -heights -outdoors plastics? buildingSite? inShop? appointment? driving?
Kitchen fitter | Kitchen installer | inHomes wood+ assembling property+ pipes+ electrics? public+ stoneGlass? -outdoors foodDrink? buildingSite? appointment? catRepair+
Glazier | Window fitter | stoneGlass inHomes+ heights+ property+ outdoors? public+ assembling? plastics? catRepair+
Miner | Coal miner, Quarry worker | mining machinery stoneGlass+ maps? dirt seriousErrors+ temperature+ safety+ -makesThings -selfEmployed buildingSite? irregular+ metal? driving? runsMachine? greenEnergy?
Oil rig worker | Driller, Offshore worker | mining machinery fish? boats? greenEnergy+ pipes+ chemistry? irregular outdoors+ temperature+ seriousErrors+ safety+ -selfEmployed buildingSite? makesThings? abroad+ heights+ runsMachine? aircraft?

[Repairs and installation] catRepair hands makesThings
*Car mechanic | Mechanic, MOT tester, Garage worker | roadVehicles fixMachines metal+ dirt+ machinery+ inspecting+ isTechnician? public+ seriousErrors+ lifting+ electrics+ safety+ driving+ uniform+ assembling+ inShop? catTransport? catProduction?
Bicycle mechanic | Bike repairer | roadVehicles? fixMachines inShop+ public+ sport+ metal+ dirt+ assembling+ selling+ catSales? catTransport?
Aircraft mechanic | Aeroplane mechanic, Aircraft technician | aircraft fixMachines isTechnician? isEngineer? metal+ machinery+ inspecting seriousErrors safety safetyGear+ uniform+ catTransport+ catEngineering+ heights? military? electrics+ irregular+ dirt+
Industrial mechanic | Maintenance engineer, Machine fitter | fixMachines machinery catProduction+ isEngineer+ safetyGear+ metal+ dirt+ electrics+ inspecting+ safety? irregular? pipes? lifting+ catEngineering+
Lift engineer | Lift technician, Elevator mechanic | fixMachines electrics heights+ isEngineer+ isTechnician? safety+ seriousErrors+ machinery+ safetyGear+ property? buildingSite+ metal+ emergency? inspecting+ catConstruction? catEngineering?
*Locksmith | Key cutter | metal+ inHomes+ public+ emergency+ selfEmployed+ inShop+ safety? crime? guarding? driving? property? irregular+ handCraft? phone? roadVehicles? appointment? catPersonal?
Phone and broadband engineer | Telecoms engineer, BT engineer, Internet installer | electrics isEngineer+ isTechnician? inHomes+ itSystems+ public+ heights+ driving+ outdoors+ phoneHelp? catComputing? uniform? inVehicle? safetyGear? catEngineering?
Electronics repairer | Phone repairer, TV repairer, Appliance repairer | electrics fixMachines+ isTechnician+ inShop+ public+ assembling+ inHomes? selling? catComputing? sitting? itSystems? selfEmployed?
Watch and clock repairer | Watchmaker, Horologist | jewellery fixMachines+ handCraft+ inShop+ sitting+ history? metal+ selling? selfEmployed+ assembling+ catProduction? public+ appointment?
Solar panel installer | Wind turbine technician | greenEnergy electrics heights outdoors+ property+ safetyGear+ catConstruction+ isTechnician? isEngineer? inHomes? buildingSite? assembling+ lifting+ public? stoneGlass? catEngineering?

[Factories, workshops and crafts] catProduction makesThings hands
*Welder | Metal welder | metal hotMaterials+ safetyGear machinery+ temperature+ dirt+ catConstruction+ buildingSite? seriousErrors? pipes? assembling+ handCraft? boats? catRepair? roadVehicles? irregular? uniform? safety? creative? lifting+
*Factory worker | Assembly line worker, Production worker | assembling machinery+ runsMachine+ safetyGear+ uniform+ irregular+ lifting+ plastics? roadVehicles? electrics? metal? foodDrink? warehouse+ inspecting? safety?
Machine operator | CNC operator, Machine setter | runsMachine machinery safetyGear+ metal? plastics+ makesThings? wood? irregular+ inspecting? fixMachines? driving? dirt? paper? assembling?
Factory manager | Production manager, Factory supervisor | isManager catManagement machinery+ safety+ hiring+ money+ inspecting+ hands? makesThings? computer+ officeJob? phone+ warehouse? assembling? safetyGear+ runsMachine?
Metalworker | Toolmaker, Machinist, Sheet metal worker | metal machinery safetyGear+ runsMachine+ handCraft? dirt+ hotMaterials? assembling? catEngineering? drawing? maths? plastics?
Blacksmith | Metalsmith | metal hotMaterials handCraft temperature dirt+ selfEmployed+ safetyGear+ history+ creative+ animals? fineArt? lifting+ machinery? selling?
Woodworker | Cabinet maker, Furniture maker | wood handCraft machinery+ creative+ selfEmployed+ drawing? assembling+ safetyGear? dirt? selling? catConstruction? property?
Furniture restorer | Antique restorer | wood handCraft history catRepair+ clothes? chemistry? selfEmployed+ creative? inShop? plastics? selling? fineArt? inHomes?
Upholsterer | Sofa maker | clothes handCraft wood+ catRepair? selfEmployed? sitting? creative? inHomes? assembling? inShop?
*Tailor | Dressmaker, Seamstress | clothes handCraft closeContact+ appointment+ inShop+ public+ creative+ selfEmployed+ sitting+ suit? catPersonal? selling? events? catRepair? drawing? money?
Clothes factory worker | Sewing machine operator, Textile worker | clothes runsMachine+ machinery? sitting+ assembling? inspecting? handCraft?
Hat maker | Milliner | clothes handCraft creative selfEmployed+ sitting+ drawing? events? selling+ inShop+ history?
Shoemaker or repairer | Cobbler | clothes+ handCraft catRepair+ inShop+ public+ selfEmployed+ selling? machinery? sitting? plastics? creative?
*Jeweller | Goldsmith, Silversmith, Jewellery maker | jewellery metal handCraft creative inShop+ selling+ hotMaterials? selfEmployed+ drawing+ sitting+ public+ catSales? stoneGlass? catArts? catRepair? events?
Potter | Ceramic artist, Pottery maker | stoneGlass handCraft hotMaterials creative fineArt+ selfEmployed+ catArts+ dirt+ sitting+ selling? teaching? drawing? temperature?
Glass-blower | Glass maker | stoneGlass handCraft hotMaterials creative temperature fineArt+ selfEmployed? catArts? safetyGear+ history? selling? seriousErrors?
Printer | Print worker, Bookbinder | paper runsMachine+ machinery+ chemistry? plastics? advertising? drawing? public? handCraft? inspecting? dirt?
Toymaker | Toy designer | games handCraft creative wood+ plastics? selfEmployed+ drawing+ smallChildren? selling? clothes? assembling+ children?
Instrument maker | Guitar maker, Piano tuner, Violin maker | music wood handCraft creative+ selfEmployed+ catRepair+ assembling+ catArts? selling? inShop? metal? drawing?
Taxidermist | Animal preserver | animals handCraft creative+ selfEmployed+ chemistry+ history? fineArt+ dirt? clothes? safetyGear? catArts? funerals?
Craft maker | Candle maker, Basket weaver, Etsy seller | handCraft creative selfEmployed selling+ fineArt+ catArts+ events? sitting? drawing? advertising? clothes? wood? catProduction?
Power station operator | Power plant worker | greenEnergy electrics+ runsMachine+ machinery+ safety seriousErrors+ irregular+ inspecting+ computer+ sitting+ -makesThings safetyGear+ temperature? isTechnician? catEngineering? hands?
Water treatment worker | Sewage worker | pipes greenEnergy chemistry+ inspecting+ -makesThings safety+ dirt+ safetyGear+ outdoors? runsMachine? machinery? isTechnician? seriousErrors+ labWork? politics? hands?

[Transport and delivery] catTransport
*Bus driver | Coach driver | roadVehicles inVehicle driving sitting public uniform money+ safety+ seriousErrors+ irregular+ children? tips? hotels? violent?
*Lorry driver | Truck driver, HGV driver | roadVehicles inVehicle driving sitting warehouse+ irregular+ machinery? lifting+ abroad+ importExport? seriousErrors+ safetyGear? foodDrink? public? uniform? safety?
*Taxi driver | Uber driver, Cab driver, Chauffeur | roadVehicles inVehicle driving sitting public tips selfEmployed+ irregular+ money+ seriousErrors? catPersonal? safety? lifting? hotels? aircraft? suit? phone?
*Delivery driver | Courier, Van driver, Amazon driver | roadVehicles inVehicle driving warehouse+ lifting+ public+ sitting+ outdoors? foodDrink? uniform? irregular? selfEmployed? tips? hands? phone?
Food delivery rider | Deliveroo rider, Bicycle courier, Motorbike courier | roadVehicles+ driving+ outdoors foodDrink+ selfEmployed+ tips+ irregular+ public+ sport? restaurant? warehouse? inVehicle? temperature? safetyGear+ -computer
*Postman / postwoman | Postal worker, Royal Mail worker | outdoors+ uniform paper+ warehouse+ lifting+ public+ driving+ inVehicle? roadVehicles? animals? irregular? -sitting hands? catOffice?
*Train driver | Tube driver | trains driving inVehicle sitting uniform safety+ seriousErrors irregular+ machinery? public?
Tram driver | Streetcar driver | trains roadVehicles+ driving inVehicle sitting uniform public+ safety+ seriousErrors+ irregular+
Train guard | Train conductor, Ticket inspector | trains inVehicle uniform public money+ inspecting+ irregular+ speaking? safety+ guarding? violent? helpsPeople? selling?
Railway worker | Track worker, Station worker | trains outdoors+ uniform+ safetyGear+ safety+ irregular+ catRepair+ machinery? catConstruction? dirt? hands+ metal? public? electrics? lifting?
*Pilot | Airline pilot, Commercial pilot | aircraft driving inVehicle sitting uniform seriousErrors heights+ abroad safety+ irregular+ hotels? suit? maths? degree? isManager? speaking? space? public?
Helicopter pilot | Rescue helicopter pilot | aircraft driving inVehicle sitting seriousErrors heights+ emergency? uniform? abroad? safety+ military? irregular? safetyGear+
Flying instructor | Flight instructor | aircraft driving+ teaching inVehicle+ sitting seriousErrors heights+ appointment+ safety+ catEducation? helpsPeople+ military? uniform?
*Flight attendant | Cabin crew, Air hostess, Air steward | aircraft public inVehicle+ uniform abroad irregular+ foodDrink+ hotels+ safety+ helpsPeople+ selling+ catFood? catPersonal? heights? languages? emergency? speaking? -sitting closeContact? suit? hands? money? lifting?
Air traffic controller | Flight controller | aircraft safety seriousErrors computer sitting phone+ irregular+ officeJob+ uniform? space? speaking? catOffice? emergency? analysing? catProtective?
Airport worker | Baggage handler, Check-in agent | aircraft uniform lifting+ public+ hotels+ irregular+ guarding? roadVehicles? warehouse+ safetyGear? outdoors? driving? inspecting? helpsPeople?
Ship captain | Ferry captain, Boat skipper | boats fish? driving isManager seriousErrors safety+ uniform+ abroad+ irregular+ inVehicle+ catManagement? public? outdoors? hotels? maps? importExport?
Sailor | Deckhand, Seaman | boats fish? outdoors+ abroad+ irregular+ hands+ lifting+ uniform? driving? temperature+ safetyGear+ machinery? catRepair? sport? inVehicle? importExport?
Ship's engineer | Ship mechanic | boats isEngineer fixMachines catRepair+ catEngineering+ machinery+ metal+ abroad+ hands dirt+ temperature+ fish? safetyGear+ seriousErrors+ irregular+ makesThings? electrics?
*Warehouse worker | Warehouse operative, Order picker, Packer | warehouse lifting safetyGear+ -public hands+ irregular+ uniform? machinery? driving? inspecting? catProduction? importExport? assembling? temperature? safety?
Forklift driver | Forklift operator | warehouse driving machinery runsMachine+ sitting+ safetyGear+ inVehicle+ lifting+ -public seriousErrors? roadVehicles? catConstruction? catProduction? uniform? irregular?
Removals worker | House mover | lifting property+ inHomes+ roadVehicles+ public+ driving+ inVehicle+ hands+ tips+ warehouse? uniform? wood? outdoors?
Parking valet | Car park attendant | roadVehicles driving tips+ hotels+ public uniform+ outdoors+ restaurant? money? guarding? inVehicle+ catPersonal? events?

[Music, film, stage and sport] catArts
*Actor / actress | Film star, Voice actor | filmTv stage famous creative speaking+ selfEmployed+ irregular+ clothes? events? music? hairBeauty? abroad? advertising? public? degree?
*Singer | Rapper, Pop star, Opera singer | music stage famous creative events+ selfEmployed+ irregular+ speaking? writing? filmTv? abroad? fineArt? languages? public+
*Musician | Guitarist, Pianist, Drummer | music stage famous+ creative events+ hands+ selfEmployed+ irregular+ teaching? abroad? fineArt? writing? speaking? public+ sitting? degree?
DJ | Disc jockey, Radio DJ | music events famous+ stage+ creative+ selfEmployed+ irregular+ electrics? filmTv? restaurant? hands? speaking? runsMachine? computer?
Music producer | Beat maker, Record producer | music creative computer selfEmployed+ sitting+ famous+ irregular+ electrics? isManager? filmTv? software? writing?
Composer | Songwriter | music creative writing+ famous+ selfEmployed+ sitting+ filmTv? stage? computer? fineArt+ teaching? degree?
Orchestra conductor | Choir leader | music stage famous+ speaking? isManager+ creative teaching+ suit+ events+ hands? degree+ irregular? abroad?
Sound engineer | Recording engineer, Sound technician | music electrics isEngineer+ isTechnician? events+ filmTv+ computer+ stage+ creative+ irregular+ hands+ selfEmployed? sitting? lifting? runsMachine? catEngineering?
*Dancer | Ballet dancer, Backup dancer | stage music creative famous+ sport? events+ selfEmployed+ teaching? closeContact? filmTv? irregular+ clothes? fineArt? children? public? degree?
Choreographer | Dance director | stage music+ creative teaching famous? isManager? filmTv+ events? selfEmployed+ fineArt? sport? speaking?
Comedian | Stand-up comedian | stage speaking famous creative writing+ selfEmployed irregular+ events+ filmTv+ restaurant? abroad?
Magician or children's entertainer | Clown, Party entertainer | stage events creative+ famous? selfEmployed speaking+ children+ smallChildren? games? hands+ public+ irregular+ handCraft? filmTv? animals? catPersonal?
Circus performer | Acrobat, Trapeze artist, Juggler | stage heights+ sport+ famous? events+ creative+ seriousErrors? animals? selfEmployed+ abroad+ irregular+ hands? closeContact? lifting? safety?
Street performer | Busker, Living statue | stage outdoors music+ tips selfEmployed creative+ public+ events? money? irregular? hotels? famous?
Stunt performer | Stuntman, Stuntwoman | filmTv heights+ sport+ stage+ seriousErrors+ safetyGear+ driving? violent? roadVehicles? famous? selfEmployed+ creative? safety+ closeContact? outdoors?
Puppeteer | Puppet maker | stage creative children+ smallChildren? handCraft+ hands+ filmTv+ games? selfEmployed+ makesThings? events+ clothes? wood?
Film director | Movie director, TV director | filmTv creative isManager famous+ photos+ speaking? irregular+ selfEmployed+ writing+ stage? catManagement? drawing? abroad? money?
Film or TV producer | Radio producer, Podcast producer | filmTv isManager money+ creative+ phone+ hiring? catManagement+ officeJob? computer+ writing? famous? events? irregular+ music? photos?
Theatre director | Stage director | stage creative isManager speaking+ teaching? writing? famous? irregular+ music? events? catManagement? selfEmployed? filmTv?
Stage manager | Theatre crew, Lighting technician | stage isManager? events+ irregular+ electrics+ isTechnician? hands+ lifting+ heights+ music? creative? isAssistant? selfEmployed? safety? phone?
Set designer | Props maker | stage+ filmTv+ creative drawing makesThings+ hands+ wood+ handCraft+ fineArt+ plastics+ selfEmployed+ clothes? catProduction? history? computer? catEngineering?
Camera operator | Cameraman, Camerawoman, Cinematographer | filmTv photos creative+ events+ hands+ selfEmployed+ irregular+ outdoors? electrics? lifting+ runsMachine? sport? stage?
*Photographer | Wedding photographer, Portrait photographer | photos creative events+ selfEmployed+ appointment+ public+ computer+ fineArt+ outdoors? advertising? hands? clothes? famous? animals? filmTv? phone? irregular+ degree? selling? lifting?
*Video editor | Film editor | photos filmTv+ computer sitting creative officeJob? music? advertising? selfEmployed+ software? drawing? irregular? degree?
*YouTuber or streamer | Content creator, Influencer, TikToker, Twitch streamer | filmTv photos+ famous creative selfEmployed games+ advertising+ computer+ speaking+ sitting? irregular? writing? music? hairBeauty? stage? selling? public?
TV or radio presenter | Game show host, Talk show host | filmTv famous speaking creative+ writing? music? stage+ suit+ events? phone? irregular? selfEmployed? sitting?
Newsreader | News anchor, News presenter | filmTv famous speaking suit writing+ sitting+ politics? irregular? space? computer? research?
*Footballer or pro athlete | Rugby player, Tennis player, Boxer, Cricketer | sport famous outdoors+ uniform+ abroad+ closeContact? events? irregular+ stage? violent? teaching? advertising? -computer safetyGear? selfEmployed? public?
Football coach | Football manager | sport teaching isManager+ outdoors+ children+ speaking+ famous? helpsPeople? catManagement? hiring? uniform+ analysing? events? catEducation?
Sports coach | Tennis coach, Boxing coach, Swimming coach | sport teaching helpsPeople+ children+ outdoors+ speaking+ uniform? catEducation? selfEmployed+ appointment? smallChildren? events? famous? closeContact?
Ski or skating instructor | Snowboard instructor, Ice-skating coach | sport teaching temperature outdoors+ hotels+ abroad+ helpsPeople+ children+ safety+ uniform+ safetyGear? selfEmployed? heights? speaking? tips? catEducation?
Referee | Umpire, Sports official | sport uniform inspecting+ outdoors+ law? violent+ events+ famous? irregular+ children? safety? speaking?
Racing driver | F1 driver, Formula 1 driver | sport roadVehicles driving inVehicle famous sitting+ safetyGear uniform+ abroad+ seriousErrors+ temperature+ machinery? catTransport? fixMachines? outdoors? advertising?
Jockey | Horse racer | sport animals famous+ outdoors driving? uniform+ safetyGear+ events+ seriousErrors? catFarming? irregular?
Esports player | Pro gamer | games sport? famous+ computer sitting creative? events+ stage? filmTv+ catComputing? abroad? irregular+ hands? uniform? selfEmployed?
Fashion model | Catwalk model, Photo model | clothes famous+ photos? advertising+ hairBeauty+ stage+ filmTv? events+ abroad+ selfEmployed+ irregular? creative? fineArt?
Sports or leisure centre manager | Gym manager, Cinema manager | isManager catManagement sport+ public+ hiring+ money+ events+ safety? officeJob+ computer+ phone+ selling? filmTv? inspecting? uniform?

[Art, design and writing] catArts creative computer+ sitting+
*Artist | Painter, Fine artist | fineArt drawing handCraft+ plastics+ paper? hands makesThings+ selfEmployed famous+ -computer selling+ events? teaching? history? public? irregular+ degree? money?
Sculptor | Statue maker | fineArt handCraft stoneGlass+ metal+ wood+ hands makesThings selfEmployed famous? -computer -sitting drawing+ dirt+ history? hotMaterials? selling? machinery?
*Graphic designer | Logo designer | drawing advertising+ computer paper+ officeJob+ photos+ selfEmployed? fineArt? catComputing? software? writing? degree+
Illustrator | Cartoonist, Comic book artist | drawing fineArt paper+ selfEmployed+ writing? games? smallChildren? filmTv? handCraft? famous? hands? advertising?
Animator | Cartoon maker, 3D artist | drawing filmTv computer games+ fineArt+ software? catComputing? photos? officeJob+ advertising? children? selfEmployed?
Game designer | Level designer | games drawing+ computer software+ catComputing+ officeJob+ writing+ filmTv? fineArt? music? maths? research? inspecting?
Art director | Creative director | isManager drawing advertising+ catManagement+ officeJob+ photos+ filmTv? speaking? fineArt? catBusiness? hiring? paper? writing? money?
*Fashion designer | Clothes designer | clothes drawing makesThings+ famous? handCraft+ fineArt? hands+ selfEmployed? events? selling? stage? jewellery? hairBeauty? importExport? catProduction? public? phone? irregular? degree+
*Interior designer | Home stylist | property drawing inHomes+ public+ appointment+ selfEmployed+ clothes? plastics? catEngineering? buildingSite? selling? importExport? catConstruction? officeJob? phone? degree?
*Journalist | Reporter | writing phone+ research+ filmTv+ famous? politics+ crime? irregular+ speaking? photos? paper+ officeJob+ public+ sport? abroad? degree+ creative? outdoors?
Magazine or newspaper editor | Editor-in-chief | writing isManager paper+ officeJob phone+ politics? filmTv? catManagement+ research? photos? hiring? inspecting? advertising? degree+ clothes?
*Writer | Author, Novelist, Poet | writing paper+ selfEmployed famous+ research+ computer? history? smallChildren? filmTv? languages? fineArt? stage? irregular+ degree?
Book editor or proofreader | Copy editor, Proofreader | writing+ paper inspecting+ officeJob+ research? selfEmployed? languages? degree+ creative?
Copywriter | Advert writer | writing advertising officeJob+ selfEmployed+ catBusiness+ selling+ filmTv? research? paper?
Speechwriter | Speech author | writing politics+ speaking? officeJob+ research+ paper? selfEmployed? degree+ famous?
*Translator | Language expert | languages writing+ selfEmployed+ officeJob? paper? abroad? catEducation? degree+ creative? law? research? catOffice?
Interpreter | Conference interpreter | languages speaking+ public+ helpsPeople+ selfEmployed+ phone+ abroad+ politics? crime? events? law? appointment? degree+ -creative computer?
Sign language interpreter | BSL interpreter | languages elderly+ helpsPeople hands+ public+ events? filmTv? speaking+ school? selfEmployed? appointment? catSocial+ -creative -computer sitting?
`;

const YES = 0.95;
const PROBABLY = 0.75;
const SOMETIMES = 0.45;
const NO = 0.03;
const EVERYDAY_WEIGHT = 16;
const RARE_WEIGHT = 5;

const questionNumber = new Map(QUESTIONS.map((question, i) => [question.id, i]));

function applyIds(p: number[], ids: string, where: string) {
  for (const word of ids.split(" ").filter(Boolean)) {
    const q = questionNumber.get(word.replace(/^-|[+?]$/g, ""));
    if (q === undefined) throw new Error(`Unknown question id "${word}" in ${where}`);
    p[q] = word.startsWith("-") ? NO : word.endsWith("+") ? PROBABLY : word.endsWith("?") ? SOMETIMES : YES;
  }
}

function readJobs(list: string): Job[] {
  const jobs: Job[] = [];
  let group: number[] = [];
  for (const line of list.split("\n").filter((l) => l.trim())) {
    const heading = line.match(/^\[(.+)\](.*)$/);
    if (heading) {
      group = QUESTIONS.map((question) => question.usual);
      applyIds(group, heading[2], heading[1]);
      continue;
    }
    const [title, nicknames, ids] = line.split("|").map((part) => part.trim());
    const p = [...group];
    applyIds(p, ids, title);
    const everyday = title.startsWith("*");
    jobs.push({
      name: title.replace("*", ""),
      alt: nicknames.split(",").map((nickname) => nickname.trim()).filter(Boolean),
      weight: everyday ? EVERYDAY_WEIGHT : RARE_WEIGHT,
      p,
    });
  }
  // Not a job, but some players don't have one: they say no to nearly everything
  jobs.push({ name: "Unemployed", alt: [], weight: RARE_WEIGHT, p: QUESTIONS.map(() => NO) });
  return jobs;
}

export const JOBS: Job[] = readJobs(JOB_LIST);
