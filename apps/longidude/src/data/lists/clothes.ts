import { list } from "../list.ts";

// "sleeves" goes by the usual cut. Garments sold both with and without sleeves, such as dresses, are marked "?".
// Jewelry and other things that are worn but aren't quite clothing are on the list without a star.
export default list({
	id: "clothes",
	one: "item of clothing",
	source: [
		"https://en.wikipedia.org/wiki/Template:Clothing",
		"https://en.wikipedia.org/wiki/List_of_headgear",
		"https://en.wikipedia.org/wiki/List_of_shoe_styles",
	],
	checked: "2026-12-22",
	facts: {
		head: { ask: "item of clothing worn on the head", miss: "You don't wear that one on your head." },
		feet: { ask: "item of clothing worn on the feet", miss: "You don't wear that one on your feet." },
		legs: { ask: "item of clothing with legs", miss: "That one has no legs." },
		sleeves: { ask: "item of clothing with sleeves", miss: "That one has no sleeves." },
		under: { ask: "item of clothing that is underwear", miss: "That one isn't underwear." },
		neck: { ask: "item of clothing worn around the neck", miss: "You don't wear that one around your neck." },
	},
	filler: ["pair"],
	names: `
		*Hat | head
		*Cap | head
		*Baseball cap = Ball cap, Snapback | head
		Trucker hat = Trucker cap | head
		*Flat cap = Cloth cap | head
		Newsboy cap = Baker boy hat, Baker boy cap, Paperboy cap | head
		*Beanie = Knit cap, Knitted hat, Woolly hat, Winter hat, Stocking cap, Tuque, Toque | head
		Bobble hat = Pom-pom hat | head
		*Beret | head
		*Top hat | head
		*Bowler hat = Bowler, Derby hat | head
		*Cowboy hat = Stetson | head
		*Sombrero | head
		Straw hat | head
		*Sun hat = Floppy hat, Wide-brimmed hat | head
		*Bucket hat | head
		Boonie hat = Bush hat | head
		Slouch hat | head
		Cork hat | head
		Panama hat = Panama | head
		*Fedora | head
		Trilby | head
		Homburg | head
		Boater = Boater hat | head
		Pork pie hat | head
		Deerstalker = Sherlock Holmes hat | head
		Fez = Tarboosh | head
		Bonnet | head
		Easter bonnet | head
		Cloche = Cloche hat | head
		Pillbox hat | head
		Fascinator | head
		Tam-o'-shanter = Tammy, Tam | head
		Glengarry | head
		Balmoral | head
		Tricorne = Tricorn, Three-cornered hat | head
		Bicorne = Bicorn, Cocked hat | head
		Pirate hat | head
		Ushanka = Trapper hat, Russian hat | head
		Fur hat | head
		Cossack hat = Papakha | head
		Coonskin cap = Raccoon hat | head
		Bearskin | head
		Busby | head
		Kepi | head
		Shako | head
		Pith helmet = Safari hat | head
		Peaked cap = Officer's cap | head
		Sailor hat = Sailor cap | head
		Captain's hat | head
		Garrison cap = Side cap, Forage cap | head
		Sou'wester | head
		Rain hat | head
		Rasta hat = Rastacap | head
		Nightcap | head
		Mob cap | head
		Wizard hat | head
		*Witch's hat = Witch hat | head
		*Santa hat = Christmas hat | head
		*Party hat | head
		Dunce cap = Dunce hat | head
		Jester hat | head
		*Chef's hat | head
		Nurse's cap | head
		Mortarboard = Graduation cap, Graduation hat | head
		Conical hat = Rice hat, Bamboo hat, Non la | head
		*Helmet | head
		*Bike helmet = Bicycle helmet, Cycle helmet, Cycling helmet | head
		*Hard hat | head
		*Crash helmet = Motorcycle helmet, Motorbike helmet | head
		Riding hat = Riding helmet, Jockey cap | head
		Football helmet | head
		*Swimming cap = *Swim cap, Bathing cap | head
		*Shower cap | head
		Skullcap | head
		*Turban | head
		Durag = Do-rag | head
		*Bandana = Bandanna, Kerchief | head neck?
		*Headscarf | head neck?
		*Hijab | head neck?
		Niqab | head?
		*Burqa = Burka | head? sleeves?
		Chador | head?
		Dupatta | head? neck?
		Keffiyeh = Shemagh | head neck?
		Kippah = *Yarmulke, Kippa | head
		Shtreimel | head
		Zucchetto | head
		Biretta | head
		Mitre = Miter | head
		Wimple | head neck?
		Coif | head
		Snood | head? neck
		*Veil = Bridal veil, Wedding veil | head
		*Hood | head
		*Balaclava = Ski mask | head
		Headdress | head
		War bonnet | head
		*Headband = Hairband, Alice band | head
		Sweatband | head?
		*Earmuffs | head
		Ear warmer | head
		Visor = Sun visor | head
		*Crown | head
		*Tiara | head
		Coronet | head
		Diadem | head
		Wig = Hairpiece | head
		Toupee | head
		Hair net | head
		Hair clip = Hair slide, Barrette, Hairpin | head
		Scrunchie = Hair tie, Hair bobble | head?
		*Mask = Face mask | head?
		*Glasses = Eyeglasses, Spectacles, Specs | head?
		*Sunglasses = Shades | head?
		Goggles = Swimming goggles, Ski goggles | head?
		Monocle | head?
		Eye patch | head?
		Blindfold | head?

		*Shoe | feet
		*Boot | feet
		*Sneaker = *Trainer, Tennis shoe, Gym shoe | feet
		*Running shoe | feet
		High-top = Hi-top | feet
		Plimsoll = Plimsole | feet
		Canvas shoe | feet
		Basketball shoe | feet
		*Football boot = Soccer cleat, Soccer shoe, Rugby boot | feet
		Cleat = Spike | feet
		Golf shoe | feet
		Cycling shoe | feet
		Climbing shoe | feet
		Skate shoe | feet
		Deck shoe = Boat shoe | feet
		Court shoe = Pump | feet
		*High heel = Heel, High-heeled shoe | feet
		*Stiletto = Stiletto heel | feet
		Kitten heel | feet
		Wedge = Wedge heel | feet
		Platform shoe = Platform | feet
		Platform boot | feet
		Flat = *Ballet flat, Ballet pump | feet
		*Ballet shoe = *Ballet slipper | feet
		Pointe shoe | feet
		Tap shoe | feet
		Jazz shoe | feet
		Dance shoe | feet
		*Slipper = House shoe | feet
		*Sandal | feet
		Gladiator sandal | feet
		*Flip-flop = Jandal | feet
		Slider = Slide | feet
		*Clog = Croc, Crocs | feet
		Espadrille | feet
		Moccasin | feet
		*Loafer = Penny loafer | feet
		Slip-on = Slip-on shoe | feet
		Brogue = Wingtip | feet
		Oxford shoe = Oxford | feet
		Derby shoe = Derby | feet
		Dress shoe = School shoe | feet
		Mary Jane | feet
		Monk shoe = Monk strap | feet
		Mule | feet
		Winklepicker | feet
		Brothel creeper = Creeper | feet
		Jelly shoe = Jelly | feet
		Water shoe = Aqua shoe | feet
		Bowling shoe | feet
		Ankle boot = Bootie | feet
		Chelsea boot | feet
		Desert boot = Chukka boot | feet
		*Cowboy boot | feet
		Biker boot = Motorcycle boot | feet
		Combat boot = Army boot, Military boot | feet
		Work boot = Safety boot, Steel toe boot | feet
		*Hiking boot = Walking boot | feet
		*Wellington boot = Wellington, *Welly, Wellie, *Rubber boot, Gumboot, Rain boot | feet
		Riding boot | feet
		Snow boot = Moon boot, Winter boot | feet
		*Ski boot | feet
		Ugg boot = Ugg, Sheepskin boot | feet
		Mukluk | feet
		Go-go boot | feet
		Knee-high boot = Knee boot | feet
		Thigh-high boot = Thigh boot, Over-the-knee boot | feet
		Wader | feet? legs?
		*Ice skate = Skate | feet
		*Roller skate = Rollerblade | feet
		Snowshoe | feet
		Flipper = Swim fin | feet
		*Sock | feet
		Ankle sock = Trainer sock | feet
		*Knee sock = Knee-high sock, Knee-high | feet
		Bed sock | feet
		Football sock = Sports sock, Tube sock | feet
		Toe sock | feet
		Bobby sock | feet
		Tabi | feet
		Bootee = Baby bootee | feet
		Galosh = Overshoe, Galoshes | feet
		Spat | feet
		*Stocking = Nylons, Hold-up | feet? legs? under?
		Fishnet stocking = Fishnets, Fishnet tights | feet? legs? under?
		*Tights = Pantyhose, Hose, Hosiery | feet? legs under?
		Leg warmer | legs?
		Gaiter | feet? legs?
		Shin guard = Shin pad | legs?

		*Trousers = Slacks | legs
		*Pants | legs under?
		*Jeans = Denims, Blue jeans, Levi's | legs
		*Skinny jeans | legs
		Ripped jeans | legs
		Mom jeans = Mum jeans | legs
		Jeggings = Jegging | legs
		*Leggings = Legging | legs
		Yoga pants | legs
		*Sweatpants = Joggers, Jogging bottoms, Tracksuit bottoms, Track pants, Trackies, Jogging pants | legs
		Chinos = Khakis | legs
		Cargo pants = Cargo trousers, Combat trousers, Combats | legs
		Corduroys = Cords, Corduroy trousers | legs
		Bell-bottoms = Flares, Flared trousers | legs
		Bootcut jeans | legs
		Dress pants = Suit trousers, Suit pants | legs
		Palazzo pants | legs
		Harem pants = Hammer pants | legs
		Parachute pants | legs
		Leather pants = Leather trousers | legs
		Culottes | legs
		Capri pants = Capris, Pedal pushers | legs
		Drainpipe trousers = Drainpipes | legs
		Plus fours | legs
		Knickerbockers | legs
		Breeches = Britches | legs
		Jodhpurs = Riding breeches | legs
		Pantaloons | legs
		Lederhosen | legs
		Ski pants = Snow pants | legs
		Salopettes | legs
		Waterproof trousers = Rain pants, Waterproofs | legs
		Chaps | legs
		Salwar = Shalwar | legs
		Churidar | legs
		*Shorts | legs
		Bermuda shorts = Bermudas | legs
		Cargo shorts | legs
		Denim shorts = Jean shorts, Jorts, Cut-offs | legs
		Gym shorts = Running shorts, Football shorts | legs
		Cycling shorts = Bike shorts | legs
		Hot pants = Short shorts, Booty shorts | legs
		Board shorts | legs
		*Dungarees = *Overalls, Bib overalls | legs
		*Skirt
		*Miniskirt = Mini
		*Maxi skirt = Long skirt
		Midi skirt
		Pencil skirt
		Pleated skirt
		Denim skirt
		Hula skirt = Grass skirt
		Tutu = Ballet skirt
		Hoop skirt = Crinoline, Farthingale | under?
		Skort | legs?
		*Kilt
		Sarong = Pareo
		Lungi
		Dhoti
		Loincloth = Breechcloth | under?

		*Dress | sleeves?
		*Wedding dress = Bridal gown, Wedding gown, Bridal dress | sleeves?
		Evening gown = Evening dress | sleeves?
		*Ball gown = Gown | sleeves?
		Cocktail dress | sleeves?
		Party dress | sleeves?
		*Prom dress | sleeves?
		*Little black dress = ~LBD | sleeves?
		Bridesmaid dress | sleeves?
		Summer dress | sleeves?
		Sundress
		Maxi dress | sleeves?
		*Minidress | sleeves?
		Shirt dress | sleeves
		Sweater dress = Jumper dress | sleeves
		Wrap dress | sleeves?
		Bodycon dress | sleeves?
		Slip dress
		Pinafore = Pinafore dress, Pinny
		Frock | sleeves?
		Smock | sleeves?
		Tunic | sleeves?
		*Toga
		Sari = Saree
		Salwar kameez = Shalwar kameez, Punjabi suit | legs sleeves
		Lehenga
		Kurta | sleeves
		Kurti | sleeves
		Sherwani | sleeves
		*Kimono | sleeves
		Yukata | sleeves
		Obi
		Hakama | legs?
		Hanbok | sleeves
		Cheongsam = Qipao | sleeves?
		Ao dai | legs? sleeves
		Hanfu | sleeves
		Kaftan = Caftan | sleeves
		Abaya | sleeves
		Thobe = Thawb, Dishdasha, Kandura | sleeves
		Djellaba = Jellaba | sleeves
		Dashiki | sleeves
		Agbada | sleeves
		Dirndl | sleeves?
		Muumuu | sleeves

		*Shirt = Dress shirt, Button-down shirt, Button-up shirt, Button-down, Button-up | sleeves
		*T-shirt = Tee, Tee shirt | sleeves
		*Polo shirt = Golf shirt, Polo | sleeves
		Long-sleeved shirt = Long-sleeve shirt, Long-sleeve top, Long-sleeved top | sleeves
		Henley = Henley shirt, Grandad shirt | sleeves
		*Hawaiian shirt = Aloha shirt | sleeves
		Football shirt = Football jersey, Soccer jersey, Rugby shirt | sleeves
		Sweatshirt | sleeves
		Flannel shirt = Flannel, Lumberjack shirt, Checked shirt | sleeves
		Denim shirt | sleeves
		Silk shirt | sleeves
		Undershirt | sleeves? under
		*Vest = String vest | under?
		*Tank top = Singlet, Muscle shirt, Sleeveless shirt, Wifebeater | under?
		*Top | sleeves?
		Crop top = Belly top, Cropped top | sleeves?
		Tube top = Boob tube, Bandeau
		Halter top = Halterneck
		Camisole = Cami | under
		*Blouse | sleeves
		Bodysuit | legs? sleeves? under?
		*Sweater = *Jumper, *Pullover | sleeves
		*Christmas jumper = Christmas sweater | sleeves
		*Hoodie = Hooded sweatshirt, Hoody | sleeves
		*Cardigan = Cardie | sleeves
		*Turtleneck = Turtleneck sweater, Turtleneck jumper, Polo neck, Roll neck, Roll-neck sweater | sleeves
		V-neck = V-neck sweater | sleeves
		Crew neck | sleeves
		Fleece | sleeves
		*Jersey | sleeves?
		Guernsey | sleeves
		Sweater vest = Knitted vest
		Twinset | sleeves
		Shrug | sleeves
		Bolero = Bolero jacket | sleeves?
		*Waistcoat
		*Corset = Basque, Bustier | under
		Bodice | sleeves?

		*Suit = Lounge suit, Business suit, Three-piece suit | legs? sleeves
		*Tuxedo = Dinner jacket, Dinner suit, Tux | legs? sleeves
		Trouser suit = Pantsuit | legs sleeves
		*Jacket | sleeves
		*Coat | sleeves
		Overcoat = Greatcoat, Topcoat | sleeves
		*Blazer | sleeves
		Suit jacket | sleeves
		Sports jacket = Sport coat, Sports coat | sleeves
		Smoking jacket | sleeves
		Tailcoat = Tails, Morning coat, Swallow-tailed coat | sleeves
		Frock coat | sleeves
		*Leather jacket = Biker jacket | sleeves
		*Denim jacket = Jean jacket | sleeves
		Bomber jacket = Bomber, Flight jacket | sleeves
		Varsity jacket = Letterman jacket | sleeves
		Tracksuit top = Track jacket | sleeves
		*Raincoat = Mackintosh, Mac, Rain jacket, Waterproof jacket, Slicker | sleeves
		*Trench coat | sleeves
		Anorak = Cagoule, Kagoul | sleeves
		*Parka | sleeves
		Windbreaker = Windcheater, Windproof jacket | sleeves
		Puffer jacket = Puffer coat, Puffer, Down jacket | sleeves
		*Duffel coat = Duffle coat | sleeves
		Pea coat = Reefer jacket | sleeves
		*Fur coat | sleeves
		Sheepskin coat | sleeves
		Winter coat | sleeves
		Car coat | sleeves
		Ski jacket | sleeves
		Donkey jacket | sleeves
		Safari jacket | sleeves
		Harrington jacket | sleeves
		Nehru jacket | sleeves
		Doublet | sleeves?
		Jerkin
		Gilet = Body warmer, Puffer vest
		*Life jacket = Life vest, Buoyancy aid
		Hi-vis vest = High-vis vest, Safety vest, Hi-vis jacket, High-visibility jacket | sleeves?
		*Bulletproof vest = Flak jacket, Body armour, Body armor, Stab vest
		*Straitjacket = Straightjacket | sleeves
		*Cape
		*Cloak
		*Poncho
		Shawl = Pashmina, Stole, Wrap | neck?
		Feather boa = *Boa | neck
		Tabard
		*Apron
		Bib | neck

		Jumpsuit | legs sleeves?
		Playsuit = Romper, Romper suit | legs sleeves?
		Catsuit | legs sleeves
		Unitard | legs sleeves?
		Leotard | sleeves?
		*Onesie | legs? sleeves
		Babygro = Sleepsuit | legs sleeves
		*Boiler suit = Coveralls | legs sleeves
		*Tracksuit = Sweatsuit, Shell suit | legs sleeves
		Flight suit | legs sleeves
		*Spacesuit | legs sleeves
		Hazmat suit | legs sleeves
		Snowsuit = Ski suit | legs sleeves
		*Wetsuit | legs sleeves?
		Dry suit | legs sleeves
		Lab coat | sleeves
		Scrubs | legs sleeves
		Chef's jacket = Chef's whites | sleeves
		*Uniform = School uniform | legs? sleeves?
		Costume = Fancy dress | legs? sleeves?
		Hospital gown | sleeves
		Cassock | sleeves
		Academic gown = Graduation gown | sleeves
		Surplice | sleeves
		Habit = Nun's habit | sleeves
		Judogi = Gi, Karategi, Keikogi | legs sleeves
		Bathrobe = *Dressing gown, *Robe, Housecoat | sleeves
		*Pajamas = *Pyjamas, ~PJs, Pajama | legs sleeves
		Pajama pants = Pyjama bottoms, Pajama bottoms | legs
		Nightgown = Nightdress, Nightie | sleeves?
		Nightshirt | sleeves
		Snuggie = Sleeved blanket | sleeves

		*Underwear = Undies, Undergarment, Underclothes | legs? under
		*Underpants = Tighty-whities, Y-fronts, Briefs | legs? under
		*Boxer shorts = *Boxers | legs under
		*Boxer briefs = Trunks | legs under
		*Knickers = *Panties, Panty | legs? under
		Jockstrap = Athletic supporter | under
		*Bra = *Brassiere | under
		*Sports bra | under
		Push-up bra | under
		Strapless bra | under
		Training bra | under
		Nursing bra | under
		Bralette | under
		*Thong = G-string | under feet?
		French knickers = Tap pants | legs? under
		Bloomers | legs under
		*Long johns = Thermals, Thermal underwear, Long underwear | legs sleeves? under
		Base layer | legs? sleeves? under
		*Petticoat = Underskirt | under
		Slip = Half slip | under
		Girdle | under
		Shapewear = Spanx | legs? under
		Suspender belt = Garter belt | under
		Garter | under?
		*Lingerie | under
		Teddy | under
		Negligee | sleeves? under?
		Babydoll | under?
		Nipple tassel = Pasty | under?
		*Diaper = *Nappy | legs? under
		Union suit | legs sleeves under
		Codpiece | under?
		Chemise | sleeves? under
		*Swimsuit = *Bathing suit, Swimming costume, One-piece swimsuit, One-piece, Cossie, Bathers
		*Bikini
		*Bikini top
		Bikini bottoms
		Tankini
		Monokini
		Burkini | head? legs sleeves
		*Swimming trunks = Swim trunks, Swim shorts | legs
		Speedos = Swim briefs, Budgie smugglers
		Rash guard = Rash vest | sleeves

		*Scarf = Muffler | neck
		*Tie = *Necktie | neck
		*Bow tie | neck
		Bolo tie = Bootlace tie | neck
		Clip-on tie = School tie, Kipper tie | neck
		Cravat = Ascot, Ascot tie | neck
		Neckerchief = Neck scarf | neck
		Neck warmer = Neck gaiter, Buff | head? neck
		Ruff | neck
		Collar | neck
		Clerical collar = Dog collar | neck
		Dickey = Dickie | neck
		Jabot | neck
		Choker | neck
		Necklace = Beads, Pearls | neck
		Pendant = Locket, Medallion | neck
		Chain | neck
		Lei = Garland | neck
		Lanyard | neck

		*Glove | sleeves?
		*Mitten = Mitt
		Fingerless glove
		*Boxing glove
		Oven glove = Oven mitt
		Rubber glove
		*Baseball glove = Baseball mitt, Catcher's mitt
		Driving glove
		Gauntlet
		Muff
		Arm warmer | sleeves?
		Armband
		Wristband
		*Belt
		Braces = *Suspenders | under?
		Cummerbund
		Sash
		Bum bag = Fanny pack
		Tool belt
		Cufflink
		Knee pad
		Elbow pad
		Shoulder pad
		Watch = Wristwatch
		Bracelet = Bangle
		Ring = Wedding ring
		Earring | head?
		Brooch
		Anklet = Ankle bracelet
		Badge
		Pocket square = Handkerchief, Hanky
		Boutonniere = Buttonhole
		Epaulette = Epaulet
		Chain mail = Hauberk | sleeves?
		Suit of armour = Suit of armor, Armour, Armor | head? legs? sleeves?
		Breastplate
		Flower crown = Floral crown | head
		Laurel wreath | head?
		Paper hat = Paper crown | head
		Fishing hat | head
		Crew sock | feet
		Compression sock | feet
		Slipper sock | feet
		Mankini
		Boyshorts | legs under
		Compression shorts | legs under?
		Linen trousers = Linen pants | legs
		Work trousers = Work pants | legs
		A-line skirt
		Wrap skirt
		Leather skirt
		Tennis skirt
		Poodle skirt
		Quarter-zip = Half-zip | sleeves
		Overshirt = Shacket, Shirt jacket | sleeves
		Aran sweater = Aran jumper, Cable-knit sweater, Fisherman's sweater | sleeves
		Duster coat = Duster | sleeves
		Ruana
		Backless dress | sleeves?
		Strapless dress
		Christening gown = Christening robe | sleeves
		Slingback | feet
		Peep-toe shoe = Peep toe | feet
		Walking shoe = Hiking shoe | feet
		Trail shoe = Trail running shoe | feet
		Wrestling shoe | feet
		Driving shoe | feet
		Orthopedic shoe = Orthopaedic shoe | feet
		Light-up shoe | feet
		Roller shoe = Heelys | feet
		Toe shoe | feet
		Saddle shoe | feet
		Jackboot | feet
		Huarache | feet
		Geta | feet
		Zori | feet
		Bodystocking | legs? sleeves? under?
		Tanga | under
	`,
	wrong: [
		{ say: ["Handbag", "Purse", "Backpack", "Bag", "Wallet", "Umbrella"], why: "You carry that one, you don't wear it as clothing." },
		{ say: ["Button", "Zip", "Zipper", "Pocket", "Sleeve", "Shoelace", "Lace", "Cuff"], why: "That's part of an item of clothing." },
		{ say: ["Cotton", "Wool", "Silk", "Denim", "Leather", "Linen", "Polyester", "Velvet"], why: "That's a material, not an item of clothing." },
		{ say: ["Tattoo", "Makeup", "Nail polish", "Perfume"], why: "You wear it, but it isn't clothing." },
	],
});
