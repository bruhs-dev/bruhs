import { list } from "../list.ts";

// Genres and styles, broad or narrow, with the well-known forms of classical music, such as opera and symphony. Most
// music named only after its country is out. Hip-hop and rap are one thing here. "usa" and "britain" are where a style
// began, and are "?" where it grew up in both or the start is disputed. "old" is for styles going by 1950, whatever they
// were called then. "electronic" is "?" for styles that are often, but not always, made that way.
export default list({
	id: "music",
	one: "kind of music",
	source: [
		"https://en.wikipedia.org/wiki/List_of_music_genres_and_styles",
		"https://en.wikipedia.org/wiki/List_of_styles_of_music:_A%E2%80%93F",
		"https://en.wikipedia.org/wiki/List_of_styles_of_music:_G%E2%80%93M",
		"https://en.wikipedia.org/wiki/List_of_electronic_music_genres",
		"https://en.wikipedia.org/wiki/List_of_rock_genres",
		"https://en.wikipedia.org/wiki/Category:20th-century_music_genres",
	],
	checked: "2026-12-22",
	facts: {
		electronic: { ask: "kind of electronic music", miss: "That one isn't electronic music." },
		rock: { ask: "kind of rock or metal", miss: "That one isn't rock or metal." },
		latin: { ask: "kind of Latin or Caribbean music", miss: "That one isn't Latin or Caribbean." },
		usa: { ask: "kind of music from the United States", miss: "That one isn't from the United States." },
		britain: { ask: "kind of music from Britain", miss: "That one isn't from Britain." },
		old: { ask: "kind of music from before 1950", miss: "That one isn't from before 1950." },
	},
	names: `
		2-step garage = 2-step, Two-step garage | electronic britain
		*A cappella = *Acapella | old
		Aboriginal = *Didgeridoo music | old
		Acid house | electronic usa britain?
		Acid jazz | britain
		Acid rock | rock usa
		*Acoustic | old?
		Acoustic rock | rock usa? britain?
		Adult contemporary = Adult contemporary pop | usa
		Adult-oriented rock = Album-oriented rock, ~AOR | rock usa
		*African = African popular music | old
		Afro-Cuban jazz | latin usa? old
		*Afrobeat
		*Afrobeats | electronic? britain?
		Afropop
		Afroswing = Afrobashment | britain
		Alternative country = Alt-country | rock? usa
		Alternative hip-hop = Alternative rap | usa
		Alternative metal = Alt-metal | rock usa
		Alternative pop = Alt-pop | usa?
		Alternative R&B = PBR&B | usa
		*Alternative rock = *Alternative, *Alt-rock | rock usa? britain?
		Amapiano | electronic
		*Ambient | electronic britain?
		Ambient house | electronic britain
		Americana = American roots music | rock? usa old?
		Anarcho-punk | rock britain
		Anison = Anime music, *Anime song
		*Anthem = *National anthem | old
		Anti-folk | rock? usa
		Appalachian folk = Appalachian | usa old
		Arabic = Arabic pop | old?
		*Arena rock = *Stadium rock | rock usa? britain?
		Aria | old
		Art pop | rock? usa? britain?
		Art punk | rock usa? britain?
		*Art rock | rock usa? britain?
		Avant-garde = Experimental classical | old?
		Avant-garde jazz | usa
		*Bachata | latin
		Baggy = *Madchester | electronic? rock britain
		*Bagpipe music = *Bagpipes, Pipe band | britain? old
		Baile funk = Brazilian funk, Funk carioca | electronic latin
		Bakersfield sound | usa
		Balkan = Balkan folk | old
		*Ballad | usa? britain? old
		*Ballet | old
		Ballroom | usa? old?
		Banda | latin old
		*Barbershop = *Barbershop quartet | usa old
		*Baroque | old
		Baroque pop | rock? usa? britain?
		Bass music = UK bass | electronic britain
		Bassline | electronic britain
		*Beatboxing = *Beatbox | usa
		*Bebop = Bop | usa old
		Bedroom pop | usa?
		Bhajan | old
		*Bhangra | britain? old?
		*Big band | usa old
		*Big beat | electronic rock? britain
		Black gospel | usa old
		Black metal | rock britain?
		Blackgaze | rock
		Blue-eyed soul | usa britain?
		*Bluegrass | usa old
		*Blues | usa old
		*Blues rock | rock usa? britain?
		Bolero | latin old
		*Bollywood = Bollywood songs, Filmi | old
		Bomba | latin usa? old
		Boogaloo = Bugalú | latin usa
		Boogie rock | rock usa
		*Boogie-woogie = *Boogie | usa old
		Boom bap | usa
		*Bossa nova | latin
		Bounce = New Orleans bounce | electronic? usa
		Brass = *Brass band | britain? old
		Breakbeat = Breakbeats, Breaks | electronic usa? britain?
		Breakbeat hardcore | electronic britain
		Breakcore | electronic
		British blues | rock? britain
		*British Invasion = Merseybeat, Beat music | rock britain
		*British rock | rock britain
		*Britpop | rock britain
		Bro-country | usa
		Broken beat | electronic britain
		Bubblegum pop = *Bubblegum | rock? usa
		C-pop = Chinese pop, Mandopop
		*Cabaret | old
		Cajun | usa old
		Cakewalk | usa old
		*Calypso | latin old
		*Campfire song | usa? old
		Canon | old
		Cantata | old
		Canterbury scene = Canterbury sound | rock britain
		Cantopop
		Capoeira music | latin old
		Carnatic = South Indian classical | old
		*Carnival music | latin? old
		Ceilidh = Céilí | britain? old
		*Celtic = Celtic folk | britain? old
		Celtic metal | rock
		Celtic punk | rock britain?
		*Celtic rock | rock britain?
		*Cha-cha = *Cha-cha-cha | latin
		Chaabi = Shaabi | old
		*Chamber music | old
		Chamber pop | rock? usa? britain?
		*Chanson = French chanson | old
		*Chant = *Chanting | old
		*Charleston | usa old
		Chicago blues = Electric Chicago blues | usa old
		Chicago house | electronic usa
		Chicano rap | latin? usa
		Chicano rock | rock latin? usa
		*Children's music = *Kids' music, *Children's song, Kids' song | old
		*Chill-out = *Chill | electronic britain?
		Chillhop | electronic? usa?
		*Chillwave | electronic usa
		Chinese opera = *Peking opera, Beijing opera, Cantonese opera | old
		*Chiptune = 8-bit, Chip music, Bitpop | electronic
		Chopped and screwed | usa
		*Choral = *Choir | old
		Choro | latin old
		*Christian | usa? old?
		Christian hip-hop = *Christian rap | usa
		Christian metal | rock usa
		*Christian rock | rock usa
		*Christmas carol = *Carol, Carolling | britain? old
		*Christmas music = *Christmas song, Holiday music, Holiday song | old
		*Church music = *Religious music, *Sacred music, Liturgical music | old
		Chutney = Chutney soca | latin
		*Circus music | usa? britain? old
		City pop
		Classic country | usa old?
		*Classic rock | rock usa? britain?
		*Classical | old
		Classical crossover = *Operatic pop, Popera, Crossover | britain?
		*Classical guitar = Spanish guitar | old
		Cloud rap | usa
		College rock | rock usa
		*Comedy = Novelty song, Parody music, Comedy song | old
		Comedy rock | rock
		Comic opera = Opéra comique, Opera buffa | old
		*Concerto | old
		*Conga | latin old
		Congolese rumba = Soukous | old?
		Conscious hip-hop = Conscious rap, Political hip-hop | usa
		*Contemporary | old?
		*Contemporary Christian music = ~CCM, *Christian pop | usa
		Contemporary classical = *Modern classical, 21st-century classical | old?
		Contemporary folk | usa? britain?
		*Contemporary R&B | usa
		Cool jazz | usa old?
		Corrido | latin old
		*Country = *Country and western, ~C&W | usa old
		Country blues | usa old
		*Country pop = Pop country | usa
		Country rap = Hick-hop | usa
		*Country rock | rock usa
		*Cowboy song = *Western | usa old
		Cowpunk = Country punk | rock usa? britain?
		Creole | latin? usa? old
		*Crunk | usa
		Crust punk = Crust | rock britain
		Cuban | latin old
		*Cumbia | latin old
		Dad rock | rock usa? britain?
		*Dance music = *Club music | electronic usa? britain? old?
		Dance-pop | electronic? usa? britain?
		Dance-punk | rock usa? britain?
		*Dancehall | electronic? latin
		Danzón | latin old
		Dark ambient | electronic
		Darkwave | electronic? rock? britain?
		*Death metal | rock usa
		Deathcore | rock usa
		*Deep house | electronic usa
		Delta blues | usa old
		Dembow = Dominican dembow | latin
		Desert blues = Tishoumaren, Tuareg blues | rock?
		Desi
		Detroit techno | electronic usa
		*Disco | electronic? usa
		Dixieland = New Orleans jazz, *Traditional jazz, *Trad jazz, Dixie, Hot jazz | usa old
		Djent | rock
		Donk | electronic britain
		*Doo-wop | usa old
		Doom metal | rock britain?
		Downtempo = Downbeat | electronic britain?
		Dream pop | rock? britain
		*Drill | electronic? usa britain?
		Drinking song | old
		Drone | electronic? usa? old?
		*Drum and bass = *Drum 'n' bass, ~DnB, ~D&B | electronic britain
		*Dub | electronic? latin
		*Dubstep | electronic britain
		*Early music | old
		East Coast hip-hop = *East Coast rap | usa
		*Easy listening | usa? old?
		Electric blues | usa old
		*Electro | electronic usa
		Electro house | electronic
		Electro swing | electronic
		Electroacoustic | electronic old?
		Electroclash | electronic
		*Electronic | electronic usa? britain? old?
		Electronic body music = ~EBM | electronic britain?
		*Electronic dance music = ~*EDM | electronic usa? britain?
		Electronic rock = Electro rock | electronic rock usa? britain?
		*Electronica | electronic usa? britain?
		Electropop | electronic rock? usa? britain?
		Electropunk = Synth-punk | electronic rock usa?
		*Elevator music = *Muzak, *Lift music | usa old
		*Emo | rock usa
		*Emo rap | rock? usa
		*English folk = British folk | britain old
		Enka | old?
		Étude | old
		Euro disco | electronic
		*Eurobeat | electronic britain?
		*Eurodance | electronic
		*Europop | electronic?
		Exotica | usa
		*Experimental | electronic? old?
		Experimental rock = Avant-rock | rock usa? britain?
		Extreme metal | rock
		*Fado | old
		Fandango | latin? old
		Fiddle music | old
		*Film score = *Film music, *Soundtrack, *Movie music, Movie score, Film soundtrack | old
		*Flamenco | latin? old
		*Folk = *Folk song | usa? britain? old
		Folk metal | rock britain?
		Folk pop | usa? britain?
		Folk punk | rock usa? britain?
		*Folk rock | rock usa britain?
		Folktronica | electronic britain
		Forró | latin old
		*Foxtrot | usa old
		Freak folk | usa
		Freakbeat | rock britain
		*Free jazz | usa
		Freestyle = Latin freestyle | electronic latin? usa
		*Freestyle rap = Freestyling | usa
		French house = French touch | electronic
		*Fugue | old
		Funeral march = *Dead march, *Funeral music, Dirge | old
		*Funk | usa
		Funk metal | rock usa
		*Funk rock | rock usa
		Future bass | electronic usa? britain?
		G-funk | usa
		*Gabber | electronic
		*Gamelan = Balinese gamelan, Javanese gamelan | old
		*Gangsta rap = Gangster rap | usa
		*Garage | electronic? rock? usa? britain?
		Garage house | electronic usa
		*Garage rock | rock usa
		Gavotte | old
		Ghazal | old
		*Glam metal = *Hair metal, Pop metal, Hair rock | rock usa
		*Glam rock = *Glam | rock britain
		Glitch | electronic
		*Go-go | usa
		Goa trance = Goa | electronic
		*Gospel | usa old
		*Gothic metal = Goth metal | rock britain?
		*Gothic rock = *Goth, *Goth rock, *Gothic | rock britain
		Gqom | electronic
		Grebo | rock britain
		Greek folk = Greek music | old
		*Gregorian chant = Plainsong, Plainchant | old
		*Grime | electronic britain
		Grindcore = Grind | rock britain
		Griot music | old
		Groove metal | rock usa
		*Grunge = Grunge rock, Seattle sound | rock usa
		Gypsy jazz = Jazz manouche | old
		Gypsy punk | rock usa?
		Habanera | latin old
		*Happy hardcore | electronic britain
		Hard bop | usa
		Hard house | electronic usa? britain?
		*Hard rock | rock usa? britain?
		Hard trance | electronic
		*Hardcore | electronic? rock? usa? britain?
		Hardcore hip-hop = Hardcore rap | usa
		*Hardcore punk | rock usa
		Hardcore techno | electronic
		*Hardstyle | electronic
		*Hawaiian = *Hula | usa old
		Heartland rock | rock usa
		*Heavy metal = *Metal | rock usa? britain
		Hi-NRG = High energy | electronic usa? britain?
		*Highlife | old
		Hillbilly | usa old
		Hindustani classical = Hindustani, North Indian classical | old
		*Hip-hop = *Rap, Rapping | usa
		Hip house | electronic usa britain?
		*Honky-tonk | usa old
		Hornpipe | britain old
		Horror punk | rock usa
		Horrorcore | usa
		*House | electronic usa
		*Hymn | old
		Hyperpop | electronic britain
		Hyphy | usa
		Impressionist = Impressionism | old
		*Indian classical = Indian | old
		Indie electronic = Indietronica | electronic rock?
		Indie folk | rock? usa
		*Indie pop | rock? britain
		*Indie rock = *Indie | rock usa? britain?
		*Industrial | electronic usa? britain
		Industrial metal | electronic? rock usa? britain?
		Industrial rock | electronic? rock usa? britain?
		*Instrumental | old
		Instrumental hip-hop | usa
		Instrumental rock | rock usa
		Intelligent dance music = ~IDM | electronic britain
		*Irish folk = *Irish, *Irish traditional music, *Trad, Irish trad | britain? old
		Irish rebel song = Rebel song | britain? old
		Italo disco | electronic
		*J-pop = Japanese pop
		*J-rock = Japanese rock | rock
		Jam band = Jam rock, *Jam music | rock usa
		Jangle pop | rock usa? britain?
		*Jazz | usa old
		Jazz-funk | usa
		*Jazz fusion = *Fusion, Jazz rock | rock? usa
		Jazz rap = Jazz hip-hop | usa
		Jersey club | electronic usa
		Jewish | old
		*Jig = *Irish jig | britain? old
		*Jingle = Advertising jingle | usa? old
		*Jive | usa old
		Jug band | usa old
		Juke = *Footwork, Chicago juke | electronic usa
		Jump blues | usa old
		Jumpstyle | electronic
		*Jungle | electronic britain
		Junkanoo | latin old
		*K-pop = *Korean pop
		Kawaii metal = Cute metal | rock
		*Kirtan | old
		Kizomba
		*Klezmer | old
		*Krautrock | electronic? rock
		Kuduro | electronic
		*Lambada | latin
		*Latin = Latin American | latin usa? old?
		Latin hip-hop = Latin rap | latin usa?
		*Latin jazz | latin usa? old
		*Latin pop | latin usa?
		Latin rock = Rock en español | rock latin usa?
		Latin soul | latin usa
		*Latin trap | latin usa?
		Lied = Lieder, Art song | old
		Light music = British light music | britain old
		Liquid drum and bass = Liquid funk | electronic britain
		*Lo-fi = Low fidelity | electronic? rock? usa?
		*Lo-fi hip-hop = Lo-fi beats, Chill beats | electronic? usa?
		*Lounge | usa old?
		*Love song | old
		Lovers rock | latin? britain
		*Lullaby = Cradle song | old
		*Madrigal | old
		*Mambo | latin old
		*March = *Marching band, *Marching music, *Military march, *Military music, Military band | old
		*Mariachi | latin old
		Mashup | electronic?
		*Mass | old
		*Math rock | rock usa
		Mathcore | rock usa
		Mazurka | old
		*Medieval | old
		*Meditation music = *Relaxation music, *Relaxing music, Healing music, *Spa music, *Calming music | electronic? old?
		Melodic death metal = Melodeath, Gothenburg metal | rock britain?
		Memphis blues | usa old
		Mento | latin old
		*Merengue | latin old
		*Metalcore | rock usa
		Miami bass | electronic usa
		Midwest emo | rock usa
		Milonga | latin old
		*Minimal = *Minimalism, Minimalist | electronic? usa
		Minimal techno | electronic usa?
		*Minuet | old
		Mod = Mod revival | rock britain
		Modal jazz | usa
		Modern country | usa
		Modern jazz | usa old?
		Modern rock | rock usa? britain?
		Mongolian folk = *Throat singing, Tuvan throat singing | old
		Moombahton | electronic latin? usa
		*Morris music | britain old
		*Motown = Motown sound, Detroit soul | usa
		Mumble rap | usa
		*Music hall | britain old
		*Musical theater = *Musical theatre, *Show tune, *Musical, *Broadway | usa? britain? old
		Musique concrète | electronic old
		Nasheed | old
		Nashville sound = Countrypolitan | usa
		Native American = Powwow | usa old
		Neo-prog | rock britain
		Neo-psychedelia | rock usa? britain?
		*Neo soul | usa
		Neoclassical | old
		Neoclassical metal | rock
		Neofolk = Dark folk | britain?
		Nerdcore = Nerdcore hip-hop | usa
		Neue Deutsche Welle | electronic? rock
		Neurofunk | electronic britain
		*New-age music | electronic? usa?
		New beat | electronic
		New jack swing = Swingbeat | usa
		New rave = Nu rave | electronic rock britain
		*New Romantic = New Romantics | electronic? rock? britain
		*New wave | electronic? rock usa? britain?
		New wave of British heavy metal = ~NWOBHM | rock britain
		Nightcore | electronic
		No wave | rock usa
		*Nocturne | old
		*Noise | electronic? old
		Noise pop | rock usa? britain?
		*Noise rock | rock usa
		Norteño = Norteña | latin old
		*Northern soul | usa? britain
		Nu-disco | electronic britain?
		Nu jazz | electronic?
		*Nu metal | rock usa
		*Nursery rhyme | britain? old
		Oi! | rock britain
		Old-school hip-hop = *Old-school rap, *Old school | usa
		Old-time = Old-time country | usa old
		*Oldies = Golden oldies | rock? usa? old?
		*Opera | old
		Operetta = *Light opera | old
		*Oratorio | old
		*Orchestral = *Orchestra, Symphony orchestra | old
		*Organ music | old
		Original Pilipino music = ~OPM, Pinoy pop, P-pop
		Outlaw country | usa
		Overture | old
		P-Funk = Parliament-Funkadelic | usa
		Pagan metal | rock
		Pasodoble | latin? old
		Philadelphia soul = Philly soul, Philly sound | usa
		Phonk = Drift phonk | electronic? usa
		*Piano music = *Solo piano | old
		Piedmont blues | usa old
		Pirate metal | rock britain?
		*Polka | old
		Polonaise | old
		*Pop = Popular music | usa? britain? old?
		*Pop punk = Punk pop | rock usa britain?
		*Pop rap = Pop hip-hop | usa
		*Pop rock | rock usa? britain?
		Post-bop | usa
		Post-grunge | rock usa
		Post-hardcore | rock usa
		Post-metal | rock usa
		*Post-punk | rock britain
		Post-punk revival | rock usa? britain?
		*Post-rock | rock usa? britain?
		*Power ballad = Rock ballad | rock usa? britain?
		*Power metal | rock usa?
		*Power pop | rock usa? britain?
		Prelude | old
		*Progressive house | electronic britain
		*Progressive metal = *Prog metal | rock usa?
		*Progressive rock = *Prog rock, *Prog, Progressive | rock usa? britain
		*Protest song | usa? old
		Proto-punk | rock usa britain?
		Psychedelic folk = Acid folk | rock? usa? britain?
		Psychedelic pop | rock? usa? britain?
		*Psychedelic rock = *Psychedelic, Psychedelia, Psych rock | rock usa britain?
		Psychedelic soul | rock? usa
		Psychedelic trance = *Psytrance | electronic
		Psychobilly | rock usa? britain?
		Pub rock | rock britain?
		*Punk rock = *Punk | rock usa? britain?
		*Qawwali | old
		Quiet storm | usa
		Raga | old
		Ragga = Raggamuffin | electronic? latin
		Ragga jungle | electronic britain
		*Ragtime = Rag | usa old
		Raï | old
		Ranchera | latin old
		*Rap metal | rock usa
		*Rap rock | rock usa
		Rapcore | rock usa
		Rave | electronic usa? britain?
		Rebetiko = Rembetika | old
		Red dirt | rock? usa
		*Reel | britain old
		*Reggae | latin
		Reggae fusion | latin
		Reggae rock | rock latin? usa?
		*Reggaeton | latin usa?
		Regional Mexican | latin old?
		*Renaissance | old
		*Requiem | old
		Rhapsody | old
		*Rhythm and blues = ~*R&B, ~RnB | usa old
		Riot grrrl | rock usa
		*Rock | rock usa britain? old?
		*Rock and roll = *Rock 'n' roll | rock usa old?
		*Rock opera = Rock musical | rock britain?
		*Rockabilly | rock usa
		Rocksteady | latin
		Romani music | old
		*Romantic = Romantic classical | old
		Roots | rock? latin? usa? old?
		Roots reggae | latin
		*Roots rock | rock usa
		*Rumba = *Rhumba | latin old
		*Russian folk | old
		Sacred Harp = Shape note | usa old
		Sadcore = Slowcore | rock usa
		*Salsa | latin usa?
		*Samba | latin old
		Schlager | old?
		Scottish folk = Scottish | britain old
		*Screamo | rock usa
		*Sea shanty = *Shanty, Chantey | britain? old
		Serenade | old
		Serialism = Twelve-tone | old
		Shock rock | rock usa? britain?
		*Shoegaze = Shoegazing | rock britain
		Singer-songwriter | usa? britain?
		*Ska | latin
		*Ska punk = Ska-core | rock usa? britain?
		Skate punk | rock usa
		*Skiffle | usa? britain? old
		Slack-key guitar | usa old
		Slacker rock | rock usa
		*Sleep music = Bedtime music
		*Slow jam | usa
		Sludge metal = Sludge | rock usa
		*Smooth jazz | usa
		Snap | usa
		*Soca | latin
		*Soft rock | rock usa? britain?
		Son cubano = Son, Son montuno | latin old
		*Sonata | old
		Sophisti-pop | britain
		*Soul | usa
		Soul jazz | usa
		Southern gospel | usa old
		Southern hip-hop = *Southern rap, Dirty South | usa
		*Southern rock | rock usa
		Southern soul | usa
		Space disco | electronic
		Space music = Space ambient | electronic
		Space rock | rock britain
		Speed garage | electronic britain
		Speed metal | rock usa? britain?
		Speedcore | electronic
		*Spiritual | usa old
		Spoken word | old?
		Square dance music | usa old
		*Steel band = *Steelpan, *Steel drum | latin old
		*Stoner rock | rock usa
		Street punk | rock britain
		Stride piano = Stride | usa old
		String band | usa old
		String quartet | old
		Sufi | old
		Suite | old
		*Surf rock = *Surf | rock usa
		Swamp pop | rock? usa
		Swamp rock | rock usa
		*Swing = *Swing jazz | usa old
		Swing revival = Neo-swing | usa
		*Symphonic metal | rock
		Symphonic rock | rock usa? britain?
		*Symphony = *Symphonic | old
		*Synth-pop = *Technopop | electronic rock? usa? britain?
		Synth-rock | electronic rock usa? britain?
		*Synthwave = Retrowave, *Synth, Outrun | electronic
		Taiko | old
		*Tango | latin old
		Tarantella | old
		Tech house | electronic britain
		*Techno | electronic usa
		*Teen pop = Teenybopper | usa? britain?
		Tejano = *Tex-Mex | latin usa old
		Texas blues | usa old
		*Theme music = *Theme tune, *Theme song, TV theme | old
		*Thrash metal = *Thrash | rock usa
		Timba | latin
		Tin Pan Alley | usa old
		Toccata | old
		*Traditional = Traditional folk | old
		Traditional pop = Vocal pop, *Crooner, Great American Songbook, *Standard, Pop standard, Jazz standard | usa old
		Trailer music = Epic music
		*Trance | electronic britain?
		*Trap | electronic? usa
		Tribal | old?
		Tribal house | electronic
		*Trip hop = Bristol sound | electronic britain
		*Tropical house | electronic
		Tropicália = Tropicalismo | rock? latin
		Trot = Teuroteu | old
		Turntablism = *Scratching | electronic? usa
		*Twee pop = Twee | rock? britain
		Twelve-bar blues | usa old
		*Twist | usa
		*Two-tone = *2 Tone | rock? latin? britain
		*UK drill | electronic? britain
		*UK garage = ~UKG | electronic britain
		UK hip-hop = *British hip-hop, *UK rap, British rap | britain
		Underground hip-hop = *Underground rap | usa
		*Urban = Urban contemporary | usa
		Vallenato | latin old
		*Vaporwave | electronic usa?
		Vaudeville | usa old
		*Video game music = *Game music, *Video game soundtrack | electronic? old?
		*Viking metal | rock
		Visual kei | rock
		Vocal | old
		*Vocal jazz = Jazz singing | usa old
		Vocaloid | electronic
		Volksmusik = *Oompah, German folk | old
		*Waltz = *Viennese waltz | old
		War song | old
		*Wedding music = *Wedding march, Wedding song | old
		West Coast hip-hop = *West Coast rap | usa
		West Coast jazz | usa
		Western swing | usa old
		Witch house | electronic usa
		Wizard rock = Wrock | rock usa
		Wonky | electronic britain?
		Work song = Field holler | usa? old
		*World music = Global music, Worldbeat | old?
		*Worship music = *Praise and worship, *Praise music, Worship song | usa? old?
		*Yacht rock | rock usa
		Yé-yé
		*Yodeling = *Yodelling, *Yodel | old
		Zarzuela | latin? old
		Zouk | latin
		Zydeco | usa old?
	`,
	filler: ["music", "song", "songs", "genre", "style"],
	wrong: [
		{ say: ["Guitar", "Drums", "Drum", "Violin", "Saxophone", "Trumpet", "Bass guitar", "Harp", "Flute", "Banjo", "Ukulele", "Accordion", "Keyboard", "Harmonica", "Strings", "Percussion"], why: "That's something you play music on. Name a kind of music." },
		{ say: ["The Beatles", "Taylor Swift", "Queen", "Beyoncé", "Elvis", "Elvis Presley", "Drake", "Eminem", "Adele", "BTS", "Coldplay", "Michael Jackson", "Madonna", "Ed Sheeran", "The Rolling Stones", "ABBA", "Metallica", "Nirvana", "Bob Marley", "U2", "Oasis", "Disney", "Hillsong"], why: "That's who makes the music. Name the kind they make." },
		{ say: ["Mozart", "Beethoven", "Bach", "Chopin", "Vivaldi", "Tchaikovsky", "Hans Zimmer"], why: "That's a composer. Name a kind of music." },
		{ say: ["Boy band", "Girl group", "Girl band", "Band", "Rock band", "Quartet", "Duet", "Solo"], why: "That's who plays, not what they play." },
		{ say: ["Song", "Songs", "Tune", "Album", "Single", "Track", "Melody", "Harmony", "Rhythm", "Lyrics", "Chorus", "Remix", "Cover", "Playlist", "Mixtape"], why: "Any kind of music can have that. Name a kind." },
		{ say: ["Singing", "Karaoke", "Whistling", "Humming", "Clapping", "Live music", "Concert", "Festival", "Busking", "DJ", "Radio", "Spotify", "Vinyl"], why: "That's a way to make or hear music, not a kind of it." },
		{ say: ["Slow music", "Fast music", "Sad music", "Happy music", "Loud music", "Quiet music", "Good music", "Bad music", "Upbeat", "Old music", "New music", "Background music", "Party music", "Workout music"], why: "Many kinds of music can be like that. Name one." },
		{ say: ["American", "British", "English", "French", "German", "Spanish", "Italian", "Chinese", "Japanese", "Korean", "Russian", "Mexican", "Brazilian", "Jamaican", "Turkish", "Asian", "European"], why: "That's where music comes from. Name a kind made there." },
		{ say: ["Ballroom dancing", "Tap dance", "Tap", "Line dancing", "Breakdancing", "Breakdance", "Street dance", "Moshing", "Morris dancing", "Macarena", "Hokey cokey", "Hokey pokey"], why: "That's a kind of dance, not a kind of music." },
		{ say: ["Podcast", "Audiobook", "Poetry", "Stand-up"], why: "That's something you hear, but it isn't music." },
		{ say: ["Eurovision", "Woodstock", "Glastonbury", "Coachella", "MTV"], why: "That's an event or a channel, not a kind of music." },
	],
});
