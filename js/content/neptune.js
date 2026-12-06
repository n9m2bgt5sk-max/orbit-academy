// Neptune (Triton Base): Nitrogen Geyser Walk, Cantaloupe Rover Trail, Frost Zipline and Polar Cap Hop lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Neptune facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain } from './vis.js';

const PL = { zone: 'plumes' }, CA = { zone: 'cantaloupe' }, FZ = { zone: 'frostzip' }, PC = { zone: 'polarcap' };

/* ======================= POLAR CAP HOP: SCIENCE (Neptune and space) ======================= */
L('s3-neptune', 'science', 3, 'Neptune: the windy blue planet', 'AC v9 Year 3 Science: Earth and space sciences (Earth and other planets)', [
  { t: 'Neptune is the <b>eighth</b> planet from the Sun, the farthest planet of all. Like Uranus, it is an <b>ice giant</b>.', vis: big('🔵 8th planet') },
  { t: 'Neptune is deep <b>blue</b>. It has the <b>fastest winds</b> of any planet, far faster than any storm on Earth.', vis: big('💨💨💨') },
  { t: 'Your base is on <b>Triton</b>, Neptune\'s biggest moon. Triton is one of the coldest places ever measured in the solar system.', vis: big('🧊 Triton') },
], [T('Which planet is farthest from the Sun?', ['Neptune', 'Uranus', 'Saturn', 'Earth'], 'Look at the first card.', 'Neptune is the eighth and farthest planet.'),
    T('What is Neptune famous for?', ['the fastest winds of any planet', 'being the hottest planet', 'having no moons', 'being made of rock'], 'Look at the second card.', 'Neptune has the fastest winds.')], PC);
Q('science', 3, 's3-neptune', 'What colour is Neptune?', ['deep blue', 'red', 'yellow', 'green and brown'], 'Look at the second card.', 'Neptune is deep blue.');
Q('science', 3, 's3-neptune', 'What is the name of Neptune\'s biggest moon?', ['Triton', 'Titan', 'Europa', 'Miranda'], 'Your base is there.', 'Triton is Neptune\'s biggest moon.');
Q('science', 3, 's3-neptune', 'What kind of planet is Neptune?', ['an ice giant', 'a rocky planet', 'a dwarf planet', 'a star'], 'Same type as Uranus.', 'Neptune is an ice giant.');

L('s4-wind', 'science', 4, 'Wind and weathering', 'AC v9 Year 4 Science: Earth and space sciences (natural processes change Earth\'s surface)', [
  { t: '<b>Wind</b> is moving air. The Sun heats some places more than others, and the air moves around because of it.', vis: big('☀️ ➜ 🌬️') },
  { t: 'Over a long time, wind carries sand and dust that wear rock away. This is <b>erosion</b>. Wind shapes sand dunes in deserts and along the coast.', vis: big('🌬️ + 🏜️ ➜ dunes') },
  { t: 'An <b>anemometer</b> measures how fast the wind blows. A <b>wind vane</b> shows which way it comes from.', vis: table([['Tool', 'Measures'], ['anemometer', 'wind speed'], ['wind vane', 'wind direction']]) },
], [T('What is wind?', ['moving air', 'falling water', 'cold rock', 'sunlight'], 'Look at the first card.', 'Wind is moving air.'),
    T('Which tool measures wind speed?', ['an anemometer', 'a thermometer', 'a ruler', 'a telescope'], 'Look at the table.', 'An anemometer measures wind speed.')], PC);
Q('science', 4, 's4-wind', 'What do we call it when wind carries sand that wears rock away?', ['erosion', 'evaporation', 'melting', 'growing'], 'Look at the second card.', 'Wearing away and carrying off rock is erosion.');
Q('science', 4, 's4-wind', 'Which tool shows the direction the wind comes from?', ['a wind vane', 'an anemometer', 'a rain gauge', 'a thermometer'], 'Look at the table.', 'A wind vane points to show the wind direction.');
Q('science', 4, 's4-wind', 'Which planet has the fastest winds?', ['Neptune', 'Earth', 'Mars', 'Mercury'], 'Your base is near it.', 'Neptune\'s winds are the fastest of any planet.');

L('s5-kuiper', 'science', 5, 'The Kuiper Belt', 'AC v9 Year 5 Science: Earth and space sciences (the solar system)', [
  { t: 'Beyond Neptune is the <b>Kuiper Belt</b>: a huge ring of icy objects left over from when the planets formed.', vis: big('🔵 · · ❄️ ❄️ ❄️ · ·') },
  { t: '<b>Pluto</b> is one of the biggest objects in the Kuiper Belt. Some comets also come from there.', vis: big('🪐 Pluto lives here') },
  { t: 'In 2019 the New Horizons spacecraft flew past <b>Arrokoth</b>, a small Kuiper Belt object shaped like a snowman.', vis: big('⛄ Arrokoth') },
], [T('Where is the Kuiper Belt?', ['beyond Neptune', 'between Earth and Mars', 'inside the Sun', 'around the Moon'], 'Look at the first card.', 'The Kuiper Belt is beyond Neptune.'),
    T('What is the Kuiper Belt made of?', ['icy objects', 'gas giants', 'stars', 'water oceans'], 'Look at the first card.', 'It is a ring of icy objects.')], PC);
Q('science', 5, 's5-kuiper', 'Which dwarf planet is in the Kuiper Belt?', ['Pluto', 'Ceres', 'Mars', 'the Moon'], 'Look at the second card.', 'Pluto is a Kuiper Belt object.');
Q('science', 5, 's5-kuiper', 'What shape is Arrokoth?', ['like a snowman', 'like a ring', 'like a cube', 'perfectly flat'], 'Look at the last card.', 'Arrokoth looks like a snowman.');
Q('science', 5, 's5-kuiper', 'Which spacecraft visited Pluto and Arrokoth?', ['New Horizons', 'Apollo 11', 'Juno', 'the Hubble Space Telescope'], 'Look at the last card.', 'New Horizons flew past Pluto and then Arrokoth.');

L('s6-prediction', 'science', 6, 'Finding Neptune with maths', 'AC v9 Year 6 Science: Science as a human endeavour (scientific knowledge changes with new evidence)', [
  { t: 'In the 1800s astronomers noticed Uranus was not moving exactly as predicted. Something unseen seemed to be <b>pulling</b> on it.', vis: big('🩵 ⬅ pull? ❓') },
  { t: 'Urbain Le Verrier used maths to work out where an unknown planet should be. In <b>1846</b> Johann Galle pointed a telescope there and found <b>Neptune</b>.', vis: big('✏️ maths ➜ 🔭 1846 ➜ 🔵') },
  { t: 'This is how science works: make a <b>prediction</b>, then <b>test</b> it with observations.', vis: chain(['observe', 'predict', 'test', 'conclude']) },
], [T('Why did astronomers think another planet existed?', ['Uranus was being pulled off its predicted path.', 'They saw it with their eyes.', 'A spacecraft took a photo.', 'Sailors reported it.'], 'Look at the first card.', 'Uranus\'s odd movement suggested something was pulling it.'),
    T('In what year was Neptune found?', ['1846', '1781', '1969', '2006'], 'Look at the second card.', 'Neptune was found in 1846.')], { ...PC, flag: 'Neptune discovery: predicted by Le Verrier (John Couch Adams also worked on it), found by Johann Galle on 23 September 1846.' });
Q('science', 6, 's6-prediction', 'What did Le Verrier use to find where Neptune should be?', ['maths', 'a spacecraft', 'a radio', 'a map of Earth'], 'Look at the second card.', 'He used maths to predict its position.');
Q('science', 6, 's6-prediction', 'What is the step after making a prediction?', ['test it', 'forget it', 'hide it', 'start again without testing'], 'Look at the chain.', 'After predicting, scientists test their idea.');
Q('science', 6, 's6-prediction', 'Neptune was the first planet found by…', ['maths prediction', 'looking with the naked eye', 'a space probe', 'accident only'], 'Look at the second card.', 'Neptune was found where maths predicted it would be.');

L('s7-voyager', 'science', 7, 'The Voyager missions', 'AC v9 Year 7 Science: Science as a human endeavour (space exploration)', [
  { t: 'Two Voyager spacecraft launched in <b>1977</b>. They used each planet\'s gravity to swing on to the next one.', vis: big('🚀 1977 ×2') },
  { t: '<b>Voyager 2</b> is the only spacecraft to have visited Uranus (1986) and Neptune (1989). It saw geysers on Triton.', vis: table([['Planet', 'Voyager 2 flew past'], ['Jupiter', '1979'], ['Saturn', '1981'], ['Uranus', '1986'], ['Neptune', '1989']]) },
  { t: 'Both Voyagers have now left the Sun\'s bubble of solar wind and entered <b>interstellar space</b>. Each carries a Golden Record with sounds and pictures of Earth.', vis: big('💿 Golden Record') },
], [T('When did the Voyager spacecraft launch?', ['1977', '1969', '2006', '1846'], 'Look at the first card.', 'Both launched in 1977.'),
    T('Which spacecraft is the only one to have visited Neptune?', ['Voyager 2', 'Voyager 1', 'New Horizons', 'Apollo 11'], 'Look at the table.', 'Only Voyager 2 has visited Neptune.')], PC);
Q('science', 7, 's7-voyager', 'In what year did Voyager 2 fly past Neptune?', ['1989', '1977', '1986', '1981'], 'Look at the table.', 'Voyager 2 passed Neptune in 1989.');
Q('science', 7, 's7-voyager', 'How did the Voyagers travel from planet to planet?', ['using each planet\'s gravity to swing on', 'by refuelling at each moon', 'pulled by a rope', 'using sails'], 'Look at the first card.', 'Gravity assists swung them from planet to planet.');
Q('science', 7, 's7-voyager', 'What is on the Golden Record?', ['sounds and pictures of Earth', 'a map to buried treasure', 'rocket fuel', 'nothing'], 'Look at the last card.', 'It carries sounds and pictures from Earth.');

/* ======================= NITROGEN GEYSER WALK: SCIENCE (Earth and general) ======================= */
L('s3-senses', 'science', 3, 'Our five senses', 'AC v9 Year 3 Science: Biological sciences (how living things sense their surroundings)', [
  { t: 'Living things sense the world around them. People have <b>five main senses</b>.', vis: table([['Sense', 'Body part'], ['sight', 'eyes'], ['hearing', 'ears'], ['smell', 'nose'], ['taste', 'tongue'], ['touch', 'skin']]) },
  { t: 'Senses keep us safe: we smell smoke, hear a car, or feel something hot.', vis: big('👃 🔥 ➜ get away!') },
  { t: 'Animals have amazing senses too. A shark can sense tiny electric signals from fish, and a platypus finds food with its bill.', vis: big('🦈 ⚡ · 🦆 bill') },
], [T('Which body part do we use to hear?', ['ears', 'eyes', 'nose', 'tongue'], 'Look at the table.', 'We hear with our ears.'),
    T('How do senses keep us safe?', ['They warn us about danger, like smoke.', 'They make us sleep.', 'They stop us growing.', 'They do not help.'], 'Look at the second card.', 'Senses warn us about danger.')], PL);
Q('science', 3, 's3-senses', 'Which sense uses your skin?', ['touch', 'sight', 'hearing', 'smell'], 'Look at the table.', 'Touch uses your skin.');
Q('science', 3, 's3-senses', 'How does a platypus find food?', ['with its bill', 'with its tail', 'by flying', 'with its ears only'], 'Look at the last card.', 'A platypus senses food with its bill.');
Q('science', 3, 's3-senses', 'How many main senses do people have?', ['five', 'two', 'ten', 'one'], 'Count the table rows.', 'People have five main senses.');

L('s4-floatsink', 'science', 4, 'Floating and sinking', 'AC v9 Year 4 Science: Physical sciences (forces)', [
  { t: 'When you put something in water, gravity pulls it <b>down</b> and the water pushes it <b>up</b>. The upward push is called <b>buoyancy</b>.', vis: big('⬇️ gravity · ⬆️ buoyancy') },
  { t: 'If the push up is strong enough, the object <b>floats</b>. If not, it <b>sinks</b>.', vis: table([['Object', 'In water'], ['cork', 'floats'], ['coin', 'sinks'], ['apple', 'floats'], ['rock', 'sinks']]) },
  { t: 'Shape matters too. A lump of steel sinks, but a steel ship floats because its wide hollow shape pushes aside lots of water.', vis: big('🚢 steel can float') },
], [T('What is the upward push of water called?', ['buoyancy', 'gravity', 'friction', 'magnetism'], 'Look at the first card.', 'The upward push is buoyancy.'),
    T('Does a coin float or sink?', ['sinks', 'floats', 'flies', 'melts'], 'Look at the table.', 'A coin sinks.')], PL);
Q('science', 4, 's4-floatsink', 'Why can a steel ship float?', ['Its wide hollow shape pushes aside lots of water.', 'Steel is lighter than air.', 'Ships have no weight.', 'The captain holds it up.'], 'Look at the last card.', 'Its shape displaces lots of water, giving plenty of buoyancy.');
Q('science', 4, 's4-floatsink', 'Which force pulls objects down into the water?', ['gravity', 'buoyancy', 'wind', 'magnetism'], 'Look at the first card.', 'Gravity pulls objects down.');
Q('science', 4, 's4-floatsink', 'Which of these floats?', ['a cork', 'a rock', 'a coin', 'a key'], 'Look at the table.', 'A cork floats.');

L('s5-dissolve', 'science', 5, 'Dissolving', 'AC v9 Year 5 Science: Chemical sciences (properties of solids and liquids)', [
  { t: 'When sugar seems to disappear in water, it has <b>dissolved</b>. The sugar is still there, spread out in tiny pieces you cannot see.', vis: big('🧂 + 💧 ➜ solution') },
  { t: 'The mix is called a <b>solution</b>. Things that dissolve are <b>soluble</b>. Things that do not, like sand, are <b>insoluble</b>.', vis: table([['Substance', 'In water'], ['salt', 'soluble'], ['sugar', 'soluble'], ['sand', 'insoluble'], ['chalk', 'insoluble']]) },
  { t: 'Stirring and warmer water make things dissolve <b>faster</b>. If the water evaporates, the solid is left behind, which is how salt is collected from seawater.', vis: big('☀️ 💧 ➜ 🧂 left behind') },
], [T('What is sand in water?', ['insoluble', 'soluble', 'a solution', 'invisible'], 'Look at the table.', 'Sand does not dissolve, so it is insoluble.'),
    T('What happens to dissolved sugar?', ['It is still there, in tiny pieces.', 'It is destroyed.', 'It turns into air.', 'It becomes sand.'], 'Look at the first card.', 'Dissolved sugar is still in the water.')], PL);
Q('science', 5, 's5-dissolve', 'What makes sugar dissolve faster?', ['stirring and warmer water', 'colder water and no stirring', 'adding sand', 'turning off the lights'], 'Look at the last card.', 'Stirring and warmth speed up dissolving.');
Q('science', 5, 's5-dissolve', 'How can you get salt back from salty water?', ['let the water evaporate', 'add more water', 'freeze it for one minute', 'shake it'], 'Look at the last card.', 'When water evaporates, the salt is left behind.');
Q('science', 5, 's5-dissolve', 'What is the word for a mixture where something has dissolved?', ['a solution', 'a solid', 'a gas', 'a magnet'], 'Look at the second card.', 'It is called a solution.');

L('s6-volcano', 'science', 6, 'Volcanoes and earthquakes', 'AC v9 Year 6 Science: Earth and space sciences (sudden geological changes)', [
  { t: 'Earth\'s outer layer is broken into giant pieces called <b>tectonic plates</b>. They move very slowly, a few centimetres a year.', vis: big('🧩 plates') },
  { t: 'Where plates meet, rock can crack and shake, causing <b>earthquakes</b>. Melted rock underground is <b>magma</b>; when it erupts it is called <b>lava</b>.', vis: table([['Word', 'Meaning'], ['magma', 'melted rock underground'], ['lava', 'melted rock on the surface'], ['earthquake', 'sudden shaking of the ground']]) },
  { t: 'Triton has <b>ice volcanoes</b>: instead of lava, they spray out nitrogen gas and dark dust. Voyager 2 saw plumes about 8 km high.', vis: big('🧊🌋 cryovolcano') },
], [T('What is melted rock underground called?', ['magma', 'lava', 'ash', 'sand'], 'Look at the table.', 'Underground melted rock is magma.'),
    T('What are the giant pieces of Earth\'s outer layer called?', ['tectonic plates', 'continents only', 'craters', 'tides'], 'Look at the first card.', 'They are tectonic plates.')], { ...PL, flag: 'Triton plumes: Voyager 2 (1989) saw dark plumes rising about 8 km.' });
Q('science', 6, 's6-volcano', 'What is lava?', ['melted rock on the surface', 'melted rock underground', 'frozen water', 'a type of cloud'], 'Look at the table.', 'Lava is magma that has reached the surface.');
Q('science', 6, 's6-volcano', 'What do Triton\'s ice volcanoes spray out?', ['nitrogen gas and dark dust', 'hot lava', 'liquid water', 'sand'], 'Look at the last card.', 'They spray nitrogen gas and dust.');
Q('science', 6, 's6-volcano', 'Where do most earthquakes happen?', ['where tectonic plates meet', 'in the middle of oceans only', 'only in deserts', 'on the Moon'], 'Look at the second card.', 'Most earthquakes happen at plate boundaries.');

L('s7-tides', 'science', 7, 'Tides', 'AC v9 Year 7 Science: Earth and space sciences (Sun, Earth and Moon cause tides)', [
  { t: '<b>Tides</b> are the regular rise and fall of the sea. They are caused mainly by the <b>Moon\'s gravity</b> pulling on Earth\'s oceans, with help from the Sun.', vis: big('🌙 pull ➜ 🌊') },
  { t: 'Most beaches get <b>two high tides and two low tides</b> each day, because Earth spins through two bulges of water.', vis: chain(['high', 'low', 'high', 'low']) },
  { t: 'When the Sun, Moon and Earth line up (new or full Moon), tides are biggest. These are <b>spring tides</b>. Smaller ones are <b>neap tides</b>.', vis: table([['Tide', 'When'], ['spring tide', 'new and full Moon'], ['neap tide', 'first and last quarter Moon']]) },
], [T('What mainly causes tides?', ['the Moon\'s gravity', 'the wind', 'whales', 'rain'], 'Look at the first card.', 'The Moon\'s gravity is the main cause.'),
    T('How many high tides do most beaches get each day?', ['two', 'one', 'six', 'none'], 'Look at the chain.', 'Most beaches have two high tides a day.')], { ...PL, flag: 'Tides: most coasts have two highs and two lows a day (semidiurnal); some places have only one of each.' });
Q('science', 7, 's7-tides', 'When are spring tides?', ['at new and full Moon', 'only in spring', 'at first quarter Moon', 'never'], 'Look at the table.', 'Spring tides happen when the Sun and Moon line up.');
Q('science', 7, 's7-tides', 'What are smaller tides at quarter Moon called?', ['neap tides', 'spring tides', 'king tides', 'storm tides'], 'Look at the table.', 'They are neap tides.');
Q('science', 7, 's7-tides', 'Why are spring tides bigger?', ['The Sun and Moon pull in a line together.', 'It rains more in spring.', 'The Moon gets bigger.', 'The sea is warmer.'], 'Look at the last card.', 'Their pulls add together when lined up.');

/* ======================= NITROGEN GEYSER WALK: HASS ======================= */
L('h3-rules', 'hass', 3, 'Rules and laws', 'AC v9 Year 3 HASS: Civics and citizenship (why we have rules and who makes local decisions)', [
  { t: '<b>Rules</b> help groups get along and stay safe, like taking turns or walking in corridors.', vis: big('🚶 walk inside') },
  { t: '<b>Laws</b> are rules made by governments that everyone must follow, like stopping at a red light.', vis: big('🚦 law') },
  { t: 'Your <b>local council</b> looks after things nearby, like parks, libraries, footpaths and rubbish collection.', vis: table([['Who', 'Looks after'], ['local council', 'parks, libraries, bins'], ['state government', 'schools, hospitals, police'], ['federal government', 'defence, passports, money']]) },
], [T('What is the difference between a rule and a law?', ['A law is made by a government and everyone must follow it.', 'There is no difference.', 'Laws are only for children.', 'Rules are made by governments.'], 'Look at the second card.', 'Laws are made by governments for everyone.'),
    T('Who looks after local parks?', ['the local council', 'the federal government', 'the school principal', 'nobody'], 'Look at the table.', 'Local councils look after parks.')], PL);
Q('hass', 3, 'h3-rules', 'Why do we have rules?', ['to help people get along and stay safe', 'to make people sad', 'to waste time', 'so nobody plays'], 'Look at the first card.', 'Rules help us get along and stay safe.');
Q('hass', 3, 'h3-rules', 'Which is a law?', ['stop at a red light', 'line up for the canteen', 'put your hand up in class', 'take turns on the swing'], 'Governments make laws.', 'Stopping at a red light is a law.');
Q('hass', 3, 'h3-rules', 'Who looks after bin collection?', ['the local council', 'the army', 'a sports team', 'the weather bureau'], 'Look at the table.', 'Councils collect rubbish.');

L('h4-antarctica', 'hass', 4, 'Australia and Antarctica', 'AC v9 Year 4 HASS: Geography (Australia\'s neighbouring continents and environments)', [
  { t: '<b>Antarctica</b> is the continent around the South Pole. It is the coldest, windiest and driest continent, and is almost all covered in ice.', vis: big('🧊 South Pole') },
  { t: 'Australia runs three year-round research stations there: <b>Mawson</b>, <b>Davis</b> and <b>Casey</b>. Scientists study ice, weather, penguins and seals.', vis: table([['Station', 'Named after'], ['Mawson', 'Sir Douglas Mawson'], ['Davis', 'Captain John King Davis'], ['Casey', 'Lord Richard Casey']]) },
  { t: 'Under the <b>Antarctic Treaty</b>, countries agree to use Antarctica only for peace and science, and to protect it.', vis: big('🕊️ peace + 🔬 science') },
], [T('What is Antarctica mostly covered in?', ['ice', 'rainforest', 'sand', 'grass'], 'Look at the first card.', 'Antarctica is almost all ice.'),
    T('Which is an Australian Antarctic station?', ['Mawson', 'Sydney', 'Uluru', 'Darwin'], 'Look at the table.', 'Mawson is one of Australia\'s stations.')], { ...PL, flag: 'Antarctica: Australia\'s three year-round continental stations are Mawson, Davis and Casey (plus Macquarie Island, sub-Antarctic).' });
Q('hass', 4, 'h4-antarctica', 'What do countries agree to under the Antarctic Treaty?', ['use Antarctica only for peace and science', 'build cities there', 'divide it into farms', 'hold wars there'], 'Look at the last card.', 'It is kept for peace and science.');
Q('hass', 4, 'h4-antarctica', 'Which animals do scientists study in Antarctica?', ['penguins and seals', 'kangaroos and koalas', 'lions and zebras', 'camels'], 'Look at the second card.', 'Penguins and seals live there.');
Q('hass', 4, 'h4-antarctica', 'Which word describes Antarctica?', ['the coldest continent', 'the hottest continent', 'the smallest country', 'a tropical island'], 'Look at the first card.', 'Antarctica is the coldest continent.');

L('h5-capitals', 'hass', 5, 'Australia\'s capital cities', 'AC v9 Year 5 HASS: Civics and citizenship (Australia\'s states, territories and governments)', [
  { t: 'Australia has <b>six states</b> and two main mainland <b>territories</b>. Each has a capital city.', vis: table([['State or territory', 'Capital'], ['Queensland', 'Brisbane'], ['New South Wales', 'Sydney'], ['Victoria', 'Melbourne'], ['Tasmania', 'Hobart'], ['South Australia', 'Adelaide'], ['Western Australia', 'Perth'], ['Northern Territory', 'Darwin'], ['Australian Capital Territory', 'Canberra']]) },
  { t: '<b>Canberra</b> is the capital of the whole country. Federal Parliament meets there.', vis: big('🏛️ Canberra') },
  { t: 'Canberra was chosen as a compromise because Sydney and Melbourne both wanted to be the capital.', vis: big('Sydney ⚖️ Melbourne ➜ Canberra') },
], [T('What is the capital of Queensland?', ['Brisbane', 'Sydney', 'Cairns', 'Darwin'], 'Look at the table.', 'Brisbane is Queensland\'s capital.'),
    T('What is the capital of Australia?', ['Canberra', 'Sydney', 'Melbourne', 'Perth'], 'Look at the second card.', 'Canberra is the national capital.')], PL);
Q('hass', 5, 'h5-capitals', 'What is the capital of Western Australia?', ['Perth', 'Adelaide', 'Darwin', 'Hobart'], 'Look at the table.', 'Perth is WA\'s capital.');
Q('hass', 5, 'h5-capitals', 'Hobart is the capital of…', ['Tasmania', 'Victoria', 'South Australia', 'the Northern Territory'], 'Look at the table.', 'Hobart is Tasmania\'s capital.');
Q('hass', 5, 'h5-capitals', 'Why was Canberra chosen as the capital?', ['as a compromise between Sydney and Melbourne', 'because it is the biggest city', 'because it is by the beach', 'it was picked by lottery'], 'Look at the last card.', 'Sydney and Melbourne both wanted it, so a new city was chosen.');

L('h6-latlong', 'hass', 6, 'Latitude and longitude', 'AC v9 Year 6 HASS: Geography (locating places using latitude and longitude)', [
  { t: '<b>Latitude</b> lines run east to west and measure how far north or south of the <b>Equator</b> (0°) a place is.', vis: big('〰️ Equator 0°') },
  { t: '<b>Longitude</b> lines run from pole to pole and measure how far east or west of the <b>Prime Meridian</b> (0°), which passes through Greenwich in London.', vis: big('🌐 Greenwich 0°') },
  { t: 'Every place has an address made of the two. Brisbane is about <b>27° S, 153° E</b>.', vis: table([['Place', 'Approx. latitude', 'Approx. longitude'], ['Brisbane', '27° S', '153° E'], ['Darwin', '12° S', '131° E'], ['Hobart', '43° S', '147° E']]) },
], [T('Which line is at 0° latitude?', ['the Equator', 'the Prime Meridian', 'the South Pole', 'the Tropic of Capricorn'], 'Look at the first card.', 'The Equator is 0° latitude.'),
    T('Which city does the Prime Meridian pass through?', ['London', 'Brisbane', 'New York', 'Tokyo'], 'Look at the second card.', 'It passes through Greenwich, London.')], PL);
Q('hass', 6, 'h6-latlong', 'Latitude measures how far a place is…', ['north or south of the Equator', 'east or west of Greenwich', 'above sea level', 'from the Moon'], 'Look at the first card.', 'Latitude measures north or south.');
Q('hass', 6, 'h6-latlong', 'Which city is furthest south?', ['Hobart', 'Brisbane', 'Darwin', 'they are all the same'], 'Bigger ° S means further south.', 'Hobart at about 43° S is furthest south.');
Q('hass', 6, 'h6-latlong', 'Australia is east of Greenwich, so its longitudes are…', ['° E', '° W', '° N', '° S'], 'Look at the table.', 'Australian longitudes are east, like 153° E.');

L('h7-archaeology', 'hass', 7, 'How archaeologists study the past', 'AC v9 Year 7 HASS: History (methods and sources used to investigate the past)', [
  { t: '<b>Archaeologists</b> dig carefully to find <b>artefacts</b>: objects made or used by people, like tools, pottery and jewellery.', vis: big('⛏️ 🏺') },
  { t: 'Layers of soil build up over time, so deeper layers are usually <b>older</b>. Scientists can also date some materials in a lab.', vis: chain(['top: newer', 'middle', 'bottom: older']) },
  { t: 'At <b>Lake Mungo</b> in NSW, remains about 40,000 years old show how long Aboriginal people have lived in Australia. The site is protected with its Traditional Owners.', vis: big('🏜️ Lake Mungo') },
], [T('What is an artefact?', ['an object made or used by people', 'a type of rock', 'a dinosaur', 'a kind of soil'], 'Look at the first card.', 'Artefacts are things people made or used.'),
    T('Which layers of soil are usually older?', ['deeper layers', 'top layers', 'they are all the same age', 'the grass'], 'Look at the chain.', 'Deeper layers are usually older.')], { ...PL, flag: 'Lake Mungo remains (Mungo Lady and Mungo Man) are commonly dated to about 40,000 to 42,000 years ago.' });
Q('hass', 7, 'h7-archaeology', 'Which of these is an artefact?', ['a stone tool', 'a cloud', 'a river', 'a tree'], 'Made or used by people.', 'A stone tool was made by people.');
Q('hass', 7, 'h7-archaeology', 'What does Lake Mungo show?', ['Aboriginal people have lived in Australia for tens of thousands of years', 'dinosaurs lived in NSW', 'Australia was found in 1770', 'Lake Mungo is a city'], 'Look at the last card.', 'It shows a very long Aboriginal history.');
Q('hass', 7, 'h7-archaeology', 'Why do archaeologists dig carefully?', ['so they don\'t damage artefacts or lose where they were found', 'to save time', 'because shovels are expensive', 'to find gold'], 'Where an object is found matters.', 'Careful digging protects artefacts and the clues around them.');

/* ======================= CANTALOUPE ROVER TRAIL: GRAMMAR ======================= */
L('e3-collective', 'english', 3, 'Collective nouns', 'AC v9 Year 3 English: Language (nouns and noun groups)', [
  { t: 'A <b>collective noun</b> names a group of things.', vis: big('🐑🐑🐑 = a flock') },
  { t: 'Different animals have different group names.', vis: table([['Group', 'Collective noun'], ['sheep', 'a flock'], ['bees', 'a swarm'], ['dolphins', 'a pod'], ['cattle', 'a herd'], ['fish', 'a school']]) },
  { t: 'People and things have them too: a <b>team</b> of players, a <b>crew</b> of astronauts, a <b>bunch</b> of grapes.', vis: big('👩‍🚀👨‍🚀 a crew') },
], [T('What is a group of sheep called?', ['a flock', 'a pod', 'a swarm', 'a herd'], 'Look at the table.', 'A group of sheep is a flock.'),
    T('What is a group of astronauts on a spaceship called?', ['a crew', 'a bunch', 'a herd', 'a school'], 'Look at the last card.', 'A crew of astronauts.')], CA);
Q('english', 3, 'e3-collective', 'What is a group of dolphins called?', ['a pod', 'a flock', 'a swarm', 'a bunch'], 'Look at the table.', 'Dolphins swim in a pod.');
Q('english', 3, 'e3-collective', 'Which is a collective noun?', ['team', 'run', 'happy', 'quickly'], 'It names a group.', 'Team names a group of players.');
Q('english', 3, 'e3-collective', 'Choose the best word: "a ___ of bees"', ['swarm', 'herd', 'pod', 'crew'], 'Look at the table.', 'A swarm of bees.');

L('e4-similes', 'english', 4, 'Similes', 'AC v9 Year 4 English: Literature (figurative language)', [
  { t: 'A <b>simile</b> compares two things using <b>like</b> or <b>as</b>.', vis: big('as cold <b>as</b> ice') },
  { t: 'Similes help readers picture something: "Triton\'s ground sparkled <b>like</b> sugar."', vis: big('✨ like sugar') },
  { t: 'A <b>metaphor</b> compares without like or as: "The ground was a sheet of sugar."', vis: table([['Type', 'Example'], ['simile', 'The wind roared like a lion.'], ['metaphor', 'The wind was a lion.']]) },
], [T('Which word can make a simile?', ['like', 'and', 'but', 'the'], 'Look at the first card.', 'Similes use like or as.'),
    T('Which is a simile?', ['as fast as a rocket', 'The rocket was fast.', 'Rockets are cool.', 'I like rockets.'], 'Look for "as … as".', '"As fast as a rocket" compares using as.')], CA);
Q('english', 4, 'e4-similes', 'Which is a metaphor?', ['The wind was a lion.', 'The wind roared like a lion.', 'The wind was as loud as a lion.', 'The wind was loud.'], 'No like or as.', 'It compares without like or as.');
Q('english', 4, 'e4-similes', 'Finish the simile: "as cold as…"', ['ice', 'fire', 'the Sun', 'soup'], 'Something very cold.', 'As cold as ice.');
Q('english', 4, 'e4-similes', 'Why do writers use similes?', ['to help readers picture things', 'to make sentences shorter', 'to ask questions', 'to list numbers'], 'Look at the second card.', 'Similes create pictures in the reader\'s mind.');

L('e5-homographs', 'english', 5, 'Homographs', 'AC v9 Year 5 English: Language (spelling and word meanings)', [
  { t: '<b>Homographs</b> are words spelt the same but with different meanings. Some are also said differently.', vis: big('wind 🌬️ · wind ⏰') },
  { t: 'Context tells you which meaning is meant.', vis: table([['Word', 'Meaning 1', 'Meaning 2'], ['wind', 'moving air', 'to turn or twist'], ['tear', 'a drop from your eye', 'to rip'], ['bow', 'to bend forward', 'a knot with loops'], ['lead', 'to guide', 'a soft grey metal']]) },
  { t: '"The <b>wind</b> blew hard, so I had to <b>wind</b> the rope around the post."', vis: big('same spelling, two meanings') },
], [T('What are homographs?', ['words spelt the same with different meanings', 'words that rhyme', 'words with opposite meanings', 'words that mean the same'], 'Look at the first card.', 'Homographs share spelling but not meaning.'),
    T('In "a tear rolled down her cheek", tear means…', ['a drop from your eye', 'to rip', 'a ticket', 'a tool'], 'Rolled down her cheek.', 'Here tear is a drop from the eye.')], CA);
Q('english', 5, 'e5-homographs', 'In "Please don\'t tear the page", tear means…', ['to rip', 'a drop from your eye', 'a stair', 'to cry'], 'What could happen to a page?', 'Here tear means to rip.');
Q('english', 5, 'e5-homographs', 'In "She will lead the team", lead means…', ['to guide', 'a grey metal', 'a dog lead', 'a pencil'], 'What does a captain do?', 'Lead here means to guide.');
Q('english', 5, 'e5-homographs', 'How do you know which meaning a homograph has?', ['from the context', 'from the first letter', 'from the length', 'you can never tell'], 'Look at the second card.', 'The rest of the sentence tells you.');

L('e6-abstract', 'english', 6, 'Concrete and abstract nouns', 'AC v9 Year 6 English: Language (noun types)', [
  { t: '<b>Concrete nouns</b> name things you can see, hear, touch, taste or smell: rover, ice, rocket.', vis: big('🚙 🧊 🚀') },
  { t: '<b>Abstract nouns</b> name ideas, feelings and qualities you cannot touch: courage, happiness, freedom.', vis: big('💭 courage · joy') },
  { t: 'Many abstract nouns come from adjectives or verbs: brave ➜ <b>bravery</b>, kind ➜ <b>kindness</b>, decide ➜ <b>decision</b>.', vis: table([['Word', 'Abstract noun'], ['brave', 'bravery'], ['kind', 'kindness'], ['free', 'freedom'], ['decide', 'decision']]) },
], [T('Which is an abstract noun?', ['courage', 'rover', 'ice', 'helmet'], 'You cannot touch it.', 'Courage is an idea, not an object.'),
    T('Which is a concrete noun?', ['rocket', 'happiness', 'freedom', 'honesty'], 'You can touch it.', 'A rocket is a physical thing.')], CA);
Q('english', 6, 'e6-abstract', 'What is the abstract noun from "kind"?', ['kindness', 'kindly', 'kinder', 'kinds'], 'Look at the table.', 'Kind becomes kindness.');
Q('english', 6, 'e6-abstract', 'Find the abstract noun: "The crew showed great bravery on the ice."', ['bravery', 'crew', 'ice', 'great'], 'Which one can\'t you touch?', 'Bravery is a quality.');
Q('english', 6, 'e6-abstract', 'What is the abstract noun from "decide"?', ['decision', 'decided', 'deciding', 'decisive'], 'Look at the table.', 'Decide becomes decision.');

L('e7-reported', 'english', 7, 'Direct and reported speech', 'AC v9 Year 7 English: Language (representing speech)', [
  { t: '<b>Direct speech</b> gives the exact words in quotation marks: Sprocket said, "I am checking the rover."', vis: big('" " exact words') },
  { t: '<b>Reported speech</b> tells what someone said without quotation marks, often with <b>that</b>: Sprocket said that he was checking the rover.', vis: big('said that…') },
  { t: 'In reported speech, the tense usually moves <b>back</b> and pronouns change.', vis: table([['Direct', 'Reported'], ['"I am tired."', 'She said that she was tired.'], ['"We will go."', 'They said that they would go.'], ['"I saw it."', 'He said that he had seen it.']]) },
], [T('Which is direct speech?', ['Mia said, "I love Triton."', 'Mia said that she loved Triton.', 'Mia loved Triton.', 'Triton is loved.'], 'Look for quotation marks.', 'Direct speech uses quotation marks.'),
    T('In reported speech, "am" usually becomes…', ['was', 'is', 'will be', 'be'], 'Look at the table.', 'The tense moves back: am becomes was.')], CA);
Q('english', 7, 'e7-reported', 'Change to reported speech: Leo said, "I will help."', ['Leo said that he would help.', 'Leo said that I will help.', 'Leo said, "he would help."', 'Leo will help, said Leo.'], 'Will becomes would; I becomes he.', 'Leo said that he would help.');
Q('english', 7, 'e7-reported', 'Which punctuation does reported speech NOT need?', ['quotation marks', 'full stops', 'capital letters', 'commas'], 'Look at the second card.', 'Reported speech has no quotation marks.');
Q('english', 7, 'e7-reported', 'Change to reported speech: Ava said, "I saw a geyser."', ['Ava said that she had seen a geyser.', 'Ava said that I saw a geyser.', 'Ava says she sees a geyser.', 'Ava said, "she saw a geyser."'], 'Saw becomes had seen.', 'Ava said that she had seen a geyser.');

/* ======================= FROST ZIPLINE: READING ======================= */
const NP3 = 'I have a face but no eyes.<br>I have hands but cannot clap.<br>I tick all day and never sleep.<br>What am I?';
L('e3-riddles', 'english', 3, 'Reading riddles', 'AC v9 Year 3 English: Literacy (use clues to make inferences)', [
  { t: 'A <b>riddle</b> gives clues and asks you to guess what something is.', vis: big('❓ What am I?') },
  { t: 'Riddles often use words with <b>two meanings</b>. A clock has a "face" and "hands", but not like a person\'s.', vis: big('🕐 face · hands') },
  { t: 'Read every clue, then think of something that fits <b>all</b> of them.', vis: chain(['clue 1', 'clue 2', 'clue 3', 'answer']) },
], [T('What is the answer to this riddle?', ['a clock', 'a dog', 'a person', 'a tree'], 'It ticks.', 'A clock has a face and hands and ticks.', { psg: NP3, noSpeak: true }),
    T('Which word in the riddle has two meanings?', ['hands', 'clap', 'what', 'all'], 'People and clocks both have them.', 'Hands can be body parts or clock pointers.', { psg: NP3, noSpeak: true })], FZ);
Q('english', 3, 'e3-riddles', 'Which clue is the strongest hint?', ['I tick all day and never sleep.', 'What am I?', 'I have a face but no eyes.', 'They are all useless.'], 'Ticking is special.', 'Ticking points straight to a clock.', { psg: NP3, noSpeak: true });
Q('english', 3, 'e3-riddles', 'How many clues does the riddle give before the question?', ['three', 'one', 'five', 'none'], 'Count the lines.', 'There are three clue lines.', { psg: NP3, noSpeak: true });
Q('english', 3, 'e3-riddles', 'What should you do to solve a riddle?', ['find something that fits all the clues', 'guess the first thing you think of', 'read only the last line', 'skip it'], 'Look at the last card.', 'The answer must fit every clue.');

const NP4 = '<b>GEYSERS SPOTTED ON ICY MOON</b><br>Triton Base, Tuesday. Young explorers at Triton Base saw three dark plumes shoot up from the polar cap this morning. "It looked like black smoke rising into space," said Cadet Jo. Scientists say sunlight warms nitrogen ice under the surface until it bursts out. The base has closed the Polar Cap Hop until midday for safety.';
L('e4-news', 'english', 4, 'Reading a news report', 'AC v9 Year 4 English: Literacy (features of informative texts)', [
  { t: 'A <b>news report</b> starts with a <b>headline</b> that grabs attention.', vis: big('📰 HEADLINE') },
  { t: 'The first sentences answer <b>who, what, when and where</b>. Later parts explain <b>why</b> and <b>how</b>.', vis: table([['Question', 'Answer in this report'], ['who', 'young explorers'], ['what', 'saw three dark plumes'], ['when', 'this morning'], ['where', 'Triton Base']]) },
  { t: 'Reports often include a <b>quote</b> from someone who was there.', vis: big('" " a witness') },
], [T('What is the headline?', ['Geysers spotted on icy moon', 'Triton Base, Tuesday', 'Cadet Jo', 'Polar Cap Hop'], 'It is in capitals at the top.', 'The headline is GEYSERS SPOTTED ON ICY MOON.', { psg: NP4, noSpeak: true }),
    T('How many plumes were seen?', ['three', 'one', 'ten', 'none'], 'Find "plumes".', 'Three dark plumes.', { psg: NP4, noSpeak: true })], FZ);
Q('english', 4, 'e4-news', 'Why did the plumes burst out?', ['sunlight warmed nitrogen ice under the surface', 'a rover crashed', 'it rained', 'someone dug a hole'], 'Find "Scientists say".', 'Sunlight warmed buried nitrogen ice.', { psg: NP4, noSpeak: true });
Q('english', 4, 'e4-news', 'Who is quoted in the report?', ['Cadet Jo', 'the scientists by name', 'Sprocket', 'nobody'], 'Look for quotation marks.', 'Cadet Jo is quoted.', { psg: NP4, noSpeak: true });
Q('english', 4, 'e4-news', 'What happened to the Polar Cap Hop?', ['It was closed until midday.', 'It was opened early.', 'It was destroyed.', 'It moved to Earth.'], 'Find the last sentence.', 'It closed until midday for safety.', { psg: NP4, noSpeak: true });

L('e5-genre', 'english', 5, 'Story genres', 'AC v9 Year 5 English: Literature (recognising genre features)', [
  { t: 'A <b>genre</b> is a type of story. Each genre has its own features.', vis: table([['Genre', 'Typical features'], ['science fiction', 'future technology, space, robots'], ['fantasy', 'magic, dragons, imaginary worlds'], ['mystery', 'a puzzle or crime to solve, clues'], ['historical fiction', 'set in a real past time']]) },
  { t: 'You can often guess a genre from the <b>setting</b> and <b>objects</b> in the opening lines.', vis: big('🚀 = sci-fi? · 🐉 = fantasy?') },
  { t: 'Some stories mix genres, like a mystery set on a spaceship.', vis: big('🔍 + 🚀') },
], [T('A story about a robot crew on Neptune is probably…', ['science fiction', 'fantasy', 'historical fiction', 'a recipe'], 'Robots and space.', 'Robots and space travel suggest science fiction.'),
    T('Which genre has a puzzle or crime to solve?', ['mystery', 'fantasy', 'science fiction', 'poetry'], 'Look at the table.', 'Mysteries have puzzles and clues.')], FZ);
Q('english', 5, 'e5-genre', '"The dragon spread its wings over the enchanted castle." What genre?', ['fantasy', 'science fiction', 'mystery', 'news report'], 'Dragons and enchantment.', 'Dragons and magic mean fantasy.');
Q('english', 5, 'e5-genre', 'A story set in the 1850s gold rush is…', ['historical fiction', 'science fiction', 'fantasy', 'a riddle'], 'A real past time.', 'It is set in real history.');
Q('english', 5, 'e5-genre', 'What helps you guess the genre quickly?', ['the setting and objects in the opening', 'the page numbers', 'the font size', 'the book\'s price'], 'Look at the second card.', 'Setting and objects give genre clues.');

const NP6 = '<b>Q:</b> What is the hardest part of living on Triton Base?<br><b>Engineer Sam:</b> The cold. It is about minus 235 degrees outside, so every suit and seal must be perfect.<br><b>Q:</b> What do you enjoy most?<br><b>Engineer Sam:</b> Watching Neptune rise. It is huge and so blue. I never get tired of it.<br><b>Q:</b> Any advice for young explorers?<br><b>Engineer Sam:</b> Check your gear twice, and always ask questions.';
L('e6-interview', 'english', 6, 'Reading an interview', 'AC v9 Year 6 English: Literacy (text structures and purposes)', [
  { t: 'An <b>interview</b> is a conversation where one person asks questions and another answers. It is often written as a <b>transcript</b>.', vis: big('🎤 Q · A') },
  { t: 'The <b>questions</b> show what the interviewer wants to find out. The <b>answers</b> give facts and opinions.', vis: table([['Fact', 'Opinion'], ['It is very cold outside.', 'Neptune is so beautiful.']]) },
  { t: 'Interviews let readers hear a person\'s own voice and experience.', vis: big('🗣️ first-hand') },
], [T('What does Engineer Sam say is the hardest part?', ['the cold', 'the food', 'the noise', 'the homework'], 'Read the first answer.', 'Sam says the cold is hardest.', { psg: NP6, noSpeak: true }),
    T('What does Sam enjoy most?', ['watching Neptune rise', 'sleeping', 'fixing suits', 'eating'], 'Read the second answer.', 'Sam enjoys watching Neptune rise.', { psg: NP6, noSpeak: true })], { ...FZ, flag: 'Triton surface temperature is about −235 °C (about 38 K).' });
Q('english', 6, 'e6-interview', 'Which part of Sam\'s answers is an opinion?', ['It is huge and so blue.', 'It is about minus 235 degrees outside.', 'Every suit must be sealed.', 'Neptune rises.'], 'A feeling, not a measurement.', '"So blue" and "I never get tired of it" are Sam\'s opinions.', { psg: NP6, noSpeak: true });
Q('english', 6, 'e6-interview', 'What advice does Sam give?', ['Check your gear twice and always ask questions.', 'Never go outside.', 'Stay up late.', 'Ignore the cold.'], 'Read the last answer.', 'Check gear twice and ask questions.', { psg: NP6, noSpeak: true });
Q('english', 6, 'e6-interview', 'Why must every suit and seal be perfect?', ['because it is extremely cold outside', 'because suits are expensive', 'to look good', 'because of the rain'], 'Read the first answer.', 'The extreme cold makes perfect seals essential.', { psg: NP6, noSpeak: true });

const NP7 = 'Kira glared at the frozen zipline. Everyone else had zoomed across already, laughing. "Stupid cable," she muttered, gripping the handle until her knuckles went white. She didn\'t tell anyone that her stomach was doing somersaults. From across the gap, Sprocket waved cheerfully. "Kira is taking her time to check the brakes," he told the others. "Very sensible."';
L('e7-perspective', 'english', 7, 'Narrative point of view', 'AC v9 Year 7 English: Literature (narrative point of view)', [
  { t: '<b>First person</b> narrators tell their own story using I and me. <b>Third person</b> narrators describe characters using he, she and they.', vis: table([['Point of view', 'Uses'], ['first person', 'I, me, we'], ['third person', 'he, she, they, names']]) },
  { t: 'A narrator can show us a character\'s <b>private thoughts</b> that other characters don\'t know.', vis: big('💭 only the reader knows') },
  { t: 'Comparing what a character feels with what others <b>think</b> creates <b>dramatic irony</b>.', vis: big('🙂 they think · 😨 she feels') },
], [T('What point of view is this passage written in?', ['third person', 'first person', 'second person', 'no narrator'], 'Look for she and he.', 'The narrator uses she and he, so it is third person.', { psg: NP7, noSpeak: true }),
    T('How is Kira really feeling?', ['nervous', 'bored', 'excited and calm', 'sleepy'], 'Find "somersaults".', 'Her stomach doing somersaults shows nerves.', { psg: NP7, noSpeak: true })], FZ);
Q('english', 7, 'e7-perspective', 'What does Sprocket think Kira is doing?', ['carefully checking the brakes', 'crying', 'giving up', 'racing'], 'Read what Sprocket says.', 'Sprocket thinks she is checking the brakes.', { psg: NP7, noSpeak: true });
Q('english', 7, 'e7-perspective', 'What does the reader know that the others don\'t?', ['Kira is frightened', 'the cable is broken', 'Sprocket is lying', 'the zipline is closed'], 'Look at the second card.', 'Only the reader knows about her somersaulting stomach.', { psg: NP7, noSpeak: true });
Q('english', 7, 'e7-perspective', 'What shows Kira is gripping hard?', ['her knuckles went white', 'she waved', 'she laughed', 'she zoomed across'], 'Find "knuckles".', 'White knuckles show a tight grip.', { psg: NP7, noSpeak: true });

/* ======================= FROST ZIPLINE: DIGITAL TECHNOLOGIES ======================= */
L('d3-survey', 'digital', 3, 'Collecting data with a survey', 'AC v9 Year 3 Digital Technologies: Processes and production skills (collect and present data)', [
  { t: 'A <b>survey</b> asks people the same question so you can collect <b>data</b>.', vis: big('📋 Favourite planet?') },
  { t: 'A <b>tally</b> is a quick way to count answers. Every fifth mark crosses the other four.', vis: table([['Planet', 'Tally', 'Total'], ['Neptune', '𝍸 |', '6'], ['Saturn', '||||', '4'], ['Mars', '|||', '3']]) },
  { t: 'Then you can show the data in a <b>column graph</b> and see which answer is most popular.', vis: big('📊') },
], [T('Which planet was most popular in the survey?', ['Neptune', 'Saturn', 'Mars', 'they tied'], 'Look at the totals.', 'Neptune had 6 votes.'),
    T('What is a tally used for?', ['counting quickly', 'drawing pictures', 'writing stories', 'measuring length'], 'Look at the second card.', 'Tallies help count quickly.')], FZ);
Q('digital', 3, 'd3-survey', 'How many people answered the survey?', ['13', '6', '10', '3'], 'Add the totals: 6 + 4 + 3.', '6 + 4 + 3 = 13.');
Q('digital', 3, 'd3-survey', 'In a survey, everyone should be asked…', ['the same question', 'a different question', 'no question', 'only yes or no'], 'Look at the first card.', 'Asking the same question makes the data fair.');
Q('digital', 3, 'd3-survey', 'Which graph is good for showing survey totals?', ['a column graph', 'a map', 'a timeline', 'a recipe'], 'Look at the last card.', 'A column graph compares totals.');

L('d4-scams', 'digital', 4, 'Spotting online scams', 'AC v9 Year 4 Digital Technologies: Processes and production skills (safe online behaviour)', [
  { t: 'A <b>scam</b> tries to trick you into giving away information or money. Fake messages that pretend to be real are called <b>phishing</b>.', vis: big('🎣 phishing') },
  { t: 'Warning signs: you "won" something you never entered, they want it <b>urgently</b>, they ask for passwords, or the link looks odd.', vis: table([['Red flag', 'Example'], ['too good to be true', 'You won 1,000,000 coins!'], ['rush', 'Reply in 5 minutes!'], ['asks for secrets', 'Type your password here']]) },
  { t: 'If unsure, <b>don\'t click</b>. Show a trusted adult.', vis: big('🛑 ask an adult') },
], [T('What is phishing?', ['fake messages that try to trick you', 'catching fish online', 'a game', 'a type of password'], 'Look at the first card.', 'Phishing is fake messages trying to trick you.'),
    T('What should you do with a suspicious link?', ['not click it and show a trusted adult', 'click it quickly', 'send it to friends', 'reply with your password'], 'Look at the last card.', 'Don\'t click; tell a trusted adult.')], FZ);
Q('digital', 4, 'd4-scams', '"You won 1,000,000 coins! Enter your password now!" This is probably…', ['a scam', 'a real prize', 'a school message', 'a weather report'], 'Look at the table.', 'Too good to be true and asking for a password: a scam.');
Q('digital', 4, 'd4-scams', 'Why do scams try to rush you?', ['so you don\'t stop and think', 'because they are busy', 'to be polite', 'because prizes expire'], 'Rushing stops careful thinking.', 'They want you to act before you think.');
Q('digital', 4, 'd4-scams', 'Should you ever give your password to a message that asks for it?', ['no', 'yes, always', 'only if it says please', 'only on weekends'], 'Passwords are secret.', 'Never share passwords with messages.');

L('d5-gps', 'digital', 5, 'How GPS works', 'AC v9 Year 5 Digital Technologies: Knowledge and understanding (how digital systems transmit data)', [
  { t: '<b>GPS</b> stands for Global Positioning System. Satellites orbiting Earth send out timed radio signals.', vis: big('🛰️ 📡') },
  { t: 'A receiver, like a phone, measures how long signals take to arrive from <b>several satellites</b> (at least four) and works out where it is.', vis: big('🛰️🛰️🛰️🛰️ ➜ 📍') },
  { t: 'GPS is used for maps, ships, planes, farming and finding lost hikers.', vis: table([['Use', 'Example'], ['navigation', 'car maps'], ['farming', 'self-steering tractors'], ['safety', 'emergency beacons']]) },
], [T('What does GPS use to find your position?', ['signals from satellites', 'the Sun\'s heat', 'magnets', 'the wind'], 'Look at the first card.', 'GPS uses satellite signals.'),
    T('How many satellites does a receiver need at least?', ['four', 'one', 'a hundred', 'none'], 'Look at the second card.', 'At least four satellites are needed.')], FZ);
Q('digital', 5, 'd5-gps', 'What does GPS stand for?', ['Global Positioning System', 'Great Planet Search', 'General Phone Signal', 'Giant Picture Screen'], 'Look at the first card.', 'Global Positioning System.');
Q('digital', 5, 'd5-gps', 'Which is a use of GPS?', ['finding a lost hiker', 'cooking dinner', 'printing photos', 'charging a battery'], 'Look at the table.', 'Emergency beacons use GPS to locate people.');
Q('digital', 5, 'd5-gps', 'What does the receiver measure?', ['how long signals take to arrive', 'how hot the satellites are', 'the colour of the sky', 'the wind speed'], 'Look at the second card.', 'It measures signal travel times.');

L('d6-random', 'digital', 6, 'Random numbers in games', 'AC v9 Year 6 Digital Technologies: Processes and production skills (algorithms with branching)', [
  { t: 'Games use <b>random numbers</b> so things are not the same each time, like where coins appear or which question comes next.', vis: big('🎲') },
  { t: 'Computers usually make <b>pseudo-random</b> numbers: they follow a hidden formula, but the numbers look random to us.', vis: big('formula ➜ 4, 17, 9, 2…') },
  { t: 'A program can pick a number from 1 to 6 like a dice, then use <b>if</b> to decide what happens.', vis: chain(['roll 1–6', 'if 6 ➜ bonus', 'else ➜ move on']) },
], [T('Why do games use random numbers?', ['so things are different each time', 'to make games slower', 'to stop saving', 'to use more power'], 'Look at the first card.', 'Randomness keeps games fresh.'),
    T('What is a pseudo-random number?', ['made by a formula but looks random', 'a number that is never used', 'always the number 7', 'a negative number'], 'Look at the second card.', 'It comes from a formula but looks random.')], FZ);
Q('digital', 6, 'd6-random', 'A program rolls 1 to 6. If 6, give a bonus. It rolls a 4. What happens?', ['move on with no bonus', 'give a bonus', 'roll forever', 'the game ends'], '4 is not 6.', 'Only a 6 gives the bonus, so it moves on.');
Q('digital', 6, 'd6-random', 'What is the chance of rolling a 6 on a fair dice?', ['1 in 6', '1 in 2', '6 in 6', '0'], 'One face out of six.', 'One of six faces: 1 in 6.');
Q('digital', 6, 'd6-random', 'Which is a good use of random numbers in a game?', ['placing coins in different spots each time', 'saving the score', 'showing the title', 'turning off sound'], 'Look at the first card.', 'Random positions make each game different.');

L('d7-hex', 'digital', 7, 'Hexadecimal numbers', 'AC v9 Year 7 Digital Technologies: Knowledge and understanding (how data is represented in binary)', [
  { t: '<b>Hexadecimal</b> (hex) is base 16. It uses digits 0 to 9, then <b>A to F</b> for 10 to 15.', vis: table([['Hex', 'Decimal'], ['9', '9'], ['A', '10'], ['F', '15'], ['10', '16'], ['FF', '255']]) },
  { t: 'One hex digit stands for exactly 4 binary digits, so hex is a short way to write binary: 1111 = F.', vis: big('1111 = F') },
  { t: 'Web colours use hex: <b>#FF0000</b> is red, #00FF00 is green, #0000FF is blue. Each pair is red, green, blue from 00 to FF.', vis: big('#FF0000 🟥') },
], [T('What decimal number is hex A?', ['10', '1', '11', '16'], 'Look at the table.', 'A means 10.'),
    T('What colour is #0000FF?', ['blue', 'red', 'green', 'white'], 'The last pair is blue.', 'Only the blue pair is full, so it is blue.')], FZ);
Q('digital', 7, 'd7-hex', 'What is hex 10 in decimal?', ['16', '10', '2', '100'], 'Base 16.', 'Hex 10 means one sixteen and zero ones: 16.');
Q('digital', 7, 'd7-hex', 'How many binary digits does one hex digit stand for?', ['4', '2', '8', '16'], 'Look at the second card.', 'One hex digit = 4 bits.');
Q('digital', 7, 'd7-hex', 'What is the biggest single hex digit?', ['F', '9', 'Z', '10'], 'Look at the table.', 'F (15) is the largest hex digit.');

/* ======================= CANTALOUPE ROVER TRAIL: LANGUAGE (school) ======================= */
const SCHOOL = {
  fr: { book: 'le livre', pencil: 'le crayon', school: 'l\'école', teacher: 'le professeur', bag: 'le sac' },
  es: { book: 'el libro', pencil: 'el lápiz', school: 'la escuela', teacher: 'el profesor', bag: 'la mochila' },
  de: { book: 'das Buch', pencil: 'der Bleistift', school: 'die Schule', teacher: 'der Lehrer', bag: 'die Tasche' },
  zh: { book: '书|shū', pencil: '铅笔|qiānbǐ', school: '学校|xuéxiào', teacher: '老师|lǎoshī', bag: '书包|shūbāo' },
  ja: { book: 'ほん|hon', pencil: 'えんぴつ|enpitsu', school: 'がっこう|gakkō', teacher: 'せんせい|sensei', bag: 'かばん|kaban' },
};
for (const [lc, D] of Object.entries(SCHOOL)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]);
  const fl = LANGDATA[lc].flag; const extra = fl ? { flag: fl } : {};
  L(`l-${lc}-11`, 'language', 0, `${name}: school`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `school = ${w('school')}, teacher = ${w('teacher')}.`, vis: big('🏫 🧑‍🏫') },
    { t: `book = ${w('book')}, pencil = ${w('pencil')}, school bag = ${w('bag')}.`, vis: big('📕 ✏️ 🎒') },
    { t: 'Pack your bag tomorrow and name each thing as it goes in.', vis: big('🎒 🗣️') },
  ], [T(`What does ${w('book')} mean?`, ['book', 'pencil', 'teacher', 'school'], 'Look for the 📕.', `${w('book')} means book.`, { lang: lc }),
      T('How do you say "teacher"?', [w('teacher'), w('school'), w('bag'), w('pencil')], 'Look for the 🧑‍🏫.', `Teacher is ${w('teacher')}.`, { lang: lc })], { lang: lc, shared: true, ...CA, ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-11`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('pencil')} mean?`, ['pencil', 'book', 'bag', 'teacher'], 'Look for the ✏️.', `${w('pencil')} means pencil.`);
  LQ(`How do you say "school" in ${name}?`, [w('school'), w('teacher'), w('book'), w('pencil')], 'Look for the 🏫.', `School is ${w('school')}.`);
  LQ(`What does ${w('bag')} mean?`, ['school bag', 'pencil', 'book', 'school'], 'Look for the 🎒.', `${w('bag')} means school bag.`);
  LQ(`How do you say "book" in ${name}?`, [w('book'), w('bag'), w('pencil'), w('teacher')], 'Look for the 📕.', `Book is ${w('book')}.`);
}
