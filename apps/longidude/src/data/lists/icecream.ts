import { list } from "../list.ts";

// In: flavors sold as ice cream, gelato or frozen custard, those named for a mix included. Out: toppings, sauces, ways of
// serving it such as a sundae, and one brand's punning names, except the few everyone knows.
// "fruit" goes by the flavor, and is "?" for coconut, pumpkin and rum raisin. "nut" takes in peanuts and almonds.
// "bits" is for cookies, candy, cake or dough mixed in.
export default list({
	id: "icecream",
	one: "flavor of ice cream",
	source: [
		"https://en.wikipedia.org/wiki/List_of_ice_cream_flavors",
		"https://en.wikipedia.org/wiki/Category:Flavors_of_ice_cream",
	],
	checked: "2026-12-24",
	facts: {
		fruit: { ask: "flavor of ice cream with fruit in it", miss: "That one has no fruit in it." },
		choc: { ask: "flavor of ice cream with chocolate in it", miss: "That one has no chocolate in it." },
		nut: { ask: "flavor of ice cream with nuts in it", miss: "That one has no nuts in it." },
	},
	names: `
		*Vanilla = Plain vanilla
		*French vanilla
		*Vanilla bean
		Madagascar vanilla = Bourbon vanilla
		*Chocolate | choc
		*Dark chocolate = Bittersweet chocolate | choc
		*Milk chocolate | choc
		*White chocolate | choc
		*Double chocolate = *Triple chocolate, Death by chocolate | choc
		Belgian chocolate = Swiss chocolate, Dutch chocolate | choc
		Mexican chocolate = Spicy chocolate, Chocolate chili | choc
		*Chocolate chip = *Vanilla chocolate chip | choc
		*Chocolate chocolate chip = Double chocolate chip | choc
		*Mint chocolate chip = *Mint choc chip, *Mint chip, *Mint chocolate | choc
		*Mint = *Peppermint, Spearmint, Fresh mint
		Peppermint stick = *Candy cane
		*Chocolate fudge = *Fudge | choc
		*Chocolate fudge brownie = *Chocolate brownie, *Brownie, Fudge brownie | choc nut?
		*Fudge ripple = *Chocolate ripple, *Chocolate swirl, Vanilla fudge ripple, Fudge swirl | choc
		*Chocolate peanut butter = *Peanut butter cup, Peanut butter chocolate | choc nut
		*Chocolate hazelnut = *Nutella, Gianduja, Ferrero Rocher | choc nut
		Chocolate almond | choc nut
		Chocolate orange | choc fruit
		*Chocolate cherry | choc fruit
		Chocolate raspberry = Raspberry chocolate, Raspberry truffle | choc fruit
		*Chocolate strawberry | choc fruit
		*Chocolate banana = Banana chocolate chip | choc fruit
		Chocolate coconut | choc fruit?
		*Chocolate caramel = Caramel fudge | choc
		*Chocolate cookie dough | choc
		Chocolate malt = *Malted milk, Malt | choc?
		Chocolate marshmallow | choc
		*Chocolate cake = Chocolate mousse | choc
		*Chocolate truffle | choc
		Chocolate mint cookie = Mint Oreo, Mint cookies and cream, Grasshopper pie, Grasshopper | choc
		*Hot chocolate | choc
		*Rocky road | choc nut
		*Moose tracks | choc nut
		*Mud pie = *Mississippi mud pie, *Mississippi mud | choc
		*Neapolitan | choc fruit
		*Spumoni | choc? fruit nut
		*Tutti frutti | fruit nut?
		*Stracciatella | choc
		*Tiramisu | choc?
		*Heavenly hash | choc nut
		*S'mores | choc
		*Black Forest = Black Forest gateau | choc fruit
		*Red velvet = Red velvet cake | choc?
		Bear claw | choc nut
		*Rainbow sherbet = Rainbow | fruit
		*Superman = Blue moon
		Tiger tail = Tiger tiger | fruit
		*Cookies and cream = *Oreo, *Cookies 'n' cream | choc
		*Cookie dough = *Chocolate chip cookie dough | choc
		Sugar cookie = Sugar cookie dough, *Cookie
		Gingerbread = Ginger biscuit
		*Cookie monster = Cookie butter, *Biscoff, Speculoos | choc?
		*Birthday cake = *Cake batter, *Funfetti, *Confetti cake
		Carrot cake | nut?
		*Cheesecake = New York cheesecake
		*Strawberry cheesecake | fruit
		*Blueberry cheesecake | fruit
		Raspberry cheesecake | fruit
		Cherry cheesecake | fruit
		Lemon cheesecake | fruit
		Chocolate cheesecake | choc
		*Apple pie = Apple crumble, *Apple, Dutch apple | fruit
		*Key lime pie = *Key lime | fruit
		*Lemon meringue pie = *Lemon meringue | fruit
		*Pumpkin pie = *Pumpkin | fruit?
		*Pumpkin spice | fruit?
		*Pecan pie | nut
		Peach cobbler = Peach pie | fruit
		Blueberry pie = Blueberry cobbler, Blueberry muffin | fruit
		Blackberry cobbler | fruit
		*Cherry pie | fruit
		*Banana split = Banana pudding, Banana cream pie | fruit choc?
		*Banoffee = Banoffee pie | fruit
		*Bananas Foster | fruit
		*Chunky Monkey | fruit choc nut
		*Cherry Garcia | fruit choc
		*Phish Food | choc
		*Half Baked | choc
		*Coffee = *Espresso, *Cappuccino, *Latte
		*Mocha = Coffee chocolate chip, Mocha chip | choc
		Jamoca almond fudge = Mocha almond fudge, *Almond fudge | choc nut
		Coffee toffee
		Vietnamese coffee = Turkish coffee
		Irish coffee
		*Irish cream = *Baileys
		*Caramel = Burnt caramel
		*Salted caramel = Sea salt caramel
		*Caramel swirl = Caramel ripple
		*Toffee = *English toffee, *Toffee crunch
		*Butterscotch = Butterscotch ripple
		*Honeycomb = *Hokey pokey, Sponge toffee, Cinder toffee
		*Honey
		Honey lavender
		*Dulce de leche
		Burnt sugar = Brown sugar
		Creme brulee = Custard, *Creme caramel
		*Maple = Maple syrup
		*Maple walnut | nut
		*Butter pecan = *Pecan | nut
		Pralines and cream = *Praline, *Pralines 'n' cream | nut
		*Pistachio = Pistachio almond | nut
		*Almond = Toasted almond, Roasted almond, Burnt almond | nut
		*Almond Joy | nut choc
		*Hazelnut = Nocciola | nut
		*Walnut = Black walnut | nut
		*Peanut butter = *Peanut, Peanut brittle | nut
		Peanut butter and jelly | nut fruit
		Cashew | nut
		*Macadamia nut = *Macadamia, Macadamia brittle | nut
		*Snickers | nut choc
		*Reese's = Reese's Pieces | nut choc
		Chestnut = Marron glace | nut?
		Nut | nut
		*Coconut = Toasted coconut | fruit? nut?
		Coconut pineapple = *Pina colada | fruit
		*Strawberry | fruit
		*Strawberries and cream = Strawberry shortcake | fruit
		Strawberry banana | fruit
		*Raspberry | fruit
		*Raspberry ripple = Raspberry swirl | fruit
		Black raspberry = Black raspberry chip | fruit choc?
		White chocolate raspberry | fruit choc
		*Blueberry = Wild blueberry | fruit
		*Blackberry | fruit
		*Blackcurrant | fruit
		Boysenberry | fruit
		Huckleberry | fruit
		Gooseberry = Gooseberry fool | fruit
		Elderberry = Loganberry | fruit
		Marionberry | fruit
		Saskatoon berry | fruit
		Cranberry | fruit
		*Mixed berry = *Berry, *Forest fruit, Fruits of the forest | fruit
		*Acai | fruit
		*Cherry = *Black cherry, Amarena cherry | fruit
		*Cherry vanilla | fruit
		*Amaretto = Amaretto cherry | nut?
		*Banana | fruit
		Banana nut = Banana walnut, Banana bread | fruit nut
		*Peach = Peaches and cream | fruit
		Apricot | fruit
		Nectarine | fruit
		*Plum = Prune | fruit
		*Pear | fruit
		*Grape | fruit
		Fig | fruit
		Date | fruit
		*Mango | fruit
		*Papaya | fruit
		*Pineapple | fruit
		*Passion fruit = Maracuya | fruit
		*Guava | fruit
		*Lychee = Litchi | fruit
		*Kiwi | fruit
		*Dragon fruit = Pitaya | fruit
		Durian | fruit
		Jackfruit | fruit
		Soursop = Guanabana | fruit
		Custard apple = Cherimoya | fruit
		Lucuma | fruit
		Mangosteen | fruit
		Tamarind | fruit
		*Tropical fruit = *Tropical | fruit
		*Orange = *Orange sherbet, Blood orange, Mandarin | fruit
		*Orange creamsicle = *Creamsicle, Orange cream | fruit
		*Lemon = *Lemon sorbet, *Lemon sherbet | fruit
		*Lime = Lime sherbet | fruit
		Lemon and lime | fruit
		Grapefruit | fruit
		Yuzu | fruit
		Calamansi | fruit
		*Watermelon | fruit
		*Melon = *Cantaloupe, *Honeydew, Honeydew melon | fruit
		*Avocado | fruit?
		Rhubarb | fruit?
		*Rhubarb and custard = Strawberry rhubarb, Rhubarb crumble | fruit?
		Cucumber
		Pomegranate | fruit
		Fruit = *Fruit salad, Tutti-fruity | fruit
		*Rum raisin = *Rum and raisin, *Raisin, Malaga | fruit?
		Rum
		*Eggnog
		Whiskey = Whisky, Bourbon
		Champagne = Prosecco
		Beer = Guinness, Stout
		Red wine = Wine | fruit?
		Margarita | fruit?
		*Root beer = Root beer float
		Cola = Coca-Cola, Coke
		Dr Pepper
		*Green tea = *Matcha
		*Earl Grey = Black tea, *Tea
		*Thai tea = *Bubble tea, *Milk tea
		*Chai = Chai tea, Masala chai
		*Taro
		*Ube = Purple yam
		*Red bean = Azuki bean, Azuki
		*Black sesame = *Sesame
		Mochi
		Hojicha
		Kinako
		Kulfi | nut?
		Malai
		Cardamom
		Saffron
		*Rose = Rose petal, *Rosewater
		Turkish delight
		Halva | nut?
		Baklava | nut
		*Lavender
		Violet = Hibiscus
		Elderflower
		*Cinnamon = *Cinnamon roll, Cinnamon bun
		*Horchata
		*Churro
		Tres leches
		Flan
		*Ginger = Stem ginger, *Ginger snap
		Nutmeg = Allspice
		*Licorice = *Liquorice, Black licorice
		Anise = Star anise
		*Bubblegum
		*Cotton candy = *Candyfloss, *Fairy floss
		*Marshmallow = Toasted marshmallow
		*M&M = *M&M's | choc
		*Smarties = Rolo | choc?
		*Kit Kat = *Twix | choc
		*Butterfinger | choc nut
		*Heath bar = Skor, Daim | choc
		Gummy bear
		Unicorn
		Rainbow cookie
		Sprinkles
		Smurf = Blue ice cream
		*Sweet cream = Fior di latte, Cream, Plain
		Milk = Hokkaido milk, Cereal milk
		Sour cream = Buttermilk
		*Yogurt = *Frozen yogurt, Greek yogurt
		Ricotta = Mascarpone, *Cream cheese
		Cheese = Goat cheese, Blue cheese
		Olive oil
		Sea salt = Salted butter
		*Bacon = Maple bacon
		*Sweet corn = Corn
		Sweet potato
		Garlic
		Basil = Strawberry basil
		Rosemary
		Sage
		Black pepper
		Chili = Chilli, Wasabi
		Tomato = Beetroot
		Squid ink = Charcoal
		Lobster = Crab
		Eucalyptus = Pine
		Tobacco
		French toast
		Waffle = Waffle cone, Pancake
		Oatmeal cookie = Oatmeal raisin
		Trifle = Sherry trifle | fruit?
		Christmas pudding = Mince pie | fruit?
		Panettone | fruit?
		Zabaglione = Zabaione
		Bounty | choc fruit?
		After Eight = *Thin mint, Girl Scout cookies | choc
		*Peach Melba | fruit
		Creme de menthe
		Teaberry | fruit
		Butter brickle
		Brown bread
		Storm = Moon mist
		Grape-Nut
		*Dubai chocolate | choc nut
		Oyster
	`,
	filler: ["flavor", "flavour", "flavored", "ice", "cream", "gelato"],
});
