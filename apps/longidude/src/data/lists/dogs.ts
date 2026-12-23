import { list } from "../list.ts";

export default list({
	id: "dogs",
	one: "dog breed",
	source: [
		"https://en.wikipedia.org/wiki/Category:Scent_hounds",
		"https://en.wikipedia.org/wiki/Category:Sighthounds",
		"https://en.wikipedia.org/wiki/Category:Herding_dogs",
		"https://en.wikipedia.org/wiki/Category:Toy_dogs",
		"https://en.wikipedia.org/wiki/Category:Terriers",
		"https://en.wikipedia.org/wiki/Category:FCI_breeds",
		"https://en.wikipedia.org/wiki/List_of_dog_breeds",
		"https://en.wikipedia.org/wiki/List_of_dog_breeds_originating_from_England",
		"https://en.wikipedia.org/wiki/List_of_dog_breeds_originating_from_Scotland",
		"https://en.wikipedia.org/wiki/Category:Dog_breeds_originating_in_Germany",
	],
	checked: "2026-12-22",
	facts: {
		hound: { ask: "dog breed that is a hound", miss: "That one isn't a hound." },
		terrier: { ask: "dog breed that is a terrier", miss: "That one isn't a terrier." },
		herding: { ask: "dog breed that is a herding dog", miss: "That one isn't a herding dog." },
		toy: { ask: "dog breed that is a toy dog", miss: "That one isn't a toy dog." },
		germany: { ask: "dog breed from Germany", miss: "That one isn't from Germany." },
		britain: { ask: "dog breed from Britain", miss: "That one isn't from Britain." },
	},
	names: `
		Affenpinscher | toy germany
		Afghan Hound = Afghan | hound
		Africanis
		Aidi = Atlas Mountain Dog
		Airedale Terrier = *Airedale | terrier britain
		Akbash = Akbash Dog
		Akita = Akita Inu, Japanese Akita, American Akita
		Alano Español
		Alapaha Blue Blood Bulldog
		Alaskan Husky
		Alaskan Klee Kai = Klee Kai
		Alaskan Malamute = *Malamute
		Alpine Dachsbracke | hound
		American Bulldog
		American Bully = Bully XL, XL Bully | terrier?
		American Cocker Spaniel = American Cocker
		American English Coonhound = English Coonhound, Redtick Coonhound | hound
		American Eskimo Dog = Eskie, American Eskimo | germany?
		American Foxhound | hound
		American Hairless Terrier | terrier
		American Leopard Hound | hound
		American Pit Bull Terrier = *Pit Bull, *Pit Bull Terrier, Pitty, Pittie | terrier
		American Staffordshire Terrier = AmStaff, American Staffy | terrier
		American Water Spaniel
		Anatolian Shepherd = Anatolian Shepherd Dog | herding?
		Andalusian Terrier | terrier
		Appenzeller Sennenhund = Appenzeller, Appenzeller Mountain Dog | herding?
		Ariégeois | hound
		Artois Hound | hound
		Australian Cattle Dog = Blue Heeler, Red Heeler, Queensland Heeler, Cattle Dog, Heeler | herding
		Australian Kelpie = Kelpie, Working Kelpie | herding
		*Australian Shepherd = *Aussie, Aussie Shepherd | herding
		Australian Silky Terrier = Silky Terrier | terrier toy
		Australian Stumpy Tail Cattle Dog = Stumpy Tail Cattle Dog | herding
		Australian Terrier | terrier
		Austrian Black and Tan Hound | hound
		Azawakh | hound
		Barbet = French Water Dog
		Basenji | hound?
		Basset Artésien Normand | hound
		Basset Bleu de Gascogne | hound
		Basset Fauve de Bretagne = Fawn Brittany Basset | hound
		*Basset Hound = *Basset | hound britain?
		Bavarian Mountain Hound = Bavarian Mountain Scent Hound | hound germany
		*Beagle | hound britain
		Beagle-Harrier | hound
		Bearded Collie = Beardie | herding britain
		Beauceron = Berger de Beauce | herding
		Bedlington Terrier = Bedlington | terrier britain
		Belgian Laekenois = Laekenois | herding
		Belgian Malinois = *Malinois | herding
		Belgian Shepherd = Belgian Sheepdog, Groenendael | herding
		Belgian Tervuren = Tervuren | herding
		Bergamasco = Bergamasco Sheepdog, Bergamasco Shepherd | herding
		Berger Picard = Picardy Shepherd | herding
		Bernese Mountain Dog = *Bernese, Berner
		*Bichon Frise = Bichon | toy?
		Biewer Terrier = Biewer Yorkie | terrier toy germany
		Billy | hound
		Black and Tan Coonhound | hound
		Black Mouth Cur | hound? herding?
		Black Norwegian Elkhound | hound
		Black Russian Terrier = Russian Black Terrier | terrier?
		*Bloodhound = St Hubert Hound | hound britain?
		Blue Picardy Spaniel
		Bluetick Coonhound = Bluetick | hound
		Boerboel = South African Mastiff
		Bohemian Shepherd = Chodsky Pes | herding
		Bolognese = Bolognese Dog, Bichon Bolognese | toy
		Bolonka = Russian Tsvetnaya Bolonka, Tsvetnaya Bolonka | toy
		*Border Collie | herding britain
		Border Terrier | terrier britain
		Borzoi = Russian Wolfhound | hound
		*Boston Terrier | terrier? toy?
		Bouvier des Ardennes | herding
		Bouvier des Flandres = Bouvier | herding
		*Boxer | germany
		Boykin Spaniel
		Bracco Italiano = Italian Pointer
		Braque d'Auvergne
		Braque du Bourbonnais
		Braque Français
		Braque Saint-Germain
		Brazilian Terrier | terrier
		Briard | herding
		Brittany = Brittany Spaniel
		Broholmer
		Brussels Griffon = Griffon Bruxellois, Petit Brabançon, Belgian Griffon | toy
		*Bull Terrier = English Bull Terrier | terrier britain
		*Bulldog = *English Bulldog, *British Bulldog | britain
		Bullmastiff | britain
		Bully Kutta = Pakistani Mastiff
		Burgos Pointer
		Ca de Bou = Majorca Mastiff
		Cairn Terrier = Cairn | terrier britain
		Canaan Dog | herding
		Canadian Eskimo Dog
		Cane Corso = Italian Mastiff
		Caravan Hound = Mudhol Hound | hound?
		Cardigan Welsh Corgi = Cardigan Corgi, Cardigan | herding britain
		Carolina Dog | hound?
		Catahoula Leopard Dog = Catahoula, Catahoula Cur, Louisiana Catahoula Leopard Dog | herding?
		Catalan Sheepdog | herding
		Caucasian Shepherd = Caucasian Shepherd Dog, Caucasian Ovcharka | herding?
		*Cavalier King Charles Spaniel = *King Charles Cavalier, Cavalier, Cavalier King Charles, Cavalier Spaniel | toy britain
		Central Asian Shepherd Dog = Central Asian Shepherd, Alabai | herding?
		Cesky Terrier = Czech Terrier, Bohemian Terrier | terrier
		Chesapeake Bay Retriever = Chessie
		*Chihuahua | toy
		Chilean Terrier | terrier
		Chinese Crested = Chinese Crested Dog | toy
		Chinook
		*Chow Chow = *Chow
		Cimarrón Uruguayo
		Cirneco dell'Etna | hound
		Clumber Spaniel = Clumber | britain
		*Cocker Spaniel = Cocker | britain?
		*Corgi = Welsh Corgi | herding britain
		Coton de Tulear = Coton | toy?
		Croatian Sheepdog | herding
		Curly-Coated Retriever | britain
		Czechoslovakian Wolfdog = Czechoslovakian Vlcak | herding?
		*Dachshund = *Sausage Dog, *Wiener Dog, Weiner Dog, Doxie, Teckel | hound germany
		*Dalmatian | hound?
		Dandie Dinmont Terrier = Dandie Dinmont | terrier britain
		Danish Pointer = Old Danish Pointer
		Danish-Swedish Farmdog
		*Doberman = *Doberman Pinscher, Dobermann, Dobie | germany
		Dogo Argentino = Argentine Dogo, Argentinian Mastiff
		Dogue de Bordeaux = French Mastiff, Bordeaux Mastiff
		Drentsche Patrijshond = Dutch Partridge Dog
		Drever | hound
		Dunker | hound
		Dutch Schapendoes = Schapendoes | herding
		Dutch Shepherd | herding
		East European Shepherd | herding?
		East Siberian Laika
		English Cocker Spaniel = English Cocker, Working Cocker Spaniel, Working Cocker | britain
		English Foxhound = *Foxhound | hound britain
		English Setter | britain
		English Shepherd | herding
		English Springer Spaniel = *Springer Spaniel, Springer, English Springer | britain
		English Toy Terrier = Toy Manchester Terrier | terrier britain toy
		Entlebucher Mountain Dog = Entlebucher | herding
		Estonian Hound | hound
		Estrela Mountain Dog | herding?
		Eurasier | germany
		Fell Terrier | terrier britain
		Field Spaniel | britain
		Fila Brasileiro = Brazilian Mastiff
		Finnish Hound | hound
		Finnish Lapphund | herding
		Finnish Spitz | hound?
		Flat-Coated Retriever | britain
		*Fox Terrier | terrier britain
		*French Bulldog = *Frenchie | toy?
		French Spaniel
		Galgo Español = Spanish Greyhound, Galgo | hound
		German Hound = Deutsche Bracke | germany hound
		German Longhaired Pointer | germany
		German Pinscher | germany
		German Roughhaired Pointer | germany
		*German Shepherd = German Shepherd Dog, *Alsatian, ~GSD | herding germany
		German Shorthaired Pointer = ~GSP | germany
		German Spaniel = Deutscher Wachtelhund | germany
		German Spitz | germany
		German Wirehaired Pointer | germany
		Giant Schnauzer | germany
		Glen of Imaal Terrier | terrier
		*Golden Retriever = Golden | britain
		Gordon Setter | britain
		Grand Basset Griffon Vendéen | hound
		Grand Bleu de Gascogne | hound
		*Great Dane = German Mastiff | germany
		Great Pyrenees = Pyrenean Mountain Dog | herding?
		Greater Swiss Mountain Dog = Swissy
		Greek Harehound | hound
		Greenland Dog
		*Greyhound = English Greyhound | hound britain
		Griffon Fauve de Bretagne | hound
		Hamiltonstövare = Hamilton Hound | hound
		Hanover Hound = Hanoverian Scenthound, Hanoverian Hound | hound germany
		Harrier | hound britain
		Havanese = Havanese Bichon | toy
		Hokkaido
		Hovawart | germany
		Hungarian Greyhound = Magyar Agár | hound
		Huntaway = New Zealand Huntaway | herding
		Ibizan Hound = Podenco Ibicenco | hound
		Icelandic Sheepdog | herding
		Indian Pariah Dog = Pariah Dog, Desi Dog, Indie Dog
		Irish Red and White Setter
		Irish Setter = *Red Setter
		Irish Terrier | terrier
		Irish Water Spaniel
		Irish Wolfhound = *Wolfhound | hound
		Istrian Shorthaired Hound | hound
		Italian Greyhound = Iggy | toy hound?
		*Jack Russell Terrier = *Jack Russell | terrier britain
		Jagdterrier = German Hunt Terrier, German Hunting Terrier | terrier germany
		Jämthund = Swedish Elkhound | hound?
		Japanese Chin = Japanese Spaniel | toy
		Japanese Spitz
		Japanese Terrier = Nihon Terrier | terrier
		Jindo = Korean Jindo
		Kai Ken
		Kangal = Kangal Shepherd Dog, Kangal Dog, Turkish Kangal | herding?
		Karelian Bear Dog
		Karst Shepherd | herding?
		Keeshond = Dutch Barge Dog | germany?
		Kerry Blue Terrier = Kerry Blue | terrier
		King Charles Spaniel = English Toy Spaniel | toy britain
		King Shepherd | herding?
		Kintamani
		Kishu Ken = Kishu
		Kokoni | toy?
		Kombai | hound?
		Komondor | herding?
		Kooikerhondje = Nederlandse Kooikerhondje, Kooiker
		Koolie = Australian Koolie | herding
		Kromfohrländer | germany
		Kunming Wolfdog
		Kuvasz | herding?
		*Labrador = *Labrador Retriever, *Lab | britain?
		Lagotto Romagnolo = Lagotto, Romagna Water Dog
		Lakeland Terrier = Lakeland | terrier britain
		Lancashire Heeler | herding britain
		Landseer | germany?
		Lapponian Herder | herding
		Large Münsterländer | germany
		Leonberger | germany
		Lhasa Apso = Lhasa | toy?
		Löwchen = Little Lion Dog | toy? germany?
		Lucas Terrier | terrier britain
		*Maltese = Maltese Terrier, Maltese Dog | toy
		Manchester Terrier = Black and Tan Terrier | terrier britain toy?
		Maremma Sheepdog = Maremma | herding?
		*Mastiff = English Mastiff, Old English Mastiff | britain
		McNab = McNab Shepherd | herding
		Miniature American Shepherd = Miniature Australian Shepherd, Mini Aussie, Mini Australian Shepherd | herding
		Miniature Bull Terrier = Mini Bull Terrier | terrier britain
		Miniature Dachshund = Mini Dachshund | hound germany
		Miniature Fox Terrier = Mini Foxie | terrier
		Miniature Pinscher = Min Pin | toy germany
		Miniature Poodle = Mini Poodle | germany?
		Miniature Schnauzer = Mini Schnauzer | germany terrier?
		Moscow Watchdog
		Mountain Cur | hound?
		Mudi | herding
		Neapolitan Mastiff
		New Guinea Singing Dog = Singing Dog
		*Newfoundland = Newfie, Newfoundland Dog
		Norfolk Terrier = Norfolk | terrier britain
		Norrbottenspets | hound?
		Northern Inuit Dog = Northern Inuit | britain
		Norwegian Buhund | herding
		Norwegian Elkhound = Elkhound | hound
		Norwegian Lundehund = Lundehund
		Norwich Terrier = Norwich | terrier britain
		Nova Scotia Duck Tolling Retriever = Duck Tolling Retriever, Duck Toller, Toller
		*Old English Sheepdog = Bobtail | herding britain
		Olde English Bulldogge = Old English Bulldog
		Otterhound | hound britain
		Papillon = Continental Toy Spaniel | toy
		Parson Russell Terrier = Parson Jack Russell Terrier, Parson Russell | terrier britain
		Patterdale Terrier = Patterdale | terrier britain
		*Pekingese = Peke, Pekinese | toy
		Pembroke Welsh Corgi = Pembroke Corgi, Pembroke | herding britain
		Peruvian Inca Orchid = Peruvian Hairless Dog, Peruvian Hairless | hound?
		Petit Basset Griffon Vendéen = ~PBGV | hound
		Petit Bleu de Gascogne | hound
		Phalène | toy
		Pharaoh Hound | hound
		Phu Quoc Ridgeback
		Picardy Spaniel
		Plott Hound = Plott | hound
		Plummer Terrier | terrier britain
		Podenco Canario | hound
		Pointer = English Pointer | britain
		Polish Greyhound = Chart Polski | hound
		Polish Hound = Ogar Polski | hound
		Polish Lowland Sheepdog = Polski Owczarek Nizinny | herding
		Polish Tatra Sheepdog = Tatra Sheepdog, Tatra Shepherd Dog | herding?
		*Pomeranian = Pom | toy germany
		*Poodle = French Poodle | toy? germany?
		Porcelaine | hound
		Portuguese Podengo = Portuguese Podengo Pequeno, Podengo | hound
		Portuguese Pointer
		Portuguese Sheepdog | herding
		Portuguese Water Dog = Portie
		Prague Ratter = Pražský Krysařík | toy?
		Presa Canario = Canary Mastiff, Perro de Presa Canario
		Pudelpointer | germany
		*Pug | toy
		Puli = Hungarian Puli | herding
		Pumi = Hungarian Pumi | herding
		Pungsan
		Pyrenean Mastiff
		Pyrenean Shepherd = Pyrenean Sheepdog | herding
		Rafeiro do Alentejo
		Rajapalayam | hound?
		Rat Terrier | terrier
		Redbone Coonhound = Redbone | hound
		*Rhodesian Ridgeback = Ridgeback | hound
		Romanian Carpathian Shepherd = Carpathian Shepherd Dog | herding?
		Romanian Mioritic Shepherd Dog = Romanian Mioritic Shepherd, Mioritic | herding?
		*Rottweiler = *Rottie, Rott | germany herding?
		Rough Collie = *Collie | herding britain
		Russell Terrier | terrier britain?
		Russian Toy = Russian Toy Terrier, Russkiy Toy | toy
		Russo-European Laika
		Saarloos Wolfdog = Saarloos | herding?
		Saluki | hound
		*Samoyed | herding?
		Sapsali
		Šarplaninac = Yugoslavian Shepherd Dog, Illyrian Sheepdog | herding?
		Schillerstövare | hound
		Schipperke | herding?
		*Schnauzer = Standard Schnauzer | germany
		Schweizer Laufhund = Swiss Hound | hound
		Scottish Deerhound = Deerhound | hound britain
		*Scottish Terrier = *Scottie, Scottie Dog | terrier britain
		Sealyham Terrier = Sealyham | terrier britain
		Segugio Italiano | hound
		Serbian Hound | hound
		Shar Pei = *Chinese Shar Pei
		Shetland Sheepdog = *Sheltie | herding britain
		*Shiba Inu = Shiba
		*Shih Tzu | toy
		Shikoku = Shikoku Ken
		Shiloh Shepherd | herding?
		*Siberian Husky = *Husky
		Silken Windhound | hound?
		Skye Terrier = Skye | terrier britain
		Sloughi | hound
		Slovak Cuvac = Slovenský Čuvač | herding?
		Slovakian Wirehaired Pointer = Slovak Rough-haired Pointer
		Slovenský Kopov = Slovakian Hound | hound
		Smaland Hound | hound
		Small Münsterländer | germany
		Smooth Collie | herding britain
		Smooth Fox Terrier | terrier britain
		Soft Coated Wheaten Terrier = Wheaten Terrier, Wheaten | terrier
		South Russian Ovcharka = South Russian Shepherd Dog | herding?
		Spanish Mastiff
		Spanish Water Dog | herding
		Spinone Italiano = Italian Spinone, Spinone
		Sporting Lucas Terrier | terrier britain
		*St. Bernard = Saint Bernard
		Stabyhoun
		*Staffordshire Bull Terrier = *Staffie, Staffy, Stafford, Staffordshire Terrier | terrier britain
		Standard Poodle | germany?
		Sussex Spaniel | britain
		Swedish Lapphund | herding
		Swedish Vallhund | herding
		Taiwan Dog
		Tamaskan = Tamaskan Dog
		Teddy Roosevelt Terrier | terrier
		Tenterfield Terrier | terrier
		Texas Blue Lacy = Blue Lacy | herding? hound?
		Thai Bangkaew Dog = Thai Bangkaew
		Thai Ridgeback | hound?
		Tibetan Mastiff
		Tibetan Spaniel | toy?
		Tibetan Terrier | terrier? herding?
		Tornjak
		Tosa Inu = Tosa, Japanese Mastiff
		Toy Fox Terrier | terrier toy
		Toy Poodle | toy germany?
		Transylvanian Hound | hound
		Treeing Tennessee Brindle | hound?
		Treeing Walker Coonhound = Walker Hound, Walker Coonhound | hound
		Trigg Hound | hound?
		Tyrolean Hound | hound
		Valencian Terrier = Ratonero Valenciano | terrier
		Vizsla = Hungarian Vizsla
		Volpino Italiano = Volpino, Italian Spitz | toy?
		*Weimaraner | germany
		Welsh Sheepdog = Welsh Collie | herding britain
		Welsh Springer Spaniel | britain
		Welsh Terrier | terrier britain
		*West Highland White Terrier = *Westie, West Highland Terrier | terrier britain
		West Siberian Laika
		Westphalian Dachsbracke | hound germany
		Wetterhoun
		*Whippet | hound britain
		White Swiss Shepherd = White Shepherd, White Swiss Shepherd Dog, Berger Blanc Suisse | herding
		Wire Fox Terrier = Wire-haired Fox Terrier | terrier britain
		Wirehaired Pointing Griffon = Korthals Griffon
		Wirehaired Vizsla
		Xoloitzcuintli = Xolo, Mexican Hairless Dog, Mexican Hairless, Xoloitzcuintle
		Yakutian Laika
		*Yorkshire Terrier = *Yorkie | terrier britain toy
	`,
	wrong: [
		{
			say: ["Labradoodle", "Goldendoodle", "Cockapoo", "Cockerpoo", "Cavapoo", "Cavoodle", "Maltipoo", "Puggle", "Schnoodle", "Bernedoodle", "Sheepadoodle", "Aussiedoodle", "Pomsky", "Chiweenie", "Chorkie", "Morkie", "Yorkipoo", "Jackapoo", "Shihpoo", "Jug", "Lurcher", "Sprocker", "Springador", "Sprollie", "Borador", "Poochon", "Doodle"],
			why: "That one is a cross, not a breed.",
		},
		{ say: ["Mutt", "Mongrel", "Crossbreed", "Mixed breed", "Heinz 57"], why: "That means a dog of mixed breeds." },
		{
			say: ["Terrier", "Spaniel", "Retriever", "Setter", "Hound", "Coonhound", "Sheepdog", "Shepherd", "Mountain dog", "Pinscher", "Spitz", "Water dog", "Lapdog", "Guard dog", "Guide dog", "Gun dog", "Sled dog", "Toy dog"],
			why: "Many breeds are called that. Say which one.",
		},
		{ say: ["Wolf", "Dingo", "Coyote", "Jackal", "Fox", "African wild dog"], why: "That one is a wild animal, not a breed." },
	],
});
