"""Our own judgement calls on top of the ESCO data. Edit these lists to change the game."""

# (id, question, words that suggest "yes"). NAME: means only the job title counts.
TOPICS = [
    ("isManager", "Are you a manager, supervisor or director?", r"NAME:manager|supervisor|director|\bhead\b|\bchief|foreman|coordinator|captain|governor|minister\b(?! of rel)|mayor"),
    ("isEngineer", "Would you call yourself an engineer?", r"NAME:engineer(?!ing)"),
    ("isTechnician", "Is \"technician\" in your job title?", r"NAME:technician"),
    ("isAssistant", "Are you an assistant to someone more senior?", r"NAME:assistant|\baide\b|helper|labourer|co-pilot"),
    ("runsMachine", "Do you run one particular machine all day?", r"NAME:operator|\btender\b|machinist|tufter|setter$"),
    ("inShop", "Do you work in a shop?", r"\bshops?\b|specialised seller|retail|merchandis"),
    ("salesTopic", "Is your main goal to sell things?", r"\bsell|\bsales\b"),
    ("animals", "Do you work with animals?", r"\banimals?\b|livestock|cattle|\bhorses?\b|\bdogs?\b|\bpets?\b|veterinar|poultry|\bbees?\b|\bzoo|\bsheep\b|\bpigs?\b"),
    ("fish", "Does your job involve fish or the sea?", r"\bfish|aquacultur|\bsea\b|seafood|shellfish|maritime|\bmarine\b|offshore"),
    ("boats", "Do you work on or with boats or ships?", r"\bships\b|on board|shipyard|shipbuild|\bvessels\b|\bboats?\b|maritime|\bnavy\b|\bdeck"),
    ("plants", "Do you work with plants, crops or trees?", r"\bcrops?\b|horticult|garden|flower|forest|\btrees?\b|landscap|botan|agricultur|vineyard|\bsoil\b"),
    ("smallChildren", "Do you mostly work with children under 11?", r"early years|primary school|nursery|kindergarten|nanny|\bbab(y|ies)\b|toddler|child care|childcare|child day care|young children"),
    ("children", "Do you work with children or teenagers?", r"\bchild|pupil|early years|\bschool|\byouth\b|young people|teenager|\bjuvenile"),
    ("elderly", "Do you support older or disabled people?", r"elderly|older (adult|people)|disabilit|special needs|special educational"),
    ("university", "Do you work at a university?", r"universit|\blecturer|higher education|academic research|doctoral"),
    ("aircraft", "Does your job involve planes or airports?", r"aircraft|aviation|airport|\bflights?\b|airline|aerospace|helicopter|\bair traffic|\bairspace"),
    ("trains", "Does your job involve trains or railways?", r"railway|rolling stock|locomotive|\btrams?\b|train driver|train attendant|\brail\b|passenger trains?"),
    ("roadVehicles", "Do you work with cars, vans, buses or motorbikes?", r"\bcars?\b|motor vehicle|road vehicle|\btrucks?\b|\blorr|\bbus(es)?\b|\btaxi|motorcycle|\btyres?\b|automotive|\bvans?\b|vehicle technician"),
    ("metal", "Do you work with metal?", r"\bmetals?\b|\bsteel\b|\biron\b|\bweld|\bforg(e|ing)\b|smith\b|foundry|sheet metal"),
    ("wood", "Do you work with wood?", r"\bwood|timber|carpent|joiner|furniture|sawmill|cabinet maker"),
    ("hotMaterials", "Do you use a furnace, forge, oven or kiln?", r"furnace|\bkiln|\bovens?\b|\bforge\b|heat treat|molten|\bbak(e|ing)\b"),
    ("handCraft", "Do you make things by hand as a craft?", r"handicraft|artisan|\bcrafts?(man|sman|swom)\b|handmade|by hand|hand tools"),
    ("stoneGlass", "Do you work with stone, glass, brick or clay?", r"\bstone|\bglass(?!es)|ceramic|\bclay\b|\bbricks?|concrete|\btiles?\b|potter|cement|porcelain|terrazzo"),
    ("plastics", "Do you work with plastic, rubber or paint?", r"plastic|rubber|\bpaint|varnish|lacquer|coating|polymer|resin"),
    ("paper", "Do you work with paper or printing?", r"\bpaper\b|\bprint(s|ing|er)?\b|bookbind|\bpulp\b"),
    ("clothes", "Do you work with clothes, fabric or leather?", r"textile|cloth(es|ing)|garment|fashion|leather|footwear|\bshoes?\b|fabric|\bsewing|\bknit|\byarn|tailor|costume|wearing apparel"),
    ("jewellery", "Do you work with jewellery, gold or watches?", r"jewel|\bgold|silver|precious|\bwatch(es|maker)|\bclocks?\b|diamond"),
    ("hairBeauty", "Do you work in hair, beauty or tattoos?", r"\bhair|beauty|cosmetic|make-up|\bnails\b|skin care|massage|tattoo|manicur|barber|\bwigs?\b"),
    ("cooking", "Do you cook or bake?", r"\bcook|\bchef|kitchen|\bbak(e|er|ing|ery)|pastry|culinary|\bmenus?\b|pizza"),
    ("foodDrink", "Does your job involve food or drink in any way?", r"\bfoods?\b|\bmeals?\b|beverage|\bdrinks?\b|\bmeat|restaurant|catering|dairy|\bbrew|\bwine|\bbeer|\bcoffee|confection|bread|\bmilk\b|butcher|\bbar\b"),
    ("hotels", "Do you work in hotels, travel or tourism?", r"\bhotel|hospitality|touris|\btravel (agen|industr)|accommodation|holiday|\bguests?\b"),
    ("events", "Do you help run events or exhibitions?", r"\bevents?\b|festival|wedding|exhibition|conference"),
    ("electrics", "Do you work with wiring or electronics?", r"electric(al|ian|ity)?\b|electronic|wiring|circuit|batter(y|ies)|semiconductor"),
    ("pipes", "Do you work with pipes, water or heating?", r"\bpipe|plumb|\bsewe|\bwater (supply|treat|system|network)|drain|\bheating\b|ventilation|\bboilers?\b"),
    ("software", "Do you write code or build software?", r"software|computer program|web (develop|site)|\bdebug"),
    ("itSystems", "Do you look after computers, networks or data?", r"\bict\b|database|computer network|\bcyber|\bdata (cent|sci|anal|eng|min|ware)|\bcloud\b|computer system"),
    ("games", "Does your job involve games or toys?", r"\bgam(es|ing)\b|\btoys?\b|gambl|casino|\bbett?ing\b|lottery"),
    ("drawing", "Do you design or draw things?", r"\bdesigner|\bdrawings?\b|sketch|illustrat|drafter|graphic|\bdesigns\b|design (of|and|product|tech|blue|plan|concept)"),
    ("music", "Do you work with music or sound?", r"\bmusic|\bsing(er|ing|s)\b|\bsongs?\b|\bchoir|orchestra|disc jockey|\bsound\b|\baudio"),
    ("filmTv", "Do you work in film, TV, radio or online video?", r"\bfilms?\b|\bmovie|motion picture|television|broadcast|\bradio\b|\bvideos?\b|animat(ion|or)|vlog"),
    ("stage", "Do you perform, or work on stage shows?", r"\bstage\b|theat|performing art|\bactor|audience|circus|\bdanc|rehears|live performance|comedian"),
    ("photos", "Do you take or edit photos?", r"photo(?!volt|copy)|\bcamera"),
    ("sport", "Do you work in sport or fitness?", r"\bsports?\b|athlet|fitness|\bgym\b|football|swimming|\bcoach(es|ing)? (sport|athlet)|recreation"),
    ("writing", "Do you write for a living?", r"journalis|\bnews|\bauthor|\bscripts?\b|\barticles\b|\bwriter|\bpublisher|\bpublishing|\bnovels?|copywrit|\beditor"),
    ("languages", "Do you translate or work across languages?", r"translat|interpreter|linguis|foreign language|sign language"),
    ("history", "Do you work with history, museums or art collections?", r"museum|heritage|histor(y|ian|ical)|\barchiv|\bgaller(y|ies)|archaeolog|artefact|\bartworks?\b"),
    ("fineArt", "Are you an artist?", r"\bartist|\bsculpt|\bpainter$|fine art"),
    ("religion", "Is your job religious?", r"religio|\bchurch|spiritual|worship|\bpastoral|chaplain"),
    ("banking", "Do you work with banking, tax, insurance or investments?", r"\bbank|financ|accountan|accounting|\btax(es|ation)?\b|insurance|invest(or|ment)|\bcredit|\bloans?\b|payroll|\baudit"),
    ("property", "Do you work with property or housing?", r"real estate|propert(y|ies) (manag|sale|own|market)|\bhousing\b|tenant|\brent(al|ing) of (house|prop|apart)|letting"),
    ("advertising", "Do you work in marketing, adverts or social media?", r"advertis|marketing|\bbrand|public relations|social media|campaign"),
    ("hiring", "Do you hire people or deal with staff matters?", r"\brecruit|human resources|\bhiring\b|job (seekers|interviews)|personnel"),
    ("politics", "Do you work in politics or for the government?", r"politic|government|\bpolic(y|ies)\b (develop|officer|mak)|parliament|public administration|civil service|legislat(ive|ure)|diplomat|embassy"),
    ("crime", "Do you deal with crime, courts or prisons?", r"\bcrim(e|es|inal|inals)\b|\bpolice\b|\bprison|\bcourt|detective|forensic|offender|law enforcement"),
    ("guarding", "Do you guard people, buildings or events?", r"\bguard|security (officer|agent)|surveillance|bodyguard|door supervisor|patrol"),
    ("military", "Are you in the military?", r"military|armed forces|\barmy\b|\bnavy\b|combat|infantry|\bair force|soldier|\btroops"),
    ("emergency", "Do you respond to emergencies?", r"emergenc(y|ies)|\brescue|firefight|disaster|ambulance|\blifeguard"),
    ("hospital", "Do you treat patients?", r"\bpatients?\b|surg(eon|ery|ical)|\bclinical|\bnurs(e|ing)\b|therap(y|ist|ies)"),
    ("medicines", "Do you work with medicines or drugs?", r"pharma|medicin(e|es|al)\b|\bdrugs\b|medication|vaccin"),
    ("teeth", "Do you work with teeth?", r"dental|dentist|\bteeth|\btooth|orthodon"),
    ("eyes", "Do you work with eyes or glasses?", r"\beyes?\b|eyewear|optician|optomet|orthopt|ophthal"),
    ("birth", "Do you help with pregnancy and birth?", r"pregnan|childbirth|newborn|midwi"),
    ("mentalHealth", "Do you help people with their mental health?", r"psycholog|psychiat|mental health|psychotherap|counsel(l|)ing"),
    ("inHomes", "Do you work inside other people's homes?", r"household|private (home|house)|\bdomestic (clean|work|serv|house)|\bbutler|\bnanny|clients?' homes?|own homes?"),
    ("cleaningTopic", "Is cleaning or washing your main task?", r"\bclean(er|s|ing)\b|laundry|\bwash|dry clean|hygiene"),
    ("labWork", "Do you work in a laboratory?", r"laborator|\bspecimens?\b|microscop|biochem"),
    ("research", "Do you do scientific research?", r"scientific research|\bresearch(es|er)?\b|scientist"),
    ("testing", "Do you inspect or test things for quality?", r"inspect|\bquality (control|assur|tech|insp)|\btest(s|er|ing)\b|\bgrader"),
    ("mining", "Do you work in mining, oil or gas?", r"\bmin(e|es|er|ers|ing|erals?)\b|\boil (and|rig|field|well)|\bgas (field|well|extract|process|drill)|drill(er|ing)|quarr|petrole"),
    ("greenEnergy", "Do you work in energy, waste or the environment?", r"environment(al)? (prot|poli|eng|sci|imp|exp)|\bwaste\b|recycl|renewable|\bsolar|wind (farm|turbine)|sustainab|pollution|\bpower plant|\benergy\b"),
    ("space", "Do you work with space or the weather?", r"\bspace(craft)?\b (miss|craft|expl|sta)|spacecraft|satellite|astrono|astronaut|weather forecast|meteorolog|climat(e|olog)"),
    ("maps", "Do you study land, rocks or maps?", r"\bgeolog|\bgeograph|\bmaps?\b|cartograph|land survey|surveyor|geophys"),
    ("warehouse", "Do you work with deliveries, stock or a warehouse?", r"warehouse|\bstock\b|shipments?|\bfreight|\bcargo|logistic|\bdeliver(y|ies|s) (of )?(goods|parcel|pack|mail)|\bpost\b|\bmail\b|\bparcel"),
    ("importExport", "Do you import or export goods?", r"\bimport|\bexport|customs|international trade"),
    ("assembling", "Do you put products together from parts?", r"assembl(e|es|er|ing|y)"),
    ("buildingSite", "Do you work on building sites?", r"construction (site|work)|\bbuilding sites?|scaffold|\broof|bricklay|demolition|\bbuild(s)? houses|house builder"),
    ("funerals", "Does your job involve funerals or death?", r"funeral|deceased|cemeter|embalm|cremat|mortuary|burial"),
    ("phoneHelp", "Do you help customers by phone or online chat?", r"call cent|contact cent|help ?desk|telephone (calls|switch)|live chat"),
]

# Jobs ESCO splits by product or subject. A player would call all of these the same thing.
FAMILIES = [
    (r"^import export manager\b", "Import export manager"),
    (r"^import export specialist\b", "Import export specialist"),
    (r"^wholesale merchant\b", "Wholesale merchant"),
    (r"distribution manager$", "Distribution manager"),
    (r"^technical sales representative\b", "Technical sales representative"),
    (r"^rental service representative\b", "Rental service representative"),
    (r"vocational teacher$", "Vocational teacher"),
    (r"teacher secondary school$|^secondary school teacher$|teacher at secondary school$", "Secondary school teacher"),
    (r"\blecturer$", "University lecturer"),
    (r"shop manager$", "Shop manager"),
    (r"policy officer$", "Policy officer"),
    (r"\bsocial worker$", "Social worker"),
    (r"journalist$", "Journalist"),
    (r"(^|domestic |building |industrial )electrician$", "Electrician"),
    (r"^(kosher |halal )?butcher$", "Butcher"),
    (r"^(cocktail )?bartender$", "Bartender"),
    (r"^(airline transport|commercial|aircraft|private|co-)\s?-?pilot$", "Pilot"),
    (r"^(building|domestic|amusement park) cleaner$", "Cleaner"),
    (r"^residential home .*care worker$|^(adult community|social) care worker$", "Care worker"),
    (r"^child (day )?care worker$", "Childcare worker"),
    (r"^(clothing )?fashion designer$", "Fashion designer"),
    (r"^(mixed|hop) farmer$|^(crop|livestock|dairy|cattle|sheep|pig|poultry|arable)\b.*farm(er| manager)$", "Farmer"),
    (r"^(trolley )?bus driver$", "Bus driver"),
]

# Official job names to leave out of the game
REMOVE = {"escort"}

# Gamelake doesn't allow gambling, or pigs, so jobs named like this are left out...
NOT_ALLOWED = r"gambl|casino|betting|lottery|bingo|bookmak|\bodds\b|gaming (dealer|inspector)"
# ...and nicknames like this are hidden
HIDDEN_NICKNAMES = NOT_ALLOWED + r"|\bpigs?\b|\bpork\b"

# Jobs outside EVERYDAY and WELL_KNOWN are folded into these, by the first three digits of their ISCO code.
# The names after the codes show under "Also called".
BROAD_JOBS = {
    "Business or finance manager": ("121", "Finance manager|Budget manager|Policy manager"),
    "Factory or operations manager": ("132", "Production manager|Warehouse manager|Construction manager"),
    "IT manager": ("133", "Chief technology officer|Chief information officer|ICT project manager"),
    "Care or public services manager": ("134", "Care home manager|Library manager|Health service manager"),
    "Hotel or restaurant manager": ("141", "Hotel manager|Restaurant manager|Rooms division manager"),
    "Leisure or venue manager": ("143", "Leisure centre manager|Travel agency manager|Contact centre manager"),
    "Environmental scientist": ("213", "Ecologist|Water quality analyst|Conservation scientist"),
    "Engineer": ("214", "Petroleum engineer|Materials engineer|Production engineer"),
    "Electronics engineer": ("215", "Telecommunications engineer|Sensor engineer|Medical device engineer"),
    "Health and safety officer": ("226", "Ergonomist|Food safety specialist|Radiation protection officer"),
    "College or vocational teacher": ("232", "Vocational teacher|Police trainer|Maritime instructor"),
    "Trainer or education adviser": ("235", "ICT trainer|Language school teacher|Education inspector"),
    "Financial analyst": ("241", "Securities analyst|Insurance rating analyst|Middle office analyst"),
    "Business consultant": ("242", "Business coach|Corporate trainer|Lean manager"),
    "Sales rep": ("243", "Technical sales representative|Medical sales representative|ICT account manager"),
    "IT administrator": ("252", "System administrator|Network administrator|System configurator"),
    "Engineering technician": ("311", "Electrical technician|Quality technician|Drafter"),
    "Site or factory supervisor": ("312", "Site supervisor|Production supervisor|Assembly supervisor"),
    "Power or water plant operator": ("313", "Power plant operator|Wastewater technician|Refinery operator"),
    "Lab technician": ("314", "Scientific laboratory technician|Biotechnical technician|Agricultural technician"),
    "Ship's engineer": ("315", "Marine chief engineer|Ship duty engineer|Fisheries engineer"),
    "Pharmacy or lab assistant": ("321", "Pharmacy assistant|Medical laboratory assistant|Radiation therapist"),
    "Healthcare assistant": ("322 323 325 532", "Hospital porter|Home care aide|Physiotherapy assistant"),
    "Insurance or loans officer": ("331", "Loan officer|Claims handler|Property appraiser"),
    "Buyer": ("332", "Purchaser|Purchase planner|Timber trader"),
    "Import export agent": ("333", "Shipping agent|Forwarding manager|Customs agent"),
    "Office manager": ("334", "Medical practice manager|Legal administrative assistant|Contact centre supervisor"),
    "Civil servant": ("335", "Passport officer|Licensing officer|Pensions administrator"),
    "IT technician": ("351 352", "Network technician|Data centre operator|Webmaster"),
    "Payroll or accounts clerk": ("431", "Payroll clerk|Tax clerk|Insurance clerk"),
    "Debt collector": ("421", "Pawnbroker|Insurance collector"),
    "Transport or stock planner": ("432", "Taxi controller|Bus route supervisor|Stock clerk"),
    "Housekeeper or caretaker": ("515", "Building caretaker|Butler|Housekeeping supervisor"),
    "Fast food or petrol station worker": ("524", "Food service worker|Petrol station attendant|Rental agent"),
    "Farm worker": ("611 612 921", "Fruit picker|Vineyard worker|Animal breeder"),
    "Fish farm worker": ("622", "Aquaculture technician|Deep-sea fishery worker|Hatchery worker"),
    "Metalworker": ("721 722", "Riveter|Tool grinder|Drilling machine operator"),
    "Industrial mechanic": ("723", "Crane technician|Machinery mechanic|Construction equipment technician"),
    "Craft maker": ("731", "Woodcarver|Metal engraver|Brush maker"),
    "Printer": ("732", "Screen printer|Digital printer|Typesetter"),
    "Telecoms or electronics technician": ("741 742", "Fibre optic installer|Security alarm technician|Electronics repairer"),
    "Food maker": ("751", "Coffee roaster|Dairy products maker|Cheese maker"),
    "Woodworker": ("752", "Woodturner|Pallet maker|Wood sander"),
    "Clothes maker": ("753", "Sewing machinist|Clothing cutter|Tanner"),
    "Quality inspector": ("754", "Product inspector|Textile inspector|Assembly inspector"),
    "Miner or driller": ("811", "Miner|Tunnel boring machine operator|Quarry worker"),
    "Machine operator": ("812 813 814 815 816 817 818", "Packaging machine operator|Paper machine operator|Sewing machine operator"),
    "Factory worker": ("821 932", "Assembler|Hand packer|Production line worker"),
    "Railway worker": ("831", "Train dispatcher|Signaller|Shunter"),
    "Crane or digger operator": ("834", "Tower crane operator|Excavator operator|Bulldozer operator"),
    "Laundry worker": ("912", "Clothes presser|Linen room attendant"),
    "Road worker": ("931", "Road marker|Rail layer|Labourer"),
    "Shelf stacker": ("933", "Shelf filler|Stock assistant"),
    "Porter or attendant": ("962", "Hotel porter|Usher|Cloakroom attendant"),
}

# Friendlier names for official ones
RENAME = {
    "nurse responsible for general care": "nurse",
    "paramedic in emergency responses": "paramedic",
    "specialised doctor": "specialist doctor",
    "general practitioner": "doctor (GP)",
    "general veterinarian": "vet",
    "dental practitioner": "dentist",
    "infantry soldier": "soldier",
    "flower and garden specialised seller": "florist",
    "cargo vehicle driver": "lorry driver",
    "car and van delivery driver": "delivery driver",
    "real estate agent": "estate agent",
    "aesthetician": "beautician",
    "body artist": "tattoo artist",
    "disc jockey": "DJ",
    "circus artist": "circus performer",
    "variety artist": "magician or variety performer",
    "minister of religion": "priest, imam or minister",
    "pet sitter": "dog walker or pet sitter",
    "vlogger": "YouTuber",
    "professional athlete": "footballer or pro athlete",
    "video and motion picture editor": "video editor",
    "member of parliament": "politician (MP)",
    "lawyer": "lawyer or solicitor",
    "fisheries deckhand": "fisherman",
    "vehicle technician": "car mechanic",
    "tourist guide": "tour guide",
    "house builder": "builder",
    "building construction worker": "construction worker",
    "bank teller": "bank cashier",
    "swimming facility attendant": "lifeguard or pool attendant",
    "digital games developer": "game developer",
    "digital games designer": "game designer",
    "funeral services director": "funeral director",
    "construction painter": "painter and decorator",
    "artistic painter": "painter (artist)",
    "pizzaiolo": "pizza chef",
    "sports official": "referee",
    "pest management worker": "pest controller",
    "door supervisor": "bouncer",
    "urban planner": "town planner",
    "actuarial consultant": "actuary",
    "exhibition curator": "museum curator",
    "presenter": "TV or radio presenter",
    "tile fitter": "tiler",
    "bee breeder": "beekeeper",
    "aircraft groomer": "aircraft cleaner",
}

# Our rough guess at how much likelier a player is to have (or pick) these jobs than an obscure one. Not survey data.
EVERYDAY = """
nurse responsible for general care|primary school teacher|chef|cook|waiter/waitress|barista|plumber|carpenter|bricklayer|hairdresser
police officer|firefighter|paramedic in emergency responses|lawyer|accountant|software developer|web developer|data scientist|shop assistant
cashier|receptionist|taxi driver|train driver|flight attendant|general veterinarian|landscape gardener|vehicle technician|architect
civil engineer|mechanical engineer|electrical engineer|photographer|musician|actor/actress|writer|translator|librarian|psychologist
dental practitioner|pharmacist|optician|physiotherapist|midwife|specialised doctor|general practitioner|real estate agent|bank teller|baker
personal trainer|dancer|vlogger|video and motion picture editor|graphic designer|interior designer|digital games developer|postman/postwoman
security guard|infantry soldier|judge|minister of religion|early years teacher|secondary school teaching assistant|primary school teaching assistant
marketing manager|project manager|barber|aesthetician|tailor|welder|roofer|locksmith|call centre agent|singer|cargo vehicle driver
car and van delivery driver|house builder|warehouse worker|office clerk|secretary|human resources officer|recruitment consultant|kitchen assistant
construction painter|nanny|professional athlete|travel agent|tourist guide|tutor|body artist|chief executive officer|flower and garden specialised seller
nurse assistant|management assistant|ICT help desk agent|sales account manager|building construction worker|police detective|farm manager
Secondary school teacher|University lecturer|Shop manager|Social worker|Journalist|Electrician|Butcher|Bartender|Pilot|Cleaner|Care worker
Childcare worker|Fashion designer|Farmer|Bus driver
"""
WELL_KNOWN = """
3D animator|ICT network engineer|ICT security administrator|actuarial consultant|acupuncturist|advertising copywriter
aerospace engineer|air force pilot|air traffic controller|ambassador|animal groomer|animal shelter worker|animator
anthropologist|archaeologist|archivist|art director|astrologer|astronaut|astronomer|auctioneer|audiologist|bee breeder
bicycle mechanic|biologist|biomedical engineer|blacksmith|bodyguard|book editor|botanist|cabin crew manager
carpet fitter|chaplain|chemical engineer|chemist|chimney sweep|chiropractor|chocolatier|choreographer|circus artist
coastguard watch officer|composer|confectioner|conservator|court reporter|criminologist|crossing guard|customs officer
dance teacher|data analyst|database administrator|dental hygienist|dental technician|diagnostic radiographer|dietitian
digital games designer|digital games tester|diplomat|disc jockey|dog trainer|door supervisor|door to door seller
driving instructor|economist|editor-in-chief|embalmer|ethical hacker|event manager|exhibition curator|farrier|fashion model
financial planner|financial trader|fisheries deckhand|football coach|forest ranger|fortune teller|fundraising manager
funeral services director|furniture restorer|geologist|glass-blower|goldsmith|government minister|groom
guitar maker|helicopter pilot|historian|horse trainer|ice-skating coach|illustrator|industrial designer|insurance broker
intelligence officer|jeweller|jewellery designer|kitchen unit installer|land surveyor|landscape architect|legal assistant
lift technician|make-up artist|marine biologist|market vendor|mathematician|mayor|medium|member of parliament|meteorologist
milliner|missionary|monk/nun|motorcycle delivery person|mountain guide|music producer|music teacher|navy officer|news anchor
newspaper editor|notary|nuclear engineer|occupational therapist|online marketer|optometrist|osteopath|parking valet
pastry chef|personal shopper|personal stylist|pest management worker|pet sitter|pharmacy technician|philosopher
photojournalist|physicist|pizzaiolo|plasterer|presenter|primary school head teacher|prison officer|private detective
probation officer|producer|product manager|production potter|psychic|psychotherapist|public relations officer|puppeteer
quantity surveyor|radio producer|radiographer|recording studio technician|refuse collector|robotics engineer|sailor|sculptor
secondary school head teacher|set designer|ship captain|shoe repairer|shoemaker|sign language interpreter|silversmith
ski instructor|sommelier|special educational needs teacher|speech and language therapist|speechwriter|sports coach
sports official|stage director|stand-up comedian|stock broker|stock trader|stonemason|store detective|street food vendor
street performer|street sweeper|stunt performer|swimming facility attendant|tax advisor|tile fitter|toxicologist
train conductor|tram driver|tree surgeon|upholsterer|urban planner|user interface designer|variety artist|vehicle cleaner
proofreader|library assistant|hotel concierge|emergency medical dispatcher|data entry clerk|business analyst|cloud engineer
phlebotomist|life coach|interpreter|tennis coach|taxidermist|toymaker|shepherd|stage manager|head chef|bank manager
youth worker|career guidance advisor|special forces officer|environmental engineer|biochemist|mortgage broker|tax inspector
flight instructor|marine engineer|podiatrist|artificial intelligence engineer|construction scaffolder|forklift operator|bicycle courier
veterinary nurse|watch and clock repairer|weather forecaster|wedding planner|window cleaner|zookeeper
"""


def split_names(text):
    return [name for name in text.replace("\n", "|").split("|") if name]


POPULARITY = {name: 5 for name in split_names(WELL_KNOWN)} | {name: 16 for name in split_names(EVERYDAY)}

# Where ESCO's matching table has no good O*NET match, use this O*NET job's ratings
BEST_MATCH = {
    "midwife": "29-1161",
    "vlogger": "27-2012",
    "body artist": "27-1012",
    "recruitment consultant": "13-1071",
}
