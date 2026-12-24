import { list } from "../list.ts";

// In: words a forecast or a chat about the weather uses, for what is happening or what it's like out, and storms by kind.
// Out: instruments, seasons, single named storms, and damage such as a landslide.
// "wet" is anything that falls or leaves things wet. "wind" takes in storms that bring strong wind. "cold" takes in snow
// and ice. "nice" is "?" where some people would rather stay in.
export default list({
	id: "weather",
	one: "word for the weather",
	source: [
		"https://en.wikipedia.org/wiki/Weather",
		"https://en.wikipedia.org/wiki/Glossary_of_meteorology",
		"https://en.wikipedia.org/wiki/Category:Precipitation",
		"https://en.wikipedia.org/wiki/Category:Weather_hazards",
	],
	checked: "2026-12-24",
	facts: {
		wet: { ask: "word for wet or rainy weather", miss: "That one isn't wet or rainy." },
		wind: { ask: "word for wind or a storm", miss: "That one isn't wind or a storm." },
		cold: { ask: "word for cold, snowy or icy weather", miss: "That one isn't cold, snowy or icy." },
	},
	names: `
		*Rain = *Rainy, *Raining | wet
		*Light rain | wet
		*Heavy rain = Torrential rain | wet
		*Freezing rain | wet cold
		*Acid rain | wet
		Driving rain | wet wind?
		*Rainstorm | wet wind
		*Rainfall | wet
		*Drizzle = *Drizzly, *Drizzling | wet
		*Freezing drizzle | wet cold
		*Shower = *Showers, *Rain shower, *April showers, *Showery | wet
		*Scattered showers = Isolated showers | wet
		*Sprinkle = *Sprinkling, *Spitting, Spit | wet
		*Downpour | wet
		*Pouring = *Pouring rain | wet
		*Cloudburst | wet
		*Deluge | wet
		*Raindrop | wet
		*Monsoon | wet wind?
		*Flood = *Flash flood, *Flooding | wet
		*Raining cats and dogs = *Bucketing down, Chucking it down | wet
		*Wet | wet
		*Damp = *Dank | wet
		*Soggy = *Sodden | wet
		*Moist = *Moisture | wet
		*Soaking = *Soaking wet | wet
		*Dew = Dewy | wet
		*Precipitation | wet
		*Puddle | wet
		*Mist = *Misty | wet
		*Fog = *Foggy | wet?
		*Freezing fog | cold wet?
		Pea souper
		*Haze = *Hazy
		*Smog = *Smoggy
		*Smoke = *Smoky
		*Humid = *Humidity | wet?
		*Muggy | wet?
		*Sticky = *Clammy | wet?
		*Sultry
		*Close = *Stuffy
		*Steamy | wet?
		*Storm = *Stormy | wind wet
		*Thunderstorm = *Thundery shower | wind wet
		*Electrical storm = *Lightning storm | wind wet?
		*Thunder = Thundery, *Thunder and lightning | wind? wet?
		*Lightning = *Lightning bolt, *Lightning strike, Forked lightning, Sheet lightning | wind? wet?
		*Ball lightning
		*Hurricane | wind wet
		*Typhoon | wind wet
		*Cyclone = *Tropical cyclone | wind wet
		*Tropical storm | wind wet
		Tropical depression | wind wet
		*Superstorm = Supercell | wind wet
		*Squall = Squally, Squall line | wind wet?
		*Tempest = Tempestuous | wind wet
		*Nor'easter = Northeaster | wind wet cold
		Bomb cyclone | wind wet cold
		Derecho | wind wet?
		*Tornado = *Twister | wind
		*Waterspout | wind wet?
		*Whirlwind | wind
		*Dust devil | wind
		*Sandstorm = Haboob | wind
		*Dust storm | wind
		*Windstorm | wind
		*Windy = *Wind | wind
		*Breezy = *Breeze, *Light breeze | wind
		*Sea breeze | wind
		*Gust = *Gusty, *Gust of wind | wind
		*Gale = *Gale force wind | wind
		*Blustery | wind
		*Blowy = Blowing | wind
		*Drafty = Draughty, *Draft, Draught | wind cold?
		*Headwind = *Tailwind, *Crosswind | wind
		*Trade wind = *Trade winds, *Westerly | wind
		*Jet stream | wind
		Microburst = Downburst | wind
		Wind shear | wind
		*Santa Ana wind = Santa Ana winds | wind
		*Mistral | wind cold?
		Sirocco | wind
		Chinook = Foehn, Foehn wind | wind
		Bora | wind cold
		Zephyr | wind
		*Turbulence = Turbulent | wind
		*Wild = *Rough | wind?
		*Severe = *Extreme
		*Snow = *Snowy, *Snowing | cold wet?
		*Snowstorm | cold wind wet?
		*Blizzard | cold wind wet?
		Whiteout | cold wind?
		*Snowfall | cold wet?
		*Heavy snow | cold wet?
		*Light snow = *Flurry, *Flurries, *Snow flurry, Snow shower | cold wet?
		*Snowflake | cold wet?
		Snowdrift | cold wind?
		*Powder | cold
		*Slush = *Slushy | cold wet
		*Sleet = *Sleety, Wintry mix, Wintry shower | cold wet
		*Hail = *Hailstorm, *Hailing, Hailstone | cold wet wind?
		*Graupel | cold wet
		*Ice = *Icy | cold
		*Ice storm | cold wet wind
		*Black ice | cold
		*Icicle | cold
		*Frost = *Frosty | cold
		Hoarfrost = Rime | cold
		*Freeze = *Freezing, *Freezing cold | cold
		*Frozen | cold
		*Frigid | cold
		*Arctic = Arctic blast, *Polar | cold
		*Polar vortex | cold wind
		*Cold snap = *Cold spell | cold
		*Cold front | cold wind? wet?
		*Cold | cold
		*Chilly = *Chill | cold
		*Wind chill | cold wind
		*Cool | cold
		*Crisp | cold
		*Nippy = Parky | cold
		*Brisk | cold wind?
		*Bitter = *Bitterly cold | cold
		*Wintry = *Wintery | cold
		*Baltic = *Brass monkeys | cold
		*Raw = *Bleak | cold wet?
		*Hot
		*Heat = *Heat wave, Heat dome
		*Boiling = *Boiling hot
		*Scorching = *Scorcher
		*Roasting = *Baking
		*Sweltering
		*Blazing = *Blistering
		*Sizzling
		*Tropical
		*Warm = *Warmth
		*Warm front | wet? wind?
		*Balmy
		*Mild
		*Temperate
		*Lukewarm = Tepid
		*Sun = *Sunny, *Sunshine
		*Partly sunny = Sunny spells, Sunny intervals
		*Clear = *Clear skies, *Clear sky
		*Bright
		*Blue sky = *Blue skies
		*Fair
		*Fine
		*Nice = *Good
		*Beautiful = *Gorgeous
		*Lovely
		*Perfect
		*Pleasant
		*Glorious
		*Calm = *Still
		*Dry = *Dry spell
		*Drought
		*Arid = Parched
		*Indian summer
		*Cloudy = *Cloud, *Clouds
		*Partly cloudy = *Mostly cloudy
		*Overcast
		*Gray = *Grey
		*Dull
		*Dark
		*Gloomy = *Gloom
		*Dreary = *Drab
		*Dismal
		*Miserable | wet?
		*Bad = *Awful, *Terrible, *Horrible, *Nasty
		*Lousy = *Crappy, *Rotten
		*Foul = *Filthy | wet? wind?
		*Inclement | wet? wind?
		*Unsettled = *Changeable, *Unpredictable
		*Seasonable = Unseasonable
		*Grim = Dreich | wet?
		*Rainbow = *Double rainbow | wet?
		*Low pressure = *High pressure, Anticyclone
		*Front = Weather front
		*Aurora = *Northern lights
		*Storm surge | wet wind
		*Wildfire
		~UV
		*Avalanche | cold
		Virga | wet
		Cirrus = *Cumulus, Stratus, Nimbus, Cumulonimbus
		*Swirling | wind?
		*Howling | wind
		*Winter storm | cold wind wet?
		Thundersnow | cold wind wet?
		*Sunshower | wet
		*North wind = *East wind, *South wind, *West wind | wind
		Harmattan = Khamsin, Simoom | wind
		*Perfect storm | wind wet
	`,
	filler: ["weather", "very", "really", "day"],
	wrong: [{ say: ["summer", "winter", "spring", "autumn", "fall"], why: "That's a season." }],
});
