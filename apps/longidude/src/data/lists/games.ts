import { list } from "../list.ts";

// Board, card, dice, tile, word, pencil and paper, party, pub and playground games. Not sports, not video games.
// "cards" is an ordinary pack: regional packs and games sold with their own cards are not in, and games played with either
// are marked "?". "board" is a printed or carved surface the game is played on: grids that stand up, boards laid out from
// tiles and boards that each player keeps are marked "?". "solo" is a game meant for one or that works for one: games with
// solo rules in some editions, and ones you could only practice alone, are marked "?".
export default list({
	id: "games",
	one: "board, card, party or playground game",
	source: [
		"https://en.wikipedia.org/wiki/List_of_board_games",
		"https://en.wikipedia.org/wiki/List_of_abstract_strategy_games",
		"https://en.wikipedia.org/wiki/List_of_card_games_by_number_of_cards",
		"https://en.wikipedia.org/wiki/List_of_solitaire_games",
		"https://en.wikipedia.org/wiki/List_of_dice_games",
		"https://en.wikipedia.org/wiki/Word_game",
		"https://en.wikipedia.org/wiki/Party_game",
		"https://en.wikipedia.org/wiki/List_of_children%27s_games",
		"https://en.wikipedia.org/wiki/Drinking_game",
	],
	checked: "2026-12-22",
	facts: {
		cards: { ask: "game played with ordinary playing cards", miss: "That one isn't played with ordinary playing cards." },
		board: { ask: "game played on a board", miss: "That one isn't played on a board." },
		dice: { ask: "game that uses dice", miss: "That one doesn't use dice." },
		none: { ask: "game that needs no equipment at all", miss: "You need something to play that one with." },
		word: { ask: "word game", miss: "That one isn't a word game." },
		solo: { ask: "game that one person can play alone", miss: "That one needs more than one player." },
	},
	filler: ["game", "games", "board", "card"],
	names: `
		*Chess | board
		*Checkers = *Draughts | board
		Chinese checkers = Chinese chequers | board
		*Backgammon | board dice
		*Go = Baduk, Weiqi | board
		*Othello = *Reversi | board
		Mancala = Kalah, Oware | board
		Shogi = Japanese chess | board
		Xiangqi = Chinese chess | board
		Janggi = Korean chess | board
		Three-dimensional chess = 3D chess | board
		Speed chess = Blitz chess, Bullet chess | board
		Bughouse chess = Bughouse | board
		Chaturanga | board
		Nine men's morris = Merels, Mill | board
		Halma | board
		Fox and geese | board
		Hnefatafl = Viking chess | board
		Senet | board dice?
		The Royal Game of Ur = Game of Ur | board dice
		Pachisi | board dice?
		*Ludo | board dice
		*Parcheesi | board dice
		*Snakes and ladders = *Chutes and Ladders | board dice?
		The Game of the Goose = Goose | board dice
		Gomoku = Five in a row | board
		Pente | board
		Hex | board
		Tak | board
		Abalone | board
		Quoridor | board
		Quarto | board
		Blokus | board solo?
		Santorini | board
		Hive
		Onitama | board
		Tsuro | board
		TwixT | board
		Pentago | board
		Crokinole | board
		Carrom = Carroms | board
		Shove ha'penny | board
		*Connect Four = *Connect 4, Four in a row | board?
		*Tic-tac-toe = *Noughts and crosses, Tick-tack-toe, Xs and Os | board?

		*Monopoly | board dice
		Monopoly Junior | board dice
		*Clue = *Cluedo | board dice
		*Risk | board dice
		*Scrabble | board word solo?
		*Trivial Pursuit | board dice
		*The Game of Life = Life | board
		*Battleship = *Battleships, Sea Battle | board?
		*Sorry! | board
		*Trouble = Frustration, Pop-O-Matic Trouble | board dice
		*Candy Land | board
		*Operation | board? solo?
		*Mouse Trap | board dice
		*Guess Who? | board?
		*Pictionary | board? dice? word?
		*Cranium | board dice word?
		*Stratego | board
		*Catan = *Settlers of Catan, The Settlers of Catan | board? dice
		*Ticket to Ride | board
		Carcassonne | board? solo?
		*Pandemic | board solo?
		Azul | board?
		Wingspan | board? dice solo?
		Terraforming Mars | board solo
		Gloomhaven | board? solo
		Scythe | board solo?
		Everdell | board solo?
		Root | board dice solo?
		Dune | board
		Dune: Imperium | board solo?
		Twilight Struggle | board dice
		Twilight Imperium | board? dice
		Axis and Allies | board dice
		Diplomacy | board
		Agricola | board solo
		Puerto Rico | board
		Power Grid | board
		Acquire | board
		Kingdomino | board? solo?
		King of Tokyo | board? dice
		Betrayal at House on the Hill = Betrayal at the House on the Hill | board? dice
		Arkham Horror | board dice solo
		Eldritch Horror | board dice solo
		Mansions of Madness | board? dice? solo?
		Spirit Island | board solo
		Forbidden Island | board? solo?
		Forbidden Desert | board? solo?
		Zombicide | board dice solo
		Small World | board dice
		Lords of Waterdeep | board solo?
		Cosmic Encounter | board?
		Concordia | board
		Great Western Trail | board solo?
		Brass: Birmingham = Brass | board
		Terra Mystica | board solo?
		Ark Nova | board solo
		Cascadia | board? solo
		Harmonies | board? solo
		Calico | board? solo
		Patchwork | board
		Sagrada | board? dice solo
		Heat: Pedal to the Metal = Heat | board solo?
		Camel Up | board dice
		Formula D | board dice
		Talisman | board dice
		HeroQuest | board dice
		Mage Knight | board dice solo
		Nemesis | board dice solo
		Friday | board? solo
		Shadows over Camelot | board dice
		*Scotland Yard | board
		Survive! = Escape from Atlantis, Survive: Escape from Atlantis | board dice?
		Fireball Island | board dice?
		Labyrinth | board
		Ricochet Robots | board solo?
		RoboRally | board
		Downforce | board
		Photosynthesis | board solo?
		Parks | board solo?
		Splendor | board? solo?
		Sequence | board cards?
		Rummoli = Tripoley, Michigan rummy | board? cards
		Totopoly | board dice
		Go for Broke | board dice?
		Pay Day | board dice
		Careers | board dice
		Hotel = Hotels, Hotel Tycoon | board dice
		Mall Madness | board
		Dream Phone | board
		Girl Talk | board?
		Mystery Date | board dice
		13 Dead End Drive | board dice
		Buccaneer | board
		Escape from Colditz = Colditz | board dice
		Aggravation | board dice
		Wahoo | board dice
		Uncle Wiggily | board
		Hi Ho! Cherry-O | board?
		Shut the Box | board? dice solo
		*Mastermind | board
		Rummikub
		*Mahjong = Mah-jongg | solo?
		*Dominoes | solo?
		Mexican train = Mexican train dominoes
		Triominoes = Tri-Ominos
		Qwirkle
		Upwords | board word
		*Boggle | dice word solo?
		*Bananagrams | word solo?
		Quiddler | word solo?
		Lexicon | word
		*Scattergories | dice word
		*Balderdash = Fictionary, The Dictionary Game | board? dice? word
		Articulate! | board word
		*Taboo | word dice?
		*Catch Phrase | word
		Outburst | word?
		*Codenames | word solo?
		Decrypto | word
		Just One | word
		Wavelength | board? word?
		Mad Gab | word
		*Password | word
		*Mad Libs | word solo?
		Buzzword | word
		Letter Jam | word
		Paperback | word solo?
		*Anagrams = Snatch | word solo?
		Dixit | board?
		Mysterium | board?
		Telestrations | dice?
		Wits and Wagers | board?
		Linkee
		Blockbusters | board?
		Bezzerwizzer | board
		Scene It? | board dice
		Apples to Apples | word?
		*Cards Against Humanity | word?
		What Do You Meme?
		*Jenga | solo?
		*Twister | board?
		*Hungry Hungry Hippos = *Hungry Hippos | board?
		*Buckaroo!
		*KerPlunk
		Perfection | board? solo
		Don't Break the Ice
		Don't Wake Daddy = Don't Wake Dad | board
		Crocodile Dentist | solo?
		Pop-Up Pirate = Pop-Up Pirates | solo?
		Pie Face | dice?
		Rock 'Em Sock 'Em Robots
		Crossfire | board?
		Downfall | board?
		Boop | board
		Screwball Scramble | solo
		*Simon | solo
		*Bop It | solo
		Rush Hour | board solo
		Peg solitaire = Marble solitaire | board solo
		Tiddlywinks | solo?
		*Pick-up sticks = Mikado, Spillikins, Jackstraws | solo?
		Barrel of Monkeys | solo?
		Beetle = Cootie | dice
		Ouija = Ouija board | board solo?
		Subbuteo
		Table football = Foosball
		Air hockey | board?
		Shuffleboard | board?
		Pass the Pigs = Pigmania | dice?
		*Dungeons and Dragons = ~D&D, ~DnD | dice board? solo?
		Pathfinder | dice board? solo?
		Call of Cthulhu | dice solo?
		Warhammer = Warhammer 40K | dice

		*Yahtzee | dice solo?
		Yatzy = Yacht | dice solo?
		*Craps | dice
		Farkle = Ten Thousand, Farkel | dice solo?
		Bunco | dice
		Liar's dice = Perudo, Dudo | dice
		Poker dice | dice
		Chuck-a-luck | dice
		Sic bo | dice
		Crown and Anchor | dice board?
		Hazard | dice
		Cee-lo | dice
		Ship, captain and crew = Ship captain crew | dice
		Mexico | dice
		Mia | dice
		Left Right Center = ~LCR | dice
		Qwixx | dice solo?
		Zombie Dice | dice solo?
		Can't Stop | board dice
		Rory's Story Cubes = Story Cubes | dice solo word?
		Tenzi | dice solo?
		*Roulette
		*Bingo = Tombola, Housey-housey, Lotto | board? word?
		Keno
		Two-up

		*Poker | cards
		*Texas hold 'em = Hold 'em | cards
		Omaha = Omaha hold 'em | cards
		Five-card draw = Draw poker | cards
		Five-card stud | cards
		Seven-card stud = Stud poker, Stud | cards
		*Strip poker | cards
		Three-card poker | cards
		Caribbean stud = Caribbean stud poker | cards
		Pai gow poker | cards?
		Let It Ride | cards
		Indian poker = Blind man's bluff poker | cards
		Razz | cards
		Badugi | cards
		*Blackjack = Twenty-one, Vingt-et-un | cards
		*Pontoon | cards
		Spanish 21 | cards?
		*Baccarat = Punto banco | cards
		Chemin de fer | cards
		Casino war | cards
		Red dog = Acey deucey, In-between | cards
		Faro | cards
		Brag = Three-card brag | cards
		Teen patti | cards
		*Bridge = *Contract bridge | cards
		Rubber bridge | cards
		Duplicate bridge | cards
		Auction bridge | cards
		*Whist | cards
		Knockout whist = Trumps | cards
		German whist | cards solo?
		Bid whist | cards
		Solo whist | cards
		*Hearts | cards
		Black Lady | cards
		*Spades | cards
		Euchre | cards
		Five hundred = 500 | cards
		Pinochle | cards?
		Bezique | cards?
		Piquet | cards
		Belote = Belot | cards
		Klaverjas | cards
		Klaberjass = Clobyosh | cards
		Skat | cards?
		Schafkopf | cards?
		Sheepshead | cards
		Doppelkopf | cards?
		Ecarte | cards
		Pitch = High low jack, Setback | cards
		All fours | cards
		Oh hell = Nomination whist, Up and down the river | cards
		Napoleon = Nap | cards
		Loo | cards
		Forty-fives = Twenty-five | cards
		Spoil five | cards
		Ombre | cards?
		Tarot = French tarot | cards?
		Scopa | cards?
		Briscola | cards?
		Mus | cards?
		Durak | cards
		Preference | cards
		Tarneeb | cards
		Twenty-eight | cards
		Court piece = Rang | cards
		Call break | cards
		Big two = Deuces, Big deuce | cards
		Tien len = Thirteen, Vietnamese poker | cards
		Dou dizhu = Fight the landlord | cards
		*Rummy | cards
		*Gin rummy = *Gin | cards
		Indian rummy | cards
		Rummy 500 = 500 rummy | cards
		Contract rummy = Liverpool rummy, Shanghai rummy | cards
		Continental | cards
		Kalooki = Kaluki | cards
		Conquian | cards
		Tonk | cards
		*Canasta | cards
		Samba | cards
		Hand and foot | cards
		Buraco = Burraco | cards
		*Cribbage = Crib | cards board? solo?
		Casino = Cassino | cards
		*Go fish = *Fish | cards
		*Old maid | cards?
		Donkey | cards?
		*Snap | cards
		*War | cards solo?
		*Crazy eights = Crazy 8s, Eights | cards
		Switch = Two four jacks | cards
		Mau-mau | cards
		Mao | cards
		Beggar my neighbor = Beggar my neighbour, Strip jack naked | cards solo?
		Snip snap snorem | cards
		Speed | cards
		Spit | cards
		Slapjack | cards
		Egyptian ratscrew = ~ERS | cards
		*Spoons | cards
		Pig = Pigs | cards? dice?
		Kemps | cards
		*Cheat = *Bullshit, ~BS, I doubt it | cards
		President = Scum, Asshole | cards
		Palace = Shithead | cards
		*Memory = *Concentration, Pairs, Pelmanism, Matching pairs | cards? solo?
		Golf | cards solo?
		Sevens = Fan tan, Parliament | cards
		Chase the ace = Ranter-go-round, Cuckoo | cards
		Screw your neighbor = Screw your neighbour | cards
		Thirty-one = Scat, Blitz | cards
		Newmarket | cards
		Michigan | cards
		Pope Joan | cards board?
		Spite and malice = Cat and mouse | cards
		Racing demon = Nerts, Nertz | cards
		Russian bank = Crapette | cards
		Garbage = Trash | cards
		Kings in the corner = Kings corner | cards
		Authors | cards?
		Ninety-nine | cards
		James Bond | cards
		Ride the bus | cards
		Kings = Ring of fire, King's cup, Circle of death | cards
		Fifty-two pickup = 52 pickup, 52 card pickup | cards
		Barbu | cards
		Put | cards
		*Solitaire = *Patience | cards board? solo
		*Klondike = Klondike solitaire | cards solo
		*Spider solitaire = Spider | cards solo
		*FreeCell | cards solo
		Pyramid = Pyramid solitaire | cards solo
		Tripeaks = Tripeaks solitaire | cards solo
		Golf solitaire | cards solo
		Canfield = Canfield solitaire | cards solo
		Yukon = Yukon solitaire | cards solo
		Forty Thieves = Napoleon at St Helena | cards solo
		Clock patience = Clock solitaire, Clock | cards solo
		Accordion | cards solo
		Aces up | cards solo
		Baker's dozen | cards solo
		Scorpion | cards solo
		Beleaguered castle | cards solo
		Calculation | cards solo
		La Belle Lucie | cards solo
		Miss Milligan | cards solo
		Cribbage solitaire | cards solo
		Mahjong solitaire | solo
		Eight off | cards solo
		Baker's game | cards solo
		Gaps = Montana | cards solo
		Flower garden | cards solo
		Monte Carlo | cards solo
		Bristol | cards solo
		Easthaven | cards solo
		Grandfather's clock | cards solo
		Bowling solitaire | cards solo
		Russian solitaire | cards solo
		Cruel | cards solo
		Poker squares | cards solo
		Double solitaire | cards

		*Uno
		Phase 10
		Skip-Bo
		Dos
		Flip 7
		Skyjo
		Cabo
		Dutch Blitz
		Ligretto
		Rook
		Pit
		Mille Bornes
		Set | solo?
		Dobble = Spot It!
		*Exploding Kittens
		Unstable Unicorns
		Taco Cat Goat Cheese Pizza
		Throw Throw Burrito
		Sushi Go!
		Love Letter
		Coup
		The Resistance = Resistance, Avalon
		Secret Hitler | board?
		One Night Ultimate Werewolf
		Blood on the Clocktower
		Citadels
		7 Wonders = Seven Wonders | board?
		Dominion | solo?
		Munchkin | dice
		Fluxx
		Hanabi
		Bohnanza
		Saboteur
		The Mind
		The Crew
		6 nimmt! = Take 6
		Bang!
		Boss Monster
		Race for the Galaxy | solo?
		Jaipur
		Lost Cities | board?
		Star Realms | solo?
		Tichu
		Wizard
		Five Crowns
		*Magic: The Gathering = Magic, ~MTG
		*Pokémon = Pokémon Trading Card Game, Pokémon cards, ~Pokémon TCG
		*Yu-Gi-Oh!
		Disney Lorcana = Lorcana
		KeyForge
		Android: Netrunner = Netrunner
		Sleeping Queens
		Monopoly Deal
		Happy families
		*Top Trumps
		Hanafuda = Koi-koi, Go-stop
		Karuta
		Joking Hazard
		Snake Oil | word?
		Anomia | word
		Unspeakable Words | word dice
		We're Not Really Strangers
		Escape room | solo?
		Exit: The Game | solo?
		Unlock! | solo?
		Pogs = Milk caps

		*Hangman | word
		Dots and boxes = Dots
		Sprouts
		Racetrack
		Paper football
		Consequences = Exquisite corpse | word?
		Categories = Stop, Stop the bus, Name place animal thing | word
		MASH = Mansion Apartment Shack House
		Bulls and cows
		SOS | word?
		Pencil cricket | dice?
		Paper fortune teller = Cootie catcher
		Word ladder = Doublets | word solo

		*Charades | none word?
		*I spy | none word?
		*Twenty questions = *20 questions, Animal vegetable mineral | none word?
		*Truth or dare | none
		*Never have I ever = I have never, Ten fingers | none
		*Would you rather | none
		*Two truths and a lie | none
		*Simon says | none
		*Rock paper scissors = *Paper scissors stone, Rock scissors paper, Scissors paper stone, Roshambo, Janken | none
		*Telephone = *Chinese whispers, Broken telephone, Whisper down the lane | none word?
		*Tag = *It, Tig, Tiggy, Chase | none
		*Freeze tag = *Stuck in the mud | none
		Flashlight tag = Torch tag
		TV tag | none
		Shadow tag | none
		Chain tag = Blob tag | none
		*Kiss chase = Kiss tag, Catch and kiss | none
		*Cops and robbers | none
		Cowboys and Indians | none?
		*Hide and seek = Hide and go seek | none
		*Sardines | none
		Forty forty = Block one two three, Pom pom | none
		*Kick the can
		*Capture the flag
		Manhunt | none
		Ghost in the graveyard | none
		*Duck, duck, goose = Duck duck gray duck | none
		*Red light, green light = Statues, *Grandmother's footsteps | none
		*What's the time, Mr. Wolf? = What time is it Mr. Fox | none
		*Mother may I = Captain may I, Giant steps | none
		*Follow the leader = Follow my leader | none
		*Red rover | none
		*British bulldog = Bulldog, Bullrush | none
		Sharks and minnows = Octopus | none
		*Marco Polo | none?
		*Leapfrog | none
		Crack the whip | none
		King of the hill = King of the castle | none solo?
		*The floor is lava = Lava | none? solo?
		Four corners | none
		Heads up, seven up = Heads down thumbs up, Thumbs up seven up, Seven up | none cards?
		*Ring a ring o' roses = *Ring around the rosie, Ring a ring of roses | none
		*London Bridge = London Bridge is falling down | none
		Oranges and lemons | none
		The farmer in the dell = The farmer's in his den | none
		In and out the dusty bluebells | none
		Pat-a-cake = Patty cake | none
		Peekaboo | none
		This little piggy | none
		Miss Mary Mack = Mary Mack | none
		*Thumb war = *Thumb wrestling | none
		Arm wrestling | none?
		Slaps = Red hands, Hot hands, Slapsies | none
		Mercy = Peanuts | none
		Bloody knuckles | none
		*Chopsticks | none
		Morra = Odds and evens | none
		Staring contest = Staring match, Stare-out | none
		Zip zap zop = Zip zap boing | none
		Wink murder = Murder wink | none
		Murder in the dark | none
		Sleeping lions = Dead lions | none
		The quiet game = Quiet mouse | none
		*Musical chairs
		*Musical statues = Freeze dance | none?
		Musical bumps | none?
		*Pass the parcel
		*Pin the tail on the donkey
		*Piñata
		Hot potato = Pass the potato
		*Blind man's buff = *Blind man's bluff | none?
		Hunt the thimble = Huckle buckle beanstalk
		Hot and cold | none?
		Treasure hunt | solo?
		*Scavenger hunt | solo?
		Easter egg hunt = Egg hunt | solo?
		Kim's game
		Button, button, who's got the button? = Button button
		Bobbing for apples = Apple bobbing, Dunking for apples | solo?
		The chocolate game
		Egg and spoon race
		Sack race
		*Three-legged race
		Wheelbarrow race = Wheelbarrow | none
		Egg toss
		Bean bag toss = Cornhole, Bags | solo?
		Ring toss = Hoopla | solo?
		Coconut shy | solo?
		Hook a duck = Duck pond | solo?
		Lucky dip | solo?
		Whack-a-mole | solo
		*Limbo
		*Tug of war
		Human knot | none
		Fruit basket turnover = Fruit basket, Fruit salad | none?
		Animal, animal | none
		*Spin the bottle
		*Seven minutes in heaven | none
		Kiss, marry, kill = Snog marry avoid, Marry kiss kill, ~FMK | none
		Post office = Postman's knock | none
		Suck and blow | cards?
		*Mafia = *Werewolf | none? cards?
		*Assassin = Assassins
		Murder mystery
		Celebrity heads = Who am I, Heads Up!, Headbands | none?
		Celebrities = Celebrity, The hat game, Fishbowl, Salad bowl | word?
		Botticelli | none word?
		Most likely to | none
		Paranoia | none
		Psychiatrist | none
		Truth or drink
		Questions | none word?
		*Word association | none word
		Word chain = Shiritori, Last letter | none word
		The alphabet game = Alphabet game, Alphabet | none word solo?
		Geography = Atlas | none word?
		Ghost | none word
		The minister's cat | none word
		I packed my bag = I'm going on a picnic, Grandmother's trunk, I went to market, I went to the shop | none word?
		Spelling bee | none word
		Rhyming game = Crambo | none word
		Fortunately, unfortunately | none word?
		One word story = One word at a time | none word
		Just a minute | none? word?
		Mornington Crescent | none
		Fizz buzz = Buzz, Bizz buzz | none
		The license plate game = License plate game, License plates, Number plate game | none? word? solo?
		Punch buggy = Slug bug, Punch bug, Yellow car | none?
		Padiddle | none?
		Car bingo = Road trip bingo
		Knock down ginger = Ding dong ditch, Knock and run, Knock knock ginger, Nicky nicky nine doors | none solo?
		Jinx | none
		The game = You just lost the game | none solo?
		Light as a feather, stiff as a board = Light as a feather | none
		Bloody Mary | none? solo?
		House = Playing house, Mums and dads, Mommies and daddies | none
		Doctors and nurses = Doctor | none
		Make-believe = Let's pretend | none solo
		Tickle monster | none

		*Hopscotch | solo
		*Marbles | solo?
		*Jacks = Knucklebones, Fivestones, Jackstones | solo
		*Jump rope = *Skipping, Skipping rope | solo
		Double Dutch
		Elastics = French skipping, Chinese jump rope, Chinese skipping | solo?
		*Conkers
		Cat's cradle = String figures | solo
		Hacky sack = Footbag | solo
		Hula hooping = Hula hoop | solo
		Cup and ball | solo
		Paddle ball | solo
		Stone skipping = Skimming stones, Ducks and drakes, Skipping stones | solo
		Poohsticks | solo?
		Pitching pennies = Penny up, Penny pitching | solo?
		Skully = Skelly
		*Four square = Handball
		Tetherball
		Swingball | solo?
		*Dodgeball
		*Kickball
		Wall ball = Butts up | solo?
		Monkey in the middle = *Piggy in the middle, Keep away
		*Catch
		Spud
		Seven stones = Lagori, Pittu
		Steal the bacon
		Parachute games = Parachute
		Kerby = Curb ball, Kerb ball
		Queenie
		French cricket
		Mumblety-peg = Stretch
		Water balloon fight
		Snowball fight
		Pillow fight
		Laser tag
		Gaga ball = Gaga
		Kabaddi | none
		Kho kho
		Ddakji
		Gonggi | solo
		Squid = The squid game

		*Beer pong = Beirut
		Flip cup
		Quarters
		Rage cage = Boom cup
		Beer die | dice
		Drunk Jenga
		Edward Fortyhands
		Pub quiz = Trivia, Quiz
		Pub golf
		Horseshoes = Quoits | solo?
		Skittles | solo?
		Croquet
		Lawn darts = Jarts
		Kubb
		Ladder toss = Ladder golf
		Giant Jenga
		*Crossword = *Crossword puzzle | word solo
		Word search | word solo
		*Wordle | word solo
		*Sudoku | solo
		Jotto | word
		*Jeopardy! | board?
		Wheel of Fortune | board? word
		Family Feud = Family Fortunes
		Who Wants to Be a Millionaire? = Millionaire | board?
		Deal or No Deal | board?
		The Price Is Right | board?
		Nim
		Chinese poker = Pusoy | cards
		Blackjack switch | cards
		Fanorona | board
		Bagh-chal | board
		Konane | board
		Mensch ärgere dich nicht | board dice
		Uckers | board dice
		The Castles of Burgundy = Castles of Burgundy | board dice solo?
		Viticulture | board solo?
		Lost Ruins of Arnak | board solo?
		The Quacks of Quedlinburg = Quacks of Quedlinburg, Quacks | board?
		Stone Age | board dice
		Le Havre | board solo?
		Caylus | board
		Takenoko | board? dice
		Tokaido | board
		Clank! | board solo?
		Dead of Winter | board dice
		Battlestar Galactica | board dice
		Blood Rage | board
		Blood Bowl | board dice
		War of the Ring | board dice
		Star Wars: Rebellion | board dice
		Memoir '44 | board dice
		221B Baker Street | board dice
		Sherlock Holmes: Consulting Detective | solo board?
		Scruples
		Concept | board
		Loaded Questions | board dice
		Things
		Guesstures
		Incan Gold = Diamant
		Scrabble Slam | word
		Loopin' Louie
		Ants in the Pants
		Elefun
		Gator Golf
		Pretty Pretty Princess | board
		Orchard = First Orchard | board? dice solo?
		Hedbanz
		Tumbling Monkeys | dice?
		Elbow tag | none
		Zombie tag = Infection | none
		Everybody's it | none
		Ninja | none
		Down by the banks | none
		Fuzzy duck | none
		Odds on = What are the odds | none
		Honey, I love you = Honey if you love me smile | none
		Cooties | none
		*Horse
		Dizzy bat
		Nine square
		KanJam
		Power hour
		Egg roll = Egg rolling
		Crab soccer
		Hoop and stick = Hoop rolling | solo
	`,
	wrong: [
		{ say: ["Football", "Soccer", "American football", "Basketball", "Baseball", "Softball", "Tennis", "Cricket", "Rugby", "Hockey", "Ice hockey", "Field hockey", "Volleyball", "Netball", "Badminton", "Squash", "Table tennis", "Ping-pong", "Boxing", "Wrestling", "Swimming", "Running", "Lacrosse", "Pickleball", "Bowling", "Ten-pin bowling", "Snooker", "Pool", "Billiards", "Darts", "Mini golf", "Paintball", "Crazy golf", "Bowls", "Petanque", "Boules", "Rounders", "Polo", "Water polo", "Gymnastics", "Athletics", "Archery", "Fencing", "Judo", "Karate", "Skiing", "Skateboarding", "Curling", "Surfing"], why: "That's a sport." },
		{ say: ["Minecraft", "Fortnite", "Roblox", "Tetris", "Pac-Man", "Ms. Pac-Man", "Pong", "Super Mario", "Super Mario Bros.", "Mario", "Mario Kart", "Mario Party", "Super Smash Bros.", "Smash Bros", "Zelda", "The Legend of Zelda", "Animal Crossing", "Sonic", "Sonic the Hedgehog", "Donkey Kong", "Space Invaders", "Asteroids", "Snake", "Frogger", "Galaga", "Street Fighter", "Mortal Kombat", "Tekken", "Call of Duty", "Halo", "Doom", "Grand Theft Auto", "GTA", "FIFA", "Madden", "NBA 2K", "The Sims", "SimCity", "Among Us", "Fall Guys", "Overwatch", "League of Legends", "Dota", "Valorant", "Counter-Strike", "Apex Legends", "PUBG", "World of Warcraft", "Warcraft", "StarCraft", "Hearthstone", "Skyrim", "Elden Ring", "Dark Souls", "The Witcher", "Red Dead Redemption", "God of War", "The Last of Us", "Assassin's Creed", "Portal", "Half-Life", "Stardew Valley", "Terraria", "Hades", "Hollow Knight", "Candy Crush", "Candy Crush Saga", "Angry Birds", "Flappy Bird", "Temple Run", "Subway Surfers", "Clash of Clans", "Clash Royale", "Brawl Stars", "Pokémon Go", "Bejeweled", "Minesweeper", "Wii Sports", "Guitar Hero", "Just Dance", "Rocket League", "Baldur's Gate", "Baldur's Gate 3", "Balatro", "Words with Friends", "Jackbox", "Final Fantasy", "Resident Evil", "Myst", "Lemmings", "Pinball"], why: "That one is played on a screen or a machine." },
		{ say: ["Jigsaw", "Jigsaw puzzle", "Puzzle", "Maze", "Nonogram", "Kakuro", "Rebus", "Riddle", "Tangram"], why: "That's a puzzle." },
		{ say: ["Lego", "Rubik's Cube", "Yo-yo", "Play-Doh", "Barbie", "Frisbee", "Kite", "Spinning top", "Slinky", "Etch A Sketch", "Fidget spinner", "Trampoline", "Seesaw", "Swing", "Slide", "Merry-go-round", "Climbing frame", "Jungle gym"], why: "That's a toy or something to play on, not a game with a name." },
		{ say: ["The Olympics", "Olympics", "Olympic Games", "Hunger Games", "The Hunger Games", "Game of Thrones", "Jumanji"], why: "That isn't a board, card, party or playground game." },
		{ say: ["Board game", "Card game", "Party game", "Word game", "Drinking game", "Dice game", "Dice", "Cards", "Playing cards", "Video game", "Tabletop game", "Trading card game", "Playground game", "Ball game"], why: "That's a kind of game. Name one of them." },
		{ say: ["Slot machine", "Slots", "Fruit machine", "Lottery", "Scratch card", "Raffle"], why: "That's gambling with nothing to play." },
	],
});
