import { list } from "../list.ts";

export default list({
	id: "cars",
	one: "car make",
	source: [
		"https://en.wikipedia.org/wiki/List_of_car_brands",
		"https://en.wikipedia.org/wiki/List_of_companies_named_after_people",
	],
	checked: "2026-12-22",
	filler: ["car", "cars", "motors"],
	facts: {
		germany: { ask: "car make that began in Germany", miss: "That one didn't begin in Germany." },
		japan: { ask: "car make that began in Japan", miss: "That one didn't begin in Japan." },
		usa: { ask: "car make that began in the USA", miss: "That one didn't begin in the USA." },
		italy: { ask: "car make that began in Italy", miss: "That one didn't begin in Italy." },
		britain: { ask: "car make that began in Britain", miss: "That one didn't begin in Britain." },
		person: { ask: "car make named after a real person", miss: "That one isn't named after a real person." },
	},
	names: `
		*Audi | germany person?
		*BMW = Bayerische Motoren Werke | germany
		*Mercedes-Benz = *Mercedes, ~Merc, Benz | germany person
		*Porsche | germany person
		*Volkswagen = ~VW | germany
		Opel | germany person
		*Smart | germany?
		Maybach | germany person
		Alpina | germany
		Brabus | germany person?
		AMG = Mercedes-AMG | germany person?
		Auto Union | germany
		Horch | germany person
		DKW | germany
		Wanderer | germany
		NSU | germany
		Borgward | germany person
		Goliath | germany
		Hansa | germany
		Glas | germany person
		Goggomobil | germany person?
		Zündapp | germany
		Lloyd | germany britain?
		Heinkel | germany person
		Messerschmitt | germany person
		Trabant = Trabi | germany
		Wartburg | germany
		Amphicar | germany
		Bitter | germany person
		Isdera | germany
		Wiesmann | germany person
		Gumpert | germany person
		Apollo | germany
		Melkus | germany person
		Ruf | germany person
		Artega | germany
		Daimler | germany? britain? person
		*Toyota | japan person
		*Honda | japan person
		*Nissan | japan
		*Mazda | japan person?
		*Subaru | japan
		*Suzuki | japan person
		*Mitsubishi | japan
		*Lexus | japan
		Infiniti | japan?
		Acura | japan?
		Daihatsu | japan
		Isuzu | japan
		Datsun | japan person?
		Scion | japan? usa?
		Mitsuoka | japan person
		Hino | japan
		Prince | japan person?
		Eunos | japan
		Autozam | japan
		Toyopet | japan
		Century | japan
		Afeela | japan? usa?
		Aspark | japan
		*Ford | usa person
		*Chevrolet = *Chevy | usa person
		*Tesla | usa person
		*Jeep | usa
		*Dodge | usa person
		*Chrysler | usa person
		*Cadillac | usa person
		*Buick | usa person
		*Lincoln | usa person
		*Pontiac | usa person?
		GMC | usa
		Ram = Ram Trucks | usa
		*Hummer | usa
		Oldsmobile | usa person
		Plymouth | usa
		Mercury | usa
		*Saturn | usa
		Geo | usa
		Eagle | usa
		Merkur | usa? germany?
		Imperial | usa
		DeSoto | usa person
		LaSalle | usa person
		Edsel | usa person
		Oakland | usa
		Studebaker | usa person
		Packard | usa person
		Nash | usa person
		Hudson | usa person
		Rambler | usa
		American Motors = ~AMC, American Motors Corporation | usa
		Kaiser | usa person
		Frazer | usa person
		Willys = Willys-Overland | usa person
		Crosley | usa person
		Cord | usa person
		Auburn | usa
		Duesenberg | usa person
		Stutz | usa person
		Pierce-Arrow | usa person
		Marmon | usa person
		Franklin | usa person
		Maxwell | usa person
		Hupmobile | usa person
		Peerless | usa britain?
		Mercer | usa person?
		Jordan | usa person
		LaFayette | usa person
		Locomobile | usa
		Stanley = Stanley Steamer | usa person
		Duryea | usa person
		Winton | usa person
		Reo | usa person?
		Detroit Electric | usa
		Tucker | usa person
		Checker | usa
		Avanti | usa
		Excalibur | usa
		Zimmer | usa person
		International Harvester = International | usa
		Shelby | usa person
		*DeLorean | usa britain? person
		Saleen | usa person
		Panoz | usa person
		Mosler | usa person
		Vector | usa
		Callaway | usa person
		Hennessey | usa person
		SSC = Shelby SuperCars | usa person?
		Czinger | usa person
		Rezvani | usa person
		Glickenhaus = Scuderia Cameron Glickenhaus | usa person
		Rossion | usa person?
		Rivian | usa
		*Lucid | usa
		Fisker | usa person
		Karma | usa
		Faraday Future = Faraday | usa person?
		Canoo | usa
		Lordstown | usa
		Bollinger | usa person
		Aptera | usa
		Slate | usa
		Scout | usa
		Arcimoto | usa
		Coda | usa
		*Ferrari | italy person
		*Lamborghini = *Lambo | italy person
		*Fiat | italy
		*Maserati | italy person
		*Alfa Romeo = *Alfa | italy person
		Lancia | italy person
		Abarth | italy person
		Pagani | italy person
		De Tomaso | italy person
		Autobianchi | italy person
		Innocenti | italy person
		Iso | italy
		Bizzarrini | italy person
		Bertone | italy person
		Pininfarina | italy person
		Italdesign | italy
		Cisitalia | italy
		Siata | italy
		OSCA | italy
		Piaggio | italy person
		Cizeta | italy person?
		Mazzanti | italy person
		Isotta Fraschini | italy person
		Casalini | italy person
		DR | italy person?
		*Bugatti | germany? italy? person
		*Aston Martin | britain person
		*Bentley | britain person
		*Rolls-Royce = *Rolls | britain person
		*Jaguar = Jag | britain
		*Land Rover | britain
		*Mini | britain
		*Lotus | britain
		*McLaren | britain person
		*Vauxhall | britain person?
		*MG = Morris Garages | britain person?
		*Rover | britain
		Morgan | britain person
		Morris | britain person
		Austin | britain person
		Austin-Healey | britain person
		Healey = Donald Healey | britain person
		Triumph | britain
		TVR | britain person?
		Reliant | britain
		Caterham | britain
		Westfield | britain
		Ginetta | britain
		Noble | britain person
		Ariel | britain
		BAC = Briggs Automotive Company | britain person?
		Radical | britain
		Ascari | britain person
		Cooper | britain person
		Ultima | britain
		Argyll | britain
		Marcos | britain person?
		Lister | britain person
		Bristol | britain
		Jensen | britain person
		Lagonda | britain
		Hillman | britain person
		Humber | britain person
		Sunbeam | britain
		Singer | britain person
		Talbot | britain person
		Riley | britain person
		Wolseley | britain person
		Standard | britain
		Alvis | britain
		Armstrong Siddeley | britain person
		Jowett | britain person
		Lanchester | britain person
		Lea-Francis | britain person
		Crossley | britain person
		Allard | britain person
		Frazer Nash | britain person
		Bond | britain person
		Gordon-Keeble | britain person
		Gilbern | britain person?
		Invicta | britain
		Vanden Plas | britain? person
		Princess | britain
		British Leyland = Leyland | britain
		Panther | britain
		Peel | britain?
		Berkeley | britain
		Trojan | britain
		Railton | britain person
		GMA = Gordon Murray Automotive, Gordon Murray | britain person
		David Brown | britain person
		Ineos | britain
		Arrival | britain
		AC | britain
		LEVC = London Electric Vehicle Company, London Taxi | britain
		LDV | britain
		*Renault | person
		*Peugeot | person
		*Citroën | person
		DS = DS Automobiles
		Alpine
		Simca
		Panhard | person
		Matra
		Ligier | person
		Aixam
		Microcar
		Venturi | person?
		Facel Vega
		Delage | person
		Delahaye | person
		Voisin | person
		Hotchkiss | person
		Amilcar | person?
		Salmson | person
		Darracq | person
		De Dion-Bouton = De Dion | person
		Talbot-Lago | person
		Berliet | person
		Lorraine-Dietrich | person
		*Volvo
		*Saab
		Polestar
		Koenigsegg | person
		*Škoda | person
		Tatra
		Praga
		Aero
		Seat
		Cupra
		Hispano-Suiza
		Pegaso
		Tramontana
		Dacia
		*Lada
		GAZ
		ZIL
		ZIS
		UAZ
		Volga
		Moskvitch = Moskvich
		Zaporozhets = ~ZAZ
		Aurus
		Marussia
		Yugo
		Zastava
		Rimac | person
		FSO
		Polski Fiat
		Syrena
		DAF | person?
		Spyker | person
		Donkervoort | person
		Lightyear
		Minerva
		Gillet | person
		KTM | person?
		Steyr
		Puch | person
		Austro-Daimler | person
		Monteverdi | person
		Rinspeed
		Microlino
		Sbarro | person
		Zenvo
		Think
		Bricklin | person
		McLaughlin | person
		Meteor
		Holden | person
		HSV = Holden Special Vehicles | person
		FPV = Ford Performance Vehicles | person?
		Bolwell | person
		Elfin
		*Hyundai
		*Kia
		*Genesis
		Daewoo
		SsangYong = ~KGM, KG Mobility
		Proton
		Perodua
		VinFast
		Tata | person
		Mahindra | person
		Maruti = Maruti Suzuki | person?
		Hindustan
		Premier
		Force
		Togg
		Tofaş
		Anadol
		Devrim
		Iran Khodro
		Saipa
		Paykan
		Luxgen
		Troller
		Gurgel | person
		Puma
		Mastretta | person
		W Motors
		Laraki | person
		Mobius
		Kantanka
		BYD = Build Your Dreams
		Geely
		Chery
		Nio
		Xpeng
		Li Auto | person?
		Great Wall = ~GWM, Great Wall Motor
		Haval
		Ora
		Tank
		Wey | person
		Zeekr
		Lynk & Co = Lynk
		Leapmotor
		Hongqi
		Wuling
		Baojun
		Changan
		Deepal
		Avatr
		Dongfeng
		Voyah
		Venucia
		Forthing
		Roewe
		SAIC
		Maxus
		IM = IM Motors
		Aion
		Trumpchi
		GAC = Guangzhou Automobile
		Hyptec
		Denza
		Yangwang
		Fangchengbao
		Omoda
		Jaecoo
		Jetour
		Exeed
		iCar
		Lepas
		Luxeed
		Stelato
		Maextro
		Aito
		Seres
		Xiaomi
		Aiways
		Arcfox
		BAIC = Beijing Automotive
		Foton
		Brilliance
		Lifan
		Livan
		Zotye
		JAC
		FAW = First Automobile Works
		Bestune
		Haima
		Landwind
		Neta
		Byton
		Qoros
		Skywell = Skyworth
		Soueast
		Onvo
		Firefly
		Jetta
	`,
	wrong: [
		{ say: ["Range Rover", "Range Rover Evoque", "Evoque", "Defender", "Discovery"], why: "The make is Land Rover." },
		{ say: ["Beetle", "VW Beetle", "Volkswagen Beetle", "Golf", "VW Golf", "Polo", "Passat", "Tiguan", "Touareg", "Scirocco", "Camper van", "Up"], why: "That's a model. The make is Volkswagen." },
		{ say: ["Mustang", "Ford Mustang", "Fiesta", "Focus", "Escort", "Cortina", "Mondeo", "Model T", "Thunderbird", "Bronco", "Explorer", "Capri", "Transit", "Kuga", "F-150", "Taurus", "Ford GT", "Crown Victoria"], why: "That's a model. The make is Ford." },
		{ say: ["Corvette", "Camaro", "Impala", "Malibu", "Silverado", "Bel Air", "Tahoe", "Suburban", "Chevelle", "Blazer"], why: "That's a model. The make is Chevrolet." },
		{ say: ["Escalade", "Eldorado"], why: "That's a model. The make is Cadillac." },
		{ say: ["Charger", "Challenger", "Viper", "Dodge Caravan"], why: "That's a model. The make is Dodge." },
		{ say: ["Wrangler", "Cherokee", "Grand Cherokee", "Gladiator"], why: "That's a model. The make is Jeep." },
		{ say: ["Firebird", "Trans Am", "Pontiac GTO"], why: "That's a model. The make is Pontiac." },
		{ say: ["PT Cruiser"], why: "That's a model. The make is Chrysler." },
		{ say: ["Barracuda"], why: "That's a model. The make is Plymouth." },
		{ say: ["Prius", "Corolla", "Camry", "Yaris", "Aygo", "Supra", "Land Cruiser", "RAV4", "Hilux", "Tacoma", "Tundra", "Celica", "Highlander", "Sienna"], why: "That's a model. The make is Toyota." },
		{ say: ["Civic", "Accord", "CR-V", "Honda Jazz", "NSX", "Pilot", "Odyssey"], why: "That's a model. The make is Honda." },
		{ say: ["Qashqai", "Micra", "Leaf", "Juke", "Skyline", "GT-R", "Altima", "Sentra", "Navara", "Pathfinder"], why: "That's a model. The make is Nissan." },
		{ say: ["Miata", "MX-5", "RX-7", "RX-8"], why: "That's a model. The make is Mazda." },
		{ say: ["Impreza", "Outback", "Forester", "WRX"], why: "That's a model. The make is Subaru." },
		{ say: ["Swift", "Jimny", "Vitara"], why: "That's a model. The make is Suzuki." },
		{ say: ["Lancer", "Outlander", "Pajero", "Shogun"], why: "That's a model. The make is Mitsubishi." },
		{ say: ["Tucson", "Santa Fe", "Elantra", "Sonata", "Ioniq"], why: "That's a model. The make is Hyundai." },
		{ say: ["Sportage", "Picanto", "Sorento", "Telluride"], why: "That's a model. The make is Kia." },
		{ say: ["Clio", "Megane", "Twingo", "Scenic", "Captur", "Kangoo", "Zoe"], why: "That's a model. The make is Renault." },
		{ say: ["2CV", "Saxo", "Berlingo"], why: "That's a model. The make is Citroën." },
		{ say: ["Octavia", "Fabia", "Superb", "Yeti"], why: "That's a model. The make is Škoda." },
		{ say: ["Ibiza", "Leon"], why: "That's a model. The make is Seat." },
		{ say: ["Duster", "Sandero", "Logan"], why: "That's a model. The make is Dacia." },
		{ say: ["Corsa", "Astra", "Zafira", "Insignia", "Vectra", "Mokka"], why: "That's a model. The make is Vauxhall or Opel." },
		{ say: ["Punto", "Panda", "Fiat 500", "Cinquecento", "Multipla"], why: "That's a model. The make is Fiat." },
		{ say: ["Testarossa", "Enzo", "LaFerrari", "F40"], why: "That's a model. The make is Ferrari." },
		{ say: ["Countach", "Diablo", "Murcielago", "Aventador", "Huracan", "Gallardo", "Urus"], why: "That's a model. The make is Lamborghini." },
		{ say: ["Veyron", "Chiron"], why: "That's a model. The make is Bugatti." },
		{ say: ["911", "Carrera", "Cayenne", "Boxster", "Cayman", "Taycan", "Macan", "Panamera"], why: "That's a model. The make is Porsche." },
		{ say: ["G-Wagon", "G Wagon", "S-Class"], why: "That's a model. The make is Mercedes." },
		{ say: ["Quattro", "Audi TT"], why: "That's a model. The make is Audi." },
		{ say: ["Silver Shadow", "Silver Ghost", "Phantom"], why: "That's a model. The make is Rolls-Royce." },
		{ say: ["Elise", "Esprit", "Evora"], why: "That's a model. The make is Lotus." },
		{ say: ["E-Type", "XJ6"], why: "That's a model. The make is Jaguar." },
		{ say: ["Vantage", "DB5", "DB9", "Vanquish", "Valkyrie"], why: "That's a model. The make is Aston Martin." },
		{ say: ["Mini Cooper", "Countryman", "Clubman"], why: "That's a model. The make is Mini." },
		{ say: ["Robin", "Reliant Robin", "Reliant Regal"], why: "That's a model. The make is Reliant." },
		{ say: ["Spitfire", "Triumph Stag"], why: "That's a model. The make is Triumph." },
		{ say: ["Morris Minor"], why: "That's a model. The make is Morris." },
		{ say: ["Cybertruck", "Model S", "Model 3", "Model X", "Model Y"], why: "That's a model. The make is Tesla." },
		{ say: ["Cobra"], why: "That's a model. The make is AC or Shelby." },
		{ say: ["Sierra"], why: "That's a model. The make is Ford or GMC." },
		{ say: ["Navigator"], why: "That's a model. The make is Lincoln." },
		{ say: ["Cutlass"], why: "That's a model. The make is Oldsmobile." },
		{ say: ["General Motors", "GM"], why: "General Motors owns makes such as Chevrolet and Cadillac. Name one of them." },
		{ say: ["Stellantis", "British Motor Corporation", "BMC", "Rootes"], why: "That company owned several makes. Name one of them." },
		{ say: ["JLR", "Jaguar Land Rover"], why: "Those are two makes. Name one of them." },
		{ say: ["Peterbilt", "Mack", "Kenworth", "Freightliner", "Scania", "Iveco", "MAN", "Leyland Trucks"], why: "That one makes trucks, not cars." },
		{ say: ["Harley-Davidson", "Harley", "Yamaha", "Kawasaki", "Ducati", "Vespa", "Royal Enfield"], why: "That one is known for motorbikes, not cars." },
		{ say: ["John Deere", "Caterpillar", "Massey Ferguson", "JCB"], why: "That one makes farm and building machines, not cars." },
		{ say: ["Michelin", "Goodyear", "Pirelli", "Bridgestone", "Dunlop"], why: "That one makes tyres, not cars." },
		{ say: ["Boeing", "Airbus"], why: "That one makes planes, not cars." },
		{ say: ["Uber", "Lyft", "Waymo"], why: "That one gives rides. It doesn't make cars." },
		{ say: ["Hot Wheels", "Matchbox", "Tonka", "Scalextric"], why: "That one makes toy cars." },
		{ say: ["Limousine", "Limo", "Taxi", "Convertible", "Sedan", "Saloon", "Hatchback", "Estate", "Coupe", "SUV", "Truck", "Van", "Pickup"], why: "That's a kind of car, not a make." },
		{ say: ["Batmobile", "Herbie", "Lightning McQueen", "Chitty Chitty Bang Bang"], why: "That one is made up." },
		{ say: ["NASCAR", "Formula One", "Formula 1"], why: "That's a kind of racing, not a make." },
	],
});
