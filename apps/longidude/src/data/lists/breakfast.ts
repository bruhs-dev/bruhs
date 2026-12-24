import { list } from "../list.ts";

// In: food people eat for breakfast at home, in a diner or hotel, and well-known breakfasts of other countries, cereals by
// name included. Out: drinks, which have a list of their own, and restaurants.
// "cereal" is what is eaten from a box or a bowl with milk. "bread" is for anything baked or fried from flour. "sweet"
// is "?" for what can be either. "meat" takes in fish, and is "?" for dishes that only sometimes have it.
export default list({
	id: "breakfast",
	one: "something people eat for breakfast",
	source: [
		"https://en.wikipedia.org/wiki/List_of_breakfast_foods",
		"https://en.wikipedia.org/wiki/Category:Breakfast_foods",
	],
	checked: "2026-12-24",
	facts: {
		sweet: { ask: "breakfast food that is sweet", miss: "That one isn't usually sweet." },
		bread: { ask: "breakfast food made from dough or batter", miss: "That one isn't made from dough or batter." },
		egg: { ask: "breakfast dish with eggs or meat in it", miss: "That one has no eggs or meat you'd notice." },
		cereal: { ask: "breakfast cereal", miss: "That one isn't a breakfast cereal." },
	},
	names: `
		*Egg = *Eggs | egg
		*Fried egg = *Fried eggs, *Sunny-side up egg, Egg over easy, Over easy | egg
		*Scrambled eggs = *Scrambled egg | egg
		*Poached egg = *Poached eggs | egg
		*Boiled egg = *Hard-boiled egg, *Soft-boiled egg, Dippy egg | egg
		*Omelette = *Omelet, Spanish omelette, Denver omelette, Cheese omelette | egg
		Egg white omelette = *Egg whites | egg
		*Eggs Benedict = Egg Benedict | egg bread?
		Eggs Florentine | egg bread?
		Eggs Royale | egg bread?
		*Frittata | egg
		*Quiche | egg bread
		*Shakshuka | egg
		*Huevos rancheros | egg
		Huevos con chorizo | egg
		Migas | egg
		*Chilaquiles | egg?
		*Egg sandwich = *Breakfast sandwich, Egg and cheese sandwich | egg bread?
		*Egg McMuffin = *Sausage McMuffin, Breakfast muffin | egg bread?
		*Breakfast burrito = Breakfast wrap | egg bread?
		*Breakfast taco | egg
		*Egg and soldiers = Eggs and soldiers | egg bread?
		*Eggy bread = *French toast, French toast sticks | sweet bread egg?
		Egg in a hole = Toad in the hole, Egg in the basket | egg bread?
		*Bacon = Bacon rasher | egg
		Turkey bacon | egg
		Canadian bacon = Back bacon | egg
		*Bacon and eggs | egg
		*Bacon sandwich = *Bacon roll, *Bacon butty, Bacon sarnie | egg bread?
		*Bacon, egg and cheese | egg bread?
		*Sausage = *Sausages, *Breakfast sausage, *Banger | egg
		*Sausage patty = *Sausage link | egg
		*Sausage roll = Sausage sandwich, Sausage bap | egg bread
		*Sausage and egg biscuit = Sausage biscuit | egg bread
		*Ham = *Ham and eggs, *Green eggs and ham | egg
		*Steak and eggs = *Steak | egg
		Chicken fried steak = Country fried steak | egg
		*Chicken and waffles | egg bread sweet?
		*Black pudding = White pudding, Blood sausage | egg
		*Spam | egg
		*Salami = Cold cuts, *Prosciutto | egg
		*Chorizo | egg
		Scrapple = Pork roll, Taylor ham, Goetta | egg
		*Corned beef hash = *Hash | egg
		*Kipper = *Kippers | egg
		*Smoked salmon = *Lox, *Salmon | egg
		Kedgeree | egg
		*Hash brown = *Hash browns | egg?
		*Home fries = Breakfast potatoes, Fried potatoes, *Potatoes
		*Tater tots = *Potato
		*Potato pancake = Latke, Potato cake, Tattie scone, Potato scone | bread?
		Bubble and squeak
		*Baked beans = *Beans on toast, *Beans, Refried beans | sweet?
		Grilled tomato = *Tomato, Fried tomato
		*Mushroom = *Mushrooms, Fried mushrooms
		*Avocado
		*Avocado toast | bread egg?
		*Full English = *Full English breakfast, *Fry-up, Full Irish, Full Scottish, *English breakfast | egg
		*Continental breakfast | bread? sweet?
		*Breakfast casserole = Strata | egg
		*Breakfast pizza = *Pizza, *Cold pizza | egg? bread
		*Biscuits and gravy | bread egg
		*Biscuit = Buttermilk biscuit | bread sweet?
		*Grits = *Cheese grits, Shrimp and grits | egg?
		Polenta = Cornmeal mush
		*Cornbread | bread sweet?
		*Toast = *Bread, *Slice of toast, *Buttered toast | bread
		*Cheese on toast = *Cheese toast, *Grilled cheese, *Toastie | bread
		*Jam on toast = *Toast and jam | sweet bread
		*Peanut butter toast = Peanut butter on toast | bread sweet?
		*Cinnamon toast | sweet bread
		Marmite on toast = Vegemite on toast, Marmite, Vegemite | bread?
		*Raisin bread = Fruit bread, Raisin toast | sweet bread
		*Banana bread | sweet bread
		Zucchini bread = Pumpkin bread | sweet bread
		*Soda bread = *Sourdough | bread
		*Rye bread = *Pumpernickel | bread
		*Baguette = *Tartine | bread
		Brioche | bread sweet?
		*Bagel | bread
		*Bagel and cream cheese = *Bagel with cream cheese | bread
		*Bagel and lox | bread egg
		*English muffin | bread
		*Crumpet = Pikelet | bread
		*Scone | bread sweet?
		*Teacake = Hot cross bun | sweet bread
		*Muffin = Bran muffin | sweet? bread
		*Blueberry muffin | sweet bread
		*Chocolate chip muffin = Chocolate muffin, Banana muffin | sweet bread
		*Pancake = *Pancakes, *Hotcakes, *Flapjack, Flapjacks, Griddle cake | sweet bread
		*Blueberry pancake = Blueberry pancakes, Banana pancake, Banana pancakes | sweet bread
		*Chocolate chip pancake = Chocolate chip pancakes | sweet bread
		*Buttermilk pancake = Buttermilk pancakes | sweet bread
		*Dutch baby = Dutch baby pancake, German pancake | sweet bread egg?
		*Waffle = *Waffles, *Belgian waffle, *Eggo waffle | sweet bread
		*Crepe = *Crepes | sweet? bread
		Blintz = Blini | bread sweet?
		*Croissant | bread sweet?
		*Pain au chocolat = *Chocolate croissant | sweet bread
		*Almond croissant | sweet bread
		*Pastry = *Pastries, *Danish, *Danish pastry | sweet bread
		*Bear claw = Kolache | sweet bread
		*Pop-Tart = *Toaster pastry, *Pop-Tarts, *Toaster strudel | sweet bread
		*Cinnamon roll = *Cinnamon bun, *Sticky bun | sweet bread
		*Monkey bread | sweet bread
		*Donut = *Doughnut, *Donuts, *Donut hole, *Jelly donut, *Glazed donut | sweet bread
		*Beignet = Apple fritter, *Fritter | sweet bread
		*Churro = *Churros, Churros con chocolate | sweet bread
		*Coffee cake = Crumb cake | sweet bread
		*Cake = *Pound cake, *Birthday cake | sweet bread
		*Pie = *Apple pie | sweet bread
		*Strudel | sweet bread
		*Turnover = Apple turnover | sweet bread
		*Cookie = *Cookies | sweet bread
		*Biscotti = Rusk | sweet? bread
		*Croque monsieur = *Croque madame | egg bread?
		*Pretzel | bread
		*Empanada | bread egg?
		Arepa | bread
		Pupusa | bread
		*Tortilla = *Quesadilla | bread egg?
		Tamale | bread? egg?
		Pan dulce = *Concha | sweet bread
		Pao de queijo = Cheese bread | bread
		Gallo pinto = Rice and beans
		Ackee and saltfish | egg
		Bake and saltfish = Johnnycake | bread egg?
		Ful medames = Foul, *Falafel
		*Hummus
		*Pita = *Pita bread, *Flatbread | bread
		*Halloumi = *Feta, *Olives
		Simit | bread
		Borek = Burek | bread egg?
		Menemen | egg
		Paratha = Aloo paratha | bread
		*Roti = *Naan, Puri, Chapati | bread
		*Dosa = Masala dosa | bread
		Idli | bread?
		Uttapam | bread
		Upma = Poha
		Vada
		Appam = Hoppers, String hoppers | bread
		*Curry | egg?
		*Congee = Rice porridge, Jook, Arroz caldo | egg?
		*Rice = *Fried rice, *Garlic rice | egg?
		Nasi lemak | egg
		Kaya toast | sweet bread egg?
		*Dim sum = *Dumpling, *Dumplings, *Steamed bun, Baozi, Bao | bread egg?
		Youtiao = Chinese donut | bread
		Jianbing = Scallion pancake | bread egg?
		*Miso soup = *Soup
		Natto = *Tofu, Tofu scramble, Tofu pudding
		*Pho = *Noodles, *Ramen | egg?
		Banh mi = *Sandwich | bread? egg?
		Tamagoyaki = Tamago | egg
		Tapsilog = Longganisa, Silog | egg
		*Oatmeal = *Porridge, *Oats, *Porridge oats | cereal sweet?
		*Overnight oats | cereal? sweet
		Baked oatmeal | sweet cereal?
		*Cream of Wheat = Semolina, Farina | cereal sweet?
		*Granola | cereal sweet
		*Muesli = Bircher muesli | cereal sweet?
		*Granola bar = *Cereal bar, *Breakfast bar, *Protein bar, *Energy bar | sweet
		*Cereal = *Breakfast cereal | cereal sweet?
		*Corn flakes | cereal
		*Frosted Flakes = *Frosties | cereal sweet
		*Cheerios | cereal sweet?
		*Honey Nut Cheerios | cereal sweet
		*Froot Loops | cereal sweet
		*Lucky Charms | cereal sweet
		*Cinnamon Toast Crunch | cereal sweet
		*Cap'n Crunch = Captain Crunch | cereal sweet
		*Cocoa Puffs | cereal sweet
		*Cocoa Pebbles = *Fruity Pebbles | cereal sweet
		*Coco Pops = Cocoa Krispies | cereal sweet
		*Rice Krispies | cereal
		*Special K | cereal
		*Raisin Bran = *Bran flakes, *Bran, All-Bran, Sultana Bran | cereal sweet?
		*Shredded wheat = *Mini-Wheats, *Frosted Mini-Wheats, Shreddies | cereal sweet?
		*Weetabix = Weet-Bix | cereal
		*Wheaties | cereal
		*Grape-Nuts | cereal
		*Chex = Crispix | cereal
		*Kix | cereal
		*Trix | cereal sweet
		*Life | cereal sweet
		*Total | cereal
		*Apple Jacks | cereal sweet
		*Corn Pops | cereal sweet
		*Cookie Crisp | cereal sweet
		*Reese's Puffs | cereal sweet
		*Golden Grahams = Golden Nuggets | cereal sweet
		*Honey Bunches of Oats | cereal sweet
		*Honeycomb | cereal sweet
		*Honey Smacks | cereal sweet
		*Count Chocula = Boo Berry, Franken Berry | cereal sweet
		*Oreo O's | cereal sweet
		Krave | cereal sweet
		Crunchy Nut = Crunchy Nut Corn Flakes | cereal sweet
		Fiber One | cereal
		Kashi | cereal
		Puffed rice = Puffed wheat, Sugar Puffs | cereal sweet?
		Alpha-Bits | cereal sweet
		Basic 4 | cereal sweet?
		*Yogurt = *Greek yogurt, Yoghurt, *Skyr | sweet?
		*Parfait = *Yogurt parfait | sweet
		*Smoothie bowl = *Acai bowl, *Smoothie | sweet
		*Chia pudding = Chia seed pudding | sweet
		*Cottage cheese
		*Cheese = *Cream cheese
		*Butter
		*Fruit = *Fruit salad | sweet
		*Banana | sweet
		*Apple = *Applesauce | sweet
		*Orange | sweet
		*Grapefruit | sweet?
		*Berries = *Blueberries, *Strawberry, *Strawberries, *Blueberry, Raspberries | sweet
		*Melon = *Cantaloupe, *Watermelon, Honeydew | sweet
		*Mango = *Papaya, *Pineapple, *Kiwi | sweet
		*Grape = *Grapes, *Pear, *Peach | sweet
		Prune = Prunes, Stewed prunes | sweet
		*Raisin = *Raisins, *Dried fruit | sweet
		*Nuts = *Almonds
		*Jam = *Jelly, *Strawberry jam | sweet
		*Marmalade | sweet
		*Honey | sweet
		*Maple syrup = *Syrup | sweet
		*Nutella = Chocolate spread | sweet
		*Peanut butter | sweet?
		*Plantain = Fried plantain | sweet?
		Mangu = Mofongo
		*Pudding = *Rice pudding | sweet
		*Salsa = *Ketchup
		*Salad
		*Leftovers
		Spinach
		*Breakfast bowl | egg?
		Popover = Malasada, Paczki | bread
		Souffle | egg
		Kulcha = Bhatura | bread
		*Fried chicken = *Chicken | egg
		Matzo brei = Matzah brei | egg bread?
		Lefse | bread
		Loco moco | egg
		Mohinga | egg?
		Nasi goreng | egg?
		Omurice | egg
		Livermush | egg
		Pandesal | bread
		Coddled egg = Shirred egg | egg
		Potatoes O'Brien
		*McGriddle = McGriddles | egg bread
	`,
	filler: ["breakfast", "some", "fresh"],
	wrong: [{ say: ["coffee", "tea", "orange juice", "juice", "milk", "water"], why: "That's a drink. This one asks for food." }],
});
