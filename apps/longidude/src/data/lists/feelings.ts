import { list } from "../list.ts";

// In: words that finish "I feel ...", for moods, emotions and how the body feels, and the noun beside each where people
// would type it. Out: slurs, words for what somebody is like rather than how they feel, and phrases.
// Each fact is a family of feelings. A word on the edge of one is marked "?".
export default list({
	id: "feelings",
	one: "word for how someone feels",
	source: [
		"https://en.wikipedia.org/wiki/Emotion",
		"https://en.wikipedia.org/wiki/Emotion_classification",
		"https://en.wikipedia.org/wiki/Category:Emotions",
	],
	checked: "2026-12-24",
	facts: {
		happy: { ask: "word for feeling happy or excited", miss: "That one doesn't mean happy or excited." },
		sad: { ask: "word for feeling sad or let down", miss: "That one doesn't mean sad or let down." },
		angry: { ask: "word for feeling angry or annoyed", miss: "That one doesn't mean angry or annoyed." },
		scared: { ask: "word for feeling scared or worried", miss: "That one doesn't mean scared or worried." },
		body: { ask: "word for how someone's body feels", miss: "That one isn't about the body." },
	},
	names: `
		*Happy = *Happiness | happy
		*Glad = Gladness | happy
		*Joyful = *Joy, Joyous | happy
		*Cheerful = Cheery, Cheerfulness | happy
		*Merry | happy
		*Jolly = Jovial | happy
		*Jubilant = Jubilation | happy
		*Delighted = *Delight | happy
		*Ecstatic = Ecstasy | happy
		*Elated = Elation | happy
		*Euphoric = *Euphoria | happy
		*Overjoyed | happy
		*Thrilled | happy
		*Excited = *Excitement | happy
		*Blissful = *Bliss | happy
		*Pleased = *Pleasure | happy
		*Content = *Contented, Contentment | happy
		*Satisfied = *Satisfaction | happy
		*Upbeat | happy
		*Bubbly | happy
		*Giddy | happy body?
		*Gleeful = *Glee | happy
		*Perky = Peppy, Chirpy, Chipper | happy
		*Sunny | happy
		*Positive | happy?
		*Good | happy?
		*Great | happy
		*Fantastic | happy
		*Amazing | happy
		*Wonderful | happy
		*Fabulous = Marvelous, Marvellous | happy
		*Awesome | happy
		*Excellent = Superb, Splendid | happy
		*Terrific | happy
		*Fine = *Okay, ~*OK, *Alright
		*Pumped = *Stoked, Psyched, *Hyped | happy
		*Over the moon = On cloud nine | happy
		*Exhilarated = Exhilaration | happy
		*Exuberant = Exuberance, Ebullient | happy
		*Enthusiastic = *Enthusiasm | happy
		*Eager | happy?
		*Keen | happy?
		*Amused = *Amusement | happy
		*Entertained | happy
		*Playful | happy
		*Silly = Goofy | happy?
		*Festive | happy
		*Lively = Animated | happy
		*Triumphant = *Triumph, Victorious | happy
		*Proud = *Pride | happy?
		*Lucky = *Fortunate | happy?
		*Blessed | happy?
		*Grateful = *Thankful, *Gratitude, Appreciative | happy?
		*Appreciated = *Valued
		*Hopeful = *Hope | happy?
		*Optimistic = *Optimism | happy?
		*Inspired = *Inspiration | happy?
		*Motivated = *Motivation
		*Determined = *Determination, Driven, Resolute
		*Ambitious
		*Confident = *Confidence, *Self-confident
		*Brave = *Courageous, *Courage, *Bravery
		*Bold = Daring
		*Fearless
		*Strong = *Powerful, Mighty | body?
		*Invincible = Unstoppable
		*Empowered
		*Capable = Competent
		*Successful = Accomplished
		*Smug = Self-satisfied | happy?
		*Cocky = Arrogant
		*Calm = *Calmness | body?
		*Relaxed = *Relaxation | body?
		*Peaceful = *Peace, *At peace
		*Serene = *Serenity
		*Tranquil = Tranquility
		*Chilled = *Chill, *Laid-back, Mellow
		*Comfortable = *Comfy, *Cozy, *Cosy, *Comfort, Snug | body?
		*Safe = *Secure
		*Relieved = *Relief | happy?
		*Carefree
		*Free = Liberated | happy?
		*Rested = *Well rested | body
		*Refreshed | body
		*Rejuvenated = Revitalized, Reinvigorated | body
		*Energetic = *Energized, *Energised, Energy | body happy?
		*Alive | body?
		*Awake = *Wide awake, *Alert | body
		*Healthy = *Well | body
		*Fit = In shape | body
		*Focused
		*Productive
		*Busy
		*Patient
		*Loved = *Love | happy?
		*In love = *Infatuated, Smitten, Besotted | happy?
		*Loving = *Affectionate, *Affection, Tender | happy?
		*Romantic
		*Passionate = *Passion
		Horny = Aroused, Turned on, Lust, Lustful | body?
		*Flirty = Flirtatious
		Sexy
		*Attractive = *Beautiful, *Pretty, Handsome
		*Flattered | happy?
		*Admired = *Respected
		*Accepted = *Included, Belonging
		*Wanted = *Needed
		*Important = *Special
		*Friendly = *Sociable
		*Kind = *Generous
		*Caring = *Compassionate, *Compassion
		*Sympathetic = *Sympathy, *Pity | sad?
		*Empathetic = *Empathy
		*Trusting = *Trust
		*Protective
		*Sentimental | sad?
		*Nostalgic = *Nostalgia, Wistful | sad? happy?
		*Homesick = Homesickness | sad
		*Sad = *Sadness | sad
		*Unhappy = Unhappiness | sad
		*Miserable = *Misery | sad
		*Depressed = *Depression | sad
		*Down = *Low, Down in the dumps | sad
		*Blue | sad
		*Gloomy = Glum | sad
		*Melancholy = Melancholic | sad
		*Sorrowful = *Sorrow | sad
		*Mournful = *Mourning | sad
		*Heartbroken = *Heartbreak, Brokenhearted | sad
		*Devastated = Devastation | sad
		*Crushed = Gutted | sad
		*Grief = *Grieving, Grief-stricken, Bereaved | sad
		*Disappointed = *Disappointment | sad
		*Let down | sad
		*Discouraged = Disheartened, Dispirited, Demoralized | sad
		*Dejected = Downcast, Despondent, Crestfallen | sad
		*Hopeless = *Despair, Despairing | sad
		*Defeated | sad
		*Tearful = *Weepy, Teary | sad
		*Upset | sad angry?
		*Hurt = *Wounded | sad body?
		*Lonely = *Loneliness, *Alone, Lonesome | sad
		*Isolated | sad
		*Abandoned | sad
		*Rejected = *Rejection | sad
		*Left out = Excluded | sad
		*Unloved = Unwanted | sad
		*Neglected = Ignored | sad
		*Unappreciated = Underappreciated | sad angry?
		*Worthless = *Useless | sad
		*Empty = *Emptiness, Hollow | sad body?
		*Numb | sad? body
		*Pessimistic = Pessimism | sad?
		*Negative | sad?
		*Bad = *Awful, *Terrible, *Horrible, *Rotten | sad? body?
		Crappy = *Lousy, Shitty | sad? body?
		*Sorry = *Apologetic | sad?
		*Regretful = *Regret | sad
		*Remorseful = *Remorse | sad
		*Guilty = *Guilt | sad?
		*Ashamed = *Shame | sad?
		*Embarrassed = *Embarrassment
		*Humiliated = *Humiliation | sad?
		*Mortified
		*Awkward = Awkwardness
		*Self-conscious
		*Shy = *Bashful, *Timid, Shyness | scared?
		*Insecure = *Insecurity | scared?
		*Inferior = *Inadequate | sad?
		*Vulnerable = Exposed | scared?
		*Helpless = *Powerless, Helplessness | scared? sad?
		*Trapped = *Stuck | scared?
		*Desperate = *Desperation | scared? sad?
		*Broken = *Shattered | sad
		*Lost = Aimless | sad?
		*Bittersweet | sad?
		*Moody | sad? angry?
		*Emotional | sad?
		*Sensitive
		*Troubled | sad? scared?
		*Angry = *Anger | angry
		*Mad | angry
		*Furious = *Fury | angry
		*Livid | angry
		*Enraged = *Rage, Raging | angry
		*Outraged = *Outrage | angry
		*Irate | angry
		*Fuming = *Seething, Steaming | angry
		*Infuriated = Incensed | angry
		*Wrathful = *Wrath | angry
		*Hateful = *Hate, *Hatred | angry
		*Hostile = *Aggressive, Hostility | angry
		*Vengeful = *Vengeance, Vindictive | angry
		*Bitter = *Bitterness | angry
		*Resentful = *Resentment | angry
		*Annoyed = *Annoyance | angry
		*Irritated = *Irritation, *Irritable | angry
		*Frustrated = *Frustration | angry
		*Exasperated = Exasperation | angry
		*Aggravated | angry
		*Agitated = Agitation | angry scared?
		*Cross | angry
		*Grumpy = *Grouchy | angry
		*Cranky = Crotchety, Crabby | angry
		*Hangry | angry body?
		*Ticked off = Pissed off, Pissed | angry
		*Fed up | angry sad?
		*Impatient = *Impatience | angry
		*Sulky = *Sullen, Surly | angry sad?
		*Salty | angry
		*Offended = *Insulted | angry
		*Displeased = Dissatisfied, Discontent, Disgruntled | angry sad?
		*Indignant = Indignation | angry
		*Betrayed = *Betrayal | angry? sad
		*Cheated | angry
		*Used | sad? angry?
		*Jealous = *Jealousy | angry?
		*Envious = *Envy | angry?
		*Greedy
		*Spiteful = *Mean | angry
		*Contempt = Contemptuous, *Scorn | angry
		*Rebellious = Defiant | angry?
		*Stubborn | angry?
		*Defensive | angry? scared?
		*Judged = Criticized | sad?
		*Disgusted = *Disgust, *Grossed out, Repulsed, Revolted | angry?
		*Appalled = *Horrified | scared? angry?
		*Scared | scared
		*Afraid = *Fear, *Fearful | scared
		*Frightened = *Fright | scared
		*Terrified = *Terror | scared
		*Petrified | scared
		*Spooked = Startled | scared
		*Panicked = *Panic, *Panicky | scared
		*Alarmed | scared
		*Horror | scared
		*Dread | scared
		*Anxious = *Anxiety | scared
		*Nervous = *Nervousness, *Nerves | scared
		*Worried = *Worry | scared
		*Concerned = *Concern | scared
		*Uneasy = *Unease | scared
		*Apprehensive = Apprehension | scared
		*Jittery = *Jumpy, Jitters | scared body?
		*Edgy = *On edge | scared angry?
		*Tense = *Tension, Uptight | scared body?
		*Stressed = *Stress, *Stressed out | scared
		*Restless | scared? body?
		*Paranoid = *Paranoia | scared
		*Threatened = *Intimidated | scared
		*Creeped out = Freaked out | scared
		*Unsafe | scared
		*Unsettled = Perturbed, Disturbed | scared
		*Suspicious = *Suspicion, Distrustful, *Wary | scared?
		*Cautious | scared?
		*Hysterical = Frantic, Hysteria | scared
		*Overwhelmed | scared
		*Pressured = Under pressure | scared?
		*Shaken = Shaky, *Trembling | scared body?
		*Surprised = *Surprise | happy? scared?
		*Shocked = *Shock, *Stunned | scared?
		*Astonished = *Astonishment
		*Amazed = *Amazement, Astounded | happy?
		*Awe = *Awestruck, In awe, Awed | happy?
		*Speechless = Dumbfounded, Flabbergasted, Gobsmacked
		*Wonder
		*Impressed | happy?
		*Curious = *Curiosity
		*Interested = *Interest
		*Fascinated = *Intrigued, Fascination
		*Confused = *Confusion
		*Puzzled = *Baffled, Bewildered, Perplexed
		*Disoriented = Dazed | body?
		*Unsure = *Uncertain, *Doubtful, *Doubt
		*Conflicted = *Torn, Ambivalent, Ambivalence
		*Hesitant = *Reluctant | scared?
		*Indecisive
		*Skeptical = Sceptical, *Cynical
		*Distracted = Preoccupied
		*Forgetful = Absent-minded
		*Thoughtful = *Pensive, *Reflective
		*Serious
		*Creative = *Imaginative
		*Clever = *Smart, *Wise
		*Stupid = *Dumb, *Foolish
		*Certain = *Sure
		*Bored = *Boredom
		*Apathetic = *Indifferent, *Apathy, *Indifference
		*Meh = *Blah
		*Lazy = *Sluggish, Lethargic, Listless | body?
		*Unmotivated = *Uninspired
		*Detached = *Disconnected, Withdrawn | sad?
		*Neutral = *Normal
		*Weird = *Strange, *Odd, *Funny | body?
		*Crazy = *Insane
		*Wild
		*Mischievous = *Naughty, Cheeky | happy?
		*Rushed = *Hurried
		*Ready = *Prepared
		*Longing = *Yearning, *Desire | sad?
		*Craving | body?
		*Tired = *Tiredness | body
		*Exhausted = *Exhaustion | body
		*Sleepy = *Drowsy, *Sleepiness | body
		*Fatigued = *Fatigue, *Weary | body
		*Drained = *Worn out, *Burnt out, *Burned out | body
		*Knackered = *Wiped out, Pooped, *Beat | body
		*Groggy | body
		*Hungry = *Hunger, Peckish | body
		*Starving = *Famished, Ravenous | body
		*Full = *Stuffed | body
		*Bloated = Gassy | body
		*Thirsty = *Thirst, Parched | body
		*Dehydrated | body
		*Hot = *Boiling, *Sweaty | body
		*Warm | body
		*Cold = *Chilly | body
		*Freezing = Frozen | body
		*Shivery | body
		*Wet = *Damp, Soaked | body
		*Dry | body
		*Sick = *Ill, *Unwell, *Poorly | body
		*Under the weather = *Off-color, *Rough | body
		*Feverish | body
		*Nauseous = *Queasy, *Nausea, Nauseated | body
		*Seasick = *Carsick, Travel-sick | body
		*Dizzy = *Light-headed, *Faint, Woozy | body
		*Hungover | body
		Drunk = *Tipsy | body
		High = Stoned | body
		*Weak = *Feeble | body
		*Sore = *Achy, Aching | body
		*Pain = *In pain | body
		*Stiff | body
		*Itchy | body
		*Tingly | body
		*Ticklish | body
		*Clumsy | body?
		*Heavy | body
		*Jet-lagged | body
		*Uncomfortable = *Discomfort | body?
		*Old | body
		*Young = *Youthful | body
		*Dirty = *Gross, Grubby | body
		*Clean = *Fresh | body
		*Congested = Stuffy | body
		*Better | body?
		*Worse | body?
		*Zen
		*Schadenfreude | happy?
		*Zealous
		*Humble = *Modest
		*Independent
		*Loyal
		Violated
		*Vibrant | happy
		*Radiant | happy
		*Tickled pink = On top of the world | happy
		*Woeful = Forlorn | sad
		*Quiet
		Anticipation
		Exploited | angry? sad?
		Jaded
		Ennui
		Zesty | happy?
		*Accepting = *Acceptance
		*Adoring = *Adoration | happy?
		*Anguish = Anguished | sad
		Angst = Angsty | scared
		Reverent = Reverence
		Self-pity | sad
		*Spite | angry
		Malaise | sad? body?
	`,
	filler: ["feeling", "very", "really", "so"],
});
