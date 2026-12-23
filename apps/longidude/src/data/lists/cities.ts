import { list } from "../list.ts";

// Cities of about 500,000 people or more that an English speaker might name, US ones from about 100,000, every national
// capital, and smaller ones people know. Well-known towns count, and so do famous ancient cities. A part of a city, such
// as Brooklyn, doesn't. Former names are other names for the same city, checked against GeoNames.
// Places that share a name are one entry: a fact is sure when it holds for a well-known one, and "?" for a lesser one.
// Istanbul, Cyprus and the Caucasus are "?" for both Europe and Asia. The Caribbean outside Cuba, the Dominican Republic
// and Puerto Rico is "?" for Latin America. "sea" is "?" for ports on a river mouth and cities just inland.
// "capital" is "?" for disputed and former seats of government, and for the capitals of territories and UK nations.
export default list({
	id: "cities",
	one: "city",
	source: [
		"https://www.geonames.org/",
		"https://en.wikipedia.org/wiki/Wikipedia:Vital_articles/Level_5/Geography/Cities",
		"https://en.wikipedia.org/wiki/List_of_national_capitals",
		"https://en.wikipedia.org/wiki/List_of_largest_cities",
	],
	checked: "2026-12-22",
	facts: {
		europe: { ask: "city in Europe", miss: "That one isn't in Europe." },
		asia: { ask: "city in Asia", miss: "That one isn't in Asia." },
		africa: { ask: "city in Africa", miss: "That one isn't in Africa." },
		latin: { ask: "city in Latin America", miss: "That one isn't in Latin America." },
		sea: { ask: "city by the sea", miss: "That one isn't by the sea." },
		capital: { ask: "city that is a national capital", miss: "That one isn't a national capital." },
	},
	names: `
		Aachen = Aix-la-Chapelle | europe
		Aalborg | europe sea?
		Aarhus | europe sea
		Aba | africa
		Abadan | asia sea?
		Abbotsford
		Abbottabad | asia
		*Aberdeen | europe sea
		Aberystwyth | europe sea
		Abidjan | africa sea capital?
		Abilene
		*Abu Dhabi | asia sea capital
		Abu Ghraib | asia
		Abuja | africa capital
		Abu Simbel | africa
		*Acapulco | latin sea
		Accra | africa sea capital
		A Coruña = La Coruña, Corunna | europe sea
		Acre = Akko | asia sea
		Adana | asia
		*Addis Ababa | africa capital
		*Adelaide | sea
		Aden | asia sea capital?
		Agadez | africa
		Agadir | africa sea
		*Agra | asia
		Aguascalientes | latin
		Ahmedabad | asia
		Ahvaz | asia
		Aix-en-Provence = Aix | europe
		Ajaccio | europe sea
		Ajman | asia sea
		Ajmer | asia
		Akita | asia sea
		*Akron
		Akure | africa
		Akureyri | europe sea
		Al Ain | asia
		Alanya | asia sea
		Albacete | europe
		*Albany | sea?
		Albufeira | europe sea
		*Albuquerque
		Albury
		*Aleppo | asia
		Ålesund | europe sea
		*Alexandria | africa sea
		Algeciras | europe sea
		*Algiers | africa sea capital
		Alicante | europe sea
		*Alice Springs
		Allentown
		Almaty = Alma-Ata | asia
		Almería | europe sea
		Amalfi | europe sea
		*Amarillo
		Amherst
		Amiens | europe
		*Amman | asia capital
		Amritsar | asia
		*Amsterdam | europe sea? capital
		*Anaheim
		*Anchorage | sea
		Ancona | europe sea
		Andijan | asia
		Andorra la Vella = Andorra Town | europe capital
		Angeles City = Angeles | asia
		Angers | europe
		Angkor | asia
		*Ankara = Angora | asia capital
		Annaba | africa sea
		Annapolis | sea?
		Ann Arbor
		Annecy | europe
		Anshan | asia
		Antakya = Antioch | asia
		Antalya | asia sea
		Antananarivo = Tananarive | africa capital
		Antibes | europe sea
		Antigua Guatemala | latin
		Antofagasta | latin sea
		*Antwerp = Antwerpen, Anvers | europe sea?
		Aomori | asia sea
		Apia | sea capital
		Aqaba | asia sea
		Aracaju | latin sea?
		Arequipa | latin
		Arica | latin sea
		Arkhangelsk = Archangel | europe sea?
		Arles | europe
		*Arlington
		Armagh | europe
		Arnhem | europe
		Arusha | africa
		Arvada
		Asbury Park | sea
		Ashdod | asia sea
		Asheville
		Ashgabat = Ashkhabad | asia capital
		Ashkelon | asia sea
		Asmara | africa capital
		*Aspen
		Assisi | europe
		Astana = Nur-Sultan | asia capital
		Astoria | sea?
		Astrakhan | europe sea?
		Asunción | latin capital
		Aswan | africa
		Asyut = Assiut | africa
		*Athens | europe sea? capital
		*Atlanta
		*Atlantic City | sea
		*Auckland | sea
		Augsburg | europe
		Augusta
		Aurangabad | asia
		Aurora
		*Austin
		Avignon | europe
		Ávila | europe
		Axum = Aksum | africa
		Ayia Napa | europe? asia? sea
		Ayodhya | asia
		Ayutthaya | asia
		*Babylon | asia
		Bacău | europe
		Bacolod | asia sea
		Badajoz | europe
		Baden-Baden | europe
		Bagan = Pagan | asia
		*Baghdad | asia capital
		Baguio | asia
		Bahía Blanca | latin sea
		Baikonur | asia
		Bakersfield
		Bakhmut | europe
		Baku | europe? asia? sea? capital
		Balikpapan | asia sea
		Ballarat
		*Baltimore | sea?
		Bamako | africa capital
		Banda Aceh | asia sea
		Bandar Seri Begawan | asia sea? capital
		Bandung | asia
		*Banff
		*Bangalore = Bengaluru | asia
		*Bangkok = Krung Thep | asia sea? capital
		Bangor | europe sea?
		Bangui | africa capital
		Banja Luka | europe
		Banjul | africa sea capital
		Baoding | asia
		Baoshan | asia
		Baotou | asia
		*Barcelona | europe latin? sea
		Bareilly | asia
		Bari | europe sea
		Bariloche = San Carlos de Bariloche | latin
		Barnaul | asia
		Barnsley | europe
		Barquisimeto | latin
		Barranquilla | latin sea?
		Barrie
		*Basel = Basle | europe
		Basingstoke | europe
		Basra | asia
		Basseterre | latin? sea capital
		Batam | asia sea
		*Bath | europe
		Bathurst
		Batman | asia
		*Baton Rouge
		Battle Creek
		Batumi | europe? asia? sea
		Bayeux | europe
		Bayonne | europe
		Bayreuth | europe
		Bazhong | asia
		Beaumont
		Bedford | europe
		Beersheba | asia
		Beihai | asia sea
		*Beijing = *Peking | asia capital
		Beira | africa sea
		*Beirut | asia sea capital
		Bekasi | asia
		Belém | latin sea?
		*Belfast | europe sea capital?
		*Belgrade = Beograd | europe capital
		Belize City | latin? sea
		Bellevue
		Belmopan | latin? capital
		Belo Horizonte | latin
		Bend
		Bendigo
		Benghazi | africa sea
		Benguela | africa sea
		Benidorm | europe sea
		Benin City | africa
		Beppu | asia sea
		Bergamo | europe
		*Bergen | europe sea
		*Berkeley | sea?
		*Berlin | europe capital
		*Bern = Berne | europe capital
		Besançon | europe
		Beslan | europe
		Bethesda
		*Bethlehem | asia
		*Beverly Hills
		Bhopal | asia
		Bhubaneswar | asia
		Białystok | europe
		Biarritz | europe sea
		Bielefeld | europe
		Bilbao | europe sea?
		Billings
		Billund | europe
		Biloxi | sea
		*Birmingham | europe
		Bishkek = Frunze | asia capital
		Bismarck
		Bissau | africa sea? capital
		Bizerte | africa sea
		Blackburn | europe
		*Blackpool | europe sea
		Blantyre | africa
		Bled | europe
		Blenheim
		Blida | africa
		Bloemfontein | africa capital
		Bobo-Dioulasso | africa
		Boca Raton | sea
		Bochum | europe
		Bodø | europe sea
		Bodrum | asia sea
		Bogor | asia
		*Bogotá | latin capital
		*Boise
		*Bologna | europe
		Bolton | europe
		Bolzano = Bozen | europe
		*Bonn | europe
		*Bordeaux | europe
		*Boston | sea
		Bouaké | africa
		*Boulder
		Bournemouth | europe sea
		Bowling Green
		Bozeman
		*Bradford | europe
		Braga | europe
		Brampton
		Brandon
		Branson
		*Brasília | latin capital
		Brașov | europe
		*Bratislava = Pressburg | europe capital
		Braunschweig = Brunswick | europe
		Brazzaville | africa capital
		Breckenridge
		Breda | europe
		Bremen | europe
		Brescia | europe
		Brest | europe sea
		Bridgeport | sea
		Bridgetown | latin? sea capital
		*Brighton = Brighton and Hove | europe sea
		Brindisi | europe sea
		*Brisbane | sea?
		*Bristol | europe sea?
		Brno | europe
		Broken Arrow
		Broken Hill
		Broome | sea
		Brownsville
		*Bruges = Brugge | europe
		*Brussels | europe capital
		Bucaramanga | latin
		Bucha | europe
		*Bucharest = București | europe capital
		*Budapest | europe capital
		Buenaventura | latin sea
		*Buenos Aires | latin sea? capital
		*Buffalo
		Bujumbura | africa capital?
		Bukavu | africa
		Bukhara | asia
		Bulawayo | africa
		Bundaberg | sea?
		*Burbank
		Burgas = Bourgas | europe sea
		Burgos | europe
		Burlington
		Burnaby | sea?
		Burnley | europe
		Bursa | asia
		*Busan = *Pusan | asia sea
		Butte
		Byblos | asia sea
		Bydgoszcz | europe
		Byron Bay | sea
		Bytom | europe
		Cabinda | africa sea
		Cabo San Lucas = Cabo | latin sea
		Cádiz | europe asia? sea
		Caen | europe
		Cagayan de Oro | asia sea
		Cagliari | europe sea
		*Cairns | sea
		*Cairo | africa capital
		Calabar | africa sea?
		Calabasas
		*Calais | europe sea
		*Calgary
		Cali | latin
		Callao | latin sea
		Caloocan | asia sea?
		Camagüey | latin
		*Cambridge | europe sea?
		Campeche | latin sea
		Campina Grande | latin
		Campinas | latin
		Campo Grande | latin
		*Canberra | capital
		*Cancún | latin sea
		*Cannes | europe sea
		*Canterbury | europe
		Can Tho | asia
		Cape Coast | africa sea
		Cape Coral | sea?
		*Cape Town | africa sea capital
		Cap-Haïtien | latin? sea
		*Caracas | latin sea? capital
		Carcassonne | europe
		*Cardiff | europe sea capital?
		Carlisle | europe
		Carrollton
		Carson City
		Cartagena | europe latin sea
		Carthage | africa sea
		Cary
		*Casablanca | africa sea
		Cascais | europe sea
		Castries | latin? sea capital
		Catania | europe sea
		Cayenne | latin? sea capital?
		Cebu City = Cebu | asia sea
		Cedar Rapids
		Český Krumlov | europe
		Ceuta | europe? africa sea
		Chamonix | europe
		Chandigarh | asia
		Chandler
		Changchun | asia
		Changsha | asia
		Changwon | asia sea
		Changzhou | asia
		Chapel Hill
		Charleroi | europe
		*Charleston | sea
		*Charlotte
		Charlotte Amalie | latin? sea capital?
		Charlottesville
		Charlottetown | sea
		Chartres | europe
		Chattanooga
		Chefchaouen | africa
		Chelmsford | europe
		Cheltenham | europe
		Chelyabinsk | europe? asia?
		Chemnitz | europe
		Chengdu | asia
		*Chennai = *Madras | asia sea
		Cherbourg | europe sea
		Chernihiv | europe
		Chernivtsi | europe
		*Chernobyl | europe
		Chesapeake | sea?
		*Chester | europe
		Cheyenne
		*Chiang Mai | asia
		Chiang Rai | asia
		Chiba | asia sea
		*Chicago
		Chichen Itza | latin
		Chichester | europe sea?
		Chiclayo | latin
		Chico
		Chihuahua | latin
		Chișinău = Kishinev | europe capital
		*Chittagong = Chattogram | asia sea
		Chongjin | asia sea
		Chongqing = Chungking | asia
		*Christchurch | sea
		Chula Vista | sea
		Churchill | sea
		Cienfuegos | latin sea
		*Cincinnati = Cincy
		Ciudad de la Paz = Oyala | africa capital
		Ciudad del Este | latin
		Ciudad Juárez = Juárez | latin
		Clarksville
		Clearwater | sea
		Clermont-Ferrand | europe
		*Cleveland
		Clovis
		Cluj-Napoca = Cluj | europe
		Coachella
		Cochabamba | latin
		Cockburn Town | latin? sea capital?
		Cocoa Beach | sea
		Coffs Harbour | sea
		Coimbatore | asia
		Coimbra | europe
		Colchester | europe
		Colima | latin
		College Station
		Colmar | europe
		*Cologne = Köln | europe
		Colombo | asia latin? sea capital?
		Colón | latin sea
		*Colorado Springs
		Columbia
		*Columbus
		Comayagüela | latin capital?
		Como | europe
		*Compton
		Conakry | africa sea capital
		Concepción | asia? latin sea?
		Concord
		Constanța | europe sea
		Constantine | africa
		Coober Pedy
		Copacabana | latin
		*Copenhagen | europe sea capital
		Coral Springs
		Córdoba | europe latin
		Corfu = Corfu Town | europe sea
		Corinth | europe sea?
		*Cork | europe sea?
		Corona
		*Corpus Christi | sea
		Costa Mesa | sea?
		Cotonou | africa sea capital?
		*Coventry | europe
		Cox's Bazar | asia sea
		Crawley | europe
		Cremona | europe
		Crewe | europe
		Cúcuta | latin
		Cuenca | europe? latin
		Cuernavaca | latin
		Cuiabá | latin
		Culiacán | latin
		Curitiba | latin
		Cusco = Cuzco | latin
		Częstochowa | europe
		Dachau | europe
		Daegu = Taegu | asia
		Daejeon = Taejon | asia
		Dahab | asia? africa? sea
		*Dakar | africa sea capital
		Da Lat | asia
		Dali | asia
		Dalian | asia sea
		*Dallas
		Daly City | sea
		*Damascus | asia capital
		Dammam | asia sea
		Da Nang | asia sea
		Daqing | asia
		Dar es Salaam | africa sea
		Darjeeling | asia
		Darlington | europe
		Darmstadt | europe
		Dartmouth | europe sea
		*Darwin | sea
		Datong | asia
		Davao City = Davao | asia sea
		Davenport
		Davie
		Davos | europe
		Dawson City
		*Dayton
		*Daytona Beach = Daytona | sea
		Deadwood
		Debrecen | europe
		Dehradun | asia
		*Delft | europe
		Delphi | europe
		Denpasar | asia sea?
		Denton
		*Denver
		Depok | asia
		Derby | europe
		Derry = Londonderry | europe sea?
		*Des Moines
		*Detroit
		Devonport | sea
		Dhahran | asia sea?
		*Dhaka = Dacca | asia capital
		Dharamshala | asia
		Dien Bien Phu | asia
		Dijon | europe
		Dili | sea capital
		Dire Dawa | africa
		Diyarbakır = Diyarbakir | asia
		Djibouti = Djibouti City | africa sea capital
		Dnipro = Dnipropetrovsk, Dnepropetrovsk | europe
		Dodge City
		Dodoma | africa capital
		*Doha | asia sea capital
		Doncaster | europe
		Donetsk | europe
		Dongguan | asia
		Dortmund | europe
		Douala | africa sea?
		Douglas | europe sea capital?
		*Dover | europe sea
		Downey
		*Dresden | europe
		*Dubai | asia sea
		Dubbo
		*Dublin | europe sea capital
		*Dubrovnik | europe sea
		Duisburg | europe
		Duluth
		Dundee | europe sea?
		Dunedin | sea
		Dunfermline | europe
		*Dunkirk = Dunkerque | europe sea
		Durango | latin
		*Durban | africa sea
		*Durham | europe
		Durrës | europe sea
		Dushanbe = Stalinabad | asia capital
		*Düsseldorf | europe
		Eastbourne | europe sea
		East London | africa sea
		Ecatepec | latin
		*Edam | europe
		*Edinburgh | europe sea? capital?
		Edo | asia sea capital?
		Edirne = Adrianople | europe asia?
		Edison
		*Edmonton
		Eilat | asia sea
		Eindhoven | europe
		El Alamein | africa sea
		El Alto | latin
		El Cajon
		El Calafate | latin
		Elche | europe
		Eldoret | africa
		Elgin
		Elizabeth | sea?
		Elk Grove
		El Monte
		*El Paso
		Elsinore = Helsingør | europe sea
		Ely | europe
		Ensenada | latin sea
		Entebbe | africa
		Enugu | africa
		Ephesus | asia sea?
		Erbil = Irbil | asia
		Erfurt | europe
		Erie
		Erzurum | asia
		Escondido
		Eskişehir | asia
		Espoo | europe sea
		Essaouira = Mogador | africa sea
		Essen | europe
		Eugene
		Evansville
		Everett | sea
		Exeter | europe sea?
		*Fairbanks
		Fairfield | sea?
		Faisalabad = Lyallpur | asia
		Fallujah | asia
		Falmouth | europe sea
		Famagusta | europe? asia? sea
		Fargo
		Faridabad | asia
		Faro | europe sea
		Fátima | europe
		Fayetteville
		Ferrara | europe
		Fethiye | asia sea
		Fez = Fes | africa
		Flagstaff
		*Flint
		*Florence = Firenze | europe
		Florencia | latin
		Florianópolis | latin sea
		Foggia | europe
		Fontana
		Fortaleza | latin sea
		Fort Collins
		Fort-de-France | latin? sea capital?
		*Fort Lauderdale = ~Ft Lauderdale | sea
		Fort McMurray
		Fort Myers | sea?
		Fort Wayne
		*Fort Worth = ~Ft Worth
		Foshan | asia
		Foz do Iguaçu | latin
		Frankfort
		*Frankfurt = Frankfurt am Main | europe
		Fredericksburg
		Fredericton
		Freeport | latin? sea
		Freetown | africa sea capital
		*Freiburg = Freiburg im Breisgau | europe
		Fremantle | sea
		Fremont | sea?
		Fresno
		Frisco
		Fukuoka | asia sea
		*Fukushima | asia
		Fullerton
		Funafuti | sea capital
		Funchal | europe? sea
		Fuzhou | asia sea?
		Gaborone | africa capital
		Gainesville
		Galle | asia sea
		Gallipoli = Gelibolu | europe asia? sea
		*Galveston | sea
		*Galway | europe sea
		Gander
		Gangtok | asia
		Ganzhou | asia
		Gao | africa
		Garden Grove
		Garland
		*Gary
		Gateshead | europe
		Gatineau
		Gatlinburg
		Gaya | asia
		*Gaza City = *Gaza | asia sea
		Gaziantep | asia
		Gazipur | asia
		Gdańsk = Danzig | europe sea
		Gdynia | europe sea
		Geelong | sea
		Gelsenkirchen | europe
		*Geneva = Genève | europe
		*Genoa = Genova | europe sea
		George | africa sea?
		Georgetown | asia? latin? sea capital
		Gettysburg
		Ghaziabad | asia
		*Ghent = Gent | europe
		Gibraltar | europe sea capital?
		Gifu | asia
		Gijón | europe sea
		Gilbert
		Gillingham | europe
		Girona = Gerona | europe
		Gisborne | sea
		Gitega | africa capital
		*Giza | africa
		*Glasgow | europe
		Glendale
		Gloucester | europe
		Goiânia | latin
		*Gold Coast | sea
		Goma | africa
		Gomel = Homyel | europe
		Gondar | africa
		Gori | europe? asia?
		*Gothenburg = Göteborg | europe sea
		Göttingen | europe
		*Gouda | europe
		*Granada | europe latin?
		Grand Prairie
		*Grand Rapids
		Graz | europe
		Great Falls
		Great Yarmouth | europe sea
		Greeley
		*Green Bay
		Greensboro
		Greenville
		Greenwich | sea
		Grenoble | europe
		Gresham
		Grimsby | europe sea
		Groningen | europe
		Grozny | europe
		Guadalajara | europe? latin
		Guanajuato | latin
		*Guangzhou = *Canton | asia sea?
		Guantánamo | latin sea?
		Guarulhos | latin
		*Guatemala City | latin capital
		Guayaquil | latin sea?
		Guelph
		Guernica | europe
		Guildford | europe
		Guilin | asia
		Guiyang | asia
		Gujranwala | asia
		Gurgaon = Gurugram | asia
		Guwahati | asia
		Gwalior | asia
		Gwangju = Kwangju | asia
		Gyeongju | asia
		Gyumri | europe? asia?
		Haarlem | europe sea?
		Hagåtña = Agana | sea capital?
		Haifa | asia sea
		Haikou | asia sea
		Haiphong | asia sea
		Hakodate | asia sea
		Hakone | asia
		*Halifax | europe? sea
		Halle | europe
		Ha Long = Halong City | asia sea
		Hamamatsu | asia sea?
		*Hamburg | europe
		Hamelin = Hameln | europe
		Hamhung | asia sea?
		Hamilton | sea? capital?
		Hammamet | africa sea
		Hampton | sea
		Hangzhou | asia sea?
		*Hanoi | asia capital
		Hanover = Hannover | europe
		Harar | africa
		*Harare | africa capital
		Harbin | asia
		Hargeisa | africa capital?
		Haridwar | asia
		Harrisburg
		Harrogate | europe
		*Hartford
		Hartlepool | europe sea
		Hastings | europe sea
		*Havana = La Habana | latin sea capital
		Hayward | sea?
		Hebron | asia
		Hefei | asia
		*Heidelberg | europe
		Helena
		Helsingborg | europe sea
		*Helsinki | europe sea capital
		Henderson
		Heraklion = Iraklion | europe sea
		Herat | asia
		Herculaneum | europe sea?
		Hereford | europe
		Hermosillo | latin
		Hershey
		Hialeah
		High Point
		High Wycombe | europe
		Hillsboro
		Hilton Head Island = Hilton Head | sea
		Himeji | asia sea?
		*Hiroshima | asia sea
		*Hobart | sea
		Hoboken | sea?
		*Ho Chi Minh City = *Saigon | asia sea?
		Hodeidah = Al Hudaydah | asia sea
		Hohhot | asia
		Hoi An | asia sea?
		Holguín | latin
		*Hollywood | sea
		Homs | asia
		*Hong Kong | asia sea
		Honiara | sea capital
		*Honolulu | sea
		*Houston | sea?
		Howrah | asia
		Hsinchu | asia sea?
		Hua Hin | asia sea
		Huai'an | asia
		Huainan | asia
		Huddersfield | europe
		Hue | asia sea?
		Huelva | europe sea
		Huizhou | asia
		Hull = Kingston upon Hull | europe sea?
		Huntington Beach | sea
		Huntsville
		Hurghada | africa sea
		Hyderabad | asia
		Iași | europe
		Ibadan | africa
		*Ibiza = Ibiza Town | europe sea
		Idlib | asia
		Iloilo City = Iloilo | asia sea
		Ilorin | africa
		Imphal | asia
		Incheon = Inchon | asia sea
		Independence
		*Indianapolis = Indy
		Indore | asia
		Inglewood
		Innsbruck | europe
		Interlaken | europe
		Invercargill | sea?
		*Inverness | europe sea?
		Ioannina | europe
		Iowa City
		Ipoh | asia
		Ipswich | europe sea?
		Iqaluit | sea
		Iquique | latin sea
		Iquitos | latin
		Irbid | asia
		Irkutsk | asia
		Irvine
		Irving
		Ise | asia sea
		Isfahan = Esfahan | asia
		*Islamabad | asia capital
		Ismailia | africa
		*Istanbul = *Constantinople, Byzantium | europe? asia? sea
		Ithaca
		Izmir = Smyrna | asia sea
		İzmit | asia sea
		Jabalpur | asia
		*Jackson
		*Jacksonville | sea
		Jacmel | latin? sea
		Jaén | europe
		Jaffa | asia sea
		Jaffna | asia sea
		*Jaipur | asia
		Jaisalmer | asia
		*Jakarta = Batavia | asia sea capital
		Jalalabad | asia
		Jalandhar | asia
		Jammu | asia
		Jamshedpur | asia
		Jasper
		Jayapura | asia sea
		Jeddah = Jidda | asia sea
		Jefferson City
		Jeju City = Jeju | asia sea
		Jeonju | asia
		Jerash | asia
		Jerez de la Frontera = Jerez | europe
		*Jericho | asia
		*Jersey City | sea?
		*Jerusalem | asia capital?
		Jhansi | asia
		Jilin City = Jilin | asia
		Jinan | asia
		Jinja | africa
		João Pessoa | latin sea
		Jodhpur | asia
		*Johannesburg = Joburg, Jozi | africa
		Johor Bahru | asia sea
		Joinville | latin sea?
		Joliet
		Jönköping | europe
		Jos | africa
		Juba | africa capital
		Juliaca | latin
		*Juneau | sea
		*Kabul | asia capital
		Kaduna | africa
		Kaesong | asia
		Kagoshima | asia sea
		Kaifeng | asia
		Kailua-Kona = Kona | sea
		Kairouan | africa
		Kaiserslautern | europe
		Kalamazoo
		Kalgoorlie
		Kaliningrad = Königsberg | europe sea?
		Kaluga | europe
		Kamakura | asia sea
		Kamloops
		*Kampala | africa capital
		Kanazawa | asia sea?
		Kandahar | asia
		Kandy | asia
		Kano | africa
		Kanpur = Cawnpore | asia
		*Kansas City
		Kaohsiung | asia sea
		*Karachi | asia sea
		Karaj | asia
		Karakorum | asia
		Karbala | asia
		Karlovy Vary = Carlsbad | europe
		Karlsruhe | europe
		Kashgar = Kashi | asia
		Kassel | europe
		*Kathmandu | asia capital
		Katowice | europe
		Kaunas | europe
		Kawasaki | asia sea
		Kayseri | asia
		Kazan | europe
		Keelung | asia sea
		Kelowna
		Kerman | asia
		Kermanshah | asia
		*Key West | sea
		Khabarovsk | asia
		Kharkiv = Kharkov | europe
		Khartoum | africa capital
		Kherson | europe sea?
		Khiva | asia
		Khulna | asia
		Kiel | europe sea
		Kigali | africa capital
		Kilkenny | europe
		Killarney | europe
		Killeen
		Kimberley | africa
		*Kingston | latin? sea capital
		Kingstown | latin? sea capital
		*Kinshasa = Léopoldville | africa capital
		Kirkuk | asia
		Kirov | europe
		Kiruna | europe
		Kisangani = Stanleyville | africa
		Kissimmee
		Kisumu | africa
		Kitakyushu | asia sea
		Kitchener
		Kitwe | africa
		Klaipėda | europe sea
		Knossos | europe
		*Knoxville
		Knysna | africa sea
		*Kobe | asia sea
		Koblenz = Coblenz | europe
		Kochi = *Cochin | asia sea
		*Kolkata = *Calcutta | asia
		Konstanz = Constance | europe
		Konya | asia
		Košice | europe
		Kota | asia
		Kota Kinabalu | asia sea
		Kotor | europe sea
		Kozhikode = Calicut | asia sea
		Krabi | asia sea?
		*Kraków = *Cracow | europe
		Krasnodar | europe
		Krasnoyarsk | asia
		Kryvyi Rih | europe
		*Kuala Lumpur = ~KL | asia capital
		Kuching | asia
		Kumamoto | asia sea?
		Kumasi | africa
		Kunming | asia
		Kunshan | asia
		Kure | asia sea
		Kursk | europe
		Kutaisi | europe? asia?
		*Kuwait City | asia sea capital
		*Kyiv = *Kiev | europe capital
		*Kyoto | asia
		Laayoune = El Aaiún | africa sea? capital?
		Ladysmith | africa
		Lae | sea
		Lafayette
		*Lagos | europe? africa sea
		Laguna Beach | sea
		Lahaina | sea
		*Lahore | asia
		Lakeland
		Lake Placid
		Lakewood
		Lalibela | africa
		Lamu | africa sea
		*Lancaster | europe sea?
		Lansing
		Lanzhou | asia
		*La Paz | latin sea? capital
		La Plata | latin
		*Laredo
		Larnaca | europe? asia? sea
		La Rochelle | europe sea
		Las Cruces
		La Serena | latin sea
		Las Palmas = Las Palmas de Gran Canaria | europe? africa? sea
		*Las Vegas = *Vegas
		Latakia | asia sea
		Launceston
		Lausanne | europe
		Laval
		Lecce | europe
		*Leeds | europe
		Leh | asia
		Le Havre | europe sea
		*Leicester | europe
		Leiden | europe
		Leipzig | europe
		Le Mans | europe
		León | europe latin
		Lethbridge
		Leuven = Louvain | europe
		Leverkusen | europe
		Lewisville
		*Lexington
		*Lhasa | asia
		Lianyungang | asia sea
		Libreville | africa sea capital
		Lichfield | europe
		Liège | europe
		Lijiang | asia
		Lille | europe
		Lillehammer | europe
		Lilongwe | africa capital
		*Lima | latin sea capital
		Limassol | europe? asia? sea
		Limerick | europe sea?
		Limoges | europe
		Limón = Puerto Limón | latin sea
		*Lincoln | europe
		Linköping | europe
		Linyi | asia
		Linz | europe
		*Lisbon = Lisboa | europe sea? capital
		Lisburn | europe
		*Little Rock
		*Liverpool | europe sea
		Livingstone | africa
		Livorno = Leghorn | europe sea
		Ljubljana | europe capital
		Llandudno | europe sea
		Lobamba | africa capital
		Łódź = Lodz | europe
		Lomé | africa sea capital
		*London | europe capital
		*Long Beach | sea
		Longyearbyen | europe sea
		Los Alamos
		*Los Angeles = *~LA | sea
		*Louisville
		Lourdes | europe
		Lowell
		Lower Hutt | sea
		Luanda | africa sea capital
		Luang Prabang | asia
		Lubbock
		Lübeck | europe sea?
		Lublin | europe
		Lubumbashi = Elisabethville | africa
		Lucca | europe
		*Lucerne = Luzern | europe
		Lucknow | asia
		Ludhiana | asia
		Lugano | europe
		Luhansk | europe
		Lüliang | asia
		Lund | europe
		Luoyang | asia
		Lusail | asia sea
		Lusaka | africa capital
		Luton | europe
		*Luxembourg = *Luxembourg City | europe capital
		*Luxor | africa
		Lviv = Lvov, Lemberg | europe
		*Lyon = Lyons | europe
		Maastricht | europe
		Macapá | latin
		*Macau = *Macao | asia sea
		Maceió | latin sea
		Mackay | sea
		Macon
		*Madison | sea?
		*Madrid | europe capital
		Madurai | asia
		Magadan | asia sea
		Magaluf | europe sea
		Magdeburg | europe
		Maidstone | europe
		Maiduguri | africa
		Mainz | europe
		Majuro | sea capital
		Makassar | asia sea
		Makati | asia sea?
		Makhachkala | europe sea?
		Malabo | africa sea capital?
		Malacca = Melaka | asia sea
		*Málaga | europe sea
		Malang | asia
		Malatya | asia
		Malé | asia sea capital
		*Malibu | sea
		Malindi | africa sea
		*Malmö | europe sea
		Manado | asia sea
		Managua | latin capital
		Manali | asia
		Manama | asia sea capital
		Manaus | latin
		*Manchester | europe
		Mandalay | asia
		Mandurah | sea
		Mangalore = Mangaluru | asia sea
		*Manila = Metro Manila | asia sea capital
		Manisa | asia
		Mannheim | europe
		Mansfield | europe
		Mansoura | africa
		Mantua = Mantova | europe
		Manzanillo | latin sea
		Maputo = Lourenço Marques | africa sea capital
		Maracaibo | latin sea?
		Marathon | europe sea?
		Marbella | europe sea
		Mar del Plata | latin sea
		Marfa
		Margate | europe sea
		Maribor | europe
		Marigot | latin? sea capital?
		*Mariupol | europe sea
		Markham
		Marmaris | asia sea
		*Marrakesh = *Marrakech | africa
		Marsala | europe sea
		*Marseille = *Marseilles | europe sea
		Masaya | latin
		Maseru | africa capital
		Mashhad | asia
		Massawa | africa sea
		Matamoros | latin
		Matera | europe
		Mathura | asia
		Matola | africa sea
		Matsumoto | asia
		Matsuyama | asia sea?
		Maun | africa
		Mawlamyine = Moulmein | asia sea?
		Mazar-i-Sharif | asia
		Mazatlán | latin sea
		Mbabane | africa capital
		Mbuji-Mayi | africa
		McAllen
		McKinney
		*Mecca = Makkah | asia
		Medan | asia
		*Medellín | latin
		Medicine Hat
		*Medina = Madinah | asia
		Meerut | asia
		Mekelle | africa
		Meknes | africa
		*Melbourne | sea
		Melilla | europe? africa sea
		*Memphis | africa?
		Mendoza | latin
		Mérida | europe? latin
		Mersin | asia sea
		Mesa
		Mesquite
		Messina | europe sea
		Metairie
		Metz | europe
		Mexicali | latin
		*Mexico City = Ciudad de México | latin capital
		*Miami | sea
		*Miami Beach | sea
		Miami Gardens
		Middlesbrough | europe sea?
		Midland
		*Milan = Milano | europe
		Milton Keynes | europe
		*Milwaukee
		*Minneapolis
		*Minsk | europe capital
		Miramar | latin?
		Misrata | africa sea
		Mississauga
		Missoula
		Miyazaki | asia sea
		Moab
		*Mobile | sea?
		Mocha | asia sea
		Modena | europe
		Modesto
		*Mogadishu | africa sea capital
		*Mombasa | africa sea
		*Monaco | europe sea capital
		Monastir | africa sea
		Mönchengladbach | europe
		Moncton
		Monrovia | africa sea capital
		*Montego Bay | latin? sea
		Monterey | sea
		Montería | latin
		Monterrey | latin
		*Montevideo | latin sea capital
		*Montgomery
		Montpelier
		Montpellier | europe sea?
		*Montreal
		Montreux | europe
		Monza | europe
		Moose Jaw
		Morelia | latin
		Moreno Valley
		Moroni | africa sea capital
		*Moscow | europe capital
		Mostar | europe
		*Mosul | asia
		Mount Isa
		Mulhouse | europe
		Multan | asia
		*Mumbai = *Bombay | asia sea
		*Munich = München | europe
		Münster | europe
		Murcia | europe
		Murfreesboro
		Murmansk | europe sea?
		Murrieta
		Muscat | asia sea capital
		Mutare | africa
		Mwanza | africa
		Mycenae | europe
		Mykolaiv = Nikolaev | europe sea?
		Myrtle Beach | sea
		Mysore = Mysuru | asia
		Nablus | asia
		Nadi | sea?
		Nagano | asia
		*Nagasaki | asia sea
		Nagoya | asia sea
		Nagpur | asia
		Naha | asia sea
		*Nairobi | africa capital
		Najaf | asia
		Nakuru | africa
		Namangan | asia
		Nanaimo | sea
		Nanchang | asia
		Nancy | europe
		*Nanjing = *Nanking | asia
		Nanning | asia
		Nantes | europe
		Nantong | asia
		Napa
		Naperville
		Napier | sea
		*Naples = Napoli | europe sea
		Nara | asia
		Narita | asia
		Narvik | europe sea
		Nashik = Nasik | asia
		Nashua
		*Nashville
		*Nassau | latin? sea capital
		Natal | latin sea
		Navi Mumbai | asia sea?
		Naypyidaw = Nay Pyi Taw | asia capital
		*Nazareth | asia
		Nazca = Nasca | latin
		N'Djamena | africa capital
		Ndola | africa
		Negril | latin? sea
		Nelson | sea
		Netanya | asia sea
		*Newark | sea?
		New Bedford | sea
		*Newcastle | europe africa? sea
		*Newcastle upon Tyne | europe sea?
		*New Delhi = *Delhi | asia capital
		New Haven | sea
		*New Orleans = ~NOLA | sea?
		New Plymouth | sea
		*Newport | europe sea
		Newport Beach | sea
		Newport News | sea?
		Newquay | europe sea
		Newry | europe
		New Taipei City = New Taipei | asia sea
		*New York City = *New York, ~NYC | sea
		Ngerulmud | sea? capital
		Nha Trang | asia sea
		*Niagara Falls
		Niamey | africa capital
		*Nice | europe sea
		Nicosia = Lefkosia | europe? asia? capital
		Niigata | asia sea
		Nijmegen | europe
		Nikko | asia
		Nîmes | europe
		Nineveh | asia
		Ningbo | asia sea?
		Niš | europe
		Niterói | latin sea
		Nizhny Novgorod = Gorky | europe
		Nogales | latin
		Noida | asia
		Noosa = Noosa Heads | sea
		*Norfolk | sea
		Norilsk | asia
		Norman
		Northampton | europe
		North Charleston | sea?
		North Las Vegas
		Norwalk | sea
		*Norwich | europe
		*Nottingham | europe
		Nouakchott | africa sea capital
		Nouméa | sea capital?
		Novi Sad | europe
		Novosibirsk | asia
		Nuevo Laredo | latin
		Nuku'alofa | sea capital
		*Nuremberg = Nürnberg | europe
		*Nuuk = Godthåb | sea capital?
		Nyala | africa
		*Oakland | sea?
		Oakville
		Oaxaca = Oaxaca City | latin
		Oban | europe sea
		Ocean City | sea
		Oceanside | sea
		Ocho Rios | latin? sea
		Odense | europe sea?
		*Odesa = *Odessa | europe sea
		Ogden
		Ohrid | europe
		Oita | asia sea
		Okayama | asia sea?
		*Oklahoma City = ~OKC
		Olathe
		Oldenburg | europe
		Oldham | europe
		Olinda | latin sea
		Olomouc | europe
		Olympia | europe? sea?
		*Omaha
		Omdurman | africa
		Omsk | asia
		Onitsha | africa
		Ooty = Udagamandalam, Ootacamund | asia
		Opole | europe
		Oran | africa sea
		Orange
		Oranjestad | latin? sea capital?
		Ordos | asia
		Örebro | europe
		Orenburg | europe? asia?
		*Orlando
		Orléans | europe
		Oruro | latin
		*Osaka | asia sea
		Osh | asia
		Oshawa
		Oshkosh
		*Oslo | europe sea capital
		Osnabrück | europe
		Ostend = Oostende | europe sea
		Ostrava | europe
		Otaru | asia sea
		*Ottawa | capital
		Ouagadougou | africa capital
		Ouarzazate | africa
		Oujda | africa
		Oulu | europe sea
		Ourense | europe
		Ouro Preto | latin
		Overland Park
		Oviedo | europe
		*Oxford | europe
		Oxnard | sea
		Paarl | africa
		Padang | asia sea
		*Padua = Padova | europe
		Pago Pago | sea capital?
		Paisley | europe
		Palembang | asia
		Palenque | latin
		*Palermo | europe sea
		Palikir | sea? capital
		Palma = Palma de Mallorca | europe sea
		Palm Bay | sea?
		Palm Beach | sea
		Palmdale
		Palmerston North
		Palmira | latin
		*Palm Springs
		Palmyra | asia
		Palo Alto
		Pamplona | europe
		Panaji = Panjim | asia sea
		*Panama City | latin sea capital
		Panama City Beach | sea
		Papeete | sea capital?
		Paphos | europe? asia? sea
		Paramaribo | latin? sea? capital
		Paraty | latin sea
		*Paris | europe capital
		Park City
		*Parma | europe
		Paro | asia
		*Pasadena
		Passau | europe
		Paterson
		Patiala | asia
		Patna | asia
		Patras | europe sea
		Pattaya | asia sea
		Pau | europe
		Pavia | europe
		Pearland
		Pécs | europe
		Pembroke Pines
		Pensacola | sea
		Penzance | europe sea
		Peoria
		Pereira | latin
		Perm | europe
		Perpignan | europe
		Persepolis | asia
		*Perth | europe? sea
		Perugia | europe
		Pescara | europe sea
		Peshawar | asia
		Petaling Jaya | asia
		Peterborough | europe
		*Petra | asia
		Petropavlovsk-Kamchatsky = Petropavlovsk | asia sea
		Petrópolis | latin
		Petrozavodsk | europe
		*Philadelphia = *Philly
		Philipsburg | latin? sea capital?
		*Phnom Penh | asia capital
		*Phoenix
		*Phuket = Phuket Town | asia sea
		Piacenza | europe
		Pierre
		Pietermaritzburg | africa
		Pigeon Forge
		Piraeus | europe sea
		*Pisa | europe sea?
		*Pittsburgh
		Piura | latin
		Plano
		Playa del Carmen | latin sea
		Plovdiv | europe
		*Plymouth | europe sea capital?
		Plzeň = Pilsen | europe
		Podgorica | europe capital
		Pohang | asia sea
		Pointe-à-Pitre | latin? sea
		Pointe-Noire | africa sea
		Poitiers | europe
		Pokhara | asia
		Pomona
		Pompano Beach | sea
		*Pompeii | europe sea?
		Ponce | latin sea
		Ponta Delgada | europe sea
		Poole | europe sea
		*Port-au-Prince | latin? sea capital
		Port Blair | asia sea
		Port Douglas | sea
		Port Elizabeth = Gqeberha | africa sea
		Port Harcourt | africa sea?
		*Portland | sea?
		Port Louis | africa sea capital
		Port Macquarie | sea
		Portmore | sea
		Port Moresby | sea capital
		*Porto = *Oporto | europe sea
		Porto Alegre | latin sea?
		Portofino | europe sea
		Port of Spain | latin? sea capital
		Porto-Novo | africa sea? capital
		Porto Velho | latin
		Port Royal | latin? sea
		Port Said | africa sea
		*Portsmouth | europe sea
		Port St. Lucie = Port Saint Lucie | sea?
		Port Sudan | africa sea
		Port Vila | sea capital
		Positano | europe sea
		Potosí | latin
		Potsdam | europe
		Poznań = Posen | europe
		*Prague = Praha | europe capital
		Praia | africa sea capital
		Prato | europe
		Prayagraj = Allahabad | asia
		Preston | europe
		*Pretoria = Tshwane | africa capital
		Prince George
		*Princeton
		Pripyat | europe
		Pristina = Prishtina | europe capital
		*Providence | sea?
		Provincetown | sea
		Provo
		Puducherry = *Pondicherry | asia sea
		Puebla | latin
		Pueblo
		Puerto Escondido | latin sea
		Puerto Montt | latin sea
		Puerto Plata | latin sea
		Puerto Princesa | asia sea
		Puerto Vallarta | latin sea
		Pula | europe sea
		Pune = Poona | asia
		Puno | latin
		Punta Arenas | latin sea
		*Punta Cana | latin sea
		Punta del Este | latin sea
		Puri | asia sea
		Pushkar | asia
		Putrajaya | asia capital?
		Puyang | asia
		Pyeongchang | asia
		*Pyongyang | asia capital
		Qingdao = *Tsingtao | asia sea
		Qingyang | asia
		Qinhuangdao | asia sea
		Qom | asia
		Quanzhou | asia sea?
		*Quebec City = *Quebec
		*Queenstown
		Querétaro = Santiago de Querétaro | latin
		Quetta | asia
		Quetzaltenango = Xela | latin
		Quezon City | asia
		*Quito | latin capital
		*Rabat | africa sea capital
		Rafah | asia sea?
		Raipur | asia
		Rajkot | asia
		Rajshahi | asia
		*Raleigh
		Ramadi | asia
		Ramallah | asia capital?
		Ramat Gan | asia
		Ranchi | asia
		Rancho Cucamonga
		Raqqa | asia
		Ravenna | europe sea?
		Rawalpindi | asia
		*Reading | europe
		Recife | latin sea
		Red Deer
		Redmond
		Regensburg | europe
		Reggio Calabria | europe sea
		Reggio Emilia | europe
		Regina
		Reims = Rheims | europe
		Rennes | europe
		*Reno
		Renton
		*Reykjavík | europe sea capital
		*Rhodes | europe sea
		Rialto
		Richardson
		*Richmond | sea?
		*Riga | europe sea capital
		Rijeka | europe sea
		Rimini | europe sea
		*Rio de Janeiro = *Rio | latin sea
		Ripon | europe
		Rishikesh | asia
		Riverside
		*Riyadh | asia capital
		Road Town | latin? sea capital?
		Roanoke
		Rochdale | europe
		*Rochester
		Rockford
		Rockhampton
		*Rome = Roma | europe sea? capital
		Ronda | europe
		Rosario | asia? latin sea?
		Roseau | latin? sea capital
		Roseville
		Rostock | europe sea
		Rostov-on-Don = Rostov | europe
		*Roswell
		Rotherham | europe
		Rotorua
		*Rotterdam | europe sea?
		Rouen | europe
		Round Rock
		Rovaniemi | europe
		Royal Tunbridge Wells = Tunbridge Wells | europe
		Rugby | europe
		Rustenburg | africa
		Ryazan | europe
		Saarbrücken | europe
		*Sacramento
		Saga | asia
		Saint-Denis | europe? africa? sea
		Saint-Étienne | europe
		Saint John | sea
		Saint-Malo | europe sea
		*Saint Petersburg = *St Petersburg, *Leningrad, Petrograd, St Pete | europe sea
		Saint-Tropez | europe sea
		Saitama | asia
		Salalah | asia sea
		Salamanca | europe latin?
		Salé | africa sea
		*Salem | asia? sea
		Salerno | europe sea
		Salford | europe
		Salinas
		Salisbury | europe
		Salta | latin
		Saltillo | latin
		*Salt Lake City = *Salt Lake, ~SLC
		Salvador = Salvador da Bahia | latin sea
		*Salzburg | europe
		Samara | europe
		Samarkand = Samarqand | asia
		Samarra | asia
		Samsun | asia sea
		Sana'a | asia capital
		*San Antonio
		San Bernardino
		San Cristóbal de las Casas | latin
		*San Diego | sea
		Sandy Springs
		*San Francisco = San Fran, ~SF | sea
		*San Jose | latin sea? capital
		*San Juan | latin sea capital?
		San Luis Obispo
		San Luis Potosí | latin
		Şanlıurfa = Urfa | asia
		San Marino | europe capital
		San Mateo | asia? sea?
		San Miguel | latin
		San Miguel de Allende | latin
		San Pedro Sula | latin
		San Salvador | latin capital
		San Sebastián = Donostia | europe sea
		Santa Ana | latin
		*Santa Barbara | sea
		Santa Clara | latin
		Santa Clarita
		*Santa Cruz | latin? sea
		Santa Cruz de la Sierra | latin
		Santa Cruz de Tenerife | europe? africa? sea
		*Santa Fe | latin
		Santa Maria | latin
		Santa Marta | latin sea
		*Santa Monica | sea
		Santander | europe sea
		Santarém | latin
		Santa Rosa | asia? latin?
		*Santiago = Santiago de Chile | latin capital
		*Santiago de Compostela | europe
		Santiago de Cuba | latin sea
		Santiago de los Caballeros | latin
		Santo Domingo | latin sea capital
		Santos | latin sea
		Sanya | asia sea
		São Luís | latin sea
		*São Paulo | latin
		São Tomé | africa sea capital
		Sapa | asia
		*Sapporo | asia
		*Sarajevo | europe capital
		Sarasota | sea
		Saratoga Springs
		Saratov | europe
		Saskatoon
		Sault Ste. Marie = Sault Sainte Marie
		*Savannah | sea?
		Savannakhet | asia
		Scarborough | europe latin? sea
		Scottsdale
		*Scranton
		*Seattle | sea
		Sedona
		Segovia | europe
		Sejong = Sejong City | asia
		Semarang | asia sea
		Sendai | asia sea?
		*Seoul | asia capital
		Serekunda | africa sea
		Sevastopol | europe sea
		*Seville = Sevilla | europe
		Sfax | africa sea
		*Shanghai | asia sea?
		Shangri-La | asia
		Shantou | asia sea
		Shaoxing | asia
		Sharjah | asia sea
		Sharm El Sheikh | asia? africa? sea
		*Sheffield | europe
		Shenyang = Mukden | asia
		*Shenzhen | asia sea
		Sherbrooke
		Shijiazhuang | asia
		Shillong | asia
		Shimla = Simla | asia
		Shiraz | asia
		Shiyan | asia
		Shizuoka | asia sea?
		Shreveport
		Shrewsbury | europe
		Shymkent | asia
		Sialkot | asia
		Sibiu | europe
		Sidon | asia sea
		Siem Reap | asia
		*Siena | europe
		Sihanoukville | asia sea
		Simferopol | europe
		Simi Valley
		*Singapore = Singapore City | asia sea capital
		Sintra | europe
		Sioux City
		Sioux Falls
		Sirte | africa sea
		Sitges | europe sea
		Siwa | africa
		Skopje | europe capital
		Sligo | europe sea
		Slough | europe
		Smolensk | europe
		Sochi | europe sea
		*Sofia | europe capital
		Sokoto | africa
		Solihull | europe
		Sorrento | europe sea
		Sousse | africa sea
		*Southampton | europe sea
		South Bend
		Southend-on-Sea = Southend | europe sea
		Southport | europe sea
		South Tarawa = Tarawa | sea capital
		*Soweto | africa
		Spa | europe
		*Sparta | europe
		Split | europe sea
		*Spokane
		*Springfield
		Srebrenica | europe
		Sri Jayawardenepura Kotte = Kotte | asia capital
		Srinagar | asia
		St Albans | europe
		Stamford | sea
		St Andrews | europe sea
		Stanley = Port Stanley | latin? sea capital?
		St Asaph | europe
		St. Augustine = Saint Augustine | sea
		Stavanger | europe sea
		St. Catharines
		St Davids | europe sea?
		Stellenbosch | africa
		Sterling Heights
		Stevenage | europe
		St. George's = Saint George's | latin? sea capital
		St Helens | europe
		Stirling | europe
		St Ives | europe sea
		*St. John's = Saint John's | sea capital
		*St. Louis = *Saint Louis
		St. Moritz | europe
		*Stockholm | europe sea capital
		Stockport | europe
		Stockton
		Stoke-on-Trent = Stoke | europe
		*St. Paul = *Saint Paul
		*Strasbourg | europe
		Stratford
		Stratford-upon-Avon | europe
		*Stuttgart | europe
		Subotica | europe
		Sucre | latin capital
		Sudbury
		Suez | africa sea
		Sukhumi | europe? asia? sea capital?
		Sulaymaniyah | asia
		Sunderland | europe sea
		Sunnyvale
		Sunshine Coast | sea
		Surabaya | asia sea
		Surakarta = Solo | asia
		Surat | asia sea?
		Surgut | asia
		Surprise
		Surrey | sea?
		Suva | sea capital
		Suwon | asia
		Suzhou | asia
		Suzuka | asia sea
		Swakopmund | africa sea
		Swansea | europe sea
		Swindon | europe
		*Sydney | sea
		Sylhet | asia
		*Syracuse = Siracusa | europe sea
		Szczecin = Stettin | europe sea?
		Szeged | europe
		Tabriz | asia
		Tacloban | asia sea
		*Tacoma | sea
		Taichung | asia sea?
		Ta'if | asia
		Tainan | asia sea
		*Taipei | asia capital?
		Taiyuan | asia
		Taiz | asia
		Taizhou | asia sea?
		Takamatsu | asia sea
		Takayama | asia
		Tallahassee
		Tallinn | europe sea capital
		Tamale | africa
		*Tampa | sea?
		Tampere | europe
		Tampico | latin sea?
		Tamworth
		Tangerang | asia
		*Tangier = Tangiers | africa sea
		Tangshan | asia sea?
		Taormina | europe sea
		Taos
		Taoyuan | asia sea?
		Taranto | europe sea
		Tarragona | europe sea
		Tarsus | asia
		Tartu | europe
		Tashkent | asia capital
		Taunton | europe
		Taupo
		Tauranga | sea
		Taxco | latin
		Taxila | asia
		Tbilisi = Tiflis | europe? asia? capital
		Tegucigalpa | latin capital
		*Tehran = Teheran | asia capital
		*Tel Aviv | asia sea
		Telford | europe
		Telluride
		Temecula
		Tempe
		Tenochtitlan | latin
		Teotihuacan | latin
		Tequila | latin
		Teresina | latin
		Thane | asia sea?
		Thanjavur = Tanjore | asia
		Thebes | europe
		*The Hague = Den Haag | europe sea capital?
		Thessaloniki = Salonica | europe sea
		Thimphu | asia capital
		Thiruvananthapuram = Trivandrum | asia sea
		Thornton
		Thousand Oaks
		Thunder Bay
		Tianjin = Tientsin | asia sea?
		Tiberias | asia
		*Tijuana | latin sea
		Tikal | latin
		Tikrit | asia
		Tilburg | europe
		Timaru | sea
		*Timbuktu = Timbuctoo | africa
		Timișoara | europe
		Tirana | europe capital
		Tiraspol | europe
		Tiruchirappalli = Trichy, Trichinopoly | asia
		Tobruk | africa sea
		Tofino | sea
		Tokushima | asia sea
		*Tokyo | asia sea capital
		*Toledo | europe
		Toluca | latin
		Tolyatti = Togliatti | europe
		Tomsk | asia
		Toowoomba
		Topeka
		*Toronto
		Torquay | europe sea
		Torrance | sea
		Torremolinos | europe sea
		Torreón | latin
		Torrevieja | europe sea
		Tórshavn | europe sea capital?
		Toruń | europe
		Toulon | europe sea
		*Toulouse | europe
		Tours | europe
		Townsville | sea
		Toyama | asia sea?
		Toyota | asia
		Trabzon | asia sea
		Trento = Trent | europe
		Trenton
		Treviso | europe
		Trier | europe
		Trieste | europe sea
		Trincomalee | asia sea
		Trinidad | latin sea?
		*Tripoli | asia? africa sea capital
		Trois-Rivières
		Tromsø | europe sea
		Trondheim | europe sea
		*Troy | asia
		Troyes | europe
		Trujillo | latin sea?
		Truro | europe sea?
		Tsu | asia sea
		Tübingen | europe
		*Tucson
		Tucumán = San Miguel de Tucumán | latin
		Tula | europe
		*Tulsa
		Tulum | latin sea
		*Tunis | africa sea capital
		*Turin = Torino | europe
		Turku | europe sea
		Tuscaloosa
		Tuxtla Gutiérrez = Tuxtla | latin
		Tuzla | europe
		Tyler
		Tyre | asia sea
		Tyumen | asia
		Ubud | asia
		Udaipur | asia
		Ufa | europe
		*Ulaanbaatar = *Ulan Bator | asia capital
		Ulm | europe
		Ulsan | asia sea
		Umeå | europe
		Uppsala | europe
		Ur | asia
		Urmia | asia
		Uruk | asia
		Urumqi | asia
		Ushuaia | latin sea
		*Utrecht | europe
		Uyuni | latin
		Vadodara = Baroda | asia
		Vaduz | europe capital
		Vail
		*Valencia | europe latin? sea
		Valladolid | europe latin?
		Vallejo | sea?
		*Valletta | europe sea capital
		Valparaíso | latin sea
		Van | asia
		*Vancouver | sea
		Varadero | latin sea
		Varanasi = Benares, Banaras | asia
		Varna | europe sea
		Västerås | europe
		*Vatican City = *Vatican | europe capital
		Vaughan
		Veliky Novgorod = Novgorod | europe
		*Venice = Venezia | europe sea
		Ventura = San Buenaventura | sea
		Veracruz | latin sea
		Verdun | europe
		*Verona | europe
		*Versailles | europe
		Vicenza | europe
		Vichy | europe
		*Victoria | africa sea capital
		Victoria Falls | africa
		Victorville
		*Vienna = Wien | europe capital
		Vientiane | asia capital
		Vigo | europe sea
		Vijayawada | asia
		*Vilnius | europe capital
		Viña del Mar | latin sea
		Vinh | asia sea?
		*Virginia Beach | sea
		Visakhapatnam = Vizag | asia sea
		Visalia
		Vitória | europe? latin sea
		Vitoria-Gasteiz = Gasteiz | europe
		Vladivostok | asia sea
		Volgograd = Stalingrad | europe
		Voronezh | europe
		Vung Tau | asia sea
		Waco
		Wagga Wagga
		Wakayama | asia sea
		Wakefield | europe
		Walla Walla
		Walsall | europe
		Walvis Bay | africa sea
		Wanaka
		Warren
		Warri | africa
		Warrington | europe
		*Warsaw = Warszawa | europe capital
		*Washington D.C. = *Washington, ~DC | capital
		Waterbury
		Waterford | europe sea?
		Waterloo | europe?
		Watford | europe
		Weifang | asia
		Weihai | asia sea
		Weimar | europe
		*Wellington | sea capital
		Wells | europe
		Wenzhou | asia sea?
		West Covina
		West Hollywood
		West Jordan
		Weston-super-Mare | europe sea
		West Palm Beach | sea?
		West Valley City
		Weymouth | europe sea
		Whangarei | sea?
		*Whistler
		Whitby | europe sea
		Whitehorse
		*Wichita
		Wichita Falls
		Wiesbaden | europe
		Wigan | europe
		Willemstad | latin? sea capital?
		Williamsburg
		Wilmington | sea?
		Winchester | europe
		Windhoek | africa capital
		Windsor | europe?
		*Winnipeg
		Winston-Salem
		Woking | europe
		Wolfsburg | europe
		Wollongong | sea
		Wolverhampton | europe
		*Worcester | europe africa?
		Worms | europe
		Wrexham | europe
		Wrocław = Wroclaw, Breslau | europe
		*Wuhan | asia
		Wuppertal | europe
		Würzburg | europe
		Wuxi | asia
		Wuzhong | asia
		Xiamen = Amoy | asia sea
		*Xi'an | asia
		Xining | asia
		Xuzhou | asia
		Yakutsk | asia
		Yalta | europe sea
		Yamoussoukro | africa capital
		*Yangon = *Rangoon | asia sea?
		Yangzhou | asia
		Yantai | asia sea
		Yaoundé | africa capital
		Yaren | sea capital
		Yaroslavl | europe
		Yazd | asia
		Yekaterinburg = Ekaterinburg, Sverdlovsk | europe? asia?
		Yellowknife
		Yerevan | europe? asia? capital
		Yinchuan | asia
		Yiwu | asia
		Yogyakarta = Jogjakarta | asia
		*Yokohama | asia sea
		Yokosuka | asia sea
		Yonkers
		*York | europe
		Youngstown
		Ypres = Ieper | europe
		Yunfu | asia
		Zacatecas | latin
		Zadar | europe sea
		*Zagreb | europe capital
		Zakopane | europe
		Zamboanga City = Zamboanga | asia sea
		Zamora | europe
		Zanzibar City = Zanzibar | africa sea
		Zaozhuang | asia
		Zapopan | latin
		Zaporizhzhia | europe
		Zaragoza = Saragossa | europe
		Zaria | africa
		Zarqa | asia
		Zermatt | europe
		Zhengzhou | asia
		Zhenjiang | asia
		Zhongshan | asia
		Zhuhai | asia sea
		Zibo | asia
		Zunyi | asia
		*Zurich | europe
	`,
	wrong: [
		{ say: ["Mexico", "Guatemala", "Kuwait", "Panama"], why: "That's the country. Its capital has City on the end." },
		{ say: ["Georgia"], why: "That's a country and a US state. Name a city in it." },
		{ say: ["Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia", "Botswana", "Brazil", "Bulgaria", "Burkina Faso", "Burma", "Burundi", "Cambodia", "Cameroon", "Canada", "Chad", "Chile", "China", "Colombia", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Eritrea", "Estonia", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Germany", "Ghana", "Greece", "Grenada", "Guinea", "Guyana", "Haiti", "Holland", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kosovo", "Laos", "Latvia", "Lebanon", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Macedonia", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Mauritius", "Moldova", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "Norway", "Oman", "Pakistan", "Palestine", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Samoa", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Slovakia", "Slovenia", "Somalia", "South Africa", "South Korea", "Korea", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Uganda", "Ukraine", "United Arab Emirates", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe", "Dominica", "Lesotho", "Eswatini", "Kyrgyzstan", "Tajikistan", "Mauritania", "Micronesia", "Kiribati", "Nauru", "Palau", "Tuvalu", "United States", "America", "USA", "United Kingdom", "Great Britain", "Britain", "UK"], why: "That's a country. Name a city in it." },
		{ say: ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "West Virginia", "Wisconsin", "Wyoming"], why: "That's a US state. Name a city in it." },
		{ say: ["Europe", "Asia", "Africa", "North America", "South America", "Antarctica", "Oceania", "Latin America", "Central America", "Middle East", "Caribbean"], why: "That's a whole part of the world. Name a city in it." },
		{ say: ["England", "Scotland", "Wales", "Northern Ireland"], why: "That's part of the United Kingdom. Name a city in it." },
		{ say: ["Ontario", "British Columbia", "Alberta", "Manitoba", "Saskatchewan", "Nova Scotia", "New Brunswick", "Newfoundland", "Prince Edward Island", "Yukon"], why: "That's part of Canada. Name a city in it." },
		{ say: ["New South Wales", "Queensland", "Tasmania"], why: "That's an Australian state. Name a city in it." },
		{ say: ["Yorkshire", "Kent", "Essex", "Cornwall", "Devon", "Sussex", "Suffolk", "Lancashire", "Cumbria", "Cheshire", "Dorset", "Somerset", "Hampshire"], why: "That's an English county. Name a city or town in it." },
		{ say: ["Bavaria", "Goa", "Tuscany", "Normandy", "Provence", "Brittany", "Catalonia", "Andalusia", "Flanders", "Transylvania", "Siberia", "Lapland", "Kerala", "Punjab", "Bengal", "Kashmir", "Crimea", "Tibet", "Patagonia", "Umbria", "Burgundy", "Scandinavia", "Balkans", "Chechnya", "Kurdistan", "Sichuan", "Guangdong", "Hunan", "Yunnan", "Hokkaido"], why: "That's a region. Name a city in it." },
		{ say: ["Bali", "Penang", "Crete", "Sicily", "Sardinia", "Corsica", "Majorca", "Mallorca", "Menorca", "Tenerife", "Gran Canaria", "Lanzarote", "Java", "Sumatra", "Borneo", "Boracay", "Oahu", "Maui", "Aruba", "Bermuda", "Curaçao", "Greenland", "Jersey", "Guernsey", "Isle of Wight", "Isle of Man", "Santorini", "Mykonos", "Okinawa", "Capri", "Madeira", "Galápagos", "Guam", "Puerto Rico", "Skye", "Bora Bora", "Tahiti", "Cape Verde", "Martinique", "Guadeloupe"], why: "That's an island or a group of them. Name a city there." },
		{ say: ["Brooklyn", "Queens", "Manhattan", "Bronx", "Staten Island", "Harlem", "Times Square", "Broadway", "Wall Street", "SoHo", "Greenwich Village", "Coney Island", "Tribeca", "Chinatown", "Long Island"], why: "That's part of New York City or beside it." },
		{ say: ["Westminster", "Camden", "Chelsea", "Kensington", "Wimbledon", "Mayfair", "Brixton", "Hackney", "Shoreditch", "Notting Hill", "Islington", "Tottenham", "Covent Garden", "Canary Wharf"], why: "That's part of London." },
		{ say: ["Montmartre", "La Défense"], why: "That's part of Paris." },
		{ say: ["Shibuya", "Shinjuku", "Akihabara", "Harajuku", "Ginza", "Roppongi"], why: "That's part of Tokyo." },
		{ say: ["Gangnam", "Itaewon"], why: "That's part of Seoul." },
		{ say: ["Ipanema"], why: "That's part of Rio de Janeiro." },
		{ say: ["Kowloon"], why: "Kowloon is part of Hong Kong." },
		{ say: ["Pudong"], why: "Pudong is part of Shanghai." },
		{ say: ["Nusantara"], why: "Nusantara is still being built in Indonesia." },
		{ say: ["Monte Carlo"], why: "Monte Carlo is one part of Monaco." },
		{ say: ["Machu Picchu"], why: "Machu Picchu is an Inca ruin. The city nearby is Cusco." },
		{ say: ["Stonehenge", "Eiffel Tower", "Taj Mahal", "Great Wall of China"], why: "That's a sight and not a city." },
		{ say: ["Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogoch", "Llanfairpwllgwyngyll", "Llanfair PG"], why: "That is a village in Wales." },
		{ say: ["Taumata"], why: "That's a hill in New Zealand." },
		{ say: ["Atlantis", "El Dorado", "Camelot"], why: "That one is a legend." },
		{ say: ["Gotham", "Gotham City", "Metropolis", "Emerald City", "Wakanda", "Bikini Bottom", "Hogwarts", "Hogsmeade", "King's Landing", "Winterfell", "Zootopia", "Bedrock", "South Park", "Quahog", "Mordor", "Minas Tirith", "Rivendell", "Whoville", "Raccoon City", "Vice City", "Asgard", "Hawkins", "Agrabah"], why: "That one is made up." },
		{ say: ["Silicon Valley", "Napa Valley", "Cape Cod", "Yellowstone", "Grand Canyon", "Disneyland", "Disney World", "Outer Banks", "Lake Tahoe", "Bay Area", "Yosemite", "New England", "Florida Keys", "Rocky Mountains"], why: "That's an area or an attraction in the United States and not a city." },
		{ say: ["Himalayas", "Sahara", "Alps", "Mount Everest", "Amazon", "Nile"], why: "That's a piece of nature. Name a city." },
	],
	filler: ["afghanistan", "albania", "algeria", "angola", "argentina", "armenia", "australia", "austria", "azerbaijan", "bahamas", "bahrain", "bangladesh", "barbados", "belarus", "belgium", "bhutan", "bolivia", "bosnia", "botswana", "brazil", "bulgaria", "burma", "burundi", "cambodia", "cameroon", "canada", "chad", "china", "colombia", "congo", "croatia", "cyprus", "denmark", "ecuador", "egypt", "eritrea", "estonia", "ethiopia", "fiji", "finland", "france", "gabon", "gambia", "germany", "ghana", "greece", "grenada", "guinea", "guyana", "haiti", "holland", "honduras", "hungary", "iceland", "india", "indonesia", "iran", "iraq", "ireland", "israel", "italy", "jamaica", "japan", "kazakhstan", "kenya", "kosovo", "laos", "latvia", "lebanon", "liberia", "libya", "liechtenstein", "lithuania", "macedonia", "madagascar", "malawi", "malaysia", "maldives", "mali", "malta", "mauritius", "moldova", "mongolia", "montenegro", "morocco", "mozambique", "myanmar", "namibia", "nepal", "netherlands", "nicaragua", "niger", "nigeria", "norway", "oman", "pakistan", "palestine", "paraguay", "peru", "philippines", "poland", "portugal", "qatar", "romania", "russia", "rwanda", "samoa", "senegal", "serbia", "seychelles", "slovakia", "slovenia", "somalia", "korea", "suriname", "sweden", "switzerland", "syria", "taiwan", "tanzania", "thailand", "togo", "tonga", "tunisia", "turkey", "turkmenistan", "uganda", "ukraine", "uruguay", "uzbekistan", "vanuatu", "venezuela", "vietnam", "yemen", "zambia", "zimbabwe", "dominica", "lesotho", "eswatini", "kyrgyzstan", "tajikistan", "mauritania", "micronesia", "kiribati", "nauru", "palau", "tuvalu", "england", "scotland", "wales", "uk", "usa", "alabama", "alaska", "arizona", "arkansas", "california", "connecticut", "delaware", "florida", "georgia", "hawaii", "idaho", "illinois", "indiana", "kentucky", "louisiana", "maine", "maryland", "massachusetts", "michigan", "minnesota", "mississippi", "missouri", "montana", "nebraska", "nevada", "ohio", "oregon", "pennsylvania", "tennessee", "texas", "utah", "vermont", "wisconsin", "wyoming"],
	apart: [
		"Anderson", "Aventura", "Bandon", "Barrington", "Beaufort", "Bellingham", "Blacksburg", "Boerne", "Brockton", "Camarillo", "Casper", "Columbine",
		"Crawford", "Dalton", "Danvers", "Danville", "Eagan", "Edina", "Edmond", "Elmont", "Englewood", "Harrisonburg", "Helen", "Hell",
		"Huntersville", "Janesville", "Kannapolis", "Kyle", "Lakeville", "Largo", "Layton", "Livingston", "Lockport", "Lodi", "Long Branch", "Los Altos",
		"Lynn", "Manassas", "Marshfield", "Marysville", "Maryville", "Medford", "Media", "Normal", "North Port", "Oberlin", "Ocala", "Orland Park",
		"Pearl City", "Pecos", "Perry", "Plattsburgh", "Radford", "Redding", "Sandy", "Sanford", "Santa Claus", "Stafford", "Staunton", "Stowe",
		"Temple", "The Dalles", "Tustin", "Vidalia", "Waterville", "Weatherford", "Whittier", "Wisconsin Dells", "Zanesville", "Love", "Party", "Pizza",
		"Bread", "Rose", "Bone", "Heart", "Organ", "Piano", "Plane", "Pear", "Pine", "Lion", "Dove", "Wine",
		"Port", "Store", "Mall", "Plant", "Corn", "Bean", "Boot", "Eden", "Pool", "Cars", "Lamb", "Tuna",
		"Bao'an", "Nanchong", "Fuyang", "Chaozhou", "Qingyuan", "Changshu", "Yancheng", "Zhaoqing", "Zhanjiang", "Xiangyang", "Jining", "Panjin",
		"Shangrao", "Guigang", "Yongzhou", "Chengde", "Zhoushan", "Anshun", "Baise", "Santo André", "Panshan", "Las Piñas", "Ha'il", "Chợ Lớn",
		"Wenchang", "Wanning", "Huangshan", "Yola", "Amagasaki", "Koumassi", "Bida", "Hancheng", "Malabon", "Fengshan", "Dumai", "Nakano",
		"Oral", "Tongshan", "Vijayapura", "Anápolis", "Baicheng", "Akashi", "Xinyi", "San Pablo", "Yangshuo", "Biñan", "Santol", "Rāmpur",
		"Gaozhou", "Batna", "Satna", "Kasangati", "Kaili", "Tai Po", "Saint-Marc", "Macaé", "Huayin", "Sari", "San Bernardo", "Orsk",
		"Sinfra", "Magé", "Āmol", "Danlí", "Marka", "Jinchang", "Wuhai", "Yintai", "Chāndpur", "Cobán", "Maricá", "Daliang",
		"Çorlu", "Morena", "Kaiyuan", "Sibu", "Sawangan", "Jijiang", "Janakpur", "Būkān", "Yongchuan", "Sambalpur", "Pābna", "Abakan",
		"Baishan", "Zhenping", "Alexandra", "Purwakarta", "Fontanar", "Gulu", "Lander", "Timon", "Lages", "Isparta", "Herne", "Mansa",
		"Harburg", "Jamālpur", "Maicao", "Bima", "Pedreira", "Pouso Alegre", "Taza", "Matsusaka", "Dīla", "Orai", "Juja", "Jampur",
		"Yangchun", "Dinapore", "Santa Rita", "Ārabī", "Arar", "Tama", "Yima", "Taozhou", "Colina", "La Trinidad", "Sant Andreu", "Trindade",
		"Khanpur", "Masai", "Salto", "Asaka", "Wola", "Shinyanga", "Irewe", "Huadian", "Crato", "Siwān", "Puqi", "Matsubara",
		"Petrogradka", "San Martin", "Sầm Sơn", "Deoria", "Bat Yam", "Malambo", "La Victoria", "Gashua", "Jagdalpur", "Ağrı", "Pinsk", "Manas",
		"Kirishima", "Dam Dam", "Kaya", "Nagaon", "Eunápolis", "La Concepción", "Bonon", "Lira", "Santana", "Bārān", "Wushan", "Sano",
		"Masaka", "Cờ Đỏ", "Gulin", "Chenggu", "Siirt", "Hikone", "Pingshan", "Songyuan", "Hoàng Mai", "Taonan", "Kazo", "Gondal",
		"Taipa", "Mbale", "Kasuga", "Mabopane", "Masindi", "Shilong", "Jianchang", "Anning", "Pare", "Kishanganj", "Nāgaur", "Jizan",
		"Yidu", "Daxing", "Assis", "Brantford", "Yuxi", "Bashan", "Jahānābād", "Ghazīpur", "Lampa", "Kani", "Leme", "Ţimā",
		"Mokopane", "Jolo", "Rosarito", "Linxi",
	],
});
