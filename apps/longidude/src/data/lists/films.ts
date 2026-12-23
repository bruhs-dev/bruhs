import { list } from "../list.ts";

// Years are of the first release. A prequel, a spin-off or a story set during the first movie is marked "sequel?", and
// so are the Pooh movies, which people string together in different ways. "oneword" goes by the title without "The".
export default list({
	id: "films",
	one: "Disney or Pixar animated movie",
	source: [
		"https://en.wikipedia.org/wiki/List_of_Walt_Disney_Animation_Studios_films",
		"https://en.wikipedia.org/wiki/List_of_Pixar_films",
		"https://en.wikipedia.org/wiki/List_of_Disney_theatrical_animated_feature_films",
		"https://en.wikipedia.org/wiki/List_of_Disney_feature-length_home_entertainment_releases",
		"https://en.wikipedia.org/wiki/Disneytoon_Studios",
		"https://en.wikipedia.org/wiki/List_of_Disney%2B_original_films",
	],
	checked: "2026-12-22",
	facts: {
		pixar: { ask: "animated movie made by Pixar", miss: "Pixar didn't make that one." },
		sequel: { ask: "Disney or Pixar animated movie that is a sequel", miss: "That one isn't a sequel." },
		early: { ask: "Disney animated movie from before 1990", miss: "That one came out in 1990 or later." },
		late: { ask: "Disney or Pixar animated movie from 2010 or later", miss: "That one came out before 2010." },
		number: { ask: "Disney or Pixar animated movie with a number in its title", miss: "That one has no number in its title." },
		oneword: { ask: "Disney or Pixar animated movie with a title of just one word", miss: "That title is more than one word." },
	},
	filler: ["disney", "disneys", "walt", "pixar", "pixars", "movie", "film", "animated"],
	names: `
		*Snow White and the Seven Dwarfs = *Snow White, Snow White and the Seven Dwarves | early number
		*Pinocchio | early oneword
		*Fantasia | early oneword
		*Dumbo | early oneword
		*Bambi | early oneword
		Saludos Amigos | early
		The Three Caballeros | early number sequel?
		Make Mine Music | early
		Fun and Fancy Free | early
		Melody Time | early
		The Adventures of Ichabod and Mr. Toad = Ichabod and Mr. Toad, The Legend of Sleepy Hollow, The Wind in the Willows | early
		*Cinderella | early oneword
		*Alice in Wonderland | early
		*Peter Pan | early
		*Lady and the Tramp | early
		*Sleeping Beauty | early
		*101 Dalmatians = *One Hundred and One Dalmatians, A Hundred and One Dalmatians | early number
		*The Sword in the Stone | early
		*The Jungle Book | early
		*The Aristocats | early oneword?
		*Robin Hood | early
		The Many Adventures of Winnie the Pooh | early
		*The Rescuers | early oneword?
		*The Fox and the Hound | early
		The Black Cauldron | early
		*The Great Mouse Detective = Basil the Great Mouse Detective | early
		*Oliver and Company = Oliver and Co | early
		*The Little Mermaid | early
		The Rescuers Down Under = Rescuers 2 | sequel number?
		*Beauty and the Beast
		*Aladdin | oneword
		*The Lion King | late?
		*Pocahontas | oneword
		*The Hunchback of Notre Dame = Hunchback
		*Hercules | oneword
		*Mulan | oneword
		*Tarzan | oneword
		Fantasia 2000 | number sequel?
		*Dinosaur | oneword
		*The Emperor's New Groove
		*Atlantis: The Lost Empire = Atlantis
		*Lilo and Stitch
		*Treasure Planet
		*Brother Bear
		Home on the Range
		*Chicken Little
		*Meet the Robinsons
		*Bolt | oneword
		*The Princess and the Frog
		*Tangled | late oneword
		*Winnie the Pooh | early? late sequel?
		*Wreck-It Ralph | late
		*Frozen | late oneword
		*Big Hero 6 = Big Hero Six | late number
		*Zootopia = *Zootropolis | late oneword
		*Moana = Vaiana | late oneword
		*Ralph Breaks the Internet = Wreck-It Ralph 2, Ralph Breaks the Internet: Wreck-It Ralph 2 | late sequel number?
		*Frozen 2 = Frozen II | late sequel number
		*Raya and the Last Dragon = Raya | late
		*Encanto | late oneword
		Strange World | late
		*Wish | late oneword
		*Moana 2 = Vaiana 2 | late sequel number
		*Zootopia 2 = Zootropolis 2 | late sequel number
		Hexed | late oneword

		*Toy Story | pixar
		*A Bug's Life | pixar
		*Toy Story 2 | pixar sequel number
		*Monsters, Inc. = Monsters Incorporated | pixar
		*Finding Nemo = Nemo | pixar
		*The Incredibles | pixar oneword?
		*Cars | pixar oneword
		*Ratatouille | pixar oneword
		*WALL-E | pixar oneword?
		*Up | pixar oneword
		*Toy Story 3 | pixar late sequel number
		*Cars 2 | pixar late sequel number
		*Brave | pixar late oneword
		*Monsters University = Monsters Inc 2 | pixar late sequel? number?
		*Inside Out | pixar late
		*The Good Dinosaur | pixar late
		*Finding Dory = Finding Nemo 2 | pixar late sequel number?
		*Cars 3 | pixar late sequel number
		*Coco | pixar late oneword
		*Incredibles 2 = The Incredibles 2 | pixar late sequel number
		*Toy Story 4 | pixar late sequel number
		*Onward | pixar late oneword
		*Soul | pixar late oneword
		*Luca | pixar late oneword
		*Turning Red | pixar late
		*Lightyear | pixar late sequel? oneword
		*Elemental | pixar late oneword
		*Inside Out 2 | pixar late sequel number
		Elio | pixar late oneword
		Hoppers | pixar late oneword
		*Toy Story 5 | pixar late sequel number

		*The Nightmare Before Christmas = Nightmare Before Christmas
		*A Goofy Movie
		James and the Giant Peach
		Frankenweenie | late oneword
		A Christmas Carol
		Mars Needs Moms | late
		Strange Magic | late
		The Wild
		Valiant | oneword
		Gnomeo and Juliet | late
		*Planes | late sequel? oneword
		Planes: Fire and Rescue = Planes 2 | late sequel number?
		The Reluctant Dragon | early
		The Brave Little Toaster | early
		Victory Through Air Power | early
		DuckTales the Movie: Treasure of the Lost Lamp = DuckTales the Movie, DuckTales, Treasure of the Lost Lamp
		Doug's 1st Movie = Doug's First Movie | number
		Recess: School's Out = Recess
		Recess Christmas: Miracle on Third Street = Recess Christmas, Miracle on Third Street | sequel? number?
		Recess: Taking the Fifth Grade = Taking the Fifth Grade | sequel? number?
		Recess: All Growed Down = All Growed Down | sequel?
		Teacher's Pet
		Mufasa: The Lion King = Mufasa | late sequel?

		*The Return of Jafar = Return of Jafar, Aladdin 2, Aladdin: The Return of Jafar | sequel number?
		Aladdin and the King of Thieves = The King of Thieves, Aladdin 3 | sequel number?
		Beauty and the Beast: The Enchanted Christmas = Enchanted Christmas, Beauty and the Beast 2 | sequel? number?
		Belle's Magical World = Beauty and the Beast: Belle's Magical World | sequel?
		Belle's Tales of Friendship | sequel?
		*Pocahontas II: Journey to a New World = Pocahontas II, Pocahontas 2, Journey to a New World | sequel number
		*The Lion King II: Simba's Pride = *The Lion King 2, The Lion King II, Simba's Pride, The Lion King 2: Simba's Pride | sequel number
		The Lion King 1½ = The Lion King 1.5, The Lion King 3, The Lion King 3: Hakuna Matata | sequel? number
		An Extremely Goofy Movie = A Goofy Movie 2 | sequel number?
		The Little Mermaid II: Return to the Sea = The Little Mermaid 2, The Little Mermaid II, Return to the Sea, The Little Mermaid 2: Return to the Sea | sequel number
		The Little Mermaid: Ariel's Beginning = Ariel's Beginning, The Little Mermaid 3 | sequel? number?
		Lady and the Tramp II: Scamp's Adventure = Lady and the Tramp 2, Lady and the Tramp II, Scamp's Adventure, Lady and the Tramp 2: Scamp's Adventure | sequel number
		Cinderella II: Dreams Come True = Cinderella 2, Cinderella II, Dreams Come True, Cinderella 2: Dreams Come True | sequel number
		Cinderella III: A Twist in Time = Cinderella 3, Cinderella III, A Twist in Time, Cinderella 3: A Twist in Time | sequel number
		The Hunchback of Notre Dame II = The Hunchback of Notre Dame 2 | sequel number
		Return to Never Land = Peter Pan 2, Peter Pan: Return to Never Land, Peter Pan 2: Return to Never Land | sequel number?
		The Jungle Book 2 | sequel number
		101 Dalmatians II: Patch's London Adventure = 101 Dalmatians 2, 101 Dalmatians II, Patch's London Adventure, 101 Dalmatians 2: Patch's London Adventure | sequel number
		Atlantis: Milo's Return = Milo's Return, Atlantis 2 | sequel number?
		Tarzan II = Tarzan 2 | sequel? number
		Tarzan and Jane | sequel
		*Mulan II = *Mulan 2 | sequel number
		Bambi II = *Bambi 2 | sequel? number
		Brother Bear 2 | sequel number
		The Fox and the Hound 2 | sequel? number
		Kronk's New Groove = The Emperor's New Groove 2, The Emperor's New Groove 2: Kronk's New Groove | sequel number?
		Stitch! The Movie | sequel?
		Lilo and Stitch 2: Stitch Has a Glitch = Lilo and Stitch 2, Stitch Has a Glitch | sequel number
		Leroy and Stitch | sequel
		Hercules: Zero to Hero = Zero to Hero | sequel? number?
		Buzz Lightyear of Star Command: The Adventure Begins = Buzz Lightyear of Star Command | pixar? sequel?
		Disney Princess Enchanted Tales: Follow Your Dreams = Enchanted Tales, Follow Your Dreams, Enchanted Tales: Follow Your Dreams | sequel?

		*The Tigger Movie | sequel?
		Piglet's Big Movie | sequel?
		Pooh's Heffalump Movie = The Heffalump Movie | sequel?
		Pooh's Heffalump Halloween Movie = The Heffalump Halloween Movie | sequel?
		Pooh's Grand Adventure: The Search for Christopher Robin = Pooh's Grand Adventure, The Search for Christopher Robin | sequel?
		Winnie the Pooh: Seasons of Giving = Seasons of Giving | sequel?
		Winnie the Pooh: A Very Merry Pooh Year = A Very Merry Pooh Year | sequel?
		Winnie the Pooh: Springtime with Roo = Springtime with Roo | sequel?
		Super Sleuth Christmas Movie = My Friends Tigger and Pooh: Super Sleuth Christmas Movie | sequel?
		Tigger and Pooh and a Musical Too | sequel?

		*Tinker Bell | sequel? oneword?
		Tinker Bell and the Lost Treasure = Tinker Bell 2 | sequel number?
		Tinker Bell and the Great Fairy Rescue = The Great Fairy Rescue, Tinker Bell 3 | late sequel number?
		Secret of the Wings = Tinker Bell: Secret of the Wings, Tinker Bell and the Secret of the Wings, Tinker Bell 4 | late sequel number?
		The Pirate Fairy = Tinker Bell and the Pirate Fairy, Tinker Bell 5 | late sequel number?
		Tinker Bell and the Legend of the NeverBeast = Legend of the NeverBeast, Tinker Bell 6 | late sequel number?

		Mickey's Once Upon a Christmas | number?
		Mickey's Twice Upon a Christmas | sequel number?
		Mickey's Magical Christmas: Snowed in at the House of Mouse = Mickey's Magical Christmas, Snowed in at the House of Mouse
		Mickey's House of Villains | sequel?
		Mickey, Donald, Goofy: The Three Musketeers = *The Three Musketeers, Mickey Donald and Goofy in The Three Musketeers | number
		Around the World with Timon and Pumbaa | sequel?
		Jungle Cubs: Born to Be Wild = Jungle Cubs | sequel?
		Gargoyles the Movie: The Heroes Awaken = Gargoyles, The Heroes Awaken, Gargoyles: The Heroes Awaken
		Mighty Ducks the Movie: The First Face-Off = The First Face-Off | sequel? number?
		Once Upon a Halloween | number?
		Kim Possible: So the Drama = So the Drama, Kim Possible | sequel?
		Kim Possible: A Sitch in Time = A Sitch in Time | sequel? number?
		The Proud Family Movie
		Phineas and Ferb the Movie: Across the 2nd Dimension = *Phineas and Ferb, Across the 2nd Dimension, Phineas and Ferb: Across the 2nd Dimension, Phineas and Ferb: Across the Second Dimension, Across the Second Dimension | late number
		Phineas and Ferb the Movie: Candace Against the Universe = Candace Against the Universe, Phineas and Ferb: Candace Against the Universe | late sequel?
		Diary of a Wimpy Kid | late
		Diary of a Wimpy Kid: Rodrick Rules = Rodrick Rules | late sequel
		Diary of a Wimpy Kid Christmas: Cabin Fever = Cabin Fever, Diary of a Wimpy Kid: Cabin Fever | late sequel
		Diary of a Wimpy Kid: The Last Straw = The Last Straw | late sequel
		Diary of a Wimpy Kid Christmas: The Getaway = Diary of a Wimpy Kid: The Getaway | late sequel
		The Ice Age Adventures of Buck Wild = Buck Wild | late sequel?
	`,
	wrong: [
		{ say: ["Shrek", "Shrek 2", "Shrek the Third", "Shrek Forever After", "Puss in Boots", "Puss in Boots: The Last Wish", "Madagascar", "Kung Fu Panda", "How to Train Your Dragon", "Trolls", "The Boss Baby", "Megamind", "Antz", "Bee Movie", "Shark Tale", "Over the Hedge", "The Prince of Egypt", "The Road to El Dorado", "Spirit", "Spirit: Stallion of the Cimarron", "Sinbad", "Sinbad: Legend of the Seven Seas", "Joseph: King of Dreams", "The Croods", "Turbo", "Home", "Bad Guys", "The Wild Robot", "Captain Underpants", "Monsters vs. Aliens", "Rise of the Guardians", "Penguins of Madagascar", "Mr. Peabody and Sherman", "Abominable", "Dog Man", "Ruby Gillman, Teenage Kraken"], why: "DreamWorks made that one." },
		{ say: ["Despicable Me", "Despicable Me 2", "Despicable Me 3", "Despicable Me 4", "Minions", "Minions: The Rise of Gru", "Sing", "Sing 2", "The Secret Life of Pets", "The Grinch", "The Lorax", "The Super Mario Bros. Movie", "Super Mario", "The Super Mario Galaxy Movie", "Migration"], why: "Illumination made that one." },
		{ say: ["Ice Age", "Ice Age: The Meltdown", "Ice Age: Dawn of the Dinosaurs", "Ice Age: Continental Drift", "Ice Age: Collision Course", "Rio", "Rio 2", "Robots", "Epic", "Horton Hears a Who", "Ferdinand", "The Peanuts Movie", "Spies in Disguise"], why: "Blue Sky Studios made that one." },
		{ say: ["Anastasia", "Bartok the Magnificent", "FernGully", "FernGully: The Last Rainforest", "The Simpsons Movie", "The Book of Life", "Fantastic Mr. Fox"], why: "That one came from Fox, before Disney bought it." },
		{ say: ["The Land Before Time", "An American Tail", "All Dogs Go to Heaven", "The Secret of NIMH", "Thumbelina", "Rock-a-Doodle", "A Troll in Central Park", "Titan A.E.", "The Pebble and the Penguin"], why: "That one is by Don Bluth, who had left Disney." },
		{ say: ["The Iron Giant", "Space Jam", "Happy Feet", "The Polar Express", "The Lego Movie", "The Lego Batman Movie", "Quest for Camelot", "Smallfoot", "Storks", "Scoob", "Corpse Bride", "Cats Don't Dance", "Legend of the Guardians"], why: "That one is from Warner Bros." },
		{ say: ["Cloudy with a Chance of Meatballs", "Hotel Transylvania", "The Emoji Movie", "Open Season", "Surf's Up", "The Mitchells vs. the Machines", "KPop Demon Hunters", "Spider-Man: Into the Spider-Verse", "Into the Spider-Verse", "Spider-Man: Across the Spider-Verse", "Across the Spider-Verse", "Spider-Verse", "Vivo", "Goat"], why: "Sony made that one." },
		{ say: ["The Bob's Burgers Movie", "Bob's Burgers"], why: "20th Century Studios made that one." },
		{ say: ["Coraline", "ParaNorman", "Kubo and the Two Strings", "The Boxtrolls", "Missing Link"], why: "Laika made that one." },
		{ say: ["Chicken Run", "Wallace and Gromit", "The Curse of the Were-Rabbit", "Flushed Away", "Shaun the Sheep", "Arthur Christmas", "Early Man"], why: "Aardman made that one." },
		{ say: ["Spirited Away", "My Neighbor Totoro", "My Neighbour Totoro", "Totoro", "Howl's Moving Castle", "Ponyo", "Princess Mononoke", "Kiki's Delivery Service", "Castle in the Sky", "Arrietty", "The Secret World of Arrietty", "The Wind Rises", "Tales from Earthsea", "The Boy and the Heron"], why: "Studio Ghibli made that one." },
		{ say: ["The Swan Princess", "Balto", "Barnyard", "Hoodwinked", "The Rugrats Movie", "Rugrats", "The SpongeBob SquarePants Movie", "SpongeBob", "Rango", "Jimmy Neutron", "Jimmy Neutron: Boy Genius", "The Adventures of Tintin", "Tom and Jerry", "Pokémon", "The Tale of Despereaux", "Klaus", "Over the Moon", "The Sea Beast", "Leo", "Paw Patrol", "Paddington", "Charlotte's Web", "Watership Down", "The Snowman", "Yellow Submarine", "The Last Unicorn", "The Pagemaster", "Flow", "Nimona", "Monster House", "The Smurfs", "Garfield", "The Garfield Movie", "Sonic the Hedgehog", "Ron's Gone Wrong"], why: "That one was made by another studio." },
		{ say: ["Mary Poppins", "Mary Poppins Returns", "Pete's Dragon", "Bedknobs and Broomsticks", "Song of the South", "So Dear to My Heart", "Enchanted", "Disenchanted", "Saving Mr. Banks", "The Lizzie McGuire Movie"], why: "That one is mostly live action." },
		{ say: ["Who Framed Roger Rabbit", "Roger Rabbit", "Chip 'n Dale: Rescue Rangers"], why: "That one puts cartoon characters into live action." },
		{ say: ["Pirates of the Caribbean", "The Curse of the Black Pearl", "Hocus Pocus", "Hocus Pocus 2", "Cruella", "Maleficent", "Maleficent: Mistress of Evil", "The Princess Diaries", "High School Musical", "Freaky Friday", "Freakier Friday", "The Parent Trap", "Honey, I Shrunk the Kids", "Descendants", "Camp Rock", "The Santa Clause", "National Treasure", "The Mighty Ducks", "Cool Runnings", "Herbie", "The Love Bug", "Old Yeller", "Swiss Family Robinson", "Treasure Island", "20,000 Leagues Under the Sea", "Haunted Mansion", "The Haunted Mansion", "Jungle Cruise", "Tron", "Flubber", "Christopher Robin", "Oz the Great and Powerful", "Homeward Bound", "Escape to Witch Mountain", "Bridge to Terabithia", "Inspector Gadget", "102 Dalmatians", "The Muppets", "Air Bud", "The Chronicles of Narnia", "Narnia", "Halloweentown", "The Cheetah Girls", "Remember the Titans"], why: "That one is live action." },
		{ say: ["Star Wars", "The Avengers", "Avengers", "Iron Man", "Black Panther", "Avatar", "Indiana Jones"], why: "Disney owns that one now, but it's live action." },
		{ say: ["Steamboat Willie", "Mickey's Christmas Carol", "Paperman", "Feast", "Piper", "Bao", "Luxo Jr.", "Geri's Game", "For the Birds", "Partly Cloudy", "Presto", "Day and Night", "La Luna", "Lava", "Frozen Fever", "Olaf's Frozen Adventure", "Get a Horse", "Inner Workings", "Once Upon a Studio", "The Three Little Pigs", "Three Little Pigs", "The Skeleton Dance", "Destino", "Lamp Life", "Sanjay's Super Team", "Tin Toy", "Knick Knack", "Boundin'", "One Man Band", "Lifted", "BURN-E", "Jack-Jack Attack", "Mater and the Ghostlight", "Prep and Landing", "Toy Story of Terror", "Toy Story That Time Forgot", "The Prince and the Pauper", "Winnie the Pooh and the Honey Tree", "Winnie the Pooh and the Blustery Day", "Mickey and the Beanstalk", "The Sorcerer's Apprentice", "Pixie Hollow Games", "Donald in Mathmagic Land"], why: "That one is a short, not a full movie." },
		{ say: ["Mickey Mouse", "Mickey Mouse Clubhouse", "Gravity Falls", "The Owl House", "Goof Troop", "TaleSpin", "Darkwing Duck", "Bluey", "The Lion Guard", "Sofia the First", "Chip and Dale", "Monsters at Work", "Baymax", "Win or Lose", "Dream Productions", "Pooh", "Piglet", "Donald Duck", "Minnie Mouse", "Simba", "Elsa", "Olaf", "Buzz Lightyear", "Woody", "Ariel", "Belle", "Jasmine"], why: "That one is a TV show or a character, not a movie." },
		{ say: ["Frozen 3", "Frozen III", "Frozen 4", "Gatto", "Incredibles 3", "The Incredibles 3", "Coco 2", "Zootopia 3", "Zootropolis 3", "Moana 3", "Ghost Market", "Clay", "Cars 4", "Finding Nemo 3", "Inside Out 3", "Toy Story 6", "Encanto 2", "Ice Age: Boiling Point"], why: "That one wasn't out when this list was made." },
	],
});
