import { list } from "../list.ts";

export default list({
	id: "languages",
	one: "language",
	source: [
		"https://en.wikipedia.org/wiki/List_of_official_languages",
		"https://en.wikipedia.org/wiki/List_of_language_names",
		"https://en.wikipedia.org/wiki/Languages_with_official_recognition_in_India",
		"https://iso639-3.sil.org/code_tables/download_tables",
		"https://glottolog.org",
		"https://github.com/unicode-org/cldr-json",
	],
	checked: "2026-12-22",
	facts: {
		europe: { ask: "language that is official in a country in Europe", miss: "That one isn't official in any country in Europe." },
		africa: { ask: "language spoken mainly in Africa", miss: "That one isn't spoken mainly in Africa." },
		america: { ask: "language native to the Americas", miss: "That one isn't native to the Americas." },
		india: { ask: "language on India's list of 22 scheduled languages", miss: "That one isn't on India's list of 22." },
		script: { ask: "language not written in the Latin alphabet", miss: "That one is written in the Latin alphabet." },
		dead: { ask: "language that is no longer anyone's first language", miss: "Some people still grow up speaking that one." },
	},
	names: `
		*Afrikaans | africa
		*Albanian | europe
		*Arabic = Modern Standard Arabic, Standard Arabic | africa? script
		Egyptian Arabic | africa script
		Moroccan Arabic = Darija | africa script
		Algerian Arabic | africa script
		Tunisian Arabic | africa script
		Sudanese Arabic | africa script
		Levantine Arabic = Lebanese Arabic, Syrian Arabic, Palestinian Arabic | script
		Gulf Arabic | script
		Iraqi Arabic = Mesopotamian Arabic | script
		*Armenian | europe? script
		Azerbaijani = Azeri | europe? script?
		*Basque = Euskara | europe?
		Belarusian = Belarusan, Byelorussian | europe script
		*Bosnian | europe script?
		*Bulgarian | europe script
		*Catalan = Valencian | europe
		*Croatian | europe
		*Czech | europe
		*Danish | europe
		*Dutch = *Flemish | europe
		*English | europe
		*Estonian | europe
		*Finnish | europe
		*French | europe
		*Georgian | europe? script
		*German = Standard German, High German | europe
		*Greek = Modern Greek | europe script
		*Hungarian = Magyar | europe
		*Icelandic | europe
		*Irish = Irish Gaelic, Gaeilge | europe
		*Italian | europe
		Kazakh | europe? script?
		*Latin | europe? dead
		*Latvian | europe
		*Lithuanian | europe
		Luxembourgish = Letzeburgesch, Luxemburgish | europe
		*Macedonian | europe script
		*Maltese | europe
		Montenegrin | europe script?
		*Norwegian = Bokmål, Nynorsk | europe
		*Polish | europe
		*Portuguese = Brazilian Portuguese | europe
		*Romanian = Moldovan, Moldavian | europe
		Romansh = Romansch | europe
		*Russian | europe script
		*Serbian | europe script?
		Serbo-Croatian = Serbo-Croat | europe? script?
		*Slovak | europe
		*Slovenian = Slovene | europe
		*Spanish = Castilian | europe
		*Swedish | europe
		*Turkish | europe?
		*Ukrainian | europe script
		*Welsh = Cymraeg | europe?
		*Scottish Gaelic = Scots Gaelic, *Gaelic | europe?
		*Scots = Lowland Scots, Ulster Scots | europe?
		Manx = Manx Gaelic | europe? dead?
		Cornish | dead?
		Breton
		Galician | europe?
		Occitan = Provençal, Languedoc
		Gascon
		Aranese | europe?
		Asturian
		Aragonese
		Leonese
		Mirandese | europe?
		Extremaduran
		Corsican
		Sardinian
		*Sicilian
		Neapolitan
		Venetian
		Lombard
		Piedmontese
		Ligurian = Genoese
		Romagnol
		Friulian
		Ladin
		Walloon
		Picard
		Norman = Norman French
		Jèrriais = Jersey French
		Franco-Provençal = Arpitan
		Frisian = West Frisian | europe?
		Low German = Low Saxon, Plattdeutsch
		Swiss German | europe?
		Bavarian
		Alsatian
		Limburgish
		*Yiddish | script
		Ladino = Judeo-Spanish | script?
		*Romani = Romany | script?
		Sami = Saami, Northern Sami, Lapp | europe?
		Karelian
		Veps
		Livonian | dead?
		Võro
		Latgalian
		Kashubian
		Silesian
		Sorbian = Upper Sorbian, Lower Sorbian, Wendish
		Rusyn = Ruthenian | script
		Faroese | europe?
		Elfdalian
		Aromanian
		Gagauz
		British Sign Language = ~BSL | europe? script?
		*American Sign Language = ~ASL | america? script?
		*Tatar | script
		Crimean Tatar | script?
		Bashkir | script
		Chuvash | script
		*Chechen | script
		Ingush | script
		Avar | script
		Lezgian = Lezgi | script
		Dargin = Dargwa | script
		Kumyk | script
		Nogai | script
		Ossetian = Ossetic | europe? script
		Abkhaz = Abkhazian | europe? script
		Abaza | script
		Circassian = Adyghe, Kabardian | script
		Karachay-Balkar = Karachay, Balkar | script
		Mari | script
		Udmurt | script
		Komi | script
		Mordvin = Erzya, Moksha | script
		Kalmyk | script
		Buryat | script
		Yakut = Sakha | script
		Tuvan | script
		Altai | script
		Khakas | script
		Evenki | script
		Nenets | script
		Khanty | script
		Mansi | script
		Chukchi | script
		Svan | script
		Mingrelian = Megrelian | script
		Laz | script?

		*Hebrew = Modern Hebrew | script
		*Persian = *Farsi | script
		Dari | script
		Tajik | script
		*Pashto = Pushto | script
		Balochi = Baluchi | script
		*Kurdish = Kurmanji, Sorani | script?
		Zaza = Zazaki
		Luri | script
		Gilaki | script
		Mazandarani | script
		Turkmen
		Uzbek | script?
		Karakalpak | script?
		Kyrgyz = Kirghiz | script
		*Uyghur = Uighur | script
		*Mongolian | script
		*Tibetan | script
		Dzongkha = Bhutanese | script
		*Burmese | script
		Karen | script
		Shan | script
		Mon | script
		Kachin = Jingpho
		Rohingya | script?
		*Thai | script
		*Lao = Laotian | script
		Isan | script
		*Khmer = Cambodian | script
		*Vietnamese
		*Hmong
		Cham | script?
		Zhuang
		Yi = Nuosu | script
		*Chinese = *Mandarin, Mandarin Chinese, Standard Chinese, Putonghua | script
		*Cantonese = Yue | script
		Hakka | script?
		Hokkien = Fukien, Min Nan, Southern Min | script?
		*Taiwanese = Taiwanese Hokkien | script?
		Teochew = Chaozhou | script?
		Shanghainese | script
		Wu = Wu Chinese | script
		Gan | script
		Hainanese | script?
		Fuzhounese = Foochow | script?
		Manchu | script
		*Korean | script
		*Japanese | script
		Okinawan | script
		Ainu | script? dead?
		*Malay = Bahasa Melayu, Malaysian
		*Indonesian = Bahasa Indonesia, Bahasa
		*Javanese | script?
		Sundanese | script?
		Madurese
		Balinese | script?
		Minangkabau
		Acehnese = Achinese
		Batak = Toba Batak
		Buginese = Bugis | script?
		Banjarese
		Betawi
		Makassarese = Makassar
		Sasak | script?
		Tetum = Tetun
		Iban
		Kadazan = Dusun, Kadazandusun
		*Tagalog = *Filipino, Pilipino
		Cebuano = Bisaya, Visayan
		Ilocano = Ilokano
		Hiligaynon = Ilonggo
		Waray
		Kapampangan = Pampangan
		Pangasinan
		Bikol = Bicolano
		Tausug
		Chavacano
		Maranao

		Assamese | india script
		*Bengali = Bangla | india script
		Bodo = Boro | india script
		Dogri | india script
		*Gujarati | india script
		*Hindi | india script
		Kannada = Kanarese | india script
		Kashmiri | india script
		Konkani | india script?
		Maithili | india script
		Malayalam | india script
		Meitei = Manipuri, Meiteilon | india script
		Marathi | india script
		*Nepali = Nepalese | india script
		Odia = Oriya | india script
		*Punjabi = Panjabi | india script
		*Sanskrit | india script dead?
		Santali | india script?
		Sindhi | india script
		*Tamil | india script
		*Telugu | india script
		*Urdu | india script
		Hindustani | india? script
		Bhojpuri | script
		Magahi | script
		Awadhi | script
		Rajasthani | script
		Marwari | script
		Haryanvi | script
		Chhattisgarhi | script
		Garhwali | script
		Kumaoni | script
		Kutchi = Kachchhi | script
		Tulu | script
		Kodava = Coorgi | script
		Gondi | script
		Khasi
		Mizo
		Garo | script?
		Nagamese
		Kokborok = Tripuri | script?
		Ladakhi | script
		*Sinhala = Sinhalese, Singhalese | script
		Dhivehi = Divehi, Maldivian | script
		Sylheti | script
		Chittagonian | script
		Newar = Newari, Nepal Bhasa | script
		Sherpa | script
		Tamang | script
		Limbu | script
		Gurung | script
		Saraiki = Siraiki | script
		Hindko | script
		Brahui | script?
		Burushaski | script?

		*Swahili = Kiswahili | africa
		*Zulu = isiZulu | africa
		*Xhosa = isiXhosa | africa
		Ndebele | africa
		Sotho = Sesotho, Southern Sotho | africa
		Northern Sotho = Sepedi, Pedi | africa
		Tswana = Setswana | africa
		Tsonga = Xitsonga, Shangaan | africa
		Venda = Tshivenda | africa
		Swazi = Swati, siSwati | africa
		*Shona | africa
		Ndau | africa
		Kalanga | africa
		Chichewa = Chewa, Nyanja, Chinyanja | africa
		Bemba | africa
		Tonga = Chitonga | africa
		Tumbuka | africa
		Lozi | africa
		Makhuwa = Makua | africa
		*Yoruba | africa
		*Igbo = Ibo | africa
		*Hausa | africa
		Kanuri | africa
		Tiv | africa
		Edo = Bini | africa
		Efik | africa
		Ibibio | africa
		Ijaw | africa
		Urhobo | africa
		Nupe | africa
		Nigerian Pidgin = Naija, Pidgin | africa
		Ghanaian Pidgin | africa
		Twi = Akan | africa
		Fante = Fanti | africa
		Ewe | africa
		Ga | africa
		Dagbani | africa
		Fon | africa
		Wolof | africa
		Serer | africa
		Mandinka = Mandingo | africa
		Malinke = Maninka | africa
		Bambara | africa
		Dyula = Dioula | africa
		Fula = Fulani, Fulfulde, Pulaar, Pular | africa
		Soninke | africa
		Susu | africa
		Mossi = Mooré | africa
		Songhay = Songhai | africa
		Zarma | africa
		Mende | africa
		Temne | africa
		Krio | africa
		Kpelle | africa
		Vai | africa script
		*Berber = Tamazight, Amazigh | africa script?
		Kabyle | africa
		Riffian = Tarifit | africa script?
		Shilha = Tashelhit | africa script?
		Tuareg = Tamasheq | africa script?
		*Amharic | africa script
		*Somali | africa
		Oromo | africa
		Tigrinya | africa script
		Tigre | africa script
		Afar | africa
		Saho | africa script?
		Beja | africa script?
		Sidama = Sidamo | africa
		Harari | africa script?
		Nubian = Nobiin | africa script?
		Dinka | africa
		Nuer | africa
		Acholi | africa
		Lango | africa
		Luo = Dholuo | africa
		Zande = Azande | africa
		Sango | africa
		Lingala | africa
		Kongo = Kikongo | africa
		Luba = Tshiluba, Ciluba | africa
		Kinyarwanda = Rwandan | africa
		Kirundi = Rundi | africa
		Luganda = Ganda | africa
		Soga = Lusoga | africa
		Runyankole = Nkore | africa
		Kikuyu = Gikuyu | africa
		Kamba | africa
		Meru | africa
		Luhya | africa
		Kalenjin | africa
		Maasai = Masai, Maa | africa
		Turkana | africa
		Sukuma | africa
		Chagga | africa
		Haya | africa
		Makonde | africa
		Malagasy | africa
		Comorian | africa script?
		Cape Verdean Creole = Kriolu, Cape Verdean, Kabuverdianu | africa
		Mauritian Creole = Morisyen | africa
		Seychellois Creole = Seselwa | africa
		Réunion Creole | africa
		Herero | africa
		Nama = Khoekhoe, Damara | africa
		Oshiwambo = Ovambo, Ndonga, Kwanyama | africa
		Umbundu | africa
		Kimbundu | africa
		Chokwe | africa
		Hadza | africa
		Sandawe | africa

		*Navajo = Navaho, Diné | america
		*Cherokee | america script
		*Cree | america script?
		Ojibwe = Ojibwa, Ojibway, Chippewa, Anishinaabemowin | america script?
		*Inuktitut = Inuit | america script?
		Greenlandic = Kalaallisut | america
		Inupiaq | america
		Yupik = Central Yupik | america script?
		Aleut = Unangan | america script?
		Tlingit | america
		Haida | america
		*Mohawk | america
		Oneida | america
		Seneca | america
		Onondaga | america
		Cayuga | america
		Tuscarora | america dead?
		Choctaw | america
		Chickasaw | america
		Creek = Muscogee, Muskogee, Mvskoke | america
		*Sioux = Lakota, Dakota | america
		*Apache = Western Apache | america
		Hopi | america
		Zuni | america
		Comanche | america
		Shoshone = Shoshoni | america
		Ute | america
		Paiute = Northern Paiute | america
		Blackfoot = Siksika | america
		Cheyenne | america
		Arapaho | america
		Crow | america
		Osage | america script? dead?
		Omaha = Omaha-Ponca | america
		Pawnee | america dead?
		Kiowa | america
		Mi'kmaq = Micmac | america
		Algonquin | america
		Innu = Montagnais | america
		Dene = Chipewyan | america script?
		Gwich'in | america
		Squamish | america dead?
		Nez Perce | america
		Chinook Jargon = Chinook | america? dead?
		Lenape = Delaware | america dead?
		Shawnee | america
		Potawatomi | america
		Kickapoo | america
		Seminole = Mikasuki, Miccosukee | america
		Wampanoag = Massachusett | america dead?
		Mohegan | america dead?
		Powhatan | america dead
		Beothuk | america script? dead
		Eyak | america dead
		Michif | america?
		*Nahuatl = Aztec | america
		*Maya = Mayan, Yucatec Maya, Yucatec | america script?
		K'iche' = Quiché | america
		Kaqchikel | america
		Q'eqchi' = Kekchi | america
		Mam | america
		Tzotzil | america
		Tzeltal | america
		Zapotec | america
		Mixtec | america
		Otomi | america
		Purépecha = Tarascan | america
		Totonac | america
		Mazatec | america
		Huichol | america
		Tarahumara = Rarámuri | america
		Yaqui | america
		Mixe | america
		Miskito | america
		Garifuna | america
		Guna = Kuna | america
		*Quechua = Kichwa, Quichua | america
		Aymara | america
		*Guarani | america
		Mapuche = Mapudungun | america
		Wayuu = Guajiro | america
		Shuar | america
		Asháninka | america
		Tupi = Old Tupi | america dead
		Taíno | america dead
		Arawak = Lokono | america
		Carib = Kalina | america
		Yanomami | america
		Ticuna = Tikuna | america
		Pirahã | america
		Warao | america
		Yaghan = Yahgan | america dead?
		Selk'nam = Ona | america dead?
		Haitian Creole = *Creole, Haitian, Kreyòl | america?
		*Jamaican Patois = *Patois, Jamaican Creole, Jamaican, Patwa | america?
		Papiamento = Papiamentu | america?
		Sranan Tongo = Sranan | america?
		Louisiana Creole | america?
		Antillean Creole | america?
		Belizean Creole | america?
		Gullah = Geechee | america?
		Hawaiian Pidgin = Hawaiian Creole
		Pennsylvania Dutch = Pennsylvania German | america?
		Plautdietsch = Mennonite Low German

		*Maori = Te Reo, Te Reo Māori
		*Samoan
		*Hawaiian
		*Tongan
		*Tahitian
		*Fijian
		Fiji Hindi | script?
		Rapa Nui | script?
		Cook Islands Māori = Rarotongan
		Niuean
		Tokelauan
		Tuvaluan
		Marshallese
		Chamorro
		Palauan
		Nauruan
		Gilbertese = Kiribati
		Chuukese
		Pohnpeian
		Yapese
		Rotuman
		Tok Pisin
		Hiri Motu | dead?
		Bislama
		Pijin = Solomon Islands Pijin
		Kriol = Australian Kriol
		Torres Strait Creole
		Warlpiri
		Arrernte = Aranda
		Pitjantjatjara
		Yolngu = Yolŋu Matha
		Noongar = Nyungar
		Wiradjuri | dead?
		Kaurna | dead?
		Tiwi
		Dyirbal
		Pitcairn-Norfolk = Norfuk, Pitkern
		*Esperanto
		Interlingua | dead?
		Ido | dead?
		Volapük | dead?

		*Old English = Anglo-Saxon | script? dead
		*Middle English | dead
		*Old Norse = Norse | script? dead
		Old French | dead
		Middle French | dead
		Anglo-Norman = Anglo-French | dead
		Old High German | dead
		Middle High German | dead
		Old Saxon | dead
		Old Dutch | dead
		Middle Dutch | dead
		Old Frisian | dead
		Old Irish | script? dead
		Middle Irish | dead
		Middle Welsh | dead
		Old Spanish | dead
		Old Prussian | dead
		Old Church Slavonic = Church Slavonic, Old Slavonic, Old Bulgarian | script dead
		Old East Slavic = Old Russian | script dead
		*Ancient Greek = Classical Greek, Koine Greek, Koine | script dead
		Mycenaean Greek = Mycenaean | script dead
		Gothic | script dead
		Vandalic | script? dead
		Frankish | script? dead
		Norn | dead
		Pictish | script? dead
		Cumbric | dead
		Gaulish | script? dead
		Dalmatian | dead
		Mozarabic | script? dead
		Etruscan | script? dead
		Oscan | script? dead
		Umbrian | script? dead
		Illyrian | script? dead
		Thracian | script? dead
		Dacian | script? dead
		Phrygian | script? dead
		*Ancient Egyptian = Egyptian | africa? script dead
		*Coptic | africa? script dead
		Ge'ez = Ethiopic | africa? script dead
		Meroitic | africa? script dead
		Guanche | africa? script? dead
		*Aramaic = Assyrian, Neo-Aramaic, Chaldean | script
		Syriac = Classical Syriac | script dead?
		Biblical Hebrew = Ancient Hebrew, Classical Hebrew | script dead
		Akkadian = Babylonian | script dead
		*Sumerian | script dead
		Elamite | script dead
		Hittite | script dead
		Luwian | script dead
		Hurrian | script dead
		Urartian | script dead
		Ugaritic | script dead
		Eblaite | script dead
		*Phoenician | script dead
		Punic = Carthaginian | africa? script dead
		Moabite | script dead
		Lydian | script dead
		Lycian | script dead
		Carian | script dead
		Avestan | script dead
		Old Persian | script dead
		Middle Persian = Pahlavi | script dead
		Parthian | script dead
		Bactrian | script dead
		Sogdian | script dead
		Scythian | script? dead
		Tocharian | script dead
		Pali | script? dead
		Prakrit | script dead
		Classical Chinese = Old Chinese, Literary Chinese | script dead
		Middle Chinese | script dead
		Old Japanese | script dead
		Old Turkic | script dead
		Ottoman Turkish = Ottoman | script dead
		Chagatai | script dead
		Tangut | script dead
		Khitan | script dead
		Jurchen | script dead
		Old Javanese = Kawi | script dead
		Ubykh | script? dead
		Proto-Indo-European = ~PIE | script? dead
	`,
	wrong: [
		{ say: ["Brazilian"], why: "Brazilians speak Portuguese." },
		{ say: ["Mexican", "Argentinian", "Argentine", "Cuban", "Colombian", "Peruvian", "Chilean", "Venezuelan", "Puerto Rican"], why: "Most people there speak Spanish." },
		{ say: ["Austrian"], why: "Austrians speak German." },
		{ say: ["Swiss"], why: "Switzerland speaks German, French, Italian and Romansh." },
		{ say: ["Belgian"], why: "Belgium speaks Dutch, French and German." },
		{ say: ["American", "Australian", "British", "American English", "British English"], why: "That is English." },
		{ say: ["Canadian"], why: "Canada's official languages are English and French." },
		{ say: ["Scottish"], why: "Scotland's own languages are Scots and Scottish Gaelic." },
		{ say: ["Indian"], why: "India has many languages, such as Hindi and Tamil." },
		{ say: ["Pakistani"], why: "Pakistan's national language is Urdu." },
		{ say: ["Bangladeshi"], why: "Bangladesh speaks Bengali." },
		{ say: ["Sri Lankan"], why: "Sri Lanka speaks Sinhala and Tamil." },
		{ say: ["Afghan", "Afghani"], why: "Afghanistan's main languages are Pashto and Dari." },
		{ say: ["Iranian"], why: "Iran's official language is Persian, also called Farsi." },
		{ say: ["Iraqi", "Syrian", "Lebanese", "Jordanian", "Palestinian", "Saudi", "Saudi Arabian", "Moroccan", "Algerian", "Tunisian", "Libyan", "Yemeni"], why: "The main language there is Arabic." },
		{ say: ["Israeli", "Jewish"], why: "Israel's official language is Hebrew." },
		{ say: ["Cypriot"], why: "Cyprus speaks Greek and Turkish." },
		{ say: ["Singaporean"], why: "Singapore speaks English, Malay, Mandarin and Tamil." },
		{ say: ["African"], why: "Africa has more than a thousand languages." },
		{ say: ["Nigerian"], why: "Nigeria has hundreds of languages, such as Hausa, Igbo and Yoruba." },
		{ say: ["Ethiopian"], why: "Ethiopia has many languages, such as Amharic and Oromo." },
		{ say: ["South African"], why: "South Africa has 12 official languages, such as Zulu and Afrikaans." },
		{ say: ["Kenyan"], why: "Kenya's official languages are Swahili and English." },
		{ say: ["Ghanaian"], why: "Ghana has many languages, such as Twi and Ewe." },
		{ say: ["Native American", "Aboriginal", "Sign language"], why: "There are many of those, so name one." },
		{ say: ["Germanic", "Celtic", "Slavic", "Romance", "Semitic", "Bantu", "Indo-European", "Nordic", "Scandinavian", "Turkic", "Polynesian", "Khoisan"], why: "That is a family of languages." },
		{ say: ["Roman"], why: "The Romans spoke Latin." },
		{ say: ["Inca", "Incan"], why: "The Incas spoke Quechua." },
		{ say: ["Viking"], why: "The Vikings spoke Old Norse." },
		{ say: ["Klingon", "Dothraki", "High Valyrian", "Valyrian", "Na'vi", "Elvish", "Quenya", "Sindarin", "Minionese", "Simlish", "Parseltongue"], why: "That one was made up for a story or a game." },
		{ say: ["Python", "Java", "JavaScript", "HTML", "Ruby", "Rust"], why: "That one is for computers." },
		{ say: ["Braille", "Morse code", "Morse", "Hieroglyphics", "Hieroglyphs", "Cyrillic", "Cuneiform", "Hangul", "Kanji"], why: "That is a way of writing and not a language." },
		{ say: ["Pig Latin", "Cockney", "Spanglish", "Franglais", "Slang"], why: "That is a way of talking and not a language of its own." },
	],
	filler: ["language"],
});
