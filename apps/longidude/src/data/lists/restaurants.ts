import { list } from "../list.ts";

// Any chain with several branches, now or in the past, where people sit down or queue for food or a drink made to order:
// coffee, ice cream, doughnut, bubble tea and bakery chains too, and pub chains known for their meals. Shops that also
// sell food, food brands and the companies behind the chains are out. "mainly" follows what a chain is best known for, and
// is "?" where another food has as good a claim. "us" is where the first branch opened, "?" where the story starts twice.
// "The" is left off names, since a player may type it or not.
export default list({
	id: "restaurants",
	one: "restaurant or cafe chain",
	source: [
		"https://en.wikipedia.org/wiki/List_of_restaurant_chains",
		"https://en.wikipedia.org/wiki/List_of_restaurant_chains_in_the_United_States",
		"https://en.wikipedia.org/wiki/List_of_fast_food_restaurant_chains",
		"https://en.wikipedia.org/wiki/List_of_casual_dining_restaurant_chains",
		"https://en.wikipedia.org/wiki/List_of_coffeehouse_chains",
		"https://github.com/osmlab/name-suggestion-index",
	],
	checked: "2026-12-22",
	facts: {
		burger: { ask: "restaurant chain known mainly for burgers", miss: "That one isn't known mainly for burgers." },
		pizza: { ask: "restaurant chain known mainly for pizza", miss: "That one isn't known mainly for pizza." },
		chicken: { ask: "restaurant chain known mainly for chicken", miss: "That one isn't known mainly for chicken." },
		mexican: { ask: "restaurant chain known for Mexican food", miss: "That one isn't known for Mexican food." },
		coffee: { ask: "coffee shop chain", miss: "That one isn't a coffee shop chain." },
		us: { ask: "restaurant chain that began in the US", miss: "That one didn't begin in the US." },
	},
	names: `
		241 Pizza | pizza
		7 Brew = 7 Brew Coffee, Seven Brew | coffee us
		85°C Bakery Cafe = 85C Bakery | coffee?
		99 Restaurant = Ninety Nine, Ninety Nine Restaurant & Pub | us
		*A&W = A&W Restaurants | burger us
		Aberdeen Angus Steak House = Angus Steakhouse, Aberdeen Angus Steak Houses
		Abrakebabra
		Abuelo's | mexican us
		Ajisen Ramen
		All Bar One
		AMT Coffee | coffee
		Andy's Frozen Custard = Andy's | us
		Anthony's Coal Fired Pizza = Anthony's | pizza us
		Apache Pizza = Apache | pizza
		*Applebee's = Applebee's Neighborhood Grill & Bar | us
		% Arabica | coffee
		*Arby's | us
		Arctic Circle | burger us
		Arthur Treacher's = Arthur Treacher's Fish & Chips | us
		*ASK Italian = *ASK, ASK Pizza | pizza?
		*Au Bon Pain | coffee? us
		*Auntie Anne's = Auntie Anne's Pretzels | us
		Back Yard Burgers | burger us
		Bahama Breeze | us
		*Baja Fresh | mexican us
		Bakers Delight
		Barburrito | mexican
		Bar Louie | us
		*Baskin-Robbins = 31 Flavors | us
		Bâton Rouge
		BeaverTails
		*Beefeater
		Beef O'Brady's | us
		Belgo
		*Bella Italia = Bella Pasta
		*Ben & Jerry's | us
		*Benihana | us?
		*Bennigan's | us
		Ben's Cookies
		Berni Inn
		Bertucci's | pizza us
		Betty's Burgers | burger
		*Bewley's = Bewley's Café | coffee
		Big Boy = Bob's Big Boy, Big Boy Restaurants, Frisch's Big Boy, Frisch's | burger us
		Biggby Coffee = Biggby | coffee us
		Big Smoke Burger | burger
		*Bill's
		*BJ's = BJ's Restaurant & Brewhouse, *BJ's Brewhouse | pizza? us
		Black Angus = Black Angus Steakhouse | us
		*Black Bear Diner | us
		Black Rock Coffee = Black Rock Coffee Bar | coffee us
		Black Sheep Coffee = Black Sheep | coffee
		Blake's Lotaburger = Lotaburger | burger us
		Blank Street = Blank Street Coffee | coffee us
		*Blaze Pizza = Blaze | pizza us
		*Blimpie | us
		*Blue Bottle Coffee = Blue Bottle | coffee us
		Bobby's Burger Palace = Bobby's Burgers | burger us
		*Bob Evans | us
		Bodean's = Bodean's BBQ
		Boiling Crab | us
		*Bojangles | chicken us
		Bonanza Steakhouse = Bonanza | us
		*Bonchon = Bonchon Chicken | chicken
		*Bonefish Grill = Bonefish | us
		Boojum | mexican
		Booster Juice
		*Boost Juice = *Boost
		*Boston Market = Boston Chicken | chicken us
		*Boston Pizza | pizza
		Boston Tea Party | coffee
		Braum's | burger? us
		Bread Street Kitchen
		Breakfast Club
		BrewDog
		*Brewers Fayre
		*Brio = Brio Tuscan Grille, Brio Italian Grille | us
		Browns = Browns Brasserie
		Browns Socialhouse
		*Bruegger's = Bruegger's Bagels | us
		Brumby's = Brumby's Bakery
		Bruster's = Bruster's Ice Cream, Bruster's Real Ice Cream | us
		*Bubba Gump = *Bubba Gump Shrimp Company, Bubba Gump Shrimp | us
		Buca di Beppo = Buca | us
		Buddy's Pizza = Buddy's | pizza us
		Buffalo Grill
		*Buffalo Wild Wings = *~BWW, ~BW3, *B-Dubs | chicken us
		Bunsen | burger
		Burger & Lobster | burger?
		Burger Chef | burger us
		BurgerFi | burger us
		BurgerFuel | burger
		*Burger King = ~BK | burger us
		Burger's Priest | burger
		Burgerville | burger us
		Burrito Boyz | mexican
		Butlers Chocolate Café = Butlers | coffee?
		Byron = *Byron Burgers, Byron Hamburgers | burger
		Cactus Club = Cactus Club Cafe
		Cafe Coffee Day | coffee
		Cafe Rio | mexican us
		*Café Rouge
		Café Zupas = Zupas | us
		*Caffè Nero = *Nero | coffee
		Caffè Ritazza = Ritazza | coffee
		*California Pizza Kitchen = *~CPK | pizza us
		Camile = Camile Thai
		*Capital Grille | us
		Capriotti's = Capriotti's Sandwich Shop | us
		*Captain D's | us
		*Caribou Coffee = Caribou | coffee us
		*Carl's Jr. = Carl's Junior | burger us
		*Carluccio's
		*Carrabba's = *Carrabba's Italian Grill | us
		Carrows | us
		*Carvel | us
		Casa Bonita | mexican us
		*Cava | us
		Chaiiwala | coffee?
		*Charleys Philly Steaks = Charleys, Charleys Cheesesteaks | us
		Chatime
		Cheba Hut | us
		*Checkers | burger us
		Cheddar's = *Cheddar's Scratch Kitchen | us
		Cheeburger Cheeburger | burger us
		Cheeseburger in Paradise | burger us
		*Cheesecake Factory | us
		Chef & Brewer
		Chester's = Chester's Chicken | chicken us
		*Chevys = Chevys Fresh Mex | mexican us
		Chez Ashton
		*Chi-Chi's | mexican us
		Chicken Cottage | chicken
		Chicken Guy! | chicken us
		Chicken Licken | chicken
		*Chicken Salad Chick | chicken us
		Chicken Treat | chicken
		*Chick-fil-A | chicken us
		Chilango | mexican
		*Chili's = Chili's Grill & Bar | mexican? us
		*Chipotle = *Chipotle Mexican Grill | mexican us
		*Chiquito = *Chiquitos | mexican
		Chopped = Freshly Chopped
		*Chopstix = Chopstix Noodle Bar
		Chopt | us
		Chowking
		*Chuck E. Cheese = Chuck E. Cheese's, Chucky Cheese | pizza? us
		*Church's Chicken = *Church's, Church's Texas Chicken, Texas Chicken | chicken us
		*Chuy's | mexican us
		*Cicis = Cicis Pizza | pizza us
		*Cinnabon | us
		Claim Jumper | us
		CoCo = CoCo Fresh Tea & Juice
		CoCo Ichibanya = Curry House CoCo Ichibanya
		Coco's = Coco's Bakery | us
		Coffee#1 = Coffee Number One | coffee
		*Coffee Bean & Tea Leaf = Coffee Bean | coffee us
		Coffee Beanery | coffee us
		*Coffee Club | coffee
		*Coffee Republic | coffee
		Coffee Time | coffee
		Cold Rock = Cold Rock Ice Creamery
		*Cold Stone Creamery = *Cold Stone | us
		Cook Out | burger? us
		Cooper's Hawk = Cooper's Hawk Winery & Restaurant | us
		Cora = Chez Cora, Cora's
		Corner Bakery = *Corner Bakery Cafe | coffee? us
		Cosi | coffee? us
		*Costa Coffee = *Costa | coffee
		Cosy Club
		*Côte = *Côte Brasserie
		Counter = Counter Burger | burger us
		Cows = Cows Ice Cream
		*Cracker Barrel = Cracker Barrel Old Country Store | us
		Creams = Creams Cafe
		Crown Fried Chicken | chicken us
		*Crumbl = *Crumbl Cookies | us
		Crust Pizza = Crust, Crust Gourmet Pizza | pizza
		*Culver's | burger us
		*Dairy Queen = *~DQ, DQ Grill & Chill | burger? us
		*Dave & Buster's | us
		*Dave's Hot Chicken = Dave's | chicken us
		Debonairs = Debonairs Pizza | pizza
		Del Frisco's = Del Frisco's Double Eagle Steakhouse | us
		*Del Taco | mexican us
		*Denny's | us
		*Dickey's = *Dickey's Barbecue Pit | us
		Dick's Drive-In = Dick's | burger us
		Dick's Last Resort | us
		*Din Tai Fung
		Dippin' Dots | us
		*Dishoom
		Dixy Chicken = Dixy | chicken
		Dog Haus | us
		*Domino's = *Domino's Pizza | pizza us
		Donatos = Donatos Pizza | pizza us
		Don Pablo's | mexican us
		*Donut King | coffee?
		Duck Donuts | us
		*Dunkin' = *Dunkin' Donuts, Dunkin' Doughnuts | coffee us
		*Dutch Bros = Dutch Bros Coffee, Dutch Brothers | coffee us
		Eagle Boys = Eagle Boys Pizza | pizza
		Earl of Sandwich | us
		Earls = Earls Kitchen & Bar
		East Side Mario's | us?
		EAT | coffee?
		Eat'n Park | us
		Ed Debevic's | us
		Eddie Rocket's = Eddie Rockets Diner | burger
		Edo Japan
		Ed's Easy Diner | burger?
		*Einstein Bros. Bagels = Einstein Bagels, Einstein Bros | coffee? us
		El Chico | mexican us
		Elephant Bar | us
		El Jannah | chicken
		*El Pollo Loco | chicken mexican? us?
		*El Torito | mexican us
		*Esquires = Esquires Coffee | coffee
		*Famous Dave's = Famous Dave's Bar-B-Que | us
		Farrell's = Farrell's Ice Cream Parlour | us
		Fat Bastard Burrito = Fat Bastard | mexican
		Fatburger | burger us
		Fat Hippo | burger
		*Fazoli's | us
		Filiberto's | mexican us
		*Firehouse Subs = Firehouse | us
		*First Watch | us
		*Five Guys = Five Guys Burgers and Fries | burger us
		Flat Iron
		Fleming's = Fleming's Steakhouse, Fleming's Prime Steakhouse & Wine Bar | us
		*Fogo de Chão = Fogo
		Fosters Freeze | burger? us
		Four Star Pizza | pizza
		Franco Manca | pizza
		*Frankie & Benny's
		Freddy's = Freddy's Frozen Custard, Freddy's Frozen Custard & Steakburgers | burger us
		Freebirds = Freebirds World Burrito | mexican us
		Freshii
		Freshslice Pizza = Freshslice | pizza
		*Friendly's = Friendly's Ice Cream | us
		*Fuddruckers | burger us
		Fuzzy's Taco Shop = Fuzzy's | mexican us
		Gail's = *Gail's Bakery | coffee?
		Gaucho
		Gelatissimo
		Gelato Messina = Messina
		Georgie Pie
		German Doner Kebab = ~GDK
		Giggling Squid
		Gino's East | pizza us
		Giordano's = Giordano's Pizzeria | pizza us
		Giraffe = Giraffe World Kitchen
		*Gloria Jean's = *Gloria Jean's Coffees | coffee us
		*Godfather's Pizza = Godfather's | pizza us
		*Golden Corral | us
		Golden Krust | us
		*Gong Cha
		*Gourmet Burger Kitchen = ~GBK | burger
		Graeter's = Graeter's Ice Cream | us
		Great American Cookies = Great American Cookie Company | us
		Green Burrito = Red Burrito | mexican us
		*Greggs = Greggs the Baker | coffee?
		*Grill'd | burger
		Grimaldi's = Grimaldi's Pizzeria | pizza us
		Grind = Shoreditch Grind | coffee
		Ground Round | us
		Gus's Fried Chicken = Gus's World Famous Fried Chicken, Gus's | chicken us
		*Guzman y Gomez = *~GYG | mexican
		Gyu-Kaku
		*Häagen-Dazs | us
		Habit Burger = *Habit Burger Grill, Habit | burger us
		Haidilao = Haidilao Hot Pot
		*Halal Guys | chicken? us
		Handel's = Handel's Ice Cream | us
		Handmade Burger Co. = Handmade Burger Company | burger
		*Hardee's | burger us
		*Hard Rock Cafe = Hard Rock | burger?
		Harold's Chicken Shack = Harold's Chicken, Harold's | chicken us
		*Harry Ramsden's
		*Harvester
		*Harvey's | burger
		Hash House a Go Go | us
		Hattie B's = Hattie B's Hot Chicken | chicken us
		Hawksmoor
		Heavenly Desserts
		Hell Pizza | pizza
		Hero Certified Burgers = Hero Burger | burger
		Hesburger | burger
		Hog's Breath Cafe = Hog's Breath
		HomeTown Buffet | us
		Honest Burgers | burger
		Honey Baked Ham = HoneyBaked Ham Company | us
		*Hooters | chicken? us
		Hopdoddy = Hopdoddy Burger Bar | burger us
		Horn & Hardart | us
		Hot Dog on a Stick | us
		Houlihan's | us
		House of Blues | us
		*Houston's = Hillstone | us
		*Howard Johnson's = HoJo's | us
		*Huddle House | us
		Hudsons Coffee = Hudsons | coffee
		HuHot = HuHot Mongolian Grill | us
		*Hungry Horse
		Hungry Howie's = *Hungry Howie's Pizza | pizza us
		*Hungry Jack's | burger
		Hunt Brothers Pizza = Hunt Brothers | pizza us
		Hwy 55 = Hwy 55 Burgers Shakes & Fries, Highway 55 | burger us
		*IHOP = *International House of Pancakes | us
		Ike's = Ike's Love & Sandwiches | us
		Il Fornaio | us
		Imo's Pizza = Imo's | pizza us
		*In-N-Out Burger = *In-N-Out | burger us
		Insomnia = Insomnia Coffee, Insomnia Coffee Company | coffee
		*Insomnia Cookies | us
		Intelligentsia = Intelligentsia Coffee | coffee us
		Ippudo
		Islands = Islands Fine Burgers & Drinks | burger us
		*Itsu
		*Ivy = Ivy Collection
		Jack Astor's = Jack Astor's Bar & Grill
		*Jack in the Box | burger us
		Jack's | burger? us
		Jamaica Blue | coffee
		*Jamba = *Jamba Juice | us
		*Jamie's Italian
		Jason's Deli | us
		Jeni's = Jeni's Splendid Ice Creams, Jeni's Ice Cream | us
		*Jersey Mike's = *Jersey Mike's Subs | us
		*Jet's Pizza = Jet's | pizza us
		*Jimmy John's | us
		Jinya = Jinya Ramen Bar | us
		Joe & The Juice | coffee?
		*Joe's Crab Shack | us
		Joey = Joey Restaurants
		*Johnny Rockets | burger us
		John's Incredible Pizza = John's Incredible Pizza Company | pizza us
		*Jollibee | chicken?
		Juan Valdez = Juan Valdez Café | coffee
		Jugo Juice
		Juice It Up! | us
		Just Salad | us
		Kaspa's = Kaspa's Desserts
		*Keg = *Keg Steakhouse, Keg Steakhouse & Bar
		Kelly's Roast Beef | us
		Kelseys = Kelseys Original Roadhouse
		Kennedy Fried Chicken | chicken us
		*Kenny Rogers Roasters = Kenny Rogers | chicken us
		*KFC = *Kentucky Fried Chicken | chicken us
		Knoops | coffee?
		*Krispy Kreme = Krispy Kreme Doughnuts | coffee? us
		Krispy Krunchy Chicken = Krispy Krunchy | chicken us
		*Krystal | burger us
		Kung Fu Tea | us
		Kura Sushi = Kura
		La Belle Province = Belle Province | burger?
		La Colombe = La Colombe Coffee Roasters | coffee us
		*La Madeleine | coffee? us
		La Michoacana = La Michoacana Ice Cream
		L&L Hawaiian Barbecue | us
		Landry's = Landry's Seafood | us
		La Porchetta | pizza
		LaRosa's = LaRosa's Pizzeria | pizza us
		*Las Iguanas | mexican?
		La Tasca
		Lazy Dog = Lazy Dog Restaurant & Bar | us
		Ledo Pizza = Ledo | pizza us
		Lee's Famous Recipe Chicken = Lee's Chicken | chicken us
		*Legal Sea Foods | us
		Leo Burdock = Burdock's
		*Leon | burger?
		Le Pain Quotidien = Pain Quotidien | coffee?
		Levain Bakery = Levain | us
		*Little Caesars = *Little Caesars Pizza | pizza us
		*Little Chef
		Loch Fyne
		*Logan's Roadhouse = Logan's | us
		Lone Star Steakhouse = Lone Star, Lone Star Steakhouse & Saloon | us
		*LongHorn Steakhouse = *LongHorn | us
		*Long John Silver's = Long John Silver | us
		Lord of the Fries | burger?
		Lotteria | burger
		Lou Malnati's = Lou Malnati's Pizzeria | pizza us
		Loungers
		Loving Hut
		*Luby's | us
		Luckin Coffee = *Luckin | coffee
		Luke's Lobster | us
		Lum's | us
		Lyons Corner House = Lyons, Lyons Tea Shop, J. Lyons
		Mad Mex | mexican
		*Maggiano's = *Maggiano's Little Italy | us
		Magnolia Bakery | us
		Maid-Rite | burger? us
		*Manchu Wok
		Mandarin = Mandarin Restaurant
		Mang Inasal | chicken
		*Marble Slab Creamery = Marble Slab | us
		*Marco's Pizza = Marco's | pizza us
		*Margaritaville = Jimmy Buffett's Margaritaville | us
		*Marie Callender's | us
		Marugame Udon = Marugame Seimen
		Mary Brown's = Mary Brown's Chicken | chicken
		Mastro's = Mastro's Steakhouse | us
		Max Brenner
		Max Burgers = Max Hamburgers | burger
		*McAlister's Deli = McAlister's | us
		*McCafé | coffee us?
		McCormick & Schmick's | us
		*McDonald's = *Mickey D's, *Maccas, Micky D's, Maccy D's, McD's | burger us
		*Medieval Times | us?
		Mellow Mushroom | pizza us
		*Melting Pot | us
		Menchie's = *Menchie's Frozen Yogurt | us
		Michel's Patisserie = Michel's | coffee?
		Mikes | pizza?
		Milano | pizza
		Milestones = Milestones Grill & Bar
		*Miller & Carter = Miller & Carter Steakhouse
		Miller's Ale House = Ale House | us
		Millie's Cookies
		Mimi's Cafe = Mimi's | us
		Mission BBQ | us
		Miss Millie's = Miss Millie's Fried Chicken | chicken
		Mister Donut | coffee? us
		Mixue = Mixue Ice Cream & Tea
		Mmmuffins
		*MOD Pizza = MOD | pizza us
		*Moe's Southwest Grill = *Moe's | mexican us
		Montana's = Montana's BBQ & Bar, Montana's Cookhouse
		Mooyah | burger us
		Morley's | chicken
		*Morton's = *Morton's Steakhouse, Morton's The Steakhouse | us
		MOS Burger | burger
		Mountain Mike's = Mountain Mike's Pizza | pizza us
		Mowgli = Mowgli Street Food
		Moxies
		*MrBeast Burger | burger us
		Mr. Gatti's = Mr. Gatti's Pizza, Gatti's Pizza | pizza us
		Mr. Mikes = Mr. Mikes Steakhouse
		*Mrs. Fields = Mrs. Fields Cookies | us
		Mr. Sub
		Mucho Burrito | mexican
		*Muffin Break | coffee?
		Mugg & Bean | coffee
		Muzz Buzz | coffee
		*Nando's | chicken
		*Nathan's Famous = *Nathan's | us
		New York Fries
		Noah's Bagels = Noah's New York Bagels | us
		*Nobu | us
		Noodle Box
		*Noodles & Company | us
		Nothing Bundt Cakes = Nothing Bundt Cake | us
		O'Briens = O'Briens Irish Sandwich Bar, O'Briens Sandwich Café
		*O'Charley's | us
		Old Chicago = Old Chicago Pizza | pizza us
		Old Country Buffet | us
		*Old Spaghetti Factory = Spaghetti Factory | us
		OldTown White Coffee = OldTown | coffee
		*Olive Garden = Olive Garden Italian Kitchen | us
		O'Neill's
		*On the Border = On the Border Mexican Grill & Cantina | mexican us
		*Oporto | chicken
		*Orange Julius | us
		Orange Leaf | us
		Original Joe's
		*Original Pancake House | us
		Original Tommy's = Tommy's | burger us
		*Outback Steakhouse = *Outback | us
		Palm = Palm Restaurant | us
		Panago = Panago Pizza | pizza
		Pancake Parlour
		Pancakes on the Rocks
		Pancheros = Pancheros Mexican Grill | mexican us
		*Panda Express | us
		*Panera Bread = *Panera | coffee? us
		Papa Gino's | pizza us
		*Papa John's = *Papa John's Pizza | pizza us
		*Papa Murphy's = Papa Murphy's Pizza | pizza us
		Pappadeaux = Pappadeaux Seafood Kitchen | us
		Pappasito's = Pappasito's Cantina | mexican us
		*Paris Baguette | coffee?
		Patisserie Valerie | coffee?
		Patty & Bun | burger
		Paul = Paul Bakery | coffee?
		PDQ | chicken us
		*Peet's Coffee = *Peet's, Peet's Coffee & Tea | coffee us
		*Pei Wei = Pei Wei Asian Kitchen, Pei Wei Asian Diner | us
		Penn Station = Penn Station East Coast Subs | us
		Pepe's Piri Piri = Pepe's | chicken
		Pepper Lunch
		*Perkins = Perkins Restaurant & Bakery | us
		Peter Piper Pizza = Peter Piper | pizza us
		*P.F. Chang's = P.F. Chang's China Bistro | us
		*Philz Coffee = Philz | coffee us
		*Pho
		Piccadilly = Piccadilly Cafeteria | us
		Pie Face
		Pie Five | pizza us
		Pieminister
		Pieology | pizza us
		*Pinkberry | us
		Pita Pit
		Pitcher & Piano
		Pizza 73 | pizza
		Pizza Capers | pizza
		Pizza Delight | pizza
		*PizzaExpress | pizza
		Pizza Haven | pizza
		*Pizza Hut | pizza us
		*Pizza Inn | pizza us
		Pizzaland | pizza
		Pizza Nova | pizza
		Pizza Pilgrims | pizza
		*Pizza Pizza | pizza
		Pizza Ranch | pizza us
		PJ's Coffee = PJ's | coffee us
		*Planet Hollywood | us
		Po' Folks | us
		Pokeworks | us
		Pollo Campero | chicken
		*Pollo Tropical | chicken us
		Ponderosa = *Ponderosa Steakhouse | us
		*Popeyes = *Popeyes Louisiana Kitchen, Popeyes Chicken | chicken us
		*Portillo's | us
		Potato Corner
		*Potbelly = *Potbelly Sandwich Shop, Potbelly Sandwich Works | us
		*Pret A Manger = *Pret | coffee?
		Pretzelmaker | us
		*Prezzo | pizza?
		Primanti Bros. = Primanti Brothers | us
		PrimoHoagies | us
		Prince's Hot Chicken = Prince's Hot Chicken Shack | chicken us
		P. Terry's = P. Terry's Burger Stand | burger us
		*Qdoba = Qdoba Mexican Eats, Qdoba Mexican Grill | mexican us
		Quaker Steak & Lube | chicken? us
		Quesada = Quesada Burritos & Tacos | mexican
		*Quiznos = Quiznos Subs | us
		*Rainforest Cafe | us
		*Raising Cane's = *Cane's, Raising Cane's Chicken Fingers | chicken us
		*Rally's | burger us
		Red Barn | burger us
		*Red Lobster | us
		Red Mango | us?
		*Red Robin = Red Robin Gourmet Burgers | burger us
		*Red Rooster | chicken
		Ribs & Burgers | burger?
		*Rita's = *Rita's Italian Ice | us
		Robin's Donuts = Robin's | coffee?
		Roll'd
		*Romano's Macaroni Grill = *Macaroni Grill | us
		Rosa's Thai = Rosa's Thai Cafe
		Rosati's = Rosati's Pizza | pizza us
		Roscoe's = Roscoe's Chicken and Waffles, Roscoe's House of Chicken and Waffles | chicken us
		*Round Table Pizza = Round Table | pizza us
		Roy Rogers | burger? chicken? us
		Roy's | us
		*Rubio's = Rubio's Coastal Grill | mexican us
		Ruby's Diner = Ruby's | burger? us
		*Ruby Tuesday | us
		Rudy's = Rudy's Country Store and Bar-B-Q, Rudy's BBQ | us
		Runza | us
		*Ruth's Chris Steak House = *Ruth's Chris | us
		Ryan's = Ryan's Steakhouse, Ryan's Buffet | us
		Saladworks | us
		Salt & Straw | us
		Saltgrass = Saltgrass Steak House | us
		San Churro = Chocolateria San Churro | coffee?
		Sarku Japan | us?
		*Sbarro | pizza us
		*Schlotzsky's = *Schlotzsky's Deli | us
		Schnitz | chicken?
		*Scooter's Coffee = Scooter's | coffee us
		Scores | chicken
		Seasons 52 | us
		*Seattle's Best Coffee = Seattle's Best | coffee us
		*Second Cup = Second Cup Coffee | coffee
		Señor Frog's | mexican?
		ShakeAway
		*Shake Shack | burger us
		Shakey's = Shakey's Pizza | pizza us
		Shari's = Shari's Cafe & Pies | us
		Shipley Do-Nuts = Shipley's | us
		*Shoney's | us
		ShowBiz Pizza Place = ShowBiz Pizza | pizza us
		Silver Diner | us
		*Sizzler | us
		Sizzling Pubs
		*Skyline Chili = Skyline | us
		*Slim Chickens | chicken us
		*Slug & Lettuce
		*Smashburger | burger us
		Smith & Wollensky | us
		Smitty's
		Smoke's Poutinerie = Smoke's
		Smokey Bones | us
		*Smoothie King | us
		Snooze = Snooze an A.M. Eatery | us
		*Sonic = *Sonic Drive-In | burger? us
		Sonny's BBQ = Sonny's | us
		Soul Origin | coffee?
		Souplantation = *Sweet Tomatoes | us
		Southern Fried Chicken | chicken
		Sprinkles = Sprinkles Cupcakes | us
		Spudulike
		Spur = Spur Steak Ranches
		*Starbucks = Starbucks Coffee, Starbucks Reserve | coffee us
		Steak and Ale | us
		*Steak 'n Shake | burger us
		Steers | burger
		St-Hubert = St-Hubert BBQ, Saint-Hubert | chicken
		Sticks'n'Sushi
		STK = STK Steakhouse | us
		Stonehouse = Stonehouse Pizza & Carvery
		Strada | pizza?
		Stumptown = Stumptown Coffee Roasters, Stumptown Coffee | coffee us
		*Subway | us
		Sugar Factory | us
		Sumo Salad
		*Supermac's | burger chicken?
		Sushi Hub
		Sushi Train
		sweetFrog | us
		*Sweetgreen | us
		Swensen's = Swensen's Ice Cream | us
		Swig | us
		*Swiss Chalet | chicken
		Table Table
		*Taco Bell = T-Bell | mexican us
		*Taco Bueno | mexican us
		*Taco Cabana | mexican us
		*Taco del Mar | mexican us
		*Taco John's | mexican us
		Taco Time | mexican us
		Tastee-Freez | us
		Tatte = Tatte Bakery | coffee? us
		*TCBY = Country's Best Yogurt | us
		Ted's Montana Grill | us
		Texas de Brazil | us
		*Texas Roadhouse | us
		*TGI Fridays = *Fridays, *~TGIF | us
		Thai Express
		Tiger Sugar
		Tijuana Flats | mexican us
		Tilted Kilt | us
		*Tim Hortons = *Timmies, Tim's, Timmy's, *~Tim Ho's | coffee
		Tim Ho Wan
		Timothy's = Timothy's World Coffee | coffee
		*Toby Carvery = *Toby
		Togo's = Togo's Sandwiches | us
		Tommi's Burger Joint = Tommi's | burger
		*Tony Roma's | us
		Toppers Pizza = Toppers | pizza us
		*Torchy's Tacos = Torchy's | mexican us
		Tortilla | mexican
		Tous Les Jours | coffee?
		Trader Vic's | us
		Triple O's | burger
		*Tropical Smoothie Cafe = Tropical Smoothie | us
		True Food Kitchen = True Food | us
		Tully's = Tully's Coffee | coffee us
		Turtle Bay
		Tutti Frutti | us
		*Twin Peaks | us
		Umami Burger | burger us
		Uno Pizzeria & Grill = Pizzeria Uno, Uno, Uno Chicago Grill | pizza us
		*Upper Crust
		Van Leeuwen = Van Leeuwen Ice Cream | us
		Vapiano | pizza?
		Veggie Grill | us
		Velvet Taco | mexican us
		Victoria Station | us
		Vida e Caffè | coffee
		Village Inn | us
		*Voodoo Doughnut = *Voodoo Donuts | us
		*Waffle House | us
		*Wagamama = Wagamamas
		*Wahaca | mexican
		Wahlburgers | burger us
		Wahoo's = Wahoo's Fish Taco | mexican us
		Walkabout
		Wasabi = Wasabi Sushi & Bento
		Wayback Burgers | burger us
		*Wendy's | burger us
		Wendy's Milk Bar = Wendy's Supa Sundaes
		West Cornwall Pasty Company = West Cornwall Pasty Co.
		Western Sizzlin' | us
		*Wetherspoon = *Wetherspoons, *Spoons, J D Wetherspoon
		*Wetzel's Pretzels = Wetzel's | us
		*Whataburger | burger us
		*Which Wich | us
		*White Castle | burger us
		*White Spot | burger?
		*Wienerschnitzel = Der Wienerschnitzel | us
		Wildwood | pizza?
		*Wimpy | burger us?
		Winchell's = Winchell's Donuts | us
		*Wingstop | chicken us
		WingStreet | chicken us
		Wokinabox
		Works = Works Craft Burgers | burger
		Xi'an Famous Foods | us
		Ya Kun Kaya Toast = Ya Kun | coffee?
		*Yard House | us
		Yates = Yates's Wine Lodge
		Yogen Früz
		*Yogurtland | us
		*Yoshinoya
		*YO! Sushi
		Yum Yum Donuts | us
		*Zambrero | mexican
		Zankou Chicken = Zankou | chicken us?
		Zarraffa's Coffee = Zarraffa's | coffee
		*Zaxby's | chicken us
		Zippy's | us
		*Zizzi | pizza?
		Zoës Kitchen | us
	`,
	wrong: [
		{ say: ["Restaurant", "Fast food", "Fast food restaurant", "Cafe", "Coffee shop", "Coffee house", "Diner", "Pub", "Bar", "Bistro", "Steakhouse", "Pizzeria", "Buffet", "Takeaway", "Takeout", "Food truck", "Drive thru", "Drive through", "Ice cream shop", "Ice cream parlor", "Ice cream parlour", "Bakery", "Sandwich shop", "Deli", "Chippy", "Fish and chip shop", "Greasy spoon", "Canteen", "Cafeteria", "Food court", "Pizza place", "Pizza house", "Pizza shop", "Pizza parlor", "Burger joint", "Burger bar", "Taco shop", "Tea room", "Roadhouse", "Pancake house"], why: "That's a kind of place. Name a chain." },
		{ say: ["Burger", "Hamburger", "Pizza", "Coffee", "Chicken", "Fried chicken", "Taco", "Burrito", "Sushi", "Sandwich", "Steak", "Donut", "Doughnut", "Fries", "Hot dog", "Ice cream", "Noodles", "Kebab", "Pasta", "Fish and chips", "Tea", "Bubble tea", "Cupcake", "Bagel", "Salad", "Seafood", "Wings", "Smoothie", "Pancakes", "Waffles", "Curry", "Barbecue", "Milkshake"], why: "That's something to eat or drink. Name a chain." },
		{ say: ["Chinese", "Indian", "Mexican", "Italian", "Thai", "Japanese", "French", "Greek"], why: "That's a kind of food. Name a chain." },
		{ say: ["Big Mac", "Whopper", "Happy Meal", "McFlurry", "McNuggets", "Chicken McNuggets", "Quarter Pounder", "Egg McMuffin", "Frappuccino", "Frosty", "Blizzard", "Baconator", "Zinger", "Crunchwrap Supreme", "Blooming Onion", "Timbits"], why: "That's on a chain's menu. Name the chain." },
		{ say: ["Ronald McDonald", "Colonel Sanders", "Hamburglar", "Grimace", "Ray Kroc", "Dave Thomas", "Wendy Thomas"], why: "That's a face from a chain. Name the chain." },
		{ say: ["7-Eleven", "Seven Eleven", "Wawa", "Sheetz", "Buc-ee's", "Casey's", "Circle K", "QuikTrip", "Costco", "Costco food court", "Sam's Club", "Walmart", "Target", "Tesco", "Asda", "Sainsbury's", "Morrisons", "Waitrose", "Aldi", "Lidl", "Marks & Spencer", "M&S", "Whole Foods", "Trader Joe's", "Kroger", "Publix", "Wegmans", "Boots", "WHSmith", "Spar", "Woolworths", "Coles", "IKEA", "Harrods", "Selfridges", "Nordstrom", "Bunnings"], why: "That's a shop, even if you can eat there." },
		{ say: ["Yum Brands", "Yum", "Darden", "Restaurant Brands International", "Inspire Brands", "Whitbread", "Mitchells & Butlers", "Greene King", "Marston's", "Fuller's"], why: "That's a company that owns chains. Name one of them." },
		{ say: ["Uber Eats", "DoorDash", "Deliveroo", "Just Eat", "Grubhub", "Postmates", "Menulog", "Foodora", "Skip the Dishes", "SkipTheDishes"], why: "That one brings the food. Name who makes it." },
		{ say: ["Krusty Burger", "Krusty Krab", "Bob's Burgers", "Los Pollos Hermanos", "Central Perk", "Good Burger", "Big Kahuna Burger", "Pizza Planet", "Chum Bucket", "Burger Shot", "Cluckin' Bell", "Cluckin Bell", "Monk's Cafe", "Freddy Fazbear's Pizza", "Freddy Fazbear's", "McDowell's", "Moe's Tavern", "Hell's Kitchen"], why: "That one is only on a screen." },
		{ say: ["Nescafé", "Nespresso", "Folgers", "Maxwell House", "Keurig", "Kenco", "Douwe Egberts", "Lipton", "Coca-Cola", "Coke", "Pepsi", "Red Bull", "Heinz", "Oreo", "Magnum", "Cadbury", "Hershey's", "Nestlé", "DiGiorno", "Dr. Oetker", "Goodfella's", "Red Baron", "Birds Eye", "Tyson", "Ben's Original"], why: "That's a brand from the shops, not a restaurant chain." },
		{ say: ["Michelin", "Michelin star", "Gordon Ramsay", "Jamie Oliver", "Guy Fieri", "Wolfgang Puck", "Noma", "French Laundry"], why: "That's famous for food, but it's not a chain." },
	],
	apart: ["Burger Queen", "Cream", "Lemon", "Lion", "Lyon", "Grill", "Pandora", "Cost", "Harvest", "KitKat", "Lavazza", "Illy", "Godiva", "Lindt", "Hotel Chocolat", "Thorntons", "Winn-Dixie", "Hilton", "Holiday Inn", "Marriott", "Premier Inn", "Disney", "Topgolf", "Lego"],
	filler: ["restaurant", "restaurants", "chain"],
});
