import { list } from "../list.ts";

// In: public holidays, religious festivals and special days people mark, in the US, the UK and the world's larger faiths
// and countries. Out: birthdays of living rulers other than the King's, school breaks, and invented days few keep.
// "date" is the same date every year in the everyday calendar, and is "?" where countries differ. "faith" is "?" for days
// that began in a faith and are widely kept without it. "day" goes by the name that's typed.
export default list({
	id: "holidays",
	one: "holiday or special day",
	source: [
		"https://en.wikipedia.org/wiki/List_of_multinational_festivals_and_holidays",
		"https://en.wikipedia.org/wiki/Federal_holidays_in_the_United_States",
		"https://en.wikipedia.org/wiki/Public_holidays_in_the_United_Kingdom",
	],
	checked: "2026-12-24",
	facts: {
		date: { ask: "holiday on the same date every year", miss: "That one isn't on the same date every year." },
		faith: { ask: "religious holiday or festival", miss: "That one isn't religious." },
		day: { ask: "holiday with Day in its name", miss: "That one has no Day in its name.", named: /\bday\b/i },
	},
	names: `
		*Christmas = *Christmas Day, *Xmas, *Noel | date faith day
		*Christmas Eve | date faith
		*Boxing Day = *St. Stephen's Day, Saint Stephen's Day | date day faith?
		*Advent = Advent Sunday | faith
		*Kwanzaa | date
		*Hanukkah = *Chanukah, Festival of Lights | faith
		*New Year's Day = *New Year, *New Year's | date day
		*New Year's Eve = *Hogmanay | date
		*Epiphany = *Three Kings Day, Twelfth Night | date faith day
		*Lunar New Year = *Chinese New Year, *Spring Festival | faith?
		Tet = Vietnamese New Year | faith?
		Seollal = Korean New Year
		*Lantern Festival | faith?
		*Martin Luther King Jr. Day = *Martin Luther King Day, *~MLK Day | day
		*Groundhog Day | date day
		Candlemas | date faith
		*Super Bowl Sunday
		*Valentine's Day = *St. Valentine's Day, Saint Valentine's Day, *Valentines | date day faith?
		Galentine's Day | date day
		*Presidents' Day = Washington's Birthday | day
		Lincoln's Birthday | date
		*Mardi Gras = *Fat Tuesday, *Shrove Tuesday, *Pancake Day, *Pancake Tuesday, *Carnival | faith? day
		*Ash Wednesday | faith
		*Lent | faith
		*Leap Day | date day
		*St. Patrick's Day = *Saint Patrick's Day, *St. Paddy's Day, *Paddy's Day | date day faith?
		*St. David's Day = Saint David's Day | date day faith?
		*St. George's Day = Saint George's Day | date day faith?
		*St. Andrew's Day = Saint Andrew's Day | date day faith?
		St. Jean Baptiste Day = Saint-Jean-Baptiste Day, Fete nationale | date day faith?
		*St. Nicholas Day = Saint Nicholas Day | date day faith
		*St. Lucia Day = Saint Lucy's Day, St. Lucy's Day, Santa Lucia Day | date day faith
		St. Swithin's Day = St. Swithun's Day | date day faith
		St. Joseph's Day = Saint Joseph's Day | date day faith
		St. Martin's Day = Martinmas, Saint Martin's Day | date day faith
		Michaelmas | date faith
		*Pi Day | date day
		*Star Wars Day = *May the Fourth | date day
		*April Fools' Day = *April Fools | date day
		*Mother's Day = Mothering Sunday | day date?
		*Father's Day | day date?
		*Parents' Day | day
		*Grandparents Day | day
		*Children's Day = Kodomo no Hi | date? day
		*Teachers' Day = World Teachers' Day | date? day
		*Nurses Day = International Nurses Day | date day
		*Palm Sunday | faith
		*Maundy Thursday = Holy Thursday | faith
		*Good Friday | faith
		Holy Saturday | faith
		Holy Week | faith
		*Easter = *Easter Sunday, Easter Day | faith day
		*Easter Monday | faith
		Orthodox Easter | faith
		*Passover = Pesach, Seder | faith
		*Purim | faith
		*Rosh Hashanah = *Jewish New Year | faith
		*Yom Kippur = *Day of Atonement | faith day
		*Sukkot | faith
		Simchat Torah | faith
		Shavuot | faith
		Tu BiShvat | faith
		Tisha B'Av | faith
		Lag BaOmer | faith
		*Sabbath = Shabbat | faith
		Yom HaShoah = *Holocaust Remembrance Day, Holocaust Memorial Day | date? day faith?
		*Ascension Day = Ascension | faith day
		*Pentecost = *Whitsun, Whit Sunday, Whit Monday | faith
		Trinity Sunday | faith
		*Corpus Christi | faith
		Assumption Day = Assumption, Assumption of Mary | date faith day
		*All Saints' Day = All Hallows' Day | date faith day
		*All Souls' Day | date faith day
		Annunciation = Lady Day | date faith day
		Immaculate Conception = Feast of the Immaculate Conception | date faith
		Transfiguration = Feast of the Transfiguration | date faith
		Reformation Day | date faith day
		Orthodox Christmas | date faith
		*Ramadan | faith
		*Eid = Eid al-Fitr | faith
		*Eid al-Adha | faith
		Laylat al-Qadr = Night of Power | faith
		Ashura | faith
		Mawlid = Milad un-Nabi | faith
		Muharram = Islamic New Year | faith
		*Diwali = *Deepavali | faith
		*Holi = *Festival of Colors, Festival of Colours | faith
		Navaratri = Navratri | faith
		*Dussehra = Durga Puja, Vijayadashami | faith
		Ganesh Chaturthi | faith
		Raksha Bandhan = Rakhi | faith
		Janmashtami | faith
		Ram Navami = Rama Navami | faith
		Maha Shivaratri | faith
		Pongal = Makar Sankranti, Lohri | faith? date?
		Onam | faith?
		Karva Chauth | faith
		Kumbh Mela | faith
		Chhath Puja = Chhath | faith
		Vaisakhi = Baisakhi | faith date?
		Guru Nanak Gurpurab = Gurpurab | faith
		Mahavir Jayanti | faith
		*Vesak = *Buddha's Birthday, Buddha Day, Wesak | faith day
		Bodhi Day | faith day date?
		Obon = Bon Festival | faith
		Songkran = Thai New Year | date? faith?
		Loy Krathong | faith?
		Nowruz = Persian New Year | faith? date?
		Naw-Ruz | faith
		Ridvan | faith
		*Mid-Autumn Festival = *Moon Festival
		Dragon Boat Festival
		Qingming = Tomb Sweeping Day, Qingming Festival | day date?
		Hungry Ghost Festival = Ghost Festival | faith?
		Double Ninth Festival
		Qixi = Qixi Festival, Tanabata
		Chuseok
		*Singles' Day | date day
		White Day | date day
		Golden Week
		Showa Day | date day
		Marine Day | day
		Mountain Day | date day
		Coming of Age Day | day
		Culture Day | date day
		*Oktoberfest
		*Winter solstice = *Yule | faith? date?
		*Summer solstice = *Midsummer, *Midsummer's Day, Midsummer Day, Litha | faith? day date?
		*Spring equinox = Ostara, Vernal equinox | faith? date?
		*Autumn equinox = Mabon, *Fall equinox | faith? date?
		Imbolc | date faith
		*Beltane | date faith
		Lughnasadh = Lammas | date faith
		*Samhain | date faith
		*Halloween = *All Hallows' Eve | date faith?
		*Day of the Dead = *Dia de los Muertos, Dia de Muertos | date faith day
		*Bonfire Night = *Guy Fawkes Night, Guy Fawkes Day, *Fireworks Night | date day
		Devil's Night = Mischief Night | date
		*Thanksgiving = *Thanksgiving Day, *Turkey Day | day
		*Canadian Thanksgiving
		*Black Friday
		*Cyber Monday
		*Small Business Saturday
		Giving Tuesday
		*Memorial Day | day
		*Labor Day = Labour Day | day date?
		*May Day = *International Workers' Day, Workers' Day | date day
		*Bank holiday
		*Independence Day = *Fourth of July, *4th of July, *July 4th, *July Fourth | date day
		*Juneteenth | date
		*Veterans Day | date day
		*Armistice Day = *Remembrance Day, *Poppy Day | date day
		Remembrance Sunday
		*Columbus Day | day
		*Indigenous Peoples' Day | day
		*Flag Day | date day
		*Election Day | day
		*Inauguration Day | day date?
		*Constitution Day | date day
		Armed Forces Day | day
		*Pearl Harbor Day = Pearl Harbor Remembrance Day | date day
		*D-Day | date day
		*~VE Day = *Victory Day, Victory in Europe Day | date day
		*~VJ Day | date day
		*Patriot Day = *September 11 | date day
		*Patriots' Day | day
		*Arbor Day | day
		*Earth Day | date day
		World Environment Day | date day
		World Water Day | date day
		World Oceans Day = World Ocean Day | date day
		World Animal Day | date day
		*World Book Day | date? day
		World Health Day | date day
		World Mental Health Day | date day
		World Kindness Day | date day
		World Peace Day = International Day of Peace | date day
		World Food Day | date day
		World Poetry Day | date day
		*World AIDS Day | date day
		World Cancer Day | date day
		Human Rights Day | date day
		*International Women's Day = *Women's Day | date day
		*International Men's Day | date day
		*National Coming Out Day | date day
		*Pride = *Gay Pride, *Pride Day | day
		*Cinco de Mayo = Battle of Puebla Day | date day
		*Bastille Day | date day
		*Canada Day | date day
		*Victoria Day | day
		*Family Day | day
		Civic Holiday
		*Australia Day | date day
		*Anzac Day | date day
		*Waitangi Day | date day
		Matariki
		Melbourne Cup Day | day
		*King's Day = King's Birthday, *King's Official Birthday, *Queen's Birthday, Queen's Day, Koningsdag | day date?
		*Coronation Day | date? day
		*Commonwealth Day | day
		*Burns Night | date
		*Republic Day | date? day
		Gandhi Jayanti = Gandhi's Birthday | date
		Bolivar Day = Simon Bolivar Day | date day
		Unity Day = German Unity Day, Day of German Unity | date day
		Constitution Day of Norway = Syttende Mai | date day
		Sinterklaas = Sinterklaas Eve | date faith?
		Krampus Night = Krampusnacht | date
		Walpurgis Night | date faith?
		Las Posadas | date faith
		La Tomatina
		Running of the Bulls = San Fermin | date faith?
		Heritage Day | date? day
		Freedom Day | date day
		Mandela Day = Nelson Mandela Day | date day
		Youth Day | date day
		Emancipation Day | date day
		Liberation Day | date day
		Africa Day | date day
		*Festivus | date
		*Tax Day | day date?
		Sweetest Day | day
		Boss's Day = Bosses Day | date day
		Administrative Professionals Day = Secretaries Day, Secretary's Day | day
		*Take Your Child to Work Day = Take Our Daughters and Sons to Work Day | day
		Casimir Pulaski Day | day
		Kentucky Derby Day | day
		Free Comic Book Day | day
		Record Store Day | day
		*Talk Like a Pirate Day | date day
		*National Donut Day = National Doughnut Day | day
		*Friendship Day = International Friendship Day | date? day
		*National Dog Day | date day
		National Pizza Day | date day
		International Cat Day | date day
		*Red Nose Day | day
		*Daylight saving time = Clocks go back
		*Birthday = *Birthday party
		*Anniversary = Wedding anniversary
		*Wedding day = *Wedding | day
		*Snow day | day
		*Graduation = *Graduation Day | day
		*First day of school = Last day of school | day
		*Cesar Chavez Day | date day
		Harriet Tubman Day | date day
		Rosa Parks Day | date day
		Native American Day | day
		Malcolm X Day | day
	`,
	filler: ["holiday", "festival", "happy", "national"],
	apart: ["Doomsday", "Weekday"],
});
