import { list } from "../list.ts";

export default list({
	id: "elements",
	one: "chemical element",
	source: [
		"https://en.wikipedia.org/wiki/List_of_chemical_elements",
		"https://en.wikipedia.org/wiki/List_of_chemical_elements_named_after_people",
		"https://en.wikipedia.org/wiki/List_of_chemical_elements_named_after_places",
		"https://en.wikipedia.org/wiki/Synthetic_element",
	],
	checked: "2026-12-22",
	facts: {
		gas: { ask: "chemical element that is a gas at room temperature", miss: "That one isn't a gas at room temperature." },
		nonmetal: { ask: "chemical element that isn't a metal", miss: "That one is a metal." },
		person: { ask: "chemical element named after a real person", miss: "That one isn't named after a real person." },
		place: { ask: "chemical element named after a place on Earth", miss: "That one isn't named after a place on Earth." },
		made: { ask: "chemical element people made before they found it in nature", miss: "That one was found in nature first." },
		letter: { ask: "chemical element with a one-letter symbol", miss: "The symbol for that one has two letters." },
	},
	names: `
		*Hydrogen | gas nonmetal letter
		*Helium | gas nonmetal
		*Lithium
		Beryllium | place?
		Boron | nonmetal? letter
		*Carbon | nonmetal letter
		*Nitrogen | gas nonmetal letter
		*Oxygen | gas nonmetal letter
		*Fluorine | gas nonmetal letter
		*Neon | gas nonmetal
		*Sodium
		*Magnesium | place
		*Aluminium = *Aluminum
		*Silicon | nonmetal?
		*Phosphorus | nonmetal letter
		*Sulfur = *Sulphur | nonmetal letter
		*Chlorine | gas nonmetal
		*Argon | gas nonmetal
		*Potassium | letter
		*Calcium
		Scandium | place
		*Titanium
		Vanadium | letter
		*Chromium
		*Manganese | place?
		*Iron
		*Cobalt
		*Nickel
		*Copper | place
		*Zinc
		Gallium | place
		Germanium | place nonmetal?
		*Arsenic | nonmetal?
		*Selenium | nonmetal
		Bromine | nonmetal
		*Krypton | gas nonmetal
		Rubidium
		Strontium | place
		Yttrium | place letter
		Zirconium
		Niobium = Columbium
		Molybdenum
		Technetium | made
		Ruthenium | place
		Rhodium
		Palladium
		*Silver
		Cadmium
		Indium | place?
		*Tin
		Antimony | nonmetal?
		Tellurium | nonmetal?
		*Iodine | nonmetal letter
		*Xenon | gas nonmetal
		Caesium = Cesium
		Barium
		Lanthanum
		Cerium
		Praseodymium
		Neodymium
		Promethium | made
		Samarium | person?
		Europium | place
		Gadolinium | person?
		Terbium | place
		Dysprosium
		Holmium | place
		Erbium | place
		Thulium | place?
		Ytterbium | place
		Lutetium | place
		Hafnium | place
		Tantalum
		*Tungsten = Wolfram | letter
		Rhenium | place
		Osmium
		Iridium
		*Platinum
		*Gold
		*Mercury = Quicksilver
		Thallium
		*Lead
		Bismuth
		*Polonium | place
		Astatine | made nonmetal?
		*Radon | gas nonmetal
		Francium | place
		*Radium
		Actinium
		Thorium
		Protactinium
		*Uranium | letter
		Neptunium | made
		*Plutonium | made
		Americium | made place person?
		Curium | made person
		Berkelium | made place person?
		*Californium | made place
		*Einsteinium | made person
		Fermium | made person
		Mendelevium | made person
		*Nobelium | made person
		Lawrencium | made person
		*Rutherfordium | made person
		Dubnium | made place
		Seaborgium | made person
		Bohrium | made person
		Hassium | made place
		Meitnerium | made person
		Darmstadtium | made place
		Roentgenium = Röntgenium | made person
		Copernicium | made person gas? nonmetal?
		Nihonium | made place
		Flerovium | made person? place? gas? nonmetal?
		Moscovium | made place
		Livermorium | made place person?
		Tennessine | made place nonmetal?
		Oganesson | made person gas? nonmetal?
	`,
	wrong: [
		{ say: ["Steel", "Stainless steel"], why: "Steel is iron mixed with carbon." },
		{ say: ["Bronze"], why: "Bronze is a mix of copper and tin." },
		{ say: ["Brass"], why: "Brass is a mix of copper and zinc." },
		{ say: ["Pewter"], why: "Pewter is mostly tin, mixed with other metals." },
		{ say: ["Solder", "Amalgam", "White gold", "Rose gold", "Electrum"], why: "That's a mix of metals." },
		{ say: ["Water"], why: "Water is made of hydrogen and oxygen." },
		{ say: ["Air", "Fire", "Earth", "Wind"], why: "That's one of the ancient elements, not a chemical one." },
		{ say: ["Salt", "Table salt"], why: "Salt is made of sodium and chlorine." },
		{ say: ["Rust"], why: "Rust is made of iron and oxygen." },
		{ say: ["Ozone"], why: "Ozone is a form of oxygen." },
		{ say: ["Deuterium", "Tritium", "Heavy hydrogen"], why: "That's a kind of hydrogen." },
		{ say: ["Diamond", "Graphite", "Graphene", "Charcoal", "Coal"], why: "That's a form of carbon." },
		{ say: ["Silicone"], why: "Silicone is a rubbery material made with silicon." },
		{ say: ["Silica", "Quartz", "Glass", "Sand"], why: "That's silicon joined with oxygen." },
		{ say: ["Fluoride"], why: "Fluoride is a form of fluorine found in its compounds." },
		{ say: ["Chloride"], why: "Chloride is a form of chlorine found in its compounds." },
		{ say: ["Iodide"], why: "Iodide is a form of iodine found in its compounds." },
		{ say: ["Alumina"], why: "Alumina is made of aluminium and oxygen." },
		{ say: ["Magnesia"], why: "Magnesia is made of magnesium and oxygen." },
		{ say: ["Ammonia"], why: "Ammonia is made of nitrogen and hydrogen." },
		{ say: ["Methane", "Propane", "Butane"], why: "That gas is made of carbon and hydrogen." },
		{ say: ["Carbon dioxide", "Carbon monoxide"], why: "That gas is made of carbon and oxygen." },
		{ say: ["Nitrous oxide", "Laughing gas"], why: "That gas is made of nitrogen and oxygen." },
		{ say: ["Kryptonite", "Adamantium", "Vibranium", "Unobtainium", "Mithril"], why: "That one is made up." },
		{ say: ["Ununseptium"], why: "That was a stand-in name. The element is now called tennessine." },
		{ say: ["Ununoctium"], why: "That was a stand-in name. The element is now called oganesson." },
	],
});
