import { list } from "../list.ts";

// "orchestra" is the full symphony orchestra of the late Romantic era on, from the source's instrument tables.
// Instruments those tables call optional, or that only visit for certain pieces, are marked "?".
export default list({
	id: "instruments",
	one: "musical instrument",
	source: [
		"https://en.wikipedia.org/wiki/List_of_musical_instruments",
		"https://en.wikipedia.org/wiki/Orchestra",
	],
	checked: "2026-12-22",
	facts: {
		strings: { ask: "musical instrument with strings", miss: "That one has no strings." },
		blow: { ask: "musical instrument that you blow", miss: "You don't blow that one." },
		hit: { ask: "musical instrument that you hit", miss: "You don't hit that one." },
		orchestra: { ask: "musical instrument in a symphony orchestra", miss: "That one isn't usually in a symphony orchestra." },
		keys: { ask: "musical instrument with a keyboard", miss: "That one has no keyboard." },
		brass: { ask: "musical instrument in the brass family", miss: "That one isn't in the brass family." },
	},
	names: `
		*Violin | strings orchestra
		*Fiddle | strings orchestra?
		Hardanger fiddle | strings
		Electric violin | strings
		Baroque violin | strings
		*Viola | strings orchestra
		*Cello = Violoncello | strings orchestra
		Electric cello | strings
		*Double bass = Upright bass, String bass, Contrabass, Stand-up bass | strings orchestra
		*Bass | strings orchestra?
		Viola da gamba = Viol, Bass viol | strings
		Viola d'amore | strings orchestra?
		Violone | strings
		Baryton | strings
		Octobass | strings orchestra?
		Rebec | strings
		Vielle | strings
		Crwth | strings
		Nyckelharpa | strings keys?
		Hurdy-gurdy | strings keys?
		*Harp = Concert harp, Pedal harp | strings orchestra
		Celtic harp = Irish harp, Lever harp, Clarsach | strings
		Electric harp | strings
		Aeolian harp = Wind harp | strings
		*Lyre | strings
		Lyra | strings
		Kithara = Cithara | strings
		Autoharp | strings
		*Zither | strings
		Psaltery | strings
		Dulcimer | strings hit?
		Appalachian dulcimer = Mountain dulcimer, Lap dulcimer | strings
		Hammered dulcimer = Hammer dulcimer | strings hit
		Cimbalom | strings hit orchestra?
		Santoor = Santur | strings hit
		Yangqin | strings hit
		Kantele | strings
		Gusli | strings

		*Guitar | strings orchestra?
		*Acoustic guitar | strings orchestra?
		*Electric guitar | strings orchestra?
		*Classical guitar = Spanish guitar, Nylon-string guitar | strings orchestra?
		*Bass guitar = Electric bass, Electric bass guitar | strings orchestra?
		Acoustic bass guitar = Acoustic bass | strings
		Fretless bass | strings
		Flamenco guitar | strings
		Twelve-string guitar = 12-string guitar | strings
		Seven-string guitar = 7-string guitar | strings
		Electro-acoustic guitar = Semi-acoustic guitar, Acoustic-electric guitar | strings
		Hollow-body guitar = Semi-hollow guitar | strings
		Archtop guitar = Archtop | strings
		Baritone guitar | strings
		Tenor guitar | strings
		Lead guitar | strings
		Rhythm guitar | strings
		Double-neck guitar = Double-necked guitar | strings
		Harp guitar | strings
		Cigar box guitar | strings
		Parlor guitar = Parlour guitar | strings
		Steel guitar = Slide guitar, Hawaiian guitar | strings
		Steel-string guitar | strings
		Pedal steel guitar = Pedal steel | strings
		Lap steel guitar = Lap steel | strings
		Resonator guitar = Dobro, Resonator | strings
		Portuguese guitar | strings
		Guitalele | strings
		Chapman Stick | strings hit?
		*Ukulele = Uke | strings
		Baritone ukulele | strings
		Banjolele = Banjo ukulele | strings
		*Banjo | strings
		Tenor banjo | strings
		*Mandolin | strings orchestra?
		Mandola | strings
		Mandocello | strings
		*Lute | strings
		Theorbo | strings
		Archlute | strings
		Cittern | strings
		Gittern | strings
		Vihuela | strings
		Bandora | strings
		Bouzouki | strings
		Irish bouzouki | strings
		Balalaika | strings
		Domra | strings
		Bandura | strings
		Tamburica = Tamburitza | strings
		Saz = Baglama | strings
		Oud | strings
		Tar | strings hit?
		Setar | strings
		Qanun = Kanun | strings
		Rebab | strings
		Rubab = Rabab | strings
		Kamancheh = Kamancha | strings
		Dombra | strings
		Komuz | strings
		Morin khuur = Horsehead fiddle | strings
		*Sitar | strings
		Sarod | strings
		Sarangi | strings
		Esraj | strings
		Dilruba | strings
		Veena = Vina | strings
		Tanpura = Tambura | strings
		Ektara | strings
		Erhu = Chinese fiddle, Chinese violin | strings
		Pipa = Chinese lute | strings
		Ruan | strings
		Yueqin = Moon guitar | strings
		Sanxian | strings
		Guzheng = Zheng | strings
		Guqin = Qin | strings
		Koto | strings
		Shamisen = Samisen | strings
		Sanshin | strings
		Biwa | strings
		Gayageum | strings
		Haegeum | strings
		Dan bau | strings
		Kora | strings
		Ngoni | strings
		Berimbau | strings hit
		Musical bow = Mouth bow | strings
		Diddley bow | strings
		Washtub bass = Gutbucket, Tea-chest bass | strings
		Charango | strings
		Cuatro | strings
		Tres | strings
		Tiple | strings
		Cavaquinho | strings
		Bajo sexto | strings
		Guitarron | strings

		*Piano = Pianoforte | strings hit? orchestra keys
		*Grand piano = Concert grand, Concert grand piano | strings hit? orchestra keys
		Baby grand piano = Baby grand | strings hit? keys
		*Upright piano | strings hit? keys
		Player piano = Pianola | strings keys
		Honky-tonk piano = Tack piano | strings hit? keys
		Prepared piano | strings hit? keys orchestra?
		Fortepiano | strings hit? keys orchestra?
		Toy piano | hit? keys
		*Electric piano | strings? hit? keys
		Digital piano | hit? keys
		Stage piano | hit? keys
		Rhodes piano = Rhodes, Fender Rhodes | hit? keys
		Wurlitzer | keys
		*Harpsichord | strings keys orchestra?
		Clavichord | strings hit? keys
		Clavinet | strings hit? keys
		Virginal | strings keys
		Spinet | strings keys
		Celesta = Celeste | hit? keys orchestra
		Dulcitone | hit? keys
		*Keyboard = Electric keyboard, Electronic keyboard | keys
		*Organ | keys orchestra?
		*Pipe organ = Church organ | keys orchestra?
		Electric organ = Electronic organ | keys
		Hammond organ = Hammond | keys
		Theatre organ = Theater organ, Cinema organ | keys
		Chamber organ | keys orchestra?
		Barrel organ = Street organ, Fairground organ
		Water organ = Hydraulis | keys
		Harmonium = Reed organ, Pump organ | keys orchestra?
		Calliope = Steam organ | keys
		Carillon | hit? keys?
		*Accordion = Piano accordion, Squeezebox | keys orchestra?
		Button accordion | keys?
		Melodeon | keys?
		Concertina | keys?
		Bandoneon | keys?
		*Synthesizer = *Synthesiser, *Synth | keys?
		Moog synthesizer = Moog, Moog synthesiser | keys?
		Mellotron | keys
		Keytar | keys
		Stylophone | keys
		Ondes Martenot | keys orchestra?
		Theremin | orchestra?
		Omnichord
		Otamatone
		Laser harp
		Drum machine = Beatbox | hit?
		Sampler | hit? keys?
		Turntable = Decks
		Vocoder | keys?
		Talk box | blow?
		Music box = Musical box

		*Flute = Concert flute | blow orchestra
		Alto flute | blow orchestra?
		Bass flute | blow orchestra?
		*Piccolo | blow orchestra
		Fife | blow
		Irish flute | blow
		Wooden flute | blow
		Bamboo flute | blow
		Native American flute | blow
		Nose flute | blow
		*Recorder | blow
		Descant recorder = Soprano recorder | blow
		Treble recorder = Alto recorder | blow
		Tenor recorder | blow
		Bass recorder | blow
		*Tin whistle = *Penny whistle, Irish whistle | blow
		Low whistle | blow
		Slide whistle = Swanee whistle | blow orchestra?
		*Whistle | blow orchestra?
		Samba whistle = Apito | blow
		Pan pipes = *Pan flute, Pan pipe | blow
		Siku = Zampona | blow
		*Ocarina | blow
		Quena | blow
		Bansuri | blow
		Shakuhachi | blow
		Dizi | blow
		Xiao | blow
		Ney | blow
		Kaval | blow
		Flageolet | blow
		*Oboe | blow orchestra
		Oboe d'amore | blow orchestra?
		Bass oboe | blow orchestra?
		Cor anglais = English horn | blow orchestra
		Heckelphone | blow orchestra?
		*Bassoon | blow orchestra
		Contrabassoon = Double bassoon | blow orchestra
		*Clarinet | blow orchestra
		Bass clarinet | blow orchestra
		Alto clarinet | blow orchestra?
		E-flat clarinet = Sopranino clarinet | blow orchestra?
		Contrabass clarinet | blow orchestra?
		Basset horn | blow orchestra?
		Basset clarinet | blow orchestra?
		Chalumeau | blow
		*Saxophone = *Sax | blow orchestra?
		Soprano saxophone = Soprano sax | blow orchestra?
		Alto saxophone = Alto sax | blow orchestra?
		*Tenor saxophone = Tenor sax | blow orchestra?
		Baritone saxophone = Baritone sax, Bari sax | blow orchestra?
		Bass saxophone = Bass sax | blow orchestra?
		Shawm | blow
		Crumhorn = Krummhorn | blow
		Rackett | blow
		Dulcian | blow
		Bombarde = Bombard | blow
		Duduk | blow
		Zurna | blow
		Shehnai | blow
		Suona | blow
		Pungi = Been | blow
		*Bagpipes = Highland pipes, Highland bagpipes, Great Highland bagpipe, Pipes | blow
		Uilleann pipes = Irish pipes | blow?
		Northumbrian pipes = Northumbrian smallpipes | blow?
		*Harmonica = *Mouth organ, Blues harp | blow
		Melodica | blow keys
		*Kazoo | blow?
		Comb and paper | blow?
		Sheng | blow
		Sho | blow
		Khene | blow
		Hulusi | blow
		Jug | blow
		*Conch shell = Conch | blow brass?
		Shofar | blow brass?
		Didgeridoo = Didjeridu, Didge | blow brass?
		Alphorn = Alpine horn, Alpenhorn | blow brass?
		*Vuvuzela | blow brass?
		Wind synthesizer = Electronic wind instrument, Wind synthesiser, Wind controller, ~EWI | blow

		*Trumpet | blow orchestra brass
		Bass trumpet | blow orchestra? brass
		Piccolo trumpet | blow orchestra? brass
		Pocket trumpet | blow brass
		Slide trumpet | blow brass
		Natural trumpet = Baroque trumpet | blow orchestra? brass
		Fanfare trumpet = Herald trumpet | blow brass
		Cornet | blow orchestra? brass
		Flugelhorn | blow orchestra? brass
		*Bugle | blow brass
		*Trombone | blow orchestra brass
		Alto trombone | blow orchestra? brass
		Tenor trombone | blow orchestra brass
		Bass trombone | blow orchestra brass
		Valve trombone | blow brass
		Contrabass trombone | blow orchestra? brass
		Sackbut | blow brass
		*French horn = *Horn | blow orchestra brass
		Natural horn | blow orchestra? brass
		Hunting horn | blow brass
		Post horn | blow orchestra? brass
		Tenor horn = Alto horn | blow orchestra? brass
		Baritone horn = Baritone | blow orchestra? brass
		Euphonium | blow orchestra? brass
		Mellophone | blow brass
		Saxhorn | blow brass
		*Tuba = Bass tuba | blow orchestra brass
		Wagner tuba | blow orchestra? brass
		Sousaphone | blow orchestra? brass
		Helicon | blow brass
		Cimbasso | blow orchestra? brass
		Ophicleide | blow orchestra? brass
		Serpent | blow orchestra? brass
		Cornett = Cornetto | blow brass

		*Drum | hit orchestra
		*Drum kit = *Drum set, Trap set | hit orchestra?
		*Snare drum = Snare, Side drum | hit orchestra
		*Bass drum = Kick drum | hit orchestra
		Tenor drum | hit orchestra?
		Tom-tom = Tom, Tom-tom drum | hit orchestra?
		Floor tom | hit
		Field drum | hit orchestra?
		Marching drum | hit
		Electronic drum = Electric drum, Electronic drum kit, Electric drum kit | hit
		*Timpani = *Kettledrum, Timpano, Timps | hit orchestra
		Timbales = Timbale | hit orchestra?
		*Bongo drum = *Bongo | hit orchestra?
		Conga = Conga drum, Tumbadora | hit orchestra?
		Djembe | hit
		Tabla | hit orchestra?
		Dhol | hit
		Dholak | hit
		Mridangam | hit
		Taiko = Taiko drum | hit orchestra?
		Tabor | hit orchestra?
		Bodhran | hit
		Lambeg drum | hit
		Darbuka = Doumbek, Dumbek, Goblet drum | hit orchestra?
		Daf | hit
		Frame drum | hit
		Hand drum | hit
		Talking drum | hit
		Bata drum = Bata | hit
		Ashiko | hit
		Udu | hit
		Surdo | hit
		Repinique | hit
		Tamborim | hit
		Pandeiro | hit
		Cuica | orchestra? hit?
		Friction drum | hit?
		Slit drum = Log drum | hit orchestra?
		Tongue drum = Steel tongue drum | hit
		*Steel drum = Steelpan | hit orchestra?
		Hang drum = Handpan, Hang | hit orchestra?
		Cajon = Box drum | hit orchestra?
		*Tambourine | hit orchestra
		*Cymbal | hit orchestra
		Crash cymbal | hit orchestra
		Ride cymbal | hit
		Splash cymbal | hit
		Suspended cymbal | hit orchestra
		Finger cymbal = Zill | hit orchestra?
		Crotales = Antique cymbals | hit orchestra?
		Hi-hat | hit
		*Gong | hit orchestra
		Tam-tam | hit orchestra
		*Triangle | hit orchestra
		*Xylophone | hit keys? orchestra
		*Glockenspiel | hit keys? orchestra
		*Marimba | hit keys? orchestra?
		Vibraphone = Vibes, Vibraharp | hit keys? orchestra?
		Metallophone | hit keys?
		Balafon | hit keys?
		Tubular bells = *Chimes, Orchestral chimes | hit orchestra
		*Bell | hit? orchestra?
		Handbell | hit? orchestra?
		Church bell | hit? orchestra?
		Cowbell | hit orchestra?
		Agogo = Agogo bells | hit orchestra?
		Sleigh bells = Jingle bells | hit? orchestra?
		Bell tree | hit orchestra?
		Mark tree = Bar chimes | hit? orchestra?
		Wind chimes = Wind chime | hit? orchestra?
		Wood block | hit orchestra?
		Temple block = Temple blocks | hit orchestra?
		Claves = Clave | hit orchestra?
		*Castanets = Castanet | hit? orchestra?
		*Maracas = *Maraca | orchestra? hit?
		Shaker = Egg shaker | orchestra? hit?
		*Rattle | orchestra? hit?
		Rainstick | orchestra?
		Cabasa | hit? orchestra?
		Shekere | hit?
		Caxixi
		Sistrum
		Guiro | orchestra? hit?
		Washboard | hit?
		Ratchet = Football rattle | orchestra?
		Whip = Slapstick | orchestra? hit?
		Vibraslap | hit orchestra?
		Flexatone | hit? orchestra?
		Spoons | hit?
		Bones = Rhythm bones | hit?
		Boomwhacker | hit
		Angklung | hit?
		Singing bowl = Tibetan singing bowl | hit
		Stomp box | hit?
		Thunder sheet | hit? orchestra?
		Wind machine = Aeoliphone | orchestra?
		Anvil | hit orchestra?
		Waterphone | hit? orchestra?
		Kalimba = Thumb piano, Mbira | keys?
		Jew's harp = *Jaw harp, Mouth harp, Juice harp
		Musical saw = Singing saw, Saw | hit?
		Glass harmonica = Glass armonica | orchestra?
		Glass harp = Musical glasses
		Wobble board
		Bullroarer
		Voice = Human voice
		Practice pad | hit?
		Drum pad = Electronic drum pad | hit?
		Chinese gong | hit
		Toy drum | hit
		Party horn = Party blower | blow
		Bird whistle = Bird call | blow
		Air horn
		Chromatic harmonica | blow
		Sopranino saxophone | blow
		Contrabass saxophone | blow
		Contrabass flute | blow
		Soprano clarinet | blow orchestra
		Suling | blow
		Daegeum | blow
		Gemshorn | blow
		Aulos | blow
		Sarrusophone | blow orchestra?
	`,
	wrong: [
		{ say: ["Microphone", "Mic", "Amplifier", "Amp", "Speaker"], why: "That makes sound louder, but it isn't an instrument." },
		{ say: ["Metronome", "Tuning fork", "Tuner"], why: "That helps you keep time or tune up, but it isn't an instrument." },
		{ say: ["Drumstick", "Plectrum", "Pick", "Capo", "Reed", "Mouthpiece"], why: "That's a part or an accessory, not an instrument." },
		{ say: ["Baton"], why: "A conductor waves a baton, but it makes no sound." },
		{ say: ["Percussion", "Woodwind", "Brass", "Strings"], why: "That's a whole family of instruments. Name one of them." },
		{ say: ["Orchestra", "Gamelan", "Band", "Choir"], why: "That's a group of players, not one instrument." },
	],
});
