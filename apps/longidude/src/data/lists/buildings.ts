import { list } from "../list.ts";

// "house" is spelling: it is sure when every name in the line has it, and "?" when only some do.
// "live" is about a home. Places that hold people, or that were lived in only sometimes, are "?".
export default list({
	id: "buildings",
	one: "kind of building",
	source: [
		"https://en.wikipedia.org/wiki/List_of_building_types",
		"https://en.wikipedia.org/wiki/List_of_house_types",
		"https://en.wikipedia.org/wiki/Place_of_worship",
		"https://en.wikipedia.org/wiki/Hotel",
		"https://en.wikipedia.org/wiki/Retail",
	],
	checked: "2026-12-22",
	facts: {
		live: { ask: "kind of building that people live in", miss: "People don't live in that one." },
		worship: { ask: "kind of building for worship", miss: "That one isn't for worship." },
		stay: { ask: "kind of building where travelers stay the night", miss: "Travelers don't stay the night in that one." },
		shop: { ask: "kind of building where you go shopping", miss: "You don't go shopping in that one." },
		farm: { ask: "kind of building you find on a farm", miss: "That one isn't a farm building." },
		house: { ask: "kind of building with house in its name", miss: "That one has no house in its name.", named: /house/i },
	},
	names: `
		*House = Detached house | live house
		*Home | live
		End-of-terrace house | live house
		*Semi-detached house | live house
		Semi-detached home = Semi, Semi-detached | live
		*Terraced house = *Row house | live house
		Terrace = Terraced home, Town home, Row home | live
		*Townhouse | live house
		*Bungalow | live
		*Cottage | live
		Thatched cottage | live
		*Mansion | live
		Manor house = *Manor, Country house | live house?
		Stately home | live
		*Villa | live
		*Apartment building = *Block of flats, Apartment block, *Apartment, *Flat, Apartment complex, Flats, Apartment house | live house?
		*Condominium = *Condo | live
		*Tower block = High-rise flats | live
		Studio apartment = Studio flat, Bedsit | live
		Penthouse | live house
		Duplex = Duplex house | live house?
		Triplex = Triple-decker | live
		Quadplex = Fourplex | live
		Maisonette | live
		Tenement = Tenement building | live
		Brownstone | live
		Council house | live house
		Council flat | live
		Housing project = Public housing | live
		Split-level house = Split-level home | live house?
		Ranch house = Rancher, Rambler, Ranch | live farm? house?
		Tract house | live house
		Starter home | live
		Show home = Model home | live?
		Carriage house = Coach house | live? house
		Mews house = Mews | live house?
		Granny flat = Annex, Annexe, In-law suite | live
		Guest cottage | live? stay
		Tiny house | live house
		Tree house | live? house
		*Mobile home = Trailer home, Static caravan | live
		Prefab = Prefabricated house, Prefab home, Kit house, Modular home | live house?
		Eco house = Passive house, Earthship | live house?
		Half-timbered house = Tudor house | live house
		Colonial house = Colonial | live house?
		Victorian house | live house
		Longhouse | live house
		Roundhouse | live? house
		Stilt house | live house
		Shotgun house | live house
		Pole house | live house
		Frame house | live house
		Log cabin = Log house, Log home | live house?
		*Cabin | live
		*Chalet | live stay?
		*Hut | live
		Mud hut = Adobe house, Mud house | live house?
		Beach hut = Cabana, Bathing hut
		Beach house = Beach cottage | live house?
		Dogtrot house | live house
		Courtyard house | live house
		Saltbox house | live house
		Edwardian house | live house
		Georgian house | live house
		Spite house | live house
		Laneway house | live house
		Bastle house | live house
		Octagon house | live house
		Chattel house | live house
		Sod house | live house
		Hall house | live house
		A-frame = A-frame house, A-frame cabin | live house?
		Barndominium | live
		Manufactured home | live
		Dugout | live
		Lake house | live house
		Summer house | house
		Gazebo
		*Shack | live
		Shanty | live
		Hovel | live
		*Igloo = Snow house | live house?
		*Yurt = Ger | live
		*Tepee = *Teepee, Tipi | live
		Wigwam = Wickiup | live
		Tent | live?
		Hogan | live
		Pueblo | live
		Croft = Crofter's cottage | live farm?
		Lodge = Hunting lodge | live? stay
		Gatehouse = Gate lodge | live? house?
		Dacha | live
		Hacienda | live farm?
		Finca | live farm?
		Riad | live stay?
		Château | live
		Pied-à-terre | live
		Halfway house | live house
		Safe house | live? house
		Squat | live?
		Crack house | house
		Frat house = Fraternity house, Sorority house | live house
		*Palace | live
		*Castle | live?
		Governor's mansion = Official residence, Governor's house | live house?
		Bishop's palace | live
		Presidential palace | live
		Ice palace = Ice castle
		*Farmhouse | live farm house
		*Dormitory = *Dorm, Hall of residence, Halls of residence, Student housing | live
		Boarding house = Lodging house, Rooming house | live stay house
		*Nursing home = *Care home, *Retirement home, Old people's home, Old folks' home, Rest home | live
		Assisted living facility = Sheltered housing | live
		*Orphanage = Children's home | live
		Almshouse | live house
		Workhouse = Poorhouse | live house
		Homeless shelter = Shelter, Night shelter | live? stay?
		Bunkhouse | live farm? stay? house
		Vicarage = Rectory, Parsonage, Manse, Presbytery | live
		Servants' quarters = Staff quarters | live
		Slave quarters | live
		*Monastery | live worship?
		*Convent = Nunnery | live worship?
		*Abbey | live? worship
		Priory = Friary | live? worship
		Hermitage | live worship?
		Charterhouse | live worship? house
		*Church = Parish church | worship
		*Cathedral | worship
		*Chapel | worship
		Megachurch | worship
		Basilica | worship
		Minster | worship
		Collegiate church | worship
		Wedding chapel | worship?
		Stave church | worship
		Kirk | worship
		Duomo | worship
		Oratory | worship
		*Temple | worship
		Buddhist temple | worship
		Hindu temple = Mandir | worship
		Greek temple | worship
		Roman temple | worship
		Fire temple | worship
		Stupa | worship
		*Pagoda | worship
		Shinto shrine | worship
		*Shrine | worship
		*Mosque = Masjid | worship
		*Synagogue = Shul | worship
		Tabernacle | worship
		Gurdwara = Sikh temple | worship
		Kingdom Hall | worship
		Meeting house = Quaker meeting house, Friends meeting house | worship house
		Mission | worship
		Baptistery = Baptistry | worship
		Ziggurat | worship
		Joss house | worship house
		Bell tower = Belfry, Campanile | worship?
		Clock tower
		Minaret | worship?
		Steeple = Church tower | worship?
		Chapter house | worship? house
		Church hall = Parish hall
		Crypt | worship?
		*Hotel | stay
		Grand hotel = Luxury hotel, Five-star hotel | stay
		Boutique hotel | stay
		Capsule hotel = Pod hotel | stay
		Airport hotel | stay
		Apartment hotel = Aparthotel | stay live?
		Ice hotel | stay
		*Motel = Motor lodge, Motor inn | stay
		*Inn = Coaching inn | stay
		*Hostel | stay live?
		*Youth hostel | stay
		*Guest house | stay house
		*Bed and breakfast = *~B&B, ~BnB, Airbnb | stay
		*Holiday home = *Vacation home, Holiday cottage, Holiday let, Vacation rental, Gîte | stay live?
		*Resort = Holiday resort | stay
		Timeshare | stay
		Ski lodge = Ski chalet | stay
		Safari lodge | stay
		Mountain hut = Bothy, Refuge | stay
		Ryokan | stay
		Caravanserai = Caravansary | stay
		Parador | stay
		Roadhouse | stay? house
		Flophouse = Doss house | stay house
		Love hotel | stay
		Holiday park = Holiday camp | stay
		Health farm | stay?
		*Shop = *Store | shop
		*Supermarket | shop
		Hypermarket = Superstore | shop
		*Department store | shop
		*Shopping mall = *Shopping center, *Shopping centre, *Mall | shop
		Strip mall = Retail park, Shopping plaza | shop
		Shopping arcade = Galleria | shop
		Outlet mall = Outlet store, Factory outlet, Outlet center | shop
		Big-box store = Megastore | shop
		*Grocery store = *Grocer's, Grocery shop, Grocery | shop
		*Convenience store = *Corner shop, *Corner store, Mini-mart, Bodega | shop
		General store = Village store | shop
		Dollar store = Pound shop, Discount store, Five-and-dime | shop
		Trading post | shop
		Market hall = Covered market, Indoor market, Market | shop
		*Bazaar = Souk | shop
		Farmers' market | shop
		Pop-up shop = Pop-up store | shop
		Chain store | shop
		*Bakery = Bakehouse, Baker's, Bakeshop | shop house?
		Cake shop = Patisserie, Pastry shop | shop
		*Butcher shop = *Butcher's, Butchery, Butcher | shop
		Fishmonger's = Fish shop, Fish market, Fishmonger | shop
		Greengrocer's = Fruit shop, Greengrocer, Fruit and vegetable shop, Produce market | shop
		*Delicatessen = *Deli | shop
		Cheese shop = Cheesemonger's | shop
		*Candy store = *Sweet shop, Confectioner's | shop
		Chocolate shop = Chocolatier | shop
		Health food store = Health food shop | shop
		*Liquor store = *Off-license, Off-licence, Bottle shop, Package store | shop
		Wine shop = Wine merchant's | shop
		*Pharmacy = *Drugstore, *Chemist's, Chemist, Apothecary | shop
		*Bookstore = *Bookshop | shop
		Newsagent's = Newsagent, Newsstand, Paper shop | shop
		Stationery store = Stationer's, Stationery shop | shop
		Card shop | shop
		*Gift shop = Souvenir shop | shop
		*Toy store = *Toy shop | shop
		*Pet store = *Pet shop | shop
		*Clothing store = *Clothes shop, Clothes store, Boutique, Dress shop | shop
		*Shoe store = *Shoe shop | shop
		Bridal shop = Wedding shop | shop
		Hat shop = Milliner's | shop
		Tailor's = Tailor shop, Dressmaker's | shop?
		*Jewelry store = Jeweler's, Jeweller's, Jewellery shop, Jewelry shop | shop
		Hardware store = Ironmonger's, Hardware shop, Home improvement store, ~DIY store | shop
		Furniture store = Furniture shop | shop
		Carpet shop = Carpet store | shop
		Electronics store = Electrical shop, Computer shop, Computer store | shop
		Phone shop = Phone store | shop
		Record store = Record shop, Music store, Music shop | shop
		Video store = Video shop, Video rental store | shop
		Game store = Game shop, Video game store | shop
		Comic book store = Comic shop, Comic store | shop
		Hobby shop = Craft store, Craft shop, Model shop | shop
		Fabric store = Haberdashery, Haberdasher's, Fabric shop, Wool shop, Yarn store | shop
		Sporting goods store = Sports shop, Sports store | shop
		Bike shop = Bicycle shop | shop
		Surf shop | shop
		Gun shop = Gun store | shop
		*Pawnshop = Pawnbroker's | shop
		*Thrift store = *Charity shop, Thrift shop, Secondhand shop, Op shop, Secondhand store | shop
		Antique shop = Antique store, Antiques shop | shop
		*Flower shop = *Florist's, Florist | shop
		*Garden center = *Garden centre, Plant nursery | shop
		Farm shop = Farm store, Farm stand | shop farm?
		Tobacco shop = Tobacconist's, Smoke shop, Vape shop, Head shop | shop
		Sex shop = Adult store | shop
		Magic shop | shop
		Optician's = Optician | shop?
		Paint store = Paint shop | shop
		Kiosk = Booth | shop?
		Showroom | shop?
		Car dealership = Car showroom, Dealership | shop?
		Duty-free shop | shop
		Tuck shop | shop
		Warehouse club = Cash and carry, Warehouse store | shop house?
		*Restaurant = Eatery
		*Café = *Coffee shop, Coffee bar
		*Coffeehouse | house
		Internet café = Cybercafé
		Tea room = Tea shop
		Teahouse | house
		Curry house | house
		Noodle bar = Sushi bar
		Barbecue restaurant
		Canteen = *Cafeteria, Mess hall, Refectory, Dining hall
		*Diner
		*Bistro = Brasserie
		Pizzeria = Pizza parlor, Pizza place, Pizza shop
		Steakhouse = Chophouse | house
		Takeout = Takeaway, Fast food restaurant, Burger joint, Burger bar, Kebab shop, Drive-through, Drive-thru, Chicken shop
		Fish and chip shop = Chippy, Chip shop
		Ice cream parlor = Ice cream shop, Ice cream parlour, Gelateria
		Sandwich shop = Sandwich bar | shop?
		Trattoria = Osteria
		Creperie
		Waffle house = Pancake house | house
		Smokehouse | farm? house
		Food court
		*Pub = Local, Boozer
		*Public house = Alehouse, Beer house | house
		*Bar = Wine bar, Cocktail bar
		*Tavern | stay?
		*Saloon
		Gastropub
		Speakeasy
		Taproom = Beer hall, Bierkeller
		Gin palace
		*Nightclub = *Club, Disco, Discotheque, Dance club
		Strip club = Gentlemen's club
		Brothel = Bordello, Whorehouse, Cathouse, House of ill repute | house?
		Clubhouse | house
		Karaoke bar
		*School
		Schoolhouse | house
		*Primary school = *Elementary school, Grade school, Infant school, Junior school
		*Middle school = Junior high school, Junior high
		*High school = *Secondary school, Comprehensive school
		*Boarding school = Prep school | live?
		Grammar school
		Private school = Public school
		Academy
		*College = Sixth form college, Community college
		*University
		*Nursery = *Preschool, *Kindergarten, Nursery school, Playschool
		Daycare center = Daycare, Crèche
		Seminary = Theological college
		Conservatory = Music school, Conservatoire, Orangery
		Art school
		Drama school
		Dance studio = Dance school, Ballet school
		Military academy
		Student union = Students' union
		Lecture hall = Lecture theatre
		Art studio = Artist's studio, Studio, Atelier
		*Library = Public library
		Archive = Archives, Record office
		*Museum
		Science museum = Science center
		Natural history museum
		Wax museum = Waxworks
		*Art gallery = *Gallery, Art museum | shop?
		*Planetarium
		*Observatory
		*Aquarium
		*Zoo
		Reptile house = Insect house, Lion house, Monkey house, Elephant house | house
		Visitor center = Visitor centre, Tourist office
		Exhibition hall = Exhibition center
		*Theater = *Theatre
		Playhouse | house
		*Opera house | house
		*Concert hall = Music hall
		Auditorium
		*Amphitheater = Amphitheatre
		*Movie theater = *Cinema, Movie house, Multiplex, Picture house | house?
		Dance hall = Ballroom
		Bandstand
		*Stadium = Football stadium, Football ground, Ballpark, Cricket ground
		Velodrome
		Racetrack = Racecourse, Hippodrome
		*Arena
		*Colosseum = Coliseum
		Dome = Superdome
		*Casino
		Bingo hall
		Betting shop = Bookmaker's, Bookie's
		*Amusement arcade = *Arcade, Penny arcade
		Bowling alley
		Pool hall = Snooker hall, Billiard hall
		*Haunted house | live? house
		Fun house = House of mirrors | house
		*Gym = *Gymnasium, Health club, Fitness center
		*Leisure center = *Leisure centre, Sports center, Recreation center, Sports hall, Sports centre
		Indoor pool = Swimming baths, Swimming pool
		Ice rink = Skating rink
		Roller rink
		Squash court = Tennis center
		Climbing center = Climbing gym
		Grandstand
		Pavilion = Cricket pavilion
		Boathouse | house
		Changing rooms = Locker room
		*Spa = Health spa, Day spa
		*Sauna = Steam room
		Bathhouse = Public baths, Turkish bath, Hammam, Baths | house?
		Tanning salon
		*Hair salon = *Hairdresser's, Beauty salon, Beauty parlor, Salon, Hairdresser, Nail salon, Nail bar
		*Barbershop = *Barber's
		Tattoo parlor = Tattoo studio, Tattoo shop
		Massage parlor
		*Hospital = Infirmary
		Field hospital
		Children's hospital
		Psychiatric hospital = Mental hospital, *Asylum, Insane asylum, Lunatic asylum
		Madhouse | house
		*Clinic = Medical center, Health center, Medical centre, Health centre
		*Doctor's office = Doctor's surgery, Surgery, GP surgery
		Dentist's office = Dentist's, Dental surgery, Dentist
		*Hospice | live?
		Sanatorium = Sanitarium
		Birthing center = Maternity hospital
		Operating theater = Operating room
		*Morgue = Mortuary
		*Funeral home = *Funeral parlor, Funeral parlour, Undertaker's, Chapel of rest
		Crematorium = Crematory
		Veterinary clinic = Animal hospital, Vet's, Vet
		Animal shelter = Pound, Dog pound, Cattery
		Kennel = Doghouse, Boarding kennel | farm? house?
		Leprosarium = Lazaretto, Leper hospital
		*City hall = *Town hall, Civic center, Council building, Council offices, Municipal building
		Village hall = *Community center, *Community centre, Community hall
		Guildhall = Livery hall
		*Courthouse | house
		*Court = Law court, Crown court, Law courts, Courtroom, Tribunal
		*Parliament = *Parliament building, Parliament house, Houses of Parliament, Legislature | house?
		Capitol = State capitol
		Statehouse | house
		*Embassy = Consulate, High commission
		Custom house = Customs house | house
		Treasury
		Mint
		Senate = Senate house, Congress | house?
		Tax office = Government building, Government office
		Job center = Jobcentre
		Polling station
		*Police station = Police headquarters, Precinct, Cop shop
		*Fire station = Fire hall
		*Firehouse | house
		Ambulance station
		Lifeboat station
		Coastguard station
		*Prison = *Jail, Gaol, Penitentiary, Correctional facility | live?
		Detention center = Juvenile hall, Borstal
		Debtors' prison
		*Jailhouse | house
		*Post office | shop?
		Sorting office = Mail room
		*Bank
		Building society = Credit union
		*Stock exchange = Exchange, Corn exchange
		Vault = Bank vault
		Convention center = Conference center, Convention centre, Conference centre
		*Office building = *Office, *Office block, Office tower, Headquarters
		*Skyscraper = *High-rise, High-rise building
		Law firm = Law office
		Estate agent's = Real estate office
		Travel agency = Travel agent's
		Call center = Call centre
		*Data center = Data centre, Server farm
		Film studio = Movie studio, Sound stage
		Television studio = ~TV studio, Television station
		Recording studio
		Radio station
		Photography studio
		Print shop = Printworks
		Publishing house = Printing house | house
		Laundromat = Launderette, Laundrette, Laundry
		Wash house | house
		Dry cleaner's = Dry cleaner
		Business park = Industrial estate
		*Factory = *Plant, Manufacturing plant
		Car factory = Car plant
		Chocolate factory
		Assembly plant
		*Mill = Watermill | farm?
		*Windmill | farm?
		Flour mill = Gristmill
		Cotton mill = Textile mill
		Paper mill
		Sawmill = Lumber mill
		Steel mill = Steelworks, Ironworks
		Oast house = Hop kiln | farm? house?
		Foundry
		Forge = Blacksmith's, Smithy, Blacksmith shop | farm?
		*Workshop
		Sweatshop
		Tannery
		Pottery
		Glassworks = Glass factory
		Brickworks = Brickyard
		Kiln
		Gasworks
		Shipyard = Dockyard
		*Warehouse = Storehouse | house
		Distribution center = Fulfillment center, Fulfilment centre, Distribution centre
		Depot = Goods shed
		Storage unit = Self-storage, Storage facility
		Icehouse | house
		Cold store = Cold storage
		Refinery = Oil refinery, Sugar refinery
		Chemical plant
		*Brewery
		Brewhouse | house
		Microbrewery = Brewpub
		*Distillery
		Winery | farm?
		Cannery
		*Slaughterhouse = Packing house | farm? house
		Abattoir = Meatpacking plant | farm?
		*Laboratory = *Lab
		Research station = Research center, Research institute
		Weather station
		*Power station = *Power plant
		*Nuclear power plant = Nuclear power station
		Hydroelectric plant = Hydroelectric power station
		Coal-fired power station = Coal plant
		Substation = Electricity substation
		Boiler house | house
		Engine house | house
		Pump house | house
		Pumping station = Pump room
		*Water tower
		Water treatment plant = Sewage works, Sewage treatment plant, Waterworks
		Recycling center = Recycling plant
		Incinerator
		*Barn = Hay barn, Hayloft | farm
		Tithe barn | farm
		Barn conversion | live
		*Stable = Stables, Stable block | farm
		*Greenhouse = Glasshouse, Hothouse | farm house
		Polytunnel | farm
		*Silo = Grain silo, Grain bin | farm
		Grain elevator | farm?
		*Cowshed = Cow house, Cow barn, Byre, Cattle shed | farm house?
		Milking parlor = Milking shed, Milking parlour | farm
		*Dairy | farm
		*Pigsty = *Pigpen, Sty, Piggery | farm
		*Henhouse = Chicken house, Poultry house | farm house
		*Chicken coop = Hen coop, Coop, Chicken shed, Hen hut | farm
		Duck house | farm house
		*Granary = Grain store, Corn crib | farm
		Dovecote = Pigeon loft, Dovecot
		Aviary = Birdhouse | house?
		Woolshed = Shearing shed, Sheep shed | farm
		Lambing shed | farm
		Tractor shed = Machine shed, Implement shed | farm
		Tobacco barn | farm
		Pole barn = Dutch barn | farm
		Storm cellar
		Desalination plant
		Root cellar | farm?
		Springhouse | farm house
		Tack room | farm
		Outbuilding | farm?
		Riding school = Riding arena
		Bank barn | farm
		Hatchery | farm
		Housebarn | farm live house
		*Shed = Garden shed, Tool shed | farm?
		Woodshed
		Bike shed
		Bus shelter
		*Garage | shop?
		Carport
		Lean-to
		Sunroom = Solarium
		Pool house | house
		Man cave
		Shepherd's hut
		Wendy house | house
		*Outhouse | house
		Privy = Latrine, Dunny
		*Public toilet = *Restroom, *Toilet block, Toilets, Loo, Washroom, Public convenience, Toilet, Bathroom
		Folly
		Pergola
		Rotunda
		Guardhouse | house
		Sentry box = Guard hut
		Hall = Great hall, Banqueting hall
		Hall of fame
		Function hall = Banquet hall, Reception hall, Wedding venue
		Masonic lodge = Masonic temple, Masonic hall
		Scout hut = Scout hall
		Youth club = Youth center
		Social club = Working men's club, Members' club
		Union hall
		Funeral hall
		*Train station = *Railway station, *Railroad station, *Station
		*Subway station = *Tube station, Metro station, Underground station
		*Bus station = Bus depot, Bus terminal, Bus garage
		*Airport = Air terminal, Terminal, Airport terminal
		*Control tower = Air traffic control tower
		*Hangar = Aircraft hangar
		Heliport
		Signal box = Signal tower
		Engine shed = Train shed, Locomotive shed
		Tram depot = Carbarn
		Ferry terminal = Cruise terminal
		Toll house | house
		Toll booth
		*Parking garage = *Multistory car park, Multi-storey car park, Parking structure, Car park, Multi-storey, Parkade
		*Gas station = *Petrol station, Filling station, Service station, Fuel station | shop?
		Car wash
		Auto repair shop = Body shop, Repair shop, Mechanic's
		Rest stop = Services, Motorway services, Truck stop
		*Lighthouse | house
		Weigh house | house
		Marina
		Spaceport
		*Fort
		*Fortress = Stronghold
		Hill fort
		Star fort
		Citadel
		Acropolis | worship?
		Kremlin
		Alcázar
		Kasbah = Casbah
		*Tower
		Keep
		Motte and bailey = Motte-and-bailey castle
		Barbican
		Martello tower
		Peel tower = Pele tower | live?
		Broch
		Tower house | live house
		Watchtower = Lookout tower, Lookout
		Turret
		Redoubt
		Bastion
		Stockade = Palisade
		*Bunker = Pillbox
		Blockhouse | house
		Bomb shelter = Air-raid shelter, Fallout shelter, Nuclear bunker
		Gun emplacement
		*Barracks = Army barracks | live
		Garrison
		Arsenal = Armory, Armoury
		Magazine = Gunpowder magazine
		Drill hall
		Guard tower
		Bird hide
		Fire lookout
		Military base = Army base | live?
		Officers' mess
		Panic room
		*Pyramid
		*Tomb = Sepulcher
		*Mausoleum
		Charnel house = Ossuary | house?
		Burial vault
		Memorial = War memorial
		Monument
		Catacombs
		Triumphal arch
		Obelisk
		Pantheon | worship
		Villa rustica = Roman villa | live
		Ruin = Ruins
		Observation tower = Viewing tower
		Radio tower = ~TV tower, Television tower
		Round tower
		Wind tower = Windcatcher
		Listed building = Historic house | house?
		Counting house | house
		Auction house | house
		Field house | house
		Gate tower
		Sugar shack = Sugar house | house?
		Folk museum
		Greasy spoon
		Sports bar
		Juice bar
		Gay bar
		Snack bar = Refreshment stand, Concession stand
		Food bank = Soup kitchen
		Cabaret = Comedy club, Jazz club
		Escape room
		Laser tag arena
		Skate park = Indoor skate park
		Trampoline park
		Soft play center = Play center
		Sweat lodge
		Lyceum
		Medical school = Law school, Business school
		Vestry
		Winter garden = Palm house, Butterfly house | house?
		Outpost
		Nuthouse | house
		Powerhouse | house
		Turbine hall
		Drive-in = Drive-in theater, Drive-in movie theater
		Cloister
	`,
	wrong: [
		{ say: ["Eiffel Tower", "Empire State Building", "Big Ben", "White House", "Buckingham Palace", "Taj Mahal", "Burj Khalifa", "Sydney Opera House", "Leaning Tower of Pisa", "Tower of London", "The Shard", "Parthenon", "Notre-Dame", "Pentagon", "Louvre", "Vatican", "Kaaba", "Windsor Castle", "Chrysler Building"], why: "That's one famous building. Name a kind." },
		{ say: ["McDonald's", "Walmart", "Tesco", "Starbucks", "Target", "IKEA", "Costco", "Aldi", "Lidl"], why: "That's a company. Name the kind of building." },
		{ say: ["Bridge", "Dam", "Tunnel", "Road", "Wall", "Fence", "Moat"], why: "That's a structure, not a building." },
		{ say: ["Kitchen", "Bedroom", "Living room", "Attic", "Basement", "Cellar", "Roof", "Door", "Window", "Balcony", "Stairs"], why: "That's only part of a building." },
		{ say: ["Park", "Garden", "Playground", "Farm", "Vineyard", "Orchard", "Cemetery", "Graveyard", "Beach", "Field"], why: "That's a piece of land, not a building." },
		{ say: ["Caravan", "Houseboat", "Motorhome", "Camper van"], why: "That's a vehicle, not a building." },
		{ say: ["City", "Town", "Village", "Street"], why: "That's a place with many buildings in it." },
		{ say: ["Building", "Structure", "Place of worship"], why: "That covers too much. Name a kind of building." },
		{ say: ["Doll's house", "Dollhouse", "Gingerbread house", "Sandcastle", "Bouncy castle"], why: "That's a toy or a treat, not a building." },
	],
});
