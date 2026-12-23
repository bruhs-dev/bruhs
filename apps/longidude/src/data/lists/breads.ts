import { list } from "../list.ts";

// In: loaves, rolls, buns, flatbreads, quick breads, kinds of toast, and the pastries many people call bread, such as croissants.
// Out: cakes, donuts, crackers, pancakes, and dishes made with bread. "flat" follows Wikipedia's flatbread pages, with "?" for flat rolls
// and pancakes. "sweet" is "?" where it's only sometimes sweet, or only slightly. "seeds" is "?" where they are common but not needed.
// "fi" is "?" where another country has a fair claim, as Austria has to the croissant. "place" goes by the words in the name.
export default list({
	id: "breads",
	one: "kind of bread",
	source: [
		"https://en.wikipedia.org/wiki/List_of_breads",
		"https://en.wikipedia.org/wiki/List_of_bread_rolls",
		"https://en.wikipedia.org/wiki/List_of_American_breads",
		"https://en.wikipedia.org/wiki/List_of_British_breads",
		"https://en.wikipedia.org/wiki/Flatbread",
		"https://en.wikipedia.org/wiki/List_of_French_breads",
	],
	checked: "2026-12-22",
	facts: {
		flat: { ask: "kind of flatbread", miss: "That one isn't a flatbread." },
		roll: { ask: "bread that is a roll or a bun", miss: "That one isn't a roll or a bun." },
		sweet: { ask: "bread that is sweet", miss: "That one isn't a sweet bread." },
		seeds: { ask: "bread with fruit, nuts or seeds in or on it", miss: "That one isn't made with fruit, nuts or seeds." },
		fi: { ask: "bread that comes from France or Italy", miss: "That one doesn't come from France or Italy." },
		place: { ask: "bread named after a place", miss: "That one isn't named after a place.", named: /french|ital|english|irish|texas|hawai|chelsea|york|boston|vienna|belgian|belfast|turkish|cuban|portug|montr|francisco|scottish|swedish|norwegian|german|russian|greek|mexican|afghan|egyptian|ethiopian|armenian|vietnam|chinese|japan|hokkaido|australian|austrian|danish|swiss|georgian|moroccan|hungarian|ukrainian|brazil|spanish|bath|devon|cornish|lancashire|staffordshire|derbyshire|kentish|waterford|aberdeen|selkirk|bavarian|dresden|altamura|tuscan|mallorca|malabar|kerala|pesh|dutch|bialy|hamburg|burger|parker|southern|cheddar|asiago|pugliese|toscan/i },
	},
	names: `
		Afghan bread = Afghan naan | flat place
		Almojábana | roll?
		*Almond croissant | roll? sweet seeds fi
		Aloo naan = Potato naan | flat
		Aloo paratha = Potato paratha, Aloo ka paratha | flat
		Amish friendship bread = Friendship bread | sweet
		Anadama bread | sweet?
		Anpan = Red bean bun, Red bean bread | roll sweet seeds?
		Appam = Hopper | flat?
		Apple bread = Apple loaf, Apple cinnamon bread | sweet seeds
		Apricot bread = Apricot loaf | sweet seeds
		*Arepa | flat
		*Artisan bread
		Baati | roll?
		*Babka = Chocolate babka, Cinnamon babka | sweet seeds?
		*Bagel | roll? seeds?
		Bagel thin | flat? roll?
		*Baguette = *French stick, French baguette | fi place
		Bakarkhani | flat sweet? seeds?
		Bammy | flat
		*Banana bread = Banana loaf | sweet seeds
		*Banana muffin | sweet seeds
		*Banana nut bread = Banana walnut bread | sweet seeds
		Bánh mì = Vietnamese baguette, Vietnamese bread | place
		Bannock = Beremeal bannock | flat sweet? seeds?
		*Bao = *Bao bun, *Steamed bun, Baozi, Steamed bread | roll
		*Bap = Floury bap | roll
		Bara brith | sweet seeds
		Barbari bread = Barbari, Nan-e barbari | flat seeds?
		Barley bread
		Barm cake = Barm | roll
		Barmbrack = Brack | sweet seeds
		Batard | fi
		Batch loaf
		Bath bun | roll sweet seeds? place
		Bazlama = Turkish flatbread | flat place
		Beaten biscuit
		*Beer bread
		Belfast bap | roll place
		*Belgian bun | roll sweet seeds place
		Bhakri | flat
		Bhatura | flat
		Bialy | roll seeds? place?
		Bing = Chinese flatbread | flat place
		*Biscuit = *Buttermilk biscuit, Southern biscuit, Baking powder biscuit, Drop biscuit | place?
		Blaa = Waterford blaa | roll place
		Black bread = Russian black bread, Russian rye bread | place
		*Bloomer = White bloomer | seeds?
		*Blueberry bagel | roll? sweet? seeds
		Blueberry bread = Blueberry loaf | sweet seeds
		*Blueberry muffin | sweet seeds
		Blueberry scone | sweet seeds
		Bolani | flat
		Bolillo | roll
		Bolo do caco | flat
		Borodinsky bread = Borodinsky | sweet? seeds?
		Boston brown bread | sweet? seeds? place
		*Boule | fi
		Bran bread
		*Bran muffin | sweet? seeds?
		*Bread bowl | roll?
		*Bread roll = *Roll | roll
		*Breadstick = Grissini, Grissino, Soft breadstick, Italian breadstick | seeds? fi place
		Breakfast roll | roll
		*Brioche = Brioche loaf | sweet? fi
		*Brioche bun = Brioche roll | roll sweet? fi?
		*Brown bread = Brown loaf
		*Brown roll | roll
		*Bruschetta | fi
		Buckwheat bread
		Bulkie roll | roll
		*Bun = Bread bun | roll
		Butter naan | flat
		Butterhorn | roll sweet?
		Buttermilk bread
		Cardamom bread = Pulla | sweet
		Cardamom bun = Cardamom roll | roll sweet
		Carrot bread = Carrot loaf | sweet seeds?
		Casatiello | fi
		Cassava bread = Casabe, Yuca bread | flat
		Cemita | roll seeds
		*Challah = Challah bread, Cholla, Hallah | sweet? seeds?
		*Chapati = Chapatti | flat
		Char siu bao = *Pork bun, Barbecue pork bun, Roast pork bun | roll sweet?
		Cheddar bread = Cheddar loaf | place?
		Cheese and onion bread
		Cheese bagel = Asiago bagel, Cheddar bagel | roll? place?
		*Cheese biscuit = Cheddar biscuit, *Cheddar Bay biscuit | place?
		*Cheese bread = *Cheesy bread, Cheese loaf
		Cheese bun = Cheese roll | roll
		Cheese naan | flat
		*Cheese scone
		*Cheesy garlic bread | fi?
		*Chelsea bun | roll sweet seeds place
		Cherry bread | sweet seeds
		Chocolate bread | sweet
		*Chocolate chip bagel | roll? sweet?
		Chocolate chip bread | sweet
		*Chocolate chip muffin = *Chocolate muffin | sweet
		*Chocolate croissant = *Pain au chocolat, Chocolatine | roll? sweet fi
		Christmas bread | sweet seeds
		*Ciabatta | flat? fi
		*Ciabatta roll = Ciabatta bun | roll fi
		*Cinnamon bread = Cinnamon swirl bread, Cinnamon loaf | sweet seeds?
		*Cinnamon raisin bagel = Raisin bagel | roll? sweet? seeds
		*Cinnamon raisin bread = Cinnamon raisin swirl bread | sweet seeds
		*Cinnamon roll = *Cinnamon bun, Cinnamon swirl | roll sweet seeds?
		*Cinnamon toast = Cinnamon sugar toast | sweet
		Cloud bread = Oopsie bread | flat?
		Cloverleaf roll | roll
		*Cob = Cob loaf, Crusty cob | roll?
		Cocktail bun | roll sweet seeds
		Coco bread
		Coconut bread = Coconut loaf | sweet seeds
		Communion wafer = Communion bread, Sacramental bread, Altar bread | flat
		Concha | roll? sweet
		Corn dodger
		*Corn muffin | sweet?
		Corn pone = Pone | flat?
		*Corn tortilla | flat
		*Cornbread | sweet?
		Cornetto = Italian croissant | roll? sweet? fi place
		Cottage loaf
		Country bread = Country loaf | fi?
		Cozonac | sweet seeds
		Crackling bread = Cracklin' bread
		Cranberry bagel | roll? sweet? seeds
		*Cranberry bread = Cranberry loaf | sweet seeds
		*Cranberry muffin | sweet seeds
		Cranberry nut bread = Cranberry walnut bread | sweet? seeds
		Cranberry orange bread = Orange cranberry bread | sweet seeds
		Cream bun | roll sweet
		*Crescent roll = Crescent | roll
		Crescia | flat fi
		*Crispbread = Knäckebröd, Rye crispbread, Swedish crispbread | flat seeds? place
		*Croissant = Butter croissant | roll? sweet? fi?
		Crostini = Crostino | fi
		*Crumpet | flat?
		*Crusty bread = Crusty loaf
		*Crusty roll | roll
		*Cuban bread = Pan Cubano | place
		*Currant bun | roll sweet seeds
		Curry bread = Curry bun, Karē pan | roll?
		Damper = Australian damper | place
		Dampfnudel | roll? sweet
		Danish rye bread = Rugbrød | seeds? place
		Date bread = Date loaf | sweet seeds
		Date nut bread = Date and walnut loaf | sweet seeds
		Devonshire split = Devon split, Cornish split | roll sweet place
		Dhalpuri | flat
		*Dinner roll | roll
		Dosa = Masala dosa, Dosai | flat?
		*Double chocolate muffin | sweet
		Easter bread = Italian Easter bread | sweet seeds? fi? place
		Egg bagel | roll?
		Egg bread
		Eish baladi = Aish baladi, Egyptian flatbread | flat place
		*English muffin | flat? roll? place
		Ensaymada = Ensaïmada | roll? sweet
		*Everything bagel | roll? seeds
		Ezekiel bread | seeds?
		Farinata = Socca | flat fi
		Farl | flat
		*Farmhouse loaf = Farmhouse bread
		Ficelle | fi
		Fig bread | sweet? seeds
		Filone | fi
		*Finger roll = Bridge roll, Finger bun | roll
		*Flatbread | flat
		Flatbrød = Norwegian flatbread | flat place
		Flaxseed bread = Flax bread, Linseed bread | seeds
		*Flour tortilla | flat
		*Focaccia | flat fi
		Fougasse | flat fi
		*French bread = French loaf | fi place
		French roll | roll fi? place
		*French toast = *Eggy bread, Pain perdu | sweet? fi? place
		*Fried bread
		*Fruit bread = *Fruit loaf | sweet seeds
		*Fruit scone = Sultana scone, Raisin scone | sweet? seeds
		*Fry bread = Navajo fry bread | flat sweet?
		Garlic bagel | roll?
		*Garlic bread = Garlic baguette | fi?
		*Garlic breadstick | fi?
		*Garlic knot | roll?
		*Garlic naan | flat
		Garlic roll | roll
		*Garlic toast
		German rye bread = Roggenbrot | seeds? place
		*Gingerbread = Gingerbread loaf | sweet
		*Gluten-free bread
		Gobi paratha = Cauliflower paratha | flat
		Graham bread
		*Granary bread = Granary loaf, Malted bread | seeds?
		Greek pita | flat place
		Hallulla | flat
		*Hamburger bun = *Burger bun, Hamburger roll | roll seeds? place?
		Hard dough bread = Hardo bread
		Hard roll | roll
		Hardtack = Ship's biscuit | flat?
		*Hawaiian bread = Hawaiian sweet bread | sweet place
		*Hawaiian roll = Hawaiian bun, Hawaiian sweet roll | roll sweet place
		Hearth bread
		Herb bread
		Himbasha | flat sweet seeds?
		*Honey bun | roll sweet
		Honey oat bread | sweet?
		*Honey wheat bread | sweet?
		*Hot cross bun | roll sweet seeds
		*Hot dog bun = Hot dog roll | roll
		Hot water cornbread | flat?
		Huffkin = Kentish huffkin | roll place
		*Hush puppy
		*Iced bun | roll sweet seeds?
		Injera = Ethiopian flatbread | flat place
		Irish brown bread = Wheaten bread | place
		*Italian bread = Italian loaf | seeds? fi place
		Italian roll | roll fi? place
		Jalapeño bagel | roll? seeds?
		Jalapeño bread = Jalapeño cheese bread, Jalapeño cheddar bread | seeds? place?
		Jalapeño cornbread | sweet? seeds?
		Johnnycake = Hoecake, Journey cake | flat
		Julekake | sweet seeds
		Kachori | flat? roll?
		*Kaiser roll = Vienna roll | roll seeds? place
		Kalach | sweet?
		Keema naan | flat
		*Keto bread = Low-carb bread | seeds?
		Khachapuri = Georgian cheese bread | flat? place
		Khobz = Moroccan bread, Khubz | flat? place
		Kifli | roll?
		Kisra | flat
		Kolache | roll? sweet seeds?
		Kulcha | flat
		Kulich = Russian Easter bread | sweet seeds place
		Laccha paratha | flat
		Laffa = Taboon bread | flat
		Lagana | flat seeds
		Lahoh | flat
		Lángos = Hungarian fried bread | flat place
		Laobing | flat
		Lardy cake | sweet seeds
		Lavash = Armenian flatbread | flat seeds? place
		Lefse | flat
		Lemon bread = Lemon loaf | sweet seeds?
		Lemon poppy seed bread = Lemon poppy seed loaf | sweet seeds
		*Lemon poppy seed muffin | sweet seeds
		Lepinja = Somun | flat
		Limpa = Swedish rye bread | sweet? seeds? place
		Luchi | flat
		Makki di roti = Makki ki roti | flat
		Malawach | flat
		Mallorca = Pan de Mallorca | roll sweet place
		*Malt loaf = Malt bread, Fruited malt loaf | sweet seeds?
		Manakish = Za'atar bread, Manousheh | flat seeds?
		Manchet
		Mantou = Chinese steamed bun | roll place
		Marble rye = Marbled rye bread, Marble bread | seeds?
		Markook = Shrak, Saj bread | flat
		Marraqueta | roll?
		*Matzo = *Matzah, Matza | flat
		*Melba toast
		Melonpan = Melon bread, Melon bun | roll sweet
		Miche | fi
		Michetta | roll fi
		*Milk bread = *Japanese milk bread, Shokupan, Hokkaido milk bread, Milk loaf | sweet? place
		Milk roll | roll
		Missi roti | flat
		*Monkey bread | sweet seeds?
		Montreal bagel = Montreal-style bagel | roll? sweet? seeds? place
		Morning roll | roll
		Msemen | flat
		*Muffin | sweet? seeds?
		Muffuletta = Muffaletta | seeds fi?
		*Multigrain bread = *Multigrain, Multi-seed bread, Seven-grain bread, Nine-grain bread, Twelve-grain bread | seeds?
		*Naan = Nan, *Naan bread | flat seeds?
		*New York bagel = New York-style bagel | roll? seeds? place
		No-knead bread
		Nut bread | sweet? seeds
		*Oat bread = *Oatmeal bread | seeds?
		*Oatcake = Scottish oatcake | flat place
		*Olive bread = Olive loaf | seeds?
		*Onion bagel | roll?
		Onion bread
		*Onion roll = Onion bun | roll
		Orange bread | sweet seeds?
		Oven bottom muffin = Lancashire oven bottom | roll place
		Pain au levain = French sourdough | fi place
		Pain aux raisins | roll? sweet seeds fi
		Pain d'épices | sweet fi
		Pain de campagne = French country bread | fi place
		Pain de mie | fi
		Pampushka | roll
		Pan de coco | roll sweet seeds
		Pan de cristal = Glass bread, Crystal bread
		Pan de muerto = Day of the Dead bread | roll? sweet
		Pan dulce = Mexican sweet bread | sweet place
		Pan loaf
		Pandebono | roll?
		Pandesal | roll sweet?
		Pandoro | sweet fi
		Pane carasau | flat fi
		Pane di Altamura = Altamura bread | fi place
		Pane toscano = Tuscan bread | fi place
		*Panettone | sweet seeds fi
		*Panini = Panino, Panini roll | roll? fi
		Pão de queijo = Brazilian cheese bread, Brazilian cheese bun | roll? place
		*Paratha | flat
		*Parker House roll | roll place?
		Parotta = Porotta, Malabar parotta, Kerala parotta | flat place
		Paska = Ukrainian Easter bread | sweet seeds? place
		Pav | roll
		Peach bread | sweet seeds
		Peanut butter bread | sweet? seeds
		Pecan roll = Pecan sticky bun, Pecan bun | roll sweet seeds
		Pepperoni bread
		Pepperoni roll | roll
		Persimmon bread | sweet seeds
		*Peshwari naan = Peshawari naan | flat sweet seeds place
		Piadina = Piada | flat fi
		Pide = *Turkish bread, Turkish pide, Ramadan pide | flat seeds? place
		Pikelet | flat?
		Pineapple bread | sweet seeds
		Pineapple bun | roll sweet
		*Pita = *Pita bread, Pitta, Pitta bread, Pocket bread | flat
		Pizza bianca | flat fi
		*Plain bagel | roll?
		Plain loaf
		Plain naan | flat
		Pogača | flat?
		Pol roti = Coconut roti | flat seeds
		Popover | roll?
		*Poppadom = Papadum, Pappadam, Papad | flat
		*Poppy seed bagel | roll? seeds
		Poppy seed bread = Poppy seed loaf | sweet? seeds
		Poppy seed roll = Poppy seed bun | roll sweet? seeds
		Portuguese roll = Papo-seco | roll place
		Portuguese sweet bread = Massa sovada | sweet place
		Pot bread = Potbrood
		*Potato bread
		Potato farl = Potato scone, Tattie scone, Potato cake | flat
		*Potato roll = Potato bun | roll
		Potica = Nut roll, Povitica | roll? sweet seeds
		*Pretzel = *Soft pretzel, Bavarian pretzel, Brezel | place
		Pretzel bagel | roll?
		*Pretzel bun = Pretzel roll, Lye roll | roll
		Prosciutto bread
		Protein bread
		Pugliese = Pane pugliese | fi place
		*Pull-apart bread = Tear-and-share bread
		Pullman loaf
		*Pumpernickel | seeds?
		*Pumpernickel bagel | roll?
		*Pumpkin bread = Pumpkin loaf | sweet seeds?
		*Pumpkin muffin | sweet seeds?
		Pumpkin seed bread | seeds
		Pupusa | flat
		Puran poli | flat sweet
		*Puri = Poori | flat
		*Quick bread | sweet? seeds?
		Quinoa bread | seeds?
		Rainbow bagel | roll? sweet?
		*Raisin bread = *Raisin toast, Raisin loaf | sweet seeds
		Raisin nut bread = Walnut raisin bread, Raisin walnut bread | sweet? seeds
		Rewena bread = Māori bread
		Rice bread
		Rosemary bread
		Rosemary focaccia | flat fi
		*Roti | flat
		Roti canai = Roti prata | flat
		Rowie = Aberdeen roll, Aberdeen buttery | roll place
		Rumali roti | flat
		*Rusk | sweet?
		Rustic bread = Rustic loaf
		*Rye bread = Rye loaf | seeds?
		Rye roll | roll
		Rye sourdough
		Saffron bun = Cornish saffron bun, Lussekatt, Saint Lucia bun | roll sweet seeds place
		Sally Lunn bun = Sally Lunn | roll sweet?
		Salt bagel | roll?
		Salt-rising bread
		*San Francisco sourdough | place
		*Sandwich bread = Sandwich loaf
		*Sandwich roll = Sandwich bun | roll
		Sandwich thin | flat? roll?
		Sangak | flat seeds?
		Scali bread | seeds fi?
		Scallion pancake = Green onion pancake | flat
		Schiacciata | flat fi
		*Scone = Plain scone, Cream scone, Scottish scone, Buttermilk scone | sweet? seeds? place
		*Seeded bread = Seeded loaf, Seed bread | seeds
		Seeded roll | roll seeds
		Seeded rye bread = Jewish rye bread | seeds
		Selkirk bannock | sweet seeds place
		Semla | roll sweet seeds
		*Sesame bagel = Sesame seed bagel | roll? seeds
		Sesame seed bread = Sesame bread | seeds
		*Sesame seed bun = Sesame bun, Sesame seed roll | roll seeds
		Shaobing | flat seeds?
		Sheermal | flat sweet?
		Shotis puri | flat?
		Simit = Turkish bagel | roll? seeds place
		Siopao | roll
		Skillet cornbread | sweet?
		*Sliced bread = Sliced loaf
		*Slider bun = Slider roll | roll seeds?
		*Soda bread = *Irish soda bread | sweet? seeds? place
		Soda farl | flat
		Soft roll | roll
		Sopapilla = Sopaipilla | flat? sweet?
		*Sourdough = *Sourdough bread, *Sourdough loaf
		Sourdough bagel | roll?
		*Sourdough roll | roll
		Spanish bread | roll sweet place
		Spelt bread = Spelt loaf
		Spice bread = Spiced bread | sweet
		Spoonbread
		Sprouted bread = Sprouted grain bread, Sprouted wheat bread | seeds?
		Staffordshire oatcake = Derbyshire oatcake | flat place
		*Sticky bun = Sticky roll, Caramel roll | roll sweet seeds?
		*Stollen = Christmas stollen, Dresden stollen, Christstollen | sweet seeds place
		Stottie cake = Stottie | flat? roll?
		Strawberry bread | sweet seeds
		*Sub roll = *Hoagie roll, Submarine roll, Hero roll, Grinder roll, Sub bun, Hoagie bun | roll
		Sun-dried tomato bread = Tomato bread | seeds?
		Sunflower seed bread = Sunflower bread | seeds
		*Sweet bread | sweet seeds?
		*Sweet potato bread | sweet?
		*Sweet roll = *Sweet bun | roll sweet seeds?
		Taftan | flat
		Tandoori roti = Tandoor bread, Tandoori naan | flat
		Taralli = Tarallo | fi
		*Teacake = Toasted teacake | roll sweet seeds
		Telera | roll
		*Texas toast | place
		Thepla | flat
		Tigella | flat fi
		*Tiger bread = Dutch crunch bread, Tiger loaf, Giraffe bread, Dutch crunch | place
		Tin loaf
		*Toast = White toast, Buttered toast
		*Tortilla | flat
		Tsoureki = Greek Easter bread | sweet seeds? place
		Tunnbröd = Swedish flatbread | flat place
		*Unleavened bread | flat
		Vánočka | sweet seeds
		Veda bread | sweet
		Vetkoek
		Vienna bread = Vienna loaf | place
		Vollkornbrot | seeds?
		*Walnut bread = Walnut loaf, Pain aux noix | seeds
		Water bagel | roll?
		*Wheat bread
		Wheat roll = Whole wheat roll, Wholemeal roll | roll
		*White bread = White loaf, Sliced white
		*White roll = White bun | roll
		*Whole grain bread = Whole grain loaf | seeds?
		Whole wheat bagel = Wheat bagel | roll?
		*Whole wheat bread = *Wholemeal bread, Wholemeal loaf
		Whole wheat pita = Wholemeal pitta | flat
		Whole wheat tortilla | flat
		Wild rice bread
		*Wrap = Tortilla wrap | flat
		Yeast bread
		*Yeast roll | roll
		Yufka | flat
		Zopf
		*Zucchini bread = Courgette bread, Zucchini loaf | sweet seeds?
		Zwieback | sweet?
	`,
	apart: ["Pasta", "Bean", "Beans", "Corn", "Flat", "Hero", "Sour"],
	filler: ["bread", "breads", "loaf", "bred"],
	wrong: [
		{ say: ["Bread", "Breads", "Loaf", "Loaf of bread", "Slice of bread"], why: "That's the whole group. Name one kind." },
		{ say: ["Grilled cheese", "BLT", "Club sandwich", "Toastie", "Sub", "Hoagie", "Hot dog", "Hamburger", "Burger", "Taco", "Burrito", "Quesadilla", "Avocado toast", "Cheese on toast", "Cheese toast", "Beans on toast", "Welsh rarebit", "Lobster roll"], why: "That's a dish made with bread. Name the bread." },
		{ say: ["Pizza", "Calzone", "Stromboli", "Pizza crust", "Stuffed crust", "Quiche", "Pie", "Pizzas"], why: "That's a dish of its own, not a kind of bread." },
		{ say: ["Cake", "Pound cake", "Coffee cake", "Carrot cake", "Cupcake", "Cheesecake", "Swiss roll", "Brownie", "Fruitcake", "Angel food cake", "Sponge cake", "Rock cake", "Welsh cake", "Birthday cake"], why: "That's a cake, not a bread." },
		{ say: ["Donut", "Doughnut", "Donuts", "Doughnuts", "Danish", "Danish pastry", "Pastry", "Éclair", "Cronut", "Churro", "Strudel", "Apple turnover", "Beignet", "Bear claw", "Pop-Tart", "Baklava", "Funnel cake", "Kouign-amann"], why: "That's a pastry or fried dough, not a bread." },
		{ say: ["Cookie", "Cookies", "Shortbread", "Short bread", "Cracker", "Crackers", "Graham cracker", "Saltine", "Digestive biscuit", "Biscotti", "Rice cake", "Pita chip", "Tortilla chip", "Bagel chip"], why: "That's a cookie or a cracker, not a bread." },
		{ say: ["Pancake", "Pancakes", "Crêpe", "Waffle", "Blini", "Yorkshire pudding"], why: "That's cooked from a batter and isn't counted as a bread." },
		{ say: ["Sausage roll", "Spring roll", "Egg roll", "Sushi roll", "Pigs in a blanket", "Empanada", "Samosa", "Dumpling", "Gyoza", "Börek"], why: "That's a filling in a wrapper, not a bread." },
		{ say: ["Bread pudding", "Breadcrumbs", "Crouton", "Stuffing", "Crust", "Dough", "Sourdough starter", "Panko", "Bread sauce"], why: "That's part of a bread or made from one. Name a kind of bread." },
		{ say: ["Flour", "Butter", "Jam", "Cream cheese", "Cream", "Ham"], why: "That goes in bread or on it." },
		{ say: ["Homemade bread", "Store-bought bread", "Burnt toast", "Fresh bread", "Stale bread", "Moldy bread", "Warm bread", "Frozen bread", "Baked bread", "Organic bread"], why: "That's how a bread is made or kept, not a kind of bread." },
		{ say: ["Meatloaf", "Meat loaf"], why: "That's made of meat, whatever its shape." },
		{ say: ["Wonder Bread", "Hovis", "Warburtons", "Kingsmill", "Sunbeam", "Dave's Killer Bread", "Pepperidge Farm", "Sara Lee", "Subway", "Panera", "Greggs"], why: "That's a brand or a shop. Name a kind of bread." },
	],
});
