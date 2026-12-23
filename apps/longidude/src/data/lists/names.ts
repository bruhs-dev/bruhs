import { list } from "../list.ts";

// Given names, each spelling on its own line: those common enough in the US Social Security records of 1880 to 2025 that
// somebody will look for their own, plus British and Irish ones and well-known ones from other languages.
// "girls" and "boys" follow the all-time US counts: 90% or more is certain, 65 to 90% is "?", and a name nearer the middle,
// or one shared out differently in Britain or Europe, is accepted for both. "top" is the US top 10 for either sex in any year.
// "bible" is people only, not places, with "?" for other spellings and titles. "president" is the name they went by.
export default list({
	id: "names",
	one: "first name",
	source: [
		"https://www.ssa.gov/",
		"https://en.wikipedia.org/wiki/List_of_most_popular_given_names",
		"https://en.wikipedia.org/wiki/List_of_Irish-language_given_names",
		"https://en.wikipedia.org/wiki/List_of_biblical_names",
		"https://en.wikipedia.org/wiki/List_of_presidents_of_the_United_States",
		"https://en.wikipedia.org/wiki/List_of_plants_by_common_name",
	],
	checked: "2026-12-22",
	facts: {
		girls: { ask: "first name given mostly to girls", miss: "That one isn't given mostly to girls." },
		boys: { ask: "first name given mostly to boys", miss: "That one isn't given mostly to boys." },
		top: { ask: "first name that has been in the US top 10", miss: "That one hasn't been in the US top 10." },
		president: { ask: "first name of a US president", miss: "That one isn't the first name of a US president." },
		bible: { ask: "first name shared with someone in the Bible", miss: "Nobody in the Bible has that one." },
		plant: { ask: "first name that's also a flower, plant or tree", miss: "That one isn't a flower, plant or tree." },
	},
	names: `
		*Aaliyah | girls
		Aarav | boys
		*Aaron | boys bible
		Abbey | girls
		Abbie | girls
		Abbigail | girls
		*Abby | girls
		Abdul | boys
		Abdullah | boys
		*Abe | boys president?
		Abednego | boys bible
		*Abel | boys bible
		*Abigail | girls top bible
		Abner | boys bible
		*Abraham | boys president bible
		Abram | boys bible
		Absalom | boys bible
		Acacia | girls plant
		Ace | boys
		*Ada | girls
		Adalyn | girls
		Adalynn | girls
		*Adam | boys bible
		Adan | boys
		*Addie | girls
		Addilyn | girls
		*Addison | girls
		Ade | boys
		Adela | girls
		*Adelaide | girls
		*Adele | girls
		Adelia | girls
		Adelina | girls
		*Adeline | girls
		Adelyn | girls
		Adelynn | girls
		Aden | boys
		Aditya | boys
		Adolfo | boys
		Adolph | boys
		Adonis | boys
		*Adrian | boys
		Adriana | girls
		Adrianna | girls
		Adrianne | girls
		Adriel | boys bible
		Adrien | boys?
		*Adrienne | girls
		Agatha | girls
		*Agnes | girls
		Ahmad | boys
		Ahmed | boys
		*Aida | girls
		*Aidan | boys
		Aideen | girls
		*Aiden | boys top
		Ailany | girls
		*Aileen | girls
		Ailish | girls
		Ailsa | girls
		*Aimee | girls
		Ainsley | girls
		*Aisha | girls
		Aisling | girls
		Aja | girls
		Ajay | boys
		Akira | girls? boys?
		*Al | boys
		Alaia | girls
		Alain | boys
		Alaina | girls
		*Alan | boys
		*Alana | girls
		Alanna | girls
		Alannah | girls
		Alasdair | boys
		Alastair | boys
		Alayna | girls
		Alba | girls
		*Albert | boys
		*Alberta | girls
		*Alberto | boys
		Albie | boys
		Alden | boys
		Aldo | boys
		*Alec | boys
		Aled | boys
		Alejandra | girls
		*Alejandro | boys
		Aleksander | boys
		Alena | girls
		Alessandra | girls
		Alessandro | boys
		Alessia | girls
		Alethea | girls
		*Alex | boys
		*Alexa | girls
		*Alexander | boys top bible
		*Alexandra | girls
		Alexandre | boys
		Alexandrea | girls
		*Alexandria | girls
		Alexei | boys
		*Alexia | girls
		*Alexis | girls? boys? top
		Alf | boys
		*Alfie | boys
		Alfonso | boys
		*Alfred | boys
		Alfreda | girls
		Alfredo | boys
		*Ali | boys?
		*Alice | girls top
		*Alicia | girls
		*Alina | girls
		Alisa | girls
		*Alisha | girls
		*Alison | girls
		Alissa | girls
		Alistair | boys
		Alister | boys
		Alivia | girls
		Aliya | girls
		Aliyah | girls
		*Allan | boys
		Allegra | girls
		*Allen | boys
		*Allie | girls
		*Allison | girls boys?
		Allister | boys
		Ally | girls
		Allyson | girls
		*Alma | girls
		Alondra | girls
		Alonso | boys
		Alonzo | boys
		Aloysius | boys
		Alphonse | boys
		Alta | girls
		Althea | girls plant
		Alton | boys
		Alun | boys
		Alva | girls? boys?
		*Alvin | boys
		Alyce | girls
		Alycia | girls
		Alysha | girls
		Alyson | girls
		*Alyssa | girls
		Amadeus | boys
		Amalia | girls
		*Amanda | girls top
		Amara | girls
		Amari | girls? boys?
		Amaryllis | girls plant
		Amaya | girls
		*Amber | girls
		Ambrose | boys
		*Amelia | girls top
		Amelie | girls
		America | girls
		Ami | girls bible?
		Amie | girls
		Amina | girls
		*Amir | boys
		Amira | girls
		Amit | boys
		Amora | girls
		*Amos | boys bible
		*Amy | girls top
		An | girls? boys?
		*Ana | girls
		Anabel | girls
		Anabelle | girls
		Anais | girls
		Anakin | boys
		Ananya | girls
		*Anastasia | girls
		Anders | boys
		*Anderson | boys
		Andie | girls
		*Andre | girls? boys
		*Andrea | girls boys?
		Andreas | boys
		Andrei | boys
		*Andres | boys
		*Andrew | boys top president bible
		*Andy | boys
		*Angel | boys?
		*Angela | girls top
		Angelia | girls
		*Angelica | girls plant
		*Angelina | girls
		Angeline | girls
		*Angelique | girls
		Angelita | girls
		*Angelo | boys
		Angharad | girls
		*Angie | girls
		*Angus | boys
		Anika | girls
		Anil | boys
		Anissa | girls
		*Anita | girls
		Aniyah | girls
		Anjali | girls
		*Ann | girls
		*Anna | girls top bible
		Annabel | girls
		Annabella | girls
		*Annabelle | girls
		Annabeth | girls
		Annaliese | girls
		Annalise | girls
		Annamarie | girls
		*Anne | girls
		Anneliese | girls
		Annemarie | girls
		*Annette | girls
		*Annie | girls top
		Annika | girls
		Annmarie | girls
		Anouk | girls
		Ansley | girls
		Anthea | girls
		*Anthony | boys top
		Antoine | boys
		*Antoinette | girls
		*Anton | boys
		Antonella | girls
		*Antonia | girls
		Antonietta | girls
		*Antonio | boys
		*Antony | boys
		Anya | girls
		Aoife | girls
		Aphrodite | girls
		Apollo | boys
		*April | girls
		*Arabella | girls
		Araceli | girls
		*Archer | boys
		*Archibald | boys
		*Archie | boys
		Arden | girls? boys?
		Ares | boys
		*Aretha | girls
		Ari | boys?
		*Aria | girls
		Ariadne | girls
		*Ariana | girls
		*Arianna | girls
		*Ariel | girls? boys? bible?
		Ariella | girls
		*Arielle | girls
		Aristotle | boys
		Arjun | boys
		*Arlene | girls
		*Arlo | boys
		Armand | boys
		*Armando | boys
		Armani | girls? boys?
		*Arnold | boys
		Aron | boys
		*Art | boys
		Artemis | girls?
		*Arthur | boys
		Artie | girls? boys?
		Arturo | boys
		Arun | boys
		Arwen | girls
		*Arya | girls
		Asa | boys bible
		Ash | boys plant
		Asha | girls
		Ashanti | girls
		*Asher | boys bible
		Ashlee | girls
		*Ashleigh | girls
		*Ashley | girls boys? top
		Ashling | girls
		Ashlyn | girls
		Ashlynn | girls
		*Ashton | boys?
		*Asia | girls
		Aslan | boys
		Aspen | girls? plant
		Aster | girls? plant
		*Astrid | girls
		*Athena | girls
		Atlas | boys
		Atticus | boys
		Aubree | girls
		*Aubrey | girls? boys?
		Audra | girls
		*Audrey | girls
		*August | boys
		Augusta | girls
		Augustine | boys?
		Augustus | boys bible
		Aurelia | girls
		*Aurora | girls
		Austen | boys?
		*Austin | boys top
		*Autumn | girls
		*Ava | girls top
		Avalon | girls
		*Avery | girls? boys?
		Avi | boys?
		Avis | girls
		Aviva | girls
		Avraham | boys
		Avril | girls
		*Axel | boys
		Axl | boys
		Aya | girls
		Ayaan | boys
		Ayanna | girls
		*Ayden | boys
		Ayesha | girls
		*Ayla | girls
		Ayrton | boys
		Azalea | girls plant
		Azariah | girls? boys? bible
		Babs | girls
		*Bailey | girls? boys?
		*Barack | boys president
		Barb | girls
		*Barbara | girls top
		Barbie | girls
		Barbra | girls
		Barnabas | boys bible
		Barnaby | boys
		*Barney | boys
		Baron | boys
		*Barrett | boys
		Barrie | girls? boys?
		Barrington | boys
		*Barry | boys
		*Bart | boys
		*Bartholomew | boys bible
		*Basil | boys plant
		*Bathsheba | girls bible
		Baxter | boys
		Baylee | girls
		Baylor | boys?
		Bea | girls
		*Beatrice | girls
		*Beatrix | girls
		Beatriz | girls
		*Beau | boys
		*Beckett | boys
		Beckham | boys
		*Becky | girls
		*Belinda | girls
		*Bella | girls
		Belle | girls
		*Ben | boys bible?
		Benedict | boys
		Benita | girls
		Benito | boys
		*Benjamin | boys top president bible
		Benji | boys
		Benjy | boys
		*Bennett | boys
		*Bennie | boys?
		*Benny | boys
		Benson | boys
		*Bentley | boys
		*Bernadette | girls
		Bernadine | girls
		*Bernard | boys
		Bernardine | girls
		Bernardo | boys
		*Bernice | girls bible
		*Bernie | girls? boys?
		Berry | boys plant?
		*Bert | boys
		*Bertha | girls top
		*Bertie | girls
		Bertram | boys
		Beryl | girls? boys?
		Bess | girls
		Bessie | girls top
		*Beth | girls
		Bethan | girls
		*Bethany | girls
		*Betsy | girls
		Bette | girls
		Bettie | girls
		Bettina | girls
		*Betty | girls top
		Bettye | girls
		*Beulah | girls
		*Bev | girls
		Bevan | boys
		Beverley | girls boys?
		*Beverly | girls boys?
		*Beyonce | girls
		*Bianca | girls
		Bilal | boys
		*Bill | boys president
		*Billie | girls?
		*Billy | girls? boys
		Birdie | girls
		Bjork | girls
		Bjorn | boys
		*Blaine | boys
		*Blair | girls? boys?
		Blaire | girls
		Blaise | boys
		*Blake | boys
		Blakely | girls
		Blanca | girls
		*Blanche | girls
		Blossom | girls plant?
		Bluebell | girls plant
		Blythe | girls
		*Bo | boys
		Boaz | boys bible
		*Bob | boys
		Bobbi | girls
		Bobbie | girls?
		*Bobby | girls? boys
		Bodhi | boys
		*Bonita | girls
		*Bonnie | girls
		Bonny | girls
		Booker | boys
		Boone | boys
		*Boris | boys
		Boston | boys
		Boyd | boys
		*Brad | boys
		Braden | boys
		*Bradford | boys
		*Bradley | boys
		*Brady | boys
		Braeden | boys
		Braelyn | girls?
		Bram | boys
		Branden | boys
		*Brandi | girls
		Brandie | girls
		*Brandon | boys top
		*Brandy | girls
		Brantley | boys
		Braxton | boys
		*Brayden | boys
		Breanna | girls
		Breanne | girls
		*Brenda | girls
		*Brendan | boys
		Brenden | boys
		Brendon | boys
		Brenna | girls
		*Brennan | boys
		*Brent | boys
		Brenton | boys
		Bret | boys
		*Brett | boys
		Bri | girls
		Bria | girls
		*Brian | boys top
		*Briana | girls
		*Brianna | girls
		Brianne | girls
		Briar | girls? boys? plant
		Brice | boys
		*Bridget | girls
		Bridgett | girls
		Bridgette | girls
		*Bridie | girls
		Briella | girls
		Brielle | girls
		Brigid | girls
		Brigitte | girls
		Brinley | girls
		Bristol | girls
		*Britney | girls
		Britt | girls? boys?
		*Brittany | girls top
		*Brittney | girls
		*Brock | boys
		Broderick | boys
		Brodie | boys
		*Brody | boys
		Brogan | boys?
		Bronson | boys
		Bronwen | girls
		Bronwyn | girls
		Brook | girls?
		*Brooke | girls
		*Brooklyn | girls
		Brooklynn | girls
		*Brooks | boys
		*Bruce | boys
		*Bruno | boys
		*Bryan | boys
		*Bryant | boys
		*Bryce | boys
		Bryn | girls?
		Brynlee | girls
		Brynn | girls
		Bryon | boys
		*Bryony | girls plant
		*Bryson | boys
		Buck | boys
		*Bud | boys plant?
		*Buddy | boys
		*Buffy | girls
		Buford | boys
		Burke | boys
		Burl | boys
		Burt | boys
		Burton | boys
		Buster | boys
		Buzz | boys
		*Byron | boys
		Cade | boys
		Caden | boys
		Cadence | girls
		*Caesar | boys bible?
		Caiden | boys
		*Cain | boys bible
		Cairo | boys
		*Caitlin | girls
		Caitlyn | girls
		Caitriona | girls
		Cal | boys
		*Caleb | boys bible
		Cali | girls
		Calla | girls plant
		Callahan | boys?
		*Callie | girls
		Calliope | girls
		Callista | girls
		Callum | boys
		Calum | boys
		*Calvin | boys president
		Cam | boys?
		*Camden | boys
		Camellia | girls plant
		*Cameron | boys
		*Camila | girls
		*Camilla | girls
		*Camille | girls
		Campbell | girls? boys?
		Camryn | girls?
		*Candace | girls bible?
		Candi | girls
		Candice | girls
		Candy | girls
		Caoimhe | girls
		*Cara | girls
		Carey | girls? boys?
		Cari | girls
		Carina | girls
		Carissa | girls
		*Carl | boys
		*Carla | girls
		Carley | girls
		Carlo | boys
		*Carlos | boys
		Carlotta | girls
		*Carlton | boys
		*Carly | girls
		Carmel | girls?
		Carmela | girls
		Carmella | girls
		*Carmen | girls? boys?
		Carmine | boys
		*Carol | girls boys? top
		*Carole | girls
		*Carolina | girls
		*Caroline | girls
		*Carolyn | girls top
		*Carrie | girls
		Carrington | girls? boys?
		*Carroll | boys?
		*Carson | boys
		*Carter | boys
		Cary | girls? boys?
		Caryn | girls
		Case | boys
		*Casey | girls? boys?
		Cash | boys
		Casper | boys
		Caspian | boys
		*Cassandra | girls
		Cassia | girls plant
		*Cassidy | girls
		*Cassie | girls
		Cassius | boys
		*Catalina | girls
		Cate | girls
		Catelyn | girls
		Cathal | boys
		Catharine | girls
		*Catherine | girls
		Cathleen | girls
		Cathryn | girls
		*Cathy | girls
		Catrina | girls
		Catriona | girls
		Cayden | boys
		Cecelia | girls
		*Cecil | boys
		Cecile | girls
		*Cecilia | girls
		*Cecily | girls
		Cedar | girls? boys? plant
		*Cedric | boys
		*Celeste | girls
		Celestine | girls
		*Celia | girls
		Celina | girls
		*Celine | girls
		Cerys | girls
		Cesar | boys
		*Chad | boys
		Chadwick | boys
		Chaim | boys
		*Chance | boys
		*Chandler | boys?
		Chandra | girls
		Chanel | girls
		Channing | girls? boys?
		Chantal | girls
		Chantel | girls
		Chantelle | girls
		Charisma | girls
		*Charity | girls
		Charlene | girls
		*Charles | boys top
		*Charley | girls? boys?
		Charli | girls
		*Charlie | girls? boys?
		Charlize | girls
		*Charlotte | girls top
		Charlton | boys
		Charmaine | girls
		*Chase | boys
		Chasity | girls
		Chastity | girls
		Chauncey | boys
		Chaya | girls
		Chaz | boys
		Che | boys?
		*Chelsea | girls
		Chelsey | girls
		Chelsie | girls
		*Cher | girls
		Cheri | girls
		Cherie | girls
		Cherish | girls
		Cherry | girls plant
		*Cheryl | girls
		*Chester | boys president
		Chet | boys
		*Cheyenne | girls
		Chi | girls? boys?
		Chiara | girls
		Chioma | girls
		*Chip | boys
		*Chloe | girls top bible
		*Chris | boys?
		Chrissie | girls
		Chrissy | girls
		Christa | girls
		Christabel | girls
		Christal | girls
		Christi | girls
		*Christian | boys
		Christiana | girls
		*Christie | girls
		Christin | girls
		*Christina | girls
		*Christine | girls
		Christophe | boys
		*Christopher | boys top
		Christos | boys
		*Christy | girls
		Chrystal | girls
		*Chuck | boys
		Cian | boys
		*Ciara | girls
		Ciaran | boys
		Cicely | girls plant?
		Cierra | girls
		Cilla | girls
		Cillian | boys
		Cindi | girls
		*Cindy | girls
		Clair | girls? boys?
		*Claire | girls
		*Clara | girls top
		*Clare | girls
		*Clarence | boys
		Clarice | girls
		*Clarissa | girls
		*Clark | boys
		Clarke | boys?
		Claud | boys
		*Claude | boys
		*Claudette | girls
		*Claudia | girls bible
		Claudine | girls
		Claudio | boys
		*Clay | boys
		*Clayton | boys
		Clem | boys
		Clement | boys bible
		Clementina | girls
		*Clementine | girls plant?
		*Cleo | girls?
		*Cleopatra | girls
		Cletus | boys
		Cleveland | boys
		Cliff | boys
		*Clifford | boys
		Clifton | boys
		*Clint | boys
		*Clinton | boys
		*Clive | boys
		Clodagh | girls
		*Clover | girls plant
		*Clyde | boys
		Coco | girls
		*Cody | boys
		Cohen | boys
		Colby | boys
		*Cole | boys
		Coleman | boys
		Colette | girls
		*Colin | boys
		*Colleen | girls
		Collin | boys
		Collins | girls?
		Colm | boys
		Colt | boys
		*Colton | boys
		Conall | boys
		Concetta | girls
		*Condoleezza | girls
		*Conner | boys
		*Connie | girls
		*Connor | boys
		Conor | boys
		*Conrad | boys
		*Constance | girls
		Constantine | boys
		Consuelo | girls
		*Cooper | boys
		*Cora | girls
		Coral | girls
		Coraline | girls
		Corbin | boys
		*Cordelia | girls
		*Coretta | girls
		*Corey | boys
		Cori | girls
		Corinna | girls
		Corinne | girls
		Cormac | boys
		Cornelia | girls
		*Cornelius | boys bible
		Corrine | girls
		Cortez | boys
		Cortney | girls?
		*Cory | boys
		Cosette | girls
		Cosmo | boys
		*Courtney | girls boys?
		*Craig | boys
		Crawford | boys
		Cressida | girls
		Crispin | boys
		Cristal | girls
		Cristian | boys
		*Cristiano | boys
		Cristina | girls
		Cristobal | boys
		Cristopher | boys
		Crosby | boys
		*Cruz | boys?
		*Crystal | girls top
		Cullen | boys
		Curt | boys
		*Curtis | boys
		Cuthbert | boys
		Cy | boys
		Cyndi | girls
		*Cynthia | girls top
		Cypress | girls? boys? plant
		*Cyril | boys
		Cyrus | boys bible
		Dafydd | boys
		*Dahlia | girls plant
		*Daisy | girls plant
		*Dakota | girls? boys?
		*Dale | boys
		Dalia | girls plant?
		*Dallas | boys?
		*Dalton | boys
		Damaris | girls bible
		*Damian | boys
		*Damien | boys
		Damion | boys
		*Damon | boys
		*Dan | boys bible
		*Dana | girls? boys?
		*Dane | boys
		Danette | girls
		Danica | girls
		*Daniel | boys top bible
		*Daniela | girls
		Daniele | girls? boys?
		Daniella | girls
		*Danielle | girls
		Danna | girls
		*Danny | boys
		*Dante | boys
		*Daphne | girls plant
		Dara | girls bible?
		Daragh | boys
		Darby | girls?
		Darcey | girls
		Darcie | girls
		*Darcy | girls?
		Daria | girls
		Darian | boys?
		Darin | boys
		Dario | boys
		*Darius | boys bible
		Darla | girls
		*Darlene | girls
		Darnell | boys
		Darragh | boys
		Darrel | boys
		Darrell | boys
		*Darren | boys
		Darrin | boys
		*Darryl | boys
		Darwin | boys
		Daryl | boys
		*Dave | boys
		*David | boys top president? bible
		Davie | boys?
		Davina | girls
		*Davis | boys
		*Dawn | girls
		*Dawson | boys
		Dax | boys
		Dayton | boys
		Deacon | boys
		*Dean | boys
		Deana | girls
		Deandre | boys
		Deangelo | boys
		Deanna | girls
		Deanne | girls
		Deb | girls
		*Debbie | girls
		Debby | girls
		Debora | girls
		*Deborah | girls top bible
		*Debra | girls top
		*Declan | boys
		Dee | girls? boys?
		Deena | girls
		Deepak | boys
		Deidra | girls
		Deidre | girls
		Deirdre | girls
		Deja | girls
		Del | boys?
		Delaney | girls
		Delano | boys
		Delbert | boys
		Delia | girls
		*Delilah | girls bible
		Della | girls
		*Delores | girls
		Deloris | girls
		Delphine | girls plant?
		Delroy | boys
		Demarcus | boys
		Demelza | girls
		Demetria | girls
		*Demetrius | boys bible
		Demi | girls
		Dempsey | boys?
		Dena | girls
		Denice | girls
		*Denis | boys
		*Denise | girls
		*Dennis | boys
		Denny | boys
		Denver | boys?
		Denzel | boys
		Denzil | boys
		Deon | boys
		*Derek | boys
		Derick | boys
		Dermot | boys
		*Derrick | boys
		Dervla | girls
		Deshawn | boys
		Desiree | girls
		*Desmond | boys
		Destinee | girls
		*Destiny | girls
		Dev | boys
		Devan | boys?
		*Devin | boys?
		*Devon | boys?
		Dewayne | boys
		*Dewey | boys
		*Dexter | boys
		Dhruv | boys
		*Di | girls
		*Diamond | girls
		*Diana | girls bible?
		*Diane | girls
		Dianna | girls
		*Dianne | girls
		Diarmuid | boys
		*Dick | boys president?
		Didier | boys
		*Diego | boys
		Dieter | boys
		Dietrich | boys
		Digby | boys
		*Dillon | boys
		Dilys | girls
		Dimitri | boys
		Dina | girls
		Dinah | girls bible
		Dino | boys
		Dion | boys
		Dionne | girls
		Dirk | boys
		*Dixie | girls
		Diya | girls
		Django | boys
		Dmitri | boys
		Dollie | girls
		*Dolly | girls
		*Dolores | girls
		Dom | boys
		Domenic | boys
		Domingo | boys
		*Dominic | boys
		Dominick | boys
		Dominik | boys
		*Dominique | girls? boys?
		*Don | boys president?
		Dona | girls
		Donal | boys
		*Donald | boys top president
		Donatella | girls
		*Donatello | boys
		*Donna | girls top
		Donnell | boys
		*Donnie | boys?
		Donny | boys
		*Donovan | boys
		*Dora | girls
		Dorcas | girls bible
		*Doreen | girls
		*Dorian | boys?
		*Doris | girls top
		Dorothea | girls
		*Dorothy | girls top
		Dorthy | girls
		Dottie | girls
		*Doug | boys
		Dougal | boys
		*Douglas | boys
		Doyle | boys
		Draco | boys
		*Drake | boys
		Dream | girls
		*Drew | boys?
		Dru | girls? boys?
		*Drusilla | girls bible
		Dua | girls
		*Duane | boys
		Dudley | boys
		Duke | boys
		Dulce | girls
		*Duncan | boys
		Dunstan | boys
		*Dustin | boys
		Dusty | girls? boys?
		Dwayne | boys
		*Dwight | boys president
		*Dylan | boys
		Eamon | boys
		Eamonn | boys
		*Earl | boys
		Earle | boys
		Earlene | girls
		Earnest | boys
		Earnestine | girls
		*Easton | boys
		*Ebenezer | boys
		*Ebony | girls
		Echo | girls
		Ed | boys
		*Eddie | boys
		*Eddy | boys
		*Eden | girls? bible?
		*Edgar | boys
		Edie | girls
		Edison | boys
		*Edith | girls
		Edmond | boys
		*Edmund | boys
		*Edna | girls
		Edouard | boys
		Edsel | boys
		*Eduardo | boys
		*Edward | boys top
		*Edwin | boys
		*Edwina | girls
		Edythe | girls
		Effie | girls
		*Eileen | girls
		Eilidh | girls
		Eimear | girls
		Eitan | boys
		Eithan | boys
		Eithne | girls
		Ela | girls
		Elaina | girls
		*Elaine | girls
		Elba | girls
		Elbert | boys
		Eldon | boys
		*Eleanor | girls
		Eleanore | girls
		Eleazar | boys bible
		*Elena | girls
		Eleni | girls
		*Eli | boys bible
		Elian | boys
		Eliana | girls top
		*Elias | boys bible?
		Eliezer | boys bible
		*Elijah | boys top bible
		Elinor | girls
		Elio | boys
		*Eliot | boys
		Elisa | girls
		*Elisabeth | girls bible
		*Elise | girls
		Elisha | girls? boys? bible
		*Eliza | girls
		*Elizabeth | girls top bible
		*Ella | girls
		Elle | girls
		*Ellen | girls
		Ellery | girls?
		Elliana | girls
		*Ellie | girls
		*Elliot | boys
		*Elliott | boys
		*Ellis | girls? boys?
		Elma | girls
		*Elmer | boys
		Elmo | boys
		Elnora | girls
		Elodie | girls
		*Eloise | girls
		*Elon | boys? bible
		Elowyn | girls
		*Elsa | girls
		*Elsie | girls
		Elspeth | girls
		*Elton | boys
		Elva | girls
		Elvin | boys
		Elvira | girls
		*Elvis | boys
		Elwood | boys
		Elyse | girls
		Emanuel | boys bible?
		Ember | girls
		Emelia | girls
		Emely | girls
		Emer | girls
		Emerald | girls
		*Emerson | girls? boys?
		Emersyn | girls
		Emery | girls?
		Emi | girls
		Emil | boys
		Emile | boys
		Emilee | girls
		*Emilia | girls
		Emiliano | boys
		Emilie | girls
		Emilio | boys
		*Emily | girls top
		Emlyn | girls? boys?
		*Emma | girls top
		*Emmanuel | boys bible
		Emmanuelle | girls
		Emmeline | girls
		Emmet | boys
		*Emmett | boys
		Emmitt | boys
		Emmy | girls
		Emory | girls? boys?
		Enda | girls? boys?
		*Enid | girls
		Enoch | boys bible
		Enos | boys bible
		Enrico | boys
		*Enrique | boys
		Enya | girls
		*Enzo | boys
		Eoghan | boys
		Eoin | boys
		Ephraim | boys bible
		*Eric | boys
		*Erica | girls plant
		Erick | boys
		Ericka | girls
		*Erik | boys
		*Erika | girls
		*Erin | girls
		Erma | girls
		Erna | girls
		*Ernest | boys
		Ernestine | girls
		*Ernesto | boys
		*Ernie | boys
		Ernst | boys
		Errol | boys
		Ervin | boys
		Erwin | boys
		Esau | boys bible
		*Esme | girls
		*Esmeralda | girls
		Esmond | boys
		Esperanza | girls
		Essie | girls
		Esteban | boys
		Estela | girls
		Estella | girls
		*Estelle | girls
		Ester | girls
		*Esther | girls bible
		Estrella | girls
		*Ethan | boys top bible
		*Ethel | girls top
		Etienne | boys
		Etta | girls
		Euan | boys
		*Eugene | boys
		Eugenia | girls
		Eugenie | girls
		Eugenio | boys
		Eula | girls
		*Eunice | girls bible
		Euphemia | girls
		Eustace | boys
		*Eva | girls
		*Evan | boys
		Evander | boys
		Evangelina | girls
		*Evangeline | girls
		*Eve | girls bible
		*Evelyn | girls boys? top
		Evelynn | girls
		*Everett | boys
		Everette | boys
		Everleigh | girls
		Everly | girls
		Evie | girls
		Evita | girls
		*Ewan | boys
		Ewen | boys
		*Ezekiel | boys bible
		Ezequiel | boys
		*Ezra | boys bible
		Fabian | boys
		*Fabio | boys
		Fae | girls
		Faisal | boys
		*Faith | girls
		Fallon | girls
		Fannie | girls
		Fanny | girls
		Farah | girls
		Farrah | girls
		*Fatima | girls
		Fatimah | girls
		*Fay | girls?
		Faye | girls
		Federico | boys
		*Felicia | girls
		*Felicity | girls
		Felipe | boys
		*Felix | boys bible
		Fenella | girls
		*Ferdinand | boys
		Fergal | boys
		*Fergus | boys
		*Fern | girls plant
		Fernanda | girls
		Fernando | boys
		Ffion | girls
		Fiadh | girls
		Fidel | boys
		*Fifi | girls
		Filip | boys
		Finbar | boys
		Findlay | boys
		Finian | boys
		*Finlay | boys
		*Finley | girls? boys?
		*Finn | boys
		Finnegan | boys
		Finnian | boys
		Finola | girls
		Fintan | boys
		*Fiona | girls
		Fionn | boys
		Fionnuala | girls
		Fitzgerald | boys
		Flavia | girls
		*Fletcher | boys
		Fleur | girls plant?
		Flo | girls
		*Flora | girls plant?
		*Florence | girls boys? top
		Florian | boys
		Flossie | girls
		*Floyd | boys
		Flynn | boys
		Ford | boys
		Forest | boys
		*Forrest | boys
		Foster | boys
		Fox | boys
		*Fran | girls
		*Frances | girls top
		*Francesca | girls
		Francesco | boys
		*Francine | girls
		*Francis | girls? boys
		Francisca | girls
		*Francisco | boys
		Franco | boys
		Francois | boys
		*Frank | boys top president?
		*Frankie | girls? boys?
		*Franklin | boys president
		Franz | boys
		*Fraser | boys
		*Fred | boys
		*Freda | girls
		*Freddie | boys?
		Freddy | boys
		Frederic | boys
		*Frederick | boys
		Fredericka | girls
		Fredrick | boys
		Freeman | boys
		*Freya | girls
		*Frida | girls
		Frieda | girls
		Friedrich | boys
		*Fritz | boys
		Gabe | boys
		*Gabriel | boys bible
		*Gabriela | girls
		Gabriele | girls? boys?
		*Gabriella | girls
		*Gabrielle | girls
		Gael | boys
		Gage | boys
		Gaia | girls
		*Gail | girls
		Gale | girls? boys?
		Galen | boys
		*Gareth | boys
		Garland | boys
		Garnet | girls?
		Garret | boys
		*Garrett | boys
		Garrison | boys
		Garry | boys
		*Garth | boys
		*Gary | boys top
		Gaston | boys
		*Gavin | boys
		Gawain | boys
		Gay | girls
		Gayle | girls
		Gaynor | girls? boys?
		*Gemma | girls
		Gena | girls
		*Gene | boys
		Genesis | girls
		Geneva | girls
		*Genevieve | girls
		*Geoffrey | boys
		Geordie | boys
		*George | boys top president
		Georges | boys
		Georgette | girls
		*Georgia | girls
		Georgiana | girls
		Georgianna | girls
		Georgie | girls? boys?
		*Georgina | girls
		Geraint | boys
		*Gerald | boys president
		*Geraldine | girls
		Gerard | boys
		Gerardo | boys
		Gerda | girls
		Geri | girls
		Germaine | girls? boys?
		*Gerry | boys?
		*Gertrude | girls
		Gervase | boys
		Gethin | boys
		Gia | girls
		Giacomo | boys
		Giada | girls
		Giancarlo | boys
		Gianluca | boys
		Gianna | girls
		Gianni | boys?
		Giannis | boys
		*Gideon | boys bible
		*Gigi | girls
		Gil | boys
		*Gilbert | boys
		Gilberto | boys
		Gilda | girls
		*Giles | boys
		*Gillian | girls
		*Gina | girls
		*Ginger | girls plant
		Ginny | girls
		Gino | boys
		Gio | boys
		Giorgio | boys
		*Giovanna | girls
		*Giovanni | boys
		Gisela | girls
		Gisele | girls
		*Giselle | girls
		Giulia | girls
		*Giuseppe | boys
		*Gladys | girls
		*Glen | boys
		*Glenda | girls
		*Glenn | boys
		Glenna | girls
		Glenys | girls
		*Gloria | girls
		Glynis | girls
		*Godfrey | boys
		Godric | boys
		Golda | girls
		*Goldie | girls
		*Goliath | boys bible
		Gonzalo | boys
		Goran | boys
		*Gordon | boys
		*Grace | girls
		Gracelyn | girls
		Gracelynn | girls
		*Gracie | girls
		Graciela | girls
		*Grady | boys
		Graeme | boys
		*Graham | boys
		Grahame | boys
		Grainne | girls
		*Grant | boys
		Granville | boys
		Gray | boys?
		*Grayson | boys
		Greer | girls?
		*Greg | boys
		Gregg | boys
		Gregor | boys
		Gregorio | boys
		*Gregory | boys
		*Greta | girls
		*Gretchen | girls
		Gretel | girls
		Grey | boys?
		Greyson | boys
		*Griffin | boys
		Griselda | girls
		*Grover | boys president
		Guadalupe | girls? boys?
		Guido | boys
		Guillaume | boys
		Guillermo | boys
		*Guinevere | girls
		Gunnar | boys
		Gunner | boys
		Gunther | boys
		*Gus | boys
		Gussie | girls
		Gustav | boys
		Gustavo | boys
		*Guy | boys
		*Gwen | girls
		Gwenda | girls
		Gwendoline | girls
		*Gwendolyn | girls
		*Gwyneth | girls
		Hadassah | girls bible
		Hadley | girls
		Hailee | girls
		*Hailey | girls
		Hakeem | boys
		*Hal | boys
		Haleigh | girls
		*Haley | girls
		Halima | girls
		Halle | girls
		Halley | girls
		Hallie | girls
		Hamilton | boys
		*Hamish | boys
		Hamza | boys
		Han | girls? boys?
		Hana | girls
		*Hank | boys
		*Hanna | girls bible?
		*Hannah | girls top bible
		Hannibal | boys
		*Hans | boys
		Hansel | boys
		Harlan | boys
		*Harley | girls? boys?
		Harlow | girls?
		*Harmony | girls
		*Harold | boys
		*Harper | girls top
		*Harriet | girls
		Harriett | girls
		Harriette | girls
		Harris | boys
		*Harrison | boys
		*Harry | boys top president
		*Harvey | boys
		Hasan | boys
		Hassan | boys
		Hattie | girls
		Haven | girls?
		*Hayden | boys?
		Hayes | boys
		Haylee | girls
		Hayleigh | girls
		Hayley | girls
		Haylie | girls
		*Hazel | girls plant
		*Heath | boys plant?
		*Heather | girls top plant
		*Heaven | girls
		*Hector | boys
		*Heidi | girls
		Heinrich | boys
		*Helen | girls top
		*Helena | girls
		*Helene | girls
		Helga | girls
		Helmut | boys
		Hendrix | boys
		Henri | boys?
		Henrietta | girls
		Henrik | boys
		*Henry | boys top
		Hephzibah | girls bible
		Hera | girls
		*Herb | boys plant?
		*Herbert | boys president
		Herbie | boys
		*Hercules | boys
		Heriberto | boys
		*Herman | boys
		Hermann | boys
		Hermes | boys bible
		*Hermione | girls
		*Herod | boys bible
		Herschel | boys
		*Hester | girls
		Hetty | girls
		*Hezekiah | boys bible
		*Hilary | girls boys?
		*Hilda | girls
		Hildegard | girls
		*Hillary | girls
		Hilton | boys
		Hiram | boys president? bible
		Hiroshi | boys
		*Holden | boys
		Hollie | girls
		Hollis | girls? boys?
		*Holly | girls plant
		*Homer | boys
		Honor | girls?
		Honora | girls
		*Hope | girls
		*Horace | boys
		*Horatio | boys
		Hortense | girls
		Hosea | boys bible
		Houston | boys
		*Howard | boys
		Hubert | boys
		*Hudson | boys
		Huey | boys
		*Hugh | boys
		*Hugo | boys
		Humberto | boys
		*Humphrey | boys
		*Hunter | boys
		Hussain | boys
		Hussein | boys
		Huw | boys
		*Hyacinth | girls plant
		Hywel | boys
		Iain | boys
		*Ian | boys
		*Ibrahim | boys
		*Ida | girls top
		Idris | boys
		Ieuan | boys
		Iggy | boys
		Ignacio | boys
		Ignatius | boys
		*Igor | boys
		Ike | boys president?
		Ila | girls
		Imani | girls
		*Imelda | girls
		Immanuel | boys bible?
		*Imogen | girls
		Imogene | girls
		Imran | boys
		Ina | girls
		*India | girls
		Indigo | girls? plant?
		Indira | girls
		Ines | girls
		Inez | girls
		*Ingrid | girls
		Inigo | boys
		Ioan | boys
		Iona | girls
		Ione | girls
		*Ira | girls? boys? bible
		*Irene | girls
		Irina | girls
		*Iris | girls plant
		Irma | girls
		Irvin | boys
		*Irving | boys
		Irwin | boys
		Isa | girls? boys?
		*Isaac | boys bible
		*Isabel | girls
		Isabela | girls
		Isabell | girls
		*Isabella | girls top
		*Isabelle | girls
		Isadora | girls
		*Isaiah | boys bible
		Isaias | boys bible?
		Isambard | boys
		Ishaan | boys
		Ishmael | boys bible
		Isiah | boys
		Isis | girls
		*Isla | girls
		Ismael | boys
		Ismail | boys
		Isobel | girls
		*Israel | boys bible
		Issac | boys
		Itzel | girls
		*Iva | girls plant?
		*Ivan | boys
		*Ivana | girls
		*Ivanka | girls
		Ivette | girls
		Ivor | boys
		Ivory | girls? boys?
		*Ivy | girls plant
		Iwan | boys
		Izabella | girls
		Izaiah | boys
		Izzy | girls? boys?
		Jabari | boys
		Jabez | boys bible
		Jace | boys
		Jacinda | girls
		Jacinta | girls
		*Jack | boys president?
		*Jackie | girls? boys?
		*Jackson | boys
		Jaclyn | girls
		*Jacob | boys top bible
		Jacquelin | girls
		*Jacqueline | girls
		Jacquelyn | girls
		*Jacques | boys
		Jacqui | girls
		*Jada | girls bible?
		*Jade | girls plant?
		*Jaden | girls? boys?
		Jadon | boys bible
		Jael | girls? boys? bible
		Jagger | boys
		Jago | boys
		Jai | boys?
		Jaiden | boys?
		*Jaime | girls? boys?
		*Jake | boys
		Jakob | boys
		Jalen | boys
		Jamaal | boys
		*Jamal | boys
		*James | boys top president bible
		*Jameson | boys
		Jami | girls
		*Jamie | girls? boys?
		Jamil | boys
		Jamila | girls
		Jamison | boys
		*Jan | girls? boys?
		Jana | girls
		*Jane | girls
		Janelle | girls
		*Janet | girls
		Janette | girls
		Janey | girls
		*Janice | girls
		Janie | girls
		Janine | girls
		Janis | girls
		January | girls
		Japheth | boys bible
		Jaqueline | girls
		*Jared | boys bible
		Jarred | boys
		Jarrett | boys
		Jarrod | boys
		Jarvis | boys
		Jase | boys
		Jasmin | girls plant?
		*Jasmine | girls plant
		*Jason | boys top bible
		*Jasper | boys
		*Javier | boys
		Jax | boys
		*Jaxon | boys
		Jaxson | boys
		*Jay | boys
		Jayce | boys
		Jaycee | girls?
		Jayda | girls
		*Jayden | boys top
		Jayla | girls
		Jaylen | boys?
		Jayme | girls?
		Jayne | girls
		Jayson | boys
		Jazmin | girls plant?
		Jazmine | girls plant?
		*Jean | girls boys?
		*Jeanette | girls
		Jeanie | girls
		Jeanine | girls
		Jean-Luc | boys
		*Jeanne | girls
		Jeannette | girls
		Jeannie | girls
		Jeannine | girls
		Jean-Paul | boys
		Jeb | boys
		*Jed | boys
		Jedediah | boys bible?
		Jedidiah | boys bible
		*Jeff | boys
		*Jefferson | boys
		Jeffery | boys
		*Jeffrey | boys top
		Jem | girls? boys?
		*Jemima | girls bible
		Jemma | girls
		*Jen | girls?
		Jena | girls
		Jenifer | girls
		*Jenna | girls
		*Jennie | girls
		*Jennifer | girls top
		*Jenny | girls
		Jens | boys
		Jensen | boys?
		Jenson | boys
		Jerald | boys
		*Jeremiah | boys bible
		*Jeremy | boys bible?
		Jeri | girls
		Jericho | boys
		*Jermaine | boys
		*Jerome | boys
		*Jerry | boys president?
		*Jess | boys
		*Jesse | boys bible
		*Jessica | girls top
		*Jessie | girls? boys?
		*Jesus | boys bible
		Jet | boys
		*Jethro | boys bible
		Jett | boys
		*Jewel | girls?
		Jewell | girls?
		Jez | boys
		*Jezebel | girls bible
		*Jill | girls
		*Jillian | girls
		*Jim | boys
		Jimmie | boys?
		*Jimmy | boys president
		Jin | boys?
		*Jo | girls
		Joab | boys bible
		*Joan | girls boys? top
		Joanie | girls
		*Joann | girls
		*Joanna | girls bible
		*Joanne | girls
		Joao | boys
		Joaquin | boys
		*Job | boys bible
		*Jocelyn | girls
		Jodi | girls
		*Jodie | girls? boys?
		*Jody | girls? boys?
		*Joe | boys president
		*Joel | boys bible
		Joelle | girls
		*Joey | girls? boys?
		Johan | boys
		Johann | boys
		*Johanna | girls
		Johannes | boys
		*John | boys top president bible
		Johnathan | boys
		Johnathon | boys
		Johnie | boys?
		Johnnie | girls? boys?
		*Johnny | boys
		Joleen | girls
		*Jolene | girls
		Jolie | girls
		*Jon | boys
		*Jonah | boys bible
		Jonas | boys bible?
		*Jonathan | boys bible
		Jonathon | boys
		*Joni | girls
		Jonny | boys
		Jools | girls? boys?
		*Jordan | girls? boys?
		Jordon | boys?
		Jordyn | girls
		*Jorge | boys
		Jorja | girls
		*Jose | boys bible?
		Josef | boys
		Josefina | girls
		Joselyn | girls
		*Joseph | boys top president? bible
		*Josephine | girls
		Josette | girls
		*Josh | boys
		*Joshua | boys top bible
		*Josiah | boys bible
		*Josie | girls
		Joss | girls? boys?
		Josue | boys
		Journey | girls
		*Joy | girls
		*Joyce | girls
		*Juan | boys
		Juana | girls
		*Juanita | girls
		*Judah | boys bible
		*Judas | boys bible
		*Judd | boys
		*Jude | boys bible
		Judi | girls
		*Judith | girls top bible
		Judson | boys
		*Judy | girls
		*Jules | girls? boys?
		*Julia | girls bible
		*Julian | boys
		Juliana | girls
		Julianna | girls
		Julianne | girls
		*Julie | girls top
		Julien | boys
		*Juliet | girls
		Juliette | girls
		Julio | boys
		Julissa | girls
		*Julius | boys bible
		Jun | boys
		*June | girls
		*Junior | boys
		*Juniper | girls plant
		*Juno | girls?
		*Justice | girls? boys?
		*Justin | boys top
		Justina | girls
		*Justine | girls
		Justus | boys bible
		Kacey | girls?
		Kaci | girls
		Kade | boys
		Kaden | boys
		*Kai | girls? boys?
		Kaia | girls
		Kaiden | boys
		Kailani | girls
		Kailey | girls
		*Kaitlin | girls
		*Kaitlyn | girls
		Kaitlynn | girls
		Kaleb | boys
		Kaleigh | girls
		Kali | girls
		Kallie | girls
		Kalvin | boys
		Kamal | boys
		*Kamala | girls
		Kamden | boys
		Kameron | boys?
		Kamila | girls
		Kamryn | girls?
		Kandace | girls
		Kane | boys
		*Kanye | boys
		*Kara | girls
		Karan | girls?
		*Kareem | boys
		*Karen | girls top
		Kari | girls
		Karim | boys
		Karin | girls
		Karina | girls
		Karissa | girls
		*Karl | boys
		*Karla | girls
		Karly | girls
		Karma | girls
		Karson | boys
		Karter | boys?
		Karyn | girls
		Kasey | girls?
		Kash | boys
		Kassandra | girls
		Kassidy | girls
		*Kat | girls
		Katarina | girls
		*Kate | girls
		Katelin | girls
		*Katelyn | girls
		Katelynn | girls
		Katerina | girls
		Kath | girls
		Katharina | girls
		*Katharine | girls
		*Katherine | girls
		*Kathleen | girls top
		*Kathryn | girls
		*Kathy | girls
		*Katie | girls
		Katniss | girls
		*Katrina | girls
		Katy | girls
		Katya | girls
		Kavita | girls
		*Kay | girls
		Kaya | girls
		Kayden | boys
		Kaye | girls
		*Kayla | girls
		*Kaylee | girls
		Kayleigh | girls
		Kaylie | girls
		Kaz | boys
		*Keanu | boys
		Keaton | boys
		*Keegan | boys
		Keelan | boys
		Keeley | girls
		Keelin | girls
		Keely | girls
		Keenan | boys
		Kehlani | girls
		Keir | boys
		*Keira | girls
		Keiran | boys
		*Keisha | girls
		*Keith | boys
		Kellan | boys
		Kellen | boys
		Kelley | girls?
		Kelli | girls
		Kellie | girls
		*Kelly | girls? boys? top
		*Kelsey | girls
		*Kelvin | boys
		*Ken | boys
		Kenan | boys bible
		Kendal | girls?
		*Kendall | girls?
		*Kendra | girls
		*Kendrick | boys
		Kenji | boys
		Kenna | girls
		*Kennedy | girls
		*Kenneth | boys
		*Kenny | boys
		*Kent | boys
		Kenya | girls
		Kenyatta | girls? boys?
		Kenzie | girls
		Keri | girls
		*Kermit | boys
		Kerri | girls
		*Kerry | girls? boys?
		Keturah | girls bible
		Kev | boys
		*Kevin | boys
		Keziah | girls bible
		Khadija | girls
		Khadijah | girls
		Khaled | boys
		Khaleesi | girls
		Khalid | boys
		Khalil | boys
		Khloe | girls
		Kia | girls
		Kian | boys
		Kiana | girls
		Kiara | girls
		Kiera | girls
		*Kieran | boys
		Kieron | boys
		Kiersten | girls
		Kiley | girls
		Killian | boys
		*Kim | girls? boys?
		Kimberlee | girls
		Kimberley | girls
		*Kimberly | girls top
		Kimi | girls?
		*King | boys
		Kingsley | boys
		*Kingston | boys
		Kinley | girls
		Kinsley | girls
		Kip | boys
		Kira | girls
		Kirby | girls? boys?
		*Kirk | boys
		*Kirsten | girls
		Kirstie | girls
		Kirsty | girls
		Kisha | girls
		*Kit | girls? boys?
		*Kitty | girls
		*Klaus | boys
		Knox | boys
		Koa | boys
		*Kobe | boys
		Kody | boys
		Kofi | boys
		Konrad | boys
		Konstantinos | boys
		Korey | boys?
		Kory | boys
		Kourtney | girls
		*Kris | girls? boys?
		Krishna | girls? boys?
		Krista | girls
		Kristal | girls
		*Kristen | girls
		Kristi | girls
		Kristian | girls? boys?
		Kristie | girls
		*Kristin | girls
		*Kristina | girls
		Kristine | girls
		Kristofer | boys
		Kristoff | boys
		Kristoffer | boys
		Kristopher | boys
		Kristy | girls
		*Krystal | girls
		Krystle | girls
		*Kurt | boys
		Kurtis | boys
		Kwame | boys
		Ky | boys
		Kya | girls
		Kyla | girls
		*Kyle | boys
		Kylee | girls
		Kyleigh | girls
		Kyler | boys
		Kylian | boys
		*Kylie | girls
		Kylo | boys
		Kym | girls
		Kyra | girls
		Kyrie | boys?
		Lacey | girls
		Lachlan | boys
		Laci | girls
		Lacy | girls?
		Ladonna | girls
		Lafayette | boys
		Laila | girls
		Lainey | girls
		Lakeisha | girls
		Lakshmi | girls
		Lamar | boys
		Lamont | boys
		Lana | girls
		*Lance | boys
		*Lancelot | boys
		Landen | boys
		*Landon | boys
		*Lane | boys
		Laney | girls
		Langston | boys
		*Lara | girls
		Larissa | girls
		*Larry | boys top
		*Lars | boys
		Latasha | girls
		Latisha | girls
		Latonya | girls
		Latoya | girls
		*Laura | girls top
		*Laurel | girls plant
		*Lauren | girls top
		*Laurence | boys
		Laurent | boys
		*Laurie | girls
		Lauryn | girls
		*Lavender | girls plant
		Laverne | girls?
		Lavinia | girls
		*Lawrence | boys
		Lawson | boys
		*Layla | girls
		Layne | boys?
		Layton | boys
		*Lazarus | boys bible
		*Lea | girls
		*Leah | girls bible
		Leandro | boys
		Leann | girls
		Leanna | girls
		Leanne | girls
		*Lee | girls? boys?
		Leeann | girls
		Legend | boys
		*Leia | girls
		Leif | boys
		*Leigh | girls?
		Leighton | girls? boys?
		*Leila | girls
		*Leilani | girls
		Lela | girls
		Leland | boys
		Lemuel | boys bible
		*Len | boys
		*Lena | girls
		Leni | girls
		Lennie | girls? boys?
		Lennon | girls? boys?
		Lennox | boys?
		Lenny | boys
		Lenora | girls
		Lenore | girls
		*Leo | boys
		Leola | girls
		*Leon | boys
		*Leona | girls
		*Leonard | boys
		*Leonardo | boys
		Leonel | boys
		*Leonidas | boys
		Leonie | girls
		Leonora | girls
		*Leopold | boys
		*Leroy | boys
		Les | boys
		*Lesley | girls?
		*Leslie | girls? boys? president?
		*Lester | boys
		Letha | girls
		Leticia | girls
		Letitia | girls
		Lettie | girls
		Lev | boys
		*Levi | boys bible
		*Lewis | boys
		Lex | boys
		Lexi | girls
		Lexie | girls
		Lexus | girls
		Li | girls?
		Lia | girls
		*Liam | boys top
		Liana | girls
		Lianne | girls
		*Libby | girls
		Liberty | girls
		Lidia | girls
		Liesl | girls
		Lila | girls
		*Lilac | girls plant
		Lilah | girls
		Lilia | girls plant?
		Lilian | girls
		Liliana | girls
		*Lilibet | girls
		Lilith | girls bible?
		*Lillian | girls top
		Lilliana | girls
		Lillie | girls plant?
		*Lilly | girls plant?
		*Lily | girls plant
		Lin | girls? boys?
		Lina | girls
		*Lincoln | boys
		*Linda | girls top
		*Linden | boys? plant
		*Lindsay | girls boys?
		*Lindsey | girls
		Linnea | girls plant?
		*Linus | boys bible
		Linwood | boys
		*Lionel | boys
		*Lisa | girls top
		Lisette | girls
		Liv | girls
		Livia | girls
		*Liz | girls
		*Liza | girls
		Lizbeth | girls
		*Lizzie | girls
		Llewellyn | boys
		*Lloyd | boys
		*Logan | boys top
		*Lois | girls bible
		Loki | boys
		*Lola | girls
		Lolita | girls
		Lon | boys
		*London | girls?
		Londyn | girls
		Lonnie | boys
		Lora | girls
		Loraine | girls
		Lorcan | boys
		Lorelai | girls
		Lorelei | girls
		Loren | girls? boys?
		Lorena | girls
		Lorene | girls
		*Lorenzo | boys
		Loretta | girls
		*Lori | girls top
		Lorie | girls
		Lorna | girls
		*Lorraine | girls
		Lorrie | girls
		*Lot | boys bible
		*Lottie | girls
		Lotus | girls plant
		*Lou | girls? boys?
		Louella | girls
		*Louie | boys
		*Louis | boys
		Louisa | girls
		*Louise | girls
		Lourdes | girls
		Lowell | boys
		Lowri | girls
		Loyd | boys
		Luann | girls
		Luc | boys
		*Luca | girls? boys
		*Lucas | boys top bible
		Lucca | boys
		*Lucia | girls
		Lucian | boys
		Luciana | girls
		Luciano | boys
		Lucie | girls
		Lucien | boys
		Lucifer | boys bible?
		Lucile | girls
		*Lucille | girls
		*Lucinda | girls
		*Lucius | boys bible
		Lucky | boys?
		*Lucretia | girls
		*Lucy | girls
		Ludo | boys
		Ludovic | boys
		*Ludwig | boys
		Luella | girls
		*Luigi | boys
		*Luis | boys
		Luisa | girls
		Luka | boys
		Lukas | boys
		*Luke | boys bible
		Lula | girls
		*Lulu | girls
		*Luna | girls top
		Lupe | girls?
		Lupita | girls
		*Luther | boys
		Lux | girls? boys?
		Luz | girls
		*Lydia | girls bible
		Lyla | girls
		*Lyle | boys
		Lyn | girls?
		Lynda | girls
		Lyndon | boys president
		Lyndsey | girls
		Lynette | girls
		*Lynn | girls? boys?
		*Lynne | girls
		Lynsey | girls
		Lyra | girls
		Lyric | girls?
		*Mabel | girls
		Mable | girls
		Mac | boys
		Maci | girls
		Macie | girls
		Mack | boys
		*Mackenzie | girls boys?
		Macy | girls
		Madalyn | girls
		Maddie | girls
		Maddison | girls
		Maddox | boys
		*Madeleine | girls
		*Madeline | girls
		*Madelyn | girls
		*Madge | girls
		Madilyn | girls
		*Madison | girls top
		*Madonna | girls
		*Mae | girls
		Maeve | girls
		Magda | girls
		Magdalena | girls
		Magdalene | girls bible?
		*Maggie | girls
		*Magnolia | girls plant
		*Magnus | boys
		Mags | girls
		Mahalia | girls
		Mahmoud | boys
		Mai | girls
		Maia | girls
		Mairead | girls
		Mairi | girls
		*Maisie | girls
		Maisy | girls
		Major | boys
		Makayla | girls
		Makenna | girls
		Makenzie | girls
		Mal | boys
		*Malachi | boys bible
		Malachy | boys
		*Malcolm | boys
		*Malia | girls
		Malik | boys
		Malinda | girls
		Malka | girls
		Mallory | girls
		Mamie | girls
		Mandi | girls
		*Mandy | girls
		Manfred | boys
		Manny | boys
		*Manuel | boys
		Manuela | girls
		*Maple | girls plant
		Mara | girls bible?
		*Marc | boys
		Marcel | boys
		Marceline | girls
		Marcella | girls
		Marcello | boys
		Marcellus | boys
		Marcelo | boys
		Marci | girls
		*Marcia | girls
		Marcie | girls
		*Marco | boys
		Marcos | boys
		*Marcus | boys bible
		Marcy | girls
		Maren | girls
		*Margaret | girls top
		*Margarita | girls
		Margaux | girls
		*Marge | girls
		Margery | girls
		*Margie | girls
		Margo | girls
		*Margot | girls
		*Marguerite | girls plant
		Mari | girls
		*Maria | girls
		*Mariah | girls
		Mariam | girls
		Marian | girls
		*Mariana | girls
		Marianna | girls
		*Marianne | girls
		Maribel | girls
		Maricela | girls
		*Marie | girls top
		Mariel | girls
		*Marigold | girls plant
		*Marilyn | girls
		*Marina | girls
		*Mario | boys
		*Marion | girls? boys?
		Marisa | girls
		Marisela | girls
		Marisol | girls
		Marissa | girls
		Maritza | girls
		*Marjorie | girls
		Marjory | girls
		*Mark | boys top bible
		Marko | boys
		Markus | boys
		Marla | girls
		Marlee | girls
		Marlena | girls
		*Marlene | girls
		*Marley | girls?
		Marlin | boys
		*Marlon | boys
		Marmaduke | boys
		Marnie | girls
		Marquis | boys
		Marquise | boys
		*Marsha | girls
		*Marshall | boys
		Marta | girls
		*Martha | girls bible
		*Martin | boys president
		Martina | girls
		*Marty | boys?
		Martyn | boys
		Marv | boys
		Marva | girls
		*Marvin | boys
		*Mary | girls top bible
		Maryam | girls
		*Maryann | girls
		Maryanne | girls
		Maryellen | girls
		Maryjane | girls
		Marylou | girls
		*Mason | boys top
		Massimiliano | boys
		Massimo | boys
		*Mateo | boys top
		Mathew | boys bible?
		Mathias | boys bible?
		Mathilda | girls
		Mathilde | girls
		Matias | boys
		*Matilda | girls
		*Matt | boys
		Matteo | boys
		*Matthew | boys top bible
		Matthias | boys bible
		Mattie | girls
		*Maud | girls
		*Maude | girls
		Maura | girls
		*Maureen | girls
		*Maurice | boys
		Mauricio | boys
		*Maverick | boys
		*Mavis | girls
		*Max | boys
		Maxim | boys
		*Maximilian | boys
		Maximiliano | boys
		Maximillian | boys
		Maximus | boys
		*Maxine | girls
		*Maxwell | boys
		*May | girls
		*Maya | girls
		Maybelle | girls
		Maynard | boys
		Mayra | girls
		Mckenna | girls
		Mckenzie | girls
		Mckinley | girls? boys?
		Meadow | girls
		Meagan | girls
		Meaghan | girls
		Meera | girls
		*Meg | girls
		*Megan | girls top
		*Meghan | girls
		Mehmet | boys
		Mei | girls
		*Mel | girls? boys?
		*Melania | girls
		*Melanie | girls
		Melba | girls
		Melina | girls
		*Melinda | girls
		Melisa | girls
		*Melissa | girls top plant?
		Melodie | girls
		*Melody | girls
		*Melvin | boys
		Memphis | boys?
		Menachem | boys
		*Mercedes | girls
		Mercy | girls
		*Meredith | girls boys?
		Merida | girls
		Merle | girls? boys?
		*Merlin | boys
		Merrick | boys
		Merritt | boys?
		Merry | girls
		Mervin | boys
		Mervyn | boys
		*Meryl | girls
		Meshach | boys bible
		Messiah | boys bible?
		*Methuselah | boys bible
		Mhairi | girls
		*Mia | girls top
		*Micah | girls? boys? bible
		*Michael | boys top bible
		*Michaela | girls
		Micheal | boys
		Michel | girls? boys?
		*Michelangelo | boys
		*Michele | girls boys?
		*Michelle | girls top
		*Mick | boys
		*Mickey | boys?
		*Miguel | boys
		Mikaela | girls
		Mikayla | girls
		*Mike | boys
		Mikey | boys
		Mikhail | boys
		*Mila | girls
		Milan | boys?
		*Mildred | girls top
		Milena | girls
		*Miles | boys
		*Miley | girls
		*Millard | boys president
		Miller | boys?
		*Millicent | girls
		*Millie | girls
		*Milo | boys
		Milos | boys
		*Milton | boys
		Mimi | girls
		Mina | girls
		*Mindy | girls
		*Minerva | girls
		*Minnie | girls top
		Mira | girls
		Miracle | girls
		*Miranda | girls
		*Miriam | girls bible
		Misha | girls? boys?
		*Misty | girls
		*Mitch | boys
		*Mitchell | boys
		Mitzi | girls
		Mo | boys?
		*Moana | girls
		Moe | boys
		*Mohamed | boys
		Mohammad | boys
		*Mohammed | boys
		Moira | girls
		Moises | boys
		Mollie | girls
		*Molly | girls
		*Mona | girls
		*Monica | girls
		Monika | girls
		*Monique | girls
		Monroe | boys?
		Montague | boys
		Montana | girls?
		Monte | boys
		*Montgomery | boys
		Montserrat | girls
		*Monty | boys
		Morag | girls
		Mordecai | boys bible
		Mordechai | boys
		*Morgan | girls? boys?
		Moriah | girls
		*Morris | boys
		*Mortimer | boys
		Morton | boys
		Morty | boys
		Morwenna | girls
		*Moses | boys bible
		Moshe | boys
		*Moss | boys plant
		Moya | girls
		*Muhammad | boys
		Muhammed | boys
		Mungo | boys
		Murdo | boys
		*Muriel | girls
		Murphy | girls? boys?
		*Murray | boys
		Musa | boys
		Mustafa | boys
		*Mya | girls
		Myfanwy | girls
		Myla | girls
		*Myles | boys
		Mylo | boys
		Myra | girls
		Myrna | girls
		Myron | boys
		*Myrtle | girls plant
		*Nadia | girls
		*Nadine | girls
		Nadir | boys
		Nala | girls
		*Nan | girls
		*Nancy | girls top
		Nanette | girls
		Nannie | girls
		*Naomi | girls bible
		*Napoleon | boys
		Nash | boys
		Nat | boys
		*Natalia | girls
		*Natalie | girls
		*Natasha | girls
		*Nate | boys
		Nathalie | girls
		*Nathan | boys bible
		Nathanael | boys bible
		*Nathaniel | boys bible?
		Nayeli | girls
		*Neal | boys
		*Ned | boys
		Neha | girls
		*Nehemiah | boys bible
		*Neil | boys
		Nelda | girls
		*Nell | girls
		*Nellie | girls
		Nelly | girls
		*Nelson | boys
		Neo | boys
		Nero | boys
		Nerys | girls
		Nettie | girls
		Nev | boys
		Neva | girls
		*Nevaeh | girls
		Neve | girls
		*Neville | boys
		Newton | boys
		Neymar | boys
		Ngozi | girls
		Nia | girls
		*Niall | boys
		Niamh | girls
		Nic | boys
		*Nicholas | boys top bible?
		Nichole | girls
		*Nick | boys
		Nicki | girls
		Nickolas | boys
		Nicky | girls? boys?
		*Nico | boys
		Nicodemus | boys bible
		Nicola | girls? boys?
		*Nicolas | boys bible
		*Nicole | girls top
		Nicolette | girls
		Niels | boys
		*Nigel | boys
		Nigella | girls plant
		Nik | boys
		Nikhil | boys
		Niki | girls
		*Nikita | girls? boys?
		Nikki | girls
		Niko | boys
		Nikola | girls? boys?
		Nikolai | boys
		Nikolas | boys
		Nila | girls
		Niles | boys
		Nils | boys
		*Nina | girls
		Nisha | girls
		Nita | girls
		Noa | girls? bible?
		*Noah | boys top bible
		Noam | boys
		Noble | boys
		Noe | boys bible?
		*Noel | girls? boys?
		Noelani | girls
		Noelle | girls
		Noemi | girls
		Nola | girls
		*Nolan | boys
		Nona | girls
		Noor | girls
		*Nora | girls
		Norah | girls
		Norbert | boys
		Noreen | girls
		Norm | boys
		*Norma | girls
		*Norman | boys
		Norris | boys
		Norton | boys
		*Nova | girls
		Novak | boys
		Nuala | girls
		Nuria | girls
		Nya | girls
		Nye | boys
		Nyla | girls
		Oakley | girls? boys?
		*Obadiah | boys bible
		Octavia | girls
		Octavio | boys
		Octavius | boys
		Odessa | girls
		Odette | girls
		*Odin | boys
		Oisin | boys
		Oksana | girls
		Ola | girls
		*Olaf | boys
		Ole | boys
		Oleg | boys
		*Olga | girls
		*Olive | girls plant
		*Oliver | boys top
		*Olivia | girls top
		Olivier | boys
		*Ollie | girls? boys?
		*Olly | boys
		Olwen | girls
		Olympia | girls
		Om | boys
		*Omar | boys bible
		Ona | girls
		Oona | girls
		Oonagh | girls
		*Opal | girls
		*Ophelia | girls
		*Oprah | girls
		Ora | girls?
		Orchid | girls plant
		Oren | boys bible
		Ori | boys?
		Orion | boys
		Orla | girls
		Orlaith | girls
		*Orlando | boys
		*Orson | boys
		Orville | boys
		Osama | boys
		Osbert | boys
		*Oscar | boys
		Osvaldo | boys
		*Oswald | boys
		*Otis | boys
		Ottilie | girls
		*Otto | boys
		Owain | boys
		*Owen | boys
		Oz | boys
		Ozzie | boys?
		*Ozzy | boys
		*Pablo | boys
		Paco | boys
		*Paddy | girls? boys?
		Padraig | boys
		*Paige | girls
		*Paisley | girls
		Palmer | girls? boys?
		*Paloma | girls
		*Pam | girls
		*Pamela | girls top
		*Pandora | girls
		*Pansy | girls plant
		Paola | girls
		Paolo | boys
		*Paris | girls?
		*Parker | girls? boys?
		Pascal | boys
		*Pat | girls? boys?
		Patience | girls
		*Patrice | girls
		*Patricia | girls top
		Patricio | boys
		*Patrick | boys
		*Patsy | girls
		*Patti | girls
		Pattie | girls
		*Patty | girls
		*Paul | boys bible
		*Paula | girls
		*Paulette | girls
		Paulina | girls
		*Pauline | girls
		Paulo | boys
		Pavel | boys
		Paxton | boys
		Payton | girls? boys?
		*Pearl | girls
		*Pedro | boys
		*Peg | girls
		*Peggy | girls
		*Penelope | girls
		*Penny | girls
		Peony | girls plant
		Pepe | boys
		Pepper | girls plant?
		*Percival | boys
		*Percy | boys
		Perdita | girls
		Peregrine | boys?
		Perla | girls
		*Perry | boys
		*Persephone | girls
		Perseus | boys
		Petal | girls plant?
		*Pete | boys
		*Peter | boys bible
		*Petra | girls
		Petronella | girls
		*Petunia | girls plant
		*Peyton | girls? boys?
		*Phil | boys
		*Philip | boys bible
		*Philippa | girls
		Philippe | boys
		*Phillip | boys bible?
		Phillipa | girls
		Philomena | girls
		*Phineas | boys bible?
		*Phoebe | girls bible
		*Phoenix | girls? boys?
		Phyllida | girls
		*Phyllis | girls
		Pia | girls
		Pierce | boys
		*Pierre | boys
		*Piers | boys
		Pilar | girls
		Piotr | boys
		Pip | girls? boys?
		*Piper | girls
		*Pippa | girls
		Pixie | girls
		*Polly | girls
		Pooja | girls
		*Poppy | girls plant
		Porsha | girls
		Porter | boys
		*Portia | girls
		Posy | girls plant?
		Precious | girls
		*Presley | girls?
		*Preston | boys
		*Primrose | girls plant
		Prince | boys
		Princess | girls
		Princeton | boys
		*Priscilla | girls bible
		Priya | girls
		Priyanka | girls
		*Prudence | girls
		Prue | girls
		Prunella | girls
		Queen | girls
		*Queenie | girls
		*Quentin | boys
		*Quincy | girls? boys?
		*Quinn | girls? boys?
		Quinton | boys
		Rab | boys
		*Rachael | girls bible?
		*Rachel | girls top bible
		Rachelle | girls
		Rae | girls
		Raegan | girls
		Raelynn | girls
		Rafa | boys
		*Rafael | boys
		Rafe | boys
		Rafferty | boys
		Ragnar | boys
		Raheem | boys
		Rahul | boys
		Raiden | boys
		Raina | girls
		Rainer | boys
		*Raj | boys
		Rajesh | boys
		Raleigh | girls? boys?
		*Ralph | boys
		Ralphie | boys
		Ramiro | boys
		*Ramon | boys
		*Ramona | girls
		Ramsay | boys
		Ramsey | boys?
		Randal | boys
		*Randall | boys
		Randi | girls
		*Randolph | boys
		*Randy | boys
		Rani | girls
		Rania | girls
		Raoul | boys
		*Raphael | boys bible?
		*Raquel | girls
		Rashad | boys
		Rashid | boys
		Raul | boys
		*Raven | girls
		Ravi | boys
		*Ray | boys
		Rayan | boys
		*Raymond | boys
		*Reagan | girls?
		Reba | girls bible?
		*Rebecca | girls top bible
		*Rebekah | girls bible
		Reece | boys?
		*Reed | boys plant
		*Reese | girls? boys?
		Reg | boys
		Regan | girls?
		*Reggie | boys
		*Regina | girls
		*Reginald | boys
		Reid | boys
		Reign | girls?
		Reilly | girls? boys?
		Reina | girls
		Remi | girls?
		Remington | girls? boys?
		Remy | girls? boys?
		Ren | boys?
		Rena | girls
		Renata | girls
		*Rene | girls? boys?
		*Renee | girls
		Retha | girls
		*Reuben | boys bible
		*Rex | boys
		Rey | boys
		Reyna | girls
		Reynaldo | boys
		Reza | boys
		Rhea | girls
		*Rhett | boys
		Rhianna | girls
		Rhiannon | girls
		Rhoda | girls bible
		Rhodri | boys
		Rhona | girls
		*Rhonda | girls
		Rhydian | boys
		*Rhys | boys
		Ria | girls
		Rian | girls? boys?
		*Ricardo | boys
		Rich | boys
		*Richard | boys top president
		Richie | boys
		*Rick | boys
		Rickey | boys
		Rickie | girls? boys?
		*Ricky | boys
		Rico | boys
		Ridley | girls? boys?
		Rigoberto | boys
		*Rihanna | girls
		*Riley | girls? boys?
		Rina | girls
		*Ringo | boys
		Rio | girls? boys?
		Rishi | boys
		*Rita | girls
		Ritchie | boys
		*River | girls? boys?
		Roald | boys
		*Rob | boys
		*Robbie | girls? boys?
		*Robby | boys
		*Robert | boys top
		*Roberta | girls
		*Roberto | boys
		*Robin | girls? boys?
		*Robyn | girls
		*Rocco | boys
		*Rochelle | girls
		Rocio | girls
		*Rocky | boys
		*Rod | boys
		*Roderick | boys
		Rodger | boys
		*Rodney | boys
		Rodolfo | boys
		Rodrigo | boys
		Rogelio | boys
		*Roger | boys
		Rohan | boys
		Rohit | boys
		Roisin | girls
		*Roland | boys
		Rolando | boys
		Rollo | boys
		Roma | girls
		*Roman | boys
		*Romeo | boys
		Romilly | girls
		Romy | girls
		*Ron | boys president?
		*Ronald | boys top president
		Ronaldo | boys
		Ronan | boys
		Ronda | girls
		Ronin | boys
		*Ronnie | boys
		Ronny | boys
		*Roosevelt | boys
		*Rory | girls? boys?
		*Rosa | girls plant?
		Rosalee | girls
		Rosalia | girls
		*Rosalie | girls
		Rosalina | girls
		*Rosalind | girls
		Rosalinda | girls
		Rosalyn | girls
		*Rosamund | girls
		Rosanna | girls
		Rosanne | girls
		Rosario | girls? boys?
		Roscoe | boys
		*Rose | girls plant
		Roseanne | girls
		Rosella | girls
		Roselyn | girls
		*Rosemarie | girls plant?
		*Rosemary | girls plant
		Rosetta | girls
		*Rosie | girls plant?
		Rosina | girls
		Rosita | girls
		Roslyn | girls
		*Ross | boys
		*Rowan | girls? boys? plant
		*Rowena | girls
		*Roxanne | girls
		Roxie | girls
		*Roxy | girls
		*Roy | boys
		Royal | boys?
		Royce | boys
		Royston | boys
		Ruairi | boys
		*Ruben | boys
		*Ruby | girls
		*Rudolph | boys
		*Rudy | boys
		Rudyard | boys
		Rue | girls? plant
		*Rufus | boys bible
		*Rupert | boys
		*Russ | boys
		Russel | boys
		*Russell | boys
		*Rusty | boys
		*Ruth | girls top bible
		*Rutherford | boys president
		Ruthie | girls
		*Ryan | boys
		*Ryder | boys
		Ryker | boys
		Rylan | boys?
		Rylee | girls
		Ryleigh | girls
		Rylie | girls
		Sabina | girls
		Sabine | girls
		*Sabrina | girls
		Sacha | girls? boys?
		Sade | girls
		*Sadie | girls
		*Saffron | girls plant?
		*Sage | girls? boys? plant
		Saige | girls
		Sakura | girls plant?
		*Sal | boys
		Salim | boys bible?
		Sallie | girls
		*Sally | girls
		*Salma | girls bible?
		Salman | boys
		Salome | girls bible
		*Salvador | boys
		*Salvatore | boys
		*Sam | boys
		*Samantha | girls top
		Samara | girls
		Samir | boys
		Samira | girls
		Sammie | girls? boys?
		*Sammy | boys
		*Samson | boys bible
		*Samuel | boys bible
		Sandeep | boys
		Sander | boys
		Sandi | girls
		*Sandra | girls top
		*Sandy | girls? boys?
		Sanjay | boys
		Sanjeev | boys
		Sansa | girls
		Santa | girls
		Santana | girls? boys?
		*Santiago | boys
		Santino | boys
		Santos | boys?
		Saoirse | girls
		Sapphire | girls
		*Sara | girls bible?
		*Sarah | girls top bible
		Sarai | girls bible
		Sarina | girls
		*Sasha | girls boys?
		Saskia | girls
		*Saul | boys bible
		Saundra | girls
		Savanna | girls
		*Savannah | girls
		*Sawyer | boys?
		*Scarlet | girls
		*Scarlett | girls
		Schuyler | girls? boys?
		Scot | boys
		*Scott | boys top
		Scottie | girls? boys?
		*Scotty | boys
		Scout | girls?
		*Seamus | boys
		*Sean | boys
		Seb | boys
		*Sebastian | boys
		Sebastien | boys
		Selah | girls
		*Selena | girls
		Selene | girls
		Selina | girls
		Selma | girls
		Selwyn | boys
		Senna | girls plant
		Septimus | boys
		Sequoia | girls? plant
		Seraphina | girls
		Seren | girls
		*Serena | girls
		Serenity | girls
		Serge | boys
		Sergei | boys
		*Sergio | boys
		*Seth | boys bible
		*Seymour | boys
		Shadrach | boys bible
		*Shakira | girls
		Shana | girls
		*Shane | boys
		Shania | girls
		Shanice | girls
		Shanika | girls
		Shaniqua | girls
		Shanna | girls
		*Shannon | girls? boys?
		Shanti | girls
		*Shaquille | boys
		Shari | girls
		Sharlene | girls
		*Sharon | girls top
		Sharron | girls
		*Shaun | boys
		Shauna | girls
		*Shawn | boys
		Shawna | girls
		Shay | girls? boys?
		Shayla | girls
		Shayna | girls
		Shayne | boys?
		Shea | girls? boys?
		Sheena | girls
		*Sheila | girls
		*Shelby | girls
		*Sheldon | boys
		Shelia | girls
		Shelley | girls
		*Shelly | girls
		Shem | boys bible
		Sheri | girls
		Sheridan | girls?
		*Sherlock | boys
		*Sherman | boys
		Sherri | girls
		Sherrie | girls
		*Sherry | girls
		Sherwin | boys
		Sheryl | girls
		Shiloh | girls? boys? bible?
		*Shirley | girls boys? top
		Shiva | boys?
		Shivani | girls
		Shona | girls
		Shoshana | girls
		Shreya | girls
		Sia | girls
		Sian | girls
		Sibyl | girls
		*Sid | boys
		Siddharth | boys
		*Sidney | girls? boys?
		Siegfried | boys
		*Sienna | girls
		*Sierra | girls
		*Sigmund | boys
		Sigrid | girls
		*Silas | boys bible
		Silvester | boys
		*Silvia | girls
		Simeon | boys bible
		*Simon | boys bible
		Simona | girls
		*Simone | girls boys?
		*Sinead | girls
		*Siobhan | girls
		Sky | girls?
		*Skye | girls
		Skyla | girls
		*Skylar | girls?
		*Skyler | girls? boys?
		Slade | boys
		Sloan | girls?
		Sloane | girls
		*Socrates | boys
		*Sofia | girls top
		Sofie | girls
		Sol | girls? boys?
		Soleil | girls
		*Solomon | boys bible
		Sondra | girls
		*Sonia | girls
		Sonja | girls
		*Sonny | boys
		Sonya | girls
		*Sophia | girls top
		*Sophie | girls
		Soraya | girls
		Sorcha | girls
		Soren | boys
		*Spencer | boys
		*Spike | boys
		*Stacey | girls boys?
		Staci | girls
		Stacie | girls
		*Stacy | girls? boys?
		Stafford | boys
		*Stan | boys
		Stanford | boys
		*Stanley | boys
		Stanton | boys
		Star | girls
		Starla | girls
		Stavros | boys
		Stefan | boys
		Stefania | girls
		Stefanie | girls
		Stefano | boys
		Steffi | girls
		*Stella | girls
		*Steph | girls
		Stephan | boys
		*Stephanie | girls top
		*Stephen | boys president? bible
		Stephenie | girls
		*Sterling | boys
		Stetson | boys
		*Steve | boys
		*Steven | boys top bible?
		*Stevie | girls? boys?
		*Stewart | boys
		Stig | boys
		Stirling | boys
		Storm | girls? boys?
		Stormy | girls?
		Struan | boys
		*Stu | boys
		*Stuart | boys
		Su | girls
		*Sue | girls
		*Suki | girls
		Sullivan | boys
		*Summer | girls
		Sunil | boys
		Sunita | girls
		Sunny | girls? boys?
		Sunshine | girls
		*Susan | girls top
		Susana | girls
		Susanna | girls bible
		Susannah | girls bible?
		Susanne | girls
		*Susie | girls
		Sutton | girls? boys?
		Suzanna | girls
		*Suzanne | girls
		Suzette | girls
		Suzie | girls
		*Suzy | girls
		*Sven | boys
		Svetlana | girls
		*Sybil | girls
		*Sydney | girls
		*Sylvester | boys
		*Sylvia | girls
		Sylvie | girls
		Tabatha | girls
		Tabby | girls
		*Tabitha | girls bible
		Tad | boys
		Tadhg | boys
		Taj | boys
		Talia | girls
		*Tallulah | girls
		Tamar | girls bible
		*Tamara | girls
		Tami | girls
		Tamika | girls
		Tammi | girls
		Tammie | girls
		*Tammy | girls top
		*Tamsin | girls
		Tania | girls
		Tanisha | girls
		*Tanner | boys
		Tansy | girls plant
		*Tanya | girls
		*Tara | girls
		Tariq | boys
		Tarquin | boys
		Taryn | girls
		Tasha | girls
		Tate | boys
		Tatiana | girls
		Tatum | girls?
		Tatyana | girls
		Tawny | girls
		*Taylor | girls? boys? top
		Teagan | girls
		*Ted | boys president?
		*Teddy | boys president?
		Tegan | girls
		Temperance | girls
		Teo | boys
		*Terence | boys
		*Teresa | girls
		Teri | girls
		Terra | girls
		Terrance | boys
		Terrell | boys
		Terrence | boys
		Terri | girls
		Terrie | girls
		*Terry | girls? boys?
		*Tess | girls
		*Tessa | girls
		Tessie | girls
		Tex | boys
		Thad | boys
		*Thaddeus | boys bible
		Thalia | girls
		*Thea | girls
		*Thelma | girls
		Thelonious | boys
		*Theo | boys
		Theodora | girls
		*Theodore | boys top president
		Theophilus | boys bible
		*Theresa | girls
		*Therese | girls
		Thiago | boys
		Thierry | boys
		Thom | boys
		*Thomas | boys top president bible
		Thomasina | girls
		*Thor | boys
		Thuy | girls
		*Tia | girls
		Tiana | girls
		Tiara | girls
		Tiberius | boys bible
		Tiernan | boys
		Tierney | girls
		*Tiffany | girls
		*Tiger | boys
		*Tilda | girls
		Tillie | girls
		*Tilly | girls
		*Tim | boys
		*Timmy | boys
		Timothee | boys
		*Timothy | boys bible plant?
		*Tina | girls
		Tirzah | girls bible
		Titania | girls
		Tito | boys
		*Titus | boys bible
		*Tobias | boys bible?
		*Toby | girls? boys?
		Tod | boys
		*Todd | boys
		*Tom | boys
		*Tomas | boys
		Tomasz | boys
		Tommie | girls? boys?
		*Tommy | boys
		Tomos | boys
		*Toni | girls
		Tonia | girls
		*Tony | boys
		*Tonya | girls
		Topher | boys
		Tori | girls
		Torquil | boys
		Trace | boys
		*Tracey | girls boys?
		Traci | girls
		Tracie | girls
		*Tracy | girls? boys? top
		*Travis | boys
		Tre | boys
		Tremaine | boys
		*Trent | boys
		*Trenton | boys
		Trev | boys
		*Trevor | boys
		Trey | boys
		Tricia | girls
		Trina | girls
		Trinidad | girls? boys?
		*Trinity | girls
		*Trish | girls
		Trisha | girls
		*Tristan | boys
		Tristen | boys?
		Tristram | boys
		*Trixie | girls
		*Troy | boys
		*Trudy | girls
		*Truman | boys
		Trystan | boys?
		*Tucker | boys
		Tuesday | girls
		*Tulip | girls plant
		Turner | boys
		Twyla | girls
		*Ty | boys
		Tye | boys
		*Tyler | boys top
		Tyra | girls
		Tyree | boys
		Tyrell | boys
		Tyrion | boys
		*Tyrone | boys
		*Tyson | boys
		Ulises | boys
		Ulrich | boys
		Ulrika | girls
		*Ulysses | boys president
		Uma | girls
		Umar | boys
		*Una | girls
		Unity | girls
		Uri | girls? boys bible
		Uriah | boys bible
		Uriel | boys bible
		*Ursula | girls
		*Usain | boys
		Usman | boys
		Vada | girls
		*Val | girls? boys?
		Valarie | girls
		Valencia | girls
		Valentin | boys
		*Valentina | girls
		Valentine | boys?
		Valentino | boys
		Valeria | girls
		*Valerie | girls
		Valery | girls
		*Van | boys
		Vance | boys
		*Vanessa | girls
		Vashti | girls bible
		Vaughan | boys
		Vaughn | boys
		Veda | girls
		Velma | girls
		*Venus | girls
		*Vera | girls
		Verena | girls
		Verity | girls
		Vern | boys
		Verna | girls
		Verne | boys?
		*Vernon | boys
		Verona | girls
		*Veronica | girls plant
		Vi | girls
		Vic | boys
		Vicente | boys
		*Vicki | girls
		Vickie | girls
		*Vicky | girls
		*Victor | boys
		*Victoria | girls
		Vida | girls
		Vienna | girls
		*Viggo | boys
		Vijay | boys
		Vikram | boys
		Viktor | boys
		Vilma | girls
		Vin | boys
		*Vince | boys
		*Vincent | boys
		Vincenzo | boys
		Vinnie | girls? boys?
		*Vinny | boys
		*Viola | girls plant
		*Violet | girls plant
		Virgie | girls
		*Virgil | boys
		*Virginia | girls top
		Vito | boys
		Vittorio | boys
		Viv | girls
		Vivek | boys
		*Vivian | girls boys?
		Viviana | girls
		*Vivien | girls
		Vivienne | girls
		Vlad | boys
		*Vladimir | boys
		Von | boys
		Vonda | girls
		*Wade | boys
		Waldo | boys
		*Walker | boys
		*Wallace | boys
		*Wally | boys
		Walt | boys
		*Walter | boys top
		*Wanda | girls
		Ward | boys
		*Warren | boys president
		Warwick | boys
		Washington | boys
		Waverly | girls?
		Waylon | boys
		*Wayne | boys
		*Wednesday | girls
		Wei | boys?
		Weldon | boys
		*Wendell | boys
		Wendi | girls
		*Wendy | girls
		Werner | boys
		*Wes | boys
		*Wesley | boys
		Westley | boys
		*Weston | boys
		Whitley | girls
		*Whitney | girls
		Wilbert | boys
		*Wilbur | boys
		Wilder | boys
		Wiley | boys
		Wilf | boys
		*Wilfred | boys
		Wilfredo | boys
		Wilfrid | boys
		Wilhelm | boys
		*Wilhelmina | girls
		*Will | boys
		*Willa | girls
		*Willard | boys
		*William | boys top president
		*Willie | girls? boys?
		Willis | boys
		*Willow | girls plant
		*Wilma | girls
		*Wilson | boys
		Wilton | boys
		Winfield | boys
		Winfred | boys
		*Winifred | girls
		*Winnie | girls
		*Winona | girls
		*Winston | boys
		Winter | girls
		Wolf | boys
		*Wolfgang | boys
		*Woodrow | boys president
		*Woody | boys
		Wren | girls?
		Wrenley | girls
		*Wyatt | boys
		Wynter | girls
		Xander | boys
		Xanthe | girls
		*Xavier | boys
		Xenia | girls
		Ximena | girls
		Xiomara | girls
		Yadira | girls
		Yael | girls? boys?
		Yannick | boys
		Yara | girls
		Yasir | boys
		*Yasmin | girls plant?
		Yasmine | girls plant?
		Yasser | boys
		Yehuda | boys
		Yelena | girls
		Yesenia | girls
		*Yoko | girls
		*Yolanda | girls
		Yolande | girls
		Yosef | boys
		Yousef | boys
		Youssef | boys
		Yuki | girls? boys?
		Yul | boys
		Yulia | girls
		*Yuri | girls? boys?
		Yusef | boys
		Yusuf | boys
		Yves | boys
		*Yvette | girls
		*Yvonne | girls
		*Zac | boys
		Zacchaeus | boys bible
		*Zach | boys
		Zachariah | boys bible
		*Zachary | boys president bible?
		Zachery | boys
		*Zack | boys
		Zackary | boys bible?
		Zadie | girls
		Zahra | girls
		Zaid | boys
		Zainab | girls
		Zak | boys
		Zander | boys
		*Zane | boys
		*Zara | girls bible?
		Zayden | boys
		Zayn | boys
		Zaynab | girls
		Zayne | boys
		Zebedee | boys bible
		Zechariah | boys bible
		*Zeke | boys
		*Zelda | girls
		Zen | boys?
		Zena | girls
		Zendaya | girls
		Zenobia | girls
		Zephaniah | boys? bible
		*Zeus | boys
		Zev | boys
		*Ziggy | boys?
		Zinedine | boys
		*Zinnia | girls plant
		*Zion | boys?
		Zipporah | girls bible
		Zlatan | boys
		*Zoe | girls
		*Zoey | girls
		Zofia | girls
		Zola | girls
		Zoltan | boys
		Zora | girls
		Zoran | boys
		Zoya | girls
		Zuleika | girls
		Zuri | girls
	`,
	wrong: [
		{ say: ["Smith", "Jones", "Williams", "Garcia", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Perez", "Sanchez", "Patel", "Nguyen", "Moore", "Robinson", "Hill", "Johnson", "Brown", "White", "Green", "Hall", "Wright", "Kramer", "Newman", "Evans", "Edwards", "Roberts", "Phillips", "Obama", "Trump", "Einstein", "Shakespeare"], why: "We only have that one as a last name." },
		{ say: ["Mom", "Mum", "Mummy", "Mommy", "Dad", "Daddy", "Mother", "Father", "Grandma", "Grandpa", "Granny", "Grandad", "Auntie", "Aunt", "Uncle", "Sister", "Brother", "Mister", "Mr", "Mrs", "Doctor", "Sir", "Baby"], why: "That's what you call somebody, not a first name." },
		{ say: ["Fluffy", "Fido", "Rover", "Spot", "Whiskers", "Mittens", "Snowball", "Lassie"], why: "We only have that one as a pet's name." },
		{ say: ["Rumpelstiltskin", "Voldemort", "Dumbledore", "Batman", "Superman", "Spiderman", "Pikachu", "Shrek", "Gandalf", "Frodo", "Bilbo", "Pinocchio", "Rapunzel", "Cinderella", "Snow White", "Scheherazade", "Dobby", "Simba", "Aladdin", "Pocahontas", "Bellatrix", "Legolas", "Aragorn", "Godzilla"], why: "We only have that one as a name from a story." },
		{ say: ["Nebuchadnezzar", "Pontius", "Pontius Pilate", "Pharaoh", "Beelzebub", "Satan"], why: "That's from the Bible, but it isn't used as a first name today." },
		{ say: ["Billy Bob", "Bobby Joe", "Billy Joe", "John Paul", "Betty Lou", "Peggy Sue", "Sarah Jane", "Emma Jane", "Anna Maria", "Mary Kate", "Lily Rose", "Sarah Ann", "Mary Elizabeth"], why: "That's two names. Pick one of them." },
		{ say: ["Monday", "Thursday", "Friday", "Saturday", "Sunday", "February", "March", "July", "September", "October", "November", "December"], why: "That one is a day or a month." },
		{ say: ["Daffodil", "Buttercup", "Sunflower", "Dandelion", "Carnation", "Geranium", "Snowdrop", "Hibiscus", "Oak", "Elm"], why: "That's a plant, but not on our list of first names." },
		{ say: ["AJ", "BJ", "CJ", "DJ", "EJ", "JB", "JC", "JD", "JJ", "JP", "JR", "JT", "KC", "MJ", "PJ", "RJ", "TJ"], why: "Those are initials. Try the name they stand for." },
		{ say: ["Name", "First name", "Boy", "Girl", "Nobody", "Anonymous", "Unknown", "My name"], why: "Name somebody." },
	],
	apart: [
		"Table", "Chair", "Water", "Apple", "Orange", "Banana", "Black", "Gold", "Money", "Bread", "Butter", "Cheese", "Coffee", "Window", "Garden", "Tree", "Castle", "Lion", "Lemon", "Melon", "Carrot", "Driver",
		"France", "Germany", "Spain", "Canada", "Florida", "Tennis", "Paper", "Marker", "Battery", "Happy", "School", "College", "Amazon", "Android",
	],
});
