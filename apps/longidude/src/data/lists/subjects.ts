import { list } from "../list.ts";

// In: subjects taught at school, college or university, by their everyday names, and languages people commonly study.
// Out: single topics within a subject, such as fractions, and named courses of one school.
// "science" takes in health and engineering with "?". "people" is about people, society or the past.
export default list({
	id: "subjects",
	one: "school or college subject",
	source: [
		"https://en.wikipedia.org/wiki/Curriculum",
		"https://en.wikipedia.org/wiki/Outline_of_academic_disciplines",
	],
	checked: "2026-12-24",
	facts: {
		science: { ask: "subject that is a science", miss: "That one isn't a science." },
		language: { ask: "language people study at school", miss: "That one isn't a language." },
		arts: { ask: "subject where you make or perform something", miss: "You don't make or perform something in that one." },
		people: { ask: "subject about people, society or the past", miss: "That one isn't about people, society or the past." },
	},
	names: `
		*Math = *Mathematics, *Maths | science?
		*Algebra
		Linear algebra
		*Geometry
		*Trigonometry = Trig
		*Calculus
		Precalculus
		*Statistics = *Stats, Probability | science?
		*Arithmetic = Numeracy
		*Logic
		*Data science | science
		*Science = *General science | science
		*Biology = *Life science | science
		*Human biology = *Anatomy, Human anatomy | science
		*Physiology | science
		*Chemistry | science
		*Organic chemistry | science
		*Biochemistry | science
		*Physics | science
		Astrophysics | science
		Quantum physics = Quantum mechanics | science
		*Physical science | science
		*Earth science | science
		*Environmental science = *Environmental studies, *Ecology | science
		*Marine biology = Oceanography | science
		*Astronomy = Space science | science
		*Geology | science
		*Meteorology | science
		*Botany = Plant science | science
		*Zoology = Animal science | science
		*Genetics | science
		*Microbiology | science
		*Neuroscience | science
		Immunology | science
		Paleontology = Palaeontology | science
		*Forensic science = *Forensics | science
		*Computer science = *Computing | science
		*Sports science = Exercise science, Kinesiology | science
		*Food science = *Nutrition, Dietetics | science
		Materials science | science
		*Agriculture = Farming, Agricultural science | science?
		Forestry | science?
		*Information technology = ~ICT, ~IT | science?
		*Programming = *Coding, *Computer programming | arts? science?
		*Web design = Web development | arts
		*Robotics | science? arts?
		*Cybersecurity | science?
		Artificial intelligence = Machine learning | science
		*Engineering | science?
		*Mechanical engineering | science?
		*Electrical engineering = *Electronics | science?
		*Civil engineering | science?
		*Chemical engineering | science?
		*Computer engineering = Software engineering | science?
		Aerospace engineering = Aeronautics | science?
		Biomedical engineering | science?
		*Medicine = Pre-med | science?
		*Nursing | science?
		*Dentistry | science?
		*Pharmacy = Pharmacology | science?
		*Veterinary science = *Veterinary medicine | science?
		Physiotherapy = Physical therapy | science?
		Public health | science? people?
		Midwifery | science?
		*Health = *Health education, *Health studies | science?
		*Sex education = *Sex ed | science?
		*First aid
		*English = *English language, English as a second language | language arts?
		*English literature = *Literature, *Lit, *English lit | people?
		*American literature | people?
		*World literature | people?
		*Creative writing = *Writing, Composition | arts
		*Poetry | arts?
		*Reading = Phonics, Literacy
		*Spelling
		*Grammar
		*Handwriting = *Penmanship, Cursive | arts?
		*Language arts
		Rhetoric
		*Public speaking = *Speech, *Debate | arts?
		*Linguistics | science? people?
		*Journalism | arts?
		*Spanish = Castilian | language
		*French | language
		*German | language
		*Italian | language
		*Portuguese | language
		*Latin | language
		*Greek = *Ancient Greek | language
		*Russian | language
		*Chinese = *Mandarin, Mandarin Chinese | language
		Cantonese | language
		*Japanese | language
		*Korean | language
		*Arabic | language
		*Hebrew | language
		*Hindi | language
		Urdu | language
		Bengali | language
		Punjabi | language
		*Sanskrit | language
		Persian = Farsi | language
		*Turkish | language
		*Polish | language
		Czech | language
		Ukrainian | language
		Hungarian | language
		Romanian | language
		*Dutch | language
		*Swedish | language
		*Norwegian | language
		*Danish | language
		Finnish | language
		Icelandic | language
		*Irish = *Gaelic, Gaeilge | language
		*Welsh | language
		Scottish Gaelic | language
		Catalan | language
		Basque | language
		*Vietnamese | language
		*Thai | language
		Indonesian = Malay | language
		Tagalog = Filipino | language
		*Swahili | language
		Afrikaans | language
		Zulu | language
		Hawaiian | language
		Maori | language
		*Sign language = *American Sign Language, ~ASL, British Sign Language | language
		*Foreign language = *Modern languages, *Languages, Foreign languages, World language | language?
		Translation | language?
		*History = *World history | people
		*American history = *~US history, United States history | people
		*European history | people
		*Ancient history | people
		*Art history = History of art | people
		Black history = African American studies, Black studies | people
		*Classics = Classical studies, Classical civilization | people
		*Archaeology = Archeology | people science?
		*Geography = Human geography, Physical geography | people science?
		*Social studies | people
		*Civics = *Citizenship | people
		*Government = *Politics, *Political science, Government and politics | people science?
		*International relations | people
		*Sociology | people science?
		*Social science | people science?
		*Social work = Social care | people
		*Psychology | people science
		*Anthropology | people science?
		*Criminology = *Criminal justice | people science?
		*Philosophy | people
		*Ethics | people
		*Religion = *Religious studies, *Religious education, ~RE, *Bible study, Scripture | people
		*Theology = Divinity | people
		*Gender studies = *Women's studies | people
		Cultural studies = Ethnic studies | people
		American studies | people
		Asian studies | people
		Humanities | people
		*Law = Legal studies | people?
		*Economics = *Econ | people science?
		*Home economics = *Home ec, Domestic science, Family and consumer science | arts
		*Business = *Business studies, *Business administration
		*Accounting = Accountancy, Bookkeeping
		*Finance = Personal finance
		*Marketing = Advertising
		*Management = Project management
		*Human resources | people?
		Entrepreneurship
		Real estate
		*Hospitality = Hotel management, Tourism
		*Education = Teaching, Pedagogy | people?
		*Early childhood education = Childcare, *Child development | people
		*Library science
		*Communications = *Communication, *Media studies, *Media | people?
		*Film studies = *Film, Filmmaking, *Cinema | arts
		*Animation = Game design, Video game design | arts
		*Art = *Fine art, Fine arts, *Arts, *Visual arts | arts
		*Arts and crafts = *Crafts, *Craft | arts
		*Drawing | arts
		*Painting | arts
		*Sculpture | arts
		*Ceramics = *Pottery | arts
		*Photography | arts
		*Printmaking | arts
		*Graphic design = *Graphics | arts
		*Design = *Product design, Industrial design | arts
		*Interior design | arts
		*Fashion design = *Fashion, *Textiles | arts
		*Sewing = Needlework, Knitting | arts
		*Architecture | arts?
		Urban planning = Town planning | people?
		*Technical drawing = Drafting | arts
		*Technology = *Design and technology, ~DT, Resistant materials | arts
		*Shop class = *Shop, *Wood shop, *Woodwork, *Woodworking, Industrial arts | arts
		*Metalwork = *Metal shop, *Welding | arts
		*Auto shop = *Auto mechanics, Automotive technology | arts?
		*Carpentry = Construction | arts
		Plumbing | arts?
		Cosmetology = Beauty therapy, Hairdressing | arts?
		*Cooking = *Food technology, *Culinary arts, *Catering, *Baking, Food tech | arts
		*Gardening = Horticulture | arts?
		*Music = *Music theory, Music appreciation, *Band, *Orchestra | arts
		*Choir = *Chorus, *Singing, Voice | arts
		*Piano | arts
		*Guitar | arts
		Music technology = Music production | arts
		*Drama = *Theater, *Theatre, *Acting, *Theater arts, Drama studies | arts
		*Dance = *Ballet | arts
		*Performing arts | arts
		*Physical education = *Gym, ~*PE, *Phys ed, *Gym class, Gymnastics
		*Sport = *Sports, *Games
		*Swimming
		*Yoga
		*Typing = *Keyboarding
		*Driver's education = *Driver's ed, Driving
		*Life skills = Study skills
		*Homeroom
		*Study hall
		Personal, social and health education = ~PSHE
		*Critical thinking
		*Military science = War studies | people?
		Aviation = Flight training
		Liberal arts | people?
		Educational psychology | people science?
		Special education
	`,
	filler: ["class", "studies", "lesson", "lessons"],
	wrong: [
		{ say: ["recess", "lunch", "break"], why: "That's a break, not a subject." },
		{ say: ["homework"], why: "That's work for a subject, not a subject." },
	],
});
