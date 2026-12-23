import { list } from "../list.ts";

// In: pastimes people take up for fun, the sports people commonly play as one, and playing an instrument. Out: chores,
// habits, jobs, single video games and whole groups. "outdoor" is "?" where it is often done indoors too. "make" is "?"
// where the result is eaten, grown, mended or only on a screen. "collect" is "?" where finding or buying things is only
// part of it. "stage" is "?" for sports with a routine. "water" is "?" where you can stay on the bank.
export default list({
	id: "hobbies",
	one: "hobby",
	source: [
		"https://en.wikipedia.org/wiki/Hobby",
		"https://en.wikipedia.org/wiki/Category:Hobbies",
		"https://en.wikipedia.org/wiki/Category:Collecting",
		"https://en.wikipedia.org/wiki/List_of_collectables",
		"https://www.wikidata.org/wiki/Q47728",
	],
	checked: "2026-12-22",
	facts: {
		outdoor: { ask: "hobby usually done outdoors", miss: "That one isn't usually done outdoors." },
		make: { ask: "hobby that makes something you can keep", miss: "That one doesn't make something you can keep." },
		collect: { ask: "hobby that is about collecting things", miss: "That one isn't about collecting things." },
		thread: { ask: "hobby using thread, yarn or fabric", miss: "That one doesn't use thread, yarn or fabric." },
		stage: { ask: "hobby where you play music or perform", miss: "You don't play music or perform in that one." },
		water: { ask: "hobby done in or on water", miss: "That one isn't done in or on water." },
	},
	names: `
		3D modelling = 3D modeling, CAD design | make?
		*3D printing | make
		A cappella = Barbershop singing | stage
		*Abseiling = Rappelling | outdoor
		*Accordion = Playing the accordion | stage
		Acoustic guitar | stage
		*Acrobatics = Tumbling | stage?
		*Acting = Drama | stage
		Action figure collecting = *Collecting action figures, Action figures | collect
		Activism = Campaigning
		Aerial silks = Aerial hoop | stage
		*Aerobics
		Aikido
		*Air hockey
		Airsoft | outdoor?
		Amateur dramatics = Community theatre, Community theater, Am-dram | stage
		Amateur radio = *Ham radio
		*American football = Gridiron | outdoor
		*Animation | make
		Ant keeping
		*Antiques = *Antique collecting, Antiquing, Collecting antiques | collect
		App development = Making apps | make?
		*Apple picking | outdoor
		Appliqué | make thread
		*Aqua aerobics = *Water aerobics | water
		Aquascaping | make? water?
		Arcade games
		*Archaeology = Archeology, Amateur archaeology | outdoor
		*Archery | outdoor?
		*Art = Making art, Fine art | make
		*Art collecting = *Collecting art | collect
		Art galleries = Visiting art galleries
		*Arts and crafts = *Crafting, *Crafts, Craft, Handicrafts | make thread?
		*Astrology
		*Astronomy = *Stargazing, Amateur astronomy | outdoor
		Astrophotography | outdoor make
		Athletics = *Track and field | outdoor
		Australian rules football = Aussie rules | outdoor
		*Autograph collecting = *Collecting autographs, Autographs | collect
		*Axe throwing
		*Backgammon
		*Backpacking | outdoor
		Badge collecting = Collecting badges, *Pin collecting, *Collecting pins, Enamel pin collecting, Pin trading, Badges | collect
		*Badminton | outdoor?
		*Bagpipes = Playing the bagpipes | stage
		*Baking | make?
		*Ballet | stage
		Balloon modelling = *Balloon animals, Balloon twisting, Balloon modeling | make? stage?
		*Ballroom dancing = Ballroom, Dancesport | stage
		*Banjo = Playing the banjo | stage
		Banknote collecting = Paper money collecting, Collecting banknotes | collect
		Barbecuing = *Grilling, BBQing, Barbecue, Barbecueing, ~BBQ | outdoor
		*Barbie collecting = Barbie doll collecting | collect
		Base jumping | outdoor
		*Baseball | outdoor
		*Baseball card collecting = *Collecting baseball cards, Baseball cards | collect
		*Basket weaving = Basketry, Basket making | make thread?
		*Basketball | outdoor?
		Bass fishing | outdoor water?
		*Bass guitar = Playing bass, Bass, Playing the bass | stage
		Bath bomb making = Making bath bombs | make
		Batik | make thread
		Baton twirling = Majorettes, Twirling | stage?
		*Beach volleyball | outdoor
		Beachcombing | outdoor collect?
		Beading = *Beadwork, *Bead making | make thread?
		Beanie Baby collecting = *Beanie Babies | collect
		*Beatboxing | stage
		*Beekeeping = Keeping bees, Apiculture | outdoor make?
		Beer brewing = Homebrewing, Brewing, *Brewing beer, *Making beer, Beer making | make?
		Beer can collecting | collect
		Beer tasting = Craft beer, Real ale
		Bell ringing = Campanology, Handbell ringing | stage
		Belly dancing | stage
		Berry picking = Blackberry picking | outdoor
		Bike building = Building bikes, Bike restoration | make
		Bike collecting = Bicycle collecting | collect
		Bike repair = Bicycle repair, Fixing bikes
		Billiards
		*Bingo
		Bird keeping = Keeping birds, Aviculture
		*Birdhouse building = Building birdhouses, Bird box making, Making bird boxes | make
		*Birdwatching = *Birding, *Twitching, Ornithology, Bird spotting | outdoor
		*Blacksmithing = Forging, Metal forging | make
		*Blogging | make?
		BMX riding = BMXing, *~BMX | outdoor
		Board game collecting | collect
		*Board games = Board gaming, Playing board games, Tabletop gaming, Tabletop games
		*Boating | outdoor water
		Bocce | outdoor
		Bodyboarding = *Boogie boarding | outdoor water
		*Bodybuilding
		Bodysurfing | outdoor water
		*Bonsai = Growing bonsai trees, Bonsai trees | outdoor? make?
		*Book club
		*Book collecting = *Collecting books, Bibliophilia | collect
		Bookbinding | make thread?
		Boomerang throwing = Throwing boomerangs | outdoor
		Bottle cap collecting = Collecting bottle caps, Bottle caps | collect
		Bottle collecting = Collecting bottles | collect
		*Bouldering | outdoor?
		Bow hunting | outdoor
		*Bowling = Ten-pin bowling
		*Bowls = *Lawn bowls, Lawn bowling | outdoor
		*Boxing
		Braiding hair = Hair braiding, Braiding, Plaiting hair
		Brazilian jiu-jitsu = ~BJJ
		*Bread making = *Baking bread, Bread baking | make?
		*Breakdancing = Breaking | stage
		Bricklaying | make
		*Bridge
		Building computers = *PC building, *Computer building, Building PCs | make
		*Building snowmen = Building a snowman, Making snowmen | outdoor make?
		Bullet journaling = Bullet journalling | make
		*Bungee jumping = Bungee | outdoor
		Bus spotting | outdoor collect?
		Bushcraft = Survivalism, *Survival skills | outdoor
		*Butterfly collecting | outdoor? collect
		Butterfly watching = Butterflying | outdoor
		Button collecting = Collecting buttons, Buttons | collect
		Button making = Badge making | make
		*Cake decorating = Sugarcraft, Decorating cakes | make?
		*Cake making = *Baking cakes, Cake baking, Making cakes | make?
		Calisthenics
		*Calligraphy | make
		Camera collecting = Collecting cameras | collect
		*Camping | outdoor
		*Candle making = *Making candles, Chandlery | make
		*Canning = Preserving, Home canning | make?
		*Canoeing | outdoor water
		Canyoning = Canyoneering | outdoor water?
		Capoeira | stage?
		Car boot sales = Car booting | outdoor? collect?
		*Car collecting = Classic car collecting, Classic cars, Vintage cars, Collecting classic cars, *Cars | collect
		Car modding = Car tuning, Car customisation, Car customization, Tuning cars | make?
		*Car repair = *Fixing cars, *Working on cars, Car maintenance, Car mechanics, Mechanics | make?
		*Car restoration = Restoring cars, Restoring old cars, Classic car restoration | make?
		Car spotting | outdoor collect?
		Caravanning = Caravaning | outdoor
		*Card collecting = *Trading card collecting, *Collecting cards, *Trading cards, *Collecting trading cards | collect
		*Card games = *Cards, Playing cards
		*Card making = Making cards, Greeting card making | make
		Card tricks = Cardistry | stage
		Carp fishing | outdoor water?
		*Carpentry | make
		*Cartooning = Drawing cartoons, Cartoon drawing | make
		Cat breeding
		*Caving = Spelunking, Potholing | outdoor
		CB radio
		CD collecting = Collecting CDs | collect
		Ceilidh dancing | stage
		*Cello = Playing the cello | stage
		Chainsaw carving | make
		*Checkers = *Draughts
		*Cheerleading = Cheer | stage?
		Cheese making = Making cheese | make?
		*Chess = Playing chess
		China collecting = Collecting china | collect
		*Choir = Choral singing, Singing in a choir | stage
		Cider making = Making cider | make?
		*Circus skills | stage
		Civil War reenactment | outdoor stage?
		*Clarinet = Playing the clarinet | stage
		Classical guitar | stage
		Clay modelling = Clay modeling, Polymer clay, Working with clay | make
		Clay pigeon shooting = Skeet shooting, Clay shooting, Trap shooting | outdoor
		*Climbing = Wall climbing, Indoor climbing | outdoor?
		Clock collecting | collect
		Clock making | make
		Cloud watching = Cloud spotting | outdoor
		*Clubbing = Nightclubbing, Raving
		Coarse fishing | outdoor water?
		Coaster collecting = Tegestology | collect
		*Coffee making = Coffee brewing, Making coffee | make?
		Coffee roasting | make?
		Coin collecting = *Collecting coins, Numismatics, Coins | collect
		*Collage = Collage making, Making collages | make
		*Collecting = Collecting things | collect
		*Coloring = *Colouring, Colouring in, Coloring in, Adult coloring, Adult colouring, Coloring books, Colouring books | make
		*Comedy = *Stand-up comedy, *Stand-up | stage
		*Comic book collecting = *Comic collecting, *Collecting comics, *Collecting comic books, *Comics, *Comic books | collect
		Composing music = *Composing, Music composition | make? stage?
		Composting | outdoor
		Conlanging = Language creation | make?
		Contemporary dance = *Modern dance | stage
		Content creation | make?
		*Cookie decorating = Decorating cookies | make?
		*Cooking = Cookery, Home cooking | make?
		Cornhole | outdoor?
		*Cosplay = *Cosplaying | make? thread? stage?
		Costume making = Costume design, Making costumes | make thread
		Couponing = Coupon clipping
		*Cricket | outdoor
		*Crocheting = *Crochet | make thread
		*Croquet | outdoor
		*Cross-country skiing | outdoor
		*CrossFit
		*Cross-stitching = *Cross-stitch, Counted cross-stitch | make thread
		*Crosswords = *Crossword puzzles, Crossword puzzle, Cryptic crosswords
		Cryptography = Code breaking
		Crystal collecting = Crystals, *Collecting crystals | collect
		Cupcake decorating | make?
		*Curling
		*Cycling = *Biking, *Bike riding, Riding a bike, Bicycle riding, Bicycling, Road cycling | outdoor
		*Dancing = *Dance | stage
		*Darts
		*Debating = *Debate, Public speaking, Toastmasters | stage?
		Decoupage | make
		Deep-sea diving | outdoor water
		Deer hunting = Deerstalking | outdoor
		Diabolo | stage
		Diamond painting = Diamond art | make
		*Digital art = Digital painting, Digital drawing | make
		*Dirt biking = *Motocross, Dirt bike riding | outdoor
		*Disc golf = Frisbee golf | outdoor
		*Diving = High diving | outdoor? water
		*DJing = Mixing music | stage
		Do it yourself = *~DIY | make?
		Dog agility | outdoor?
		*Dog breeding
		Dog showing = Dog shows
		Dog sledding = Mushing | outdoor
		*Dog training = Obedience training | outdoor?
		*Dog walking = *Walking the dog, Walking dogs | outdoor
		*Doll collecting = Collecting dolls, Dolls | collect
		*Doll making = Making dolls | make thread?
		Dollhouses = Dollhouse making, Dollhouse building, Dolls' houses | make collect?
		*Dominoes
		*Doodling | make
		Double bass = Playing the double bass | stage
		*Drag racing | outdoor
		Dragon boat racing = Dragon boating | outdoor water
		*Drawing | make
		Dressage | outdoor
		*Dressmaking = *Making clothes, Clothes making | make thread
		*Driving = Going for a drive | outdoor?
		Drone flying = *Flying drones, *Drones | outdoor
		Drone racing | outdoor?
		*Drumming = *Drums, Playing the drums, Playing drums | stage
		Duck hunting | outdoor
		*Dungeons & Dragons = ~D&D, ~DnD
		DVD collecting = Collecting DVDs | collect
		*Eating out = Dining out, Going to restaurants
		Eclipse chasing | outdoor
		Egg decorating = Egg painting, Easter egg decorating | make
		*Electric guitar | stage
		Electronics = Hobby electronics, Circuit building, Building circuits | make
		*Embroidery | make thread
		Engraving | make
		*Escape rooms = Escape games, Escape room
		*Esports = Competitive gaming
		Etching | make
		Eventing | outdoor
		*Exercise = *Exercising, *Working out, *Fitness, Keeping fit, Keep fit
		*Exploring | outdoor
		Extreme ironing | outdoor
		Falconry | outdoor
		*Fan fiction = *Writing fan fiction, Fanfic | make
		*Fantasy football = Fantasy sports, Fantasy baseball, Fantasy basketball
		*Fashion | thread?
		*Fashion design = Designing clothes, Clothing design | make? thread?
		Feather collecting = Collecting feathers | outdoor? collect
		*Feeding the birds = Bird feeding, Feeding ducks, Feeding birds | outdoor
		Fell running = Hill running | outdoor
		Felting = Needle felting, Felt making, Wet felting | make thread
		*Fencing
		*Field hockey | outdoor
		Field recording | outdoor make?
		*Figure skating | stage? water?
		Figurine collecting = Figure collecting, Collecting figurines | collect
		*Filmmaking = *Making movies, *Making films, Moviemaking | make
		Fire breathing = Fire eating | stage
		Fire dancing = Fire spinning | stage
		*Fishing = *Angling | outdoor water?
		*Fishkeeping = Keeping tropical fish, *Aquariums, Keeping fish, Tropical fish, Aquarium keeping
		Flag collecting = Vexillology | collect
		*Flag football | outdoor
		Flea markets = Flea market shopping | collect?
		*Flower arranging = *Flower arrangement, Floristry, Floral design, Arranging flowers | make?
		*Flower picking = *Picking flowers | outdoor collect?
		Flower pressing = Pressing flowers | make collect?
		*Flute = Playing the flute | stage
		*Fly fishing | outdoor water?
		Fly tying | make thread?
		*Flying = Flying planes, Flying a plane, Learning to fly, Private flying, Piloting | outdoor
		*Folk dancing | stage
		*Football = *Soccer, Association football, Five-a-side football, Five-a-side | outdoor
		Football card collecting = Collecting football cards | collect
		Football shirt collecting = Jersey collecting, Collecting football shirts | collect
		Football sticker collecting = Football stickers, Collecting football stickers | collect
		*Foraging = Wildcrafting | outdoor collect?
		*Fortune telling = Palmistry, Palm reading
		*Fossil hunting = Fossil collecting, Fossicking, Fossils, Fossil searching | outdoor collect
		Free climbing = Free soloing | outdoor
		Freediving | outdoor? water
		French horn = Playing the French horn | stage
		*Friendship bracelets = *Making bracelets, *Making friendship bracelets, *Bracelet making, Friendship bracelet making | make thread
		*Frisbee = Throwing a frisbee | outdoor
		Fruit carving | make?
		*Fruit picking | outdoor
		Funko Pop collecting = Collecting Funko Pops, *Funko Pops | collect
		*Furniture making = Furniture building, Making furniture, Building furniture, Cabinetmaking | make
		Furniture restoration = Restoring furniture, Refinishing furniture, Furniture refinishing | make
		*Gambling = Betting
		Game design = Game development, Making games, Making video games, Video game development, Game making, Video game design | make?
		*Garage sales = *Yard sales | outdoor? collect?
		Garden design | outdoor make?
		*Gardening = Horticulture, *Growing plants, Allotment gardening | outdoor make?
		Gem cutting = Lapidary | make
		Gemstone collecting = Gem collecting | collect
		*Genealogy = *Family history, Family tree research, Ancestry, Family tree | make?
		*Geocaching | outdoor collect?
		Geology = Amateur geology | outdoor?
		*Ghost hunting = Paranormal investigation | outdoor?
		*Glamping | outdoor
		Glass painting | make
		*Glassblowing = Glass making | make
		Gliding | outdoor
		*Go
		*Going to concerts = *Concerts, *Live music, Gigs, Going to gigs
		*Going to festivals = Music festivals, *Festivals | outdoor
		Go-karting = *Karting, Go-kart racing, Kart racing | outdoor?
		Goldsmithing | make
		*Golf = Golfing, Playing golf | outdoor
		*Graffiti | outdoor make?
		*Graphic design = Digital design | make
		Groundhopping | outdoor
		*Growing flowers = Flower gardening | outdoor make?
		*Guitar = *Playing guitar, *Playing the guitar, Guitar playing | stage
		Guitar collecting | collect
		Gun collecting = Collecting guns | collect
		*Gym = *Going to the gym
		*Gymnastics | stage?
		*Hairdressing = Hairstyling, Doing hair
		Hand lettering = Lettering | make
		Handbag collecting = Collecting handbags, Purse collecting, Bag collecting | collect
		*Handball
		Handwriting = Penmanship | make?
		*Hang gliding | outdoor
		*Harmonica = Playing the harmonica | stage
		*Harp = Playing the harp | stage
		Hat collecting = Collecting hats | collect
		Hat making = Millinery | make thread?
		Herb gardening = Growing herbs | outdoor? make?
		Herbalism
		Herping | outdoor
		Highland dancing | stage
		*Hiking = *Hill walking, *Trekking, *Rambling, Bushwalking, Tramping | outdoor
		*Historical reenactment = Reenactment, Battle reenactment, War reenactment | outdoor stage?
		*History = Studying history, Historical research
		Hobby horsing
		*Hockey | outdoor?
		*Home decorating = Decorating, Home decor | make?
		*Home improvement = Home renovation, House renovation | make?
		Horology
		*Horse racing | outdoor
		*Horse riding = *Horseback riding, *Riding horses, Equestrianism, Equestrian, Pony riding, *Riding | outdoor
		Horseshoes = Horseshoe pitching | outdoor
		*Hot air ballooning = *Ballooning, Hot-air balloon riding | outdoor
		Hot Wheels collecting = *Hot Wheels, Collecting Hot Wheels | collect
		*Houseplants = Indoor gardening, Indoor plants, Growing houseplants | make? collect?
		*Hula hooping = Hooping, Hula hoop | stage? outdoor?
		*Hunting = Game hunting | outdoor
		Hydroponics | make?
		Ice climbing | outdoor
		*Ice fishing | outdoor water?
		*Ice hockey | outdoor?
		Ice sculpting = *Ice sculpture, Ice carving | make?
		*Ice skating = *Skating | outdoor?
		Ikebana | make?
		*Illustration = Illustrating | make
		*Improv = Improvisation, Improv comedy | stage
		Insect collecting = *Bug collecting, Collecting insects, Collecting bugs, Entomology | outdoor? collect
		Instrument making = Luthiery, Guitar making, Guitar building | make
		*Interior design = Interior decorating
		Inventing = Inventing things | make?
		*Investing
		*Irish dancing | stage
		*Jam making = *Making jam, Jelly making, Making jelly | make?
		*Jazz dance = Jazz dancing | stage
		*Jet skiing | outdoor water
		*Jewelry making = *Jewellery making, *Making jewelry, *Making jewellery, Jewelry design, Jewellery design | make
		*Jigsaw puzzles = *Jigsaws, *Puzzles, Doing puzzles, Jigsaw puzzle, Doing jigsaws, Jigsaw puzzling, Puzzling, Jigsaw | make?
		*Jogging | outdoor
		*Journaling = *Keeping a diary, Writing a diary, Diary writing, Keeping a journal, Diary keeping, Journal writing, Journalling | make
		*Judo
		*Juggling | stage
		*Jujitsu = *Jiu-jitsu
		Junk journaling | make
		*Karaoke | stage
		*Karate
		*Kayaking | outdoor water
		Keeping chickens = Chicken keeping, Raising chickens | outdoor
		Kendo
		*Keyboard = Playing the keyboard | stage
		Keychain collecting = Collecting keychains, Keyring collecting, Collecting keyrings, Keychains | collect
		*Kickboxing
		Kintsugi | make
		*Kite flying = *Flying kites, Flying a kite, Kites | outdoor
		*Kite making = Making kites, Building kites | make thread?
		*Kitesurfing = Kiteboarding | outdoor water
		Knife collecting = Collecting knives | collect
		Knife throwing
		*Knitting | make thread
		*Knot tying = *Tying knots, *Knots | thread? make?
		*Kung fu
		Lacemaking = Bobbin lace, Making lace | make thread
		*Lacrosse | outdoor
		Landscape painting | outdoor? make
		Landscape photography | outdoor make
		*Landscaping = Landscape gardening | outdoor make?
		*Laser tag = Laser quest | outdoor?
		Latch hooking = Rug hooking | make thread
		Latin dancing | stage
		Leaf collecting = Collecting leaves | outdoor? collect
		*Learning languages = *Languages, *Learning a language, Language learning, Learning a new language, Foreign languages
		Leatherworking = Leather crafting, Leathercraft, Leatherwork | make
		*Lego = Lego building, *Building Lego, *Playing with Lego, Building with Lego | make
		Lego collecting = Collecting Lego | collect
		Letter writing = *Writing letters | make?
		Letterboxing | outdoor
		Letterpress printing = Letterpress | make
		License plate collecting = Number plate collecting, Collecting license plates, Collecting number plates | collect
		*Line dancing | stage
		Linocut = Lino printing, Linocutting, Block printing | make
		Listening to audiobooks = Audiobooks
		*Listening to music = Music listening
		*Listening to podcasts = *Podcasts
		Listening to records = Listening to vinyl
		*Listening to the radio
		Litter picking = Plogging | outdoor
		Live action role-playing = *LARPing, ~LARP, Live action role play | outdoor? stage?
		Local history
		*Lock picking = Locksport
		Logic puzzles = Brain teasers, Nonograms
		*Longboarding | outdoor
		Loom bands | make thread?
		Loom knitting | make thread
		*Macramé | make thread
		Magazine collecting = Collecting magazines | collect
		*Magic = *Magic tricks, *Performing magic, Conjuring, Illusions, Close-up magic | stage
		*Magic: The Gathering | collect?
		Magnet collecting = Fridge magnet collecting, Collecting magnets, Collecting fridge magnets, Fridge magnets | collect
		Magnet fishing | outdoor collect? water?
		*Mahjong = Mah-jongg
		*Makeup = *Doing makeup, Makeup artistry
		Making comics = Drawing comics, Comic making | make
		Making YouTube videos = *YouTube, YouTubing | make
		Mandolin = Playing the mandolin | stage
		*Manga = *Reading manga
		Map collecting = Collecting maps | collect
		Map making = Cartography | make?
		*Marathon running = *Running marathons, *Marathons | outdoor
		Marble collecting = Collecting marbles | collect
		Marbles | outdoor?
		*Martial arts
		Mask making = Making masks | make
		Masonry | make
		Matchbox collecting = Phillumeny, Matchbook collecting | collect
		Mead making | make?
		Medal collecting = Collecting medals | collect
		*Meditation = *Meditating, Mindfulness
		Mending = Darning, Visible mending | make? thread
		Mermaiding | water
		*Metal detecting = Metal detectoring | outdoor collect?
		Metalworking = Metalwork, Machining | make
		Meteorite hunting | outdoor collect
		Meteorology = Weather watching | outdoor?
		Militaria collecting = Militaria | collect
		*Mini golf = Crazy golf, Miniature golf | outdoor?
		Miniature painting = Painting miniatures, Painting models | make
		Miniatures = Miniature making, Making miniatures | make collect?
		*Mixed martial arts = ~MMA
		Mixology = *Cocktail making, *Making cocktails | make?
		Model aircraft = *Model airplanes, *Model planes, Flying model airplanes, Building model airplanes, Aeromodelling, Building model planes, ~RC planes, Model aeroplanes | outdoor? make
		Model car collecting = Toy car collecting, Collecting toy cars, Collecting model cars, Die-cast car collecting | collect
		*Model cars = Building model cars | make collect?
		*Model making = *Model building, *Building models, *Making models, Scale modelling, Scale modeling, Modelling, Airfix, Gunpla, Model kits | make
		Model rockets = Model rocketry, *Rocketry, Building rockets, Rockets | outdoor? make
		*Model ships = *Model boats, Building model ships, Ship modelling, Ship modeling, Model boat building | make
		Model train collecting = Collecting model trains | collect
		*Model trains = *Model railways, *Model railroading, *Model railroads, Model railway, Model train building, Toy trains, Railway modelling | make collect?
		Morris dancing | stage outdoor?
		Mosaics = Mosaic making, Mosaic | make
		*Motor racing = *Car racing, *Racing cars, Motorsport, *Racing, Auto racing, Race car driving, Track days | outdoor
		*Motorcycling = *Motorcycle riding, *Riding motorcycles, Motorbiking, Motorbikes, Motorcycles, Riding motorbikes, Motorbike riding | outdoor
		*Mountain biking | outdoor
		Mountainboarding | outdoor
		*Mountaineering = *Mountain climbing, Alpinism | outdoor
		Movie collecting = Film collecting, Collecting movies | collect
		Muay Thai = Thai boxing
		Mudlarking | outdoor collect? water?
		Mug collecting = Collecting mugs | collect
		*Museums = *Visiting museums, Going to museums
		*Mushroom hunting = Mushroom picking, Mushroom foraging | outdoor collect?
		*Music = *Playing music, *Making music | stage
		Music production = Producing music, Making beats, Beat making | make stage?
		*Musical theatre = *Musical theater, *Musicals | stage
		*Nail art = *Doing nails, Painting nails, Nails, Manicures | make?
		*Nature walks = Nature walk | outdoor
		Nature watching = Nature | outdoor
		*Needlepoint | make thread
		*Needlework = Stitching, *Needlecraft | make thread
		Netball | outdoor?
		Newspaper collecting = Collecting newspapers | collect
		Nordic walking | outdoor
		Novel writing = Writing novels, Writing books, Writing a book | make
		Oboe = Playing the oboe | stage
		Off-roading = Off-road driving, Four-wheel driving, Four-wheeling, 4x4 driving | outdoor
		*Oil painting | make
		*Opera singing = Opera | stage
		*Orchestra = Playing in an orchestra | stage
		Organ = Playing the organ | stage
		*Organizing = Organising, Decluttering, Tidying
		*Orienteering | outdoor
		*Origami = *Paper folding, Making paper cranes, Folding paper | make
		Ornament collecting | collect
		*Paddleboarding = Stand-up paddleboarding, ~SUP, Paddleboard | outdoor water
		Padel | outdoor?
		*Paint by numbers = Painting by numbers | make
		*Paintball = Paintballing | outdoor
		*Painting = Acrylic painting | make
		Paper cutting = Kirigami | make
		Paper marbling = Marbling | make
		*Paper planes = *Paper airplanes, Making paper airplanes, Making paper planes, Paper aeroplanes | make
		Papercraft = Paper crafts | make
		Papermaking = Making paper | make
		Papier-mâché = Paper mache | make
		*Paragliding | outdoor
		Paramotoring | outdoor
		Parasailing | outdoor water?
		*Parkour = Free running | outdoor?
		*Partying = Going out, Going to parties
		Patch collecting = Collecting patches | collect
		*Patchwork | make thread
		Peak bagging = Munro bagging | outdoor
		Pen collecting = Fountain pens, Fountain pen collecting, Pencil collecting | collect
		*Pen pals = *Having a pen pal, Pen friends, Penpalling
		*People-watching | outdoor?
		Perfume collecting = Fragrance collecting | collect
		Perfume making | make
		*Pet keeping = *Pets, *Looking after pets, Keeping pets
		Petanque = Boules | outdoor
		Philosophy
		Photo albums = Making photo albums | make collect?
		Photo collecting | collect
		Photo editing = Photoshop, Photoshopping | make?
		*Photography = *Taking photos, *Taking pictures, Taking photographs | outdoor? make
		*Piano = *Playing the piano, *Playing piano, Piano playing | stage
		*Pickleball | outdoor?
		*Pickling | make?
		*Picnicking = Picnics, Having picnics | outdoor
		Pigeon keeping = Pigeon fancying | outdoor
		*Pigeon racing | outdoor
		*Pilates
		*Pinball
		*Plane spotting = Aircraft spotting, Plane watching | outdoor collect?
		Plant collecting = Collecting plants, Cactus collecting | collect
		Plate collecting = Collecting plates | collect
		*Playing an instrument = *Playing instruments, *Playing a musical instrument, Musical instruments | stage
		*Playing in a band = Being in a band, Band | stage
		Podcasting = *Making podcasts, Recording podcasts | make
		*Poetry = *Writing poetry, *Writing poems, Poetry writing | make stage?
		Poi | stage
		Pokémon card collecting = *Collecting Pokémon cards, *Pokémon cards | collect
		Pokémon collecting | collect
		*Poker = Texas hold 'em
		Polaroid photography = Film photography | make
		*Pole dancing = Pole fitness | stage
		Politics
		*Polo | outdoor
		Pom-pom making = Making pom-poms | make thread
		*Pool = Eight-ball, Shooting pool
		*Portrait painting | make
		Portrait photography | make
		*Postcard collecting = Deltiology, *Collecting postcards, Postcards | collect
		Postcrossing | collect?
		Poster collecting = Collecting posters | collect
		*Pottery = *Ceramics, Making pottery, Pottery making | make
		Powerboating = Speedboating, Motorboating | outdoor water
		*Powerlifting
		Printmaking | make
		*Programming = *Coding, *Computer programming, Software development | make?
		Prospecting = *Gold panning, Panning for gold, Gold prospecting | outdoor collect? water?
		*Pumpkin carving = *Carving pumpkins | make?
		Punch needle | make thread
		Puppet making | make thread?
		*Puppetry = Puppets, Puppeteering, Shadow puppetry | stage
		Pyrography = *Wood burning | make
		Pyrotechnics = *Fireworks | outdoor?
		Quad biking = ATV riding | outdoor
		Quilling = Paper quilling | make
		*Quilting = *Quilt making, Making quilts | make thread
		*Quizzes = *Trivia, *Pub quizzes, *Pub quiz, Quizzing, Quiz nights, Trivia nights
		Racquetball
		*Rafting = Whitewater rafting | outdoor water
		Rapping = MCing, *Rap, Freestyle rapping, Hip hop | stage
		*Reading = *Reading books, Reading comics, Reading novels
		*Record collecting = *Vinyl collecting, *Collecting records, Collecting vinyl, Vinyl record collecting, Vinyl records, Vinyl, Collecting vinyl records | collect
		*Recorder = Playing the recorder | stage
		Recording music = Music recording | make stage?
		*Remote control cars = ~RC cars, *Radio-controlled cars, Remote-controlled cars, ~RC car racing | outdoor? make?
		Reptile keeping = Keeping reptiles, Herpetoculture
		Resin art = Resin casting, Epoxy resin | make
		*Retro gaming
		River tubing = Tubing | outdoor water
		*Road trips | outdoor?
		Robotics = Building robots, Robot building, Making robots, Battle bots | make
		Rock balancing = Rock stacking, Stone stacking, Stone balancing | outdoor
		*Rock climbing = Sport climbing | outdoor
		*Rock collecting = *Collecting rocks, Rockhounding, Mineral collecting, Stone collecting, Pebble collecting, Rocks | outdoor? collect
		Rock painting = Painting rocks, Stone painting | make
		Rock polishing = Rock tumbling | make
		Rock pooling = Tide pooling | outdoor water?
		*Role-playing games = Role-playing, Tabletop role-playing games, Tabletop role-playing, ~RPGs
		*Roller coasters = Riding roller coasters | outdoor
		*Roller skating | outdoor?
		*Rollerblading = Inline skating | outdoor
		*Rounders | outdoor
		*Rowing | outdoor water
		*Rubik's Cube = Speedcubing, Cubing, Solving Rubik's Cubes, Rubik's Cubes
		Rug making = Rug tufting, Tufting, Making rugs, Carpet making | make thread
		*Rugby = Rugby union, Rugby league | outdoor
		*Running = Going for a run | outdoor
		RVing = Motorhoming, Van life | outdoor
		*Sailing = Dinghy sailing | outdoor water
		*Salsa dancing = *Salsa | stage
		*Sand art = Sand painting | make
		Sandboarding | outdoor
		*Sandcastles = *Building sandcastles, Sand sculpture, Sandcastle building, Sand sculpting | outdoor make?
		Sashiko | make thread
		*Saxophone = Playing the saxophone, Playing saxophone, Sax | stage
		Scottish country dancing | stage
		Scoubidou = Lanyard making | make thread?
		*Scouting = Scouts, Girl Scouts, Boy Scouts, Girl Guides | outdoor
		*Scrabble
		*Scrapbooking | make collect?
		Screen printing | make thread?
		Screenwriting = Scriptwriting, Playwriting | make
		*Scuba diving = Scuba | outdoor? water
		*Sculpting = *Sculpture, Making sculptures | make
		Sea fishing = Deep-sea fishing | outdoor water
		Sea kayaking | outdoor water
		*Seashell collecting = *Shell collecting, *Collecting shells, *Collecting seashells, Conchology, Shells, Seashells | outdoor? collect
		Self-defence = Self-defense
		*Sewing = Hand sewing, Machine sewing | make thread
		Ships in bottles = Ship in a bottle | make
		Shoe collecting = *Collecting shoes | collect
		Shoemaking = Cobbling | make
		*Shooting = *Target shooting, Rifle shooting, Pistol shooting | outdoor?
		*Shopping = *Window shopping, Online shopping, Bargain hunting
		Shortwave listening = Shortwave radio, DXing
		Shot glass collecting = Collecting shot glasses | collect
		Show jumping | outdoor
		*Shuffleboard
		*Sightseeing = Tourism | outdoor
		*Sign language = Learning sign language
		Silversmithing | make
		Sim racing
		*Singing | stage
		*Skateboarding | outdoor
		*Sketching | make
		*Skiing | outdoor
		Skimboarding | outdoor water
		Skincare
		*Skipping = *Jump rope, *Jumping rope, Skipping rope, Rope skipping, Double Dutch | outdoor?
		*Skipping stones = Stone skimming, *Stone skipping, Skimming stones | outdoor
		Skittles
		*Skydiving = Parachuting | outdoor
		Slacklining | outdoor stage?
		Slam poetry = Spoken word | stage
		*Sledding = *Sledging, *Tobogganing | outdoor
		Sneaker collecting = *Collecting sneakers, Trainer collecting, Collecting trainers, Sneakers | collect
		*Snooker
		*Snorkeling = *Snorkelling | outdoor? water
		Snow globe collecting = Collecting snow globes, Snow globes | collect
		*Snowball fighting = *Snowball fights | outdoor
		*Snowboarding | outdoor
		*Snowmobiling | outdoor
		Snowshoeing | outdoor
		*Soap making = *Making soap | make
		*Social media
		*Socialising = *Hanging out with friends, *Socializing, *Meeting friends, Seeing friends
		*Softball | outdoor
		Soldering | make?
		*Solitaire = Patience
		*Songwriting = *Writing songs, *Writing music, Lyric writing | make? stage
		Souvenir collecting | collect
		Speedrunning
		*Spinning = Spinning yarn, Wool spinning, Spinning wool | make? thread
		Spoon carving | make
		Spoon collecting = Collecting spoons | collect
		*Sport = Playing sport, Playing sports | outdoor?
		*Sports betting
		Sports card collecting = Collecting sports cards | collect
		Sports memorabilia collecting = Memorabilia collecting | collect
		*Sprinting | outdoor
		*Square dancing | stage
		*Squash
		*Stained glass = Stained glass making, Making stained glass | make
		*Stamp collecting = Philately, *Collecting stamps, *Stamps, Stamp collection | collect
		Steelpan = Steel drums | stage
		*Sticker collecting = *Collecting stickers, Stickers | collect
		Sticker making = Making stickers | make
		Stilt walking | stage
		*Stock trading = Day trading, *Trading stocks
		Stone carving | make
		Stop motion animation = Stop motion | make
		*Storm chasing = Tornado chasing | outdoor
		*Storytelling | stage
		Streaming = Live streaming, Twitch streaming
		*Street art = Mural painting, Painting murals | outdoor make?
		*Street dance = *Hip-hop dancing, *Street dancing | stage
		Street photography | outdoor make
		*Strength training = *Weightlifting, *Lifting weights, *Weight training, Weights, Pumping iron
		String art | make thread
		*Sudoku = Sudoku puzzles
		Sumo wrestling
		*Sunbathing = Tanning | outdoor
		*Surfing = Surfboarding | outdoor water
		*Swimming | outdoor? water
		*Swing dancing | stage
		Sword collecting = Collecting swords | collect
		*Sword fighting = Swordplay
		*Synchronized swimming = Artistic swimming, *Synchronised swimming | stage? water
		Synthesizer = Modular synths | stage
		*Table football = *Foosball
		*Table tennis = *Ping-pong
		*Taekwondo
		*Tai chi | outdoor?
		Tailoring | make thread
		*Tango | stage
		*Tap dancing = Tap | stage
		*Tapestry = Tapestry making | make thread
		*Tarot = Tarot reading, Tarot cards
		Tatting | make thread
		*Tattooing = Tattoo art | make?
		Tattoos = *Collecting tattoos, Getting tattoos | collect?
		Taxidermy | make
		Tea tasting = Tea drinking
		Teacup collecting = Collecting teacups | collect
		Teapot collecting = Collecting teapots | collect
		*Teddy bear collecting = *Collecting teddy bears, Arctophily, Stuffed animal collecting, Teddy bears | collect
		Teddy bear making | make thread
		Telescope making | make
		*Tennis | outdoor?
		Terrarium building = Terrariums, Making terrariums, Terrarium making | make
		*Theatre = *Theater | stage
		Theatre going = *Going to the theatre, Going to the theater, Theatergoing, Going to musicals
		*Theme parks = Visiting theme parks, Going to theme parks, *Amusement parks | outdoor
		Thimble collecting = Collecting thimbles | collect
		*Thrifting = *Thrift shopping, Charity shopping, *Thrift store shopping, Vintage shopping, Charity shops | collect?
		Ticket collecting | collect
		*Tie-dye = *Tie-dyeing, Dyeing, Tie dying, Fabric dyeing, Dyeing fabric | make thread
		*Tightrope walking | stage
		Tinkering = Making things | make?
		Touch rugby = Tag rugby | outdoor
		Toy collecting = Vintage toy collecting, *Collecting toys, Toys | collect
		*Toy making = *Making toys | make thread?
		Toy soldier collecting | collect
		Toy train collecting = Collecting toy trains | collect
		Trading card games = Collectible card games | collect?
		*Trail running | outdoor
		*Train spotting = Railfanning, Trains, Train watching, Railways | outdoor collect?
		Trampolining = *Trampoline | outdoor?
		Trapeze = Flying trapeze | stage
		*Traveling = *Travelling, *Travel, Globetrotting, Seeing the world | outdoor?
		*Treasure hunting | outdoor collect?
		Tree climbing = Climbing trees | outdoor
		Treehouse building = Building treehouses | outdoor make
		*Triathlon = Ironman | outdoor water?
		*Trombone = Playing the trombone | stage
		Truffle hunting | outdoor collect?
		*Trumpet = Playing the trumpet | stage
		Tuba = Playing the tuba | stage
		*Ukulele = Playing the ukulele | stage
		*Ultimate frisbee | outdoor
		Ultra running = Ultramarathon running | outdoor
		Underwater photography | make water
		*Unicycling = *Riding a unicycle | outdoor? stage?
		Upcycling = Furniture flipping | make
		Upholstery | make? thread
		*Urban exploration = Urban exploring, Urbexing, Urbex | outdoor?
		*Vegetable gardening = *Growing vegetables, *Vegetable growing | outdoor make?
		*Ventriloquism | stage
		*Video editing | make
		Video game collecting | collect
		*Video games = *Gaming, *Playing video games, *Video gaming, *Computer games, Playing computer games, PC gaming, Online gaming, Computer gaming, Mobile games, Console gaming
		Video making = *Making videos, Videography | make
		Viola = Playing the viola | stage
		*Violin = *Playing the violin, Playing violin, Fiddle, Playing the fiddle, Violin playing | stage
		*Virtual reality = VR gaming
		Visiting castles | outdoor?
		*Vlogging | make
		*Volleyball | outdoor?
		*Volunteering = Charity work, Volunteer work, Community service
		Wakeboarding = Wakesurfing | outdoor water
		*Walking = *Going for walks, Strolling, Power walking, Going for a walk, Speed walking | outdoor
		*War games = Wargaming, Miniature wargaming
		*Warhammer = Warhammer 40000 | collect?
		Watch collecting = Collecting watches | collect
		Watch repair = Clock repair
		Watching anime = *Anime
		*Watching movies = *Watching films, *Movies, *Films, *Film, *Cinema, *Going to the movies, *Going to the cinema, Film watching, Movie watching
		Watching Netflix = *Netflix, Binge-watching
		*Watching sport = *Watching sports, *Watching football, Watching soccer, Watching baseball
		*Watching TV = *Television, *Watching television, *~TV
		*Watching YouTube
		Watchmaking | make
		Water gardening | outdoor water?
		Water polo | outdoor? water
		*Water skiing | outdoor water
		*Watercolor painting = *Watercolour painting, *Watercolors, *Watercolours, Watercolor, Watercolour | make
		*Weaving = Loom weaving | make thread
		Web design = Web development, Making websites, Building websites | make?
		*Welding | make
		*Whale watching | outdoor water?
		Whisky collecting = Whiskey collecting, Collecting whisky | collect
		Whisky tasting = Whiskey tasting
		*Whistling | stage
		Whitewater kayaking | outdoor water
		Wild camping | outdoor
		Wild swimming = Open-water swimming, Cold water swimming, Sea swimming | outdoor water
		*Wildlife photography = Nature photography, Bird photography | outdoor make
		*Wildlife watching = Wildlife spotting, Wildlife viewing | outdoor
		*Windsurfing | outdoor water
		Wine collecting = Collecting wine | collect
		*Wine making = *Making wine | make?
		*Wine tasting = Oenology, *Wine drinking
		*Wood carving = *Whittling, Carving wood, *Carving | make
		Wood turning | make
		Woodcut = Woodblock printing | make
		*Woodworking = *Woodwork, Working with wood, Joinery | make
		*Word puzzles = *Word games
		*Word searches = Word search, Wordsearch puzzles
		*Wordle
		Worldbuilding | make?
		Worm farming = Vermicomposting | outdoor?
		Wreath making = Making wreaths | make
		*Wrestling
		*Writing = *Creative writing, *Writing stories, *Story writing, Fiction writing | make
		*Yachting = Yacht racing | outdoor water
		Yarn bombing | outdoor? thread
		Yodelling = Yodeling | stage
		*Yoga
		*Yo-yo = Playing with a yo-yo, Yo-yoing | stage?
		Zine making = Making zines | make
		*Zoo visiting = Visiting zoos, *Going to the zoo | outdoor
		*Zumba | stage?
	`,
	wrong: [
		{ say: ["Sleeping", "Sleep", "Napping", "Nap", "Resting", "Relaxing", "Eating", "Food", "Drinking", "Breathing", "Showering", "Sitting", "Living", "Thinking", "Bathing", "Having a bath"], why: "That's part of everyday life, not a hobby." },
		{ say: ["Working", "Work", "Job", "Homework", "Studying", "Study", "School", "Revision", "College", "University", "Teaching", "Making money"], why: "That's work, not a hobby." },
		{ say: ["Cleaning", "Housework", "Chores", "Ironing", "Laundry", "Washing up", "Vacuuming", "Hoovering", "Babysitting", "Parenting", "Washing the car", "Mowing the lawn", "Mowing"], why: "That's a chore, not a hobby." },
		{ say: ["Smoking", "Vaping", "Getting drunk", "Drinking alcohol", "Drugs", "Drinking beer"], why: "That's a habit, not a hobby." },
		{ say: ["Talking", "Chatting", "Gossiping", "Arguing", "Complaining", "Daydreaming", "Texting", "Scrolling", "Doomscrolling", "Procrastinating", "Dating", "Flirting", "Doing nothing", "Laughing", "Sitting around"], why: "That's a way to pass the time, not a hobby." },
		{ say: ["Minecraft", "Fortnite", "Roblox", "Pokémon Go", "The Sims", "Call of Duty", "FIFA", "Mario Kart", "Candy Crush", "Tetris", "Grand Theft Auto", "World of Warcraft", "League of Legends", "Among Us", "Animal Crossing"], why: "That's one video game. The hobby is gaming." },
		{ say: ["Monopoly", "Uno", "Cluedo", "Clue", "Catan", "Settlers of Catan", "Jenga", "Risk", "Blackjack", "Snap", "Rummy", "Connect Four", "Ludo", "Trivial Pursuit", "Battleship"], why: "That's one board or card game. The hobby is board games or card games." },
		{ say: ["Hobby", "Extreme sports", "Water sports", "Winter sports", "Ball games", "Games", "Team sports", "Outdoor activities", "Racket sports", "Racquet sports", "The outdoors", "Outdoors", "Being outside", "Technology", "Science", "Computers"], why: "That's a whole group of hobbies. Name one." },
		{ say: ["Ball", "Camera", "Yarn", "Wool", "Needle", "Bike", "Bicycle", "Boat", "Boats", "Book", "Books", "Paintbrush", "Fishing rod", "Computer", "Phone", "PlayStation", "Xbox", "Nintendo", "Telescope", "Stamp album", "Flowers", "Football match", "The Olympics", "Olympics", "World Cup"], why: "That's something you use or watch, not something you do." },
		{ say: ["Artist", "DJ", "Painter", "Photographer", "Gardener", "Dancer", "Singer", "Actor", "Writer", "Musician", "Chef", "Collector", "Gamer", "Runner", "Swimmer", "Knitter", "Reader", "Athlete"], why: "That's a person. Name the hobby." },
		{ say: ["Dog", "Dogs", "Cat", "Cats", "Horse", "Horses", "Bird", "Birds", "Rabbit", "Hamster"], why: "That's a pet. The hobby is keeping pets." },
		{ say: ["Read", "Swim", "Run", "Cook", "Knit", "Draw", "Sing", "Walk", "Hike", "Fish", "Ski", "Paint", "Sew", "Write", "Bake", "Surf", "Sail", "Climb", "Jog", "Skate", "Hunt", "Camp", "Cycle", "Garden"], why: "Add \"ing\" to make that a hobby." },
	],
	apart: ["Making", "Taking", "Banking", "Sowing", "Sawing", "Towing", "Pacing", "Tracing", "Boiling", "Howling", "Stating", "Saving", "Craving", "Firms", "Gold", "Goal", "Solo", "Pole", "Chest", "Cheese", "Legs", "Socks", "Boys", "Balls", "Carts", "Fighting", "Crying"],
	filler: ["playing", "doing", "going", "learning"],
});
