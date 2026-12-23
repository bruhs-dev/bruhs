import { list } from "../list.ts";

// "pair" is for dances done by two people together. Set dances, where couples form a larger group, are "pair?".
// "ballroom" is the ten international competition dances and the American Rhythm and Smooth ones. Dances that appear
// there only as extra events are "?". Where a dance grew up in more than one place, each place is "?".
export default list({
	id: "dances",
	one: "dance",
	source: [
		"https://en.wikipedia.org/wiki/List_of_dances",
		"https://en.wikipedia.org/wiki/List_of_ethnic,_regional,_and_folk_dances_by_origin",
		"https://en.wikipedia.org/wiki/List_of_national_dances",
		"https://en.wikipedia.org/wiki/Ballroom_dance",
		"https://en.wikipedia.org/wiki/Dance_crazes",
	],
	checked: "2026-12-22",
	facts: {
		pair: { ask: "dance for two people together", miss: "That one isn't a dance for two people together." },
		latin: { ask: "dance from Latin America or the Caribbean", miss: "That one isn't from Latin America or the Caribbean." },
		usa: { ask: "dance from the United States", miss: "That one isn't from the United States." },
		britain: { ask: "dance from Britain or Ireland", miss: "That one isn't from Britain or Ireland." },
		europe: { ask: "dance from Europe", miss: "That one isn't from Europe." },
		ballroom: { ask: "dance performed in ballroom competitions", miss: "That one isn't performed in ballroom competitions." },
	},
	names: `
		*Waltz = Slow waltz, English waltz | pair europe ballroom britain?
		*Viennese waltz | pair europe ballroom
		*Tango | pair latin ballroom
		*Foxtrot = Slow foxtrot | pair usa ballroom
		*Quickstep | pair ballroom britain? europe? usa?
		*Cha-cha = *Cha-cha-cha | pair latin ballroom
		*Samba | latin ballroom pair?
		*Rumba = Rhumba, Cuban rumba | pair latin ballroom
		*Paso doble | pair europe ballroom
		*Jive | pair usa ballroom
		*Bolero | pair ballroom latin? europe?
		*Mambo | pair latin ballroom
		*Salsa = Salsa dancing | pair latin usa? ballroom?
		*American Smooth | pair usa ballroom
		East Coast swing | pair usa ballroom
		West Coast swing | pair usa ballroom?
		Argentine tango | pair latin ballroom?
		*Merengue | pair latin ballroom?
		*Ballroom dance = *Ballroom dancing, Ballroom | pair ballroom? europe?
		*Latin dance = *Latin American dancing, Latin | pair? latin? ballroom?
		Peabody | pair usa ballroom?
		Finnish tango | pair europe
		Tango vals = Vals | pair latin
		Milonga | pair latin
		Peruvian waltz | pair latin

		*Bachata | pair latin
		*Lambada | pair latin
		*Conga = *Conga line | latin
		*Limbo = *Limbo dancing | latin
		*Cumbia | latin pair?
		*Reggaeton = Perreo | latin pair?
		*Zumba | latin?
		*Capoeira | latin pair?
		Danzón | pair latin
		Son | pair latin
		Guaracha | latin pair?
		Pachanga | latin pair?
		Rueda de casino = Casino, Salsa rueda, Cuban salsa | latin pair?
		Guaguancó | pair latin
		Yambú | pair latin
		Columbia | latin
		Mozambique | latin
		Timba | latin pair?
		Bomba | latin
		Plena | latin
		Punta | latin
		Forró | pair latin
		Zouk = Brazilian zouk | pair latin
		Samba de gafieira | pair latin
		Samba reggae | latin
		Maxixe | pair latin
		Bossa nova | latin pair?
		Frevo | latin
		Carimbó | latin
		Lundu | latin
		Maculelê | latin
		Xaxado | latin
		Xote | pair latin
		Axé | latin
		Passinho | latin
		Pagode | latin
		Cueca | pair latin
		Zamba | pair latin
		Chacarera | pair latin
		Gato | pair latin
		Malambo | latin
		Chamamé | pair latin
		Cuarteto | latin pair?
		Candombe | latin
		Carnavalito | latin
		Marinera | pair latin
		Tondero | pair latin
		Zamacueca | pair latin
		Festejo | latin
		Huayno | latin
		Huaylarsh | latin
		Scissors dance | latin
		Diablada | latin
		Morenada | latin
		Caporales | latin
		Tinku | latin
		Tobas | latin
		Saya | latin
		Pasillo | pair latin
		Sanjuanito | latin
		Joropo | pair latin
		Vallenato | pair latin
		Porro | pair latin
		Mapalé | latin
		Champeta | latin
		Tamborito | latin
		*Mexican hat dance = Jarabe tapatío, Jarabe | latin pair
		La Bamba | latin
		Huapango | latin pair?
		Jarana | latin
		La Raspa | latin
		Quebradita | pair latin
		Duranguense | pair latin? usa?
		Norteño | pair latin
		Danza de los Voladores = Voladores | latin
		Danza de los Viejitos = Dance of the old men | latin
		Matachines | latin?
		Concheros | latin
		Palo de Mayo | latin
		Calypso | latin
		Soca | latin
		Whining = Wining, Winding | latin
		Ska | latin
		*Skanking = Skank | latin? britain? europe?
		Dancehall | latin
		Dutty Wine | latin
		Daggering | latin pair?
		Butterfly | latin?
		Bogle | latin
		Beguine | pair latin
		Compas = Kompa, Konpa | pair latin
		Méringue | latin pair?
		Bélé | latin
		Tumba francesa | latin
		Murga | latin
		Rara | latin
		Mento | latin
		Danza | latin pair
		Carioca | usa? latin? pair?
		Kumina | latin

		*Ballet = Classical ballet, Ballet dancing | europe
		Pas de deux | pair europe
		*Tap dance = *Tap dancing, *Tap | usa
		*Jazz dance = Jazz | usa
		*Modern dance | usa? europe?
		*Contemporary dance = Contemporary
		Lyrical dance = Lyrical | usa
		*Interpretive dance
		Acro dance = Acrobatic dance
		*Pole dance = *Pole dancing
		*Lap dance = Lap dancing
		*Striptease
		*Burlesque
		Fan dance
		Table dance = Table dancing
		*Ice dance = *Ice dancing | pair
		Formation dance = Formation dancing
		Sequence dance = Sequence dancing | pair? britain? europe?
		Old-time dance | pair?
		*Slow dance | pair
		Dirty dancing | pair
		Grinding = Freak dancing, Freaking | pair usa?
		*Folk dance = *Folk dancing
		Circle dance
		Freestyle = Freestyle dance, Freestyling
		Dad dancing
		Stiletto dance
		Go-go dancing = Go-go
		Aerial dance
		Musical theater dance = Musical theatre dance
		Wheelchair dance
		Silent disco

		*Hip-hop = Hip-hop dance | usa
		*Street dance | usa
		*Breakdance = *Breakdancing, *Breaking, B-boying | usa
		*Popping = Pop and lock, Popping and locking | usa
		Locking | usa
		Krumping = Krump | usa
		Clowning | usa
		House dance = House | usa
		*Vogue = *Voguing | usa
		Waacking = Whacking, Punking | usa
		Tutting | usa
		Turfing | usa
		Jookin | usa
		Lite Feet = Getting lite | usa
		Bone breaking = Flexing | usa
		Boogaloo | usa
		Uprock | usa
		Animation dance = Animation
		*Robot = Robot dance | usa
		*Moonwalk | usa
		*Worm = Caterpillar | usa?
		Headspin | usa?
		Windmill | usa?
		*Running Man | usa
		Roger Rabbit | usa
		Cabbage Patch | usa
		*Twerk = *Twerking | usa
		Bounce | usa
		Crip Walk = C-Walk | usa
		Harlem Shake | usa
		Chicken Noodle Soup | usa
		Soulja Boy = Crank That, Superman | usa
		Jerk = Jerkin', Jerking | usa
		Reject | usa
		Cat Daddy | usa
		Dougie = Teach Me How to Dougie | usa
		Stanky Legg | usa
		Wobble | usa
		*Cupid Shuffle | usa
		*Cha Cha Slide | usa
		*Electric Slide = Electric Boogie | usa
		Tootsie Roll | usa
		Casper slide | usa
		Da Butt | usa
		Humpty Dance | usa
		*Hammer Time = Hammer dance, Typewriter | usa
		*Carlton = Carlton dance | usa
		Urkel dance = Urkel | usa
		Kid 'n Play | usa pair?
		Bankhead Bounce | usa
		Toosie Slide | usa
		Walk It Out | usa
		Lean wit It, Rock wit It | usa
		Shoulder Lean | usa
		Snap dance | usa
		Single Ladies | usa
		Hoedown Throwdown | usa
		Nae Nae | usa
		Whip | usa
		Watch Me = Whip/Nae Nae | usa
		Milly Rock | usa
		Shmoney dance | usa
		Hit the Quan | usa
		Juju on That Beat | usa
		*Dab = *Dabbing | usa
		*Floss = *Flossing, Backpack Kid dance | usa
		Orange Justice | usa
		Take the L | usa?
		Shoot = Hype | usa
		Renegade | usa
		Savage | usa
		Say So | usa
		Griddy | usa
		Hot to Go | usa
		Apple dance = Apple | usa?
		Trump dance | usa
		Woah | usa
		Kiki challenge = In My Feelings
		Mannequin Challenge
		Skibidi
		*Gangnam Style = Horse dance
		K-pop dance = K-pop
		Rasputin
		Jerusalema
		Wednesday dance

		*Swing = *Swing dancing, Swing dance | pair usa
		*Lindy hop | pair usa
		*Jitterbug | pair usa
		*Charleston | usa pair?
		*Boogie-woogie | pair usa? europe?
		*Rock and roll = Rock 'n' roll | pair usa
		Acrobatic rock and roll | pair europe
		Balboa | pair usa
		Bal-swing | pair usa
		Shag = Carolina shag | pair usa
		Collegiate shag | pair usa
		St. Louis shag | pair usa
		Black Bottom | usa
		Big Apple | usa
		*Cakewalk | usa pair?
		Turkey Trot | pair usa
		Grizzly Bear | pair usa
		Bunny Hug | pair usa
		Bunny Hop | usa
		Buzzard Lope | usa
		Eagle Rock | usa
		Ballin' the Jack | usa
		Camel Walk | usa
		Castle Walk | pair usa
		Texas Tommy | pair usa
		Breakaway | pair usa
		One-step | pair usa
		*Two-step = Texas two-step, Country two-step | pair usa
		Nightclub two-step | pair usa
		Boston | pair usa
		Hesitation waltz | pair usa
		Suzie Q | usa
		Truckin' | usa
		Shorty George | usa
		Shim Sham = Shim sham shimmy | usa
		*Shimmy | usa?
		Hootchy-kootchy | usa
		Soft shoe | usa
		Sand dance | usa? britain? europe?
		Buck and wing = Buck dance | usa
		Juba dance = Hambone | usa
		Ring shout | usa
		Slow drag | pair usa
		Blues dance = Blues dancing, Blues | pair usa
		Fusion dance = Fusion | pair
		Ceroc = LeRoc, Modern jive, French jive | pair britain? europe
		Skip jive | britain europe
		Northern soul = Northern soul dancing | britain europe
		Bugg | pair europe
		Discofox | pair europe
		*Disco = Disco dancing | usa
		*Hustle = Latin hustle, New York hustle | usa pair? ballroom?
		Bump | usa pair
		Bus Stop | usa
		*Y.M.C.A. | usa
		Night Fever | usa? europe?
		*Twist | usa
		Peppermint Twist | usa
		*Mashed Potato | usa
		Watusi | usa
		Frug | usa
		Swim | usa
		Monkey | usa
		Pony | usa
		Funky Chicken | usa
		Hully Gully | usa
		Madison | usa
		Stroll | usa
		Hitch Hike | usa
		*Locomotion | usa
		Shake | usa? britain? europe?
		Hand Jive = Willie and the Hand Jive | usa? britain? europe?
		Philly Dog = Dog | usa
		Funky Broadway | usa
		Popeye | usa
		Mouse | usa
		Batusi | usa
		*Monster Mash | usa
		Popcorn = Mother Popcorn | usa
		Tighten Up | usa
		Good Foot | usa
		Freddie | britain europe
		Nutbush = Nutbush City Limits
		Bird = Birdland | usa
		Penguin | usa
		Pee-wee Herman | usa
		Smurf | usa
		Sprinkler | usa?
		Lawnmower
		Shopping cart
		Fishing pole
		Pogo = Pogoing | britain europe
		*Moshing = Mosh, Slam dancing, Slamdance | usa
		Hardcore dancing = Two-stepping | usa
		*Headbanging
		Air guitar
		*Line dance = *Line dancing | usa
		*Square dance = *Square dancing | usa pair? britain? europe?
		Contra dance | usa? pair? britain? europe?
		*Barn dance | britain? europe? usa? pair?
		*Hoedown | usa
		Virginia reel | usa? britain? europe? pair?
		Round dance | usa? pair?
		Clogging | usa? britain? europe?
		Flatfooting = Flatfoot | usa
		*Cotton-Eyed Joe | usa
		Achy Breaky = *Achy Breaky Heart | usa
		Boot Scootin' Boogie = Boot scoot | usa
		Tush Push | usa
		Watermelon Crawl | usa
		Slappin' Leather | usa
		Cowboy Boogie | usa
		Western swing = Country swing | pair usa
		Cajun dance = Cajun jitterbug, Cajun waltz, Cajun two-step | usa pair
		Zydeco | pair usa
		Schottische | pair europe
		Salty Dog Rag | usa pair?
		Stepping = Step show | usa
		Chicago stepping = Steppin' | usa pair
		Sun Dance | usa?
		Ghost Dance | usa
		*Rain dance | usa?
		War dance
		Snake dance | usa?
		Hoop dance | usa?
		Stomp dance | usa
		Grass dance | usa?
		Jingle dress dance = Jingle dance | usa?
		Powwow | usa?
		Buffalo dance | usa
		Hula hoop dance = Hooping
		*Hula = *Hula dancing | usa?

		*Macarena | europe?
		*Chicken Dance = *Birdie Song, Bird dance, Birdie dance | europe
		*Hokey Pokey = *Hokey Cokey | britain? europe? usa?
		*Time Warp | britain europe
		*Thriller | usa
		Agadoo | britain? europe
		Ketchup Song = Asereje, Las Ketchup | europe
		Saturday Night = Whigfield dance | europe
		Tragedy | britain europe
		Oops Up Side Your Head = Rowing boat dance, Rowboat dance | britain? europe?
		Music Man | britain? europe?
		Fast Food Song | britain? europe?
		Lambeth Walk | britain europe
		Knees Up Mother Brown = Knees up | britain europe
		Heads, Shoulders, Knees and Toes
		Baby Shark
		Walk Like an Egyptian | usa
		Vossi Bop | britain europe
		Caramelldansen | europe
		Algorithm March
		Melbourne Shuffle = *Shuffling, Shuffle dance, Shuffle
		Tecktonik = Electro dance | europe
		Jumpstyle | europe
		Hakken = Gabber | europe
		Hardstyle | europe
		Cutting shapes | europe?
		Raving = Rave dancing
		Big fish, little fish, cardboard box | britain europe
		Glowsticking
		Liquid dance = Liquiding | usa

		*Morris dance = *Morris dancing | britain europe
		Border Morris | britain europe
		Molly dance = Molly dancing | britain europe
		*Maypole dance = *Maypole dancing | europe britain?
		*Sword dance | britain? europe?
		Long sword dance | britain europe
		Rapper sword = Rapper dance | britain europe
		*Clog dance = *Clog dancing | europe britain?
		*Country dance = *Country dancing, English country dance | britain europe pair?
		Playford dance = Playford | britain europe pair?
		Horn dance = Abbots Bromley Horn Dance | britain europe
		Furry Dance = Floral Dance | britain europe
		Broom dance | britain? europe?
		*Jig | britain europe
		Slip jig | britain europe
		Double jig | britain europe
		*Reel | britain europe
		*Hornpipe = *Sailor's hornpipe | britain europe
		*Highland fling = Fling | britain europe
		*Highland dance = *Highland dancing | britain europe
		*Scottish country dance = *Scottish country dancing, Scottish dancing | britain europe pair?
		*Ceilidh = Céilí, Ceilidh dancing | britain europe pair?
		*Irish dance = *Irish dancing, Irish step dance, Irish stepdancing | britain europe
		Step dance = Step dancing | britain? europe?
		Sean-nós | britain europe
		Set dance = Set dancing | britain europe pair?
		Strathspey | britain europe pair?
		Gay Gordons | pair britain europe
		Dashing White Sergeant | britain europe
		Strip the Willow | britain europe pair?
		Eightsome Reel | britain europe
		Duke of Perth | britain europe
		Flying Scotsman | britain europe
		St Bernard's Waltz | pair britain europe
		Canadian Barn Dance | pair britain? europe?
		Military Two-step | pair britain europe
		Pride of Erin | pair britain? europe?
		Veleta | pair britain europe
		Sir Roger de Coverley = Roger de Coverley | britain europe
		Siege of Ennis | britain europe
		Walls of Limerick | britain europe
		Haymakers' Jig | britain europe
		Orcadian Strip the Willow | britain europe
		Postie's Jig | britain europe
		Seann triubhas | britain europe
		Ghillie Callum | britain europe
		Twmpath | britain europe
		Hop-tu-Naa | britain? europe
		Dirk dance | britain europe
		Stave dance | britain europe
		Reel of the 51st = Reel of the 51st Division | britain europe
		Petronella | britain europe
		Hamilton House | britain europe
		Welsh folk dance = Welsh dancing | britain europe
		Broadsword dance | britain europe
		Écossaise | europe pair? britain?

		*Flamenco | europe
		*Polka | pair europe
		*Can-can = French cancan | europe
		*Tarantella | europe pair?
		*Minuet | pair europe
		*Fandango | pair europe
		*Mazurka | pair europe
		*Cossack dance = *Cossack dancing, Kazatsky | europe
		*Gavotte | europe pair?
		*Quadrille | europe pair?
		*Cotillion | europe pair?
		Polonaise | pair europe
		Galop | pair europe
		Galliard | europe pair?
		Pavane | pair europe
		Volta | pair europe
		Allemande | pair europe
		Courante | pair europe
		Sarabande = Saraband | europe? latin?
		Gigue | europe
		Bourrée | europe pair?
		Branle = Bransle | europe
		Farandole | europe
		Rigaudon = Rigadoon | europe pair?
		Passepied | europe
		Loure | europe
		Musette | europe
		Chaconne | europe? latin?
		Passacaglia | europe
		Basse danse | pair europe
		Estampie | europe
		Saltarello | europe
		Tourdion | pair europe
		Canary = Canaries | pair europe
		Lancers = Les Lanciers | europe pair?
		Carole | europe
		Redowa | pair europe
		Polka mazurka | pair europe
		Varsovienne = Varsoviana | pair europe
		Furiant | europe pair?
		Sousedská | pair europe
		Skočná | europe
		Bergamask | europe
		Siciliana | europe
		Pizzica | europe
		Furlana | pair europe
		Monferrina | europe pair?
		Liscio | pair europe
		Java | pair europe
		Bal-musette | pair europe
		Apache dance = Apache | pair europe
		Zwiefacher | pair europe
		Ländler | pair europe
		*Schuhplattler = Slap dance, Shoe slapping | europe
		Csárdás = Czardas | pair europe
		Verbunkos | europe
		*Hora | europe
		Sârba | europe
		Căluș | europe
		Kolo | europe
		Horo | europe
		Pravo | europe
		Rachenitsa | europe
		Kopanitsa | europe
		Oro | europe
		Čoček | europe
		Moreška = Moresca | europe
		Linđo | europe pair?
		Hopak = Gopak | europe
		Trepak = Tropak | europe
		Kozachok | europe pair?
		Kolomyjka | europe
		Barynya | europe
		Kamarinskaya | europe
		Khorovod | europe
		Troika | europe
		Yablochko | europe
		Lezginka | europe? pair?
		Kochari
		Tamzara
		Krakowiak | pair europe
		Oberek | pair europe
		Kujawiak | pair europe
		Mazur | pair europe
		Polska | pair europe
		Hambo | pair europe
		Halling | europe
		Springar | pair europe
		Pols | pair europe
		Gammaldans | pair europe
		Humppa | pair europe
		Jenkka | pair europe
		Letkajenkka = Letkiss, Letkis | europe
		Faroese chain dance = Chain dance | europe
		*Sirtaki = *Zorba, Zorba's dance, *Greek dancing | europe
		Syrtos | europe
		Kalamatianos | europe
		Hasapiko | europe
		Hasaposerviko | europe
		Zeibekiko | europe
		Tsifteteli | europe
		Tsamiko | europe
		Pentozali | europe
		Sousta | europe
		Ikariotikos | europe
		Sardana | europe
		Jota | europe pair?
		Sevillanas | pair europe
		Seguidilla | pair europe
		Bulería = Bulerías | europe
		Farruca | europe
		Alegrías | europe
		Soleá | europe
		Zapateado | europe? latin?
		Cachucha | europe
		Malagueña | europe
		Muiñeira | europe
		Aurresku | europe
		Zambra | europe
		Habanera | latin? europe? pair?
		Vira | europe pair?
		Corridinho | pair europe
		Malhão | europe
		Chula | europe pair?
		Breton dance | europe
		Tambourin | europe
		Arkan | europe
		An dro | europe
		Fest-noz | europe

		*Belly dance = *Belly dancing, Raqs sharqi
		Dabke
		Baladi
		Khaleegy
		Tanoura
		Halay
		Horon
		Zeybek
		Kolbasti
		Karsilama = Karsilamas | pair? europe?
		*Whirling dervish = Sufi whirling, Whirling
		Israeli folk dance = Israeli folk dancing
		Mayim Mayim
		Attan
		Khattak dance
		Persian dance
		Bandari
		*Dance of the Seven Veils = Veil dance
		Candle dance
		*Bhangra
		*Bollywood = *Bollywood dancing
		Bharatanatyam
		Kathak
		Kathakali
		Odissi
		Kuchipudi
		Manipuri
		Mohiniyattam
		Sattriya
		Yakshagana
		Garba
		Dandiya = Dandiya raas, Raas, Stick dance
		Giddha
		Ghoomar
		Kalbelia
		Lavani
		Bihu
		Chhau
		Cheraw = Bamboo dance
		Jhumar
		Luddi
		Karakattam
		Koli dance = Koli
		Naatu Naatu
		Kandyan dance
		*Lion dance
		*Dragon dance
		Ribbon dance
		Yangge
		Yingge
		Water sleeve dance
		Butoh
		Bon Odori
		Nihon buyo = Buyo
		Yosakoi
		Sōran Bushi
		Para Para
		Awa Odori
		Eisa
		Kagura
		Buchaechum
		Ganggangsullae
		Tinikling
		Cariñosa | pair
		Pandanggo | pair
		Itik-itik
		Singkil
		Maglalatik
		Budots
		Legong
		Barong
		Kecak
		Pendet
		Joged
		Cakalele
		Janger
		Baris
		Saman
		Topeng
		Jaipongan
		Gandrung
		Reog
		Serimpi
		Joget
		Zapin
		Poco-poco
		Apsara dance = Apsara
		Ramvong
		Khon
		*Haka
		Poi
		Siva
		Sāsā
		Siva Tau
		Tamure
		Ōteʻa = Tahitian dance, Ori Tahiti
		Meke
		Taualuga
		Fire dance = Fire knife dance, Fire dancing
		Corroboree
		New Vogue | pair

		Gumboot dance = Gumboots
		Kizomba | pair
		Semba | pair
		Funaná | pair
		Morna | pair
		Coladeira | pair
		Tarraxinha | pair
		Kuduro
		Azonto
		Amapiano
		Pantsula
		Kwaito
		Kwassa kwassa
		Soukous
		Ndombolo
		Coupé-décalé
		Mapouka
		Zouglou
		Makossa
		Bikutsi
		Highlife
		Afrobeats
		Shaku Shaku
		Zanku = Legwork
		Gwara Gwara
		Vosho
		Eskista
		Indlamu = Zulu dance
		Toyi-toyi
		Adumu = Maasai jumping dance, Jumping dance
		Agbadza
		Adowa
		Kpanlogo
		Sabar
		Sokkie | pair
		Reed dance = Umhlanga
		Coffin dance
	`,
	wrong: [
		{ say: ["Riverdance", "River dance"], why: "Riverdance is a show. The dance in it is Irish dancing." },
		{ say: ["Swan Lake", "The Nutcracker", "Nutcracker", "Giselle", "Sleeping Beauty"], why: "That's one ballet, not a kind of dance." },
		{ say: ["Strictly Come Dancing", "Strictly", "Dancing with the Stars", "So You Think You Can Dance"], why: "That's a TV show." },
		{ say: ["Footloose", "Flashdance", "Saturday Night Fever", "Grease", "Step Up", "Billy Elliot"], why: "That's a film, not a dance." },
		{ say: ["Pirouette", "Plié", "Arabesque", "Splits", "The splits", "Jeté", "Relevé", "Box step", "Grapevine", "Do-si-do", "Jazz hands"], why: "That's a step or a move, not a dance." },
		{ say: ["Gymnastics", "Cheerleading", "Aerobics", "Yoga", "Figure skating", "Ice skating", "Karate"], why: "That's not a dance." },
		{ say: ["Techno", "Opera", "Heavy metal", "Trance", "Dubstep", "Reggae", "Rap", "Country music", "Classical"], why: "That's a kind of music, not a dance." },
		{ say: ["Social dance", "Partner dance", "Tribal dance", "TikTok dance", "Traditional dance", "National dance"], why: "That's a whole group of dances. Name one." },
		{ say: ["Prom", "Disco ball", "Ball", "Nightclub", "Tea dance", "School dance"], why: "That's a party, not a dance you do." },
	],
	filler: ["dance", "dancing"],
});
