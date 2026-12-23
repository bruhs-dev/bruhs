import { list } from "../list.ts";

export default list({
	id: "dinosaurs",
	one: "dinosaur",
	source: [
		"https://en.wikipedia.org/wiki/List_of_dinosaur_genera",
		"https://en.wikipedia.org/wiki/List_of_North_American_dinosaurs",
	],
	checked: "2026-12-22",
	facts: {
		meat: { ask: "dinosaur that ate meat", miss: "That one didn't eat meat." },
		plants: { ask: "dinosaur that ate plants", miss: "That one didn't eat plants." },
		two: { ask: "dinosaur that walked on two legs", miss: "That one walked on four legs." },
		cretaceous: { ask: "dinosaur from the Cretaceous", miss: "That one lived before the Cretaceous." },
		jurassic: { ask: "dinosaur from the Jurassic", miss: "That one didn't live in the Jurassic." },
		america: { ask: "dinosaur found in North America", miss: "That one hasn't been found in North America." },
	},
	names: `
		Amargasaurus | plants cretaceous
		Argentinosaurus | plants cretaceous
		Dreadnoughtus | plants cretaceous
		Euhelopus | plants cretaceous
		Futalognkosaurus | plants cretaceous
		Nigersaurus | plants cretaceous
		Patagotitan | plants cretaceous
		Paralititan | plants cretaceous
		Rapetosaurus | plants cretaceous
		Saltasaurus | plants cretaceous
		Titanosaurus | plants cretaceous
		Alamosaurus | plants cretaceous america
		Sauroposeidon | plants cretaceous america
		Bajadasaurus | plants cretaceous
		Magyarosaurus | plants cretaceous
		Opisthocoelicaudia | plants cretaceous
		Antarctosaurus | plants cretaceous
		Bruhathkayosaurus | plants cretaceous
		Puertasaurus | plants cretaceous
		Astrodon | plants cretaceous america
		Rebbachisaurus | plants cretaceous
		Aegyptosaurus | plants cretaceous
		Nemegtosaurus | plants cretaceous
		Ampelosaurus | plants cretaceous
		Austrosaurus | plants cretaceous
		Diamantinasaurus | plants cretaceous
		Savannasaurus | plants cretaceous
		Australotitan | plants cretaceous
		Argyrosaurus | plants cretaceous
		*Apatosaurus | plants jurassic america
		Barosaurus | plants jurassic america
		*Brachiosaurus | plants jurassic america
		*Brontosaurus | plants jurassic america
		Camarasaurus | plants jurassic america
		Cetiosaurus | plants jurassic
		Dicraeosaurus | plants jurassic
		*Diplodocus = Seismosaurus | plants jurassic america
		Giraffatitan | plants jurassic
		Mamenchisaurus | plants cretaceous? jurassic
		Omeisaurus | plants jurassic
		Shunosaurus | plants jurassic
		Supersaurus = Ultrasauros | plants jurassic america
		Vulcanodon | plants jurassic
		Barapasaurus | plants jurassic
		Europasaurus | plants jurassic
		Turiasaurus | plants jurassic
		Haplocanthosaurus | plants jurassic america
		Brachytrachelopan | plants jurassic
		Amphicoelias | plants jurassic america
		Maraapunisaurus | plants jurassic america
		Jobaria | plants jurassic
		Rhoetosaurus | plants jurassic
		Massospondylus | plants two? jurassic
		Mussaurus | plants two? jurassic
		Anchisaurus | plants two? jurassic america
		Lufengosaurus | plants two? jurassic
		Plateosaurus | plants two?
		Riojasaurus | plants
		Thecodontosaurus | meat? plants two
		Melanorosaurus | meat? plants
		*Triceratops | plants cretaceous america
		Torosaurus | plants cretaceous america
		Styracosaurus | plants cretaceous america
		Centrosaurus | plants cretaceous america
		Pachyrhinosaurus | plants cretaceous america
		Chasmosaurus | plants cretaceous america
		Pentaceratops | plants cretaceous america
		Einiosaurus | plants cretaceous america
		Achelousaurus | plants cretaceous america
		Anchiceratops | plants cretaceous america
		Arrhinoceratops | plants cretaceous america
		Albertaceratops | plants cretaceous america
		Diabloceratops | plants cretaceous america
		Kosmoceratops | plants cretaceous america
		Utahceratops | plants cretaceous america
		Medusaceratops | plants cretaceous america
		Nasutoceratops | plants cretaceous america
		Wendiceratops | plants cretaceous america
		Regaliceratops | plants cretaceous america
		Zuniceratops | plants two? cretaceous america
		Leptoceratops | plants two? cretaceous america
		Montanoceratops | plants cretaceous america
		Monoclonius | plants cretaceous america
		Eotriceratops | plants cretaceous america
		Titanoceratops | plants cretaceous america
		Xenoceratops | plants cretaceous america
		Lokiceratops | plants cretaceous america
		Machairoceratops | plants cretaceous america
		Coahuilaceratops | plants cretaceous america
		Agujaceratops | plants cretaceous america
		Vagaceratops | plants cretaceous america
		Aquilops | plants two? cretaceous america
		Sinoceratops | plants cretaceous
		Protoceratops | plants two? cretaceous
		Psittacosaurus | plants two cretaceous
		Bagaceratops | plants cretaceous
		Archaeoceratops | plants two? cretaceous
		Microceratus = Microceratops | plants two? cretaceous
		Udanoceratops | plants two? cretaceous
		Yinlong | plants two jurassic
		*Ankylosaurus | plants cretaceous america
		Euoplocephalus | plants cretaceous america
		Edmontonia | plants cretaceous america
		Nodosaurus | plants cretaceous america
		Sauropelta | plants cretaceous america
		Gastonia | plants cretaceous america
		Panoplosaurus | plants cretaceous america
		Borealopelta | plants cretaceous america
		Scolosaurus | plants cretaceous america
		Zuul | plants cretaceous america
		Animantarx | plants cretaceous america
		Akainacephalus | plants cretaceous america
		Dyoplosaurus | plants cretaceous america
		Denversaurus | plants cretaceous america
		Polacanthus | plants cretaceous
		Hylaeosaurus | plants cretaceous
		Minmi | plants cretaceous
		Kunbarrasaurus | plants cretaceous
		Pinacosaurus | plants cretaceous
		Saichania | plants cretaceous
		Tarchia | plants cretaceous
		Talarurus | plants cretaceous
		Struthiosaurus | plants cretaceous
		Stegouros | plants cretaceous
		Antarctopelta | plants cretaceous
		Wuerhosaurus | plants cretaceous
		*Stegosaurus = Stegosaur | plants jurassic america
		Kentrosaurus | plants jurassic
		Huayangosaurus | plants jurassic
		Tuojiangosaurus | plants jurassic
		Dacentrurus | plants cretaceous? jurassic
		Miragaia | plants jurassic america?
		Lexovisaurus | plants jurassic
		Gigantspinosaurus | plants jurassic
		Hesperosaurus | plants jurassic america
		Gargoyleosaurus | plants jurassic america
		Mymoorapelta | plants jurassic america
		Scelidosaurus | plants two? jurassic
		Scutellosaurus | plants two? jurassic america
		Spicomellus | plants jurassic
		*Iguanodon | plants two? cretaceous america?
		Mantellisaurus | plants two? cretaceous
		Ouranosaurus | plants two? cretaceous
		Hypsilophodon | plants two cretaceous
		Leaellynasaura | plants two cretaceous
		Muttaburrasaurus | plants two? cretaceous
		Tenontosaurus | plants two? cretaceous america
		Thescelosaurus | plants two cretaceous america
		Rhabdodon | plants two? cretaceous
		Zalmoxes | plants two cretaceous
		Gasparinisaura | plants two cretaceous
		Orodromeus | plants two cretaceous america
		Oryctodromeus | plants two cretaceous america
		Parksosaurus | plants two cretaceous america
		Atlascopcosaurus | plants two cretaceous
		Bactrosaurus | plants two? cretaceous
		Altirhinus | plants two? cretaceous
		Lurdusaurus | plants two? cretaceous
		Jeholosaurus | plants two cretaceous
		Camptosaurus | plants two? jurassic america
		Dryosaurus | plants two jurassic america
		Dysalotosaurus | plants two jurassic
		Nanosaurus = Othnielia | plants two jurassic america
		Heterodontosaurus | meat? plants two jurassic
		Lesothosaurus | meat? plants two jurassic
		Fruitadens | meat? plants two jurassic america
		Tianyulong | meat? plants two jurassic
		Agilisaurus | plants two jurassic
		Kulindadromeus | meat? plants two jurassic
		Chilesaurus | plants two jurassic
		*Parasaurolophus | plants two? cretaceous america
		Edmontosaurus = Anatotitan, Anatosaurus | plants two? cretaceous america
		Corythosaurus | plants two? cretaceous america
		Lambeosaurus | plants two? cretaceous america
		Maiasaura | plants two? cretaceous america
		Hadrosaurus | plants two? cretaceous america
		Gryposaurus | plants two? cretaceous america
		Kritosaurus | plants two? cretaceous america
		Brachylophosaurus | plants two? cretaceous america
		Hypacrosaurus | plants two? cretaceous america
		Prosaurolophus | plants two? cretaceous america
		Saurolophus | plants two? cretaceous america
		Trachodon | plants two? cretaceous america
		Magnapaulia | plants two? cretaceous america
		Augustynolophus | plants two? cretaceous america
		Eolambia | plants two? cretaceous america
		Velafrons | plants two? cretaceous america
		Shantungosaurus | plants two? cretaceous
		Tsintaosaurus | plants two? cretaceous
		Olorotitan | plants two? cretaceous
		Charonosaurus | plants two? cretaceous
		Telmatosaurus | plants two? cretaceous
		Probactrosaurus | plants two? cretaceous
		Amurosaurus | plants two? cretaceous
		Barsboldia | plants two? cretaceous
		Nipponosaurus | plants two? cretaceous
		Equijubus | plants two? cretaceous
		*Pachycephalosaurus | meat? plants two cretaceous america
		Stegoceras | meat? plants two cretaceous america
		Stygimoloch | meat? plants two cretaceous america
		Dracorex | meat? plants two cretaceous america
		Homalocephale | meat? plants two cretaceous
		Prenocephale | meat? plants two cretaceous
		Goyocephale | meat? plants two cretaceous
		Micropachycephalosaurus | meat? plants two cretaceous
		Sphaerotholus | meat? plants two cretaceous america
		Wannanosaurus | meat? plants two cretaceous
		Acrotholus | meat? plants two cretaceous america
		Zavacephale | meat? plants two cretaceous
		Coelophysis | meat two jurassic? america
		Herrerasaurus | meat two
		Eoraptor | meat? plants? two
		Staurikosaurus | meat two
		Liliensternus | meat two
		Chindesaurus | meat two america
		Tawa | meat two america
		Procompsognathus | meat two
		Daemonosaurus | meat two america
		Gojirasaurus | meat two america
		Eodromaeus | meat two
		Gnathovorax | meat two
		Buriolestes | meat two
		*Dilophosaurus | meat two jurassic america
		*Allosaurus | meat two jurassic america
		Ceratosaurus | meat two jurassic america
		*Megalosaurus | meat two jurassic
		Compsognathus = Compy | meat two jurassic
		Torvosaurus | meat two jurassic america
		Cryolophosaurus | meat two jurassic
		Monolophosaurus | meat two jurassic
		Sinraptor | meat two jurassic
		Yangchuanosaurus | meat two jurassic
		Gasosaurus | meat two jurassic
		Ornitholestes | meat two jurassic america
		Guanlong | meat two jurassic
		Proceratosaurus | meat two jurassic
		Marshosaurus | meat two jurassic america
		Stokesosaurus | meat two jurassic america
		Saurophaganax | meat two jurassic america
		Eustreptospondylus | meat two jurassic
		Metriacanthosaurus | meat two jurassic
		Piatnitzkysaurus | meat two jurassic
		Elaphrosaurus | meat? plants? two jurassic america?
		Coelurus | meat two jurassic america
		Juravenator | meat two jurassic
		Sciurumimus | meat two jurassic
		Epidexipteryx | meat? two jurassic
		Yi = Yi qi | meat? two jurassic
		Anchiornis | meat two jurassic
		Limusaurus | meat? plants two jurassic
		Megapnosaurus = Syntarsus | meat two jurassic america?
		Segisaurus | meat two jurassic america
		Haplocheirus | meat two jurassic
		Poekilopleuron | meat two jurassic
		Dubreuillosaurus | meat two jurassic
		Tanycolagreus | meat two jurassic america
		*Tyrannosaurus = *T. rex, *Tyrannosaurus rex | meat two cretaceous america
		Nanotyrannus | meat two cretaceous america
		Albertosaurus | meat two cretaceous america
		Gorgosaurus | meat two cretaceous america
		Daspletosaurus | meat two cretaceous america
		Lythronax | meat two cretaceous america
		Teratophoneus | meat two cretaceous america
		Appalachiosaurus | meat two cretaceous america
		Dryptosaurus | meat two cretaceous america
		Nanuqsaurus | meat two cretaceous america
		Moros | meat two cretaceous america
		Suskityrannus | meat two cretaceous america
		Bistahieversor | meat two cretaceous america
		Dynamoterror | meat two cretaceous america
		Thanatotheristes | meat two cretaceous america
		Acrocanthosaurus | meat two cretaceous america
		Siats | meat two cretaceous america
		Deinonychus | meat two cretaceous america
		Utahraptor | meat two cretaceous america
		Dromaeosaurus | meat two cretaceous america
		Dakotaraptor | meat two cretaceous america
		Atrociraptor | meat two cretaceous america
		Bambiraptor | meat two cretaceous america
		Saurornitholestes | meat two cretaceous america
		Acheroraptor | meat two cretaceous america
		Tarbosaurus | meat two cretaceous
		Alioramus | meat two cretaceous
		Qianzhousaurus | meat two cretaceous
		Yutyrannus | meat two cretaceous
		Dilong | meat two cretaceous
		Zhuchengtyrannus | meat two cretaceous
		Eotyrannus | meat two cretaceous
		Timurlengia | meat two cretaceous
		Alectrosaurus | meat two cretaceous
		*Spinosaurus | meat two? cretaceous
		Baryonyx | meat two cretaceous
		Suchomimus | meat two cretaceous
		Irritator | meat two cretaceous
		Ichthyovenator | meat two cretaceous
		Oxalaia | meat two cretaceous
		Ceratosuchops | meat two cretaceous
		Riparovenator | meat two cretaceous
		Carcharodontosaurus | meat two cretaceous
		*Giganotosaurus | meat two cretaceous
		Mapusaurus | meat two cretaceous
		Tyrannotitan | meat two cretaceous
		Concavenator | meat two cretaceous
		Meraxes | meat two cretaceous
		Neovenator | meat two cretaceous
		Shaochilong | meat two cretaceous
		Carnotaurus | meat two cretaceous
		Majungasaurus = Majungatholus | meat two cretaceous
		Abelisaurus | meat two cretaceous
		Rajasaurus | meat two cretaceous
		Aucasaurus | meat two cretaceous
		Rugops | meat two cretaceous
		Masiakasaurus | meat two cretaceous
		Skorpiovenator | meat two cretaceous
		Indosuchus | meat two cretaceous
		Ekrixinatosaurus | meat two cretaceous
		Noasaurus | meat two cretaceous
		Megaraptor | meat two cretaceous
		Australovenator | meat two cretaceous
		Fukuiraptor | meat two cretaceous
		Maip | meat two cretaceous
		Orkoraptor | meat two cretaceous
		*Velociraptor = *Raptor | meat two cretaceous
		Microraptor | meat two cretaceous
		Achillobator | meat two cretaceous
		Austroraptor | meat two cretaceous
		Buitreraptor | meat two cretaceous
		Pyroraptor | meat two cretaceous
		Sinornithosaurus | meat two cretaceous
		Unenlagia | meat two cretaceous
		Variraptor | meat two cretaceous
		Zhenyuanlong | meat two cretaceous
		Halszkaraptor | meat two cretaceous
		Changyuraptor | meat two cretaceous
		Rahonavis | meat two cretaceous
		Balaur | meat? plants? two cretaceous
		Adasaurus | meat two cretaceous
		Linheraptor | meat two cretaceous
		Tsaagan | meat two cretaceous
		Saurornithoides | meat two cretaceous
		Mei = Mei long | meat two cretaceous
		Sinovenator | meat two cretaceous
		Byronosaurus | meat two cretaceous
		Zanabazar | meat two cretaceous
		Gobivenator | meat two cretaceous
		Sinosauropteryx | meat two cretaceous
		Sinocalliopteryx | meat two cretaceous
		Scipionyx | meat two cretaceous
		Deltadromeus | meat? two cretaceous
		Bahariasaurus | meat two cretaceous
		Troodon | meat? plants? two cretaceous america
		Stenonychosaurus | meat? plants? two cretaceous america
		Gallimimus | meat? plants? two cretaceous
		Ornithomimus | meat? plants? two cretaceous america
		Struthiomimus | meat? plants? two cretaceous america
		Dromiceiomimus | meat? plants? two cretaceous america
		Deinocheirus | meat? plants? two cretaceous
		Pelecanimimus | meat? plants? two cretaceous
		Archaeornithomimus | meat? plants? two cretaceous
		Garudimimus | meat? plants? two cretaceous
		Harpymimus | meat? plants? two cretaceous
		Sinornithomimus | meat? plants? two cretaceous
		Oviraptor | meat? plants? two cretaceous
		Citipati | meat? plants? two cretaceous
		Gigantoraptor | meat? plants? two cretaceous
		Caudipteryx | meat? plants? two cretaceous
		Anzu | meat? plants? two cretaceous america
		Chirostenotes | meat? plants? two cretaceous america
		Avimimus | meat? plants? two cretaceous
		Khaan | meat? plants? two cretaceous
		Conchoraptor | meat? plants? two cretaceous
		Incisivosaurus | meat? plants? two cretaceous
		Protarchaeopteryx | meat? plants? two cretaceous
		Nomingia | meat? plants? two cretaceous
		Hagryphus | meat? plants? two cretaceous america
		Mononykus | meat? two cretaceous
		Shuvuuia | meat? two cretaceous
		Alvarezsaurus | meat? two cretaceous
		Albertonykus | meat? two cretaceous america
		Patagonykus | meat? two cretaceous
		Falcarius | meat? plants? two cretaceous america
		Beipiaosaurus | meat? plants? two cretaceous
		Therizinosaurus | plants two cretaceous
		Nothronychus | plants two cretaceous america
		Segnosaurus | plants two cretaceous
		Erlikosaurus | plants two cretaceous
		Alxasaurus | plants two cretaceous
	`,
	wrong: [
		{ say: ["Pterodactyl", "Pterodactylus", "Pteranodon", "Pterosaur", "Quetzalcoatlus", "Dimorphodon", "Rhamphorhynchus", "Hatzegopteryx", "Tapejara"], why: "That's a flying reptile, not a dinosaur." },
		{ say: ["Plesiosaur", "Plesiosaurus", "Elasmosaurus", "Pliosaur", "Pliosaurus", "Liopleurodon", "Kronosaurus", "Ichthyosaur", "Ichthyosaurus", "Shonisaurus", "Mosasaur", "Mosasaurus", "Tylosaurus", "Nothosaurus"], why: "That's a sea reptile, not a dinosaur." },
		{ say: ["Dimetrodon"], why: "Dimetrodon died out before the dinosaurs, and is closer to mammals." },
		{ say: ["Lystrosaurus", "Gorgonops", "Edaphosaurus", "Moschops"], why: "That one is closer to mammals than to dinosaurs." },
		{ say: ["Mammoth", "Woolly mammoth", "Mastodon", "Smilodon", "Sabre-toothed tiger", "Saber-toothed tiger", "Sabre-toothed cat", "Saber-toothed cat", "Sabretooth", "Woolly rhino", "Woolly rhinoceros", "Megatherium", "Giant sloth", "Giant ground sloth", "Glyptodon", "Dire wolf", "Megaloceros"], why: "That's a mammal. It lived long after the big dinosaurs." },
		{ say: ["Megalodon"], why: "Megalodon was a giant shark." },
		{ say: ["Dunkleosteus", "Coelacanth", "Leedsichthys"], why: "That's a fish." },
		{ say: ["Archaeopteryx"], why: "Archaeopteryx is usually counted as an early bird." },
		{ say: ["Dodo", "Moa", "Terror bird", "Gastornis", "Diatryma", "Elephant bird"], why: "That's a bird that lived long after the big dinosaurs." },
		{ say: ["Crocodile", "Alligator", "Sarcosuchus", "Deinosuchus"], why: "That's from the crocodile family." },
		{ say: ["Postosuchus", "Desmatosuchus", "Ornithosuchus"], why: "That one is closer to crocodiles than to dinosaurs." },
		{ say: ["Komodo dragon", "Iguana", "Megalania"], why: "That's a lizard." },
		{ say: ["Titanoboa"], why: "Titanoboa was a giant snake." },
		{ say: ["Archelon"], why: "Archelon was a giant turtle." },
		{ say: ["Trilobite", "Ammonite"], why: "That's a sea creature with no backbone." },
		{ say: ["Indominus rex", "Indoraptor", "Scorpios rex", "Distortus rex"], why: "That one was made up for the Jurassic World films." },
		{ say: ["Godzilla", "Dragon"], why: "That one is made up." },
		{ say: ["Sauropod", "Theropod", "Hadrosaur", "Duckbill", "Duck-billed dinosaur", "Ceratopsian", "Titanosaur", "Ornithopod", "Long neck", "Longneck"], why: "That's a whole group of dinosaurs. Name one of them." },
	],
});
