import { list } from "../list.ts";

export default list({
	id: "countries",
	one: "country",
	source: [
		"https://en.wikipedia.org/wiki/Member_states_of_the_United_Nations",
		"https://unstats.un.org/unsd/methodology/m49/overview/",
		"https://en.wikipedia.org/wiki/Landlocked_country",
		"https://en.wikipedia.org/wiki/List_of_countries_and_territories_by_number_of_land_borders",
		"https://github.com/mledoze/countries",
	],
	checked: "2026-12-22",
	facts: {
		africa: { ask: "country in Africa", miss: "That one isn't in Africa." },
		europe: { ask: "country in Europe", miss: "That one isn't in Europe." },
		asia: { ask: "country in Asia", miss: "That one isn't in Asia." },
		americas: { ask: "country in the Americas", miss: "That one isn't in the Americas." },
		dry: { ask: "country with no coast", miss: "That one has a coast." },
		island: { ask: "country with no land border", miss: "That one shares a land border." },
	},
	names: `
		*Afghanistan | asia dry
		Albania | europe
		*Algeria | africa
		Andorra | europe dry
		Angola | africa
		Antigua and Barbuda = Antigua | americas island
		*Argentina | americas
		Armenia | asia? europe? dry
		*Australia | island
		*Austria | europe dry
		Azerbaijan | asia? europe? dry?
		*Bahamas | americas island
		Bahrain | asia island?
		*Bangladesh | asia
		*Barbados | americas island
		*Belarus | europe dry
		*Belgium | europe
		Belize | americas
		Benin | africa
		Bhutan | asia dry
		*Bolivia | americas dry
		*Bosnia and Herzegovina = Bosnia, Bosnia-Hercegovina | europe
		*Botswana | africa dry
		*Brazil | americas
		Brunei = Brunei Darussalam | asia
		*Bulgaria | europe
		Burkina Faso | africa dry
		Burundi | africa dry
		*Cambodia = Kampuchea | asia
		*Cameroon | africa
		*Canada | americas
		Cape Verde = Cabo Verde | africa island
		*Central African Republic = ~CAR | africa dry
		*Chad | africa dry
		*Chile | americas
		*China = ~PRC | asia
		*Colombia | americas
		Comoros | africa island
		*Democratic Republic of the Congo = ~DRC, ~DR Congo, Congo-Kinshasa | africa
		Republic of the Congo = *Congo, Congo-Brazzaville | africa
		*Costa Rica | americas
		*Croatia | europe
		*Cuba | americas island?
		*Cyprus | asia? europe? island?
		*Czech Republic = Czechia | europe dry
		*Denmark | europe
		Djibouti | africa
		Dominica | americas island
		*Dominican Republic | americas
		*Ecuador | americas
		*Egypt | africa asia?
		*El Salvador | americas
		Equatorial Guinea | africa
		Eritrea | africa
		*Estonia | europe
		Eswatini = Swaziland | africa dry
		*Ethiopia | africa dry
		*Fiji = Fiji Islands | island
		*Finland | europe
		*France | europe
		Gabon | africa
		Gambia | africa
		*Georgia | asia? europe?
		*Germany | europe
		*Ghana | africa
		*Greece | europe
		*Grenada | americas island
		*Guatemala | americas
		Guinea = Guinea-Conakry | africa
		Guinea-Bissau | africa
		Guyana | americas
		*Haiti | americas
		*Honduras | americas
		*Hungary | europe dry
		*Iceland | europe island
		*India | asia
		*Indonesia | asia
		*Iran | asia
		*Iraq | asia
		*Ireland = Republic of Ireland, Éire | europe
		*Israel | asia
		*Italy | europe
		*Ivory Coast = Côte d'Ivoire | africa
		*Jamaica | americas island
		*Japan | asia island
		*Jordan | asia
		*Kazakhstan | asia europe? dry?
		*Kenya | africa
		Kiribati | island
		Kosovo | europe dry
		*Kuwait | asia
		Kyrgyzstan | asia dry
		*Laos | asia dry
		*Latvia | europe
		*Lebanon | asia
		Lesotho | africa dry
		*Liberia | africa
		*Libya | africa
		*Liechtenstein | europe dry
		*Lithuania | europe
		*Luxembourg = Luxemburg | europe dry
		*Madagascar | africa island
		Malawi | africa dry
		*Malaysia | asia
		*Maldives = Maldive Islands | asia island
		*Mali | africa dry
		*Malta | europe island
		Marshall Islands | island
		Mauritania | africa
		*Mauritius | africa island
		*Mexico | americas
		Micronesia | island
		Moldova | europe dry
		*Monaco | europe
		*Mongolia | asia dry
		Montenegro | europe
		*Morocco | africa
		*Mozambique | africa
		Myanmar = *Burma | asia
		*Namibia | africa
		Nauru = Naoero | island
		*Nepal | asia dry
		*Netherlands = *Holland | europe
		*New Zealand = Aotearoa, ~NZ | island
		*Nicaragua | americas
		Niger | africa dry
		*Nigeria | africa
		*North Korea = ~DPRK | asia
		North Macedonia = Macedonia | europe dry
		*Norway | europe
		*Oman | asia
		*Pakistan | asia
		Palau | island
		Palestine = State of Palestine | asia
		*Panama | americas
		*Papua New Guinea = ~PNG
		*Paraguay | americas dry
		*Peru | americas
		*Philippines | asia island
		*Poland | europe
		*Portugal | europe
		*Qatar | asia
		*Romania = Rumania | europe
		*Russia | europe asia?
		*Rwanda | africa dry
		Saint Kitts and Nevis = St Kitts and Nevis, Saint Kitts, St Kitts | americas island
		Saint Lucia = St Lucia | americas island
		Saint Vincent and the Grenadines = St Vincent and the Grenadines, Saint Vincent, St Vincent | americas island
		*Samoa = Western Samoa | island
		San Marino | europe dry
		São Tomé and Príncipe = São Tomé | africa island
		*Saudi Arabia = ~KSA | asia
		*Senegal | africa
		*Serbia | europe dry
		*Seychelles | africa island
		*Sierra Leone | africa
		*Singapore | asia island
		*Slovakia = Slovak Republic | europe dry
		*Slovenia | europe
		Solomon Islands = Solomons | island
		*Somalia | africa
		*South Africa | africa
		*South Korea = Korea, ~ROK | asia
		South Sudan | africa dry
		*Spain | europe
		*Sri Lanka | asia island
		*Sudan | africa
		Suriname = Surinam | americas
		*Sweden | europe
		*Switzerland | europe dry
		*Syria | asia
		*Taiwan = Republic of China | asia island
		Tajikistan | asia dry
		*Tanzania | africa
		*Thailand | asia
		Timor-Leste = East Timor | asia
		Togo | africa
		*Tonga | island
		*Trinidad and Tobago = Trinidad | americas island
		*Tunisia | africa
		*Turkey = Türkiye | asia? europe?
		Turkmenistan | asia dry?
		Tuvalu | island
		*Uganda | africa dry
		*Ukraine | europe
		*United Arab Emirates = Emirates, ~UAE | asia
		*United Kingdom = *Britain, *Great Britain, ~UK | europe
		*United States of America = *United States, *America, ~USA, ~US | americas
		*Uruguay | americas
		Uzbekistan | asia dry
		Vanuatu | island
		*Vatican City = Vatican, Holy See, Vatican City State | europe dry
		*Venezuela | americas
		*Vietnam | asia
		*Yemen | asia
		*Zambia | africa dry
		*Zimbabwe | africa dry
	`,
	wrong: [
		{
			say: [
				"United Kingdom of Great Britain and Northern Ireland", "People's Republic of China", "Republic of China", "Russian Federation", "Federated States of Micronesia",
				"Democratic People's Republic of Korea", "Republic of Korea", "Kingdom of Saudi Arabia", "Federal Republic of Germany", "French Republic", "Italian Republic",
				"Kingdom of Spain", "Portuguese Republic", "Kingdom of the Netherlands", "Kingdom of Belgium", "Kingdom of Denmark", "Kingdom of Norway", "Kingdom of Sweden",
				"Hellenic Republic", "Swiss Confederation", "Republic of Poland", "Republic of Turkey", "Republic of India", "Islamic Republic of Iran", "Islamic Republic of Pakistan",
				"Syrian Arab Republic", "Arab Republic of Egypt", "Hashemite Kingdom of Jordan", "Lao People's Democratic Republic", "People's Democratic Republic of Algeria",
				"Democratic Socialist Republic of Sri Lanka", "Bolivarian Republic of Venezuela", "Plurinational State of Bolivia", "United Mexican States",
				"Federative Republic of Brazil", "Argentine Republic", "Republic of South Africa", "United Republic of Tanzania", "Federal Republic of Nigeria",
				"Commonwealth of Australia", "Commonwealth of the Bahamas", "Kingdom of Thailand", "Socialist Republic of Vietnam", "Islamic Republic of Afghanistan",
				"Federal Democratic Republic of Ethiopia", "Federal Democratic Republic of Nepal", "Independent State of Papua New Guinea",
			],
			why: "That's the formal name. Use the everyday one.",
		},
		{ say: ["England", "Scotland", "Wales", "Northern Ireland", "Ulster"], why: "That is part of the United Kingdom." },
		{ say: ["Greenland", "Faroe Islands", "Faroes"], why: "That is part of the Kingdom of Denmark." },
		{ say: ["Puerto Rico", "Guam", "American Samoa", "US Virgin Islands", "Virgin Islands", "Northern Mariana Islands"], why: "That is a territory of the United States." },
		{ say: ["Hawaii", "Alaska", "Texas", "California", "Florida", "New York"], why: "That is a US state." },
		{ say: ["Hong Kong", "Macau", "Macao", "Tibet"], why: "That is governed by China." },
		{ say: ["Bermuda", "Gibraltar", "Cayman Islands", "Falkland Islands", "Falklands", "British Virgin Islands", "Turks and Caicos", "Turks and Caicos Islands", "Montserrat", "Anguilla", "Saint Helena", "St Helena", "Pitcairn Islands"], why: "That is a British territory." },
		{ say: ["Isle of Man", "Jersey", "Guernsey", "Channel Islands"], why: "That belongs to the British Crown and is not a country of its own." },
		{ say: ["Aruba", "Curaçao", "Sint Maarten", "Bonaire"], why: "That is part of the Kingdom of the Netherlands." },
		{ say: ["French Guiana", "Martinique", "Guadeloupe", "Réunion", "New Caledonia", "French Polynesia", "Tahiti", "Corsica", "Mayotte", "Saint Martin"], why: "That is part of France." },
		{ say: ["Cook Islands", "Niue"], why: "That governs itself but is tied to New Zealand and is not a member of the United Nations." },
		{ say: ["Western Sahara", "Somaliland", "Northern Cyprus", "Transnistria", "Abkhazia", "South Ossetia"], why: "That is disputed, and it is not a member of the United Nations." },
		{ say: ["Kurdistan", "Catalonia", "Basque Country", "Quebec", "Kashmir", "Chechnya", "Bavaria", "Sicily", "Sardinia"], why: "That is a region and not a country of its own." },
		{ say: ["Canary Islands", "Majorca", "Ibiza"], why: "That is part of Spain." },
		{ say: ["Azores", "Madeira"], why: "That is part of Portugal." },
		{ say: ["Bali", "Java", "Sumatra"], why: "That is an island in Indonesia." },
		{ say: ["Borneo"], why: "That island is shared by three countries." },
		{ say: ["Tasmania"], why: "That is a state of Australia." },
		{ say: ["Zanzibar"], why: "That is part of Tanzania." },
		{ say: ["Dubai", "Abu Dhabi"], why: "That is one of the United Arab Emirates." },
		{ say: ["Crete"], why: "That is an island in Greece." },
		{ say: ["Africa", "Europe", "Asia", "Antarctica", "South America", "North America", "Oceania", "Australasia"], why: "That is a continent or a part of the world." },
		{ say: ["Scandinavia", "Caribbean", "Middle East", "Central America", "Polynesia", "Balkans", "European Union", "West Indies"], why: "That is a group of countries." },
		{ say: ["Soviet Union", "USSR", "Yugoslavia", "Czechoslovakia", "East Germany", "West Germany", "Prussia", "Ottoman Empire", "Serbia and Montenegro", "South Vietnam"], why: "That country no longer exists." },
		{ say: ["Zaire"], why: "That is now the Democratic Republic of the Congo." },
		{ say: ["Ceylon"], why: "That is now Sri Lanka." },
		{ say: ["Persia"], why: "That is now Iran." },
		{ say: ["Siam"], why: "That is now Thailand." },
		{ say: ["Rhodesia"], why: "That is now Zimbabwe." },
		{ say: ["Upper Volta"], why: "That is now Burkina Faso." },
		{ say: ["Abyssinia"], why: "That is now Ethiopia." },
	],
});
