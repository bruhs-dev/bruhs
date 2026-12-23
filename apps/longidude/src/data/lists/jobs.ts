import { list } from "../list.ts";

// In: everyday names for paid work, public office, religious life and army ranks, plus old trades people still know by name.
// Out: crimes, hobbies, royal titles, one company's ranks, and fields such as "nursing". A subject or place is only added
// where people say it as one name ("Math teacher", "Bus driver"). "arts" is "?" for sport, news and most design. "build" is
// "?" for engineers, for people who draw or direct the work, and for makers of small or soft things. "health" is "?" for
// care, complementary medicine, vets and lab science. "food" and "animals" are "?" where a farm or a boat may have neither.
export default list({
	id: "jobs",
	one: "job",
	source: [
		"https://en.wikipedia.org/wiki/List_of_scientific_occupations",
		"https://en.wikipedia.org/wiki/List_of_healthcare_occupations",
		"https://en.wikipedia.org/wiki/List_of_artistic_occupations",
		"https://en.wikipedia.org/wiki/List_of_construction_trades",
		"https://en.wikipedia.org/wiki/List_of_obsolete_occupations",
		"https://www.onetcenter.org/",
	],
	checked: "2026-12-22",
	facts: {
		health: { ask: "job in health care", miss: "That one isn't in health care." },
		food: { ask: "job working with food or drink", miss: "That one doesn't work with food or drink." },
		arts: { ask: "job in the arts or entertainment", miss: "That one isn't in the arts or entertainment." },
		build: { ask: "job building or repairing things", miss: "That one doesn't build or repair things." },
		law: { ask: "job in law, the police or the armed forces", miss: "That one isn't in law, the police or the armed forces." },
		animals: { ask: "job working with animals", miss: "That one doesn't work with animals." },
	},
	names: `
		*911 operator = *999 operator, Emergency dispatcher, 911 dispatcher | law?
		Abbot
		Academic = Scholar
		*Accountant
		*Acrobat = Tumbler | arts
		*Activist
		*Actor = *Actress | arts
		*Actuary
		*Acupuncturist | health?
		*Administrative assistant = *Administrator, *Office administrator, Admin assistant
		*Admiral | law
		*Advertising executive = Ad executive
		*Aerospace engineer = *Aeronautical engineer | build?
		Agronomist | food?
		*Aid worker = *Charity worker, Humanitarian worker
		Air marshal = Sky marshal | law
		*Air traffic controller
		*Aircraft mechanic = *Airplane mechanic, Aircraft engineer | build
		Airman | law
		Allergist | health
		*Ambassador
		*Ambulance driver | health
		*Analyst
		*Anesthesiologist = *Anaesthetist, Anesthetist, Anaesthesiologist | health
		Animal behaviorist = Animal behaviourist, Dog behaviorist, Dog behaviourist | animals
		*Animal rescuer = Animal rescue worker, Animal shelter worker| animals
		*Animal trainer | animals arts?
		*Animator | arts
		*Announcer | arts?
		*Anthropologist
		*Antique dealer = Antiques dealer | arts?
		*App developer | build?
		Apple picker | food
		Appliance repairman = Appliance technician | build
		Appraiser = Valuer
		*Apprentice
		Aquarist = Aquarium worker, Aquarium keeper | animals
		Arbitrator | law?
		*Archaeologist = *Archeologist
		*Archbishop
		*Architect | arts? build?
		Archivist
		Armorer = Armourer | build? law?
		Arms dealer
		Army cook | food law
		Army doctor = Military doctor | health law
		*Army officer = *Officer, *Naval officer, Military officer, Navy officer | law
		Aromatherapist | health?
		Art critic | arts
		*Art dealer | arts
		Art director | arts
		Art restorer = Conservator | build? arts?
		*Art teacher | arts?
		Art therapist | health arts?
		*Artist | arts
		Artistic director | arts
		Assembler | build
		*Assistant
		Assistant director | arts
		*Assistant manager
		Astrobiologist
		*Astrologer | arts?
		*Astronaut = Cosmonaut
		*Astronomer
		Astrophysicist
		*Athlete = *Sportsman, Sportswoman, Sportsperson | arts?
		*Attorney general | law
		*Au pair
		*Auctioneer
		Audiologist | health
		*Auditor
		*Author | arts
		Automotive engineer | build?
		*Babysitter
		*Backup dancer = Backing dancer | arts
		*Backup singer = *Backing singer | arts
		*Baggage handler
		Bagger | food?
		Bagpiper = Piper | arts
		Bail bondsman | law
		*Bailiff | law
		*Baker | food
		*Ballet dancer = *Ballerina | arts
		Balloon artist | arts
		*Bank manager
		*Bank teller = *Teller, *Bank clerk, Bank cashier
		*Banker
		Bar manager | food
		Barback | food
		*Barber
		*Barista | food
		*Barrister | law
		*Bartender = *Barman, *Barmaid, Barkeep, Barkeeper | food
		*Baseball player | arts?
		Basket weaver = Basket maker | arts? build?
		Basketball coach
		*Basketball player | arts?
		*Bassist = Bass player, Bass guitarist | arts
		*Beautician = *Beauty therapist, *Cosmetologist, *Esthetician, Aesthetician
		Beefeater = King's guard, Royal guard | law?
		*Beekeeper = Apiarist | animals food?
		Bell ringer
		Belly dancer | arts
		Best boy | arts
		Bike mechanic = Bicycle mechanic, Bicycle repairman, Bike repairman | build
		Bingo caller | arts?
		Biochemist | health?
		Biographer | arts
		*Biologist | animals?
		*Biology teacher
		Biomedical engineer | health? build?
		Biomedical scientist | health
		*Bishop
		*Blacksmith = Smith | build
		*Blogger | arts?
		Boatswain | law?
		Body double | arts
		Body piercer = Piercer
		Bodybuilder | arts?
		*Bodyguard = Close protection officer, Minder | law?
		Boilermaker | build
		*Bomb disposal expert = Bomb disposal officer, Bomb disposal technician | law
		Bookbinder | build?
		*Bookkeeper
		*Bookmaker = *Bookie
		*Bookseller = Bookshop owner
		Boom operator | arts
		*Border patrol agent = *Border guard, Border force officer | law
		*Botanist
		*Bouncer | law?
		*Bounty hunter | law?
		*Boxer | arts?
		Brakeman
		Branch manager
		Brand manager
		*Brewer = Brewmaster | food
		*Bricklayer = Brickie, Brick mason | build
		*Bridge builder | build
		Brigadier | law
		Bugler | arts law?
		*Builder = *Construction worker, Construction laborer | build
		*Building inspector = Home inspector | build?
		Bulldozer driver = Bulldozer operator, Digger driver, Excavator operator, Heavy equipment operator | build?
		Bursar
		Bus conductor
		*Bus driver = Coach driver
		*Busboy = Busser | food
		Business analyst
		*Business owner
		*Businessman = *Businesswoman, *Businessperson
		*Busker = *Street performer | arts
		*Butcher | food animals?
		*Butler | food?
		*Buyer = Purchasing manager
		Cabin boy
		*Cabinetmaker | build
		*Cable guy = Cable installer | build
		*Caddie = Caddy
		Cage fighter = MMA fighter, UFC fighter | arts?
		*Cake decorator = *Cake maker | food arts?
		*Call center worker = *Call centre worker, Call center agent, Call centre agent, Call center operator
		Calligrapher | arts
		*Cameraman = *Camera operator, Camerawoman | arts
		*Camp counselor = Camp counsellor
		*Campaign manager
		Candlemaker | build?
		*Captain = Army captain | law?
		Car detailer
		*Car salesman = *Car dealer
		*Car washer = Car wash attendant
		*Cardinal
		*Cardiologist = *Heart doctor, Heart specialist | health
		Career counselor = Careers advisor, Career coach, Careers adviser
		*Caregiver = *Carer, *Care worker, Care assistant, Care home worker | health?
		Carhop | food
		Caricaturist | arts
		*Carpenter = Chippy | build
		Carpet cleaner
		*Carpet fitter = Carpet layer, Carpet installer, Floor layer, Flooring installer, Floor fitter | build
		*Cartographer = *Mapmaker | arts?
		*Cartoonist | arts
		*Cashier = *Checkout assistant, Checkout operator, Till operator
		*Casting director | arts
		*Caterer | food
		*Cattle farmer = Beef farmer | animals food?
		Cavalryman | law animals
		*Celebrity chef = *TV chef | food arts
		*Cellist | arts
		*Certified public accountant = Chartered accountant, ~CPA
		*Chairman = Chairwoman, Chairperson
		Chancellor
		*Chaplain | law?
		*Chauffeur = *Limo driver, Limousine driver
		*Cheerleader | arts?
		Cheesemaker | food
		Cheesemonger | food
		*Chef | food
		*Chemical engineer | build?
		*Chemist | health?
		*Chemistry teacher
		Chess player | arts?
		*Chicken farmer = Poultry farmer | animals food?
		*Chief executive officer = *~CEO, *Chief executive
		Chief financial officer = *~CFO, Finance director
		Chief operating officer = ~COO
		Chief technology officer = ~CTO
		Child psychologist | health?
		*Childminder = *Childcare worker, *Daycare worker, Child care provider, Nursery worker, Nursery nurse
		Children's author = Children's book author | arts
		*Chimney sweep
		*Chiropractor | health
		*Chocolatier = *Chocolate maker | food
		Choir singer = Chorister, Choirboy | arts
		Choirmaster = Choir director | arts
		*Choreographer | arts
		*Cinematographer = Director of photography | arts
		*Circus performer | arts animals?
		*City planner = *Town planner, *Urban planner | build?
		*Civil engineer | build?
		*Civil servant = *Government worker, Public servant
		Claims adjuster = Loss adjuster, Insurance adjuster, Claims handler
		Clarinetist = Clarinettist | arts
		*Cleaner = *Cleaning lady, *House cleaner, Charwoman
		*Clergyman = Cleric, Clergywoman
		*Clerk = *Office clerk, *Office worker
		Climatologist = Climate scientist
		Clinical psychologist | health
		Cloakroom attendant = Coat checker
		*Clown | arts
		*Coach = *Sports coach
		Coachbuilder | build
		Coachman = Carriage driver | animals
		*Coal miner
		*Coastguard = Coast guard officer | law?
		*Cobbler = *Shoemaker, Shoe repairer, Cordwainer | build
		Cocktail waitress | food
		Coffee roaster | food
		*Colonel | law
		*Columnist = Gossip columnist | arts?
		Combat engineer = Sapper | build? law
		*Comedian = *Stand-up comedian, *Comic, Stand-up comic, Comedienne | arts
		*Comic book artist | arts
		*Commander | law
		*Commentator = *Sports commentator, *Sportscaster | arts?
		Commis chef | food
		Commodore | law
		*Composer | arts
		*Computer engineer = Hardware engineer | build?
		*Computer scientist
		Concept artist | arts
		*Concierge
		Concrete finisher = Cement mason | build
		*Conductor = Orchestra conductor | arts
		Confectioner = *Candy maker, Sweet maker | food
		*Congressman = *Congresswoman, *Representative | law?
		*Conservationist = Environmentalist | animals?
		*Consultant
		*Content creator | arts?
		Contortionist | arts
		*Contractor = *General contractor | build?
		Conveyancer | law
		*Cook | food
		Cookbook author | food arts?
		Cookery teacher = Cooking teacher, Home economics teacher, Cooking instructor | food
		Cooper = Barrel maker | build?
		Copilot = First officer | law?
		Coppersmith | build?
		Copy editor = Subeditor | arts?
		*Copywriter | arts?
		Corn farmer | food
		*Coroner | health? law?
		*Corporal | law
		Corporate lawyer | law
		Correspondent = Foreign correspondent, War correspondent | arts?
		Cosmologist
		*Costume designer | arts build?
		Councillor = *Councilman, Councilwoman, Councilor, City councilman
		*Counselor = *Counsellor | health?
		*Courier = *Bike messenger, Bike courier, Bicycle courier
		Court clerk = Clerk of the court | law
		Court jester = *Jester | arts
		*Court reporter | law
		Courtroom sketch artist = Court artist, Courtroom artist, Sketch artist | arts law?
		*Cowboy = *Cowgirl, Cowhand, Wrangler, Gaucho | animals
		Cowherd | animals
		*Crane operator = *Crane driver | build?
		Creative director | arts?
		*Cricketer = Cricket player | arts?
		*Crime scene investigator = *~CSI, Scenes of crime officer | law
		*Criminologist | law?
		*Critic = Reviewer | arts
		Crop duster
		*Crossing guard = *Lollipop lady, Lollipop man, School crossing guard
		*Croupier = *Casino dealer, *Blackjack dealer, Poker dealer | arts?
		Cruise director | arts?
		Cryptographer = Codebreaker, Cryptologist, Cryptanalyst | law?
		Curate
		*Curator = *Museum curator | arts?
		*Customer service representative = Customer service agent, Customer service rep, Customer service advisor, Customer service assistant
		*Customs officer = Customs agent | law?
		*Cybersecurity analyst = Security analyst, Cybersecurity expert
		*Cyclist | arts?
		*Dairy farmer | animals food?
		*Dance teacher = *Dance instructor, Ballet teacher | arts?
		*Dancer | arts
		Darts player | arts?
		*Data analyst
		Data entry clerk = Data entry operator
		*Data scientist
		Database administrator
		*Deacon
		*Dean
		*Debt collector
		Deckhand
		*Defense attorney = *Defense lawyer, Defence lawyer, Criminal lawyer | law
		*Delivery driver = *Delivery man, Delivery boy, Delivery guy | food?
		Demolition worker = Demolition expert
		*Dental assistant = *Dental nurse | health
		*Dental hygienist = Hygienist | health
		Dental technician = Denturist | health build?
		*Dentist | health
		*Deputy = Sheriff's deputy, Deputy sheriff | law
		*Dermatologist = *Skin doctor | health
		*Designer | arts?
		*Detective = Police detective | law
		Detective inspector | law
		*Dietitian = *Dietician | health food?
		Digital artist | arts
		*Diplomat = Consul
		*Director = *Film director, *Movie director | arts
		*Disc jockey = *~DJ | arts
		*Dishwasher = *Pot washer, Kitchen porter | food?
		*Dispatcher | law?
		Distiller | food
		District nurse = Community nurse | health
		*Diver = Deep-sea diver, Scuba diver
		*Divorce lawyer = Divorce attorney| law
		*Dockworker = *Docker, *Longshoreman, Stevedore
		*Doctor = *Physician, Medical doctor | health
		*Dog breeder = Breeder | animals
		*Dog catcher = Dog warden, Animal control officer | animals law?
		*Dog groomer = *Pet groomer, Groomer | animals
		*Dog trainer | animals
		*Dog walker | animals
		Dolphin trainer | animals arts?
		*Door-to-door salesman
		*Doorman
		Doula | health
		Drag queen | arts
		*Drama teacher | arts?
		Draper
		*Dressmaker | build? arts?
		*Drill sergeant = Drill instructor | law
		*Driller
		*Driver
		Driving examiner
		*Driving instructor = Driving teacher
		Drone pilot = Drone operator | law?
		Drover = Herder, Herdsman | animals
		Drug counselor = Addiction counselor, Drug counsellor, Substance abuse counselor | health
		*Drummer | arts
		*Dry cleaner
		Dry stone waller | build
		Drywaller = Drywall installer, Dryliner | build
		Ecologist | animals?
		*Economist
		*Editor = Book editor, Newspaper editor, Magazine editor | arts?
		Egyptologist
		*Electrical engineer | build?
		*Electrician = Sparky | build
		*Elementary school teacher = *Primary school teacher, Primary teacher
		Elephant trainer = Mahout, Elephant keeper | animals
		Elevator mechanic = Lift engineer, Elevator technician, Elevator repairman | build
		*Elevator operator = Lift operator, Lift attendant
		Elvis impersonator | arts
		*Embalmer
		Embroiderer | arts?
		*Emergency medical technician = *~EMT, Ambulance technician | health
		Emergency room nurse = ER nurse, Emergency nurse, A&E nurse | health
		Endocrinologist | health
		Endodontist | health
		*Engineer | build?
		*English teacher
		Engraver | arts?
		*Entertainer = Children's entertainer | arts
		*Entomologist | animals
		*Entrepreneur
		Environmental engineer | build?
		*Epidemiologist | health
		*Equestrian = Horse rider, Show jumper | animals arts?
		Escape artist = Escapologist | arts
		*Estate agent = *Real estate agent, *Realtor, Real estate broker, Lettings agent
		Ethologist | animals
		*Event planner = *Party planner, Event organizer, Event organiser, Event manager, Events manager, Event coordinator | arts?
		Executioner = Hangman | law?
		*Executive = Business executive
		Executive producer | arts
		*Explorer
		*Exterminator = *Pest controller, Pest control worker, *Rat catcher | animals?
		*Extra = Film extra, Movie extra, Background actor | arts
		Face painter | arts?
		*Factory worker = *Assembly line worker | build?
		Faith healer | health?
		*Falconer | animals
		Family lawyer | law
		Family therapist | health
		*Farmer | food? animals?
		*Farmhand = *Farm worker, *Farm laborer, Farm labourer, Ranch hand, Agricultural worker | food? animals?
		*Farrier = Horseshoer | animals build?
		*Fashion designer = Clothes designer | arts
		*Fast food worker = Burger flipper | food
		*FBI agent = Federal agent, Special agent | law
		Fence builder = Fence installer | build
		Ferry captain = Ferryman, Boatman
		Field marshal | law
		*Fighter pilot = Air force pilot| law
		*Figure skater | arts?
		Filing clerk = File clerk
		*Film critic = *Movie critic | arts
		*Film editor = *Video editor, Movie editor | arts
		*Filmmaker | arts
		*Financial advisor = *Financial adviser, Financial planner
		*Financial analyst
		Financial controller = Comptroller, Controller
		*Fire chief
		Fire eater = Fire breather | arts
		Fire marshal = Fire inspector | law?
		*Firefighter = *Fireman, Firewoman
		First mate
		Fish farmer | animals food?
		*Fisherman = *Fisher, Fisherwoman, Angler, Trawlerman | animals? food?
		*Fishmonger | food animals?
		*Flautist = Flutist, Flute player | arts
		Fletcher | build?
		*Flight attendant = *Air hostess, *Cabin crew, *Stewardess, *Air stewardess, *Air steward, Steward | food?
		Flight instructor = Flying instructor
		*Florist = Flower seller | arts?
		Flower arranger = Floral designer | arts?
		Foley artist | arts
		Food blogger | food arts?
		*Food critic = Restaurant critic | food arts?
		*Food delivery driver = Takeaway driver | food
		Food inspector | food
		Food packer | food
		*Food scientist = Food technologist | food
		Food stylist | food arts?
		Food taster | food
		Food writer | food arts?
		*Football coach = *Soccer coach
		Football manager | arts?
		*Footballer = *Football player, *Soccer player | arts?
		Footman
		Foreign minister = Foreign secretary
		*Foreman = Site manager, Construction manager | build?
		Forensic pathologist | law? health?
		*Forensic scientist = Forensic analyst| law?
		*Forester
		*Forklift driver = *Forklift operator
		*Fortune teller = *Palm reader, Tarot reader, Clairvoyant | arts?
		*Freelancer
		*French teacher
		Fruit farmer = Orchardist | food
		*Fruit picker | food
		Fry cook = Short-order cook | food
		Fund manager = Hedge fund manager, Portfolio manager
		*Fundraiser
		*Furniture maker | build
		Furniture restorer | build
		Gallery owner | arts
		Gambler
		*Game show host = Quiz show host, *Quizmaster | arts
		Game warden | animals law?
		*Gamekeeper | animals
		*Garbage collector = *Garbage man, *Bin man, *Dustman, *Trash collector, *Refuse collector, *Trash man, *Sanitation worker, Waste collector, Bin collector
		Garden designer | arts? build?
		*Gardener
		Gas engineer = Gas fitter, Heating engineer, Boiler engineer, Gasman | build
		*Gas station attendant = *Petrol station attendant, Petrol pump attendant, Gas attendant
		*Gastroenterologist | health
		Gemologist
		Genealogist
		*General = Army general | law
		*General practitioner = *Family doctor, ~*GP, Family physician, Primary care physician | health
		Genetic counselor | health
		*Geneticist | health?
		Geographer
		*Geography teacher
		*Geologist
		Geriatrician | health
		Ghost hunter
		*Ghostwriter | arts
		Gladiator | arts?
		*Glassblower | arts? build?
		*Glazier = *Window fitter, Window installer | build
		*Goalkeeper = *Goalie | arts?
		Goatherd = Goat farmer | animals
		*Gold miner
		*Goldsmith | build? arts?
		*Golfer = Golf player | arts?
		*Gondolier
		*Governess
		*Governor
		Grape picker | food
		*Graphic designer | arts
		*Gravedigger
		*Greengrocer | food
		Greenkeeper = Greenskeeper
		Greeter
		Grip = Key grip | arts
		*Grocer | food
		Groom | animals
		*Groundskeeper = *Groundsman
		*Guidance counselor = *School counselor, Guidance counsellor, School counsellor
		Guitar teacher | arts?
		*Guitarist = Guitar player | arts
		Gunner = Artilleryman | law
		Gunsmith | build
		*Gymnast | arts?
		*Gynecologist = *Gynaecologist, *~OB-GYN | health
		Haberdasher
		*Hacker = Ethical hacker, Penetration tester
		*Hairdresser = *Hairstylist, Hair colorist
		*Handyman = Handywoman, Odd-job man | build
		Harbormaster = Harbourmaster
		*Harpist | arts
		*Head chef = Executive chef, Chef de cuisine | food
		Head waiter = Maître d' | food
		*Health inspector = Environmental health officer | health? food? law?
		Health visitor | health
		*Heart surgeon = Cardiac surgeon, Cardiothoracic surgeon, Cardiovascular surgeon | health
		*Helicopter pilot | law?
		Hematologist = Haematologist | health
		Herbalist | health?
		Herpetologist | animals
		*High school teacher = *Secondary school teacher, Secondary teacher
		*Historian
		*History teacher
		*Hockey player = Ice hockey player | arts?
		Home health aide | health
		*Homemaker = *Housewife, Househusband, Stay-at-home mom, Stay-at-home mum, Stay-at-home dad, Stay-at-home parent | food?
		Homeopath | health?
		Horse breeder | animals
		*Horse trainer = Racehorse trainer | animals
		Horse whisperer | animals
		Horticulturist
		Hospital administrator = Hospital manager | health
		*Hospital porter = Orderly | health
		*Host = *Hostess | food? arts?
		*Hot dog vendor = Hot dog seller | food
		*Hotel manager
		*Hotel owner = Hotelier
		Hotel receptionist
		House sitter
		*Housekeeper | food?
		Housemaster
		*Human resources manager = *HR manager, HR officer, Personnel manager, Human resources officer
		Human rights lawyer | law
		*Hunter = Huntsman | animals? food?
		*HVAC technician = Air conditioning technician, Air conditioning engineer, Refrigeration technician | build
		Hydrologist
		Hypnotherapist | health?
		*Hypnotist | health? arts?
		*Ice cream man = *Ice cream truck driver, Ice cream van driver, Ice cream seller | food
		Ice sculptor = Ice carver | arts
		*Ice skater = Skater | arts?
		Ichthyologist | animals
		*Illustrator | arts
		*Imam
		*Immigration officer | law?
		Immunologist | health
		Impressionist = Impersonator, Celebrity impersonator | arts
		Industrial designer = Product designer | arts?
		Industrial engineer | build?
		Infantryman = Foot soldier | law
		*Influencer = Social media influencer | arts?
		Innkeeper | food?
		*Inspector | law?
		*Instructor
		Insulation installer = Insulator | build
		*Insurance agent = Insurance broker, *Insurance salesman
		Intensive care nurse = ICU nurse | health
		*Interior designer = *Interior decorator | arts?
		*Intern
		Internist | health
		*Interpreter = Sign language interpreter
		*Inventor | build?
		*Investment banker
		*Investor
		Invigilator = Proctor
		Ironmonger
		*Ironworker = Steel erector, Steel fixer | build
		IT consultant
		IT manager
		*IT technician = *Computer technician, *IT support, IT support technician, Computer repairman, IT specialist | build?
		*Janitor = *Custodian, *Caretaker | build?
		*Jeweler = *Jeweller | build? arts?
		Jewelry designer = Jewellery designer | arts?
		*Jockey | animals arts?
		*Joiner | build
		*Journalist = Newspaper reporter | arts?
		*Judge | law
		*Juggler | arts
		Karate teacher = Karate instructor
		Kennel worker = Kennel assistant, Kennel owner | animals
		*Keyboardist | arts
		*Kindergarten teacher
		*Kitchen assistant = Kitchen hand, Kitchen helper | food
		Kitchen fitter = Kitchen installer | build
		Knight | law?
		Knitter | arts? build?
		*Lab technician = Laboratory technician, *Lab assistant, Laboratory assistant | health?
		*Laborer = *Labourer, Day laborer| build?
		Lactation consultant | health
		Lamplighter
		*Landlord = *Landlady
		Landscape architect = Landscape designer| arts? build?
		*Landscaper = *Landscape gardener | build?
		Language teacher
		Laundry worker = Launderer, Laundress, Washerwoman
		Law clerk | law
		*Lawyer = *Attorney | law
		Leatherworker | build?
		*Lecturer = University lecturer
		Legal secretary | law
		Legislator | law?
		Lexicographer
		*Librarian
		*Lieutenant | law
		*Life coach | health?
		*Lifeguard
		*Lighthouse keeper
		Lighting designer | arts
		Lighting technician = Gaffer, Lighting engineer | arts
		*Line cook | food
		Lineman = Lineworker, Power line worker | build
		Linesman
		*Linguist
		*Lion tamer | animals arts
		Literary agent | arts?
		*Loan officer
		*Lobbyist
		Lobster fisherman = Lobsterman, Crab fisherman | animals? food?
		Location scout | arts
		*Locksmith | build
		Logistics manager
		*Lumberjack = *Logger, Woodcutter, Woodsman
		*Lunch lady = *Dinner lady, *Cafeteria worker, School cook | food
		Luthier = Guitar maker, Violin maker | build arts?
		Lyricist | arts
		*Machine operator | build?
		*Machinist | build?
		*Magician = *Illusionist, Conjurer | arts
		*Magistrate = Justice of the peace | law
		*Maid = *Housemaid, *Chambermaid
		*Maintenance worker = *Repairman, *Maintenance man, Maintenance technician, Maintenance engineer | build
		*Major | law
		*Makeup artist | arts?
		Mall Santa | arts?
		Management consultant = Business consultant
		*Manager = General manager
		*Managing director = *Company director
		*Manicurist = *Nail technician, *Nail tech, Nail artist
		*Marine | law
		*Marine biologist | animals
		Marine engineer | build?
		*Market trader = Stallholder, Market seller, Market stall holder | food?
		*Marketing manager = Marketing executive, Marketer, Marketing director
		*Marriage counselor = Marriage counsellor, Couples therapist | health?
		Marshal = US Marshal | law
		Martial arts instructor
		Mascot | arts?
		*Massage therapist = *Masseuse, *Masseur | health?
		Master of ceremonies = ~MC, Emcee, Compere | arts
		*Matador = *Bullfighter, Toreador | animals arts?
		*Matchmaker
		*Math teacher = *Maths teacher
		*Mathematician
		Matron | health
		*Mayor
		Meat packer | food animals?
		*Mechanic = *Car mechanic, *Auto mechanic, Motor mechanic, Garage mechanic | build
		*Mechanical engineer | build?
		Mediator | law?
		Medic = Army medic, Combat medic | health law
		*Medical examiner | health? law?
		Medical researcher = Medical scientist | health?
		Medical secretary = *Medical receptionist, Dental receptionist | health
		*Member of Parliament = *~MP | law?
		*Mercenary | law?
		Merchandiser
		*Merchant
		*Messenger
		Metallurgist
		*Metalworker = Sheet metal worker | build
		*Meteorologist = *Weather forecaster
		*Meter reader
		*Microbiologist | health?
		*Middle school teacher
		*Midwife = Nurse-midwife | health
		Military police officer = Military policeman | law
		Milkmaid = Dairymaid, Milker | animals food?
		*Milkman | food
		*Miller | food
		Milliner = *Hatmaker, Hatter | arts? build?
		Millwright | build
		*Mime = Mime artist | arts
		*Miner
		Mineralogist
		Mining engineer | build?
		*Minister
		*Missionary
		Mixologist | food
		*Model = *Fashion model, *Supermodel, Catwalk model | arts?
		Model maker | build
		*Monk
		*Mortgage broker = Mortgage advisor, Mortgage adviser
		*Motivational speaker = Public speaker | arts?
		Mountain guide
		*Mountie = Mounted police officer | law animals?
		*Mover = *Removal man, Furniture mover, Removals man
		*Movie star = *Film star | arts
		Muralist = Mural painter | arts
		Museum guide = Docent | arts?
		Musher = Dog sledder | animals
		Music critic | arts
		*Music producer = *Record producer | arts
		*Music teacher | arts?
		Music therapist | health arts?
		*Musician | arts
		Mycologist
		Mystery shopper
		*Nanny
		*Naturalist | animals?
		Naturopath | health?
		Naval architect | build?
		*Navigator | law?
		*Navy SEAL | law
		Neonatologist | health
		Nephrologist = Kidney doctor | health
		Network engineer | build?
		*Neurologist | health
		*Neuroscientist | health?
		*Neurosurgeon = *Brain surgeon | health
		*News anchor = *Newsreader, *Newscaster, *News presenter, Anchorman | arts?
		*Newsagent
		Newspaper seller = News vendor
		Ninja | law?
		*Notary = *Notary public | law
		*Novelist | arts
		Nuclear engineer | build?
		Nuclear physicist
		*Nun
		*Nurse = *Registered nurse, Staff nurse, ~RN | health
		*Nurse practitioner | health
		Nursemaid
		*Nursing assistant = Healthcare assistant, Nurse's aide, Nursing aide, Certified nursing assistant, ~CNA | health
		*Nutritionist | health? food?
		*Obstetrician | health
		*Occupational therapist | health
		*Oceanographer
		*Office manager
		*Oil rig worker = *Oil worker, Oil driller, Roughneck, Roustabout | build?
		*Oncologist = *Cancer doctor | health
		*Opera singer | arts
		*Ophthalmologist = *Eye doctor, Eye surgeon | health
		*Optician | health
		*Optometrist | health
		Oral surgeon = Maxillofacial surgeon, Dental surgeon | health
		*Organist | arts
		*Ornithologist | animals
		*Orthodontist | health
		*Orthopedic surgeon = Orthopaedic surgeon, Orthopedist | health
		Orthotist | health
		Osteopath | health
		Otolaryngologist = ENT doctor, ENT specialist, Ear nose and throat doctor, Otorhinolaryngologist | health
		*Packer
		*Painter | arts build?
		*Painter and decorator = *House painter, *Decorator | build?
		*Paleontologist = *Palaeontologist | animals?
		Panel beater | build
		*Paparazzi = Paparazzo | arts?
		*Paper boy = *Paper girl, Newspaper boy, Newspaper delivery boy
		Paperhanger = Wallpaper hanger, Wallpaperer | build?
		*Paralegal = *Legal assistant | law
		*Paramedic | health
		Paratrooper | law
		*Park ranger = *Ranger, *Forest ranger | animals? law?
		*Parking attendant = Parking lot attendant, Car park attendant
		*Parole officer | law
		*Pastor = *Preacher
		*Pastry chef = Pâtissier | food
		Patent attorney = Patent lawyer | law
		*Pathologist | health
		*Pawnbroker
		*Payroll clerk = Payroll officer
		*PE teacher = *Gym teacher, Physical education teacher
		Pearl diver
		Pediatric nurse = Paediatric nurse, Children's nurse | health
		*Pediatrician = *Paediatrician, Children's doctor| health
		Pedicurist
		Percussionist | arts
		Performance artist | arts
		*Perfumer = Perfume maker
		Periodontist | health
		*Personal assistant = *~PA, *Executive assistant
		Personal injury lawyer | law
		*Personal shopper
		*Personal trainer = *Fitness instructor, *Fitness trainer, *Gym instructor, Fitness coach | health?
		*Pet shop owner = Pet store owner| animals
		Pet shop worker = Pet store worker | animals
		*Pet sitter = Dog sitter, Cat sitter | animals
		Petroleum engineer | build?
		*Pharmacist = *Druggist, Apothecary | health
		Pharmacologist | health?
		*Pharmacy technician = Pharmacy assistant | health
		*Philosopher
		Phlebotomist | health
		*Photographer | arts
		Photojournalist = Press photographer | arts?
		*Physical therapist = *Physiotherapist, Physio | health
		*Physician assistant = Physician's assistant, Physician associate | health
		*Physicist
		*Physics teacher
		*Pianist = Piano player | arts
		*Piano teacher | arts?
		Piano tuner | arts? build?
		*Pig farmer | animals food?
		Pilates instructor = Pilates teacher | health?
		*Pilot = *Airline pilot, *Airplane pilot, Aviator | law?
		Pipefitter = Steamfitter, Pipelayer | build
		*Pitcher | arts?
		*Pizza delivery driver = *Pizza delivery man, *Pizza delivery guy, Pizza delivery boy | food
		*Pizza maker = *Pizza chef, Pizzaiolo | food
		*Plasterer | build
		*Plastic surgeon = *Cosmetic surgeon | health
		*Playwright = Dramatist | arts
		Ploughman = Plowman | food?
		*Plumber | build
		*Podcaster | arts
		*Podiatrist = *Chiropodist, *Foot doctor | health
		*Poet | arts
		*Poker player | arts?
		Police captain | law
		*Police chief = *Chief of police, Chief constable, Police commissioner | law
		Police dog handler = Dog handler, K-9 handler, K-9 officer | law animals
		Police inspector | law
		*Police officer = *Policeman, *Policewoman, *Cop, *Constable, Police constable, ~PC, Bobby, Copper | law
		Police sergeant | law
		Political scientist
		*Politician | law?
		Pollster
		*Pool cleaner = *Pool boy, Pool guy
		*Pop star = *Pop singer | arts
		*Pope
		*Porter = *Bellhop, *Bellboy, Bellman
		Portrait artist = Portrait painter | arts
		*Postman = *Mailman, *Mail carrier, *Postal worker, *Postwoman, Postie, Letter carrier
		Postmaster = Postmistress
		*Potato farmer | food
		*Potter = Ceramicist | arts build?
		Practical nurse = Licensed practical nurse, ~LPN | health
		*Preschool teacher = *Nursery teacher
		*President | law?
		*Press secretary = Press officer, Spokesperson, Spokesman, Spokeswoman
		*Priest = Catholic priest
		Primatologist | animals
		*Prime minister
		*Principal = *Head teacher, *Headmaster, *Headmistress, School principal
		*Printer
		Printmaker | arts
		*Prison officer = *Prison guard, *Corrections officer, *Correctional officer, Jailer, Prison warder | law
		*Prison warden = *Warden, Prison governor | law
		*Private | law
		Private chef = *Personal chef | food
		*Private investigator = *Private detective, *Private eye | law?
		*Probation officer | law
		Process server | law
		Proctologist | health
		*Producer = *Film producer, *Movie producer | arts
		Product manager
		*Professional gamer = *Gamer, Esports player, Pro gamer | arts?
		Professional organizer = Professional organiser
		*Professor = *University professor, *College professor
		Profiler = Criminal profiler | law
		*Programmer = *Computer programmer, *Software developer, *Coder, *Developer | build?
		*Project manager
		Projectionist | arts
		Promoter = Nightclub promoter, Concert promoter | arts?
		*Proofreader | arts?
		Prop maker | arts build?
		*Property developer = *Real estate developer | build?
		Property manager
		Props master | arts build?
		*Prosecutor = *District attorney, *~DA, Public prosecutor | law
		Prospector
		Prosthetist | health build?
		Psychiatric nurse = Mental health nurse | health
		*Psychiatrist = Shrink | health
		*Psychic = *Medium | arts?
		Psychoanalyst | health?
		*Psychologist | health?
		*Psychotherapist | health
		*Public defender | law
		Public relations officer = Public relations manager, PR manager, PR officer
		*Publican = *Pub landlord, *Bar owner, Pub owner | food
		*Publicist | arts?
		*Publisher | arts?
		Pulmonologist | health
		*Puppeteer | arts
		Purser
		Quality inspector = Quality controller, Quality control inspector
		Quantity surveyor | build?
		Quarryman = Quarry worker
		*Quarterback | arts?
		Quilter | arts? build?
		*Rabbi
		*Racing driver = *Race car driver, Formula One driver, F1 driver, Racer | arts?
		Radiation therapist = Radiotherapist | health
		*Radio host = *Radio presenter, *Radio DJ, Radio announcer | arts
		*Radiographer = *X-ray technician| health
		*Radiologist | health
		*Railway worker = *Railroad worker | build?
		*Rancher = Cattle rancher | animals food?
		*Rapper | arts
		*Receptionist
		*Recruiter = Recruitment consultant, *Headhunter
		*Referee = *~Ref | arts?
		Reflexologist | health?
		*Regional manager = Area manager, District manager
		Registrar
		*Repo man = Repossession agent | law?
		*Reporter = *News reporter | arts?
		Research assistant = Research associate
		*Researcher
		Respiratory therapist | health
		*Restaurant manager | food
		*Restaurateur = *Restaurant owner | food
		Restroom attendant = Toilet attendant, Bathroom attendant
		Rheumatologist | health
		Rice farmer | food
		Rickshaw driver
		Riding instructor = Horse riding instructor, Horse riding teacher | animals
		Rigger | build?
		*Ringmaster | arts animals?
		*Road worker = Road builder, Highway worker, Paver, Navvy | build
		*Roadie | arts build?
		Robotics engineer | build?
		*Rock star | arts
		*Rocket scientist | build?
		Rodeo clown | animals arts
		Rodeo rider = Bull rider, Rodeo cowboy | animals
		*Roofer | build
		*Rugby player | arts?
		*Runner | arts?
		Saddler = Saddle maker | build?
		Safari guide | animals
		Sailmaker | build?
		*Sailor = Seaman, Mariner | law?
		Sales manager
		*Salesperson = *Salesman, *Saleswoman, *Sales representative, *Sales rep, ~Rep
		Samurai | law?
		*Saxophonist = Saxophone player | arts
		*Scaffolder | build
		School bus driver
		School inspector
		*School nurse | health
		*Science teacher
		*Scientist = Research scientist
		*Scrap dealer = Scrap metal dealer, Rag-and-bone man
		*Screenwriter = *Scriptwriter | arts
		*Scribe | arts?
		Scrub nurse = Theatre nurse, Surgical nurse | health
		Scuba instructor = Diving instructor, Scuba diving instructor
		*Sculptor = Sculptress | arts build?
		*Sea captain = *Ship captain, *Ship's captain, *Skipper, Boat captain | law?
		*Seamstress | build? arts?
		Secret Service agent | law
		*Secretary
		*Secretary of State
		*Security guard = *Guard, Security officer, *Watchman, *Night watchman | law?
		Seismologist
		*Senator | law?
		*Sergeant | law
		*Servant = Domestic worker, Manservant, Domestic servant | food?
		Session musician | arts
		Set builder | arts build
		Set decorator = Set dresser | arts
		*Set designer = Stage designer, Production designer | arts build?
		Sewer worker = Sewage worker
		Sexton = Verger
		*Sheep farmer | animals food?
		*Sheep shearer = Shearer | animals
		*Shelf stacker = Shelf stocker, Stock clerk, Stocker, Stock boy | food?
		*Shepherd = Shepherdess, Sheepherder | animals
		*Sheriff | law
		Sherpa
		*Shipbuilder = Shipwright, *Boatbuilder | build
		*Shoe shiner = Shoeshine boy, Bootblack
		*Shop assistant = *Sales assistant, *Store clerk, *Sales clerk, *Retail worker, *Sales associate, Shop worker, Retail assistant, Shop girl
		*Shopkeeper = *Shop owner, *Store owner, Storekeeper
		Showgirl | arts
		Showrunner | arts
		Sign painter = Signwriter, Sign maker | arts? build?
		Signalman = Railway signalman
		*Silversmith | build? arts?
		*Singer = *Vocalist | arts
		*Singer-songwriter | arts
		Singing teacher = Vocal coach, Voice coach | arts?
		*Skateboarder | arts?
		*Ski instructor
		Ski patroller
		*Skier | arts?
		Slaughterhouse worker = Slaughterman, Slaughterer | food? animals?
		*Snake charmer | animals arts
		Snake milker | animals
		*Sniper | law
		Snooker player | arts?
		Snowboarder | arts?
		Snowplow driver
		Soap maker | build?
		*Social media manager | arts?
		*Social worker | health?
		*Sociologist
		Soda jerk | food
		*Software engineer | build?
		Software tester
		Solar panel installer = Solar installer | build
		*Soldier = Serviceman, Servicewoman, Squaddie | law
		*Solicitor | law
		*Sommelier = Wine waiter, Wine steward | food
		*Songwriter | arts
		*Sonographer = *Ultrasound technician | health
		*Sound engineer = Audio engineer, *Sound technician, Recording engineer | arts
		*Sous chef | food
		*Spanish teacher
		*Special education teacher = Special needs teacher
		*Special effects artist = Visual effects artist | arts
		*Speech therapist = Speech and language therapist, Speech-language pathologist | health
		Speechwriter | arts?
		Spinner
		Sports agent | arts?
		Sportswriter = Sports journalist, Sports reporter | arts?
		Sprinter | arts?
		*Spy = *Secret agent, CIA agent, Intelligence officer, Intelligence agent | law?
		*Stable hand = *Stable boy, Stable girl, Stable lad | animals
		*Stage manager | arts
		*Stagehand = Stage crew | arts build?
		*State trooper = Trooper, Highway patrol officer, Highway patrolman | law
		*Station master
		Stationer
		*Statistician
		*Steelworker | build?
		Stenographer | law?
		*Stockbroker = *Broker
		Stoker
		Stonecutter | build?
		*Stonemason = *Mason | build
		Store detective | law?
		*Store manager = *Shop manager, Retail manager
		Storm chaser
		Storyteller | arts
		*Streamer = Twitch streamer | arts
		*Street artist = *Graffiti artist | arts
		*Street cleaner = *Street sweeper, Road sweeper
		*Street vendor = *Vendor, *Peddler, Pedlar, Hawker, Street seller | food?
		Structural engineer | build?
		Stunt coordinator | arts
		*Stuntman = *Stunt double, Stunt performer, Stuntwoman | arts
		*Stylist = *Fashion stylist, *Personal stylist, Wardrobe stylist | arts?
		Submariner | law
		*Substitute teacher = *Supply teacher, ~Sub
		*Sumo wrestler | arts?
		*Supermarket worker = *Grocery clerk, Grocery store worker | food?
		*Supervisor = *Team leader
		Support worker | health?
		*Supreme Court justice = Supreme Court judge, Chief justice | law
		*Surfer | arts?
		*Surgeon | health
		Surgical technician = Scrub tech| health
		*Surveyor = Land surveyor | build?
		*Sushi chef | food
		SWAT officer = Armed police officer | law
		*Swimmer | arts?
		*Swimming teacher = *Swimming instructor, *Swim instructor, *Swim coach, Swim teacher, Swimming coach
		Swineherd | animals
		Sword swallower | arts
		Swordsmith = Bladesmith | build?
		Systems administrator = Network administrator, Sysadmin
		Systems analyst
		*Tailor | build? arts?
		*Talent agent | arts
		*Talent scout = Scout | arts?
		*Talk show host = Chat show host | arts
		Tank driver | law
		Tanner
		Tap dancer | arts
		*Tattoo artist = Tattooist, Tattooer | arts?
		Tax advisor = Tax adviser, Tax consultant, Tax preparer, Tax accountant
		*Tax collector = *Tax inspector, *Taxman
		*Taxi driver = *Cab driver, *Cabbie, Cabby
		*Taxidermist | animals?
		Tea taster | food
		*Teacher = *Schoolteacher, *Educator
		*Teaching assistant = *Teacher's aide, Teacher's assistant, Classroom assistant, ~TA
		Technical writer | arts?
		*Technician | build?
		Telegraph operator = Telegraphist
		*Telemarketer = Telesales agent
		Telephone engineer = Telephone repairman | build
		*Telephone operator = *Switchboard operator, *Operator
		*Temp = Temporary worker
		Tennis coach = Tennis instructor
		*Tennis player | arts?
		*Test pilot | law?
		*Thatcher | build
		Theatre critic = Theater critic | arts
		Theatre director = Theater director, Stage director | arts
		Theme park worker | arts?
		*Therapist | health
		Ticket inspector = Ticket collector
		Ticket seller = Ticket agent
		*Tightrope walker | arts
		*TikToker | arts
		*Tiler = Tile setter | build
		Tinsmith = Tinker | build
		Tire fitter = Tyre fitter | build
		Tobacconist
		Toll collector = Toll booth operator
		Toolmaker = Tool and die maker | build?
		*Tour guide = *Guide, *Travel guide, Tour leader
		Tour operator
		*Tow truck driver
		Town crier | arts?
		Toxicologist | health?
		*Toymaker | build? arts?
		*Tractor driver
		*Trader = *Stock trader, *Day trader
		*Traffic cop = Traffic officer, Traffic policeman | law
		*Traffic warden = *Meter maid, Parking enforcement officer, Parking officer | law?
		*Train conductor = Train guard
		*Train driver = *Train engineer, Engine driver, Locomotive engineer
		*Trainer
		*Tram driver = Streetcar driver
		*Translator
		*Trapeze artist | arts
		Trapper = Fur trapper | animals?
		Trauma surgeon | health
		*Travel agent
		Travel writer | arts?
		Travelling salesman = *Traveling salesman
		Treasure hunter
		*Treasurer
		*Tree surgeon = *Arborist
		Trombonist | arts
		*Truck driver = *Lorry driver, *Trucker, HGV driver, Long-haul trucker
		Truffle hunter | food animals?
		*Trumpeter = Trumpet player | arts
		*Tutor = Private tutor
		TV director = Television director | arts
		*TV presenter = *TV host, *Television presenter, Television host, *Presenter | arts
		TV producer = Television producer | arts
		Typesetter = Compositor
		*Typist
		*Uber driver = Rideshare driver, Lyft driver
		*Umpire | arts?
		Undercover cop = Undercover police officer, Undercover agent | law
		Understudy | arts
		*Undertaker = *Funeral director, *Mortician
		Underwriter = Insurance underwriter
		Union leader
		*Upholsterer | build
		*Urologist | health
		*Usher = Usherette | arts?
		UX designer
		*Valet = Parking valet
		*Van driver
		Vegetable farmer | food
		*Ventriloquist | arts
		Venture capitalist
		*Veterinarian = *Vet, *Veterinary surgeon, Animal doctor | animals health?
		*Veterinary nurse = *Vet nurse, *Vet tech, Veterinary technician, Vet technician, Veterinary assistant, Vet assistant | animals health?
		*Vicar = Rector, Parson
		*Vice president
		*Vice principal = *Deputy head, Assistant principal, Deputy head teacher
		*Video game designer = *Game designer, *Game developer, *Video game developer | arts?
		*Video game tester = *Game tester | arts?
		*Violinist = Fiddler, Violin player | arts
		Virologist | health?
		*Vlogger | arts
		*Voice actor = Voice artist, Voiceover artist | arts
		*Volcanologist = Vulcanologist
		Volleyball player | arts?
		*Waiter = *Waitress, *Server, Waitstaff | food
		Wardrobe assistant | arts
		Warehouse manager
		*Warehouse worker = Warehouse operative, Warehouseman, Order picker
		*Watchmaker = *Clockmaker, Horologist, Watch repairer, Clock repairer | build
		*Weatherman = *Weather presenter, *Weather girl, Weather reporter | arts?
		*Weaver | arts? build?
		*Web designer | arts?
		*Web developer | build?
		Webmaster
		*Wedding photographer | arts?
		*Wedding planner | arts?
		Weightlifter | arts?
		*Welder | build
		Whaler | animals?
		Wheat farmer = Arable farmer | food
		Wheelwright | build
		Wholesaler
		Wig maker | build?
		Wildlife biologist | animals
		Wildlife photographer | arts animals
		Wildlife rehabilitator | animals
		*Window cleaner = *Window washer
		Window dresser
		Wine taster | food
		*Winemaker = Vintner | food
		Woodcarver | arts? build?
		*Woodworker | build
		*Wrestler | arts?
		*Writer | arts
		*Yoga teacher = *Yoga instructor | health?
		Youth worker
		*YouTuber | arts
		*Zookeeper | animals
		*Zoologist | animals
	`,
	filler: ["professional", "freelance", "junior", "senior", "trainee", "qualified", "licensed", "certified", "job"],
	wrong: [
		{ say: ["Medicine", "Nursing", "Teaching", "Law", "Engineering", "Accounting", "Accountancy", "Cooking", "Farming", "Construction", "Plumbing", "Carpentry", "Retail", "Banking", "Sales", "Marketing", "Finance", "IT", "Politics", "Acting", "Healthcare", "Education", "Hospitality", "Science", "Business", "Real estate", "Advertising", "Customer service", "Human resources", "HR", "Admin", "Fishing", "Mining", "Journalism", "Photography", "Security", "Management", "Cleaning", "Babysitting", "Dentistry", "Architecture", "Music", "Art", "Sport", "Catering", "Policing", "Computers", "Singing", "Dancing", "Painting", "Writing", "Driving", "Gardening", "Hairdressing", "Baking", "Selling", "Building", "Programming", "Coding", "Childcare", "Housework"], why: "That's a kind of work. Name the person who does it." },
		{ say: ["Police", "Army", "Navy", "Air force", "Military", "Fire brigade", "Fire department", "Government", "Church", "Post office", "Clergy"], why: "That's a whole service. Name someone who works in it." },
		{ say: ["Hospital", "School", "Office", "Bank", "Restaurant", "Factory", "Shop", "Store", "Farm", "Bakery", "Supermarket", "Hotel", "Zoo", "University", "Court"], why: "That's a place to work, not a job." },
		{ say: ["McDonald's", "Walmart", "Amazon", "Google", "Starbucks", "Tesco", "Uber", "Target"], why: "That's an employer, not a job." },
		{ say: ["Worker", "Employee", "Staff", "Boss", "Owner", "Professional", "Expert", "Specialist", "Attendant", "Colleague", "Employer", "Agent", "Member", "Leader", "Handler", "Maker", "Dealer"], why: "That could be almost anyone at work. Say which job." },
		{ say: ["Student", "Pupil", "Retired", "Pensioner", "Unemployed", "Volunteer", "Juror", "Schoolboy", "Schoolgirl"], why: "That isn't paid work." },
		{ say: ["Mother", "Father", "Mom", "Mum", "Dad", "Parent", "Friend", "Husband", "Wife", "Grandparent", "Baby", "Child", "Kid"], why: "It can be hard work, but it isn't a job." },
		{ say: ["Thief", "Burglar", "Robber", "Bank robber", "Drug dealer", "Hitman", "Assassin", "Criminal", "Pirate", "Gangster", "Smuggler", "Pickpocket", "Con artist", "Loan shark", "Murderer", "Terrorist", "Shoplifter", "Kidnapper", "Forger", "Crook"], why: "That's a crime, not a job." },
		{ say: ["King", "Queen", "Prince", "Princess", "Duke", "Duchess", "Emperor", "Empress", "Lord", "Lady"], why: "That's a title people are born to or marry into." },
		{ say: ["Superhero", "Wizard", "Witch", "Vampire slayer", "Ghostbuster", "Jedi", "Santa", "Santa Claus", "Elf", "Tooth fairy"], why: "That's only a job in stories." },
		{ say: ["Celebrity", "Millionaire", "Billionaire", "Socialite", "Genius"], why: "That's what someone is, not the job they do." },
		{ say: ["Customer", "Patient", "Passenger", "Client", "Guest", "Prisoner"], why: "That's someone the job is done for." },
		{ say: ["Collector", "Stamp collector", "Birdwatcher", "Birder", "Hiker", "Camper", "Jogger"], why: "That's a hobby." },
	],
	apart: ["Tiger", "Cookie", "Marina", "Monkey", "Shipper", "Stripper", "Escort", "Robot", "Banner", "Garden", "Book", "Trailer", "Roach", "Survivor", "Transistor", "Plaster"],
});
