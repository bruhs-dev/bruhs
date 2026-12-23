import { list } from "../list.ts";

export default list({
	id: "fruits",
	one: "fruit",
	source: [
		"https://en.wikipedia.org/wiki/List_of_culinary_fruits",
		"https://en.wikipedia.org/wiki/List_of_citrus_fruits",
		"https://en.wikipedia.org/wiki/Drupe",
		"https://en.wikipedia.org/wiki/Melon",
	],
	checked: "2026-12-22",
	facts: {
		stone: { ask: "fruit with a stone in the middle", miss: "That one has no stone." },
		citrus: { ask: "citrus fruit", miss: "That one isn't a citrus fruit." },
		tree: { ask: "fruit that grows on a tree", miss: "That one doesn't grow on a tree." },
		berry: { ask: "fruit with berry in its name", miss: "That one has no berry in its name.", named: /berry/i },
		melon: { ask: "fruit that is a kind of melon", miss: "That one isn't a melon." },
	},
	names: `
		Abiu | tree
		Açaí berry = *Açaí | stone? tree berry?
		Acerola = Acerola cherry, Barbados cherry, West Indian cherry | stone? tree
		Ackee | tree
		Akebia = Chocolate vine fruit
		Alphonso mango | stone tree
		Amanatsu | citrus tree
		Ambarella = June plum, Golden apple, Otaheite apple | stone tree
		American pawpaw | tree
		*Apple | tree
		*Apricot | stone tree
		Aprium | stone tree
		Asian pear = Nashi pear, Nashi, Chinese pear, Korean pear, Apple pear | tree
		Ataulfo mango = Honey mango | stone tree
		Atemoya | tree
		*Avocado = Alligator pear, Avocado pear, Hass avocado, ~Avo | stone? tree
		Babaco | tree?
		Bael = Wood apple, Bengal quince | tree
		Bailan melon | melon
		*Banana | tree?
		Banana passionfruit = Curuba
		Baobab fruit = Baobab, Monkey bread | tree
		Barberry | berry
		Beach plum | stone tree?
		Bearberry | berry
		Bergamot = Bergamot orange | citrus tree
		Bilberry = Whortleberry, Blaeberry, Whinberry | berry
		Bilimbi | stone tree
		Bing cherry | stone tree
		Bird cherry | stone tree
		Biribá | tree
		Bitter melon = Bitter gourd | melon?
		Bitter orange = Seville orange, Sour orange, Marmalade orange | citrus tree
		Black cherry | stone tree
		Black grape
		Black plum | stone tree
		Black raspberry = Blackcap | berry?
		Black sapote | tree
		*Blackberry | berry
		*Blackcurrant = Cassis
		*Blood orange | citrus tree
		*Blueberry | berry
		Boysenberry | berry
		Bramble
		Breadfruit | tree
		Buddha's hand = Fingered citron | citrus tree
		Buffaloberry | stone? tree? berry
		Bunchberry | berry
		Button mangosteen = Achachairu, Achacha | tree
		Cacao = Cocoa pod, Cacao fruit, Cocoa | tree
		Calamansi = Calamondin, Philippine lime | citrus tree
		Canary melon | melon
		Canistel = Eggfruit | tree
		*Cantaloupe = *Cantaloupe melon, Rockmelon, Cantaloup | melon
		Capulin = Capulin cherry | stone tree
		Cara cara = Cara cara orange, Cara cara navel | citrus tree
		Carob | tree
		Casaba melon = Casaba | melon
		Cashew apple = Cashew fruit | tree
		Cempedak | tree
		Charentais melon = Charentais | melon
		Cherimoya = Chirimoya | tree
		*Cherry | stone tree
		Cherry plum = Myrobalan | stone tree
		Cherry tomato
		Chinotto = Myrtle-leaved orange | citrus tree
		Chokeberry = Aronia, Aronia berry | berry?
		Chokecherry | stone tree?
		Citron | citrus tree
		Citron melon = Preserving melon, Jam melon | melon
		*Clementine | citrus tree
		Clingstone peach | stone tree
		Cloudberry = Bakeapple | berry?
		*Coconut | stone? tree
		Coffee cherry = Coffee fruit, Coffee berry | tree? stone? berry?
		Concord grape
		Conference pear | tree
		Cooking apple | tree
		Cornelian cherry | stone tree
		Cotton candy grape
		Cowberry = Lingonberry, Partridgeberry | berry
		Crab apple | tree
		*Cranberry | berry
		Crenshaw melon = Crenshaw | melon
		Crowberry | berry
		Cucamelon = Mouse melon | melon?
		Cucumber
		Cupuaçu | tree
		Currant
		Custard apple = Bullock's heart | tree
		*Damson | stone tree
		*Date = Medjool date, Medjool | stone tree?
		Davidson's plum = Davidson plum | stone tree
		Desert lime | citrus tree
		Desert quandong = Quandong, Native peach | stone tree
		Dewberry | berry
		Donut peach = Saturn peach, Doughnut peach, Flat peach | stone tree
		*Dragon fruit = Pitaya, Pitahaya, Strawberry pear | berry?
		*Durian | tree
		Elderberry | stone? tree? berry
		Elephant apple | tree
		Etrog | citrus tree
		Farkleberry | berry
		Feijoa = Pineapple guava, Guavasteen | tree?
		*Fig | tree
		Finger lime = Caviar lime | citrus tree
		Fox grape
		Galia melon = Galia | melon
		Giant granadilla
		Ginkgo fruit | tree
		Goji berry = Goji, Wolfberry | berry?
		Golden berry = Cape gooseberry, Physalis, Ground cherry, Inca berry | berry?
		Golden kiwi = Gold kiwi
		Golden raspberry = Yellow raspberry | berry
		*Gooseberry | berry
		Granadilla = Sweet granadilla
		*Grape = Table grape
		*Grapefruit | citrus tree
		Green grape
		Green sapote | tree
		Greengage = Gage | stone tree
		*Guava | tree
		Guavaberry | tree berry
		Hackberry | stone? tree berry
		Hala fruit | tree
		Hami melon = Hami | melon
		Hardy kiwi = Kiwi berry | berry?
		Hassaku | citrus tree
		Hawthorn berry = Hawthorn, Haw | stone? tree berry?
		Highbush cranberry | stone? berry
		Honeyberry = Haskap, Haskap berry | berry?
		*Honeydew melon = *Honeydew | melon
		Huckleberry | berry
		Hyuganatsu | citrus tree
		Ice cream bean = Inga | tree
		Illawarra plum | tree
		Imbe | tree
		Indian gooseberry = Amla | stone tree berry?
		Iyokan | citrus tree
		Jaboticaba = Jabuticaba, Brazilian grape | tree
		Jackfruit | tree
		Jaffa orange = Jaffa | citrus tree
		Java plum = Jambolan, Jamun, Jambul | stone? tree
		Jocote = Red mombin, Spanish plum | stone tree
		Jostaberry | berry
		Jujube = Chinese date, Red date | stone tree
		Juneberry = Serviceberry, Saskatoon berry, Saskatoon, Shadberry | tree? berry?
		Juniper berry = Juniper | tree? berry?
		Kabosu | citrus tree
		Kakadu plum = Gubinge | stone tree
		Karkalla = Pigface
		Kei apple | tree?
		Key lime = Mexican lime | citrus tree
		Kinnow | citrus tree
		Kiwano = Horned melon, Horned cucumber | melon?
		*Kiwi = *Kiwifruit, Chinese gooseberry | berry?
		Kokum | tree
		Korean melon = Oriental melon, Chamoe | melon
		Kumquat = Cumquat | citrus tree
		Langsat = Lanzones, Longkong, Duku | tree
		*Lemon | citrus tree
		Lemonade berry | stone? berry
		Lilly pilly = Riberry | tree berry?
		*Lime | citrus tree
		Limequat | citrus tree
		Loganberry | berry
		Longan | stone? tree
		Loquat = Japanese medlar | stone? tree
		Lucuma | tree
		*Lychee = Litchi, Litchee, Lichi | stone? tree
		Makrut lime = Kaffir lime | citrus tree
		Mamey sapote = Mamey | stone? tree
		*Mandarin = *Mandarin orange, Mandarine | citrus tree
		*Mango | stone tree
		Mangosteen | tree
		Manila mango | stone tree
		Maqui berry = Maqui | tree? berry?
		*Maraschino cherry | stone tree
		Marionberry | berry
		Marula = Marula fruit | stone tree
		Mayapple
		Maypop
		Medlar | tree
		Melogold | citrus tree
		*Melon | melon
		Meyer lemon | citrus tree
		Minneola = Honeybell | citrus tree
		Mirabelle = Mirabelle plum | stone tree
		Miracle fruit = Miracle berry | tree? berry?
		Monstera fruit = Monstera
		Moon drop grape
		Morello cherry = Morello | stone tree
		Mulberry = Black mulberry, White mulberry, Red mulberry | tree berry
		Muntries = Emu apple
		Murcott = Honey tangerine | citrus tree
		Muscadine = Scuppernong, Muscadine grape
		Muscat grape = Muscat
		Muskmelon | melon
		Nance | stone tree
		Nannyberry | tree? stone? berry
		Naranjilla = Lulo
		Navel orange = Navel | citrus tree
		*Nectarine | stone tree
		Noni = Noni fruit | tree?
		Ogen melon = Ogen | melon
		Olallieberry | berry
		*Olive | stone tree
		*Orange = Sweet orange | citrus tree
		Orangelo = Chironja | citrus tree
		Oregon grape
		Oroblanco = Sweetie | citrus tree
		*Papaya = Papaw, Pawpaw | tree?
		*Passion fruit = Maracuya
		*Peach | stone tree
		Peach palm fruit = Peach palm | stone tree
		Peanut butter fruit | tree
		*Pear | tree
		Pepino = Pepino melon, Melon pear | melon?
		Pequi | stone tree
		Persian lime = Tahiti lime | citrus tree
		Persian melon | melon
		*Persimmon = *Sharon fruit, Kaki, Fuyu, Hachiya, Fuyu persimmon | tree
		*Pineapple = Ananas
		Pineberry | berry
		*Pink grapefruit | citrus tree
		*Plantain | tree?
		*Plum | stone tree
		Plumcot | stone tree
		Pluot | stone tree
		*Pomegranate | tree?
		Pomelo = Pummelo, Pommelo, Shaddock | citrus tree
		Pond apple | tree
		Ponkan | citrus tree
		Prickly pear = Cactus pear, Cactus fruit, Barbary fig
		Prune plum = Prune | stone tree
		Pulasan | stone? tree
		Pumpkin
		*Quince | tree
		Rainier cherry | stone tree
		Raisin
		Rambutan | stone? tree
		Rangpur = Rangpur lime | citrus tree
		*Raspberry | berry
		Red banana | tree?
		Red grape
		Red plum | stone tree
		*Redcurrant
		*Rhubarb
		Rose apple = Malay apple, Wax apple, Water apple, Java apple, Bell apple, Wax jambu | tree
		Rose hip
		Rowan berry = Rowan | tree berry?
		Ruby grapefruit = Ruby red grapefruit, Red grapefruit | citrus tree
		Saguaro fruit
		Salak = Snake fruit | tree?
		Salal berry = Salal | berry?
		Salmonberry | berry
		Santa Claus melon = Piel de sapo, Christmas melon, Toadskin melon | melon
		Santol | tree
		Sapodilla = Chikoo, Naseberry, Sapota | tree berry?
		*Satsuma = Satsuma mandarin, Satsuma orange | citrus tree
		Sea buckthorn = Seaberry, Sea buckthorn berry | tree? stone? berry?
		Sea grape | stone?
		Silvanberry | berry
		Silverberry = Autumn olive, Autumn berry | tree? stone? berry?
		Sloe | stone tree?
		Snap melon | melon
		Snowberry | berry
		Sour cherry = Tart cherry | stone tree
		Soursop = Guanabana, Graviola | tree
		Spanish lime = Mamoncillo, Guinep, Genip, Quenepa | stone? tree
		Sprite melon | melon
		Star apple = Caimito, Cainito | tree
		Star fruit = *Carambola | tree
		*Strawberry | berry
		Strawberry guava = Cattley guava | tree? berry?
		Strawberry tree fruit = Arbutus berry, Arbutus | tree berry?
		Sudachi | citrus tree
		Sugar apple = Sweetsop | tree
		Sugar melon | melon
		Sultana
		Sumo citrus = Dekopon, Sumo orange, Sumo mandarin, Sumo | citrus tree
		Sunberry | berry
		Surinam cherry = Pitanga, Brazilian cherry | stone? tree?
		Sweet cherry | stone tree
		Sweet lemon = Sweet lime, Mosambi, Sweet limetta | citrus tree
		Tamarillo = Tree tomato | tree?
		Tamarind | tree
		Tangelo | citrus tree
		*Tangerine | citrus tree
		Tangor | citrus tree
		Tayberry | berry
		Teaberry = Wintergreen berry, Checkerberry | berry
		Temple orange | citrus tree
		Thimbleberry | berry
		Tomato
		Tummelberry | berry
		Ugli fruit = Ugli | citrus tree
		Ume = Japanese apricot, Japanese plum | stone tree
		Valencia orange = Valencia | citrus tree
		Victoria plum | stone tree
		Wampee = Wampi | tree
		*Watermelon | melon
		White grape
		White nectarine | stone tree
		White peach | stone tree
		White sapote = Casimiroa | tree
		Whitecurrant
		Wild blueberry | berry
		Wild cherry = Gean | stone tree
		Wild strawberry = Alpine strawberry | berry
		Wineberry = Japanese wineberry | berry
		Winter melon = Wax gourd, Ash gourd | melon?
		Wonderberry | berry
		Yangmei = Chinese bayberry, Yumberry, Bayberry, Waxberry | stone tree berry?
		Yellow mombin = Hog plum | stone tree
		Yellow peach | stone tree
		Yellow watermelon | melon
		Youngberry | berry
		Yubari melon = Yubari king | melon
		Yuzu | citrus tree
	`,
	wrong: [
		{
			say: ["Granny Smith", "Golden Delicious", "Red Delicious", "Pink Lady", "Gala", "Royal Gala", "Braeburn", "Fuji", "Honeycrisp", "Bramley", "Cox", "Jazz apple", "McIntosh"],
			why: "That's a kind of apple.",
		},
		{ say: ["Bosc", "Bartlett", "Comice", "Anjou", "Williams pear"], why: "That's a kind of pear." },
		{
			say: ["Aubergine", "Eggplant", "Bell pepper", "Pepper", "Courgette", "Zucchini", "Squash", "Butternut squash", "Okra", "Chilli", "Marrow"],
			why: "A botanist calls that a fruit, but in the kitchen it's a vegetable.",
		},
		{ say: ["Almond", "Walnut", "Cashew", "Peanut", "Pistachio", "Hazelnut", "Pecan", "Brazil nut", "Macadamia", "Chestnut"], why: "That one is sold as a nut." },
		{ say: ["Carrot", "Potato", "Beetroot", "Onion", "Lettuce", "Corn"], why: "That one is a vegetable." },
		{ say: ["Berry", "Citrus", "Citrus fruit", "Stone fruit", "Tropical fruit", "Forest fruit"], why: "That's a whole group of fruit. Name one." },
	],
});
