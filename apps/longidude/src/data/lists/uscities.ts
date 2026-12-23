import { list } from "../list.ts";

// Every place of about 100,000 people or more, every state capital, and smaller ones people know, whether they call
// themselves a city, a town or a village. Places that share a name are one entry. A fact is sure when it holds for a big
// or well-known one, and "?" when only a small one has it. "sea" is the ocean, the Gulf, or a sound or bay opening
// onto them, and "?" for places up a river mouth or far up a bay. "team" is sure where a team bears the city's name or
// plays inside its limits, and "?" for the suburbs that hold a stadium, and for Oakland, whose last team left in 2024.
// A few names that everybody knows as a state or a foreign city are refused, though a small town has them too.
export default list({
	id: "uscities",
	one: "US city",
	source: [
		"https://en.wikipedia.org/wiki/List_of_United_States_cities_by_population",
		"https://en.wikipedia.org/wiki/List_of_capitals_in_the_United_States",
		"https://en.wikipedia.org/wiki/List_of_American_and_Canadian_cities_by_number_of_major_professional_sports_teams",
		"https://en.wikipedia.org/wiki/Wikipedia:Vital_articles/Level_5/Geography/Cities",
		"https://www.geonames.org/",
	],
	checked: "2026-12-22",
	facts: {
		capital: { ask: "US city that is a state capital", miss: "That one isn't a state capital." },
		california: { ask: "US city in California", miss: "That one isn't in California." },
		texas: { ask: "US city in Texas", miss: "That one isn't in Texas." },
		florida: { ask: "US city in Florida", miss: "That one isn't in Florida." },
		sea: { ask: "US city by the sea", miss: "That one isn't by the sea." },
		team: { ask: "US city with an NFL, NBA, MLB or NHL team", miss: "That one has no team in those four leagues." },
	},
	names: `
		Aberdeen | florida? sea?
		*Abilene | texas
		Acton | california?
		Ada
		Addison | texas
		Aiken
		*Akron
		Alameda | california sea?
		Alamo | california? texas
		Alamogordo
		Alamosa
		*Albany | capital california? texas? sea?
		*Albuquerque
		*Alexandria
		Alhambra | california
		Alice | texas
		Aliquippa
		Allen | texas
		*Allentown
		Alpena
		Alpharetta
		Alton | texas?
		Altoona
		Altus
		*Amarillo | texas
		Americus
		Ames | texas?
		Amherst
		Amityville | sea
		Amsterdam
		Anaconda
		Anacortes | sea
		*Anaheim | california team
		*Anchorage | sea
		Anderson | california?
		Andover | florida?
		Ankeny
		*Annapolis | capital sea?
		*Ann Arbor
		Anniston
		Antioch | california
		Apalachicola | florida sea
		Apex
		Appleton
		Apple Valley | california
		Appomattox
		Arcadia | california florida?
		Arcata | california sea?
		Archer City | texas
		Ardmore
		*Arlington | texas team?
		Arlington Heights
		Artesia | california
		Arvada
		*Asbury Park | sea
		Ashburn
		*Asheville
		Ashland | california?
		Ashtabula
		*Aspen
		*Astoria | sea?
		Atchison
		*Athens | texas?
		Atherton | california
		*Atlanta | capital texas? team
		*Atlantic City | sea
		Attleboro
		Auburn | california?
		Auburn Hills
		*Augusta | capital
		*Aurora | texas?
		*Austin | capital texas
		Avalon | california sea
		Aventura | florida sea?
		Avondale
		Aztec
		Azusa | california
		Babylon | sea
		Bainbridge Island | sea
		Baker City
		*Bakersfield | california
		Baldwin Park | california
		Bal Harbour | florida sea
		*Baltimore | sea? team
		Bandera | texas
		Bandon | sea
		*Bangor
		Bardstown
		Bar Harbor | sea
		Barnstable | sea
		Barre
		Barrington | sea?
		Barstow | california
		Bartlesville
		Bastrop | texas
		Bath | sea?
		*Baton Rouge | capital
		*Battle Creek
		Bay City | texas?
		Bayfield
		Bayonne | sea?
		Baytown | texas sea?
		Beacon
		Beaufort | sea?
		Beaumont | california? texas
		Beaver Falls
		Beaverton
		Beckley
		Bedford | texas
		Belfast | sea
		Belgrade
		Bell | california
		Belleville
		*Bellevue
		Bellflower | california
		Bellingham | sea
		Belmont | california sea?
		Beloit
		Bemidji
		*Bend
		Benicia | california sea?
		Bennington
		Bensalem
		Bentonville
		*Berkeley | california sea?
		Berlin
		Berwyn
		Bethel
		*Bethesda
		Bethlehem
		Beverly | texas? sea
		*Beverly Hills | california texas? florida?
		Biddeford | sea
		Big Bear Lake = Big Bear | california
		Big Sky
		Big Spring | texas
		*Billings
		*Biloxi | sea
		Binghamton
		*Birmingham
		Bisbee
		Bishop | california texas?
		*Bismarck | capital
		Blacksburg
		Blaine | sea?
		Bloomfield
		Bloomington | california? texas?
		Bloomsburg
		Blowing Rock
		*Boca Raton | florida sea
		Bodega Bay | california sea
		Boerne | texas
		*Boise | capital
		Bolingbrook
		Boone
		Boring
		Bossier City
		*Boston | capital sea team
		Bothell
		*Boulder
		Boulder City
		Bountiful
		Bowie | texas?
		*Bowling Green | florida?
		Boynton Beach | florida sea
		Boys Town
		*Bozeman
		Bradenton | florida sea?
		Bradford
		Brainerd
		Braintree
		Brandon | florida
		*Branson
		Brattleboro
		Brea | california
		*Breckenridge | texas?
		Bremerton | sea
		Brenham | texas
		Brentwood | california?
		Bretton Woods
		Brevard
		Brick | sea?
		*Bridgeport | texas? sea
		Brighton
		Bristol | sea?
		Brockton
		Broken Arrow
		Brookfield
		Brookline
		Brooklyn Park
		Broomfield
		*Brownsville | texas florida?
		Brownwood | texas
		Brunswick | sea
		Bryan | texas
		Bryn Mawr
		Buckeye
		Buena Park | california
		*Buffalo | texas? team
		*Burbank | california
		Burlingame | california sea?
		*Burlington
		Burnsville
		Butler
		*Butte
		Cadillac
		Cairo
		*Calabasas | california
		Caldwell | texas?
		Calistoga | california
		Camarillo | california
		*Cambridge | sea?
		Camden | sea?
		Campbell | california florida?
		Cannon Beach | sea
		Canon City
		*Canton | texas?
		Cape Canaveral | florida sea
		Cape Coral | florida sea?
		Cape Girardeau
		Cape May | sea
		Carbondale
		Caribou
		Carlisle
		Carlsbad | california sea
		Carmel | california sea
		Carmel-by-the-Sea | california sea
		Carrollton | texas
		Carson | california
		*Carson City | capital
		Carthage | texas?
		Cary
		Casa Grande
		Casper
		Castle Rock
		Cathedral City | california
		Cedar City
		Cedar Falls
		Cedar Hill | texas
		Cedar Key | florida sea
		Cedar Park | texas
		*Cedar Rapids
		Celebration | florida
		Celina | texas
		Centennial
		Centerville | sea?
		Centreville
		Cerritos | california
		Champaign
		Chandler | texas?
		*Chapel Hill
		*Charleston | capital sea
		*Charlotte | texas? team
		*Charlottesville
		Chatham | sea
		*Chattanooga
		Cheektowaga
		Chelan
		Chelsea | sea?
		Cherokee
		Cherry Hill
		Chesapeake | sea?
		Chester | california?
		Chevy Chase
		*Cheyenne | capital
		*Chicago | team
		Chico | california texas?
		Chicopee
		Chillicothe
		Chincoteague | sea
		Chino | california
		Chino Hills | california
		Christmas | florida?
		Chula Vista | california sea
		Cicero
		*Cincinnati = Cincy | team
		Citrus Heights | california
		Claremont | california
		Claremore
		Clarksburg
		Clarksdale
		Clarksville | texas?
		Clayton | california?
		*Clearwater | florida sea
		Cleburne | texas
		Clemson
		*Cleveland | texas? florida? team
		Clifton | texas?
		Clinton
		Clovis | california
		*Coachella | california
		Coalinga | california
		Cocoa | florida sea?
		*Cocoa Beach | florida sea
		Cody
		Coeur d'Alene
		Colchester
		College Station | texas
		*Colorado Springs
		*Columbia | capital california?
		Columbine
		*Columbus | capital texas? team
		Commerce City
		*Compton | california
		*Concord | capital california
		Conroe | texas
		Conway | florida?
		Coon Rapids
		Cooperstown
		Coos Bay | sea?
		Coral Gables | florida sea
		Coral Springs | florida
		Cordova | sea
		Corinth | texas?
		Corning | california?
		Corona | california
		Coronado | california sea
		*Corpus Christi | texas sea
		Cortez | florida?
		Corvallis
		Costa Mesa | california sea?
		Council Bluffs
		Coventry
		Covina | california
		Covington
		Cranston | sea?
		Crawford | texas
		Crescent City | california florida? sea
		Crested Butte
		Cripple Creek
		Crystal River | florida sea?
		Cullman
		Culpeper
		Culver City | california
		Cumberland
		Cupertino | california
		Custer
		Cut and Shoot | texas
		Cypress | california? texas
		Dahlonega
		*Dallas | texas team
		Dalton
		Daly City | california sea
		Dana Point | california sea
		Danbury | texas?
		Danvers
		Danville | california
		Darien | sea
		Darlington
		Davenport | florida?
		Davie | florida
		Davis | california
		*Dayton | texas?
		*Daytona Beach = Daytona | florida sea
		*Deadwood
		Dearborn
		Decatur | texas?
		Dedham
		Deerfield
		Deerfield Beach | florida sea
		Deer Lodge
		Deer Park | california? texas
		Defiance
		DeKalb | texas?
		DeLand | florida
		Del Mar | california sea
		Delray Beach | florida sea
		Del Rio | california? texas
		Deltona | florida
		Denton | texas
		*Denver | capital team
		Derby
		Derry
		*Des Moines | capital sea?
		Des Plaines
		Destin | florida sea
		*Detroit | team
		Devils Lake
		Diamond Bar | california
		Dickinson | texas?
		Dixville Notch
		*Dodge City
		Doral | florida
		Dothan
		*Dover | capital florida?
		Downey | california
		Doylestown
		Draper
		Dripping Springs | texas
		Dublin | california texas?
		Dubuque
		*Duluth
		Dundalk
		Dunedin | florida sea
		Durango
		Durant
		*Durham | california?
		Duxbury | sea
		Dyersville
		Eagan
		Eagle Pass | texas
		East Chicago
		East Hampton | sea
		East Hartford
		East Lansing
		East Liverpool
		Easton | california?
		East Orange
		East Palestine
		Eastport | sea
		East Rutherford | team?
		Eau Claire
		Eden Prairie
		Edgartown | sea
		Edina
		Edinburg | texas
		Edison
		Edmond
		Edmonds | sea
		El Cajon | california
		El Centro | california
		El Dorado | texas?
		Elgin | texas?
		Elizabeth | sea?
		Elk Grove | california
		Elkhart | texas?
		Elko
		Ellensburg
		Ellicott City
		Elmira
		Elmont | team?
		El Monte | california
		*El Paso | texas
		El Segundo | california sea
		Ely
		Elyria
		Embarrass
		Emeryville | california sea?
		Emporia
		Encinitas | california sea
		Englewood | florida? sea?
		Enid
		Enterprise
		*Erie
		Escondido | california
		Essex
		Estes Park
		*Eugene
		Euless | texas
		Eureka | california sea
		Eureka Springs
		Evanston
		Evansville
		*Everett | sea
		Exeter | california?
		*Fairbanks
		Fairfax | california?
		Fairfield | california texas? sea?
		Fall River | sea?
		Falls Church
		Falmouth | sea
		*Fargo
		Farmington
		Farmington Hills
		Fayetteville
		Federal Way | sea?
		Ferguson
		Ferndale | california?
		Findlay
		Fishers
		Fitchburg
		*Flagstaff
		*Flint
		Florence | texas? sea?
		Flower Mound | texas
		Folly Beach | sea
		Folsom | california
		Fond du Lac
		Fontana | california
		Forks
		Fort Bragg | california sea
		*Fort Collins
		Fort Dodge
		*Fort Lauderdale = ~Ft Lauderdale | florida sea
		Fort Lee
		*Fort Myers | florida sea?
		Fort Pierce | florida sea
		Fort Smith
		Fort Stockton | texas
		Fort Walton Beach | florida sea
		*Fort Wayne
		*Fort Worth = ~Ft Worth | texas
		Foxborough = Foxboro | team?
		Framingham
		Frankenmuth
		*Frankfort | capital
		Franklin | texas?
		Frederick
		*Fredericksburg | texas
		Freehold
		Freeport | texas? florida? sea
		Fremont | california sea?
		French Lick
		*Fresno | california texas?
		Friday Harbor | sea
		*Frisco | texas
		Fullerton | california
		Fulton | texas?
		Gadsden
		Gaffney
		*Gainesville | texas? florida
		Gaithersburg
		Galena
		Galesburg
		Gallatin
		Gallup
		*Galveston | texas sea
		Gardena | california
		Garden City | sea?
		Garden Grove | california
		Garland | texas
		*Gary
		Gastonia
		*Gatlinburg
		Geneva | florida?
		George
		Georgetown | california? texas sea?
		Germantown
		*Gettysburg
		Gig Harbor | sea
		Gilbert
		Gillette
		Gilroy | california
		Glasgow
		Glen Burnie
		Glen Cove | sea
		*Glendale | california team?
		Glendora | california
		Glen Rose | texas
		Glens Falls
		Glenwood Springs
		Gloucester | sea
		Golden
		Goldsboro
		Goleta | california sea
		Goodyear
		Goshen | california?
		Grafton
		Grambling
		Grand Forks
		Grand Island
		Grand Isle | sea
		Grand Junction
		Grand Prairie | texas
		*Grand Rapids
		Grants Pass
		Grapevine | texas
		Grass Valley | california
		Great Barrington
		Great Bend
		*Great Falls
		Great Neck | sea?
		Greeley
		*Green Bay | team
		Greenbelt
		Greenfield | california?
		Green River
		*Greensboro
		*Greenville | california? texas?
		*Greenwich | sea
		Greenwood
		Gresham
		Grinnell
		Grosse Pointe
		Groton | sea
		Gulfport | florida? sea
		Gulf Shores | sea
		Guthrie
		Hackensack
		Hagerstown
		Haleiwa | sea
		Half Moon Bay | california sea
		Hamburg
		Hamden
		Hamilton | texas?
		Hammond
		Hampton | sea
		Hamtramck
		Hana | sea
		Hanalei | sea
		Hanford | california
		Hannibal
		Hanover
		Harlan
		Harlingen | texas
		Harpers Ferry
		*Harrisburg | capital
		Harrisonburg
		*Hartford | capital
		Hastings
		Hattiesburg
		Haverhill | florida?
		Havre
		Havre de Grace | sea?
		Hawthorne | california florida?
		Hays
		Hayward | california sea?
		Hazard
		Hazleton
		Healdsburg | california
		Helen
		*Helena | capital
		Hell
		Hemet | california
		Hempstead | texas? sea?
		*Henderson | texas?
		Hendersonville
		Hereford | texas
		Hermiston
		Hermosa Beach | california sea
		Herndon
		*Hershey
		Hesperia | california
		Hialeah | florida
		Hibbing
		Hickory
		Hicksville
		Highland | california
		Highland Park | texas?
		Highlands Ranch
		High Point | florida?
		Hillsboro | texas?
		Hillsborough | california? sea?
		Hillsdale
		Hilo | sea
		*Hilton Head Island = *Hilton Head | sea
		Hingham | sea
		Hobbs
		*Hoboken | sea?
		Holcomb
		Holland | texas?
		Hollister | california
		*Hollywood | california? florida sea
		Holyoke
		Homer | sea
		Homestead | florida sea?
		Homewood
		*Honolulu | capital sea
		Hood River
		Hoover
		Hope
		Hot Springs
		Houma
		*Houston | texas sea? team
		Hudson | texas? florida? sea?
		Humble | texas
		Huntersville
		Huntington | texas? sea?
		*Huntington Beach | california sea
		*Huntsville | texas?
		Huron | california?
		Hurricane
		Hutchinson
		Hyannis | sea
		Hyde Park
		Idaho Falls
		*Independence
		*Indianapolis = Indy | capital team
		Indio | california
		*Inglewood | california team?
		Intercourse
		International Falls
		*Iowa City
		Ipswich | sea
		*Irvine | california
		Irving | texas
		Irvington
		Islamorada | florida sea
		Islip | sea
		Issaquah
		*Ithaca
		*Jackson | capital california?
		*Jacksonville | texas? florida sea team
		Jacksonville Beach | florida sea
		Jamestown | california? sea?
		Janesville | california?
		Jasper | texas? florida?
		*Jefferson City | capital
		*Jersey City | sea?
		Jim Thorpe
		Johns Creek
		Johnson City | texas?
		Johnstown
		Joliet
		Jonesboro
		Joplin
		Joshua Tree | california
		Junction City
		*Juneau | capital sea
		Jupiter | florida sea
		Jurupa Valley | california
		Kahului | sea
		Kailua | sea
		*Kailua-Kona = Kona | sea
		*Kalamazoo
		Kalispell
		Kanab
		Kaneohe | sea
		Kankakee
		Kannapolis
		*Kansas City | team
		Kapaa | sea
		Katy | texas
		Kearney
		Kearny
		Keene | texas?
		Keizer
		Kemah | texas sea?
		Kenai | sea
		Kendall | florida sea?
		Kennebunk | sea
		Kennebunkport | sea
		Kenner
		Kennesaw
		Kennewick
		Kenosha
		Kent
		Kerrville | texas
		Ketchikan | sea
		Ketchum
		Key Biscayne | florida sea
		Key Largo | florida sea
		*Key West | florida sea
		Kihei | sea
		Kill Devil Hills | sea
		Killeen | texas
		Killington
		Kingman
		King of Prussia
		Kingsport
		Kingston | sea
		Kingsville | texas
		Kirkland
		Kirksville
		Kirkwood
		*Kissimmee | florida
		Kittery | sea
		Kitty Hawk | sea
		Klamath Falls
		*Knoxville
		Kodiak | sea
		Kokomo
		Kutztown
		Kyle | texas
		Laconia
		La Crosse
		Lafayette | california?
		LaGrange | texas?
		*Laguna Beach | california florida? sea
		Laguna Niguel | california
		La Habra | california
		*Lahaina | sea
		Lake Charles | sea?
		Lake City | florida
		Lake Elsinore | california
		Lake Forest | california
		Lake Geneva
		Lake George
		Lake Havasu City = Lake Havasu
		Lakeland | florida
		Lake Oswego
		*Lake Placid | florida?
		Lakeville
		Lakewood | california
		La Mesa | california texas?
		*Lancaster | california texas?
		Landover | team?
		*Lansing | capital
		La Porte | texas sea?
		Laramie
		*Laredo | texas
		Largo | florida sea?
		*Las Cruces
		*Las Vegas = *Vegas | team
		Latrobe
		Lauderhill | florida
		Laughlin
		Laurel | florida? sea?
		Lawrence
		Lawton
		Layton
		Lead
		Leadville
		League City | texas sea?
		Leavenworth
		Lebanon
		Leesburg | florida?
		Lee's Summit
		Lehi
		Lehigh Acres | florida
		Lenoir
		Lenox
		Leominster
		Levittown
		Lewes | sea
		Lewisburg
		Lewiston | california?
		Lewisville | texas
		*Lexington | texas?
		Liberal
		Liberty | texas?
		Lihue | sea?
		Lima
		*Lincoln | capital california?
		Lincoln City | sea
		*Little Rock | capital california?
		Littleton
		Livermore | california
		Livingston | california? texas?
		Livonia
		Lockhart | texas florida?
		Lockport
		Lodi | california
		Logan
		*Long Beach | california sea
		Long Branch | sea
		Longmont
		Longview | texas
		Lorain
		*Los Alamos | california?
		Los Altos | california
		*Los Angeles = *~LA | california sea team
		Los Gatos | california
		*Louisville
		Loveland
		Lowell
		*Lubbock | texas
		Luckenbach | texas
		Lufkin | texas
		Luray
		Lynchburg
		Lynn | sea
		Lynnwood
		Lynwood | california
		Mackinac Island
		Mackinaw City
		Macomb
		*Macon
		Madera | california
		*Madison | capital florida? sea?
		Madrid
		Malden
		*Malibu | california sea
		Mammoth Lakes | california
		Manassas
		*Manchester | sea?
		Manhattan
		Manhattan Beach | california sea
		Mankato
		Mansfield | texas
		Manteca | california
		Maple Grove
		Marathon | florida sea
		Marble Falls | texas
		Marblehead | sea
		Marco Island | florida sea
		*Marfa | texas
		Marietta
		Marion | texas? sea?
		Marquette
		Marshfield
		Martinez | california sea?
		Martinsburg
		Marysville | california? sea?
		Maryville
		Mason City
		Massapequa | sea?
		McAlester
		McAllen | texas
		McKeesport
		McKinney | texas
		McLean
		McMinnville
		Medford
		Media
		Medina | texas?
		*Melbourne | florida sea?
		*Memphis | texas? florida? sea? team
		Mendocino | california sea
		Menifee | california
		Menlo Park | california sea?
		Merced | california
		Mercer Island
		Meriden
		Meridian | texas?
		*Mesa
		Mesquite | texas
		Metairie
		Metropolis
		Mexican Hat
		*Miami | florida sea team
		*Miami Beach | florida sea
		Miami Gardens | florida team?
		Michigan City
		Middleburg | florida?
		Middlebury
		Middleton
		Middletown | california? sea?
		Midland | texas
		Midway | florida? sea?
		Midwest City
		Miles City
		Milford | sea
		Millcreek
		Mill Valley | california sea?
		Milpitas | california
		*Milwaukee | team
		Milwaukie
		*Minneapolis | team
		Minnetonka
		Minot
		Miramar | florida
		Mission | texas
		Mission Viejo | california
		*Missoula
		Missouri City | texas
		Mitchell
		*Moab
		*Mobile | sea?
		Modesto | california
		Mojave | california
		Moline
		Monroe
		Monrovia | california
		Montauk | sea
		Montclair | california?
		Montebello | california
		*Monterey | california sea
		Monterey Park | california
		*Montgomery | capital
		Monticello | florida?
		*Montpelier | capital
		Montrose
		Moore
		Moorhead
		Moorpark | california
		Moreno Valley | california
		Morgan City
		Morgan Hill | california
		Morgantown
		Morristown
		Morro Bay | california sea
		Moscow
		Mountain View | california
		Mount Airy
		Mount Dora | florida
		Mount Pleasant | texas? sea
		Mount Shasta | california
		Mount Vernon | texas?
		Muncie
		Murfreesboro
		Murray
		Murrieta | california
		Muscle Shoals
		Muskegon
		Muskogee
		*Myrtle Beach | sea
		Mystic | sea
		Nacogdoches | texas
		Nags Head | sea
		Nampa
		Nantucket | sea
		*Napa | california
		Naperville
		*Naples | texas? florida sea
		Narragansett | sea
		*Nashua
		*Nashville | capital team
		Natchez
		Natchitoches
		Natick
		National City | california sea
		Nauvoo
		Nazareth
		Needham
		Needles | california
		Nevada City | california
		*Newark | california? texas? sea? team?
		New Bedford | sea
		Newberg
		New Bern
		New Braunfels | texas
		New Britain
		New Brunswick
		Newburgh
		Newburyport | sea
		New Canaan
		*New Haven | sea
		New Hope
		New London | sea
		New Madrid
		Newnan
		*New Orleans = ~NOLA | sea? team
		New Paltz
		*Newport | sea
		*Newport Beach | california sea
		Newport News | sea?
		New Rochelle | sea
		New Smyrna Beach | florida sea
		Newton | texas?
		Newtown
		*New York City = *New York, ~NYC | sea team
		*Niagara Falls
		Noblesville
		Nogales
		Nome | sea
		*Norfolk | sea
		Normal
		*Norman
		Norristown
		Northampton
		North Charleston | sea?
		North Conway
		Northfield | sea?
		North Las Vegas
		North Little Rock
		North Miami | florida sea?
		North Platte
		North Pole
		North Port | florida sea?
		North Richland Hills | texas
		Norwalk | california sea
		Novi
		Nyack
		Oak Harbor | sea
		*Oakland | california florida? sea? team?
		Oak Lawn
		Oak Park | california?
		Oak Ridge | florida?
		Oberlin
		Ocala | florida
		*Ocean City | florida? sea
		Oceanside | california sea
		Ocracoke | sea
		*Odessa | texas florida?
		O'Fallon
		Ogallala
		*Ogden
		Ogunquit | sea
		Oil City
		Ojai | california
		*Oklahoma City = ~OKC | capital team
		Olathe
		Old Bridge
		*Olympia | capital sea?
		*Omaha
		Ontario | california
		*Orange | california texas?
		Orangeburg
		Orchard Park | team?
		Oregon City
		Orem
		*Orlando | florida team
		Orland Park
		Ormond Beach | florida sea
		Orono
		Oroville | california
		Osage Beach
		*Oshkosh
		Oswego
		Ottawa
		Ottumwa
		Ouray
		Overland Park
		Owensboro
		Oxford
		Oxnard | california sea
		Oyster Bay | sea
		Pacifica | california sea
		Pacific Grove | california sea
		Paducah | texas?
		Page
		Pahrump
		Paia | sea
		Palatine
		Palestine | texas
		Palm Bay | florida sea?
		*Palm Beach | florida sea
		Palm Coast | florida sea
		Palmdale | california
		Palm Desert | california
		*Palm Springs | california florida?
		*Palo Alto | california
		Pampa | texas
		*Panama City | florida sea
		*Panama City Beach | florida sea
		Paradise | california? team?
		Paramus
		Paris | texas
		*Park City
		Parkersburg
		Parma
		*Pasadena | california texas
		Pascagoula | sea
		Pasco
		Paso Robles | california
		Passaic
		Paterson
		Patterson | california
		Pawtucket
		Peabody
		Peachtree City
		Pearland | texas
		Pearl City | sea?
		Pecos | texas
		Peekskill
		Pella
		Pembroke Pines | florida
		Pendleton
		*Pensacola | florida sea
		*Peoria
		Perris | california
		Perry | florida
		Perth Amboy | sea?
		Petaluma | california
		Petersburg | texas? sea?
		Petoskey
		Pflugerville | texas
		Pharr | texas
		*Philadelphia = *Philly | team
		*Phoenix | capital team
		Pico Rivera | california
		*Pierre | capital
		*Pigeon Forge
		Pikeville
		Pine Bluff
		Pinehurst | texas?
		Piscataway
		Pismo Beach | california sea
		Pittsburg | california texas?
		*Pittsburgh | team
		Pittsfield
		Placerville | california
		Plainfield
		Plains | texas?
		*Plano | texas
		Plantation | florida
		Plattsburgh
		Pleasanton | california texas?
		*Plymouth | sea
		Pocatello
		Point Pleasant | sea
		Pomona | california
		Pompano Beach | florida sea
		Ponca City
		Ponte Vedra Beach = Ponte Vedra | florida sea
		Pontiac
		Port Angeles | sea
		Port Arthur | texas sea?
		Port Charlotte | florida sea?
		Port Chester
		Porterville | california
		Port Huron
		*Portland | texas? sea? team
		Portsmouth | sea
		Port St. Lucie = Port Saint Lucie | florida sea?
		Port Townsend | sea
		Potomac
		Pottsville
		Poughkeepsie
		Poway | california
		Prairie du Chien
		Prescott
		Presque Isle
		Primm
		*Princeton | texas? florida?
		Prosper | texas
		*Providence | capital sea?
		*Provincetown | sea
		*Provo
		*Pueblo
		Pulaski
		Pullman
		Punta Gorda | florida sea?
		Punxsutawney
		Put-in-Bay
		Puyallup
		Quantico
		Quincy | california? florida? sea
		Racine
		Radford
		*Raleigh | capital team
		Rancho Cordova | california
		Rancho Cucamonga | california
		Rancho Mirage | california
		Rapid City
		Reading
		Red Bank
		Redding | california
		Redlands | california
		*Redmond
		Redondo Beach | california sea
		Red Wing
		Redwood City | california sea?
		Rehoboth Beach = Rehoboth | sea
		*Reno | texas?
		Renton
		Reston
		Revere | sea
		Rexburg
		Rhinebeck
		Rialto | california
		Richardson | texas
		Richland
		*Richmond | capital california texas? sea?
		Ridgewood
		Rio Rancho
		Ripon | california?
		Riverhead | sea?
		*Riverside | california sea?
		Riverview | florida
		*Roanoke | texas?
		*Rochester
		Rochester Hills
		Rockford
		Rock Hill
		Rock Island | florida?
		Rockland | sea
		Rocklin | california
		Rockport | texas sea
		Rock Springs | texas?
		Rockville
		Rockwall | texas
		Rocky Mount
		Rogers | texas?
		Rolla
		Rome
		Roseburg
		Roseville | california
		Roslyn
		*Roswell
		Round Rock | texas
		Rowlett | texas
		Royal Oak
		Rugby
		Ruidoso
		Russellville
		Rutland
		Rye | sea
		Saco | sea
		*Sacramento | capital california team
		Sag Harbor | sea
		Saginaw | texas?
		*Salem | capital sea
		Salina
		Salinas | california
		Salisbury
		*Salt Lake City = *Salt Lake, ~SLC | capital team
		Sammamish
		San Angelo | texas
		*San Antonio | texas florida? team
		San Bernardino | california
		San Bruno | california
		San Carlos | california texas?
		San Clemente | california sea
		*San Diego | california texas? sea team
		Sandpoint
		Sandusky
		Sandwich | sea
		Sandy
		Sandy Springs
		Sanford | florida
		*San Francisco = San Fran, ~SF | california sea team
		San Gabriel | california
		Sanibel | florida sea
		*San Jose | california sea? team
		San Juan Capistrano | california sea?
		San Leandro | california sea?
		*San Luis Obispo | california
		San Marcos | california texas
		San Marino | california
		San Mateo | california sea?
		San Rafael | california sea?
		San Ramon | california
		*Santa Ana | california
		*Santa Barbara | california sea
		Santa Clara | california team?
		Santa Clarita | california
		Santa Claus
		*Santa Cruz | california sea
		*Santa Fe | capital texas?
		Santa Maria | california
		*Santa Monica | california sea
		San Tan Valley
		*Santa Rosa | california texas?
		Santee | california
		Saranac Lake
		*Sarasota | florida sea
		Saratoga | california
		*Saratoga Springs
		Saugatuck
		Sault Ste. Marie = Sault Sainte Marie
		Sausalito | california sea?
		*Savannah | texas? sea?
		Scarsdale
		Schaumburg
		Schenectady
		Scituate | sea
		Scottsbluff
		*Scottsdale
		*Scranton
		Seal Beach | california sea
		Seaside | california? florida sea
		Seaside Heights | sea
		SeaTac | sea?
		*Seattle | sea team
		Sebring | florida
		Secaucus
		Sedalia
		*Sedona
		Seguin | texas
		Selma | california texas?
		Seneca Falls
		Sequim | sea?
		Sevierville
		Seward | sea
		Seymour | texas?
		Shaker Heights
		Shakopee
		Shawnee
		Sheboygan
		Shelby
		Shelbyville
		Sheridan | california?
		Sherman | texas
		Shiner | texas
		*Shreveport
		Silver City
		Silver Spring
		Silverton
		Simi Valley | california
		*Sioux City
		*Sioux Falls
		Sisters
		Sitka | sea
		Skagway | sea
		Skokie
		Sleepy Hollow | california?
		Slidell | sea?
		Smithfield
		Snoqualmie
		Socorro | texas?
		Solvang | california
		Somerville | texas? sea?
		Sonoma | california
		Southampton | sea
		Southaven
		*South Bend
		Southfield
		South Fulton
		South Gate | california florida?
		South Jordan
		Southlake | texas
		South Lake Tahoe | california
		South Padre Island | texas sea
		South San Francisco | california sea?
		Sparks | texas?
		Spartanburg
		Spearfish
		Speedway
		*Spokane
		Spokane Valley
		Spring | texas
		Springdale
		*Springfield | capital florida? sea?
		Spring Hill | florida
		Spring Valley | california?
		Stafford | texas
		*Stamford | texas? sea
		Starkville
		State College
		Statesboro
		Statesville
		*St. Augustine = *Saint Augustine | florida sea
		Staunton
		St. Charles = Saint Charles
		St. Cloud = Saint Cloud | florida?
		Steamboat Springs
		Stephenville | texas
		Sterling Heights
		Steubenville
		Stevens Point
		St. George = Saint George | florida?
		St. Helena = Saint Helena | california
		Stillwater
		St. Johnsbury = Saint Johnsbury
		St. Joseph = Saint Joseph
		*St. Louis = *Saint Louis | team
		St. Louis Park = Saint Louis Park
		Stockbridge
		*Stockton | california
		Stone Mountain
		Stowe
		*St. Paul = *Saint Paul | capital texas? team
		*St. Petersburg = *Saint Petersburg, ~St Pete | florida sea team?
		Stratford | california? texas? sea
		Stroudsburg
		Stuart | florida sea?
		Sturbridge
		Sturgeon Bay
		Sturgis
		Suffolk
		Sugar Land | texas
		Summerville
		Summit
		Sumter
		Sunny Isles Beach = Sunny Isles | florida sea
		Sunnyvale | california texas?
		Sunrise | florida team?
		Sun Valley
		Surfside | florida sea
		Surprise
		Susanville | california
		Swarthmore
		Sweetwater | texas florida?
		*Syracuse
		*Tacoma | sea
		Tahlequah
		Takoma Park
		Talladega
		*Tallahassee | capital florida
		Tamarac | florida
		*Tampa | florida sea? team
		*Taos
		Tarpon Springs | florida sea
		Tarrytown
		Taunton
		Taylor | texas?
		Taylorsville
		Teaneck
		*Telluride
		Temecula | california
		*Tempe
		Temple | texas
		Terlingua | texas
		Terre Haute
		Texarkana | texas
		Texas City | texas sea
		The Dalles
		Thermopolis
		The Villages | florida
		The Woodlands | texas
		Thibodaux
		Thornton | california?
		*Thousand Oaks | california
		Tiburon | california sea?
		Ticonderoga
		Tillamook | sea?
		Tinley Park
		Titusville | florida sea?
		*Toledo
		Tombstone
		Toms River | sea?
		*Topeka | capital
		Torrance | california sea
		Towson
		Tracy | california
		Traverse City
		*Trenton | capital florida?
		Trinidad
		Troy | texas?
		Truckee | california
		Truro | sea
		Truth or Consequences
		*Tucson
		Tucumcari
		Tulare | california
		*Tulsa
		Tupelo
		Turlock | california
		*Tuscaloosa
		Tuskegee
		Tustin | california
		Twentynine Palms | california
		Twin Falls
		Tybee Island | sea
		Tyler | texas
		Tysons = Tysons Corner
		Ukiah | california
		Union
		Union City | california
		Upland | california
		Urbana
		Utica
		Utqiaġvik = Barrow | sea
		Uvalde | texas
		Vacaville | california
		*Vail
		Valdez | sea
		Valdosta
		Valentine
		Vallejo | california sea?
		Valley Forge
		Valparaiso | florida? sea?
		*Vancouver
		Van Horn | texas
		*Venice | california? florida sea
		*Ventura = San Buenaventura | california sea
		Vero Beach | florida sea
		Versailles
		Vicksburg
		Victoria | texas
		Victorville | california
		Vidalia
		Vienna
		Vincennes
		Vineland
		*Virginia Beach | sea
		Virginia City
		Visalia | california
		Vista | california
		*Waco | texas
		Wahoo
		Wailea | sea
		Waimea
		Waipahu | sea?
		Wakefield
		Wake Forest
		Waldorf
		Wall
		*Walla Walla
		Walnut Creek | california
		Waltham
		Warner Robins
		Warren | sea?
		Warsaw
		Warwick | sea?
		*Washington D.C. = *Washington, ~DC | capital team
		Wasilla
		Waterbury
		Waterford | california? sea?
		Waterloo
		Watertown | florida?
		Waterville
		Watkins Glen
		Watsonville | california sea?
		Waukegan
		Waukesha
		Wausau
		Waxahachie | texas
		Waycross
		Weatherford | texas
		Weed | california
		Weehawken
		Wellesley
		Wellfleet | sea
		Wellington | texas? florida
		Wenatchee
		Wendover
		West | texas
		West Allis
		West Chester | florida?
		West Covina | california
		West Des Moines
		Westerly | sea
		Westerville
		Westfield
		West Hartford
		West Haven | sea
		*West Hollywood | california
		West Jordan
		West Lafayette
		Westland
		West Memphis
		Westminster | california
		West New York
		Weston | florida
		West Orange | texas?
		*West Palm Beach | florida sea?
		Westport | sea
		West Sacramento | california team?
		West Valley City
		West Yellowstone
		Weymouth | sea
		Wheaton
		Wheeling
		Whitefish
		White Plains
		White Sulphur Springs
		Whittier | california sea?
		*Wichita
		Wichita Falls | texas
		Wildwood | texas? florida? sea
		Wilkes-Barre
		*Williamsburg | florida?
		Williamsport
		Williamstown
		Williston | florida?
		*Wilmington | sea?
		Wilson
		Wilton | california?
		Winchester | california?
		Winnemucca
		Winnetka
		Winona
		Winslow
		*Winston-Salem
		Winter Garden | florida
		Winter Haven | florida
		Winter Park | florida
		Wisconsin Dells
		Woodbridge | california?
		Woodbury
		Woodland | california
		Woodstock
		Woonsocket
		Wooster
		*Worcester
		Wylie | texas
		Xenia
		Yakima
		Yankton
		Yarmouth | sea
		Yellow Springs
		*Yonkers
		Yorba Linda | california
		York | sea?
		Yorktown | texas? sea?
		*Youngstown | florida?
		Yountville | california
		Ypsilanti
		Yreka | california
		Yuba City | california
		Yukon
		Yuma
		Zanesville
		Zephyrhills | florida
	`,
	wrong: [
		{ say: ["Wyoming", "Delaware", "Virginia"], why: "That's best known as a state. Name a city in it." },
		{ say: ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "West Virginia", "Wisconsin", "Washington State", "New York State"], why: "That's a state. Name a city in it." },
		{ say: ["District of Columbia"], why: "The district is one city. Call it Washington." },
		{ say: ["Brooklyn", "Queens", "Bronx", "Staten Island", "Harlem", "Times Square", "Wall Street", "SoHo", "Coney Island", "Greenwich Village", "Broadway", "Tribeca", "Flushing"], why: "That's part of New York City." },
		{ say: ["Long Island"], why: "Long Island is an island with many towns on it." },
		{ say: ["Silicon Valley", "Napa Valley", "Bay Area", "Cape Cod", "Outer Banks", "Florida Keys", "New England", "Jersey Shore", "Rocky Mountains", "Appalachia", "Ozarks", "Orange County", "SoCal", "Midwest", "Upstate New York", "Death Valley", "Panhandle", "Twin Cities", "Deep South", "Dakota", "Carolina"], why: "That's a region. Name a city in it." },
		{ say: ["Maui", "Oahu", "Kauai", "Big Island", "Molokai", "Lanai", "Martha's Vineyard", "Manhattan Island", "Alcatraz", "Block Island", "Kodiak Island", "San Juan Islands"], why: "That's an island. Name a town on it." },
		{ say: ["Waikiki", "Pearl Harbor"], why: "That's part of Honolulu." },
		{ say: ["Bel Air", "Compton Heights", "Echo Park", "Koreatown", "Westwood", "San Fernando Valley", "Sherman Oaks", "Studio City", "Silver Lake", "Van Nuys", "Encino", "Reseda", "Hollywood Hills"], why: "That's part of Los Angeles." },
		{ say: ["La Jolla"], why: "La Jolla is part of San Diego." },
		{ say: ["South Beach"], why: "South Beach is part of Miami Beach." },
		{ say: ["Haight-Ashbury", "Fisherman's Wharf"], why: "That's part of San Francisco." },
		{ say: ["French Quarter"], why: "That's part of New Orleans." },
		{ say: ["Buckhead"], why: "Buckhead is part of Atlanta." },
		{ say: ["Georgetown DC"], why: "That's part of Washington." },
		{ say: ["Jackson Hole"], why: "Jackson Hole is a valley. The town in it is Jackson." },
		{ say: ["Yosemite", "Yellowstone", "Grand Canyon", "Zion", "Lake Tahoe", "Mount Rushmore", "Niagara", "Glacier", "Everglades", "Hoover Dam", "Area 51", "Acadia", "Arches"], why: "That's a sight or a park. Name a town near it." },
		{ say: ["Disneyland", "Disney World", "Universal Studios", "Epcot"], why: "That's a theme park. Name the city it's near." },
		{ say: ["Las Vegas Strip"], why: "The Strip is a street just outside Las Vegas." },
		{ say: ["Colombia", "Laos", "Ghana", "Mongolia", "Ireland", "Israel", "Jamaica", "Kenya", "Mexico", "Canada", "Brazil", "Peru", "England", "France", "Cuba", "Bahamas", "Puerto Rico", "Spain", "Italy", "Germany", "Japan", "China", "India"], why: "That's best known as another country." },
		{ say: ["United States", "USA", "America"], why: "That's the whole country. Name a city in it." },
		{ say: ["San Juan", "Ponce", "Guam", "Hagatna"], why: "That's in a US territory. This list keeps to the states and Washington." },
		{ say: ["London", "Toronto", "Montreal", "Barcelona", "Sydney", "Mexico City", "Tijuana", "Cancun", "Cabo", "Quebec City", "Calgary", "Edmonton", "Winnipeg", "Tokyo", "Beijing", "Hong Kong", "Dubai", "Milan", "Havana", "Nassau", "Liverpool", "Edinburgh", "Seoul", "Mumbai", "Shanghai", "Bangkok", "Singapore", "Istanbul", "Rio de Janeiro", "Juarez", "Halifax", "Brussels", "Copenhagen", "Oslo", "Stockholm", "Munich", "Frankfurt", "Budapest", "Prague", "Lisbon"], why: "The well-known one isn't in the United States." },
		{ say: ["Gotham", "Gotham City", "Emerald City", "Bedrock", "South Park", "Quahog", "Hawkins", "Bikini Bottom", "Pawnee", "Stars Hollow", "Schitt's Creek", "Twin Peaks", "Mayberry", "Hill Valley", "Sunnydale", "Riverdale", "Smallville", "Vice City", "Los Santos", "Liberty City", "Radiator Springs", "Night City", "Raccoon City"], why: "The famous one is made up." },
	],
	filler: ["alabama", "alaska", "arizona", "arkansas", "california", "connecticut", "delaware", "florida", "georgia", "hawaii", "illinois", "indiana", "kentucky", "louisiana", "maine", "maryland", "massachusetts", "minnesota", "mississippi", "montana", "nebraska", "ohio", "pennsylvania", "tennessee", "utah", "vermont", "wyoming", "usa"],
	apart: [
		"A Coruña", "Auckland", "Blackburn", "Canterbury", "Chichester", "Cork", "Dartmouth", "Davos", "Doncaster", "Essen", "Faro", "Gillingham",
		"Hull", "Kandy", "Kiel", "Lyon", "Lublin", "Livingstone", "Lodz", "Palma", "Port Said", "Praia", "Preston", "Salford",
		"Santiago", "Santa Marta", "Southend", "Stoke", "Townsville", "Tula", "Warrington", "Whistler", "Breda", "Trento", "Village", "Mountain",
		"Summer", "Bread", "Hello", "None", "Garden", "Rose", "Bone", "Head", "Hand", "Nose", "Pear", "Plane",
		"Mint", "Boxing", "Champagne", "Caramel", "Camel", "Moose", "Pope", "Piano", "South Boston", "Maryvale", "East New York", "Washington Heights",
		"North Peoria", "Bushwick", "Alief", "Dorchester", "West Albany", "West Town", "San Pedro", "West Ridge", "Dale City", "Parkchester", "North Hollywood", "Carol City",
		"Canoga Park", "Pine Hills", "Port Orange", "Center City", "North Hills", "Briarwood", "Delano", "South Hill", "Albany Park", "Mott Haven", "Havertown", "Redford",
		"Wharton", "La Mirada", "Vermont Square", "Glenview", "Jeffersonville", "San Jacinto", "Keller", "Oro Valley", "Sayreville", "Oakland Park", "Urbandale", "North Lauderdale",
		"Southington", "Henrietta", "Southglenn", "Woodside", "Riverton", "The Colony", "Catonsville", "West Hills", "Gage Park", "Lake Ridge", "Burke", "Morris Heights",
		"Maplewood", "Duncanville", "New Berlin", "Romeoville", "Kensington", "Hurst", "Stanton", "Little Elm", "Huber Heights", "Woodlawn", "Park Ridge", "Plant City",
		"Odenton", "Mableton", "Ewing", "Woodhaven", "Richfield", "Oakville", "Mooresville", "Kearns", "Wentzville", "Rosenberg", "East Point", "Prattville",
		"Cooper City", "Torrington", "Stow", "North Center", "Leawood", "Dyker Heights", "Collinwood", "Benton", "La Presa", "El Mirage", "Oak Hill", "Foster City",
		"Fairborn", "Hinesville", "Cobbs Creek", "Woodridge", "Carrollwood", "Somerton", "Redan", "West Lawn", "Mount Lebanon", "Alabaster", "Mason", "Eastpointe",
		"Bustleton", "Westlake", "Sun Prairie", "Springville", "Cookeville", "Garfield", "West Bend", "Naugatuck", "Holly Springs", "East Lake", "Lakeside", "Fair Oaks",
		"Radnor", "Herriman", "Pikesville", "Parkville", "Clearfield", "Newington", "Santa Paula", "Eldersburg", "Kaysville", "San Pablo", "Carney", "Niles",
		"Branford", "Raytown", "Tewksbury", "Glenville", "East Haven", "Harker Heights", "Fort Hamilton", "Allston", "Burton", "Perry Hall", "West Islip", "Chamblee",
		"Monroeville", "Oak Forest", "Holmesburg", "Vestal", "Bella Vista", "Paragould", "Bergenfield", "Tucker", "West Chicago", "Wilmette", "Crofton", "Eagle Mountain",
		"Lindenhurst", "Tualatin", "Milton", "Jeffersontown", "Stoughton", "West Linn", "Leisure City", "Zionsville", "Barberton", "Plainview", "South Laurel", "Pennsport",
		"Ellendale", "Neenah", "Alvin", "Maple Valley", "Hazelwood", "Mint Hill", "Edgewood", "Colleyville", "Lochearn", "Castlewood", "Balch Springs", "Woodburn",
		"Mauldin", "Bridgeton", "Brownsburg", "Westmont", "Vineyard", "Eagle River", "Uniondale", "Muskego", "Scaggsville", "Lawndale", "North Haven", "Loma Linda",
		"Elk River", "Hunt Valley", "Champlin", "Morrisville", "Kernersville", "Brookings", "Eagle", "El Cerrito", "Frankford", "Loves Park", "Avon Lake", "Rosemount",
		"Bellview", "Terrytown", "Dolton", "Denison", "Palm City", "Isla Vista", "Roselle", "Westpark", "Lisle", "Morgan Park", "Tremont", "Lincolnia",
		"Haines City", "Millbrae", "Valley Station", "Lennox", "Wilsonville", "Pottstown", "Cranford", "Wasco", "Prichard", "New Brighton", "Ruston", "Northwood",
		"Hillside", "Northdale", "Del City", "Great Kills", "Park Forest", "Westchase", "Sugar Hill", "Anthem", "Lumberton", "Waynesboro", "Perrysburg", "Green Valley",
		"Kinston", "Trussville", "East Ridge", "Agoura Hills", "Silver Firs", "Johnston", "Gardner", "NoMa", "Wade Hampton", "Murphy", "Coralville", "Bayville",
		"Charlestown", "Cartersville", "Affton", "Rose Hill", "Glen Avon", "Murrysville", "Eastmont", "Haddington", "Pace", "New Caney", "DeBary", "Lyndhurst",
		"Bryant", "Newburg", "Hayesville", "Warrensburg", "Clemmons", "Sand Springs", "Painesville", "Holtsville", "Lynbrook", "Eastchester", "Madisonville", "Badger",
		"Pinecrest", "Angleton", "Green Haven", "Horizon City", "Howard", "Glassboro", "Matteson", "Old Jamestown", "Weirton", "Fairwood", "Camp Springs", "Southbridge",
		"Bartow", "Cortland", "Berea", "Twinsburg", "Brook Park", "Park View", "Langley Park", "Frederickson", "Iselin", "Suwanee", "Rutherford", "Chowchilla",
		"Hyattsville", "Round Lake", "Yorkville", "Bensenville", "Amesbury", "Belle Glade", "Eastlake", "Cutler", "Dumont", "Leland", "Colonia", "Calverton",
		"Ocean Springs", "Hinsdale", "Brightwood", "Allendale", "Prunedale", "South Houston", "Tallmadge", "New Philadelphia", "North Canton", "Plainville", "Idylwood", "Kings Park",
		"Redland", "Kuna", "Woodmere", "Holden", "South Ogden", "Parkside", "Sayville", "Lemont", "Dyersburg", "Beltsville", "Chalmette", "Shorewood",
		"Morganton", "Denville", "Norcross", "Oak Grove", "Hazel Park", "Pinewood", "Lansdale", "Sikeston", "‘Ewa Beach", "South River", "Hough", "Streetsboro",
		"Baychester", "Bellmore", "Jollyville", "Dyer", "Abington", "Overland", "Grandville", "Sunland Park", "Southchase", "Pearl River", "Myrtle Grove", "Aldine",
		"Wilkinsburg", "Gatesville", "Highland Springs", "McKinley Park", "Elkridge", "Otsego", "Lake Wales", "Laurinburg", "Mastic", "Eden", "Westbury", "Bostonia",
		"Dickson", "Millbrook", "Stallings", "Berkley", "Merrifield", "Fords", "Clearlake", "Rossville", "Vandalia", "West Park",
	],
});
