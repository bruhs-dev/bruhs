import { list } from "../list.ts";

// Titans, primordial beings, the Muses and the winds count, as they do in the sources. So do demigods and mortals who
// were made gods. "roman?" marks a Greek name that Roman writers used too. "sky" is only the Sun and the Moon: a god who
// is linked with one of them but isn't mainly known for it is marked "sky?".
// The God of Judaism, Christianity and Islam is left out, as are Jesus and the Buddha. Their names are in `apart`, so
// they are never read as a slip for somebody else, such as Esus or Al-Lat.
export default list({
	id: "gods",
	one: "god or goddess",
	source: [
		"https://en.wikipedia.org/wiki/List_of_Greek_deities",
		"https://en.wikipedia.org/wiki/List_of_Roman_deities",
		"https://en.wikipedia.org/wiki/List_of_Germanic_deities",
		"https://en.wikipedia.org/wiki/List_of_Egyptian_deities",
		"https://en.wikipedia.org/wiki/List_of_Mesopotamian_deities",
		"https://en.wikipedia.org/wiki/List_of_Celtic_deities",
		"https://en.wikipedia.org/wiki/List_of_Aztec_gods_and_supernatural_beings",
		"https://en.wikipedia.org/wiki/List_of_Maya_gods_and_supernatural_beings",
		"https://en.wikipedia.org/wiki/List_of_Japanese_deities",
		"https://en.wikipedia.org/wiki/Chinese_gods_and_immortals",
		"https://en.wikipedia.org/wiki/List_of_Hindu_deities",
		"https://en.wikipedia.org/wiki/List_of_African_deities_and_mythological_figures",
		"https://en.wikipedia.org/wiki/Norse_mythology",
		"https://en.wikipedia.org/wiki/Slavic_paganism",
		"https://en.wikipedia.org/wiki/Hawaiian_religion",
		"https://en.wikipedia.org/wiki/M%C4%81ori_mythology",
		"https://en.wikipedia.org/wiki/Inca_mythology",
		"https://en.wikipedia.org/wiki/Canaanite_religion",
		"https://en.wikipedia.org/wiki/List_of_solar_deities",
		"https://en.wikipedia.org/wiki/List_of_lunar_deities",
	],
	checked: "2026-12-22",
	facts: {
		greek: { ask: "god or goddess from Greek myth", miss: "That one isn't from Greek myth." },
		roman: { ask: "god or goddess from Roman myth", miss: "That one isn't from Roman myth." },
		norse: { ask: "god or goddess from Norse myth", miss: "That one isn't from Norse myth." },
		egypt: { ask: "god or goddess from ancient Egypt", miss: "That one isn't from ancient Egypt." },
		goddess: { ask: "goddess", miss: "That one isn't a goddess." },
		sky: { ask: "god or goddess of the Sun or the Moon", miss: "That isn't a Sun or Moon deity." },
	},
	filler: ["god", "goddess", "lord", "titan"],
	apart: ["Jesus", "Jesus Christ", "Christ", "Allah", "Yahweh", "Jehovah", "Adonai", "Yah", "Elohim", "Holy Spirit", "Mary", "Virgin Mary", "Muhammad", "Mohammed", "Buddha", "Gautama Buddha", "Moses", "Abraham", "Satan", "Lucifer"],
	names: `
		*Zeus | greek
		*Hera | greek goddess
		*Poseidon | greek
		*Demeter | greek goddess
		*Athena = Athene, Pallas Athena | greek goddess
		*Apollo = Phoebus | greek roman sky
		*Artemis | greek goddess sky?
		*Ares | greek
		*Aphrodite | greek goddess
		*Hephaestus = Hephaistos | greek
		*Hermes | greek
		*Dionysus = Dionysos | greek
		*Hades | greek
		*Hestia | greek goddess
		*Persephone = Kore | greek goddess
		*Eros | greek
		*Pan | greek
		*Nike | greek goddess
		*Gaia = Gaea, Ge | greek goddess
		*Uranus = Ouranos | greek roman?
		*Cronus = *Kronos, Cronos | greek
		*Rhea | greek goddess roman?
		*Atlas | greek roman?
		*Prometheus | greek roman?
		Epimetheus | greek
		Oceanus | greek roman?
		Tethys | greek goddess
		Hyperion | greek sky?
		Theia | greek goddess sky?
		Phoebe | greek goddess sky?
		Coeus | greek
		Crius | greek
		Iapetus | greek
		Themis | greek goddess
		Mnemosyne | greek goddess
		Dione | greek goddess
		Metis | greek goddess
		Leto | greek goddess
		Asteria | greek goddess
		Astraea | greek goddess roman?
		*Helios | greek sky
		*Selene | greek goddess sky
		Eos | greek goddess sky?
		*Iris | greek goddess roman?
		Hebe | greek goddess
		*Hecate = Hekate | greek goddess roman? sky?
		*Nemesis | greek goddess roman?
		Tyche | greek goddess
		Eris | greek goddess
		*Morpheus | greek roman?
		Hypnos | greek
		*Thanatos | greek
		*Nyx | greek goddess
		Erebus | greek
		Hemera | greek goddess sky?
		Aether | greek
		*Chaos | greek goddess?
		Tartarus | greek
		Pontus | greek
		*Chronos | greek
		Aion | greek roman?
		Phanes | greek
		Ananke | greek goddess
		Harmonia | greek goddess
		Phobos | greek
		Deimos | greek
		Anteros | greek
		Himeros | greek
		Pothos | greek
		Hymen = Hymenaeus | greek roman?
		Hermaphroditus | greek roman?
		Peitho | greek goddess
		Priapus | greek roman
		Asclepius = Asklepios | greek
		Hygieia = Hygeia | greek goddess
		Panacea | greek goddess
		Enyo | greek goddess
		Eileithyia = Ilithyia | greek goddess
		Eirene = Irene | greek goddess
		Dike | greek goddess
		Eunomia | greek goddess
		*Triton | greek roman?
		Nereus | greek
		Proteus | greek roman?
		Glaucus | greek roman?
		Amphitrite | greek goddess
		Thetis | greek goddess
		*Calypso | greek goddess
		*Circe | greek goddess roman?
		*Psyche | greek goddess roman?
		Styx | greek goddess
		Achelous | greek
		Alpheus | greek
		Scamander | greek
		Maia | greek goddess roman
		Aeolus | greek roman?
		Boreas | greek
		Zephyrus = *Zephyr | greek roman?
		Notus | greek
		Eurus | greek
		*Kratos | greek
		Bia | greek goddess
		Zelus | greek
		Momus | greek
		Moros | greek
		Oizys | greek goddess
		Ate | greek goddess
		Hybris | greek goddess
		Lethe | greek goddess
		Geras | greek
		Elpis | greek goddess
		Philotes | greek goddess
		Plutus = Ploutos | greek
		Silenus | greek roman?
		Pallas | greek goddess?
		Perses | greek
		Menoetius | greek
		Heracles | greek
		*Hercules | greek roman
		Castor | greek roman
		Pollux = Polydeuces | greek roman
		Adonis | greek
		Ariadne | greek goddess? roman?
		Ganymede | greek roman?
		Leucothea = Ino | greek goddess
		Palaemon = Melicertes | greek
		Calliope | greek goddess roman?
		Clio | greek goddess roman?
		Erato | greek goddess roman?
		Euterpe | greek goddess roman?
		Melpomene | greek goddess roman?
		Polyhymnia | greek goddess roman?
		Terpsichore | greek goddess roman?
		Thalia | greek goddess roman?
		Urania | greek goddess roman?
		Aglaia | greek goddess
		Euphrosyne | greek goddess
		Clotho | greek goddess
		Lachesis | greek goddess
		Atropos | greek goddess
		Alecto | greek goddess roman?
		Megaera | greek goddess roman?
		Tisiphone | greek goddess roman?

		*Jupiter = *Jove | roman
		*Juno | roman goddess
		*Neptune | roman
		*Minerva | roman goddess
		*Mars | roman
		*Venus | roman goddess
		*Diana | roman goddess sky?
		*Vulcan | roman
		*Vesta | roman goddess
		*Mercury | roman
		*Ceres | roman goddess
		*Pluto | roman greek?
		Dis Pater = Dis | roman
		*Bacchus | roman greek?
		*Cupid = Amor | roman
		*Saturn | roman
		*Janus | roman
		Faunus | roman
		Fauna | roman goddess
		*Flora | roman goddess
		Pomona | roman goddess
		Vertumnus | roman
		Terminus | roman
		*Fortuna | roman goddess
		*Victoria | roman goddess
		*Aurora | roman goddess sky?
		*Luna | roman goddess sky
		*Sol | roman norse goddess? sky
		Sol Invictus | roman sky
		Esus
		Al-Lat | goddess
		Al-Uzza = Uzza | goddess
		Manat | goddess
		Somnus | roman
		Mors | roman goddess?
		Nox | roman goddess
		Discordia | roman goddess
		Concordia | roman goddess
		Pax | roman goddess
		Justitia = Lady Justice | roman goddess
		Juventas | roman goddess
		Proserpina = Proserpine | roman goddess
		Liber | roman
		Libera | roman goddess
		Ops | roman goddess
		Quirinus | roman
		Bellona | roman goddess
		Silvanus = Sylvanus | roman
		Lucina | roman goddess
		Carmenta | roman goddess
		Libertas | roman goddess
		Salus | roman goddess
		Spes | roman goddess
		Veritas | roman goddess
		Fides | roman goddess
		Pietas | roman goddess
		Aesculapius | roman
		Orcus | roman
		Consus | roman
		Cardea | roman goddess
		Cloacina | roman goddess
		Robigus | roman
		Trivia | roman goddess
		Latona | roman goddess
		Terra = Tellus, Terra Mater | roman goddess
		Caelus | roman
		Pales | roman goddess?
		Bona Dea | roman goddess
		Portunus | roman
		Vejovis | roman
		Summanus | roman
		Voluptas | roman goddess
		Invidia | roman goddess
		Fama | roman goddess
		Feronia | roman goddess
		Angerona | roman goddess
		Abundantia | roman goddess
		Annona | roman goddess
		Anna Perenna | roman goddess
		Mater Matuta | roman goddess
		Aquilo | roman
		Auster | roman
		Favonius | roman
		Tiberinus | roman
		Roma | roman goddess
		Cybele = Magna Mater | roman goddess greek?
		Mithras | roman sky?

		*Odin = Woden, Wotan | norse
		*Thor | norse
		*Loki | norse
		*Freya = *Freyja | norse goddess
		*Frey = Freyr | norse
		*Frigg = Frigga | norse goddess
		*Baldur = Balder, Baldr | norse
		*Tyr = Tiw | norse
		*Heimdall = Heimdal | norse
		Bragi | norse
		Idun = Idunn, Iduna | norse goddess
		Njord = Njordr | norse
		Skadi | norse goddess
		*Sif | norse goddess
		*Hel = *Hela | norse goddess
		Vidar | norse
		Vali | norse
		Ullr = Ull | norse
		Forseti | norse
		Hodr = Hod, Hoder | norse
		Hoenir | norse
		Mimir | norse
		Kvasir | norse
		Vili | norse
		Ve | norse
		Magni | norse
		Modi | norse
		Nanna | norse? goddess? sky?
		Nannar | sky
		Sigyn | norse goddess
		Aegir | norse
		Ran | norse goddess
		Nerthus | norse? goddess
		Mani | norse sky
		Nott | norse goddess
		Dagr | norse
		Jord | norse goddess
		Gefjon = Gefion | norse goddess
		Eir | norse goddess
		Fulla | norse goddess
		Gullveig | norse goddess
		Bor = Borr | norse
		Buri | norse
		Hermod | norse
		Thrud | norse goddess
		Lofn | norse goddess
		Sjofn | norse goddess
		Snotra | norse goddess
		Hlin | norse goddess
		Saga | norse goddess
		Syn | norse goddess
		Urd | norse goddess
		Verdandi | norse goddess
		Skuld | norse goddess
		Lodur | norse
		Eostre = Ostara | goddess

		*Ra = Re, Amun-Ra, Amon-Ra | egypt sky
		*Osiris | egypt
		*Isis | egypt goddess
		*Horus | egypt sky?
		*Set = *Seth | egypt
		*Anubis | egypt
		*Thoth | egypt sky?
		*Hathor | egypt goddess sky?
		*Bastet = Bast | egypt goddess sky?
		*Sekhmet | egypt goddess sky?
		*Sobek = Sebek | egypt
		Khnum | egypt
		*Ptah | egypt
		*Geb | egypt
		*Nut | egypt goddess
		Shu | egypt
		Tefnut | egypt goddess
		Atum | egypt sky?
		*Amun = Amon, Amen, Ammon | egypt sky?
		*Aten = Aton | egypt sky
		*Maat | egypt goddess
		Nephthys | egypt goddess
		Neith | egypt goddess
		Khonsu = Khons | egypt sky
		Iah | egypt sky
		Bes | egypt
		Taweret | egypt goddess
		Khepri = Khepera | egypt sky
		Min | egypt
		Montu | egypt sky?
		Serket = Selket, Serqet | egypt goddess
		Wadjet | egypt goddess
		Nekhbet | egypt goddess
		Apep = Apophis | egypt
		Ammit = Ammut | egypt goddess
		Hapi | egypt
		Heka | egypt
		Sia | egypt
		Imhotep | egypt
		Mut | egypt goddess
		Satis = Satet | egypt goddess
		Anuket = Anukis | egypt goddess
		Nefertem = Nefertum | egypt sky?
		Renenutet | egypt goddess
		Meretseger | egypt goddess
		Babi | egypt
		Wepwawet | egypt
		Seshat | egypt goddess
		Seker = Sokar | egypt
		Tatenen | egypt
		Nun = Nu | egypt
		Heqet = Heket | egypt goddess
		Heh | egypt
		Medjed | egypt
		Pakhet | egypt goddess
		Mafdet | egypt goddess
		Apis | egypt
		Imsety | egypt
		Hapy | egypt
		Duamutef | egypt
		Qebehsenuef | egypt
		Serapis | egypt greek?
		Harpocrates | egypt greek?
		Hatmehit | egypt goddess
		Anhur = Onuris | egypt
		Ihy | egypt
		Qetesh | egypt goddess
		Sopdet | egypt goddess
		Menhit | egypt goddess

		Anu | goddess?
		An
		Enlil
		Enki = Ea
		*Ishtar = *Inanna | goddess
		*Marduk
		Nabu
		Ninurta
		Nergal
		Ereshkigal | goddess
		Shamash = Utu | sky
		Sin = Suen | sky
		Ninhursag | goddess
		*Tiamat | goddess
		Apsu = Abzu
		Tammuz = Dumuzi
		Ashur = Assur
		Hadad = Adad
		Ningal | goddess
		Nisaba | goddess
		Gula | goddess
		Ninlil | goddess
		Nammu | goddess
		Ninkasi | goddess
		Ningishzida
		Kingu
		*Baal
		El
		Astarte = Ashtoreth | goddess
		Anat | goddess
		Asherah | goddess
		Mot
		Yam
		Moloch = Molech
		Dagon = Dagan
		Melqart
		Tanit | goddess
		Resheph
		Eshmun
		Shapash | goddess sky
		Yarikh | sky
		Hubal | sky?
		Teshub
		Kumarbi
		Hebat | goddess
		Ahura Mazda = Ohrmazd
		Ahriman = Angra Mainyu
		Anahita | goddess
		Mithra | roman? sky?
		Zurvan

		*The Dagda = Dagda
		*The Morrigan = Morrigan, Morrigu | goddess
		*Lugh = Lug | sky?
		*Brigid = Brigit, Brighid | goddess sky?
		Brigantia | goddess
		Danu = Dana | goddess
		*Cernunnos
		Epona | goddess roman?
		Nuada
		Ogma
		Aengus = Angus, Oengus
		Manannan mac Lir = Manannan
		Lir
		Llyr
		Badb | goddess
		Macha | goddess sky?
		Nemain | goddess
		Arawn
		Rhiannon | goddess
		Ceridwen = Cerridwen | goddess
		Bran = Bran the Blessed
		Arianrhod | goddess sky?
		Lleu Llaw Gyffes = Lleu
		Gwydion
		Blodeuwedd | goddess
		Belenus = Belenos | sky?
		Taranis
		Toutatis = Teutates
		Sulis | goddess roman? sky?
		Andraste | goddess
		Aine | goddess sky?
		Dian Cecht
		Goibniu
		Boann | goddess
		Eriu | goddess
		Banba | goddess
		The Cailleach = Cailleach | goddess
		Nodens | roman?
		Sirona | goddess

		*Quetzalcoatl
		*Tezcatlipoca | sky?
		*Huitzilopochtli | sky
		*Tlaloc
		Coatlicue | goddess
		Xipe Totec
		Mictlantecuhtli
		Mictecacihuatl | goddess
		Chalchiuhtlicue | goddess
		Tonatiuh | sky
		Xochiquetzal | goddess
		Xochipilli
		Coyolxauhqui | goddess sky
		Tlazolteotl | goddess
		Xolotl
		Ometeotl
		Centeotl = Cinteotl
		Ehecatl
		Huehueteotl
		Xiuhtecuhtli
		Tonantzin | goddess
		Mixcoatl
		Mayahuel | goddess
		Metztli | goddess? sky
		Tecciztecatl | sky
		Cihuacoatl | goddess
		Itzpapalotl | goddess
		Tepeyollotl
		Xilonen | goddess
		Yacatecuhtli
		Tlaltecuhtli | goddess?
		*Kukulkan = Kukulcan
		Itzamna
		Ixchel | goddess sky?
		Chaac = Chac, Chaak
		Ah Puch
		Kinich Ahau | sky
		Ixtab | goddess
		Ek Chuah
		Camazotz
		Huracan
		Gucumatz = Qʼuqʼumatz
		Hun Hunahpu
		Hunahpu | sky?
		Xbalanque | sky?
		Yum Kaax
		Hunab Ku
		Inti | sky
		Viracocha | sky?
		*Pachamama | goddess
		Mama Quilla = Mama Killa | goddess sky
		Mama Cocha | goddess
		Supay
		Pachacamac
		Illapa
		Atabey | goddess
		Yucahu

		*Shiva = Siva, Mahadeva
		*Vishnu = Narayana
		*Brahma
		*Ganesha = *Ganesh, Ganapati
		*Krishna
		*Rama = Ram, Ramachandra
		*Hanuman
		*Kali | goddess
		*Durga | goddess
		*Lakshmi = Laxmi | goddess
		*Saraswati | goddess
		*Parvati | goddess
		Devi = Shakti, Mahadevi | goddess
		Sita | goddess
		Radha | goddess
		Sati | goddess
		*Indra
		Agni
		Surya | sky
		Chandra | sky
		Varuna
		Vayu
		Yama
		Soma | sky?
		Rudra
		Kubera
		Kama = Kamadeva
		Kartikeya = Murugan, Skanda, Subrahmanya
		Jagannath
		Ayyappan = Ayyappa
		Venkateswara = Balaji
		Balarama
		Narasimha
		Vamana
		Varaha
		Matsya
		Kurma
		Parashurama
		Kalki
		Ushas | goddess sky?
		Aditi | goddess
		Prithvi | goddess
		Dyaus
		Ganga | goddess
		Yamuna | goddess
		Gayatri | goddess
		Annapurna | goddess
		Chamunda | goddess
		Mariamman | goddess
		Shani
		Vishwakarma = Vishvakarma
		Dhanvantari
		Mitra | sky?
		Savitr = Savitri | sky? goddess?
		Tara | goddess

		*Amaterasu | goddess sky
		*Susanoo = Susano
		Tsukuyomi | sky
		*Izanagi
		*Izanami | goddess
		*Inari | goddess?
		*Raijin
		Fujin
		Hachiman
		Ebisu
		Daikoku = Daikokuten
		Bishamonten = Bishamon
		Benzaiten = Benten | goddess
		Hotei
		Fukurokuju
		Jurojin
		Kisshoten | goddess
		Ryujin
		Ame-no-Uzume = Uzume | goddess
		Kagutsuchi
		Ninigi
		Okuninushi
		Omoikane
		Takemikazuchi
		Tenjin
		Konohanasakuya-hime = Konohanasakuya | goddess
		Watatsumi
		Enma = Emma-O
		*The Jade Emperor = Jade Emperor, Yu Huang
		*Guanyin = Kuan Yin, Quan Yin, Kannon | goddess
		*Chang'e | goddess sky
		Nuwa | goddess
		Fuxi
		Pangu
		Guan Yu = Guan Gong
		Mazu | goddess
		Nezha
		Sun Wukong = Monkey King
		Huangdi = Yellow Emperor
		Shennong
		Caishen
		Zao Jun = Kitchen God
		Queen Mother of the West = Xiwangmu | goddess
		Houtu | goddess?
		Gonggong
		Zhurong
		Lei Gong
		Erlang Shen = Erlang
		Yanluo Wang = Yanluo, Yan Wang
		Xihe | goddess sky
		Bathala
		Apolaki | sky
		Mayari | goddess sky

		*Pele | goddess
		*Maui
		Kane
		Kanaloa
		Ku
		Lono
		Hina | goddess sky
		Poliahu | goddess
		Hi'iaka | goddess
		Haumea | goddess
		Kamapua'a
		Laka | goddess
		Papa | goddess
		Wakea
		Tane = Tane Mahuta
		Tangaroa = Tagaloa
		Tawhirimatea = Tawhiri
		Ranginui = Rangi
		Papatuanuku | goddess
		Tumatauenga = Tu
		Rongo
		Hine-nui-te-po | goddess
		Ruaumoko
		Whiro
		Mahuika | goddess
		Makemake
		*Rainbow Serpent = Rainbow Snake | goddess?
		Baiame
		Bunjil

		*Anansi
		*Shango = Chango, Sango, Xango
		Oya | goddess
		Yemoja = *Yemaya, Iemanja | goddess
		*Oshun = Osun, Ochun | goddess
		Ogun = Ogoun
		Eshu = Elegua, Exu, Legba, Papa Legba
		Obatala
		Olorun = Olodumare
		Orunmila
		Oshosi = Ochosi
		Oduduwa | goddess?
		Olokun | goddess?
		Babalu Aye = Babalu
		Nyame
		Asase Ya | goddess
		Mawu | goddess sky
		Lisa | sky
		Mami Wata | goddess
		Unkulunkulu
		Ala = Ani | goddess
		Amadioha
		Damballa
		Baron Samedi

		*Perun
		Veles = Volos
		Svarog
		Chernobog = Czernobog
		Belobog
		Dazhbog = Dazbog | sky
		Stribog
		Mokosh | goddess
		Morana = Marzanna, Morena | goddess
		Lada | goddess
		Rod
		Yarilo = Jarilo
		Svetovid
		Triglav
		Perkunas
		Saule | goddess sky
		Laima | goddess
		Ukko
		Tapio
		Ahti
		Mielikki | goddess
		Ilmatar | goddess
		Tengri
		*Sedna | goddess
		Coyote
		Raven
		Kokopelli
		Spider Woman = Spider Grandmother, Grandmother Spider | goddess
		Changing Woman | goddess
		Tawa | sky
		Igaluk | sky
		Nanook = Nanuk
	`,
	wrong: [
		{ say: ["Medusa", "Minotaur", "The Minotaur", "Hydra", "Cerberus", "Pegasus", "Chimera", "Sphinx", "The Sphinx", "Griffin", "Phoenix", "Centaur", "Typhon", "Charybdis", "Scylla", "Harpy", "Siren", "Satyr", "Kraken", "Fenrir", "Fenris", "Sleipnir", "Jormungandr", "Gorgon", "Echidna"], why: "That one is a monster or a beast, not a god." },
		{ say: ["Achilles", "Odysseus", "Ulysses", "Perseus", "Theseus", "Jason", "Orpheus", "Icarus", "Daedalus", "Oedipus", "Midas", "King Midas", "Agamemnon", "Hector", "Paris", "Ajax", "Narcissus", "Sisyphus", "Tantalus", "Aeneas", "Bellerophon", "Atalanta", "Helen of Troy", "Helen", "Pandora", "Penelope", "Cassandra", "Medea", "Electra", "Antigone", "Andromeda", "Arachne", "Europa", "Leda", "Patroclus", "Eurydice"], why: "That one is a mortal in the myths, not a god." },
		{ say: ["Beowulf", "Sigurd", "Siegfried", "Ragnar Lothbrok", "Gilgamesh", "Enkidu", "Cu Chulainn", "Finn McCool", "Fionn mac Cumhaill", "King Arthur", "Merlin", "Robin Hood", "Arjuna"], why: "That one is a hero, not a god." },
		{ say: ["Cyclops", "Polyphemus", "Ymir", "Surtr", "Surt", "Angrboda", "Utgard-Loki", "Orion"], why: "That one is a giant, not a god." },
		{ say: ["Echo", "Daphne"], why: "That one is a nymph in the myths." },
		{ say: ["Valkyrie", "Brunhilde", "Brynhildr", "The Valkyries"], why: "The Valkyries are maidens who serve Odin, not goddesses." },
		{ say: ["Mount Olympus", "Olympus", "Valhalla", "Asgard", "Elysium", "Midgard", "Ragnarok", "Bifrost", "The Underworld", "Mjolnir", "Yggdrasil"], why: "That isn't a god. It's a place, a thing or an event in the myths." },
		{ say: ["Cleopatra", "Tutankhamun", "King Tut", "Ramesses", "Rameses", "Nefertiti", "Akhenaten", "Pharaoh", "Khufu"], why: "That's a ruler of Egypt. The gods there have names of their own." },
		{ say: ["Ankh", "Scarab", "Eye of Horus", "Eye of Ra", "Mummy"], why: "That's a symbol or a thing, not a god." },
		{ say: ["The Devil", "Satan", "Lucifer"], why: "That isn't a god." },
		{ say: ["Baba Yaga"], why: "Baba Yaga is a witch in folk tales." },
		{ say: ["Santa", "Santa Claus", "Father Christmas", "Mother Nature", "Father Time", "The Grim Reaper", "Jack Frost", "The Sandman", "The Tooth Fairy", "The Easter Bunny"], why: "That one is from folklore, not a god." },
		{ say: ["Thanos", "Galactus", "Te Fiti", "Te Ka", "Gorr", "Cthulhu", "Percy Jackson", "Wonder Woman"], why: "That one was made up for a book, a comic or a film." },
		{ say: ["Titans", "The Titans", "Olympians", "The Olympians", "Muses", "The Muses", "The Fates", "Fates", "The Furies", "Furies", "The Graces", "The Norns", "Aesir", "Vanir"], why: "That's a group. Name one of them." },
		{ say: ["Earth", "Greek", "Roman", "Norse", "Egyptian"], why: "That isn't a god's name." },
	],
});
