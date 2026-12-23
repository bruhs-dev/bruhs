import { list } from "../list.ts";

// "france" follows Wikipedia's list of French desserts, with "?" where another country has a fair claim. "choc" is only for
// what is always or normally made with it. "cookie" counts what the British call a biscuit. "pie" counts tarts and other open pastry cases.
// Cheesecakes and the like, which Wikipedia lists as both cakes and pies, are "?" for both.
export default list({
	id: "desserts",
	one: "dessert",
	source: [
		"https://en.wikipedia.org/wiki/List_of_desserts",
		"https://en.wikipedia.org/wiki/List_of_cakes",
		"https://en.wikipedia.org/wiki/List_of_pies,_tarts_and_flans",
		"https://en.wikipedia.org/wiki/List_of_cookies",
		"https://en.wikipedia.org/wiki/List_of_French_desserts",
		"https://en.wikipedia.org/wiki/List_of_Italian_desserts_and_pastries",
	],
	checked: "2026-12-22",
	facts: {
		cake: { ask: "dessert that is a cake", miss: "That one isn't a cake." },
		pie: { ask: "dessert that is a pie or a tart", miss: "That one isn't a pie or a tart." },
		frozen: { ask: "dessert that is served frozen", miss: "That one isn't served frozen." },
		cookie: { ask: "dessert that is a cookie or a biscuit", miss: "That one isn't a cookie or a biscuit." },
		choc: { ask: "dessert with chocolate in it", miss: "That one doesn't have to have chocolate in it." },
		france: { ask: "dessert that comes from France", miss: "That one doesn't come from France." },
	},
	names: `
		99 Flake = Ninety-nine | frozen choc
		*Affogato | frozen?
		Afghan biscuit | cookie choc
		Alfajor | cookie
		Almond cake | cake
		Almond cookie = Almond biscuit | cookie
		Almond croissant | france?
		Almond jelly = Almond tofu, Annin tofu
		Almond tart | pie
		*Amaretti = Amaretti biscuit, Amaretto cookie | cookie
		Ambrosia = Ambrosia salad
		Angel Delight = Instant whip
		*Angel food cake = Angel cake | cake
		Angel wings = Chruściki, Faworki | cookie?
		*Animal cracker | cookie
		Anzac biscuit = Anzac cookie | cookie
		*Apple cake | cake
		Apple charlotte
		Apple cider donut = Cider doughnut
		Apple cobbler | pie?
		*Apple crumble = *Apple crisp
		Apple Danish
		Apple dumpling
		Apple fritter
		*Apple pie = Dutch apple pie, French apple pie | pie
		Apple pie ice cream | frozen
		Apple sauce
		*Apple strudel = *Strudel, Apfelstrudel
		*Apple tart = Tarte aux pommes, French apple tart | pie france?
		*Apple turnover | pie?
		Applesauce cake | cake
		Apricot tart | pie
		Arctic roll | cake? frozen
		Arroz con leche
		Açaí bowl = Açaí | frozen?
		Baci di dama | cookie choc
		*Baked Alaska = Bombe Alaska | cake? frozen france?
		Baked apple
		Bakewell pudding | pie?
		Bakewell tart = Cherry Bakewell | pie
		*Baklava = Baklawa
		*Banana bread = Banana loaf | cake?
		*Banana cake | cake
		*Banana cream pie | pie
		Banana fritter
		Banana ice cream = Nice cream | frozen
		Banana pancake | cake?
		*Banana pudding
		*Banana split | frozen
		Bananas Foster | frozen?
		Banoffee pie = Banoffi pie, *Banoffee | pie
		Bara brith | cake?
		Barfi = Burfi
		Basbousa = Namoura | cake
		Basque cheesecake = Burnt Basque cheesecake, San Sebastian cheesecake | cake? pie?
		Battenberg = Battenberg cake | cake
		Baumkuchen | cake
		Bavarian cream = Bavarois | france?
		Bean pie | pie
		Bear claw
		*Beignet | france?
		Berliner = Berliner doughnut
		Bibingka | cake
		Bienenstich = Bee sting cake | cake
		Bingsu = Patbingsu | frozen
		Birthday cake ice cream | frozen
		*Birthday cake | cake
		Biscoff cheesecake | cake? pie?
		*Biscotti = Cantucci, Biscotto | cookie
		*Biscuit = Bickie | cookie
		Biscuit rose de Reims = Biscuit rose | cookie france
		Bizcochito = Biscochito | cookie
		Black and white cookie | cookie cake? choc?
		Black bottom pie | pie choc
		Black bun | cake pie?
		*Black Forest cake = *Black Forest gâteau, Schwarzwälder Kirschtorte | cake choc
		Black sesame ice cream | frozen
		Blackberry cobbler | pie?
		*Blackberry pie | pie
		Blackout cake = Brooklyn blackout cake | cake choc
		*Blancmange | france?
		Blizzard = DQ Blizzard | frozen
		Blondie | cake? cookie?
		Blueberry cake | cake
		*Blueberry cheesecake | cake? pie?
		Blueberry cobbler | pie?
		*Blueberry muffin | cake?
		*Blueberry pie | pie
		Blueberry tart | pie
		Bombe = Bombe glacée | frozen france
		Bombolone = Bomboloni
		Boston cream donut = Boston cream doughnut | choc
		Boston cream pie | cake pie? choc
		Bougatsa | pie?
		Bourbon biscuit = Bourbon | cookie choc
		*Brandy snap | cookie?
		*Bread and butter pudding
		*Bread pudding
		Brigadeiro | choc
		Brioche | france
		Brookie | cookie? cake? choc
		Brown Betty = Apple brown Betty
		*Brownie = *Chocolate brownie, Fudge brownie | cake? cookie? choc
		Brownie sundae = Brownie à la mode | frozen? choc
		Bubblegum ice cream | frozen
		Bundt cake = Bundt | cake
		Butter cake | cake
		*Butter cookie = Danish butter cookie, Butter biscuit | cookie
		Butter mochi | cake?
		Butter pecan ice cream = Butter pecan | frozen
		Butter tart | pie
		Butterfly cake = Fairy cake | cake
		Buttermilk pie | pie
		Butterscotch pie | pie
		*Butterscotch pudding = Butterscotch
		Buñuelo
		*Bûche de Noël = *Yule log, Chocolate log, Chocolate Yule log | cake choc? france
		Café liégeois | frozen? france?
		Cake pop | cake
		*Cake | cake
		Calisson | france
		Candy = *Sweets, Candy bar
		*Candy apple = *Toffee apple
		Canelé = Cannelé | cake? france
		*Cannoli = Cannolo
		*Caramel = Salted caramel
		*Caramel apple
		Caramel cake | cake
		Caramel cheesecake = Salted caramel cheesecake | cake? pie?
		Caramel ice cream = Salted caramel ice cream | frozen
		Caramel popcorn = Caramel corn
		Caramel slice = *Millionaire's shortbread, Caramel shortbread | cookie? choc
		Caramel tart | pie
		*Carrot cake | cake
		Cassata | cake? frozen?
		Cassava cake | cake
		Castella | cake
		Cendol | frozen?
		Chaja | cake
		Chantilly cake | cake
		Charlotte = Charlotte russe | cake? france?
		*Cheesecake | cake? pie?
		*Chelsea bun
		*Cherries jubilee | frozen?
		Cherry cake | cake
		Cherry cheesecake | cake? pie?
		*Cherry cobbler | pie?
		Cherry ice cream = Cherry Garcia | frozen choc?
		*Cherry pie | pie
		Cherry turnover | pie?
		Chess pie | pie
		Chestnut cake = Castagnaccio | cake
		Chiffon cake | cake
		Chiffon pie | pie
		Chips Ahoy | cookie choc
		Choc ice | frozen choc
		Choc top | frozen choc
		*Chocolate = *Chocolate bar, Milk chocolate, Dark chocolate | choc
		Chocolate babka = Babka | cake? choc?
		Chocolate biscuit cake = Tiffin, Fridge cake, Refrigerator cake | cake? choc
		*Chocolate cake = Chocolate layer cake, Chocolate gâteau | cake choc
		Chocolate cheesecake | cake? pie? choc
		*Chocolate chip cookie = *Choc chip cookie, Toll House cookie, Chocolate chip | cookie choc
		Chocolate chip ice cream | frozen choc
		Chocolate chip muffin = *Chocolate muffin, Double chocolate muffin | cake? choc
		Chocolate chip pancake | cake? choc
		Chocolate concrete | choc
		Chocolate cookie = Double chocolate cookie, Double chocolate chip cookie | cookie choc
		Chocolate crackles | choc?
		Chocolate crinkle = Crinkle cookie | cookie choc?
		*Chocolate cupcake | cake choc
		Chocolate digestive | cookie choc
		Chocolate donut = Chocolate doughnut | choc
		*Chocolate fondue | choc
		*Fondue | choc?
		Chocolate fountain | choc
		Chocolate fudge brownie | cake? cookie? choc
		*Chocolate fudge cake = Fudge cake | cake choc
		*Chocolate ice cream | frozen choc
		*Chocolate lava cake = *Lava cake, *Molten lava cake, *Molten chocolate cake, Chocolate fondant, Moelleux au chocolat | cake choc france?
		*Chocolate mousse = Mousse au chocolat | choc france
		Chocolate orange cake | cake choc
		Chocolate pie = Chocolate cream pie, French silk pie, Chocolate silk pie | pie choc
		*Chocolate pudding | choc
		Chocolate roulade | cake choc
		Chocolate salami | choc
		Chocolate soufflé | choc france
		Chocolate sponge pudding | cake? choc
		Chocolate sponge | cake choc
		Chocolate sundae = *Hot fudge sundae, Chocolate fudge sundae | frozen choc
		*Chocolate tart = Chocolate torte | pie? cake? choc
		Chocolate trifle | choc
		*Chocolate truffle = *Truffle | choc france?
		*Chocolate éclair | choc france
		Chocolate-covered banana | choc frozen?
		Chocolate-covered pretzel | choc
		*Chocolate-covered strawberry = Chocolate strawberry | choc
		Chouquette = Choux bun, Choux | france
		*Christmas cake | cake
		Christmas cookie | cookie
		*Christmas pudding = *Plum pudding, Figgy pudding
		*Churro
		Cinnamon cookie | cookie
		*Cinnamon roll = *Cinnamon bun, Cinnabon, Cinnamon swirl
		Clafoutis = Clafouti, Cherry clafoutis | pie? cake? france
		Clootie dumpling
		*Cobbler | pie?
		Coconut cake | cake
		Coconut cookie | cookie
		Coconut cream pie = Coconut pie | pie
		Coconut ice
		Coconut ice cream | frozen
		Coconut macaroon = *Macaroon | cookie choc?
		Coconut pudding = Haupia
		*Coffee cake = Coffee and walnut cake | cake
		Coffee ice cream | frozen
		Compote = Fruit compote | france?
		Cookie cake = Pizookie, Skillet cookie, Cookie pie | cookie? cake? choc?
		*Cookie dough = Edible cookie dough
		*Cookie dough ice cream = Chocolate chip cookie dough ice cream | frozen choc?
		*Cookie | cookie
		*Cookies and cream = *Cookies and cream ice cream, Oreo ice cream | frozen
		Cornflake tart = Cornflake cake | pie? cake? choc?
		*Cotton candy = *Candy floss, Fairy floss
		Cozonac | cake?
		Cranachan
		Cream cake | cake
		Cream horn
		Cream pie | pie
		*Cream puff = *Profiterole, Choux à la crème | choc? france?
		Cream slice = Vanilla slice, Custard slice, Custard square
		Creamsicle = Orange creamsicle, Dreamsicle | frozen
		Crema catalana | france?
		Creme egg | choc
		Crepe cake = Mille crêpe cake | cake
		*Croissant | france?
		Cronut
		Croquembouche | france
		Crostata | pie
		Croustade | pie? france
		Cruller = French cruller
		*Crumble = *Fruit crumble, Fruit crisp
		Crème anglaise | france?
		*Crème brûlée = Burnt cream, Trinity cream | france
		*Crème caramel = *Flan, Caramel custard, Leche flan, Caramel pudding | france?
		*Crêpe = Sweet crêpe | france
		*Crêpe Suzette | france
		Cuccidati | cookie
		*Cupcake | cake
		Curd tart = Yorkshire curd tart | pie
		*Custard = Egg custard
		*Custard cream | cookie
		*Custard tart = *Egg tart, Egg custard tart, Custard pie, Hong Kong egg tart | pie
		Dacquoise | cake france
		Dame blanche | frozen choc france?
		*Danish pastry = *Danish, Cheese Danish
		Date cake = Date loaf, Date and walnut cake | cake
		Date square = Matrimonial cake | cookie? cake?
		Death by chocolate | cake? choc
		Deep-fried Mars bar | choc
		Derby pie | pie choc
		*Devil's food cake = Devil's food | cake choc
		*Digestive biscuit = *Digestive | cookie
		Ding Dong = Ho Ho, Ring Ding | cake choc
		Dippin' Dots | frozen
		Dirt cake = Dirt pudding, Dirt cup | cake? choc
		Doberge cake | cake
		Dobos torte = Dobosh torte | cake choc
		Dondurma = Turkish ice cream | frozen
		*Donut = *Doughnut
		Donut hole = Doughnut hole, Timbit, Munchkin
		Dorayaki
		Drumstick = *Cornetto | frozen choc?
		Dubai chocolate | choc
		*Dulce de leche
		Dump cake | cake
		Dundee cake | cake
		Dutch baby = Dutch baby pancake
		Eccles cake | cake? pie?
		Empire biscuit | cookie
		Eskimo pie | frozen choc
		Esterházy torte | cake
		Eton mess
		Eve's pudding
		Falooda = Faloodeh | frozen?
		Far Breton | cake? pie? france
		Fat rascal | cake?
		Fig roll = *Fig Newton, Fig bar | cookie
		Financier | cake france
		Flan pâtissier = Parisian flan | pie france
		Flapjack | cookie?
		Flapper pie | pie
		Flaugnarde | france
		Floating island = Île flottante | france
		Florentine | cookie choc?
		Flourless chocolate cake | cake choc
		Flummery
		Fondant fancy = French Fancy | cake
		Fool = Fruit fool, Gooseberry fool, Rhubarb fool, Strawberry fool
		*Fortune cookie | cookie
		Fraisier | cake france
		Frangipane tart = Frangipane | pie france?
		*French toast = Pain perdu, Eggy bread | france?
		Friand | cake
		Fried dough = Elephant ear, Beaver tail, BeaverTails
		*Fried ice cream | frozen?
		Frozen banana = Chocolate banana | frozen choc?
		Frozen custard | frozen
		*Frozen yogurt = Froyo, Frozen yoghurt | frozen
		*Fruit cake | cake
		Fruit pie | pie
		*Fruit salad = Fruit cocktail
		*Fruit tart = Tarte aux fruits | pie france?
		*Fudge = Chocolate fudge | choc?
		Fudge cookie | cookie choc
		*Fudgsicle = Fudge bar, Fudge pop | frozen choc
		Funfetti cake = Confetti cake, Rainbow cake | cake
		*Funnel cake | cake?
		Gajar halwa = Carrot halwa
		Galaktoboureko = Greek custard pie | pie?
		Galette des rois | pie? cake? france
		Galette | pie? france
		Garibaldi biscuit = Garibaldi | cookie
		*Gelato | frozen
		*German chocolate cake | cake choc
		*Ginger biscuit = *Ginger nut, *Ginger snap, Ginger cookie | cookie
		Ginger pudding
		*Gingerbread = Ginger cake, Lebkuchen | cake? cookie?
		*Gingerbread house | cookie?
		*Gingerbread man = *Gingerbread cookie, Gingerbread men | cookie
		Girl Scout cookie = Samoa, Tagalong | cookie
		*Glazed donut = Glazed doughnut, Krispy Kreme
		Gooey butter cake | cake
		*Graham cracker | cookie
		*Granita | frozen
		Grasshopper pie | pie choc?
		Grunt = Slump
		Gugelhupf = Kugelhopf | cake france?
		Gulab jamun
		*Gummy bear = Gummies, Gummy worm
		Gypsy tart | pie
		Gâteau Basque | cake? pie? france
		Gâteau Breton | cake france
		*Gâteau | cake france?
		Génoise = Genoise sponge | cake france?
		Halo-halo | frozen
		*Halva = Halwa
		Hamantash = Hamantaschen | cookie
		Hand pie = Fried pie | pie
		Hazelnut ice cream = Nocciola | frozen
		Hobnob | cookie choc?
		Hokey pokey ice cream | frozen
		Honey cake = Medovik, Russian honey cake, Lekach | cake
		Honeycomb = Cinder toffee, Hokey pokey
		*Hot cross bun
		Hot milk cake | cake
		Hotteok
		Huckleberry pie | pie
		Hummingbird cake | cake
		Ice cream bar | frozen choc?
		*Ice cream cake | cake frozen
		*Ice cream cone = Ice cream cornet | frozen
		Ice cream pie | pie frozen
		Ice cream roll = Rolled ice cream | frozen
		*Ice cream sandwich | frozen
		*Ice cream sundae = *Sundae, Caramel sundae, Strawberry sundae | frozen
		*Ice cream | frozen
		Icebox cake = Fridge pie | cake
		Icebox cookie | cookie
		Icebox pie = Lemon icebox pie | pie
		Iced biscuit = Frosted cookie, Iced cookie | cookie
		Italian ice = Water ice | frozen
		*Jaffa Cake | cake? cookie? choc
		Jalebi
		Jam roly-poly = Roly-poly
		Jam sandwich biscuit = *Jammie Dodger, Jam biscuit | cookie
		Jam tart | pie
		Japanese cheesecake = Cotton cheesecake, Soufflé cheesecake | cake
		*Jell-O = *Jelly, Gelatin
		Jelly and ice cream | frozen
		*Jelly donut = Jam doughnut, Jelly doughnut, Jam donut
		Jelly roll = *Swiss roll, Roulade | cake
		Joe Frogger | cookie
		Junket
		Jésuite | france
		Kaiserschmarrn
		Kaju katli
		Kanafeh = Knafeh, Kunafa, Künefe
		Karpatka | cake?
		*Key lime pie | pie
		Kheer = Payasam
		King cake | cake
		*Kit Kat | cookie? choc
		Kladdkaka | cake choc
		Klondike bar | frozen choc
		Knickerbocker glory | frozen
		Kolache = Kolach
		Kouign-amann | cake? france
		Koulourakia | cookie
		Kourabiedes | cookie
		Kransekake | cake
		Kringle
		Krumkake | cookie
		Kuchen | cake?
		Kulfi | frozen
		Kyiv cake = Kiev cake | cake
		Laddu = Ladoo
		Lady Baltimore cake | cake
		*Ladyfinger = Sponge finger, Savoiardi | cookie
		Lamington | cake choc
		Lane cake | cake
		Langue de chat = Cat's tongue | cookie france
		Lardy cake | cake?
		Layer cake | cake
		Leche frita
		Lemon bar = *Lemon square, Lemon slice | cookie? cake? pie?
		*Lemon cake = Lemon drizzle cake, *Lemon drizzle, Lemon loaf, Lemon pound cake | cake
		Lemon cheesecake | cake? pie?
		Lemon chess pie | pie
		Lemon cookie | cookie
		Lemon ice cream | frozen
		*Lemon meringue pie = Lemon meringue | pie
		Lemon posset = Posset
		Lemon pudding = Lemon delicious
		*Lemon sorbet | frozen
		*Lemon tart = Tarte au citron | pie france?
		Linzer cookie = Linzer biscuit | cookie
		Linzer torte | cake? pie?
		*Lollipop = Lolly, Sucker
		Lolly cake
		Loukoumades = Lokma
		Luqaimat
		Ma'amoul | cookie
		*Macaron = French macaron | cookie france
		*Madeira cake | cake
		*Madeleine | cake cookie? france
		Magic bar = Seven-layer bar | cookie? choc
		*Magnum = Magnum ice cream | frozen choc
		Makowiec = Poppy seed roll | cake?
		Malasada
		Malt loaf | cake?
		Malted milk biscuit | cookie
		Malva pudding | cake?
		Manchester tart | pie
		Mandarin orange cake | cake
		Mandelbrot | cookie
		Mango cake | cake
		Mango ice cream | frozen
		Mango pudding
		Mango sorbet | frozen
		Mango sticky rice
		Marble cake | cake choc?
		Marie biscuit = Maria cookie, Rich tea, Rich tea biscuit | cookie
		Marjolaine | cake choc? france
		Marquise au chocolat = Chocolate marquise | choc france
		Marron glacé = Candied chestnut | france?
		*Marshmallow
		Marzipan
		Matcha cake | cake
		Matcha ice cream = *Green tea ice cream | frozen
		McFlurry | frozen
		Melktert = Milk tart | pie
		Mendiant | choc france
		*Meringue = Meringue nest | cookie? france?
		Milano | cookie choc
		*Mille-feuille = *Napoleon | france
		*Mince pie = *Mincemeat pie | pie
		*Mint chocolate chip ice cream = *Mint chocolate chip, Mint choc chip, Mint ice cream | frozen choc?
		Mint chocolate cookie = Grasshopper cookie | cookie choc
		Mint slice | choc
		Mississippi mud cake = Mud cake, Chocolate mud cake | cake choc
		Mississippi mud pie = Mud pie | pie choc
		*Mochi = Daifuku
		Mochi ice cream | frozen
		Molasses cookie | cookie
		Monkey bread
		Monster cookie = Cowboy cookie | cookie choc
		Mont Blanc = Mont Blanc aux marrons | france?
		*Moon pie = Wagon Wheel, Choco pie | cookie choc?
		*Mooncake | cake?
		Moose tracks | frozen choc
		*Mousse = Strawberry mousse, Lemon mousse, Raspberry mousse | choc? france
		Mousse cake = Chocolate mousse cake | cake choc?
		*Muffin | cake?
		Nanaimo bar | choc
		Nankhatai | cookie
		Neapolitan ice cream = *Neapolitan | frozen choc
		Neenish tart | pie
		New York cheesecake | cake? pie?
		Nice biscuit | cookie
		Nilla wafer = Vanilla wafer | cookie
		*No-bake cheesecake = Fridge cheesecake | cake? pie?
		No-bake cookie | cookie choc?
		Nonnette | cake france
		*Nougat = Torrone, Turrón | france?
		Nut roll = Potica, Povitica
		Nutella crêpe = Chocolate crêpe | choc france?
		Nutter Butter | cookie
		*Oatmeal cookie = *Oatmeal raisin cookie, Oat cookie | cookie
		Oliebol
		Olive oil cake | cake
		Opera cake = Gâteau opéra | cake choc france
		Orange and polenta cake = Orange polenta cake | cake
		*Orange cake | cake
		Orange sorbet = *Orange sherbet | frozen
		Oreo cake | cake choc
		Oreo cheesecake = Cookies and cream cheesecake | cake? pie? choc
		*Oreo | cookie choc
		Othello cake | cake choc
		Paczki
		Pain au chocolat = *Chocolate croissant | choc france
		Pain d'épices | cake france
		Palmier = Palm leaf | cookie? france
		*Pancake = American pancake, Pikelet | cake?
		Pandan cake | cake
		Pandan chiffon cake | cake
		*Pandoro | cake?
		*Panettone | cake?
		Panforte | cake
		*Panna cotta
		*Parfait | frozen? france
		Paris-Brest | france
		Parkin = Yorkshire parkin | cake
		Party ring | cookie
		Pastafrola | pie
		*Pastel de nata = *Portuguese custard tart, Pastéis de nata, Portuguese egg tart, Nata | pie
		Pastiera | cake? pie
		*Pavlova | cake?
		Peach cake | cake
		Peach cobbler | pie?
		Peach crumble = Peach crisp
		Peach Melba | frozen? france?
		*Peach pie | pie
		Peaches and cream
		Peanut brittle = *Brittle
		Peanut butter bar = Buckeye | choc?
		Peanut butter blossom | cookie choc
		Peanut butter brownie | cake? cookie? choc
		*Peanut butter cookie | cookie
		Peanut butter cup = Reese's | choc
		Peanut butter fudge
		*Peanut butter ice cream | frozen
		Peanut butter pie | pie
		Peanut pie | pie
		Pear tart = Tarte Bourdaloue | pie france?
		Pecan bar | cookie?
		*Pecan pie | pie
		Pecan sandie = Pecan cookie | cookie
		Pecan tart | pie
		Penguin | cookie choc
		Peppermint bark | choc
		Peppermint patty | choc
		Persimmon pudding
		Petit Beurre | cookie france
		*Petit four | cake? france
		Pfeffernüsse = Pepernoot | cookie
		Pignolo = Pignoli cookie | cookie
		Pineapple cake | cake
		Pineapple fluff = Pineapple delight
		Pineapple tart | pie
		*Pie | pie
		*Pineapple upside-down cake = *Upside-down cake | cake
		Pinwheel cookie | cookie
		Pistachio cake | cake
		Pistachio ice cream | frozen
		Pizzelle | cookie
		Plum cake | cake
		Plum tart = Zwetschgenkuchen | pie cake?
		Poached pear = Poire belle Hélène, Pear Helene | choc? frozen? france?
		Pocky | cookie? choc?
		Poffertjes | cake?
		Poke cake | cake
		Polenta cake | cake
		Polvorón = Mantecado | cookie
		*Pop-Tart
		Popcorn = Sweet popcorn
		Poppy seed cake = Lemon poppy seed cake | cake
		*Popsicle = *Ice pop, *Ice lolly, Freeze pop, Paleta, Ice block | frozen
		Pot de crème = Petit pot au chocolat, Petit pot | choc? france
		*Pound cake | cake
		Prinsesstårta = Princess cake | cake
		*Pudding
		Puits d'amour | france
		Pumpkin bread | cake?
		*Pumpkin cake | cake
		Pumpkin cheesecake | cake? pie?
		Pumpkin cookie | cookie
		*Pumpkin pie | pie
		Pumpkin roll | cake
		Qatayef
		Quatre-quarts | cake france
		Queen cake | cake
		Queen of puddings
		Quindim
		Qurabiya = Ghorabiye, Ghoriba | cookie
		Rainbow cookie = Venetian cookie | cookie cake?
		Rainbow sherbet | frozen
		Raisin cake | cake
		Ras malai
		Rasgulla = Rosogolla
		Raspberry cheesecake | cake? pie?
		Raspberry pie | pie
		*Raspberry ripple | frozen
		Raspberry sorbet | frozen
		Raspberry tart = Tarte aux framboises | pie france?
		Red bean bun
		Red bean cake | cake
		Red bean soup
		*Red velvet cake = *Red velvet, Red velvet cupcake | cake choc?
		Religieuse | choc? france
		Rhubarb crumble = Rhubarb and custard crumble
		*Rhubarb pie | pie
		Rhubarb tart | pie
		Ricciarelli | cookie
		*Rice Krispies treat = Rice Krispie treat, Rice crispy square, Rice crispy cake, Marshmallow square
		*Rice pudding
		Ricotta cake = Ricotta pie | cake? pie?
		Rigó Jancsi | cake choc
		Riz au lait | france?
		Rock cake = Rock bun | cake? cookie?
		Rocky road ice cream | frozen choc
		*Rocky road | choc
		Rosette | cookie?
		Rugelach | cookie?
		Rum and raisin ice cream = *Rum and raisin, Rum raisin | frozen
		*Rum baba = Baba au rhum, Baba | cake france?
		Rum ball = Bourbon ball | choc?
		Rum cake | cake
		Russian tea cake = Mexican wedding cookie, Snowball cookie | cookie
		Rødgrød
		*S'more | choc
		S'mores pie | pie choc
		Sablé = French butter cookie | cookie france
		*Sachertorte | cake choc
		Sago pudding
		Saint-Honoré = St. Honoré cake, Gâteau Saint-Honoré | cake? france
		Salzburger Nockerl
		Sans rival | cake
		Saskatoon berry pie | pie
		Savarin | cake france
		*Scone = Cream scone
		Semifreddo | frozen
		Semla
		Semolina pudding = Semolina
		Sfogliatella = Sfogliatelle, Lobster tail
		Shaker lemon pie | pie
		Shaved ice = Shave ice, Hawaiian shave ice | frozen
		*Sherbet | frozen
		Shoofly pie | pie
		*Shortbread = Shortbread cookie, Shortbread biscuit, Scottish shortbread | cookie
		Shortcake | cake?
		Simnel cake | cake
		Smith Island cake | cake
		Snack cake | cake
		*Snickerdoodle | cookie
		Snickers pie | pie choc
		*Snickers | choc
		*Snow cone = Sno-ball, Snowball | frozen
		*Soft serve = *Mr. Whippy, Mr. Softee | frozen
		Sopapilla = Sopaipilla
		Sopapilla cheesecake | cake?
		*Sorbet | frozen france?
		*Soufflé | choc? france
		Spaghettieis = Spaghetti ice cream | frozen
		Speculoos = Speculaas, *Biscoff, Lotus Biscoff | cookie
		Spekkoek = Kue lapis, Lapis legit | cake?
		Spice cake | cake
		*Sponge cake = *Sponge, Sponge pudding | cake
		*Spotted dick
		Springerle | cookie
		Spritz cookie | cookie
		Spumoni | frozen choc?
		Steamed pudding = Treacle sponge, Syrup sponge, Golden syrup sponge | cake?
		Stewed fruit = Stewed apple, Stewed rhubarb
		Sticky bun
		*Sticky toffee pudding = Sticky date pudding, Sticky toffee | cake?
		*Stollen | cake?
		Stracciatella = Stracciatella ice cream | frozen choc
		*Strawberries and cream
		Strawberry cake | cake
		*Strawberry cheesecake | cake? pie?
		*Strawberry ice cream | frozen
		*Strawberry pie | pie
		Strawberry rhubarb pie | pie
		*Strawberry shortcake | cake
		*Strawberry tart = Tarte aux fraises | pie france?
		Streuselkuchen | cake
		Stroopwafel = Syrup waffle | cookie
		Struffoli
		Sufganiyah = Sufganiyot
		*Sugar cookie | cookie
		Sugar cream pie = Hoosier pie | pie
		Sugar pie | pie france?
		Summer pudding
		Superman ice cream | frozen
		Sussex pond pudding
		Sweet bun = Iced bun
		*Sweet potato pie | pie
		Syllabub
		Tahini cookie | cookie
		Taiyaki | cake?
		Tangyuan
		*Tapioca pudding = Tapioca
		*Tart = Tartlet, Tarte | pie
		Tarta de Santiago = Santiago cake | cake pie?
		Tarte aux mirabelles | pie france
		Tarte conversation | pie france
		Tarte Normande | pie france
		Tarte Tatin = Tatin | pie france
		Tarte Tropézienne | cake? pie? france
		Tartufo | frozen choc?
		Teacake | cake? cookie?
		Teiglach | cookie?
		Texas sheet cake = Sheet cake | cake choc?
		*Thin Mint | cookie choc
		Thumbprint cookie = Jam thumbprint | cookie
		Tim Tam | cookie choc
		Tipsy cake | cake
		*Tiramisu | cake? choc?
		*Toffee
		Toffee pudding
		Torta caprese = Caprese cake | cake choc
		Torta della nonna | cake? pie
		Torte | cake
		Tottenham cake | cake
		Treacle sponge pudding
		*Treacle tart | pie
		Tres leches cake = *Tres leches, Three milk cake | cake
		*Trifle = Sherry trifle
		Tuile | cookie france
		Tunis cake | cake
		Tunnock's teacake = Marshmallow teacake, Chocolate teacake | cookie? cake? choc
		*Turkish delight = Lokum
		Turnover | pie?
		Tutti frutti | frozen?
		Tuxedo cake | cake choc
		*Twinkie | cake
		Ube cake | cake
		Ube ice cream | frozen
		Vanilla cake = White cake, Yellow cake | cake
		*Vanilla cupcake | cake
		*Vanilla ice cream = *Vanilla, French vanilla ice cream | frozen
		*Vanilla pudding
		Vanillekipferl = Vanilla crescent | cookie
		*Victoria sponge = Victoria sandwich, Victoria sponge cake | cake
		Viennese whirl = Viennese biscuit | cookie
		*Viennetta | cake? frozen choc
		Vinegar pie | pie
		Vlaai | pie
		Wacky cake = Depression cake | cake choc?
		*Wafer = Pink wafer, Wafer biscuit | cookie
		*Waffle = Belgian waffle, Liège waffle
		Walnut cake | cake
		Walnut pie = Walnut tart | pie
		Watalappam
		Watergate cake | cake
		Watergate salad = Pistachio fluff
		*Wedding cake | cake
		Welsh cake = Bakestone | cake?
		White chocolate cheesecake | cake? pie? choc?
		White chocolate macadamia cookie = White chocolate chip cookie | cookie choc?
		*Whoopie pie | cake? cookie? pie? choc?
		*Yogurt = Yoghurt, Greek yogurt
		Yogurt cake | cake france?
		Yogurt parfait
		Yum yum
		*Zabaglione = Sabayon, Zabaione
		Zebra cake | cake
		Zeppole = Zeppola
		Zucchini bread = Courgette cake | cake?
		Zuccotto | cake? frozen?
		Zuppa inglese
		*Éclair = Coffee éclair | choc? france
	`,
	wrong: [
		{ say: ["Cream", "Whipped cream", "Icing", "Frosting", "Sprinkles", "Chocolate sauce", "Caramel sauce", "Hot fudge", "Nutella"], why: "That goes on a dessert." },
		{ say: ["Milkshake", "Hot chocolate", "Eggnog", "Smoothie", "Root beer float"], why: "That one is a drink." },
		{ say: ["Yorkshire pudding", "Black pudding", "Blood pudding", "White pudding"], why: "That one is savory, whatever it's called." },
		{ say: ["Shepherd's pie", "Cottage pie", "Chicken pot pie", "Pork pie", "Steak pie", "Steak and kidney pie", "Meat pie", "Quiche", "Pizza", "Fish pie"], why: "That one is savory." },
		{ say: ["Fishcake", "Crab cake", "Rice cake", "Cornbread"], why: "That one isn't a dessert." },
		{ say: ["Fruit", "Strawberry", "Berries", "Apple", "Banana"], why: "That's fruit on its own. Name a dessert made with it." },
		{ say: ["Sugar", "Honey", "Flour", "Syrup", "Maple syrup"], why: "That's an ingredient." },
		{ say: ["Ben and Jerry's", "Häagen-Dazs", "Baskin-Robbins", "Dairy Queen", "Sara Lee", "Little Debbie", "Hostess"], why: "That's a brand. Name one of its desserts." },
	],
});
