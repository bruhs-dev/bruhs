import { list } from "../list.ts";

export default list({
	id: "capitals",
	one: "capital city",
	source: [
		"https://en.wikipedia.org/wiki/List_of_national_capitals",
		"https://en.wikipedia.org/wiki/List_of_countries_with_multiple_capitals",
		"https://en.wikipedia.org/wiki/List_of_countries_whose_capital_is_not_their_largest_city",
		"https://unstats.un.org/unsd/methodology/m49/overview/",
		"https://en.wikipedia.org/wiki/Landlocked_country",
	],
	checked: "2026-12-22",
	facts: {
		africa: { ask: "capital city in Africa", miss: "That one isn't in Africa." },
		europe: { ask: "capital city in Europe", miss: "That one isn't in Europe." },
		asia: { ask: "capital city in Asia", miss: "That one isn't in Asia." },
		americas: { ask: "capital city in the Americas", miss: "That one isn't in the Americas." },
		dry: { ask: "capital city of a country with no coast", miss: "That country has a coast." },
		small: { ask: "capital city that isn't its country's biggest city", miss: "That one is its country's biggest city." },
	},
	names: `
		Abidjan | africa?
		*Abu Dhabi | asia small
		Abuja | africa small
		Accra | africa
		*Addis Ababa | africa dry
		Aden | asia? small?
		*Algiers | africa
		*Amman | asia
		*Amsterdam | europe
		Andorra la Vella | europe dry
		*Ankara | asia small
		Antananarivo = Tananarive | africa
		Apia
		Ashgabat = Ashkhabad | asia dry?
		Asmara | africa
		Astana = Nur-Sultan | asia small dry?
		Asunción | americas dry
		*Athens | europe
		*Baghdad | asia
		Baku | asia? europe? dry?
		Bamako | africa dry
		Bandar Seri Begawan | asia
		*Bangkok = Krung Thep | asia
		Bangui | africa dry
		Banjul | africa small
		Basseterre | americas
		*Beijing = Peking | asia small?
		*Beirut | asia
		*Belgrade | europe dry
		Belmopan | americas small
		*Berlin | europe
		*Bern = Berne | europe dry small
		Bishkek | asia dry
		Bissau | africa
		Bloemfontein | africa small
		*Bogotá | americas
		*Brasília | americas small
		Bratislava | europe dry
		Brazzaville | africa
		Bridgetown | americas
		*Brussels | europe
		*Bucharest | europe
		*Budapest | europe dry
		*Buenos Aires | americas
		Bujumbura | africa? dry?
		*Cairo | africa
		*Canberra | small
		*Cape Town | africa small
		*Caracas | americas
		Castries | americas
		Chișinău = Kishinev | europe dry
		Ciudad de la Paz = Oyala | africa small
		Colombo | asia?
		Comayagüela | americas? small?
		Conakry | africa
		*Copenhagen | europe
		Cotonou | africa?
		*Dakar | africa
		*Damascus | asia small?
		Dhaka = Dacca | asia
		Dili | asia
		Djibouti = Djibouti City | africa
		Dodoma | africa small
		*Doha | asia
		*Dublin | europe
		Dushanbe | asia dry
		Freetown | africa
		Funafuti
		Gaborone | africa dry
		Georgetown | americas
		Gitega | africa dry small
		*Guatemala City | americas
		*Hanoi | asia small
		Harare | africa dry
		*Havana | americas
		*Helsinki | europe
		Honiara
		*Islamabad | asia small
		*Jakarta | asia
		*Jerusalem = East Jerusalem | asia? small?
		Juba | africa dry
		*Kabul | asia dry
		Kampala | africa dry
		*Kathmandu | asia dry
		*Khartoum | africa small?
		Kigali | africa dry
		*Kingston | americas
		Kingstown | americas
		Kinshasa | africa
		*Kuala Lumpur = ~KL | asia
		*Kuwait City | asia
		*Kyiv = *Kiev | europe
		*La Paz | americas dry small
		Libreville | africa
		Lilongwe | africa dry small?
		*Lima | americas
		*Lisbon | europe
		Ljubljana | europe
		Lobamba | africa dry small
		Lomé | africa
		*London | europe
		Luanda | africa
		Lusaka | africa dry
		*Luxembourg = Luxembourg City | europe dry
		*Madrid | europe
		Majuro
		Malé | asia
		Managua | americas
		Manama | asia
		*Manila = Metro Manila | asia small?
		Maputo | africa
		Maseru | africa dry
		Mbabane | africa dry small?
		*Mexico City | americas
		*Minsk | europe dry
		*Mogadishu | africa
		*Monaco = Monaco-Ville | europe
		Monrovia | africa
		Montevideo | americas
		Moroni | africa
		*Moscow | europe
		Muscat | asia
		N'Djamena | africa dry
		*Nairobi | africa
		*Nassau | americas
		Naypyidaw = Nay Pyi Taw | asia small
		*New Delhi = Delhi | asia small?
		Ngerulmud | small
		Niamey | africa dry
		Nicosia = Lefkosia | asia? europe?
		Nouakchott | africa
		Nuku'alofa
		*Oslo | europe
		*Ottawa | americas small
		Ouagadougou | africa dry
		Palikir | small
		*Panama City | americas
		Paramaribo | americas
		*Paris | europe
		*Phnom Penh | asia
		Podgorica | europe
		Port Louis | africa
		Port Moresby
		Port of Spain | americas small?
		Port Vila
		*Port-au-Prince | americas
		Porto-Novo | africa small
		*Prague | europe dry
		Praia | africa
		*Pretoria = Tshwane | africa small
		Pristina = Prishtina | europe dry
		Putrajaya | asia? small?
		*Pyongyang | asia
		*Quito | americas small?
		Rabat | africa small
		Ramallah | asia? small?
		*Reykjavík | europe
		*Riga | europe
		*Riyadh | asia
		*Rome | europe
		Roseau | americas
		*San José | americas
		San Marino = City of San Marino | europe dry small?
		*San Salvador | americas
		Sana'a | asia
		*Santiago = Santiago de Chile | americas
		Santo Domingo | americas
		*Sarajevo | europe
		*Seoul | asia
		*Singapore = Singapore City | asia
		Skopje | europe dry
		*Sofia | europe
		South Tarawa = Tarawa
		Sri Jayawardenepura Kotte = Kotte | asia small
		St George's = Saint George's | americas
		St John's = Saint John's | americas
		*Stockholm | europe
		Sucre | americas dry small
		Suva
		São Tomé | africa
		*Taipei | asia small?
		*Tallinn | europe
		Tashkent | asia dry
		Tbilisi = Tiflis | asia? europe?
		Tegucigalpa | americas
		*Tehran = Teheran | asia
		The Hague = Den Haag | europe? small?
		Thimphu | asia dry
		Tirana | europe
		*Tokyo | asia
		*Tripoli | africa
		*Tunis | africa
		*Ulaanbaatar = Ulan Bator | asia dry
		Vaduz | europe dry small?
		*Valletta | europe small?
		*Vatican City = Vatican | europe dry
		Victoria = Port Victoria | africa
		*Vienna | europe dry
		Vientiane | asia dry
		Vilnius | europe
		*Warsaw | europe
		*Washington D.C. = Washington, District of Columbia, ~DC | americas small
		*Wellington | small
		Windhoek | africa
		Yamoussoukro | africa small
		Yaoundé | africa small?
		Yaren | small?
		Yerevan | asia? europe? dry
		Zagreb | europe
	`,
	wrong: [
		{ say: ["Sydney", "Melbourne", "Perth", "Brisbane", "Adelaide"], why: "Australia's capital is Canberra." },
		{ say: ["Istanbul", "Constantinople"], why: "Turkey's capital is Ankara." },
		{ say: ["Toronto", "Montreal", "Vancouver", "Quebec City", "Calgary"], why: "Canada's capital is Ottawa." },
		{ say: ["Rio de Janeiro", "Rio", "São Paulo"], why: "Brazil's capital is Brasília." },
		{ say: ["New York", "New York City", "NYC", "Los Angeles", "LA", "Chicago", "San Francisco", "Las Vegas", "Miami", "Houston", "Philadelphia", "Seattle"], why: "The capital of the United States is Washington, D.C." },
		{ say: ["Auckland", "Christchurch"], why: "New Zealand's capital is Wellington." },
		{ say: ["Johannesburg", "Durban"], why: "South Africa has three capitals, but that is not one of them." },
		{ say: ["Lagos"], why: "Nigeria's capital has been Abuja since 1991." },
		{ say: ["Casablanca", "Marrakesh", "Marrakech", "Tangier"], why: "Morocco's capital is Rabat." },
		{ say: ["Dubai"], why: "The capital of the United Arab Emirates is Abu Dhabi." },
		{ say: ["Mumbai", "Bombay", "Kolkata", "Calcutta", "Bangalore", "Chennai"], why: "India's capital is New Delhi." },
		{ say: ["Shanghai", "Guangzhou", "Nanjing"], why: "China's capital is Beijing." },
		{ say: ["Hong Kong", "Macau"], why: "That is a region of China. The capital is Beijing." },
		{ say: ["Karachi", "Lahore"], why: "Pakistan's capital is Islamabad." },
		{ say: ["Zurich", "Geneva", "Basel", "Lausanne"], why: "The Swiss government sits in Bern." },
		{ say: ["Barcelona", "Seville", "Valencia"], why: "Spain's capital is Madrid." },
		{ say: ["Milan", "Venice", "Naples", "Florence", "Turin"], why: "Italy's capital is Rome." },
		{ say: ["Munich", "Frankfurt", "Hamburg", "Cologne"], why: "Germany's capital is Berlin." },
		{ say: ["Bonn"], why: "Bonn was West Germany's capital. Germany's capital is Berlin." },
		{ say: ["St Petersburg", "Saint Petersburg"], why: "Russia's capital is Moscow." },
		{ say: ["Marseille", "Lyon", "Nice"], why: "France's capital is Paris." },
		{ say: ["Rotterdam"], why: "The capital of the Netherlands is Amsterdam." },
		{ say: ["Antwerp", "Bruges"], why: "Belgium's capital is Brussels." },
		{ say: ["Kraków", "Cracow"], why: "Poland's capital is Warsaw." },
		{ say: ["Porto"], why: "Portugal's capital is Lisbon." },
		{ say: ["Salzburg"], why: "Austria's capital is Vienna." },
		{ say: ["Osaka", "Kyoto"], why: "Japan's capital is Tokyo." },
		{ say: ["Busan", "Sejong"], why: "South Korea's capital is Seoul." },
		{ say: ["Ho Chi Minh City", "Saigon"], why: "Vietnam's capital is Hanoi." },
		{ say: ["Yangon", "Rangoon", "Mandalay"], why: "Myanmar's capital has been Naypyidaw since 2006." },
		{ say: ["Almaty"], why: "Kazakhstan's capital is Astana." },
		{ say: ["Dar es Salaam", "Zanzibar"], why: "Tanzania's capital is Dodoma." },
		{ say: ["Mombasa"], why: "Kenya's capital is Nairobi." },
		{ say: ["Alexandria", "Giza"], why: "Egypt's capital is Cairo." },
		{ say: ["Jeddah", "Mecca"], why: "Saudi Arabia's capital is Riyadh." },
		{ say: ["Tel Aviv"], why: "Israel's government sits in Jerusalem." },
		{ say: ["Gaza", "Gaza City"], why: "The Palestinian government sits in Ramallah." },
		{ say: ["Malabo"], why: "Equatorial Guinea moved its capital to Ciudad de la Paz in 2026." },
		{ say: ["Nusantara"], why: "Nusantara is still being built. Jakarta is the capital for now." },
		{ say: ["Guayaquil"], why: "Ecuador's capital is Quito." },
		{ say: ["Medellín"], why: "Colombia's capital is Bogotá." },
		{ say: ["Santa Cruz"], why: "Bolivia has two capitals, Sucre and La Paz." },
		{ say: ["Belize City"], why: "Belize's capital is Belmopan." },
		{ say: ["Cancún", "Guadalajara", "Mexico"], why: "Mexico's capital is Mexico City." },
		{ say: ["Panama"], why: "Panama's capital is Panama City." },
		{ say: ["Kuwait"], why: "Kuwait's capital is Kuwait City." },
		{ say: ["Guatemala"], why: "Guatemala's capital is Guatemala City." },
		{ say: ["Douala"], why: "Cameroon's capital is Yaoundé." },
		{ say: ["Cetinje"], why: "Cetinje is Montenegro's old royal capital. The capital is Podgorica." },
		{ say: ["Monte Carlo"], why: "Monte Carlo is one part of Monaco." },
		{ say: ["Edinburgh", "Cardiff", "Belfast", "Glasgow", "Manchester", "Liverpool", "Birmingham"], why: "The capital of the United Kingdom is London." },
		{ say: ["San Juan"], why: "Puerto Rico is a territory of the United States." },
		{ say: ["Nuuk", "Tórshavn"], why: "That is part of the Kingdom of Denmark, and its capital is Copenhagen." },
		{ say: ["Hamilton", "Stanley", "Gibraltar", "Road Town", "Plymouth", "Douglas", "St Helier"], why: "That place is tied to Britain and is not a country of its own." },
		{ say: ["Willemstad", "Oranjestad"], why: "That is part of the Kingdom of the Netherlands." },
		{ say: ["Albany", "Annapolis", "Atlanta", "Augusta", "Austin", "Baton Rouge", "Bismarck", "Boise", "Boston", "Carson City", "Charleston", "Cheyenne", "Columbia", "Columbus", "Concord", "Denver", "Des Moines", "Dover", "Frankfort", "Harrisburg", "Hartford", "Helena", "Honolulu", "Indianapolis", "Jackson", "Jefferson City", "Juneau", "Lansing", "Lincoln", "Little Rock", "Madison", "Montgomery", "Montpelier", "Nashville", "Oklahoma City", "Olympia", "Phoenix", "Pierre", "Providence", "Raleigh", "Richmond", "Sacramento", "Saint Paul", "St Paul", "Salem", "Salt Lake City", "Santa Fe", "Springfield", "Tallahassee", "Topeka", "Trenton"], why: "That is the capital of a US state and not of a country." },
	],
});
