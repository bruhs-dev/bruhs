import { list } from "../list.ts";

// Shapes and their other names follow Wikipedia's list of pasta. One name can mean different shapes in different parts
// of Italy, so each is filed under the shape it is most often sold as.
// "like" follows the translations there: the name, or an everyday other name, means the thing the shape looks like.
export default list({
	id: "pasta",
	one: "kind of pasta",
	source: [
		"https://en.wikipedia.org/wiki/List_of_pasta",
		"https://en.wikipedia.org/wiki/Pasta",
	],
	checked: "2026-12-22",
	facts: {
		long: { ask: "kind of pasta that comes in long strands or ribbons", miss: "That one doesn't come in long strands or ribbons." },
		tube: { ask: "kind of pasta that is a hollow tube", miss: "That one isn't a tube." },
		filled: { ask: "kind of pasta made to hold a filling", miss: "That one isn't made to hold a filling." },
		short: { ask: "kind of pasta cut short, with no filling", miss: "That one is a long one, a sheet, or made to hold a filling." },
		like: { ask: "kind of pasta named after what it looks like", miss: "That one isn't named after what it looks like." },
	},
	names: `
		Acini di pepe = Peppercorn pasta | short? like
		Agnolini | filled like?
		*Agnolotti = Agnolotti del plin, Agnolotti piemontesi | filled like?
		*Alphabet pasta = Alfabeto, *Alphabet spaghetti, Alphabetti spaghetti, Alphabet noodles, *Alphabets | short like
		Anchellini | short
		Anelli = Rings, Anelletti, Anelli siciliani | tube? short like
		Anellini = Little rings, Anelline | tube? short like
		Anelloni | tube? short like
		*Angel hair = Capelli d'angelo | long like
		Anolini | filled
		Armonie | short
		Barbina = Barbine | long like
		Bavette | long like
		Bavettine | long like
		Bigoli | long tube?
		Boccoli | short like
		Bombardoni | tube short like
		*Bucatini | long tube like?
		Bucatoni | long tube like?
		Busiate = Busiati | long? short?
		Caccavelle | filled short? like
		Calamarata = Calamari pasta, Calamari, Calamaretti | tube short like
		Campanelle = Gigli, Bellflowers | short like
		Candele | long? tube short? like
		Canederli | short?
		*Cannelloni | tube filled like
		Cannolicchi | tube short like
		*Capellini | long like
		Cappellacci = Cappellacci di zucca | filled like
		*Cappelletti | filled like
		Cappelli da chef = Chef's hats | short like
		Caramelle | filled like
		Casarecce = Caserecce, Casareccia | short
		Cascatelli | short like
		Casoncelli = Casonsei | filled
		Castellane | short like?
		Casunziei | filled
		*Cavatappi = Cellentani, *Corkscrews, Corkscrew pasta, Double elbows, Amori | tube short like
		*Cavatelli | short
		Cavatelloni | short
		Cencioni | short like
		Chifferi = Chifferi rigati | tube short like
		Chifferini | tube short like
		Cicatelli = Cecatelli | short
		Cicioneddos | short
		Ciriole | long
		*Conchiglie = *Shells, Pasta shells, Seashells, Medium shells, Conchiglie rigate | short like
		Conchigliette = Small shells, *Mini shells, Baby shells, Tiny shells, Little shells | short like
		*Conchiglioni = *Jumbo shells, *Stuffed shells, Large shells, Giant shells | filled short? like
		Coquillettes | tube short
		Corallini = Coralli | tube short like
		Cordelle | long like
		Corzetti = Croxetti, Crosetti | short? like
		Couscous = Cuscussu, Scucuzzu | short?
		Creste di gallo = Cockscombs, Creste di galli, Rooster combs | tube? short like
		Culurgiones = Culurgioni, Culurgionis | filled
		Dischi volanti = Flying saucers | short like
		Ditali = Thimbles, Ditali rigati | tube short like
		*Ditalini | tube short like
		Ditaloni | tube short like
		Egg barley = Farfel, Tarhonya | short? like
		*Egg noodles = *Noodles, Egg noodle, Broad egg noodles, Wide egg noodles | long? short?
		*Elbows = *Elbow macaroni, *Elbow pasta, Gomiti, Elbow noodles, Macaroni elbows | tube short like
		Eliche = Helices | short like
		Elicoidali | tube short like
		Fagioloni | tube short like
		Fagottini = Fagotti | filled like
		*Farfalle = *Bow ties, *Bow tie pasta, *Butterflies, Fiocchi | short like
		Farfalline = Mini farfalle, Mini bow ties | short like
		Farfalloni = Large bow ties | short like
		Fazzoletti = Handkerchiefs, Handkerchief pasta, Mandilli, Mandilli di seta | short? like
		Fedelini = Fidelini | long
		Ferrazzuoli | long? tube? short?
		Festonati | tube? short like
		Festoni | short like
		Fettucce | long like
		Fettuccelle | long like
		*Fettuccine = Fettuccini | long like
		Fideo = Fideos | long? short?
		Fileja = Filei | long? short?
		Filini | short like
		Fiorelli = Little flowers | short like
		Fiorentine | tube short
		Fiori = Flowers, Flower pasta | short like
		Foglie d'ulivo = Olive leaves, Foglie d'oliva | short like
		Frascarelli | short?
		Fregola = Fregula, Sardinian couscous | short? like?
		Funghini = Little mushrooms, Mushrooms | short like
		*Fusilli = Girandole, *Spirals, *Pasta spirals, *Twists, *Pasta twists | short like
		Fusilli bucati = Fusilli col buco | long? tube short? like
		Fusilli lunghi = Long fusilli | long like
		Fusilloni | short like
		Garganelli | tube short like
		*Gemelli = Twins | short like
		Gnocchetti | short? like?
		*Gnocchi = Potato gnocchi | short? like?
		Gnudi | short? like?
		Gramigna | tube? short like
		Grattini | short? like?
		Grattoni | short? like?
		*Israeli couscous = Ptitim, *Pearl couscous, *Giant couscous, Jerusalem couscous, Moghrabieh, Pearl pasta | short? like?
		Kluski = Kluski noodles | long? short?
		Kritharaki | short like
		Lagane | long
		Lanterne = Lanterns | short like
		*Lasagna = *Lasagne, Lasagna sheets, Lasagne sheets, Lasagna noodles, Pasta sheets, Sheets | long? filled?
		Lasagnette | long
		Lasagnotte | long
		Linguettine | long like
		*Linguine = Linguini | long like
		Lorighittas | short like
		*Lumache = Snails, Snail shells, Lumache rigate, Lumachelle, Lumachine | tube? filled? short like
		Lumaconi = Giant snails, Lumaconi rigati, Lumache giganti | tube? filled short? like
		*Macaroni = Maccheroni, Mac | tube short
		Maccheroncelli | long? tube short?
		Maccheroncini di Campofilone | long
		Maccheroncini | long? tube? short?
		Maccheroni alla molinara = Maccheroni alla mugnaia | long
		Mafalde = Mafalda, Reginette | long
		Mafaldine | long? short?
		Magliette | tube? short like?
		Malfatti | short?
		Malloreddus = Gnocchetti sardi, Gnocchi sardi, Sardinian gnocchi | short
		Maltagliati | short? like
		Mandala | tube? short like?
		Maniche | tube filled? short like
		*Manicotti = Manicotti shells | tube filled like
		Manti | filled
		Margherite = Daisies | short like
		Marille | tube? short
		Matriciani | long
		Maultaschen | filled
		Mezzani | tube short
		Mezze maniche = Half sleeves | tube short like
		Mezze penne = Mini penne | tube short like
		Mezzelune = Mezzaluna, *Half moons | filled like
		Mezzi bombardoni | tube short like
		Mezzi paccheri | tube filled? short
		Mezzi rigatoni = Mezze rigatoni, Mini rigatoni | tube short like?
		Mezzi tubetti | tube short like
		Midolline = Melon seeds | short like
		Millerighe | tube short like
		Mostaccioli | tube short like?
		Nuvole = Clouds | tube? short like
		Occhi di lupo = Wolf eyes | tube filled? short like
		Occhi di pernice = Partridge eyes | tube? short like
		*Orecchiette = *Little ears, Ears | short like
		Orecchioni | filled? short like
		*Orzo = Risoni, Rosamarina, Orzo pasta | short like
		*Paccheri = Schiaffoni, Paccheri rigati | tube filled? short
		Pansotti = Pansoti | filled like
		*Pappardelle | long
		Passatelli | short?
		Pasta al ceppo | short like
		*Pastina | short?
		*Penne = Quills, Pens | tube short like
		Penne lisce = Smooth penne | tube short like
		Penne ricce | tube short like
		*Penne rigate | tube short like
		*Pennette = Pennettine | tube short like
		Pennoni = Pennoni rigati | tube short like
		Perciatelli | long tube like?
		Perline = Pearls, Piombi | short? like
		Picagge = Piccagge | long like
		Picchiarelli | short
		Pici = Pinci, Umbricelli, Umbrici | long
		Pillus | long
		Pipe rigate = Pipe, Pipes | tube short like
		Pipette = Pipette rigate | tube short like
		Pizzoccheri | long? short?
		Puntine = Risi | short like
		Quadrefiore | tube? short like
		Quadretti = Quadrettini, Quadrucci, Little squares, Squares | short like
		*Radiatori = Radiatore, *Radiators | short like
		Raviole du Dauphiné | filled
		Ravioletti = Raviolini, Mini ravioli | filled
		*Ravioli = *Raviolo | filled
		Riccioli = Curls | short like
		Ricciolini | short like
		Ricciutelle | short like
		Rigatoncini | tube short like?
		*Rigatoni = Rigatoni romani | tube short like?
		Rombi | short like
		*Rotelle = *Wagon wheels, *Wheels, Ruote, Cartwheels, Ruote di carro, Rotelline | short like
		*Rotini = Tricolor rotini | short like?
		Rotolo = Rotolo ripieno, Rotoli | filled like
		Rustiche | long
		Sacchettini = Sacchette, Sacchetti, Little sacks | filled like
		Sacchettoni | filled like
		Sagnarelli | short
		Sagne 'ncannulate = Sagne ncannulate torte | long tube? like?
		Sagne = Sagnette | long? short?
		Scialatielli = Scialatelli | long
		Sedani = Sedani rigati, Celery stalks, Sedanini | tube short like
		Seme di melone = Semi di melone | short like
		Sorprese | short
		Sorrentinos | filled
		Spaccatelle = Spaccatella | tube? short like?
		*Spaghetti = Spaghetti noodles, Spaghetto, Spag | long like
		Spaghetti alla chitarra = Maccheroni alla chitarra, Tonnarelli, Spaghetti chitarra, Chitarra, Guitar spaghetti | long
		*Spaghetti hoops = *SpaghettiOs, Hoops, Pasta hoops | tube? short like
		Spaghetti quadrati = Square spaghetti | long like
		*Spaghettini = *Thin spaghetti | long like
		*Spaghettoni = *Thick spaghetti | long like
		Spirali | tube short like
		Spiralini | tube? short like
		Spätzle = *Spaetzle, Knöpfle | short? like?
		*Stelline = *Stars, Stelle, Little stars, Star pasta, Pasta stars, Stellette, Estrellitas | short like
		Stortini | tube short like
		Straccetti | short? like
		Strangolapreti = Strangulaprievete | short?
		Strapponi | short? like?
		Strascinati = Strascinate | short
		Stringozzi = Strangozzi, Strengozzi | long like
		Strozzapreti = Priest stranglers, Priest chokers | long? short?
		Su filindeu = Filindeu, Threads of God | long like
		Tacconelli | short like?
		Tacconi | short like?
		Tagliarini | long
		*Tagliatelle = Tagliatella | long
		Taglierini | long
		Tagliolini = Tajarin | long
		Testaroli
		Torchietti = Trumpets | short like
		Torchio = Torches, Torch pasta | short like
		*Tortelli = Tordelli | filled like?
		*Tortellini | filled like?
		*Tortelloni | filled like?
		Tortiglioni | tube short like
		Treccioni = Braids | short like
		Trenette | long like?
		Trenne = Triangle penne | tube short like
		Tripoline | long
		Tripolini | short
		Troccoli | long
		Trofie | short like?
		Trofiette | short like?
		Trottole = Spinning tops | short like
		Tubetti = Tubettini, Little tubes | tube short like
		Tubettoni = *Tubes, Tubini | tube short like
		Tufoli = Tuffoli, Tuffolini | tube filled? short like
		*Vermicelli | long like
		Vermicelloni | long like
		Vesuvio = Vesuvi, Vesuviotti | short like
		*Ziti = Zite, Ziti rigati | long? tube short?
		Zitoni = Ziti lunghi, Long ziti, Ziti candelati, Ziti tagliati | long? tube short?
	`,
	filler: ["pasta", "fresh", "dried", "wholewheat", "wholemeal", "noodles"],
	wrong: [
		{ say: ["Carbonara", "Bolognese", "Alfredo", "Pesto", "Arrabbiata", "Marinara", "Cacio e pepe", "Puttanesca", "Primavera", "Ragu", "Amatriciana", "Aglio e olio", "Alla vodka"], why: "That's a sauce, not a kind of pasta." },
		{ say: ["Spaghetti bolognese", "Spaghetti carbonara", "Fettuccine Alfredo", "Mac and cheese", "Macaroni cheese", "Spaghetti and meatballs", "Pasta salad", "Pasta bake", "Baked ziti", "Hamburger Helper"], why: "That's a dish. Name the pasta in it." },
		{ say: ["Ramen", "Udon", "Soba", "Rice noodles", "Glass noodles", "Lo mein", "Chow mein", "Pad thai", "Pho", "Somen", "Cellophane noodles"], why: "That's a noodle from Asian cooking, not a pasta." },
		{ say: ["Risotto", "Arborio", "Polenta"], why: "That's Italian, but it's not a pasta." },
		{ say: ["Pierogi", "Dumpling", "Gyoza", "Wonton", "Potsticker", "Dim sum", "Pelmeni"], why: "That's a dumpling." },
		{ say: ["Barilla", "De Cecco", "Buitoni", "Kraft"], why: "That's a brand, not a kind of pasta." },
	],
});
