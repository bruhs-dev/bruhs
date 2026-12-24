import { list } from "../list.ts";

// In: supplies, furniture, equipment and displays in a school classroom, science and art rooms included, and what
// students bring with them. Out: brands not used as plain words, other rooms, and subjects.
// "mark" is anything that leaves a mark on paper or a board. "case" is what is meant to go in a pencil case. "paper"
// takes in card, and is "?" for what may be plastic. "power" is "?" where only some need it.
export default list({
	id: "classroom",
	one: "something you find in a classroom",
	source: [
		"https://en.wikipedia.org/wiki/Classroom",
		"https://en.wikipedia.org/wiki/Stationery",
		"https://en.wikipedia.org/wiki/Category:School_supplies",
		"https://en.wikipedia.org/wiki/Category:Stationery",
	],
	checked: "2026-12-24",
	facts: {
		mark: { ask: "something you write, draw or color with", miss: "You don't write, draw or color with that one." },
		paper: { ask: "something in a classroom made of paper or card", miss: "That one isn't made of paper or card." },
		case: { ask: "something that goes in a pencil case", miss: "That one doesn't go in a pencil case." },
		power: { ask: "something in a classroom that uses electricity", miss: "That one doesn't use electricity." },
	},
	names: `
		*Pencil = *Lead pencil, Graphite pencil, HB pencil, Number two pencil | mark case
		*Mechanical pencil = Propelling pencil | mark case
		*Colored pencil = *Coloured pencil, Pencil crayon, Coloring pencil, Colouring pencil | mark case
		*Pencil lead = *Lead | mark? case
		*Pen | mark case
		*Ballpoint pen = *Ballpoint, *Biro | mark case
		*Gel pen | mark case
		*Fountain pen | mark case
		*Rollerball pen = Rollerball | mark case
		*Felt-tip pen = *Felt tip, Fineliner | mark case
		*Red pen | mark case
		Calligraphy pen = Brush pen, Dip pen, Quill | mark case?
		*Ink = Ink cartridge, *Printer ink, Pen refill, Toner | mark? case?
		*Marker = *Magic marker, *Marker pen, Permanent marker, *Sharpie, Coloring marker | mark case
		*Whiteboard marker = *Dry erase marker, *Expo marker, Whiteboard pen | mark case?
		*Highlighter = Highlighter pen | mark case
		*Crayon = *Wax crayon | mark case
		*Chalk = Piece of chalk | mark case?
		Pastel = Oil pastel, Chalk pastel | mark case?
		*Charcoal = Charcoal pencil | mark case?
		*Paint = Poster paint, Tempera | mark
		*Watercolor = Watercolour, Watercolor paint, Watercolours, Watercolors | mark
		*Finger paint | mark
		Acrylic paint | mark
		*Paintbrush = *Brush | mark case?
		*Stylus = Digital pen, Smart pen | mark case?
		*Stamp = Rubber stamp, Ink stamp | mark?
		Ink pad = Stamp pad | case?
		*Eraser = *Rubber, Pencil eraser, Pink eraser | case
		*Pencil sharpener = *Sharpener | case power?
		*Electric pencil sharpener | power
		Pencil grip | case
		Pencil topper | case
		*Pencil case = *Pencil box, *Pencil pouch
		*Ruler = Metric ruler | case
		Yardstick = Meter stick, Metre stick, Metre rule, Metre ruler
		*Protractor | case
		*Compass = *Compasses, Pair of compasses | case mark?
		Set square = Triangle ruler | case
		Geometry set = Math set, Maths set | case?
		*Tape measure = Measuring tape | case?
		*Calculator = *Pocket calculator | power case?
		*Scientific calculator | power
		*Graphing calculator = Graphics calculator | power
		*Abacus
		*Glue = *School glue, White glue, PVA glue | case?
		*Glue stick | case
		*Glue gun = Hot glue gun | power
		*Tape = *Scotch tape, *Sellotape, Sticky tape, Clear tape | case?
		Masking tape = Duct tape, Washi tape
		*Tape dispenser
		*Scissors = Safety scissors | case
		Paper cutter = Paper trimmer, Guillotine
		*Stapler = Mini stapler | case?
		*Staple = Staples | case?
		Staple remover
		*Hole punch = *Hole puncher, Three-hole punch
		*Paper clip | case?
		*Binder clip = Bulldog clip | case?
		*Rubber band = *Elastic band | case?
		*Thumbtack = *Push pin, *Drawing pin, *Tack, *Pin | case?
		*Correction fluid = *White-out, *Wite-Out, *Tipp-Ex, Liquid Paper, Correction pen | case mark?
		Correction tape | case
		*Notebook = *Exercise book, *Composition book, Jotter, Copybook, Spiral notebook, *Workbook | paper
		*Notepad = Writing pad, Legal pad, *Pad | paper
		*Sketchbook = *Sketch pad, Drawing pad | paper
		*Coloring book = Colouring book | paper
		*Paper = *Sheet of paper, Printer paper, *Lined paper, Loose-leaf paper, *Loose leaf, Copy paper | paper
		*Construction paper = *Colored paper, Sugar paper, Coloured paper | paper
		*Graph paper = Grid paper | paper
		*Scrap paper = Scratch paper | paper
		Tracing paper | paper
		Tissue paper = Crepe paper | paper
		*Paper towel = Kitchen roll | paper
		*Cardboard = *Card, Cardstock | paper
		*Poster board = Display board | paper
		*Sticky note = *Post-it, *Post-it note | paper case?
		*Index card = *Flash card, Cue card, Note card | paper
		*Envelope | paper
		*Sticker = Gold star, *Star | paper case?
		*Label = Name tag, Name plate, Name badge | paper?
		*Bookmark | paper? case?
		*Folder = *File folder, Manila folder, Pocket folder | paper?
		*Binder = *Ring binder, Three-ring binder, Trapper keeper
		Binder divider = Divider | paper?
		Plastic wallet = Sheet protector, Punched pocket, Plastic sleeve
		*Clipboard
		*Planner = *Agenda, School diary, Homework diary, *Diary | paper
		*Book = *Library book, Reading book, *Storybook | paper
		*Textbook = Schoolbook, *Math book, Maths book | paper
		*Dictionary | paper
		*Thesaurus | paper
		*Encyclopedia = Encyclopaedia | paper
		*Atlas | paper
		*Novel | paper
		*Comic book = *Comic | paper
		*Picture book | paper
		*Magazine | paper
		*Newspaper = School newspaper | paper
		*Yearbook | paper
		Songbook = *Sheet music | paper
		*Map = *World map, Wall map | paper
		*Globe | paper?
		*Poster = Educational poster, Motivational poster | paper
		*Chart = *Wall chart, Sticker chart, *Seating chart, Reward chart, Alphabet chart | paper
		*Periodic table | paper
		*Timeline | paper
		Number line = Hundreds chart, Multiplication table, *Times table | paper
		*Calendar | paper
		*Timetable = *Schedule, *Class schedule | paper
		*Lesson plan | paper
		*Worksheet = *Handout | paper
		*Test = *Exam, *Quiz, *Test paper, Exam paper, Pop quiz | paper
		Answer sheet = Answer key, Scantron | paper
		*Homework = *Assignment, *Classwork, Project | paper?
		*Essay = Book report, *Report | paper
		*Report card | paper
		*Hall pass = Bathroom pass | paper?
		*Permission slip = Late slip, Sick note | paper
		*Certificate = *Award, *Diploma | paper
		*Attendance sheet = *Register, *Attendance list, Roll book, Gradebook, Class list, Roll | paper
		*Class rules = *Rules | paper
		*Drawing = *Artwork, *Painting, *Art, *Picture | paper
		*Photo = *Class photo, *Photograph, Class picture | paper
		*Paper airplane = *Paper plane, Paper aeroplane | paper
		Origami | paper
		Paper chain = Paper snowflake | paper
		*Note = *Love note | paper case?
		*Money = *Lunch money, *Coin | paper? case?
		*Desk = *School desk, Student desk
		*Teacher's desk
		*Table = *Group table
		*Chair = *Seat, Plastic chair
		*Stool = Lab stool
		*Swivel chair = Office chair, Desk chair, Teacher's chair
		*Bean bag = Bean bag chair
		*Bench
		*Podium = *Lectern
		*Bookshelf = *Bookcase, *Shelf, Shelves
		*Cabinet = *Filing cabinet, *File cabinet, *Cupboard, *Closet
		*Drawer
		*Locker
		*Cubby = Cubbyhole, Pigeonhole
		*Coat rack = *Coat hook, *Hook, Coat hanger, Peg
		*Storage box = *Box, Storage bin, Plastic bin, *Tray, Letter tray, Tote tray | paper?
		*Basket
		Book bin = Book box
		*Lost and found = Lost property box
		*Suggestion box = Question box
		*Blackboard = *Chalkboard
		*Whiteboard = *Dry erase board, Mini whiteboard
		*Smartboard = *Interactive whiteboard | power
		*Board
		*Bulletin board = *Notice board, *Pinboard, *Corkboard
		Flip chart = *Easel, Easel pad | paper?
		*Board eraser = *Chalkboard eraser, Whiteboard eraser, Chalk eraser, Blackboard eraser, Duster, Board rubber
		Whiteboard cleaner
		*Pointer = Pointing stick
		*Laser pointer | power
		*Projector = *Overhead projector, Data projector | power
		*Projector screen = *Screen, Projection screen | power?
		Document camera = Visualizer, Visualiser | power
		*Transparency = Slide
		*Computer = *Desktop, *Desktop computer, ~PC | power
		*Laptop = *Chromebook, Notebook computer | power
		*Tablet = *iPad | power
		*Monitor = *Computer monitor, Computer screen | power
		*Keyboard = Computer keyboard | power
		*Mouse = Computer mouse | power
		*Mouse pad = Mouse mat
		*Printer = *3D printer | power
		*Photocopier = *Copier, *Copy machine | power
		*Scanner | power
		Laminator | power
		*Television = *~TV, TV set | power
		~DVD player = VCR | power
		*Speaker = *Loudspeaker, *Intercom, PA system, Tannoy | power
		*Microphone = Mic | power
		*Headphones = *Headset, *Earphones, *Earbuds | power
		*Radio = ~CD player, *Record player, Tape recorder | power
		*Camera = Webcam | power
		*Phone = *Cell phone, *Mobile phone, *Smartphone, *Telephone | power
		*Charger = *Phone charger, Laptop charger | power
		*Cable = *Cord, *Wire, *Extension cord, Extension lead, Power strip | power
		*Flash drive = *~USB stick, *~USB drive, *Memory stick, ~USB, Thumb drive | power? case?
		*Router = *Wi-Fi | power
		*Outlet = *Socket, *Power outlet, *Electrical outlet, Plug socket | power
		*Battery | power?
		*Light = *Ceiling light, *Fluorescent light, Strip light | power
		*Lamp = Desk lamp | power
		*Light switch = *Switch | power
		*Light bulb = Bulb | power
		*Clock = *Wall clock, Classroom clock | power
		*Timer = Stopwatch, *Egg timer, Sand timer, Hourglass | power?
		*Watch = Smartwatch | power?
		*Bell = *School bell, Hand bell | power?
		*Fire alarm = *Smoke detector, *Alarm, Smoke alarm | power
		*Fire extinguisher
		*Sprinkler = Fire sprinkler
		*Emergency exit sign = *Exit sign | power
		*First aid kit
		*Band-Aid = *Bandage, *Plaster
		*Air conditioner = *Air conditioning, ~AC | power
		*Fan = *Ceiling fan | power
		*Heater = *Radiator | power?
		*Thermostat | power
		*Humidifier = Air purifier | power
		*Vacuum cleaner = *Vacuum, Hoover | power
		*Mini fridge = *Fridge | power
		*Microwave | power
		*Kettle = *Coffee machine | power
		*Coffee = *Coffee cup, *Coffee mug, *Mug, *Tea | paper?
		*Hand sanitizer = Hand sanitiser
		*Tissue = *Tissues, *Box of tissues, *Tissue box, *Kleenex | paper
		*Wipe = *Wet wipe, *Disinfectant wipe
		*Sink = *Tap, *Faucet
		*Soap
		*Water fountain = Drinking fountain | power?
		*Trash can = *Bin, *Wastebasket, *Garbage can, *Wastepaper basket, Trash bin, *Trash
		*Recycling bin = Recycle bin
		*Broom
		Dustpan
		*Mop
		*Door = *Doorway
		*Doorknob = *Door handle
		Doorstop = Door stopper
		*Lock = *Padlock, *Key, *Keys | case?
		*Window
		*Windowsill
		*Blind = *Blinds, Window blind, Window shade
		*Curtain
		*Wall
		*Floor
		*Ceiling = Ceiling tile
		*Carpet = *Rug, *Mat, Reading rug, Carpet tile
		*Flag = *American flag
		Crucifix = Cross
		*Sign | paper?
		*Banner = Bunting | paper?
		*Border = Bulletin board border | paper
		*Plant = *Potted plant, *Cactus, *Flower
		*Class pet = *Hamster, *Guinea pig, *Goldfish, *Gerbil
		*Fish tank = *Aquarium, Terrarium | power?
		*Cage = Hamster cage
		*Apple
		*Backpack = *Schoolbag, *Book bag, *Rucksack, *Bag, Satchel
		*Lunchbox = *Lunch bag, *Packed lunch, *Lunch | paper?
		*Water bottle = *Bottle, Drink bottle
		*Snack = *Candy, *Food
		*Chewing gum = *Gum
		*Juice box = Juice carton, Milk carton | paper?
		*Jacket = *Coat
		*Sweater = *Hoodie, *Jumper
		*Uniform = *School uniform
		*Hat = *Cap
		*Umbrella
		*Gym bag = Sports bag, ~PE kit, *Gym clothes
		*Glasses = *Spectacles
		Keychain = Keyring
		Lanyard
		~ID card = *Student ID, *Library card
		*Student = *Pupil, *Kid, *Child, *Schoolchild, *Classmate, *Friend, *Schoolkid
		*Teacher = *Professor
		*Substitute teacher = *Substitute, Supply teacher
		*Teaching assistant = *Teacher's aide, Classroom assistant, Teacher's assistant, ~TA
		*Janitor = *Custodian, Caretaker, *Cleaner
		*Principal = *Headteacher, Headmaster, Headmistress
		*Toy = *Fidget spinner, *Fidget toy, *Teddy bear | power?
		*Puzzle = *Jigsaw puzzle, *Jigsaw | paper?
		*Board game | paper?
		*Playing cards = *Deck of cards | paper
		*Dice = *Die
		*Building blocks = *Blocks, *Building block, *Lego, Wooden blocks
		*Ball
		*Puppet = Hand puppet, Sock puppet
		Dress-up clothes = *Costume
		Dollhouse = Play kitchen
		Counting bear = Counter, Counting cubes, Counters
		Base ten blocks = Base ten block, Fraction tiles, Cuisenaire rods
		Counting stick
		Alphabet blocks = *Letters, Magnetic letters, *Alphabet
		Geoboard = Tangram
		Sandbox = Sand table, Sand tray, Water table
		*Clay = *Modeling clay, *Play-Doh, *Plasticine, Modelling clay, *Playdough
		*Glitter
		Pom-pom
		*Pipe cleaner
		Popsicle stick = Craft stick, Lollipop stick
		Googly eyes = Googly eye
		*Bead = Beads
		*Yarn = *String, *Wool, *Thread
		*Felt = *Fabric
		*Apron = Smock, Art smock
		Paint palette = *Palette
		Paint pot = *Paint tray, Water pot
		*Canvas
		Drying rack
		*Kiln = Pottery wheel | power
		*Magnet = Fridge magnet
		*Magnifying glass
		*Microscope | power?
		*Telescope
		*Test tube
		*Beaker
		*Flask = Conical flask, Erlenmeyer flask
		*Petri dish
		Pipette = Dropper
		*Bunsen burner
		*Safety goggles = *Goggles, *Safety glasses
		*Lab coat
		*Gloves = *Latex gloves
		*Skeleton = Model skeleton, Anatomical model
		Solar system model
		Thermometer | power?
		*Scale = *Scales, *Balance, Weighing scale, Balance scale | power?
		Prism
		Circuit board = Circuit | power?
		*Recorder
		*Piano | power?
		*Guitar | power?
		*Drum
		*Triangle
		*Tambourine
		*Xylophone = Glockenspiel
		*Maracas = Maraca, Shaker
		*Ukulele
		Metronome | power?
		Music stand
		*Fossil = *Rock
		*Trophy = *Medal
		Talking stick
		*Whistle
		Partition = Room divider
		*Letter | paper
		Carbon paper | paper
		Split pin = Brass fastener, Treasury tag | case?
		Slide rule
		Typewriter | power?
		*Bucket
		Newton's cradle
		Knife = Craft knife, X-Acto knife
		*Ladder = *Step stool
		*Vase
		*Mirror
		*Pillow = *Cushion
		*Couch = *Sofa
	`,
	filler: ["some", "your", "my", "classroom"],
});
