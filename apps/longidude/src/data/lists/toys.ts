import { list } from "../list.ts";

// In: kinds of toy, toy lines and figures sold under a name, ride-ons, playground and garden toys, and playthings such as
// bubbles. Out: board and card games, video games, sports gear, and companies that only make other named toys (Hasbro).
// "brand" is "?" for trademarks most people use as plain words, such as Hula Hoop. "outdoor" is "?" for toys used as much
// indoors, "sound" where only some versions make any, "wheels" where only some have them, and "build" for clay and crafts.
export default list({
	id: "toys",
	one: "toy",
	source: [
		"https://en.wikipedia.org/wiki/List_of_toys",
		"https://en.wikipedia.org/wiki/National_Toy_Hall_of_Fame",
		"https://en.wikipedia.org/wiki/List_of_wooden_toys",
		"https://en.wikipedia.org/wiki/Category:Toy_brands",
		"https://en.wikipedia.org/wiki/Category:Construction_toys",
		"https://en.wikipedia.org/wiki/Category:Physical_activity_and_dexterity_toys",
	],
	checked: "2026-12-22",
	facts: {
		brand: { ask: "toy with a brand name", miss: "That one isn't a brand name." },
		figure: { ask: "toy that is a doll, figure or soft toy", miss: "That one isn't a doll, figure or soft toy." },
		wheels: { ask: "toy with wheels", miss: "That one doesn't have wheels." },
		build: { ask: "toy for building things", miss: "That one isn't for building things." },
		outdoor: { ask: "toy mostly used outdoors", miss: "That one isn't mostly used outdoors." },
		sound: { ask: "toy that makes noise or music", miss: "That one doesn't make noise or music." },
	},
	names: `
		*Abacus
		*Action figure | figure
		*Action Man | brand figure
		*Activity cube = Activity centre, Activity center, Activity table | sound?
		*Activity gym = *Baby gym, Play gym | sound?
		Aerobie | brand outdoor
		*Airfix = Airfix model, Airfix kit | brand build
		*Alphabet block = *ABC block, Letter block | build
		*American Girl doll = *American Girl | brand figure
		*Amiibo | brand figure
		*Ant farm | brand?
		Aquabead | brand
		Aquadoodle | brand
		*Baby Alive | brand figure sound
		Baby Annabell | brand figure sound
		*Baby Born | brand figure sound?
		*Baby bouncer = Baby jumper, Jolly Jumper
		*Baby doll | figure sound?
		*Baby walker = Push walker, Push-along walker | wheels sound?
		Baby Yoda = Grogu | figure brand?
		*Bakugan | brand figure?
		*Balance bike | wheels outdoor
		*Ball | outdoor?
		Ball maze = Labyrinth ball
		*Ball pit = Ball pool
		*Balloon
		*Balloon animal | figure?
		Balsa wood glider = Toy glider, Balsa glider | build outdoor
		*Barbie = *Barbie doll | brand figure
		*Barbie car | brand wheels
		*Barbie Dreamhouse = *Barbie house | brand figure?
		*Bath toy | sound? figure?
		*Beach ball | outdoor
		*Bead maze = Bead roller coaster
		*Bead set = Bead kit, Jewelry making kit, Bracelet making kit
		*Bean bag | outdoor?
		*Beanie Baby | brand figure
		Bearbrick | brand figure
		Betsy Wetsy | brand figure
		Betty Spaghetty | brand figure
		*Beyblade | brand
		*Bicycle = *Bike, Push bike | wheels outdoor
		Big Trak | brand wheels sound
		*Big Wheel | brand wheels outdoor
		Bilibo | brand
		*Binoculars | outdoor?
		Bionicle = Lego Bionicle | brand figure build
		Blythe doll = Blythe | brand figure
		*Bobblehead = Nodding dog | figure
		Boglin | brand figure
		*Boomerang | outdoor
		*Bop It | brand sound
		*Bouncy ball = *Rubber ball | outdoor?
		*Bouncy castle = *Bounce house, Bouncy house, Inflatable castle | outdoor
		*Bow and arrow | outdoor?
		*Bratz doll = *Bratz | brand figure
		Breyer horse = Breyer | brand figure
		*Brio = Brio train, Brio train set | brand wheels build?
		*Bubble machine = *Bubble gun, Bubble blower | outdoor? sound?
		*Bubbles = *Soap bubbles, *Bubble wand, Bubble mix| outdoor?
		*Bucket and spade = *Sand bucket, Pail and shovel, Bucket, Beach bucket | outdoor build?
		Bug catcher = Bug box, Bug viewer | outdoor
		*Build-A-Bear | brand figure build?
		*Building block = *Block, *Wooden block, *Toy block, *Building brick, Brick, Unit block | build
		Busy board
		Butterfly net | outdoor
		*Buzz Lightyear | brand figure sound
		*Cabbage Patch Kid = *Cabbage Patch doll | brand figure
		*Cap gun | sound outdoor?
		*Care Bear | brand figure
		*Chalkboard = *Blackboard
		Chatter Telephone | brand wheels sound
		Chattering teeth = Wind-up teeth, Chatter teeth | sound
		Chatty Cathy | brand figure sound
		*Chemistry set
		*Chinese finger trap = Finger trap
		Clackers | sound
		*Climbing frame = *Jungle gym, *Monkey bars | outdoor
		Cobi | brand build
		Colorforms | brand
		*Coloring book = *Colouring book
		*Construction set = *Building set, *Construction kit | build
		Corgi car = Corgi | brand wheels
		Corn husk doll = Corn dolly | figure
		*Corn Popper = Push popper | brand wheels sound
		*Cozy Coupe = Little Tikes car | brand wheels outdoor
		*Craft kit = Craft set | build?
		*Crayola = Crayola crayon | brand
		*Crayon = Wax crayon
		Crazy Bones = Gogo's Crazy Bones | brand figure
		Creepy Crawlers | brand
		Crystal growing kit
		*Cup and ball
		Cymbal monkey = Monkey with cymbals, Cymbal-banging monkey | figure sound
		Dala horse | figure
		Devil stick = Juggling stick, Flower stick | outdoor?
		*Diabolo = Chinese yo-yo | outdoor?
		Digimon | brand sound figure?
		Dinky car = Dinky | brand wheels
		Dino-Riders | brand figure
		*Disney princess doll = *Princess doll, Elsa doll | brand? figure
		Dive stick = Dive ring| outdoor?
		*Doctor's set = *Doctor's kit, *Doctor kit, Doctor set, Toy stethoscope
		*Doll = Dolly | figure
		Doll furniture = Dollhouse furniture | figure?
		*Doll's pram = *Doll stroller, *Toy pram, Doll carriage, Doll's pushchair, Doll buggy | wheels
		*Dollhouse = *Doll's house | figure? build?
		Domino Rally | brand build?
		*Dreidel
		*Dress-up clothes = *Dress-up costume, Dressing-up clothes, *Fancy dress costume
		Drinking bird = Dippy bird | figure?
		*Drone | outdoor? sound?
		Drum kit = Drum set | sound
		*Dump truck = Dumper truck, Tipper truck | wheels outdoor? sound?
		*Duplo = *Lego Duplo | brand build
		*Easel = Art easel
		*Easy-Bake Oven | brand
		*Elf on the Shelf | brand figure
		*Erector Set | brand build
		*Etch A Sketch | brand
		Ever After High doll = Ever After High | brand figure
		*Farm animal = Animal figure, Animal figurine | figure
		Fashion doll | figure
		*Fidget cube | brand?
		*Fidget spinner = Spinner
		*Fidget toy
		Finger paint
		*Finger puppet | figure
		*Fingerboard = Finger skateboard | wheels
		Fingerling | brand figure sound
		*Fire engine = *Fire truck | wheels sound?
		Fischertechnik | brand build
		*Fisher-Price | brand wheels? sound?
		*Flip book = Flick book
		Floam | brand
		Foam ball | outdoor?
		*Frisbee = *Flying disc | brand? outdoor
		Fuggler | brand figure
		*Funko Pop = Funko | brand figure
		*Furby | brand figure sound
		FurReal Friend = FurReal | brand figure sound
		*Fuzzy-Felt | brand
		*G.I. Joe | brand figure
		Gak | brand
		Garbage truck = Toy bin lorry, Bin lorry | wheels
		*Geomag | brand build
		Giga Pet | brand sound
		*Glo Worm | brand figure sound?
		*Go-kart = Go-cart | wheels outdoor
		GoBot | brand figure wheels?
		Gonk | figure
		Gormiti | brand figure
		Groan tube = Groan stick, Moo box | sound
		Groovy Girl | brand figure
		Gumby | brand figure
		Gundam = Gunpla, Gundam model | brand build figure
		*Gyroscope
		*Hacky sack = Footbag | brand? outdoor?
		*Hama bead = *Perler bead, *Fuse bead, Melty bead | brand?
		*Hammer and pegs = Hammer bench, Pounding bench, Peg and hammer | sound?
		*Hatchimal | brand figure sound
		*He-Man = Masters of the Universe, He-Man figure | brand figure
		Heelys | brand wheels outdoor
		Hess truck | brand wheels sound?
		HitClips | brand sound
		*Hobby horse = *Stick horse | figure? wheels?
		Hoberman sphere | brand?
		Holly Hobbie | brand figure
		Hoop and stick = Hoop | outdoor
		*Hornby train = *Hornby | brand wheels sound?
		*Hot Wheels = Hot Wheels car | brand wheels
		Hot Wheels track | brand wheels?
		*Hula hoop | outdoor? brand?
		Humming top | sound
		Infinity cube
		*Jack-in-the-box | sound figure?
		*Jacks = Knucklebones, Jackstones, Fivestones | outdoor?
		Jacob's ladder | sound?
		*Jellycat | brand figure
		*Jigsaw puzzle = *Jigsaw, *Puzzle | build?
		Joy buzzer = Hand buzzer | sound
		*Juggling ball = Juggling club | outdoor?
		*Jumping jack | figure
		*K'Nex | brand build
		*Kaleidoscope
		Kapla = Kapla block | brand build
		*Karaoke machine | sound
		*Kazoo | sound
		*Ken = Ken doll | brand figure
		Kendama
		Keva Planks | brand build
		*Kewpie doll = Kewpie | figure brand?
		*Kinetic sand | brand? build?
		*Kite | outdoor
		Kokeshi doll | figure
		*Koosh ball = Koosh | brand outdoor?
		Kre-O | brand build
		*Labubu = Labubu doll | brand figure
		Lalaloopsy | brand figure
		Laser tag set = Laser tag gun, Laser tag | sound? outdoor?
		Lawn dart = Jart | outdoor
		*LeapFrog = LeapPad | brand sound?
		*Lego = *Lego set, *Lego brick | brand build
		*Lego City | brand build wheels?
		Lego Friends | brand build figure?
		Lego Harry Potter = Harry Potter Lego | brand build
		Lego Mindstorms | brand build
		*Lego minifigure = *Lego man, Lego figure, Lego person | brand figure build?
		Lego Ninjago | brand build
		*Lego Technic | brand build wheels?
		*Lightsaber | brand? sound?
		*Lincoln Log | brand build
		Lionel train = Lionel | brand wheels sound?
		*Lite-Brite | brand
		Little People | brand figure
		*Little red wagon = Red wagon | wheels outdoor
		*Little Tikes | brand wheels? outdoor?
		*Littlest Pet Shop | brand figure
		*LOL Surprise = *LOL doll, LOL Surprise doll | brand figure
		*Loom band | brand?
		M.A.S.K. | brand figure wheels
		Madball | brand
		Magformer | brand build
		*Magic 8 Ball = *Magic Eight Ball, Eight ball | brand
		Magic Mixies | brand sound?
		*Magic set = *Magic kit
		Magic Slate | brand
		*Magic wand = Toy wand, Fairy wand | sound?
		*Magna Doodle | brand
		*Magna-Tile | brand build
		*Magnet set = Magnet | build?
		*Magnetic drawing board = Doodle board
		*Magnetic tile = Magnetic block, Magnetic building tile | build
		Magnetix | brand build
		*Magnifying glass
		Majorette car = Majorette | brand wheels
		Makeup set = Toy makeup
		*Maraca = Shaker | sound
		*Marble = *Glass marble | outdoor?
		*Marble run | build
		*Marionette = String puppet | figure
		*Matchbox car = *Matchbox | brand wheels
		*Meccano | brand build wheels?
		*Mega Bloks = Mega Blocks | brand build
		*Melissa & Doug | brand
		Merry-go-round = Roundabout | outdoor
		*Micro Machine | brand wheels
		*Microscope
		Mighty Max | brand figure
		Mini Brands | brand
		*Mobile = *Baby mobile, Crib mobile, Cot mobile | sound?
		*Model airplane = *Model plane, Model aeroplane, Model aircraft | build wheels?
		Model boat | build?
		*Model car | wheels build?
		*Model kit | build
		*Model rocket | build outdoor
		Model ship | build
		Monchhichi | brand figure
		*Monster High doll = Monster High | brand figure
		Monster in My Pocket | brand figure
		*Monster truck | wheels sound?
		Moon sand = Magic sand | brand? build?
		*Moon shoes | brand? outdoor?
		Moshi Monster | brand figure
		*Mr. Potato Head = *Potato Head, Mrs. Potato Head | brand figure build?
		*Music box = Musical box | sound
		My Buddy | brand figure
		*My Little Pony | brand figure
		Märklin | brand wheels sound?
		Nanoblock | brand build
		NeeDoh | brand
		Nerf ball | brand outdoor?
		*Nerf gun = *Nerf, Nerf blaster | brand outdoor? sound?
		*Newton's cradle | sound?
		Noah's Ark = Noah's Ark set | figure?
		Num Noms | brand figure?
		Nutcracker = Nutcracker doll | figure
		Ocarina | sound
		Optimus Prime | brand figure wheels?
		*Orbeez | brand
		Otamatone | brand sound
		*Paddle ball = Bat and ball | outdoor?
		*Paddling pool = *Kiddie pool, *Wading pool, Inflatable pool | outdoor
		Paint set = Painting set
		*Paper airplane = *Paper plane, Paper aeroplane | build? outdoor?
		*Paper doll | figure
		Party horn = *Party blower, Noisemaker | sound
		*Peashooter | outdoor?
		*Pedal car | wheels outdoor
		Peg doll = Clothespin doll, Clothes peg doll | figure
		*Peg puzzle
		*Pegboard
		Peppa Pig doll = Peppa Pig figure | brand figure
		Periscope
		Perplexus | brand?
		Pet Rock | brand
		*Pez dispenser | brand figure?
		*Pillow Pet | brand figure
		Pin art
		*Pinwheel = *Toy windmill, Whirligig | outdoor?
		Plasma ball = Plasma globe
		*Plasticine | brand build?
		*Play dough = *Modeling clay, *Modelling clay | build?
		*Play food = Pretend food
		*Play mat = Activity mat | sound?
		*Play money = Pretend money, Fake money
		*Play tent = *Teepee, Tepee, Wigwam | outdoor?
		Play tunnel = Tunnel | outdoor?
		*Play-Doh | brand build?
		*Playhouse = *Wendy house | outdoor
		*Playmobil | brand figure build?
		*Playset
		*Playskool | brand
		*Pog = Milk cap| brand?
		Pogo Ball | brand outdoor
		*Pogo stick | outdoor
		*Pokémon = Pokémon figure, Pokémon plush | brand figure
		*Polly Pocket | brand figure
		*Pool float = Lilo, Inflatable ring, Rubber ring, Swim ring| outdoor
		*Pool noodle | outdoor?
		*Pop It = Popper | sound?
		Popgun | sound
		Popple | brand figure
		*Porcelain doll = China doll, Bisque doll | figure
		*Potato gun = Spud gun | sound?
		Pottery wheel | wheels?
		Pound Puppy | brand figure
		*Power Ranger = Power Rangers figure | brand figure
		*Power Wheels | brand wheels outdoor sound?
		*Pull toy = *Pull-along toy, Pull-along dog | wheels figure? sound?
		Pull-back car = Friction car | wheels
		*Punch and Judy puppet = Punch and Judy | figure
		*Puppet = *Hand puppet, *Glove puppet | figure
		*Push toy = Push-along toy | wheels sound?
		Putty = Thinking putty
		*Puzzle cube = Speed cube, Magic cube
		*Race track = Racing track, Car track| wheels? build?
		*Radio Flyer | brand wheels outdoor
		*Rag doll = Cloth doll | figure
		Raggedy Andy | brand? figure
		*Raggedy Ann = Raggedy Ann doll | brand? figure
		Rainbow Brite | brand figure
		Rainbow High doll = Rainbow High | brand figure
		*Rainbow Loom | brand
		*Rattle = *Baby rattle | sound
		*Razor scooter = Razor | brand wheels outdoor
		Reborn doll | figure
		*Remote control boat = RC boat | outdoor? sound?
		*Remote control car = *RC car, *Radio-controlled car, Remote-controlled car, RC truck, Remote control truck | wheels sound? outdoor?
		*Remote control helicopter = RC helicopter | outdoor? sound?
		*Remote control plane = RC plane, Remote control airplane | outdoor wheels? sound?
		*Remote control robot | figure? sound? wheels?
		*Ride-on car = *Electric car, Ride-on tractor, Ride-on | wheels outdoor sound?
		Robosapien | brand figure sound
		*Robot dog = Robotic dog, Aibo | figure? sound?
		*Robot kit | build
		Rock 'Em Sock 'Em Robots | brand figure? sound?
		*Rocking horse | figure?
		*Roller skate = Skate, Quad skate | wheels outdoor
		*Rollerblade = Inline skate | wheels outdoor brand?
		Roly-poly toy = Wobbly man, Roly poly | figure?
		Rubber band ball
		*Rubber chicken | figure? sound?
		*Rubber duck = *Rubber ducky, Rubber duckie | figure? sound?
		Rubber snake = Toy snake | figure?
		*Rubik's Cube = *Rubix Cube | brand
		Rubik's Snake | brand
		*Russian doll = *Nesting doll, *Matryoshka doll, Matryoshka | figure
		*Sandbox = *Sandpit | outdoor build?
		*Scalextric | brand wheels sound?
		*Schleich = Schleich animal | brand figure
		*Science kit = Science set
		Scoop ball = Velcro catch| outdoor
		*Scooter = *Kick scooter, Push scooter | wheels outdoor
		*Sea-Monkeys | brand
		*See 'n Say | brand sound
		*Seesaw = *Teeter-totter | outdoor
		Sewing kit
		*Shape sorter
		She-Ra | brand figure
		*Shopkin | brand figure
		*Shrinky Dink | brand
		*Sidewalk chalk = *Pavement chalk, *Chalk, Street chalk | outdoor
		Silly Bandz | brand
		*Silly Putty | brand
		*Silly String | brand outdoor?
		*Simon | brand sound
		*Sindy = Sindy doll | brand figure
		*Skateboard | wheels outdoor
		Skeletor | brand figure
		Skip ball = Ankle skipper, Lemon twist | outdoor sound?
		*Skip-It | brand outdoor? sound?
		*Skipping rope = *Jump rope | outdoor
		Sky Dancer | brand figure
		Skylander | brand figure
		*Slap bracelet = Snap bracelet | sound?
		*Sled = *Sledge, *Toboggan | outdoor
		*Slide = Playground slide | outdoor
		Slide whistle | sound
		*Slime
		*Slingshot = *Catapult | outdoor?
		*Slinky | brand
		*Slip 'N Slide | brand outdoor
		*Slot car = Slot car set | wheels sound?
		Smiski | brand figure
		Smurf | brand figure
		*Snap Circuits | brand build
		Snow cone machine
		Soapbox car = Soapbox cart, Soapbox racer, Billy cart, Box cart | wheels outdoor build?
		*Sock monkey | figure
		*Sock puppet | figure
		Socker Boppers | brand
		Sonic screwdriver | brand? sound
		Sonny Angel | brand figure
		Sophie the Giraffe | brand figure sound
		*Space hopper = *Hoppity Hop, *Hopper ball, Bouncy hopper, Sit-and-bounce ball | outdoor?
		*Speak & Spell | brand sound
		Sphero = Sphero robot | brand
		*Spirograph | brand
		Sprinkler | outdoor
		Spy kit = Spy set
		*Squeaky toy = Squeeze toy | sound figure?
		Squinkie | brand figure
		*Squishmallow | brand figure
		*Squishy
		*Stacking cup = Nesting cup
		*Stacking ring = *Ring stacker, Stacking toy, Rock-a-Stack
		Stamp set
		*Star Wars figure = Star Wars action figure | brand figure
		*Star Wars Lego = Lego Star Wars | brand build
		*Sticker = *Sticker book
		*Stickle Brick = Bristle Block | brand build
		*Sticky hand
		*Stilts = Walking stilts | outdoor
		*Stomp rocket | outdoor brand?
		Stomper | brand wheels
		*Strawberry Shortcake doll = Strawberry Shortcake | brand figure
		*Stress ball
		*Stretch Armstrong | brand figure
		*Stuffed animal = *Soft toy, *Plush toy, *Cuddly toy, *Plushie, Stuffie, Stuffy, *Stuffed toy | figure
		*Stuffed bunny = Stuffed rabbit, Toy rabbit, Toy bunny, Cuddly bunny | figure
		*Stuffed dog = Cuddly dog | figure
		Super Ball | brand outdoor?
		*Super Soaker | brand outdoor
		*Superhero figure = Marvel figure, Spider-Man figure, Batman figure | figure brand?
		*Swing = *Swing set, Tire swing, Tyre swing | outdoor
		*Swingball = Tetherball, Totem tennis | outdoor brand?
		*Sylvanian Families = *Calico Critters | brand figure
		Talkboy | brand sound
		*Talking doll | figure sound
		Talking teddy bear = Singing teddy bear | figure sound
		*Tamagotchi | brand sound
		*Tambourine | sound
		*Tangram
		*Tea set
		*Tech Deck | brand wheels
		*Teddy bear = *Teddy, Toy bear | figure
		*Teddy Ruxpin | brand figure sound
		*Teenage Mutant Ninja Turtle = *Ninja Turtle, ~TMNT | brand figure
		*Teething ring = *Teether | sound?
		Tegu blocks = Tegu | brand build
		*Telescope = Spyglass | outdoor?
		Teletubby = Teletubbies doll | brand figure sound?
		*Thomas the Tank Engine = *Thomas the Train, Thomas | brand wheels sound?
		ThunderCats figure = ThunderCats | brand figure
		*Tickle Me Elmo = Elmo | brand figure sound
		Tin toy | figure? wheels?
		*Tinkertoy | brand build
		Tiny Tears | brand figure
		Tomica | brand wheels
		Toniebox = Tonie| brand sound
		*Tonka truck = *Tonka | brand wheels outdoor?
		*Top = *Spinning top | sound?
		Toy ambulance | wheels sound?
		*Toy boat = Toy ship
		*Toy bus | wheels sound?
		*Toy camera
		*Toy car | wheels sound?
		*Toy cash register = *Toy till | sound?
		*Toy castle = Toy fort
		Toy crane | wheels? build?
		*Toy digger = Toy excavator, Toy bulldozer | wheels outdoor? sound?
		*Toy dinosaur = Dinosaur figure | figure
		*Toy drum = Toy drum kit| sound
		*Toy farm = Farm set | figure?
		*Toy garage = Toy car park | wheels?
		*Toy guitar | sound
		*Toy gun = Ray gun, Laser gun, Space gun | sound? outdoor?
		*Toy helicopter | wheels? sound?
		*Toy horse = Model horse | figure
		Toy iron
		*Toy keyboard = Electronic keyboard | sound
		*Toy kitchen = *Play kitchen, Kitchen set | sound?
		*Toy laptop = *Toy computer | sound?
		*Toy lawn mower = Bubble mower | wheels outdoor? sound?
		*Toy microphone | sound?
		Toy motorbike = Toy motorcycle | wheels sound?
		Toy oven
		*Toy parachute = Parachute man| outdoor?
		*Toy phone = *Toy telephone | sound
		*Toy piano | sound
		*Toy plane = *Toy airplane, Toy aeroplane, Toy jet | wheels? sound?
		*Toy police car | wheels sound?
		*Toy race car = Toy racing car | wheels sound?
		*Toy robot | figure? sound?
		*Toy rocket = Toy spaceship | outdoor?
		*Toy shopping cart = *Toy shopping trolley, Shopping trolley | wheels
		*Toy shovel = Toy spade | outdoor build?
		*Toy soldier = *Army men, *Army man, Green army men, Tin soldier | figure
		Toy submarine
		*Toy sword = Foam sword | sound?
		Toy tank | wheels?
		*Toy theater = *Puppet theater, Puppet theatre, Toy theatre
		*Toy tool set = *Tool kit, Toy hammer, Toy workbench, Toy tool kit | build?
		*Toy tractor | wheels sound?
		*Toy train | wheels sound?
		*Toy truck = Toy lorry | wheels sound?
		Toy trumpet = Toy horn, Toy saxophone | sound
		*Toy unicorn = Stuffed unicorn | figure
		Toy vacuum cleaner = Toy vacuum, Toy hoover | sound? wheels?
		*Toy wagon = Pull-along wagon | wheels outdoor
		*Toy wheelbarrow | wheels outdoor
		*Train set = *Model railway, *Model train, Electric train, Electric train set, Model railroad | wheels build? sound?
		*Trampoline | outdoor
		*Transformer | brand figure wheels? sound?
		Trash Pack | brand figure
		*Treehouse | outdoor
		*Tricycle = *Trike | wheels outdoor
		*Troll doll = *Troll | figure brand?
		Uglydoll | brand figure
		Unicycle | wheels outdoor
		Ventriloquist dummy = Ventriloquist's dummy, Ventriloquist doll | figure
		*View-Master | brand
		*Virtual pet = *Digital pet, Electronic pet | sound
		Volcano kit
		Voltron | brand figure
		*VTech | brand sound?
		Wacky Wall Walker | brand
		*Walkie-talkie | sound outdoor?
		*Water balloon = *Water bomb | outdoor
		Water beads
		*Water gun = *Water pistol, *Squirt gun | outdoor
		Water rocket = Bottle rocket | outdoor build?
		*Water slide | outdoor
		Water table | outdoor
		*Webkinz | brand figure
		Weeble | brand figure
		Whee-Lo = Magnet space wheel | wheels? brand?
		Whirly tube | sound
		*Whistle | sound
		*Whoopee cushion | sound
		*Wiffle ball = *Wiffle bat, Wiffle ball bat | brand outdoor
		*Wind-up toy = *Clockwork toy, Clockwork mouse | sound? figure? wheels?
		*Woody = Woody doll | brand figure sound?
		Wooly Willy | brand
		Worry doll | figure
		Wrestling figure = WWE figure | brand? figure
		X-ray specs = X-ray glasses
		*Xylophone = Glockenspiel | sound
		Yak Bak | brand sound
		*Yo-yo
		*ZhuZhu Pet | brand figure sound wheels?
		Zoetrope
		Zoid | brand build wheels? figure?
		Zometool = Zome | brand build
		Zoob | brand build
	`,
	filler: ["toy", "toys", "plastic", "wooden", "kids", "childs", "childrens"],
	wrong: [
		{ say: ["Monopoly", "Scrabble", "Cluedo", "Clue", "Chess", "Checkers", "Draughts", "Jenga", "Connect Four", "Connect 4", "Operation", "Twister", "Uno", "Snakes and ladders", "Chutes and Ladders", "Candy Land", "Mouse Trap", "Hungry Hungry Hippos", "Hungry Hippos", "Battleship", "Battleships", "Guess Who", "Buckaroo", "Risk", "Sorry", "Trivial Pursuit", "The Game of Life", "Pictionary", "Yahtzee", "Dominoes", "Kerplunk", "Pop-Up Pirate", "Ludo", "Backgammon", "Top Trumps", "Crocodile Dentist", "Perfection", "Dungeons & Dragons", "Pokémon cards", "Trading cards", "Playing cards", "Cards", "Dice", "Tic-tac-toe", "Pick-up sticks", "Subbuteo", "Table football", "Foosball", "Air hockey", "Pinball"], why: "That's a game. A toy has no rules to win by." },
		{ say: ["Nintendo", "PlayStation", "Xbox", "Game Boy", "Nintendo Switch", "Wii", "Nintendo DS", "Sega", "Atari", "Minecraft", "Roblox", "Fortnite", "Mario", "Super Mario", "Video game", "Video games", "Games console", "Game console"], why: "That's for playing on a screen." },
		{ say: ["iPad", "iPhone", "Smartphone", "Computer game", "TV", "Television"], why: "That's a gadget, not a toy." },
		{ say: ["Football", "Soccer ball", "Basketball", "Baseball", "Tennis ball", "Tennis racket", "Baseball bat", "Bat", "Cricket bat", "Golf club", "Hockey stick", "Badminton set", "Basketball hoop", "Goal"], why: "That's sports gear. A plain ball counts, though." },
		{ say: ["Hasbro", "Mattel", "Spin Master", "Milton Bradley", "Bandai", "Tomy", "Wham-O", "Kenner", "Disney", "Ty", "Jakks Pacific", "Moose Toys"], why: "That's a company with lots of toys. Name one of them." },
		{ say: ["Toys R Us", "Hamleys", "FAO Schwarz", "Smyths", "The Entertainer", "Toy shop", "Toy store"], why: "That's a place to buy toys." },
		{ say: ["Toy Story", "Paw Patrol", "Peppa Pig", "Bluey", "Frozen", "Star Wars", "Marvel", "Spider-Man", "Spiderman", "Batman", "Superman", "Iron Man", "Hulk", "Mickey Mouse", "Minnie Mouse", "Winnie the Pooh", "Paddington", "Paddington Bear", "Hello Kitty", "Sesame Street", "Harry Potter", "Elsa", "Minions", "Minion", "SpongeBob", "Superhero", "Princess", "Kermit", "Snoopy", "Sonic", "Pikachu"], why: "That's a character or a story. Name a kind of toy." },
		{ say: ["Stick", "Cardboard box", "Blanket", "Bubble wrap", "Sand", "Snow", "Rock", "Stone", "Mud", "Pillow", "Spoon", "String", "Rubber band", "Pots and pans", "Keys", "Remote"], why: "It's fun to play with, but it isn't sold as a toy." },
		{ say: ["Toy box", "Toy chest", "Batteries", "Battery"], why: "That goes with toys, but nobody plays with it." },
		{ say: ["BB gun", "Air rifle", "Airsoft gun", "Fireworks", "Firework", "Sparkler", "Sparklers", "Firecracker"], why: "That's too dangerous to be a toy." },
		{ say: ["Dog toy", "Cat toy", "Chew toy", "Puppy", "Kitten", "Goldfish", "Hamster"], why: "That's a pet, or a toy for one." },
		{ say: ["Toy", "Game", "Board game", "Card game", "Educational toy", "Electronic toy", "Baby toy", "Musical toy", "Outdoor toy", "Remote control toy", "Water toy", "Musical instrument"], why: "That's a whole group of toys and games. Name one toy." },
		{ say: ["Book", "Comic", "Comic book", "Pencil", "Pen", "Paint", "Felt tip", "Marker", "Paintbrush", "Paper", "Scissors", "Glue"], why: "That's for reading, writing or drawing." },
		{ say: ["Pez", "Kinder Egg", "Kinder Surprise", "Happy Meal", "Candy", "Sweets", "Lollipop"], why: "That's something to eat." },
	],
	apart: ["Kit", "Bell", "Wall", "Sling", "Bake"],
});
