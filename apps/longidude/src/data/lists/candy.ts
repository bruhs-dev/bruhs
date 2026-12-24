import { list } from "../list.ts";

// In: candy, sweets, gum, mints and chocolate bars, by kind and by the name on the wrapper, from the US, the UK, Canada,
// Australia and a few known everywhere. Out: cookies, crackers, ice cream, and makers who sell under other names.
// "choc" is anything with chocolate in or on it. "chewy" is for gummies, taffy, chews and gum. "nut" takes in peanut
// butter, almonds and coconut with "?". "name" is a brand, and is "?" where a brand has become the plain word.
export default list({
	id: "candy",
	one: "candy or chocolate bar",
	source: [
		"https://en.wikipedia.org/wiki/List_of_candies",
		"https://en.wikipedia.org/wiki/List_of_chocolate_bar_brands",
	],
	checked: "2026-12-24",
	facts: {
		choc: { ask: "candy with chocolate in it", miss: "That one has no chocolate in it." },
		chewy: { ask: "candy that is chewy", miss: "That one isn't chewy." },
		nut: { ask: "candy with nuts or peanut butter in it", miss: "That one has no nuts in it." },
		name: { ask: "candy with a brand name", miss: "That one isn't a brand name." },
	},
	names: `
		*Snickers = Snickers bar | choc nut name chewy?
		*Mars = *Mars bar | choc name chewy?
		*Milky Way | choc name chewy?
		*Twix | choc name
		*Kit Kat | choc name
		*3 Musketeers = *Three Musketeers | choc name
		*Butterfinger | choc nut name
		*Baby Ruth | choc nut name chewy?
		*PayDay | nut name chewy?
		*100 Grand = 100 Grand Bar | choc name chewy?
		*Crunch = *Nestle Crunch, Crunch bar | choc name
		*Krackel | choc name
		*Mr. Goodbar = *Mister Goodbar | choc nut name
		*Hershey's = *Hershey bar, *Hershey, *Hershey's bar, Hershey's milk chocolate | choc name nut?
		*Hershey's Kiss = *Hershey's Kisses, Hershey Kiss, Hershey Kisses | choc name
		Hershey's Cookies 'n' Creme = Cookies 'n' Creme | name choc?
		*Symphony | choc name nut?
		*Special Dark | choc name
		*Almond Joy | choc nut name chewy?
		*Mounds | choc nut? name chewy?
		*Bounty | choc nut? name chewy?
		*Reese's = *Reese's Peanut Butter Cup, *Reese's Cup, *Reese's Peanut Butter Cups, Reese's Cups | choc nut name
		*Reese's Pieces | nut name choc?
		Reese's Fast Break = Fast Break | choc nut name
		*Nutrageous | choc nut name
		*Take 5 = Take Five | choc nut name
		*Whatchamacallit | choc nut name
		*Oh Henry | choc nut name chewy?
		Clark Bar | choc nut name
		5th Avenue = Fifth Avenue | choc nut name
		Zagnut | nut name
		Zero = Zero bar | choc? nut name
		*Charleston Chew | choc chewy name
		*Heath bar = *Heath | choc nut name
		*Skor | choc name
		Daim = Dime bar | choc nut name
		Chunky | choc nut name
		*Cadbury Dairy Milk = *Dairy Milk, *Cadbury, Cadbury's | choc name nut?
		*Cadbury Creme Egg = *Creme Egg | choc name
		*Cadbury Mini Eggs = *Mini Eggs | choc name
		*Cadbury Fruit and Nut = *Fruit and Nut | choc nut name
		Cadbury Whole Nut = Whole Nut | choc nut name
		Cadbury Caramel = Caramel bar | choc name
		*Flake | choc name
		*Crunchie | choc name
		*Curly Wurly | choc chewy name
		*Double Decker | choc name chewy?
		*Boost | choc name nut?
		*Picnic | choc nut name
		*Fudge | choc? chewy?
		*Freddo = Freddo Frog | choc name
		Buttons = *Chocolate buttons, Giant Buttons | choc name?
		*Twirl | choc name
		*Wispa | choc name
		Starbar | choc nut name
		Chomp | choc chewy name
		Time Out | choc name
		*Roses | choc name nut?
		*Heroes | choc name
		*Quality Street | choc name nut?
		*Celebrations | choc name nut?
		*Aero | choc name
		*Lion = *Lion bar | choc name chewy? nut?
		*Yorkie | choc name nut?
		*Rolo = *Rolos | choc name chewy
		*Toffee Crisp | choc name
		Caramac | name
		*Munchies | choc name
		*Smarties | choc? name
		*After Eight | choc name
		Milkybar | choc? name
		Drifter | choc name chewy?
		*Maltesers = Malteser | choc name
		*Galaxy | choc name
		*Dove | choc name nut?
		Minstrels = Galaxy Minstrels | choc name
		Revels | choc name
		Ripple | choc name
		Topic | choc nut name
		*M&M's = *M&M | choc name nut?
		*Peanut M&M's = *Peanut M&M | choc nut name
		*Whoppers | choc name
		*Milk Duds | choc chewy name
		*Junior Mints | choc name
		*York Peppermint Pattie = *Peppermint Pattie, *York Peppermint Patty, *Peppermint patty | choc name
		*Raisinets | choc name chewy?
		*Goobers | choc nut name
		*Sno-Caps | choc name
		*Tootsie Roll = *Tootsie Rolls | choc? chewy name
		*Tootsie Pop | choc? chewy? name
		*Andes = *Andes mint, *Andes mints | choc name
		*Ferrero Rocher | choc nut name
		*Kinder Bueno = *Bueno | choc nut name
		*Kinder Surprise = *Kinder Egg, *Kinder Joy | choc name
		Kinder = Kinder chocolate | choc name
		*Raffaello | nut name
		*Lindt = *Lindor, *Lindt Lindor | choc name nut?
		*Toblerone | choc nut name
		*Ritter Sport | choc name nut?
		*Milka | choc name nut?
		*Godiva | choc name nut?
		*Ghirardelli | choc name
		*Guylian = Chocolate seashells | choc nut name
		*Terry's Chocolate Orange = *Chocolate Orange | choc name
		*Green & Black's | choc name
		Tony's Chocolonely = Tony's | choc name
		Russell Stover | choc name nut?
		See's = See's Candies | choc name nut?
		Mon Cheri | choc name
		Coffee Crisp | choc name
		*Mr. Big = Mr Big bar | choc nut name
		Wunderbar | choc nut name
		Eat-More | choc nut chewy name
		Cherry Ripe | choc nut? name
		Violet Crumble | choc name
		Fantales | choc chewy name
		Jaffas | choc name
		Turkish delight = *Fry's Turkish Delight, Lokum | choc? chewy nut? name?
		Fry's Chocolate Cream | choc name
		Bournville | choc name
		Club | choc name
		*Feastables = MrBeast bar | choc name nut?
		*Dubai chocolate | choc nut
		Goo Goo Cluster | choc nut name
		Idaho Spud | choc name
		Abba-Zaba | nut chewy name
		Bit-O-Honey | nut chewy name
		Mary Jane | nut chewy name
		Chick-O-Stick | nut name
		Necco Wafers = Necco | name
		*Skittles = Skittle | chewy name
		*Starburst = Opal Fruits | chewy name
		*Sour Patch Kids | chewy name
		*Swedish Fish | chewy name
		*Haribo = Goldbears, *Haribo Goldbears | chewy name
		Tangfastics = Haribo Tangfastics | chewy name
		Starmix = Haribo Starmix | chewy name
		*Trolli = Sour Brite Crawlers | chewy name
		*Nerds = Nerds Rope, *Nerds Gummy Clusters | chewy? name
		*Laffy Taffy | chewy name
		*Airheads = Airhead | chewy name
		*Now and Later | chewy name
		*Hi-Chew | chewy name
		*Mike and Ike | chewy name
		*Hot Tamales | chewy name
		*Good & Plenty | chewy name
		*Dots | chewy name
		*Jujubes = *Jujyfruits, Jujube | chewy name
		*Twizzlers = Twizzler | chewy name
		*Red Vines | chewy name
		*Life Savers | name chewy?
		*Jolly Rancher = *Jolly Ranchers | name chewy?
		*Werther's Original = *Werther's | name
		*Warheads = Warhead | name chewy?
		Toxic Waste | name
		*Lemonhead = *Lemonheads | name
		*Jawbreaker = *Gobstopper, *Everlasting Gobstopper | name?
		*Atomic Fireball = *Fireball | name
		Red Hots | name
		*SweeTarts = SweeTart, *Sweet Tarts | name chewy?
		*Pez | name
		*Runts | name
		*Bottle Caps | name
		*Pixy Stix = *Pixie Stix, *Pixie stick | name
		*Fun Dip | name
		*Pop Rocks = *Popping candy | name?
		*Ring Pop | name
		*Push Pop = Baby Bottle Pop | name
		*Dum-Dums = *Dum Dum | name
		*Blow Pop = Charms Blow Pop | name chewy
		*Chupa Chups | name
		*Rockets | name
		*Candy hearts = *Conversation hearts, *Sweethearts, *Love Hearts | name?
		*Candy buttons = Candy necklace
		*Peeps | name chewy?
		*Mentos | chewy name
		*Fruit-tella = Fruitella | chewy name
		Chewits | chewy name
		Drumstick = Drumstick lolly, Refreshers, Refresher | chewy name
		Black Jack = Fruit Salad | chewy name
		*Jelly Tots | chewy name
		*Jelly Babies = Jelly baby | chewy name?
		*Wine gums = *Wine gum, Maynards | chewy
		*Fruit Pastilles = Rowntree's Fruit Pastilles, Fruit Pastille | chewy name
		Fruit Gums | chewy name
		*Percy Pig = Percy Pigs | chewy name
		Parma Violets = Double Lollies | name
		*Dolly Mixture | chewy
		*Liquorice Allsorts = *Allsorts, Bassett's Liquorice Allsorts | chewy name?
		*Sherbet lemon = *Lemon drop, *Lemon sherbet
		*Sherbet Dip Dab = Dip Dab, *Sherbet, Sherbet Fountain | name?
		*Gummy bear = *Gummy bears, *Gummi bear | chewy
		*Gummy worm = *Gummy worms | chewy
		*Gummy = *Gummies, Gummy ring, *Peach ring, Peach rings, Gummy shark | chewy
		*Cola bottle = *Cola bottles, *Gummy cola bottle | chewy
		Fizzy cola bottle = Sour cola bottle | chewy
		Foam shrimp = Foam banana, Foam bananas | chewy
		*Fried egg = Gummy egg | chewy
		*Sour belt = Sour strips, Sour straws, Rainbow belt | chewy
		*Sour candy
		*Jelly bean = *Jelly beans, *Jelly Belly | chewy
		*Gumdrop = *Gumdrops, Spice drops | chewy
		*Orange slice = Fruit slice | chewy
		*Fruit snack = *Fruit snacks, *Gushers, *Fruit Roll-Up, *Fruit by the Foot | chewy
		*Licorice = *Liquorice, Licorice rope, *Red licorice, Licorice wheel, Salty liquorice | chewy
		*Bubble gum | chewy
		*Chewing gum = *Gum, *Gumball | chewy
		*Bazooka = Bazooka Joe | chewy name
		*Bubble Tape = *Big League Chew | chewy name
		*Hubba Bubba | chewy name
		*Bubblicious | chewy name
		*Dubble Bubble | chewy name
		*Juicy Fruit = *Doublemint, *Wrigley's, Spearmint | chewy name
		*Big Red | chewy name
		*Trident = *Orbit, *Extra | chewy name
		*Dentyne = *Chiclets, *Stride, *5 gum | chewy name
		*Altoids | name
		*Tic Tac = *Tic Tacs | name
		*Polo = Polos, Polo mint | name
		*Ice Breakers | name
		*Certs = Breath Savers | name
		Fisherman's Friend | name
		*Ricola = Halls | name
		*Mint = *Breath mint, *Peppermint, Starlight mint
		*Butter mint = After dinner mint
		*Humbug = *Mint humbug, *Bullseye
		*Mint imperial
		Kendal mint cake
		*Candy cane
		*Candy corn | chewy
		*Candy apple = *Caramel apple, *Toffee apple
		*Cotton candy = *Candyfloss, *Fairy floss
		*Rock candy = *Stick of rock, *Seaside rock, *Rock
		*Candy cigarette = Candy cigarettes, Candy stick
		*Candy bar
		*Lollipop = *Lolly, *Sucker
		*Hard candy = *Boiled sweet, *Butterscotch disc
		*Butterscotch
		*Barley sugar
		*Pear drop = Pear drops, Rhubarb and custard, Rhubarb and custards
		*Cough drop
		*Caramel = *Caramels, Salted caramel, Caramel cream, *Chocolate caramel | chewy choc?
		*Toffee = *English toffee | chewy? nut?
		*Taffy = *Saltwater taffy | chewy
		*Nougat = Torrone | chewy nut?
		*Marshmallow = *Marshmallows | chewy
		*Honeycomb = Cinder toffee, Sponge toffee
		*Peanut brittle = *Brittle, Almond brittle | nut
		*Praline = *Pralines | nut choc?
		*Marzipan | nut chewy?
		*Divinity | nut chewy?
		*Coconut ice | nut? chewy?
		*Turtle = Turtles, Pecan turtle | choc nut chewy?
		*Rocky road | choc nut chewy
		*Chocolate = *Chocolate bar, *Milk chocolate, *Dark chocolate, *White chocolate | choc
		*Box of chocolates | choc nut?
		*Truffle = *Chocolate truffle, *Chocolate truffles | choc
		*Bonbon = Bonbons | choc? chewy?
		*Chocolate coin = *Chocolate coins, *Chocolate money | choc
		*Chocolate egg = *Easter egg | choc
		*Chocolate bunny = *Easter bunny, *Chocolate rabbit | choc
		*Chocolate-covered raisins = *Chocolate raisin, Chocolate raisins | choc chewy?
		*Chocolate-covered peanuts = *Chocolate peanut | choc nut
		*Chocolate-covered almonds = Chocolate almond | choc nut
		*Chocolate-covered cherry = Chocolate liqueur, *Cherry cordial, Queen Anne | choc
		*Chocolate-covered pretzel = *Chocolate pretzel | choc
		*Chocolate bark = *Peppermint bark | choc nut?
		*Chocolate mouse = White mouse, White mice | choc? chewy?
		*Peanut butter cup = Buckeye | choc nut
		*Peanut cluster = Nut cluster | choc nut
		*Yogurt pretzel = Yogurt raisin | chewy?
		*Jordan almond = Sugared almond, *Candied almond | nut
		*Halva = Halvah | nut?
		*Dragon's beard candy | nut?
		*Sesame candy = Sesame snap
		*Dulce de leche candy = Vero Mango, Pulparindo | chewy?
		Tamarind candy | chewy
		*White Rabbit | chewy name
		*Botan Rice Candy = Botan | chewy name
		*Pocky | choc name
		Kopiko = Coffee candy | name?
		*Sugar Daddy = *Sugar Babies | chewy name
		*Boston Baked Beans | nut name
		*Cow Tales | chewy name
		*Circus peanut = Circus peanuts | chewy
		*Wax lips = Nik-L-Nip, Wax bottle | chewy
		*Fizz Wiz | name
		*Sixlets | choc name
		*Mallo Cup | choc name chewy?
		*Sky Bar | choc nut name
		*Ice cube candy = Ice Cubes | choc name?
		Big Hunk | nut chewy name
		*Almond Roca | choc nut name
		Caramilk = Cadbury Caramilk | choc name
		Zotz | name
		Sour Punch = Sour Punch Straws | chewy name
		Bridge mix | choc nut?
		Flumps = Flump | chewy name
		Maoam | chewy name
		Carambar | chewy name
		Marabou = Whittaker's | choc name nut?
		Pineapple Lumps | choc chewy name
		Musk stick
		Horehound = Horehound drop
		Maple candy = Maple sugar candy
		Konpeito
		Hanukkah gelt = *Gelt | choc
		Turron | nut
		Dalgona
		Aniseed ball = Aniseed balls
		U-No Bar = U-No | choc nut name
		Animal Bar | choc name
		Astros | choc name
		Juicy Drop Pop | name
	`,
	filler: ["candy", "candies", "sweet", "sweets", "bar", "chocolate"],
});
