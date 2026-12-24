import { list } from "../list.ts";

// In: kinds of store and shop, places on a high street or in a mall that sell a thing or a service. Out: chains by name,
// restaurants, except those that mostly sell to take away, and buildings that sell nothing.
// "wear" takes in shoes, jewelry and glasses. "home" is for furniture, tools and what a house needs. "service" is for
// places where you pay to have something done.
export default list({
	id: "shops",
	one: "kind of store or shop",
	source: [
		"https://en.wikipedia.org/wiki/Retail",
		"https://en.wikipedia.org/wiki/Category:Retailers_by_type_of_merchandise_sold",
	],
	checked: "2026-12-24",
	facts: {
		food: { ask: "kind of store that sells food or drink", miss: "That one doesn't mainly sell food or drink." },
		wear: { ask: "kind of store that sells things to wear", miss: "That one doesn't mainly sell things to wear." },
		home: { ask: "kind of store that sells things for the home", miss: "That one doesn't mainly sell things for the home." },
		fun: { ask: "kind of store for hobbies, games, music or books", miss: "That one isn't for hobbies, games, music or books." },
		service: { ask: "kind of shop where you pay to get something done", miss: "You don't pay to get something done at that one." },
	},
	names: `
		*Supermarket = *Grocery store, *Grocer, *Grocery, *Grocer's | food home?
		*Greengrocer = Greengrocer's, Fruit shop, Fruit and vegetable shop, Fruit stand | food
		*Farm shop = Farm stand | food
		*Farmers' market | food
		*Convenience store = *Corner store, *Corner shop, Mini-mart | food
		*Bodega | food
		*Gas station = *Petrol station, Service station, Filling station | food? service?
		*Hypermarket = Superstore | food home? wear?
		*Bakery = *Baker, *Baker's, *Bread shop | food
		Patisserie = *Cake shop, *Pastry shop | food
		*Donut shop = Doughnut shop | food
		Bagel shop | food
		*Cupcake shop | food
		Cookie shop | food
		*Butcher = *Butcher's, *Butcher shop, *Meat market | food
		*Delicatessen = *Deli | food
		*Fishmonger = *Fish market, Fish shop, Fishmonger's, Seafood market | food
		*Cheese shop = Cheesemonger | food
		Creamery = Dairy | food
		*Candy store = *Candy shop, *Sweet shop, Confectioner | food
		*Chocolate shop = *Chocolatier | food
		*Ice cream shop = *Ice cream parlor, Ice cream parlour, Gelateria | food
		*Frozen yogurt shop | food
		*Coffee shop = *Cafe, *Coffeehouse | food
		*Tea shop = Tea room | food
		*Bubble tea shop = Boba shop | food
		*Juice bar = Smoothie bar | food
		*Sandwich shop = Sub shop | food
		*Pizzeria = *Pizza shop | food
		*Chip shop = *Fish and chip shop, *Chippy | food
		*Takeaway = *Takeout | food
		*Kebab shop | food
		*Health food store = *Health food shop, Organic store | food
		*Vitamin store = Supplement store | food?
		Spice shop | food
		Popcorn shop = Fudge shop, Nut shop | food
		*Liquor store = *Off-licence, *Off-license, Bottle shop, Package store | food
		*Wine shop = Wine merchant, Wine store | food
		*Beer store | food
		*Asian supermarket = Asian grocery | food
		*Cash and carry = *Warehouse club, Wholesaler, Wholesale club | food home?
		*Department store | wear home food?
		*General store = Village shop | food home
		*Variety store = Five and dime | home food? wear?
		*Dollar store = *Pound shop, Discount store, 99 cent store | home food? wear?
		*Shopping mall = *Mall, *Shopping center, *Shopping centre, Strip mall | food? wear? home? fun?
		*Outlet store = *Outlet, *Outlet mall, Factory outlet | wear home?
		*Market = *Street market, Bazaar, Souk | food wear? home?
		*Flea market = Car boot sale, Swap meet, *Yard sale, *Garage sale | home wear? fun?
		*Thrift store = *Thrift shop, *Charity shop, Op shop | wear home fun?
		*Second-hand store = *Second-hand shop, Consignment shop | wear home fun?
		*Vintage store = *Vintage shop, Retro shop | wear home?
		*Pop-up shop = Pop-up store | wear? food? home?
		*Clothes store = *Clothing store, *Clothes shop, *Boutique, Dress shop | wear
		*Bridal shop = *Bridal store, *Wedding shop, *Wedding dress shop | wear
		*Shoe store = *Shoe shop | wear
		*Sneaker store = Trainer shop | wear
		*Hat shop = Milliner, Hatter | wear
		*Lingerie store = *Lingerie shop, *Underwear shop, Underwear store | wear
		*Swimwear store = Swimwear shop, Bikini shop | wear
		*Baby store = Baby shop, *Children's clothes shop, Children's clothing store | wear home?
		Maternity store = Maternity shop | wear
		Menswear store = Menswear shop, Haberdashery, Gentlemen's outfitter | wear
		Plus-size store | wear
		*Suit shop = *Tuxedo shop, *Tuxedo rental, Formal wear shop | wear
		*Leather shop | wear
		*Fur shop = Furrier | wear
		*T-shirt shop | wear
		*Sock shop = Hosiery | wear
		Uniform shop = Uniform store | wear
		*Costume shop = Costume store, *Fancy dress shop | wear fun?
		*Halloween store | wear? home? fun?
		*Surf shop | wear fun
		*Skate shop | wear fun
		*Ski shop = Snowboard shop | wear fun
		*Jewelry store = *Jeweler, *Jeweller, Jewellery shop, Jeweller's, Jeweler's | wear
		*Watch shop = Watch store, Watchmaker | wear
		*Handbag store = *Bag shop, Purse store | wear
		*Accessory store | wear
		*Optician = *Glasses store, *Optician's, Eyewear store, *Glasses shop, Sunglasses shop, Sunglass store | wear service?
		*Wig shop = Wig store | wear
		*Sporting goods store = *Sports store, *Sports shop | wear fun
		*Outdoor store = Camping store, Camping shop | wear fun
		*Bike shop = *Bicycle shop, *Cycle shop | fun service?
		*Golf shop = Pro shop | wear fun
		*Bait shop = Fishing shop, Fishing tackle shop, Tackle shop | fun
		Dive shop | wear fun
		Dance shop = Dancewear shop | wear fun
		*Gun shop = *Gun store | fun?
		Army surplus store = Military surplus store | wear
		*Furniture store = *Furniture shop | home
		*Bed store = *Mattress store, Bed shop, *Mattress shop | home
		*Carpet store = *Carpet shop, Rug shop, Flooring store | home
		*Lighting store = *Lamp shop, Lamp store, Lighting shop | home
		*Kitchen store = Kitchen shop, Cookware shop, Kitchenware store | home
		*Appliance store | home
		*Electronics store = *Electronics shop, Electrical store | home fun?
		*Home improvement store = *DIY store, Home center, DIY shop | home
		*Hardware store = Ironmonger, *Tool shop, Hardware shop | home
		*Paint store = Paint shop | home
		*Tile shop = Tile store | home
		Bathroom showroom = Kitchen showroom | home
		*Curtain shop = Blind shop | home
		*Lumber yard = Builders' merchant | home
		*Home goods store = Homeware shop, Homeware store, Home decor store | home
		Linen store = Bedding store | home
		*Candle shop = *Candle store | home
		China shop = Glass shop, Pottery shop | home
		*Garden center = *Garden centre, *Nursery, *Plant nursery, *Plant shop, Plant store | home fun?
		*Florist = *Flower shop, *Florist's | home?
		*Christmas shop = Christmas store | home
		*Christmas tree lot = Christmas tree farm | home
		*Antique shop = *Antique store, Antiques shop | home fun?
		*Art gallery = *Gallery, Art dealer | home? fun
		Frame shop = Picture framer | home service?
		*Pool supply store = Pool shop | home
		*Vacuum shop | home
		Sex shop = Adult store | fun?
		*Party store = *Party shop, *Party supply store, Balloon shop | fun home?
		*Gift shop = Gift store | fun? home?
		*Souvenir shop | fun? wear?
		*Museum shop | fun
		*Card shop = Greeting card shop | fun
		*Duty-free shop = *Duty free | food? wear?
		*Bookstore = *Bookshop, *Used bookstore, Second-hand bookshop | fun
		*Comic book store = *Comic book shop, *Comic shop, Comic store | fun
		*Newsstand = *Newsagent, *Newsagent's, Magazine stand | fun food?
		*Kiosk | food?
		*Stationery store = *Stationer, *Stationery shop, Stationer's, *Office supply store | fun?
		*Toy store = *Toy shop | fun
		*Game store = *Game shop, *Video game store, Board game shop, Board game store, Games shop | fun
		*Hobby shop = Hobby store, Model shop | fun
		*Craft store = *Craft shop, Bead shop | fun
		*Art supply store = Art shop, *Art store, Art supplies store | fun
		*Fabric store = *Fabric shop, Sewing shop, Draper | fun home?
		*Yarn shop = Yarn store, Wool shop, Knitting shop | fun
		*Music store = *Music shop, *Guitar shop, Guitar store, Instrument shop, Piano store | fun
		*Record store = *Record shop, ~CD shop, ~CD store | fun
		*Video store = *Video shop, *Video rental store, ~DVD store, ~DVD rental shop | fun
		*Arcade | fun
		Magic shop | fun
		Coin shop = Stamp shop | fun
		*Camera store = *Camera shop | fun
		*Photo studio = *Photo shop, Photographer | service
		*Computer store = *Computer shop | fun? home?
		*Phone store = *Phone shop, *Cell phone store, *Mobile phone shop | home?
		*Phone repair shop = *Computer repair shop | service
		*Pet store = *Pet shop, Pet supply store | home?
		Aquarium store = Fish store | home? fun?
		*Pet groomer = Dog groomer | service
		*Pharmacy = *Drugstore, *Chemist, Chemist's, Apothecary | home?
		*Beauty supply store = *Makeup store, *Cosmetics store, Makeup shop, Beauty store | home?
		*Perfume shop = *Perfume store, Perfumery | wear?
		*Soap shop = Bath shop | home?
		*Beauty salon = *Beauty parlor, *Salon, Beauty parlour | service
		*Hair salon = *Hairdresser, *Hairdresser's | service
		*Barber = *Barbershop, Barber's | service
		*Nail salon = *Nail bar | service
		*Tanning salon = Tanning shop | service
		*Tattoo parlor = *Tattoo shop, *Tattoo parlour, *Tattoo studio | service
		*Piercing shop = Piercing studio | service wear?
		*Massage parlor = *Spa, *Day spa, Massage parlour | service
		*Laundromat = *Laundrette, *Launderette, *Laundry | service
		*Dry cleaner = *Dry cleaner's | service
		*Tailor = *Tailor's, *Tailor shop, *Seamstress, Alterations shop | service wear
		*Cobbler = *Shoe repair shop, Shoemaker | service wear?
		*Key cutter = *Locksmith | service
		*Print shop = *Copy shop, Printer's | service
		*Post office = *Mail store, Shipping store | service
		*Bank = *Currency exchange, Bureau de change | service
		*Pawn shop = *Pawnbroker | service fun?
		*Payday loan store = Check casher | service
		*Betting shop = *Bookmaker, *Bookie, *Bookies | service?
		*Travel agency = *Travel agent, *Travel agent's | service
		*Real estate agency = *Estate agent, *Estate agent's, Realtor | service
		*Internet cafe = Cybercafe | service fun?
		*Funeral home = *Funeral parlor, Undertaker | service
		*Fortune teller = Psychic | service
		*Rental store = *Tool rental, Rent-to-own store | service home?
		*Car dealership = *Car dealer, *Car showroom, *Used car lot, Dealership
		*Motorcycle shop = Motorcycle dealer
		*Auto parts store = *Car parts store, Auto shop
		*Garage = *Mechanic, *Auto repair shop, *Body shop, *Repair shop | service
		*Tire shop = Tyre shop | service
		*Car wash | service
		*Tobacconist = *Smoke shop, *Tobacco shop, Cigar shop, Head shop
		*Vape shop = Vape store
		Cannabis dispensary = Dispensary, Weed shop, Weed store
		*Religious goods store = *Christian bookstore | fun?
		*Crystal shop = New age shop, Witchcraft shop | home? fun?
		*School shop = School store, *Tuck shop | food?
		*Online store = *Online shop, *Web store, *App store | wear? home? fun? food?
		*Vending machine | food
		*Food truck = Ice cream truck, Ice cream van | food
		Food court = Food hall | food
		*Showroom | home?
		*Flagship store | wear?
		*Concession stand = Snack bar | food
		Lottery shop
		Fireworks store = Firework shop, Fireworks stand | fun?
		Trophy shop
		Map shop = Globe shop | fun
		Mobility shop = Medical supply store | home?
		Hearing aid store | wear?
		Umbrella shop | wear?
		Tie shop = Glove shop | wear
		Knife shop = Cutler | home
		Pick-your-own farm = Orchard | food
		*Chain store
		*Junk shop = Salvage yard | home fun?
		*Auction house | home? fun?
		Dressmaker | service wear
		Herbal store = Herbalist | food?
		Tack shop | wear? fun?
		Ticket office = *Box office | service? fun?
	`,
	filler: ["a", "local", "kind"],
	wrong: [
		{ say: ["shop", "store"], why: "What kind of store?" },
		{
			say: ["target", "walmart", "costco", "ikea", "tesco", "aldi", "lidl", "asda", "sainsburys", "best buy", "home depot", "the home depot", "lowes", "walgreens", "cvs", "boots", "gap", "old navy", "zara", "primark", "macys", "sephora", "gamestop", "whole foods", "trader joes", "kroger", "publix", "7-eleven", "starbucks", "amazon", "apple", "apple store", "nike", "foot locker", "tk maxx", "tj maxx", "marshalls", "petco", "petsmart", "hobby lobby", "michaels", "ross", "kohls", "sears", "staples", "uniqlo", "argos", "greggs"],
			why: "That's one store by name. Say what kind it is.",
		},
	],
});
