import { list } from "../list.ts";

// In: what people put in a suitcase or a carry-on for a trip of any kind, beach, city, snow or camping, and the bags
// themselves. Out: brands, people, and what is arranged but not carried, such as a hotel booking.
// "wear" takes in jewelry and glasses. "toiletry" is what goes in a wash bag. "power" is "?" where only some need it.
// "swim" is for things made for the beach, the pool or the sun.
export default list({
	id: "packing",
	one: "something you pack for a vacation",
	source: [
		"https://en.wikipedia.org/wiki/Baggage",
		"https://en.wikipedia.org/wiki/Camping",
		"https://en.wikipedia.org/wiki/Category:Travel_gear",
		"https://en.wikipedia.org/wiki/Category:Luggage",
	],
	checked: "2026-12-24",
	facts: {
		wear: { ask: "something you pack for a vacation and wear", miss: "You don't wear that one." },
		power: { ask: "something you pack that uses electricity", miss: "That one doesn't use electricity." },
		toiletry: { ask: "something you pack in a toiletry bag", miss: "That one doesn't go in a toiletry bag." },
		swim: { ask: "something you pack for the beach or pool", miss: "That one isn't made for the beach or pool." },
	},
	names: `
		*Passport
		*Visa = Travel visa
		*Ticket = *Plane ticket, *Boarding pass, Train ticket, Airline ticket
		*Itinerary = Travel plan
		*Travel insurance = Insurance documents
		*Driver's license = *Driving licence, Driver's licence, Driving license
		*~ID = *~ID card, *Identification, Identity card
		*Wallet
		*Purse = *Handbag | wear?
		*Money = *Cash
		*Foreign currency = *Currency, Local currency
		Traveler's checks = Traveller's cheques
		*Credit card = *Debit card, *Bank card
		*Money belt
		Passport holder = Passport cover
		Vaccination card = Vaccine card
		*Map = *Road map
		*Guidebook = *Travel guide
		*Phrasebook
		*Dictionary
		*Suitcase = *Luggage, *Case, *Baggage
		*Backpack = *Rucksack | wear?
		*Carry-on = *Carry-on bag, *Hand luggage, Cabin bag
		*Duffel bag = *Duffle bag, *Holdall, Weekend bag
		*Tote bag = *Tote, *Bag, Shopping bag | swim?
		*Beach bag | swim
		*Fanny pack = *Bum bag, *Belt bag | wear
		Daypack = Day bag
		Garment bag = Suit bag
		Dry bag | swim?
		*Laundry bag = Dirty laundry bag
		Packing cube = *Packing cubes
		Shoe bag
		*Luggage tag = *Bag tag, Name tag
		Luggage lock = *Lock, *Padlock
		Luggage strap
		Luggage scale | power?
		*Plastic bag = *Ziploc bag, Ziplock bag, Sandwich bag, Zip bag
		*Toiletry bag = *Wash bag, Sponge bag, Dopp kit
		*Makeup bag = Cosmetic bag
		*Clothes = *Clothing, *Outfit | wear
		*Change of clothes = Spare clothes | wear
		*Underwear = *Underpants, *Panties, *Knickers, *Undies | wear
		*Boxers = *Briefs, *Boxer shorts | wear
		*Bra | wear
		*Sock = *Socks | wear
		Compression socks = Compression stockings, Flight socks | wear
		*Tights = *Stockings, *Pantyhose | wear
		*Pajamas = *Pyjamas, *PJs | wear
		*Nightgown = *Nightie, Nightdress | wear
		*Bathrobe = *Robe, Dressing gown | wear
		*T-shirt = *Tee, *Tee shirt | wear swim?
		*Shirt = *Dress shirt | wear
		*Hawaiian shirt | wear
		*Polo shirt = Polo | wear
		*Blouse = *Top | wear
		*Tank top = *Vest, *Cami, Camisole | wear swim?
		*Shorts | wear swim?
		*Pants = *Trousers, *Slacks, *Chinos | wear
		*Jeans = *Denim | wear
		*Sweatpants = *Joggers, Tracksuit | wear
		*Leggings = Yoga pants | wear
		*Skirt | wear
		*Dress = *Sundress, Maxi dress, *Summer dress | wear swim?
		Evening dress = *Evening gown, *Gown, Cocktail dress | wear
		*Suit = *Tuxedo, *Blazer | wear
		*Tie = *Necktie, *Bow tie | wear
		*Belt | wear
		*Jacket = *Leather jacket, *Denim jacket | wear
		*Coat = *Overcoat, *Winter coat, *Parka | wear
		*Raincoat = *Rain jacket, Waterproof jacket, Poncho | wear
		*Sweater = *Jumper, *Pullover | wear
		*Hoodie = *Sweatshirt | wear
		*Cardigan | wear
		*Fleece = Fleece jacket | wear
		*Thermal underwear = *Long johns, *Thermals, Base layer | wear
		*Hat | wear swim?
		*Sun hat = *Straw hat | wear swim
		*Baseball cap = *Cap | wear swim?
		*Beanie = Woolly hat, *Winter hat | wear
		*Scarf | wear
		*Glove = *Gloves, *Mittens | wear
		*Shoe = *Shoes | wear
		*Sneakers = *Trainers, *Running shoes, *Tennis shoes | wear
		*Sandals = *Sandal | wear swim?
		*Flip-flops = Thongs, *Flip-flop | wear swim
		*Water shoes = Aqua shoes, Swim shoes | wear swim
		*Boots | wear
		*Hiking boots = Walking boots | wear
		*Snow boots = Winter boots | wear
		*Ski boots | wear
		*High heels = *Heels, Dress shoes | wear
		*Slippers = *Slides | wear
		*Swimsuit = *Bathing suit, *Swimming costume, *Swimwear, Swimming suit, Cossie | wear swim
		*Bikini | wear swim
		*Swim trunks = *Swimming trunks, *Trunks, *Swim shorts, *Board shorts | wear swim
		Speedo = Swim briefs | wear swim
		*Rash guard = Rash vest, Swim shirt | wear swim
		*Wetsuit | wear swim
		*Cover-up = Beach cover-up, *Sarong, Kaftan | wear swim
		*Swim cap = Swimming cap | wear swim
		*Goggles = *Swimming goggles, *Swim goggles | wear swim
		*Snorkel = *Snorkel mask, Snorkeling gear, Snorkel set | wear? swim
		*Flippers = *Fins, *Swim fins | wear swim
		*Beach towel | swim
		*Beach ball | swim
		*Beach umbrella = *Parasol | swim
		*Beach chair | swim
		Beach mat = Beach blanket | swim
		*Bucket and spade = Sand toys, *Beach toys, *Bucket, Spade, *Pail | swim
		*Inflatable = *Pool float, *Rubber ring, *Lilo, Inflatable ring, Swim ring | swim
		Water wings = *Armbands, *Floaties | wear swim
		*Life jacket = Life vest | wear swim
		*Surfboard = *Boogie board, *Bodyboard | swim
		*Swim diaper = Swim nappy | wear swim
		*Sunglasses = *Shades | wear swim
		*Glasses = *Reading glasses, *Spectacles | wear
		*Contact lens = *Contact lenses, *Contacts | wear toiletry
		*Contact lens solution = *Contact solution | toiletry
		*Sunscreen = *Sunblock, *Sun cream, *Suntan lotion, Sun lotion, *Sun lotion spray | toiletry swim wear?
		Tanning oil | toiletry swim
		*Aftersun = *Aloe vera | toiletry swim?
		*Toiletries | toiletry
		*Toothbrush | toiletry
		*Electric toothbrush | toiletry power
		*Toothpaste | toiletry
		*Dental floss = *Floss | toiletry
		*Mouthwash | toiletry
		*Retainer = Mouth guard | wear? toiletry
		*Deodorant = *Antiperspirant | toiletry wear?
		*Shampoo = Dry shampoo | toiletry
		*Conditioner | toiletry
		*Soap = *Bar soap | toiletry
		*Shower gel = *Body wash | toiletry
		Shower cap | toiletry wear?
		*Washcloth = *Flannel, *Face cloth | toiletry
		*Towel = Travel towel, Microfiber towel | swim?
		*Lotion = *Moisturizer, *Body lotion, Moisturiser | toiletry
		*Hand cream | toiletry
		*Face wash = *Cleanser | toiletry
		*Face mask = Sheet mask | toiletry? wear
		*Lip balm = *Chapstick | toiletry swim?
		*Lipstick = *Lip gloss | toiletry wear?
		*Mascara | toiletry wear?
		*Makeup = *Cosmetics | toiletry wear?
		*Makeup remover = Makeup wipes, Micellar water | toiletry
		*Nail clippers = *Nail file, Emery board | toiletry
		*Nail polish | toiletry wear?
		*Tweezers | toiletry
		*Cotton swab = *Q-tip, *Cotton bud, *Q-tips, Cotton buds | toiletry
		*Razor = *Disposable razor | toiletry
		*Electric razor = *Electric shaver, *Shaver | toiletry power
		*Shaving cream = *Shaving foam, *Shaving gel | toiletry
		*Aftershave | toiletry
		*Perfume = *Cologne | toiletry wear?
		*Hairbrush = *Brush | toiletry
		*Comb | toiletry
		*Hair tie = *Scrunchie, *Hair band, *Hair ties, Hair bobble | toiletry wear
		*Bobby pin = *Hairpin, Hair clip | toiletry wear
		*Hair gel = *Hairspray | toiletry
		*Hair dryer = *Blow dryer, Travel hair dryer | toiletry? power
		*Hair straightener = *Flat iron, *Straightener, *Straighteners | toiletry? power
		*Curling iron | toiletry? power
		*Tampon = *Tampons | toiletry
		*Sanitary pad = *Pad, *Pads, Sanitary towel | toiletry
		Condom = Condoms, Contraception | toiletry?
		*Birth control = *Birth control pills | toiletry?
		*Medicine = *Medication, *Pills, *Prescription, *Meds | toiletry?
		*Painkiller = *Aspirin, *Ibuprofen, *Painkillers, Paracetamol | toiletry?
		*Motion sickness pills = Travel sickness pills, Sea sickness pills | toiletry?
		*Antacid = Anti-diarrhea medicine, Imodium | toiletry?
		*Allergy medicine = Antihistamine | toiletry?
		*Vitamins | toiletry?
		Sleeping pill = Melatonin | toiletry?
		*Inhaler | toiletry?
		*EpiPen
		*First aid kit
		*Band-Aid = *Bandage, *Plaster, *Band-Aids, *Plasters | toiletry? wear?
		*Bug spray = *Insect repellent, *Mosquito repellent, *Insect spray | toiletry? swim?
		*Mosquito net
		*Hand sanitizer = Hand sanitiser, Hand gel | toiletry
		*Wet wipe = *Wet wipes, *Baby wipes, *Wipes | toiletry
		*Tissue = *Tissues, *Kleenex | toiletry?
		*Toilet paper = Toilet roll | toiletry?
		Travel bottle = Travel-size bottles | toiletry
		*Laundry detergent = Washing powder, Travel wash
		Clothesline = Washing line, Clothespins
		*Iron = *Travel iron, *Steamer, Clothes steamer | power
		*Sewing kit = *Safety pin, *Needle and thread | toiletry?
		Lint roller
		Coat hanger = Hanger
		*Scissors | toiletry?
		*Phone = *Cell phone, *Mobile phone, *Smartphone, *Mobile | power
		*Charger = *Phone charger, *Cable, *Charging cable | power
		*Portable charger = *Power bank, *Battery pack | power
		*Power adapter = *Travel adapter, *Adapter, *Plug adapter, *Adaptor, *Converter | power
		Extension cord = Power strip, Extension lead | power
		*Battery = *Batteries | power?
		~SIM card = ~eSIM | power?
		*Laptop = *Computer | power
		*Tablet = *iPad | power
		*E-reader = *Kindle | power
		*Camera = *Digital camera | power swim?
		Underwater camera = Waterproof camera, Disposable camera | power? swim
		*Video camera = *Camcorder | power
		*Memory card = ~SD card | power?
		*Tripod = *Selfie stick
		*Drone | power
		*Binoculars
		*Headphones = *Earphones | power wear?
		*Earbuds = *AirPods | power wear?
		*Speaker = *Bluetooth speaker, Portable speaker | power swim?
		*Radio | power
		*Video game = *Handheld console, *Games console, *Game console | power
		*Watch = *Wristwatch | wear power?
		Smartwatch = Fitness tracker | wear power
		*Alarm clock = Travel clock | power
		~GPS = Satnav | power
		*Flashlight = *Torch | power
		*Headlamp = Head torch | wear power
		*Night light | power
		*Fan = Portable fan, Handheld fan | power
		White noise machine | power
		*Travel kettle = *Kettle | power
		*Hot water bottle
		*Book = *Novel, *Paperback, *Beach read | swim?
		*Magazine | swim?
		*Newspaper
		*Crossword = *Puzzle book, Crossword book, *Sudoku
		*Journal = *Diary, *Notebook, *Travel journal
		*Pen = *Pencil
		*Postcard
		*Stamp = *Stamps
		*Coloring book = Colouring book, *Crayons
		*Playing cards = *Deck of cards, *Cards, *Pack of cards | swim?
		*Board game = *Travel game, *Game
		*Toy = *Toys | swim?
		*Frisbee | swim?
		*Football = *Soccer ball, *Ball | swim?
		*Teddy bear = *Stuffed animal, *Soft toy, Cuddly toy
		*Gift = *Present, *Souvenir
		*Travel pillow = *Neck pillow | wear?
		*Pillow
		*Pillowcase
		*Blanket = Travel blanket | swim?
		*Eye mask = *Sleep mask, *Sleeping mask | wear
		*Ear plugs = *Earplug | wear
		*Sleeping bag
		Sleeping bag liner = Travel sheet
		*Tent
		Sleeping mat = *Air mattress, Sleeping pad, Air bed
		*Hammock
		*Camping stove = Camp stove
		*Matches = *Lighter
		*Pocketknife = *Swiss Army knife, *Penknife, Multi-tool
		*Compass
		*Rope
		*Cooler = *Cool box, *Ice pack | swim?
		*Water bottle = *Bottle of water, *Bottle | swim?
		*Thermos = *Travel mug, Vacuum flask, *Flask
		*Water = *Bottled water | swim?
		*Snack = *Snacks, *Food | swim?
		*Granola bar = *Energy bar, Cereal bar, Protein bar
		*Trail mix = *Nuts
		*Fruit
		*Sandwich
		*Candy = *Sweets, *Chocolate
		*Chewing gum = *Gum
		*Mint = *Mints
		Corkscrew = *Bottle opener
		*Coffee = Tea bags
		*Alcohol = *Wine, *Beer
		*Baby food = Baby formula
		*Baby bottle
		*Diaper = *Diapers, *Nappies, *Nappy | wear swim?
		*Pacifier = *Dummy
		*Stroller = *Pushchair, *Pram, *Buggy
		*Car seat
		Baby carrier = Baby sling | wear
		*Baby monitor | power
		*Umbrella | swim?
		*Walking stick = *Cane, *Hiking pole, Trekking pole, Walking pole
		*Jewelry = *Jewellery | wear
		*Earrings = *Earring | wear
		*Necklace | wear
		*Bracelet | wear
		*Ring = *Wedding ring, *Engagement ring | wear
		*Anklet | wear
		*Wedding dress | wear
		*Ski = *Skis
		*Ski goggles = *Snow goggles | wear
		*Ski jacket = Ski suit | wear
		*Ski pants = *Snow pants, Salopettes | wear
		*Snowboard
		*Ice skates | wear
		Hand warmer = *Hand warmers
		*Helmet = *Ski helmet, *Bike helmet | wear
		*Fishing rod = Fishing pole
		*Golf club = *Golf clubs
		*Tennis racket = Tennis racquet
		*Yoga mat
		*Gym clothes = *Workout clothes, Gym kit | wear
		*Sports bra | wear
		*Costume | wear
		*Key = *Keys, *House keys, *Car keys
		*Guitar = *Ukulele
		*Bible = *Prayer mat
		Cigarettes = Vape
		*Duct tape
		*Dog food = Dog leash, Dog lead
		Doorstop
		*Shoe polish
		*Briefcase = Messenger bag, Satchel
		Trunk
		*Lantern = Camping lantern | power?
		*Camping chair = Folding chair
		*Frying pan = Camping cookware
		*Tarp = Tarpaulin
		*Beef jerky = Jerky
		*Firewood = Firelighter
		Water filter = Water purifier, Water purification tablets
		*Canteen
		Travel wallet
		*Trash bag
		Axe = Hatchet
	`,
	filler: ["some", "your", "my", "travel", "spare", "extra"],
	wrong: [{ say: ["hotel", "hotel reservation", "flight"], why: "You book that. You don't pack it." }],
});
