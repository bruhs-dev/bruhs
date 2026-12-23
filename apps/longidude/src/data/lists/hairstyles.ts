import { list } from "../list.ts";

// Haircuts, ways of wearing hair, braids and locs, and styles of beard, mustache and sideburns. Coloring is out, apart from
// frosted tips, which is a style as well as a color. So are wigs, things worn in the hair, and plain hair types such as "curly".
// "short" is for styles that need short hair, with "?" where longer hair does too. "braid" is "?" for twists and for styles that
// can be braided or left loose. "up" is tied or pinned, with "?" for a loose braid, which is only tied at the end.
export default list({
	id: "hairstyles",
	one: "hairstyle or beard",
	source: [
		"https://en.wikipedia.org/wiki/List_of_hairstyles",
		"https://en.wikipedia.org/wiki/List_of_facial_hairstyles",
		"https://en.wikipedia.org/wiki/Category:Hairstyles",
		"https://en.wikipedia.org/wiki/Moustache",
		"https://en.wikipedia.org/wiki/Bob_cut",
		"https://en.wikipedia.org/wiki/Braid_(hairstyle)",
	],
	checked: "2026-12-22",
	facts: {
		face: { ask: "kind of facial hair", miss: "That one isn't facial hair." },
		short: { ask: "hairstyle for short hair", miss: "That one isn't a style for short hair." },
		braid: { ask: "hairstyle with braids, plaits or locs", miss: "That one has no braids, plaits or locs." },
		up: { ask: "hairstyle that's tied or pinned up", miss: "That one isn't tied or pinned up." },
		animal: {
			ask: "hairstyle or beard with an animal in its name",
			miss: "That name has no animal in it.",
			named: /pony|pig|rat|duck|fish|goat|wolf|butterfly|hawk|walrus|horse|bee|mullet|monkey|octopus|poodle|hedgehog|lion|elephant|tiger|bird|swallow|fox/i,
		},
	},
	names: `
		A-line bob = A-line | short
		African threading = Irun kiko | up?
		*Afro = 'Fro | short?
		Afro fade = Fro fade, Afro taper | short
		Afro puffs = Puffs, Afro puff | up
		Anchor beard = Anchor | face
		Asymmetric cut = Asymmetrical cut | short?
		Asymmetrical bob = Asymmetric bob | short
		Balbo beard = Balbo | face
		Ballerina bun = Ballet bun | up
		Bandholz beard = Bandholz | face
		*Bangs = *Fringe | short?
		Bantu knots = Zulu knots | up?
		Barrel curls
		*Beach waves
		*Beard | face
		Beard fade = Faded beard | face
		Beardstache | face
		*Beehive | up? animal
		Big hair
		Birkin bangs
		Bixie = Bixie cut | short
		*Blowout
		Blunt bangs = Blunt fringe | short?
		Blunt bob | short
		Blunt cut
		*Bob = *Bob cut | short
		Body wave
		Boho braids = Bohemian braids | braid
		Boho locs = Bohemian locs | braid
		Bottleneck bangs
		Bouffant | short?
		*Bowl cut = Pudding bowl, Pudding basin, Mushroom cut, Bowl haircut | short
		*Box braids | braid up?
		Boxed beard = Short boxed beard | face
		*Boxer braids | braid up?
		Braid out
		Braided beard = Beard braid | face braid
		*Braided bun | braid up
		Braided headband = Headband braid | braid up
		Braided mohawk = Mohawk braids | braid up? animal?
		*Braided pigtails = Plaited pigtails, Pigtail braids, Pigtail plaits | braid up animal
		*Braided ponytail = Plaited ponytail, Ponytail braid | braid up animal
		Braided top knot | braid up
		*Braids = *Braid, *Plait, *Plaits | braid up?
		Bro flow = Flow
		Broccoli cut = Broccoli haircut, Broccoli hair, Zoomer perm | short?
		Brush cut | short
		Bubble braids = Bubble braid | braid? up
		Bubble cut | short
		Bubble pigtails | up animal
		Bubble ponytail | up animal
		*Bun = Hair bun | up
		*Bunches | up braid?
		Burst fade | short
		Butch cut = Butch | short
		Butterfly cut = Butterfly haircut | animal
		Butterfly locs | braid animal
		*Buzz cut = Buzz | short
		Buzz cut fade = Buzz fade | short
		*Caesar cut = Caesar | short
		Chelsea cut = Chelsea haircut | short
		Chevron mustache = Chevron moustache, Chevron | face
		*Chignon | up
		Chin curtain | face
		Chin-length bob | short
		Chin puff | face
		*Chinstrap = Chinstrap beard | face
		Chonmage | up
		Choppy bob | short
		Choppy layers
		Circle beard | face
		Clipper cut | short
		Coils = Finger coils, Comb coils | short?
		*Comb over | short?
		Comb over fade | short
		Conk | short?
		*Cornrows = Cornrow braids, Canerows | braid
		Corporate cut = Executive contour, Business cut | short
		*Crew cut = Crew haircut | short
		Crimped hair = *Crimps, Crimping
		Crochet braids | braid
		*Crop = Short crop, Textured crop, Cropped hair | short
		Crop top fade | short
		*Crown braid = Halo braid, Braided crown, Crown plait | braid up
		Cuban twists | braid?
		*Curls
		Curly bangs = Curly fringe | short?
		Curly bob | short
		Curly perm
		*Curtain bangs = Curtain fringe
		*Curtains = Curtained hair, Curtain haircut | short?
		Dali mustache = Dali moustache, Dali | face
		Devilock
		Digital perm = Hot perm
		Disconnected undercut | short?
		Donut bun = Sock bun, Doughnut bun | up
		Double braids = Double plaits, Two braids, Two plaits | braid up?
		Dragon braid | braid up?
		Dread fade = Dreadlock fade, Loc fade | braid
		*Dreadlocks = *Dreads, *Locs | braid
		Drop fade | short
		Duck flip | animal
		Ducktail = Duck's tail, ~DA | short? animal
		Ducktail beard | face animal
		*Dutch braid = Dutch plait, Reverse French braid, Inverted French braid | braid up?
		Edgar cut = Edgar | short
		Elephant's trunk = Elephant trunk | short? animal
		Emo hair = Emo haircut
		English mustache = English moustache | face
		Eton crop | short
		Extended goatee | face animal
		*Extensions = Hair extensions
		Face-framing layers
		*Fade = Fade haircut | short
		*Faux hawk = Fohawk | short? animal
		Faux locs | braid
		*Feathered hair = Feathered cut, Farrah Fawcett flick, Farrah flip
		Feed-in braids | braid
		Finger waves | short?
		Fishbone braids | braid animal
		*Fishtail braid = *Fishtail, Fishtail plait | braid up? animal
		*Five o'clock shadow = 5 o'clock shadow | face
		Five-strand braid | braid up?
		*Flat top | short
		Flat twists | braid?
		Flick = Flicks, Flicked-out hair
		Flip = Flipped ends, Flipped-up ends | short?
		Forked beard = Forkbeard, French fork | face
		Four-strand braid | braid up?
		French bob | short
		*French braid = *French plait | braid up?
		French crop | short
		*French twist = French roll, French pleat | up
		*Friendly mutton chops | face
		Frohawk = Afro mohawk | short? animal
		*Frosted tips | short
		*Fu Manchu = Fu Manchu mustache, Fu Manchu moustache | face
		Fulani braids | braid
		*Full beard | face
		Gamine cut | short
		Garibaldi beard = Garibaldi | face
		Ghana braids = Banana braids | braid
		Gibson girl = Gibson girl updo | up
		Gibson tuck | up
		Goat patch | face animal
		*Goatee = Goatee beard | face animal
		Goddess braids | braid up?
		Goddess locs | braid
		Gumby | short
		Gunslinger beard = Gunslinger | face
		*Hair twists = *Twists, Twist, Twist braids | braid?
		Half-up bun = Half bun, Half-up top knot | up
		*Half-up half-down = *Half-up, Half up do | up
		Half-up ponytail = Half ponytail, Half pony | up animal
		*Handlebar mustache = *Handlebar moustache, *Handlebar, Handlebars | face
		Havana twists | braid?
		Hedgehog | short animal
		Heidi braids | braid up
		*Hi-top fade = Flat top fade, High-top fade, *Hi-top, High top | short
		*High and tight | short
		*High bun | up
		High fade | short
		High pigtails | up braid? animal
		*High ponytail = High pony | up animal
		Hime cut = Princess cut
		Hollywood waves = Old Hollywood waves
		Hollywoodian = Hollywoodian beard | face
		*Horseshoe mustache = Horseshoe moustache, Horseshoe | face animal
		Hulihee | face
		Hungarian mustache = Hungarian moustache | face
		Hush cut
		Imperial mustache = Imperial moustache | face
		Induction cut = Recruit cut, Burr cut | short
		Infinity braid | braid up?
		Inverted bob = Stacked bob, Graduated bob | short
		Italian bob | short
		Ivy League = Ivy League cut, Harvard clip | short
		Jellyfish cut = Jellyfish haircut, Jellyfish | animal
		*Jheri curl = Jerry curl | short?
		Jumbo braids = Jumbo box braids | braid
		Kiss curl = Spit curl | short?
		Knotless braids = Knotless box braids | braid
		Lace braid | braid up?
		Ladder braid | braid up?
		Lampshade mustache = Lampshade moustache | face
		Layered bob | short
		*Layers = Layered hair, Layered cut
		Lemonade braids | braid
		Liberty spikes
		Line up = *Shape-up, Edge up | short
		Lob = *Long bob | short?
		*Long beard | face
		*Long hair
		Long layers
		Loose curls
		*Low bun | up
		Low fade | short
		Low pigtails | up braid? animal
		*Low ponytail = Low pony | up animal
		Low taper fade = Low taper | short
		Lumberjack beard | face
		Man braid = Man braids | braid
		*Man bun | up
		Man ponytail = Man pony | up animal
		Marcel wave = Marcel waves, Marcel | short?
		Marley twists | braid?
		Mermaid braid | braid up?
		*Messy bun | up
		Micro bangs = Micro fringe, Baby bangs | short?
		Micro braids | braid
		Micro locs | braid
		Mid fade = Medium fade | short
		*Middle part = Middle parting, Center part, Centre parting | short?
		*Military cut = Army cut, Marine cut | short
		*Milkmaid braids = Milkmaid braid, Milkmaid plaits | braid up
		Mini twists | braid?
		*Mohawk = *Mohican | short? animal?
		Mohawk fade | short animal?
		Monkey tail = Monkey tail beard | face animal
		*Mop top = Beatle cut, Beatle haircut | short?
		*Mullet = Kentucky waterfall | short? animal
		Mullet fade = Fade mullet | short animal
		*Mustache = *Moustache, *Tache, Stache | face
		*Mutton chops = Mutton chop sideburns, Lamb chops, Chops | face
		*Neckbeard | face
		Ned Kelly beard | face
		Octopus cut = Octopus haircut | animal
		Old Dutch beard = Old Dutch, Dutch beard, Dutch | face
		Oseledets = Chupryna, Cossack forelock | short?
		Pageboy = Page boy cut | short?
		Pancho Villa mustache = Pancho Villa moustache, Pancho Villa | face
		Passion twists | braid?
		Payot = Payos, Peyot, Sidelocks
		Peak beard | face
		*Pencil mustache = *Pencil moustache, Pencil | face
		*Perm = Permanent wave
		*Pigtails = *Pigtail | up braid? animal
		Pin curls | up?
		Pineapple | up
		*Pixie cut = *Pixie, Pixie haircut | short
		Playoff beard | face
		*Pompadour = Pomp | short?
		Pompadour fade = Pomp fade | short
		Ponyhawk | up animal
		*Ponytail = *Pony | up animal
		Poodle cut = Poodle hair | short? animal
		Pop smoke braids | braid
		Pouf | up?
		*Princess Leia buns = Leia buns, Cinnamon buns | up
		Psychobilly wedge | short?
		Pull-through braid | braid up
		Punch perm | short
		Pyramid mustache = Pyramid moustache | face
		Queue = Manchu queue | braid up?
		*Quiff | short?
		Rag curls
		*Rat tail = Rat's tail | braid? animal
		Razor cut
		Razor fade | short
		Reverse mohawk | short animal?
		*Ringlets = Corkscrew curls, Sausage curls
		Rockabilly = Rockabilly quiff | short?
		Rope braid = Rope twist braid, Rope twist | braid up?
		Rosette bun = Flower bun, Rose bun | up
		Senegalese twists = Senegalese twist | braid?
		*Shag = *Shag cut, Shaggy cut
		Shaggy bob | short
		*Shaved head = *Bald, *Bald head, Skinhead, Head shave | short?
		Shaved sides = Side shave | short?
		Shenandoah beard = Shenandoah, Donegal beard, Lincoln beard | face
		Shingle bob = Shingle, Shingled bob | short
		*Short back and sides = Back and sides | short
		Short beard | face
		*Short hair | short
		Shoulder-length bob
		Shuku = Suku | braid up
		Shullet
		*Side bangs = Side fringe, Side-swept bangs, Side-swept fringe | short?
		*Side braid = Side plait | braid up?
		Side bun | up
		*Side part = *Side parting, Side-parted hair | short?
		*Side ponytail = Side pony | up animal
		Side whiskers | face
		*Sideburns = Burnsides, Sideboards | face
		Silk press
		Sisterlocks | braid
		*Skin fade = Bald fade, Zero fade | short
		Skullet | short?
		Sleek ponytail = Slicked-back ponytail, Slick back ponytail | up animal
		Slicked-back bun = Slick back bun, Sleek bun | up
		*Slicked-back hair = *Slick back, *Slicked back, Combed back | short?
		Snake braid | braid up?
		Soft locs | braid
		*Soul patch = Jazz dot, Mouche | face
		*Space buns = Double buns, Odango | up
		*Spikes = *Spiky hair, Spiked hair | short?
		Spiral curls
		Spiral perm
		Sponge twists | short braid?
		Spring twists | braid?
		Starter locs = Baby locs | braid short?
		Step cut
		Stitch braids | braid
		*Stubble = Designer stubble, Heavy stubble, Beard stubble, Scruff | face
		Suedehead | short
		Surfer hair = Surfer cut
		Swiss braids = Swiss braid | braid
		*Taper = Taper cut, Tapered cut | short
		*Taper fade | short
		Teased hair = Backcombed hair, Backcombing
		Temple fade = Brooklyn fade, Blowout fade | short
		Tendrils = Face-framing tendrils
		Textured fringe | short
		*The Rachel = Rachel cut, Rachel haircut
		Three-strand braid = English braid | braid up?
		Titus cut | short
		*Tonsure = Monk's cut | short?
		*Toothbrush mustache = *Toothbrush moustache, Toothbrush | face
		*Top knot | up
		Tree braids | braid
		Tribal braids | braid
		Twist out
		Two block = Two block cut | short?
		Two-strand twists = Two-strand twist | braid?
		*Undercut | short?
		*Updo | up
		V-cut
		*Van Dyke = Van Dyke beard | face
		Verdi beard = Verdi | face
		*Victory rolls | up
		Viking beard | face
		Viking braids = Viking braid | braid
		*Walrus mustache = *Walrus moustache, Walrus | face animal
		Wash and go
		Water waves
		*Waterfall braid = Waterfall plait | braid up?
		*Waves = 360 waves | short?
		*Weave = Sew-in
		Wedge = Wedge cut | short
		Wet look | short?
		*Whiskers | face
		Wicks | braid
		Wings | short?
		Wispy bangs = Wispy fringe | short?
		Wizard beard | face
		*Wolf cut = Wolf haircut | animal
		Zappa = The Zappa | face
		Zigzag braids = Zigzag cornrows | braid
	`,
	filler: ["hair", "hairstyle", "haircut", "hairdo", "style"],
	wrong: [
		{ say: ["Haircut", "Hairstyle", "Hairdo", "Facial hair", "Hair", "Trim", "Shave", "Haircut and shave"], why: "That's the whole subject. Name one style." },
		{ say: ["Curly hair", "Wavy hair", "Straight hair", "Frizzy hair", "Thick hair", "Thin hair", "Curly", "Wavy", "Straight", "Frizzy", "Greasy hair", "Messy hair"], why: "That's a type of hair, not a style." },
		{ say: ["Highlights", "Lowlights", "Balayage", "Ombre", "Hair dye", "Dip dye", "Bleached hair", "Streaks", "Blonde", "Blond", "Brunette", "Redhead", "Ginger", "Brown hair", "Black hair", "Gray hair", "Grey hair", "Pink hair"], why: "That's a hair color, not a style." },
		{ say: ["Wig", "Toupee", "Hairpiece", "Fake beard", "Fake mustache"], why: "That's put on, not grown." },
		{ say: ["Headband", "Scrunchie", "Hair tie", "Hair clip", "Hairpin", "Bobby pin", "Ribbon", "Bow", "Hat", "Beads", "Bandana", "Barrette"], why: "That's something you wear in or on your hair." },
		{ say: ["Clean shaven", "Clean-shaven", "No beard", "Baby face"], why: "That's having no beard at all." },
		{ say: ["Eyebrows", "Eyebrow", "Unibrow", "Monobrow", "Eyelashes", "Nose hair", "Chest hair"], why: "That's hair, but not a hairstyle, beard or mustache." },
		{ say: ["Hair gel", "Gel", "Hairspray", "Mousse", "Pomade", "Shampoo", "Conditioner", "Wax", "Hair oil"], why: "That's what you put on your hair." },
		{ say: ["Hair straightener", "Straighteners", "Curling iron", "Hairdryer", "Comb", "Brush", "Hairbrush", "Scissors", "Clippers", "Razor", "Rollers", "Curlers"], why: "That's a tool for doing hair." },
		{ say: ["Barber", "Hairdresser", "Salon", "Stylist", "Hair salon", "Barbershop"], why: "That's who does it, or where." },
		{ say: ["Hitler mustache", "Hitler moustache", "Hitler", "Chaplin", "Charlie Chaplin mustache", "Charlie Chaplin moustache"], why: "That's somebody who had one. Say what the style is called." },
		{ say: ["Number one", "Number two", "Number three", "Number four", "Number 1", "Number 2", "Number 3", "Number 4", "Grade one", "Grade two"], why: "That's a clipper setting. Name the style." },
		{ say: ["Split ends", "Dandruff", "Bed head", "Bedhead", "Bald spot", "Cowlick", "Receding hairline", "Widow's peak"], why: "Nobody asks for that one at the hairdresser's." },
	],
	apart: ["Bird", "Bus", "Face", "Tape", "Brain", "Flap", "Dress", "Queen"],
});
