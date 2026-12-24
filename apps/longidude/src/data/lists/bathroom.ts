import { list } from "../list.ts";

// In: fittings, furniture, toiletries, makeup, first aid and cleaning things kept in a home's bathroom, and what people
// leave there. Out: brands, rooms, and things only a hospital or public bathroom has.
// "wash" is for getting yourself clean, teeth included, and not for drying or shaving. "wear" is what stays on the skin or
// hair, and is "?" for what is rinsed off again. "fixed" is "?" where some stand free, such as a cabinet.
export default list({
	id: "bathroom",
	one: "something you find in a bathroom",
	source: [
		"https://en.wikipedia.org/wiki/Bathroom",
		"https://en.wikipedia.org/wiki/Personal_care",
		"https://en.wikipedia.org/wiki/Category:Bathrooms",
		"https://en.wikipedia.org/wiki/Category:Personal_hygiene_products",
	],
	checked: "2026-12-24",
	facts: {
		wash: { ask: "something you wash or clean yourself with", miss: "You don't wash or clean yourself with that one." },
		wear: { ask: "something from a bathroom you put on skin or hair", miss: "You don't put that one on your skin or hair." },
		hair: { ask: "something in a bathroom made for hair", miss: "That one isn't made for hair." },
		fixed: { ask: "something fixed in place in a bathroom", miss: "That one isn't fixed in place." },
		power: { ask: "something in a bathroom that uses electricity", miss: "That one doesn't use electricity." },
	},
	names: `
		*Toilet = *Lavatory, *Loo, Potty, Commode, Water closet, ~WC, John | fixed power?
		*Toilet seat | fixed
		*Toilet lid = Toilet seat cover | fixed
		*Toilet tank = Cistern, Toilet cistern | fixed
		*Toilet bowl = Toilet pan | fixed
		*Toilet handle = Flush, Flush handle, Flusher | fixed
		*Toilet paper = *Toilet roll, *Loo roll, Toilet tissue, Bathroom tissue, Bog roll, ~TP | wash
		*Toilet paper holder = Toilet roll holder, Loo roll holder | fixed?
		*Toilet brush = Loo brush
		Toilet brush holder
		*Plunger = Toilet plunger
		*Toilet cleaner = Toilet bowl cleaner
		Toilet step stool = *Step stool, *Stool
		Potty seat = Potty chair, Toilet training seat
		*Bidet | wash fixed
		Urinal | fixed
		*Bathtub = *Bath, *Tub | wash fixed
		*Hot tub = *Jacuzzi, Whirlpool bath | wash? fixed power?
		*Shower | wash fixed power?
		*Shower head | wash? fixed
		*Shower curtain | fixed?
		*Shower curtain rod = *Shower rod, Shower rail, Curtain rail | fixed
		Shower curtain ring = Shower curtain hook, Curtain ring
		Shower curtain liner | fixed?
		*Shower door = Shower screen, Glass door | fixed
		Shower stall = Shower cubicle, Shower enclosure | wash? fixed
		Shower tray = Shower pan, Shower floor | fixed
		Shower hose | wash? fixed?
		*Shower caddy = Shower basket, Shower shelf | fixed?
		*Shower cap | hair wear?
		Shower chair = Shower seat, Shower bench, Bath chair
		*Shower gel = *Body wash, Bath gel | wash wear?
		Shower cream | wash wear?
		Shower steamer
		Shower radio | power
		*Bath mat = *Bath rug, *Rug, *Mat, Bathroom rug
		*Bath towel | wash?
		*Bath toy = Bath book
		*Bath bomb | wash?
		*Bath salts = Epsom salt, Epsom salts | wash?
		*Bubble bath = Bath foam | wash
		Bath oil | wash? wear?
		Bath pillow
		Bath tray = Bath caddy
		Bath plug = *Plug, Sink plug, Sink stopper, Drain stopper, Stopper
		Bath sponge = *Sponge, Body sponge, Sea sponge, Natural sponge | wash
		Bath panel | fixed
		Bath sheet | wash?
		*Bathrobe = *Robe, Dressing gown | wear?
		*Rubber duck = Rubber ducky, *Duck
		*Loofah = Luffa, Loofa | wash
		Shower puff = Bath puff, Shower pouf, Bath pouf, Exfoliating puff | wash
		*Sink = *Basin, Bathroom sink, Washbasin, Hand basin, Washbowl | wash fixed
		Pedestal sink = Pedestal basin | wash fixed
		*Faucet = *Tap, Mixer tap, Bath tap, Spigot, Hot tap, Cold tap | wash? fixed
		*Drain = Plughole, Sink drain, Shower drain | fixed
		Drain cover = Hair catcher, Drain strainer, Hair trap | hair?
		Drain cleaner = Drain unblocker
		*Pipe = Water pipe, Drainpipe | fixed
		U-bend = P-trap, S-bend | fixed
		*Water | wash wear?
		*Hot water | wash
		*Steam
		*Mirror = Bathroom mirror, Wall mirror | fixed? power?
		Shaving mirror = Magnifying mirror, Makeup mirror
		*Vanity = *Vanity unit, Bathroom vanity | fixed
		*Counter = *Countertop, Vanity top | fixed
		*Cabinet = *Bathroom cabinet, Cupboard, Bathroom cupboard | fixed?
		*Medicine cabinet = Medicine chest, Mirrored cabinet | fixed?
		Linen closet = Linen cupboard, Airing cupboard, Towel closet | fixed?
		*Drawer
		*Shelf = Bathroom shelf, Shelves | fixed?
		*Towel | wash? hair?
		*Hand towel | wash?
		Paper towel | wash?
		Face towel | wash?
		Guest towel | wash?
		*Towel rack = *Towel rail, *Towel bar, Towel holder | fixed?
		Heated towel rail = *Towel warmer, Heated towel rack | fixed? power
		Towel ring | fixed
		*Towel hook = *Hook, Robe hook, Door hook | fixed?
		*Washcloth = *Flannel, *Face cloth, Washrag | wash
		*Soap = *Bar of soap, *Bar soap, Soap bar, Hand soap | wash wear?
		*Liquid soap = Foam soap, Foaming soap, Liquid hand soap | wash wear?
		*Hand wash | wash wear?
		*Soap dish = Soap holder, Soap tray | fixed?
		*Soap dispenser = Soap pump | fixed?
		Soap scum
		*Hand sanitizer = Hand sanitiser, Hand gel, Sanitizer | wash wear?
		*Shampoo | wash hair wear?
		*Dry shampoo | wash? hair wear
		Shampoo bar | wash hair wear?
		Baby shampoo | wash hair wear?
		Dandruff shampoo = Anti-dandruff shampoo | wash hair wear?
		Shampoo bottle
		*Conditioner = Hair conditioner | wash? hair wear?
		Leave-in conditioner | hair wear
		*Hair mask = Hair masque, Deep conditioner | hair wear?
		*Hair gel | hair wear
		*Hairspray = Hair lacquer | hair wear
		*Hair oil = Argan oil | hair wear
		*Hair dye = *Hair color, Hair colour | hair wear
		*Hair wax = Pomade, Hair paste, Hair putty, Hair clay | hair wear
		*Mousse = Hair mousse, Styling mousse | hair wear
		Hair serum | hair wear
		Heat protectant = Heat protection spray | hair wear
		Hair bleach = Hair lightener | hair wear?
		Relaxer = Hair relaxer | hair wear?
		Brilliantine = Hair tonic | hair wear
		*Hair dryer = *Blow dryer | hair power
		*Hair straightener = *Flat iron, *Straightener, Hair iron, Straightening iron, Straighteners | hair power
		*Curling iron = *Curler, Curling tongs, Curling wand, Hair tongs, Crimper | hair power
		*Hair curler = *Hair roller, *Roller, Velcro roller | hair wear? power?
		Diffuser = Reed diffuser, Aroma diffuser, Oil diffuser | power?
		*Hairbrush = *Brush, Paddle brush, Round brush | hair
		*Comb = Hair comb, Wide-tooth comb | hair
		Nit comb = Lice comb | hair
		*Hair tie = *Hair elastic, *Hair band, Hair bobble, Ponytail holder, Elastic | hair wear
		*Scrunchie | hair wear
		*Hair clip = *Barrette, *Clip, Claw clip, Hair slide | hair wear
		*Bobby pin = *Hairpin, Hair grip, Kirby grip | hair wear
		*Headband | hair wear
		Hair extension = Hair extensions | hair wear
		*Wig | hair wear
		*Hair = Hairball | hair?
		Hair towel = Hair turban, Towel turban | hair wear?
		*Hair clippers = *Clippers, *Hair trimmer, Trimmer, Beard trimmer | hair power
		*Toothbrush | wash power?
		*Electric toothbrush | wash power
		Toothbrush holder = Toothbrush cup, Toothbrush mug, Tumbler | fixed?
		Toothbrush charger | power
		Toothbrush head | wash
		*Toothpaste = Tube of toothpaste, Tooth gel | wash
		Toothpaste cap
		Tooth powder | wash
		*Dental floss = *Floss, Floss pick | wash
		*Water flosser = Water pick, Oral irrigator | wash power
		Interdental brush | wash
		*Mouthwash = Mouth rinse | wash
		*Tongue scraper = Tongue cleaner | wash
		*Toothpick | wash?
		*Retainer = Mouth guard, Night guard
		*Dentures = *False teeth, Denture
		Denture cleaner = Denture tablet
		Teeth whitening strip = *Whitening strip | wash?
		*Razor = *Disposable razor, Safety razor, Straight razor, Shaver | hair? power?
		*Electric razor = *Electric shaver, Foil shaver | hair? power
		*Razor blade = *Blade
		*Shaving cream = *Shaving foam, *Shaving gel, Shave gel, Shaving soap | wear hair?
		Shaving brush
		*Aftershave | wear
		Aftershave balm | wear
		Beard oil | hair wear
		Beard comb = Beard brush | hair
		Moustache wax = Mustache wax | hair wear
		Epilator | hair? power
		*Hair remover = Hair removal cream, Depilatory cream | hair wear?
		Wax strip = Waxing strip, *Wax | hair? wear?
		*Tweezers | hair?
		*Nail clippers = *Nail clipper, Toenail clippers, Fingernail clippers
		*Nail file = *Emery board | power?
		*Nail scissors
		Nail brush | wash
		*Nail polish = *Nail varnish | wear
		*Nail polish remover = Nail varnish remover, *Acetone | wash? wear?
		Cuticle oil | wear
		Cuticle pusher = Orange stick
		Manicure set = Manicure kit
		*Scissors | hair?
		*Pumice stone = *Pumice, Foot file, Foot scraper | wash
		*Deodorant = Roll-on, Deodorant stick, Body spray | wear
		*Antiperspirant | wear
		*Perfume = Fragrance, Eau de toilette, Eau de parfum | wear
		*Cologne = Eau de cologne | wear
		Body mist | wear
		*Talcum powder = *Baby powder, *Talc, Body powder | wear
		*Lotion = *Body lotion, Body milk, Hand lotion | wear
		*Moisturizer = Moisturiser, *Face cream, Night cream, Day cream | wear
		*Hand cream | wear
		Foot cream | wear
		Eye cream | wear
		Eye gel | wear
		Cold cream | wash? wear
		Anti-aging cream = Wrinkle cream, Anti-ageing cream | wear
		*Body butter = Cocoa butter, Shea butter | wear
		*Body oil = Coconut oil | wear
		*Baby oil | wear
		*Petroleum jelly | wear
		*Lip balm = *Chapstick, Lip salve | wear
		*Sunscreen = *Sunblock, *Sun cream, Suntan lotion, Sun lotion | wear
		Aftersun = *Aloe vera, Aloe vera gel | wear
		Fake tan = Self-tanner, *Spray tan, Tanning lotion | wear
		*Face wash = *Facial cleanser, *Cleanser, Face soap, Face cleanser | wash wear?
		*Micellar water | wash wear?
		*Toner = Face toner, Skin toner | wash? wear
		*Serum = Face serum, Retinol | wear
		*Face mask = Sheet mask, Clay mask, Mud mask | wear
		*Exfoliator = *Face scrub, *Body scrub, *Scrub, Sugar scrub, Salt scrub | wash wear?
		Exfoliating glove = Exfoliating mitt, Bath glove, Bath mitt | wash
		Back brush = Back scrubber, Bath brush, Shower brush | wash
		Back scratcher
		Facial roller = Jade roller, Gua sha
		*Acne cream = Spot cream, Pimple cream, Zit cream | wear
		Pimple patch | wear
		Witch hazel | wash? wear
		*Makeup = *Cosmetics | wear
		*Makeup remover | wash wear?
		*Makeup brush
		*Makeup bag = Cosmetic bag, Makeup case
		Makeup sponge = Beauty blender
		*Makeup wipe = Face wipe | wash
		*Foundation | wear
		*Concealer | wear
		*Primer | wear
		*Blush = *Blusher, Rouge | wear
		*Bronzer | wear
		*Highlighter | wear
		*Face powder = *Powder, Setting powder, Compact | wear
		Setting spray | wear
		*Mascara | hair? wear
		*Eyeliner = Kohl | wear
		*Eyeshadow | wear
		*Eyebrow pencil = Brow pencil, Brow gel | hair? wear
		*False eyelash = *Fake eyelashes, False eyelashes, Fake eyelash, False lashes | hair? wear
		*Eyelash curler
		*Lipstick | wear
		*Lip gloss | wear
		Lip liner | wear
		Lip stain = Lip tint | wear
		Lip scrub | wear?
		*Cotton ball = Cotton wool, Cotton | wash?
		*Cotton swab = *Q-tip, *Cotton bud | wash
		*Cotton pad = Cotton round | wash?
		*Tissue = *Tissues, *Box of tissues, Tissue box, Facial tissue, *Kleenex | wash?
		*Wet wipe = *Baby wipe, Wipe, Wipes, Moist wipe | wash
		*Tampon
		*Sanitary pad = *Pad, *Sanitary towel, *Maxi pad, Sanitary napkin, Menstrual pad
		*Panty liner
		*Menstrual cup
		*Pregnancy test
		Condom
		*Diaper = *Nappy
		Diaper cream = Nappy cream, Diaper rash cream | wear
		Changing table = Changing mat
		Baby bath | wash
		*Medicine = Medication, *Pill, *Pills, Tablet
		*Pill bottle = Medicine bottle
		Pill organizer = Pill box
		*Painkiller = *Aspirin, *Ibuprofen, *Tylenol, Paracetamol, Acetaminophen
		*Vitamins = *Vitamin
		*Antacid = Laxative
		*Cough syrup = Cough medicine
		*Eye drops
		Ear drops
		*Nasal spray = Nose spray
		*Inhaler
		*Thermometer | power?
		*First aid kit
		*Band-Aid = *Bandage, *Plaster, *Sticking plaster | wear?
		*Gauze
		*Ointment = *Antiseptic, Antiseptic cream, Antibiotic ointment | wear
		*Rubbing alcohol = Isopropyl alcohol, Surgical spirit | wash? wear?
		*Hydrogen peroxide = Peroxide, Iodine | wash? wear?
		*Ice pack = Hot water bottle
		*Contact lens = *Contact lenses, *Contacts
		*Contact lens case
		*Contact lens solution = *Contact solution, Saline solution
		*Glasses
		*Scale = *Bathroom scale, *Scales, Weighing scale, Weighing scales, Bathroom scales | power?
		*Toiletries
		*Toiletry bag = *Wash bag, Sponge bag, Dopp kit
		*Trash can = *Bin, *Wastebasket, *Garbage can, Trash bin, Pedal bin, *Trash
		*Laundry basket = *Hamper, *Laundry hamper, Clothes hamper, Washing basket, *Laundry
		*Washing machine = *Washer | fixed? power
		*Dryer = *Tumble dryer, *Clothes dryer | fixed? power
		Drying rack = Clothes horse, Clothes airer
		*Laundry detergent = *Detergent, Washing powder
		*Air freshener = Room spray, Toilet spray | power?
		*Candle = Scented candle
		Potpourri
		Incense
		Essential oil | wear?
		*Bleach
		*Disinfectant = *Disinfectant spray, Disinfectant wipe
		*Glass cleaner = Window cleaner, Mirror cleaner
		*Bathroom cleaner = Shower cleaner, Tile cleaner, Limescale remover, Shower spray, Bath cleaner
		*Scrub brush = Scrubbing brush, Grout brush
		*Rubber gloves = Rubber glove, Cleaning gloves
		*Bucket = *Pail
		*Mop
		*Broom
		*Squeegee
		*Rag = Cleaning cloth, *Cloth | wash?
		*Tile = *Tiles, Bathroom tile, Wall tile | fixed
		Grout = Caulk, Sealant | fixed
		*Floor = Bathroom floor, Floor tile | fixed
		*Wall | fixed
		*Ceiling | fixed
		*Door = Bathroom door | fixed
		*Doorknob = *Door handle | fixed
		*Lock = Door lock | fixed
		*Window = Skylight | fixed
		*Blind = Window blind, Window shade, Blinds | fixed?
		*Curtain = Window curtain | fixed?
		*Light = *Lamp, Bathroom light, Ceiling light, Vanity light | fixed? power
		*Light switch = *Switch, Light cord, Pull cord | fixed power
		*Light bulb = Bulb | power
		*Night light | power
		*Outlet = *Socket, *Power outlet, *Electrical outlet, Shaver socket | fixed power
		*Fan = *Exhaust fan, *Extractor fan, Bathroom fan, Ventilation fan | fixed power
		*Vent = Air vent | fixed
		*Heater = *Space heater, Bathroom heater | fixed? power
		*Radiator | fixed
		*Water heater = *Boiler, Hot water tank | fixed power
		Heat lamp | fixed power
		Dehumidifier | power
		*Grab bar = Grab rail, Handrail, Safety bar | fixed
		*Phone = *Cell phone, *Mobile phone, *Smartphone | power
		*Speaker = Bluetooth speaker | power
		*Radio | power
		*Clock | power?
		*Magazine
		*Newspaper
		*Book
		Magazine rack | fixed?
		*Plant = *Houseplant, Fern
		*Picture = Painting, Poster
		*Wallpaper | fixed
		*Paint | fixed?
		*Mold = *Mould, *Mildew
		Litter box = Cat litter, Litter tray
		*Spider = Silverfish
		Germs = Bacteria
		*Water glass = *Cup, *Glass, Mouthwash cup
		*Jar = Apothecary jar
		*Basket = Storage basket
		*Hair accessory | hair wear
		*Underwear
		*Slippers = *Flip-flops
		Sauna = Steam room | fixed power?
		*Battery
		*Handkerchief
		*Hand dryer | fixed power
		*Sleep mask = Eye mask
		Douche | wash
		*Gel | wash? wear? hair?
		Scalp massager | hair
		Diaper pail = Nappy bin
	`,
	filler: ["bathroom", "some", "your", "my"],
});
