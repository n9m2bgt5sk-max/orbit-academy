// Pluto (Tombaugh Base): Heart Plains Trek, Ice Mountain Climb, Bladed Ice Drive and Charon Jet Run lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Pluto facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain } from './vis.js';

const SP = { zone: 'sputnik' }, TZ = { zone: 'tenzing' }, BL = { zone: 'bladed' }, CH = { zone: 'charon' };

/* ======================= HEART PLAINS TREK: SCIENCE (Pluto and space) ======================= */
L('s3-pluto', 'science', 3, 'Pluto: the dwarf planet with a heart', 'AC v9 Year 3 Science: Earth and space sciences (Earth and other objects in the solar system)', [
  { t: 'Pluto is a <b>dwarf planet</b>, far beyond Neptune. It is even <b>smaller than our Moon</b>.', vis: big('🤍 smaller than 🌕') },
  { t: 'Pluto has a giant pale <b>heart shape</b> on its surface. Much of it is frozen nitrogen ice.', vis: big('🤍 heart of ice') },
  { t: 'Pluto is so far from the Sun that it is about <b>−230 °C</b>. Its biggest moon is called <b>Charon</b>.', vis: big('🥶 −230 °C · 🌑 Charon') },
], [T('What kind of object is Pluto?', ['a dwarf planet', 'a star', 'a gas giant', 'a comet'], 'Look at the first card.', 'Pluto is a dwarf planet.'),
    T('What shape is on Pluto\'s surface?', ['a heart', 'a star', 'a square', 'a smiley face'], 'Look at the second card.', 'Pluto has a giant heart shape.')], SP);
Q('science', 3, 's3-pluto', 'Which is bigger, Pluto or our Moon?', ['our Moon', 'Pluto', 'they are exactly the same', 'Pluto is bigger than Earth'], 'Look at the first card.', 'Pluto is smaller than our Moon.');
Q('science', 3, 's3-pluto', 'What is the name of Pluto\'s biggest moon?', ['Charon', 'Titan', 'Triton', 'Europa'], 'Look at the last card.', 'Charon is Pluto\'s biggest moon.');
Q('science', 3, 's3-pluto', 'Why is Pluto so cold?', ['It is very far from the Sun.', 'It is made of snow cones.', 'It spins too fast.', 'It has too many moons.'], 'Look at the last card.', 'Pluto is very far from the Sun, so it gets little heat.');

L('s4-dwarf', 'science', 4, 'What makes a planet?', 'AC v9 Year 4 Science: Science as a human endeavour (scientists sort and name things, and ideas can change)', [
  { t: 'In 2006 astronomers agreed on <b>three rules</b> for a planet.', vis: table([['Rule', 'Pluto?'], ['It goes around the Sun.', '✅'], ['It is big enough to be pulled into a round shape.', '✅'], ['It has cleared other objects out of its path.', '❌']]) },
  { t: 'Pluto shares its path with lots of other icy objects in the Kuiper Belt, so it fails rule 3. It became a <b>dwarf planet</b>.', vis: big('🤍 + ❄️❄️❄️') },
  { t: 'Other dwarf planets include <b>Ceres</b> (in the asteroid belt) and <b>Eris</b> (beyond Pluto).', vis: big('Ceres · Eris · Pluto') },
], [T('In what year did Pluto become a dwarf planet?', ['2006', '1930', '1969', '2015'], 'Look at the first card.', 'The new rules were agreed in 2006.'),
    T('Which rule does Pluto NOT pass?', ['It has not cleared other objects from its path.', 'It does not go around the Sun.', 'It is not round.', 'It is too hot.'], 'Look at the table.', 'Pluto has not cleared its path.')], SP);
Q('science', 4, 's4-dwarf', 'Which of these is also a dwarf planet?', ['Ceres', 'Mars', 'Jupiter', 'the Moon'], 'Look at the last card.', 'Ceres is a dwarf planet in the asteroid belt.');
Q('science', 4, 's4-dwarf', 'Is Pluto round?', ['yes, its gravity pulled it round', 'no, it is flat', 'no, it is a cube', 'nobody knows'], 'Look at rule 2.', 'Pluto is big enough to be round.');
Q('science', 4, 's4-dwarf', 'What does this story show about science?', ['Ideas can change when scientists learn more.', 'Science never changes.', 'Planets can vote.', 'Pluto moved.'], 'Pluto didn\'t change, the rules did.', 'New discoveries can change how scientists sort things.');

L('s5-newhorizons', 'science', 5, 'The New Horizons mission', 'AC v9 Year 5 Science: Science as a human endeavour (space exploration and technology)', [
  { t: '<b>New Horizons</b> is a NASA spacecraft about the size of a piano. It launched in <b>January 2006</b>.', vis: big('🎹 🚀 2006') },
  { t: 'It flew past Pluto on <b>14 July 2015</b>, after travelling for more than nine years. Its photos showed the heart, ice mountains and blue haze.', vis: table([['Year', 'Event'], ['2006', 'launch'], ['2007', 'swung past Jupiter for a speed boost'], ['2015', 'flew past Pluto'], ['2019', 'flew past Arrokoth']]) },
  { t: 'It carries a small amount of the ashes of <b>Clyde Tombaugh</b>, the astronomer who discovered Pluto in 1930.', vis: big('🔭 Tombaugh') },
], [T('When did New Horizons fly past Pluto?', ['2015', '2006', '1930', '1989'], 'Look at the table.', 'It flew past Pluto in July 2015.'),
    T('About how big is New Horizons?', ['about the size of a piano', 'as big as a city', 'as small as an ant', 'as big as the Moon'], 'Look at the first card.', 'It is about the size of a piano.')], SP);
Q('science', 5, 's5-newhorizons', 'Why did New Horizons fly past Jupiter?', ['to get a speed boost from its gravity', 'to land there', 'to refuel', 'it got lost'], 'Look at the table.', 'Jupiter\'s gravity gave it a speed boost.');
Q('science', 5, 's5-newhorizons', 'Who discovered Pluto?', ['Clyde Tombaugh', 'William Herschel', 'Galileo', 'Neil Armstrong'], 'Look at the last card.', 'Clyde Tombaugh discovered Pluto in 1930.');
Q('science', 5, 's5-newhorizons', 'About how long did New Horizons take to reach Pluto?', ['more than nine years', 'one week', 'one month', 'one hundred years'], '2006 to 2015.', 'It travelled for more than nine years.');

L('s6-scalemodel', 'science', 6, 'How far away are the planets?', 'AC v9 Year 6 Science: Earth and space sciences (scale of the solar system)', [
  { t: 'Distances in space are so big that astronomers use the <b>astronomical unit</b> (AU): the average distance from the Sun to Earth, about <b>150 million km</b>.', vis: big('1 AU ≈ 150 million km') },
  { t: 'The outer worlds are many AU away.', vis: table([['World', 'Average distance from the Sun'], ['Earth', '1 AU'], ['Jupiter', 'about 5 AU'], ['Saturn', 'about 10 AU'], ['Uranus', 'about 19 AU'], ['Neptune', 'about 30 AU'], ['Pluto', 'about 40 AU']]) },
  { t: 'If Earth were 1 cm from the Sun in a model, Pluto would be about <b>40 cm</b> away. Notice how the gaps get bigger as you go out.', vis: chain(['☀️', '1 cm 🌍', '5 cm', '10 cm', '19 cm', '30 cm', '40 cm 🤍']) },
], [T('What is 1 AU?', ['the average distance from the Sun to Earth', 'the width of Pluto', 'one year', 'the speed of light'], 'Look at the first card.', '1 AU is the average Sun to Earth distance.'),
    T('About how many AU is Pluto from the Sun?', ['40', '1', '5', '400'], 'Look at the table.', 'Pluto is about 40 AU from the Sun.')], { ...SP, flag: 'Average distances: Jupiter 5.2 AU, Saturn 9.5, Uranus 19.2, Neptune 30.1, Pluto 39.5 (rounded in the lesson).' });
Q('science', 6, 's6-scalemodel', 'About how many times further from the Sun is Neptune than Earth?', ['30', '3', '300', '1'], 'Look at the table.', 'Neptune is about 30 AU away, so about 30 times as far.');
Q('science', 6, 's6-scalemodel', 'Which world is about 10 AU from the Sun?', ['Saturn', 'Jupiter', 'Uranus', 'Pluto'], 'Look at the table.', 'Saturn is about 10 AU away.');
Q('science', 6, 's6-scalemodel', 'Why do astronomers use AU instead of kilometres?', ['The numbers in kilometres are huge and hard to compare.', 'Kilometres don\'t work in space.', 'AU is shorter to spell.', 'Nobody knows the distances.'], 'Look at the first card.', 'AU keeps the numbers small and easy to compare.');

L('s7-ellipse', 'science', 7, 'Oval orbits', 'AC v9 Year 7 Science: Earth and space sciences (gravity and orbits)', [
  { t: 'Orbits are not perfect circles. They are <b>ellipses</b> (ovals), so a world\'s distance from the Sun changes as it goes around.', vis: big('⭕ ➜ 🥚 ellipse') },
  { t: 'Pluto\'s orbit is very stretched and tilted. For part of each orbit, Pluto is <b>closer to the Sun than Neptune</b>. This last happened from 1979 to 1999.', vis: big('🤍 inside 🔵 path') },
  { t: 'They never crash. Pluto goes around the Sun <b>twice</b> for every <b>three</b> trips Neptune makes, so they are never near each other.', vis: table([['', 'Orbits'], ['Neptune', '3'], ['Pluto', '2']]) },
], [T('What shape are orbits?', ['ellipses (ovals)', 'squares', 'perfect circles always', 'triangles'], 'Look at the first card.', 'Orbits are ellipses.'),
    T('Why don\'t Pluto and Neptune crash?', ['Their timing keeps them apart: 2 Pluto orbits for every 3 of Neptune\'s.', 'Pluto is too small.', 'Neptune moves out of the way.', 'They do crash.'], 'Look at the table.', 'The 2 to 3 timing keeps them far apart.')], { ...SP, flag: 'Pluto was closer to the Sun than Neptune from February 1979 to February 1999; 3:2 orbital resonance.' });
Q('science', 7, 's7-ellipse', 'Between which years was Pluto last closer to the Sun than Neptune?', ['1979 to 1999', '1930 to 1950', '2006 to 2015', '1846 to 1900'], 'Look at the second card.', 'From 1979 to 1999.');
Q('science', 7, 's7-ellipse', 'Because orbits are ellipses, a world\'s distance from the Sun…', ['changes as it goes around', 'never changes', 'is always zero', 'gets bigger forever'], 'Look at the first card.', 'Its distance changes around the orbit.');
Q('science', 7, 's7-ellipse', 'Neptune orbits the Sun 3 times. How many times does Pluto orbit in the same time?', ['2', '3', '6', '1'], 'Look at the table.', 'Pluto orbits twice for Neptune\'s three.');

/* ======================= ICE MOUNTAIN CLIMB: SCIENCE (Earth and general) ======================= */
L('s3-reflect', 'science', 3, 'Light and reflection', 'AC v9 Year 3 Science: Physical sciences (light and how it behaves)', [
  { t: 'We see things when <b>light bounces</b> off them and into our eyes. This bouncing is called <b>reflection</b>.', vis: big('☀️ ➜ 🍎 ➜ 👀') },
  { t: '<b>Light, shiny</b> surfaces reflect lots of light. <b>Dark</b> surfaces soak up (absorb) more light and warm up.', vis: table([['Surface', 'Reflects'], ['snow and ice', 'lots'], ['mirror', 'lots'], ['black road', 'little']]) },
  { t: 'Pluto\'s heart looks bright because fresh nitrogen ice reflects lots of sunlight. The reddish-brown parts reflect less.', vis: big('🤍 bright · 🟤 darker') },
], [T('What is it called when light bounces off something?', ['reflection', 'shadow', 'melting', 'gravity'], 'Look at the first card.', 'Bouncing light is reflection.'),
    T('Which surface reflects the most light?', ['snow', 'a black road', 'dark soil', 'charcoal'], 'Look at the table.', 'Snow reflects lots of light.')], TZ);
Q('science', 3, 's3-reflect', 'Why does a black car get hot in the sun?', ['Dark colours absorb more light.', 'Black cars have heaters.', 'Black reflects all light.', 'It is always hot.'], 'Look at the second card.', 'Dark surfaces absorb light and warm up.');
Q('science', 3, 's3-reflect', 'Why does Pluto\'s heart look bright?', ['Its ice reflects lots of sunlight.', 'It glows like a light bulb.', 'It is on fire.', 'It is made of gold.'], 'Look at the last card.', 'The ice reflects sunlight.');
Q('science', 3, 's3-reflect', 'How do we see an apple?', ['Light bounces off it into our eyes.', 'Our eyes shine light on it.', 'It makes its own light.', 'We hear it.'], 'Look at the first card.', 'Reflected light enters our eyes.');

L('s4-soils', 'science', 4, 'Soils', 'AC v9 Year 4 Science: Earth and space sciences (soils, rocks and minerals)', [
  { t: '<b>Soil</b> is made of tiny bits of broken rock, rotting plants and animals (<b>humus</b>), air and water.', vis: big('🪨 + 🍂 + 💨 + 💧') },
  { t: 'Different soils behave differently.', vis: table([['Soil', 'Feels', 'Water'], ['sand', 'gritty', 'drains fast'], ['clay', 'sticky', 'holds water'], ['loam', 'crumbly', 'just right for gardens']]) },
  { t: 'Soil takes a very long time to form, so farmers and gardeners protect it from washing and blowing away.', vis: big('🌱 protect the soil') },
], [T('Which soil is sticky and holds water?', ['clay', 'sand', 'loam', 'gravel'], 'Look at the table.', 'Clay is sticky and holds water.'),
    T('What is humus?', ['rotting plants and animals in soil', 'a type of rock', 'a dip for bread only', 'rain'], 'Look at the first card.', 'Humus is rotted plant and animal material.')], TZ);
Q('science', 4, 's4-soils', 'Which soil is best for most gardens?', ['loam', 'pure sand', 'pure clay', 'rocks'], 'Look at the table.', 'Loam is crumbly and holds just enough water.');
Q('science', 4, 's4-soils', 'Water runs through sand quickly. We say sand…', ['drains fast', 'holds water', 'is sticky', 'is waterproof'], 'Look at the table.', 'Sand drains fast.');
Q('science', 4, 's4-soils', 'Why do farmers protect soil?', ['It takes a very long time to form.', 'It is ugly.', 'It is expensive to paint.', 'It grows back overnight.'], 'Look at the last card.', 'New soil forms very slowly.');

L('s5-nightsky', 'science', 5, 'Stars and the night sky', 'AC v9 Year 5 Science: Earth and space sciences (the Sun, stars and the night sky)', [
  { t: 'Stars are giant balls of hot glowing gas, like our Sun, but so far away they look like tiny dots.', vis: big('⭐ = far away suns') },
  { t: 'A <b>constellation</b> is a pattern of stars. The <b>Southern Cross</b> can be seen from all of Australia and is on the Australian flag.', vis: big('✦ Southern Cross') },
  { t: 'Aboriginal astronomers have watched the sky for tens of thousands of years. The <b>Emu in the Sky</b> is made of dark dust lanes in the Milky Way. Stars seem to move across the sky because <b>Earth spins</b>.', vis: big('🪶 Emu in the Sky') },
], [T('What are stars?', ['giant balls of hot glowing gas, like the Sun', 'holes in the sky', 'tiny lights close to Earth', 'planets'], 'Look at the first card.', 'Stars are distant suns.'),
    T('Which constellation is on the Australian flag?', ['the Southern Cross', 'the Big Dipper', 'Orion', 'the Emu in the Sky'], 'Look at the second card.', 'The Southern Cross is on the flag.')], { ...TZ, flag: 'Southern Cross visible from all of Australia (circumpolar from southern parts; seasonal low in the far north).' });
Q('science', 5, 's5-nightsky', 'Why do stars seem to move across the night sky?', ['because Earth spins', 'because stars are running', 'because of wind', 'because the Moon pushes them'], 'Look at the last card.', 'Earth\'s spin makes the stars appear to move.');
Q('science', 5, 's5-nightsky', 'What is the Emu in the Sky made of?', ['dark dust lanes in the Milky Way', 'bright planets', 'a comet', 'clouds on Earth'], 'Look at the last card.', 'It is made of dark dust lanes.');
Q('science', 5, 's5-nightsky', 'What is a constellation?', ['a pattern of stars', 'a single planet', 'a type of rocket', 'a moon'], 'Look at the second card.', 'A constellation is a pattern of stars.');

L('s6-microbes', 'science', 6, 'Microorganisms', 'AC v9 Year 6 Science: Biological sciences (growth and survival of living things in different conditions)', [
  { t: '<b>Microorganisms</b> (microbes) are living things too small to see without a <b>microscope</b>. Bacteria and some fungi are microbes.', vis: big('🔬 microbes') },
  { t: 'Many microbes are helpful. <b>Yeast</b> makes bread rise by giving off carbon dioxide gas. Bacteria help turn milk into yoghurt and break down compost.', vis: table([['Microbe', 'Helps make'], ['yeast', 'bread'], ['bacteria', 'yoghurt'], ['bacteria and fungi', 'compost']]) },
  { t: 'Some microbes make us sick. Most grow fastest where it is <b>warm and moist</b>, which is why we wash our hands and keep food in the fridge.', vis: big('🧼 · 🧊 fridge') },
], [T('What do you need to see microbes?', ['a microscope', 'a telescope', 'a ruler', 'sunglasses'], 'Look at the first card.', 'Microbes need a microscope.'),
    T('What does yeast give off to make bread rise?', ['carbon dioxide gas', 'water', 'salt', 'light'], 'Look at the second card.', 'Yeast gives off carbon dioxide.')], TZ);
Q('science', 6, 's6-microbes', 'Why do we keep food in the fridge?', ['Cold slows the growth of microbes.', 'Microbes like the cold.', 'It makes food heavier.', 'To make it rise.'], 'Look at the last card.', 'Microbes grow slowly in the cold.');
Q('science', 6, 's6-microbes', 'Which is made with the help of bacteria?', ['yoghurt', 'glass', 'plastic', 'steel'], 'Look at the table.', 'Bacteria help make yoghurt.');
Q('science', 6, 's6-microbes', 'Where do most microbes grow fastest?', ['warm, moist places', 'freezing, dry places', 'in a vacuum', 'on the Moon'], 'Look at the last card.', 'Warm and moist conditions suit them.');

L('s7-reef', 'science', 7, 'The Great Barrier Reef ecosystem', 'AC v9 Year 7 Science: Biological sciences (food webs and human impacts on ecosystems)', [
  { t: 'The <b>Great Barrier Reef</b>, off Queensland, is the world\'s largest coral reef system. Corals are tiny <b>animals</b> called polyps.', vis: big('🪸 polyps') },
  { t: 'Tiny <b>algae</b> live inside coral and make food using sunlight. The coral gives them a home. Both benefit.', vis: big('🪸 🤝 🌿') },
  { t: 'If the water stays too hot, coral pushes out its algae and turns white. This is <b>coral bleaching</b>. Food webs on the reef then suffer.', vis: chain(['algae', 'small fish', 'bigger fish', 'reef shark']) },
], [T('What are corals?', ['tiny animals called polyps', 'rocks', 'plants', 'fish'], 'Look at the first card.', 'Corals are animals.'),
    T('What causes coral bleaching?', ['water that stays too hot', 'too many fish', 'cold winters', 'sharks'], 'Look at the last card.', 'Hot water makes coral expel its algae.')], TZ);
Q('science', 7, 's7-reef', 'How do coral and algae help each other?', ['Algae make food; coral gives them a home.', 'Coral eats the algae.', 'Algae build the reef out of rock.', 'They don\'t help each other.'], 'Look at the second card.', 'Each gives the other something it needs.');
Q('science', 7, 's7-reef', 'In the food chain shown, what eats the small fish?', ['bigger fish', 'algae', 'coral', 'sunlight'], 'Look at the chain.', 'Bigger fish eat small fish.');
Q('science', 7, 's7-reef', 'What gives the algae energy to make food?', ['sunlight', 'sharks', 'sand', 'the Moon'], 'Look at the second card.', 'Algae use sunlight.');

/* ======================= HEART PLAINS TREK: HASS ======================= */
L('h3-names', 'hass', 3, 'How places get their names', 'AC v9 Year 3 HASS: History (the importance of places and names in the local community)', [
  { t: 'Many places in Australia have names from <b>Aboriginal languages</b>, like Uluru, Wagga Wagga and Parramatta.', vis: big('🗺️ Uluru · Wagga Wagga · Parramatta') },
  { t: 'Some places are named after <b>people</b>. Brisbane is named after Sir Thomas Brisbane, an early governor of New South Wales.', vis: big('👤 Brisbane') },
  { t: 'Space objects get names too. <b>Pluto</b> was named by Venetia Burney, an 11-year-old girl from England, in 1930.', vis: big('👧 named Pluto') },
], [T('Who named Pluto?', ['an 11-year-old girl called Venetia Burney', 'a king', 'a robot', 'Captain Cook'], 'Look at the last card.', 'Venetia Burney, aged 11, suggested the name.'),
    T('Which place name comes from an Aboriginal language?', ['Uluru', 'Brisbane', 'Victoria', 'New South Wales'], 'Look at the first card.', 'Uluru is an Aboriginal name.')], SP);
Q('hass', 3, 'h3-names', 'Brisbane is named after…', ['Sir Thomas Brisbane, a governor', 'a river animal', 'a type of tree', 'a planet'], 'Look at the second card.', 'It is named after Sir Thomas Brisbane.');
Q('hass', 3, 'h3-names', 'Where can place names come from?', ['Aboriginal languages and people\'s names', 'only from numbers', 'only from planets', 'nowhere'], 'Look at the first two cards.', 'Names come from languages, people and more.');
Q('hass', 3, 'h3-names', 'In what year was Pluto named?', ['1930', '2006', '2015', '1788'], 'Look at the last card.', 'Pluto was named in 1930.');

L('h4-compass', 'hass', 4, 'Compass directions', 'AC v9 Year 4 HASS: Geography (using maps, scale and direction)', [
  { t: 'The four main <b>compass points</b> are north, east, south and west. Remember them clockwise: <b>N</b>ever <b>E</b>at <b>S</b>oggy <b>W</b>orms.', vis: big('🧭 N E S W') },
  { t: 'Between them are north-east (NE), south-east (SE), south-west (SW) and north-west (NW).', vis: table([['Between', 'Direction'], ['north and east', 'NE'], ['south and east', 'SE'], ['south and west', 'SW'], ['north and west', 'NW']]) },
  { t: 'A compass needle points north. The Sun rises in the <b>east</b> and sets in the <b>west</b>.', vis: big('🌅 east · 🌇 west') },
], [T('Which direction is opposite north?', ['south', 'east', 'west', 'up'], 'Look at the compass.', 'South is opposite north.'),
    T('Where does the Sun rise?', ['in the east', 'in the west', 'in the north', 'in the south'], 'Look at the last card.', 'The Sun rises in the east.')], SP);
Q('hass', 4, 'h4-compass', 'What is the direction halfway between south and west?', ['SW', 'NW', 'SE', 'NE'], 'Look at the table.', 'Halfway between south and west is SW.');
Q('hass', 4, 'h4-compass', 'Going clockwise from north, which point comes next?', ['east', 'west', 'south', 'north-west'], 'Never Eat Soggy Worms.', 'N, then E.');
Q('hass', 4, 'h4-compass', 'Which way does a compass needle point?', ['north', 'south', 'down', 'at the Sun'], 'Look at the last card.', 'It points north.');

L('h5-inventions', 'hass', 5, 'Australian inventions', 'AC v9 Year 5 HASS: History (significant individuals and their contributions)', [
  { t: 'Aboriginal people invented the <b>returning boomerang</b>, a clever curved throwing tool.', vis: big('🪃') },
  { t: 'Australians have invented many things used around the world.', vis: table([['Invention', 'Australian inventor'], ['black box flight recorder', 'David Warren'], ['cochlear implant (bionic ear)', 'Graeme Clark'], ['key technology in Wi-Fi', 'a CSIRO team']]) },
  { t: 'Inventions often solve a <b>problem</b>: the black box helps find out why planes crash so flying can be made safer.', vis: big('❓ problem ➜ 💡 invention') },
], [T('Who invented the black box flight recorder?', ['David Warren', 'Graeme Clark', 'Captain Cook', 'Clyde Tombaugh'], 'Look at the table.', 'David Warren invented the black box.'),
    T('What does a cochlear implant help people do?', ['hear', 'see', 'fly', 'swim'], 'It is called a bionic ear.', 'It helps people hear.')], { ...SP, flag: 'Wi-Fi: CSIRO developed and patented a key part of the technology (often described as "inventing Wi-Fi").' });
Q('hass', 5, 'h5-inventions', 'Which tool did Aboriginal people invent?', ['the returning boomerang', 'the black box', 'Wi-Fi', 'the telescope'], 'Look at the first card.', 'The returning boomerang.');
Q('hass', 5, 'h5-inventions', 'Why was the black box invented?', ['to find out why planes crash', 'to play music', 'to store food', 'to light a room'], 'Look at the last card.', 'It records what happens on a plane.');
Q('hass', 5, 'h5-inventions', 'Which Australian organisation helped develop Wi-Fi?', ['CSIRO', 'NASA', 'the BBC', 'the Bureau of Meteorology'], 'Look at the table.', 'A CSIRO team developed key Wi-Fi technology.');

L('h6-population', 'hass', 6, 'Where Australians live', 'AC v9 Year 6 HASS: Geography (population distribution and its causes)', [
  { t: 'Australia has about <b>27 million</b> people, but they are not spread out evenly.', vis: big('👥 about 27 million') },
  { t: 'Most people live in cities near the <b>coast</b>, especially in the east and south-east. About two thirds live in the capital cities.', vis: big('🏙️ coast · 🏜️ inland') },
  { t: 'Much of inland Australia is dry, with few towns. Water, jobs and climate help explain where people live.', vis: table([['Reason', 'Effect'], ['more rain on the coast', 'more farms and towns'], ['jobs in cities', 'cities grow'], ['dry inland', 'few people']]) },
], [T('Where do most Australians live?', ['in cities near the coast', 'in the desert', 'on islands only', 'in the mountains'], 'Look at the second card.', 'Most live in coastal cities.'),
    T('Why do few people live inland?', ['Much of it is very dry.', 'It is too cold.', 'It is underwater.', 'It is not allowed.'], 'Look at the last card.', 'The inland is mostly dry.')], { ...SP, flag: 'Australia\'s population about 27 million (2024 to 2025); about two thirds live in greater capital cities.' });
Q('hass', 6, 'h6-population', 'About how many people live in Australia?', ['27 million', '2 million', '270 million', '2 billion'], 'Look at the first card.', 'About 27 million.');
Q('hass', 6, 'h6-population', 'About what fraction of Australians live in capital cities?', ['two thirds', 'one tenth', 'all of them', 'none'], 'Look at the second card.', 'About two thirds.');
Q('hass', 6, 'h6-population', 'Which is a reason cities grow?', ['They have lots of jobs.', 'They have no water.', 'They are in deserts.', 'They are far from everything.'], 'Look at the table.', 'Jobs attract people to cities.');

L('h7-sources', 'hass', 7, 'Primary and secondary sources', 'AC v9 Year 7 HASS: History (identify and evaluate sources)', [
  { t: 'A <b>primary source</b> was made at the time being studied: a diary, a letter, a photo, an artefact.', vis: big('📜 made at the time') },
  { t: 'A <b>secondary source</b> was made later, using other sources: a textbook, a documentary, a website article.', vis: table([['Source', 'Type'], ['Tombaugh\'s 1930 photos of Pluto', 'primary'], ['a 2020 book about Pluto\'s discovery', 'secondary'], ['a convict\'s letter from 1820', 'primary']]) },
  { t: 'Historians ask: Who made it? When? Why? Is it reliable? Every source has a point of view.', vis: big('❓ who · when · why') },
], [T('Which is a primary source?', ['a diary written during the gold rush', 'a modern textbook about the gold rush', 'a documentary made last year', 'a quiz website'], 'Made at the time.', 'The diary was written at the time.'),
    T('What is a secondary source?', ['something made later, using other sources', 'the second page of a book', 'a source that is always wrong', 'an artefact'], 'Look at the second card.', 'Secondary sources are made later.')], SP);
Q('hass', 7, 'h7-sources', 'Clyde Tombaugh\'s 1930 photos of Pluto are…', ['a primary source', 'a secondary source', 'fiction', 'not a source'], 'Look at the table.', 'They were made at the time of the discovery.');
Q('hass', 7, 'h7-sources', 'Which question helps judge if a source is reliable?', ['Who made it and why?', 'What colour is it?', 'How heavy is it?', 'Is it long?'], 'Look at the last card.', 'Knowing who and why reveals point of view.');
Q('hass', 7, 'h7-sources', 'A documentary made in 2024 about ancient Egypt is…', ['a secondary source', 'a primary source', 'an artefact', 'a diary'], 'It was made much later.', 'It was made long after, so it is secondary.');

/* ======================= BLADED ICE DRIVE: GRAMMAR ======================= */
L('e3-qwords', 'english', 3, 'Question words', 'AC v9 Year 3 English: Language (sentences: statements and questions)', [
  { t: 'Questions often start with a <b>question word</b> and end with a <b>question mark</b> (?).', vis: big('Who? What? Where? When? Why? How?') },
  { t: 'Each question word asks for a different kind of answer.', vis: table([['Word', 'Asks about'], ['who', 'a person'], ['where', 'a place'], ['when', 'a time'], ['why', 'a reason']]) },
  { t: '"<b>Where</b> is Charon?" asks about a place. "<b>When</b> do we fly?" asks about a time.', vis: big('📍 where · ⏰ when') },
], [T('Which question word asks about a place?', ['where', 'who', 'when', 'why'], 'Look at the table.', 'Where asks about a place.'),
    T('What punctuation ends a question?', ['a question mark', 'a full stop', 'a comma', 'an apostrophe'], 'Look at the first card.', 'Questions end with a question mark.')], BL);
Q('english', 3, 'e3-qwords', 'Choose the best word: "___ discovered Pluto?"', ['Who', 'Where', 'When', 'How many'], 'The answer is a person.', 'Who asks about a person.');
Q('english', 3, 'e3-qwords', 'Choose the best word: "___ is the rover so dusty?"', ['Why', 'Who', 'Where', 'When'], 'The answer is a reason.', 'Why asks for a reason.');
Q('english', 3, 'e3-qwords', 'Which sentence is a question?', ['When does the jet leave?', 'The jet leaves at noon.', 'Leave the jet now.', 'What a fast jet!'], 'Look for a question mark.', 'It asks something and ends with a question mark.');

L('e4-contract', 'english', 4, 'Contractions', 'AC v9 Year 4 English: Language (apostrophes for contractions)', [
  { t: 'A <b>contraction</b> joins two words into one shorter word. An <b>apostrophe</b> shows where letters are missing.', vis: big('do not ➜ don\'t') },
  { t: 'Common contractions:', vis: table([['Words', 'Contraction'], ['I am', 'I\'m'], ['cannot', 'can\'t'], ['it is', 'it\'s'], ['they are', 'they\'re'], ['will not', 'won\'t']]) },
  { t: 'Careful: <b>it\'s</b> always means "it is" or "it has". <b>Its</b> (no apostrophe) means "belonging to it".', vis: big('it\'s cold · its ice') },
], [T('What does "don\'t" stand for?', ['do not', 'did not', 'does it', 'done it'], 'Look at the first card.', 'Don\'t = do not.'),
    T('What is the contraction for "they are"?', ['they\'re', 'their', 'there', 'theyr'], 'Look at the table.', 'They are = they\'re.')], BL);
Q('english', 4, 'e4-contract', 'What does "won\'t" mean?', ['will not', 'want not', 'was not', 'would not'], 'Look at the table.', 'Won\'t = will not.');
Q('english', 4, 'e4-contract', 'Choose the correct word: "___ very cold on Pluto."', ['It\'s', 'Its', 'Its\'', 'It'], 'It is very cold.', 'It\'s = it is.');
Q('english', 4, 'e4-contract', 'What does the apostrophe in "I\'m" show?', ['a missing letter', 'belonging', 'a plural', 'a question'], 'I am ➜ I\'m.', 'The apostrophe replaces the missing "a".');

L('e5-degree', 'english', 5, 'Comparing adjectives', 'AC v9 Year 5 English: Language (adjectives for comparison)', [
  { t: 'Adjectives change to compare things: cold, <b>colder</b> (two things), <b>coldest</b> (three or more).', vis: table([['Adjective', 'Comparing 2', 'Comparing 3 or more'], ['cold', 'colder', 'coldest'], ['big', 'bigger', 'biggest'], ['icy', 'icier', 'iciest']]) },
  { t: 'Long adjectives use <b>more</b> and <b>most</b>: beautiful, more beautiful, most beautiful.', vis: big('more · most') },
  { t: 'Some are irregular: good, better, best · bad, worse, worst.', vis: big('good ➜ better ➜ best') },
], [T('Pluto is ___ than Neptune.', ['colder', 'coldest', 'more cold', 'colded'], 'Comparing two things.', 'Two things: colder.'),
    T('What comes after "good, better…"?', ['best', 'goodest', 'more good', 'gooder'], 'Look at the last card.', 'Good, better, best.')], BL);
Q('english', 5, 'e5-degree', 'Of all the worlds, Jupiter is the ___.', ['biggest', 'bigger', 'more big', 'bigest'], 'Comparing many things; double the g.', 'Biggest compares three or more.');
Q('english', 5, 'e5-degree', 'Which is correct?', ['the most beautiful view', 'the beautifullest view', 'the beautifuller view', 'the more beautifullest view'], 'Long adjectives use most.', 'Most beautiful.');
Q('english', 5, 'e5-degree', 'Bad, worse, ___', ['worst', 'baddest', 'worser', 'most bad'], 'It is irregular.', 'Bad, worse, worst.');

L('e6-colon', 'english', 6, 'Colons', 'AC v9 Year 6 English: Language (punctuation: colons)', [
  { t: 'A <b>colon</b> (:) can introduce a <b>list</b>: Pack three things: a helmet, gloves and a torch.', vis: big(': a helmet, gloves and a torch') },
  { t: 'A colon can also introduce an <b>explanation</b>: The rover stopped: its battery was flat.', vis: big('stopped: battery flat') },
  { t: 'The words <b>before</b> a colon should make a complete sentence.', vis: big('✅ I need three things: …') },
], [T('Which sentence uses a colon correctly?', ['Pluto has five moons: Charon, Nix, Hydra, Kerberos and Styx.', 'Pluto has: five moons.', 'Pluto: has five moons.', 'Pluto has five: moons.'], 'Words before the colon must be a full sentence.', 'The colon introduces the list of moons.'),
    T('What can a colon introduce?', ['a list or an explanation', 'only a question', 'a new paragraph', 'a person\'s name only'], 'Look at the first two cards.', 'Colons introduce lists and explanations.')], BL);
Q('english', 6, 'e6-colon', '"The jet would not start: the fuel was frozen." What does the part after the colon do?', ['explains why', 'asks a question', 'lists items', 'gives a name'], 'Look at the second card.', 'It explains why the jet would not start.');
Q('english', 6, 'e6-colon', 'Where should the colon go? "Bring these tools a drill, a hammer and rope."', ['after "tools"', 'after "Bring"', 'after "drill"', 'after "rope"'], 'Before the list.', 'Bring these tools: a drill, a hammer and rope.');
Q('english', 6, 'e6-colon', 'What must the words before a colon be?', ['a complete sentence', 'a single word', 'a question', 'a number'], 'Look at the last card.', 'They should form a complete sentence.');

L('e7-tenseshift', 'english', 7, 'Keeping tense consistent', 'AC v9 Year 7 English: Language (verb tense consistency for cohesion)', [
  { t: 'Writers choose a main tense, usually <b>past</b> or <b>present</b>, and stick to it.', vis: big('past ➜ past ➜ past') },
  { t: 'A wrong <b>tense shift</b> confuses readers: "We landed on Pluto and <b>run</b> to the base." ❌ ➜ "…and <b>ran</b> to the base." ✅', vis: table([['❌ shifts', '✅ consistent'], ['She opens the hatch and climbed out.', 'She opened the hatch and climbed out.']]) },
  { t: 'Shift tense only when the time really changes: "Yesterday we <b>flew</b> here; tomorrow we <b>will fly</b> home."', vis: big('⏪ flew · ⏩ will fly') },
], [T('Which sentence keeps the tense consistent?', ['The buggy skidded and stopped.', 'The buggy skids and stopped.', 'The buggy skidded and stops.', 'The buggy skid and stopping.'], 'Both verbs should be past.', 'Skidded and stopped are both past tense.'),
    T('When is a tense shift correct?', ['when the time really changes', 'never', 'in every sentence', 'only in poems'], 'Look at the last card.', 'Shift tense only when time changes.')], BL);
Q('english', 7, 'e7-tenseshift', 'Fix the verb: "Kai grabbed his helmet and (run) outside."', ['ran', 'runs', 'run', 'running'], 'Match grabbed.', 'Grabbed is past, so ran.');
Q('english', 7, 'e7-tenseshift', 'Which sentence has an incorrect tense shift?', ['Mia looks up and saw Charon.', 'Mia looked up and saw Charon.', 'Mia looks up and sees Charon.', 'Mia will look up and see Charon.'], 'Find present mixed with past.', 'Looks (present) and saw (past) clash.');
Q('english', 7, 'e7-tenseshift', 'Why should writers keep tense consistent?', ['so readers can follow when things happen', 'to make sentences longer', 'because past tense is banned', 'to rhyme'], 'Look at the second card.', 'Consistent tense keeps the timeline clear.');

/* ======================= CHARON JET RUN: READING ======================= */
const PP3 = '<b>P</b>ale heart of ice that sparkles bright,<br><b>L</b>onely world so far from light,<br><b>U</b>nder skies of black and blue,<br><b>T</b>iny moons go round you too,<br><b>O</b>ur last stop, we\'ve come to you!';
L('e3-acrostic', 'english', 3, 'Acrostic poems', 'AC v9 Year 3 English: Literature (features of poems)', [
  { t: 'In an <b>acrostic poem</b>, the first letters of each line spell a word, read from top to bottom.', vis: big('P · L · U · T · O') },
  { t: 'Every line is about that word. Some acrostics rhyme, some do not.', vis: big('🎵 rhyme optional') },
  { t: 'Read the first letters down the side to find the topic.', vis: big('⬇️') },
], [T('What word do the first letters spell?', ['PLUTO', 'PLANT', 'POLAR', 'SPACE'], 'Read down the bold letters.', 'P, L, U, T, O spells PLUTO.', { psg: PP3, noSpeak: true }),
    T('What does the "pale heart" sparkle like?', ['it sparkles bright', 'it is dull', 'it is hot', 'it is green'], 'Read the first line.', 'The heart of ice sparkles bright.', { psg: PP3, noSpeak: true })], CH);
Q('english', 3, 'e3-acrostic', 'Which word rhymes with "bright" in the poem?', ['light', 'blue', 'too', 'you'], 'Look at lines 1 and 2.', 'Bright and light rhyme.', { psg: PP3, noSpeak: true });
Q('english', 3, 'e3-acrostic', 'What colours are the skies in the poem?', ['black and blue', 'red and gold', 'pink and green', 'white'], 'Find "skies".', 'Skies of black and blue.', { psg: PP3, noSpeak: true });
Q('english', 3, 'e3-acrostic', 'What does the last line tell us?', ['Pluto is the last stop.', 'Pluto is the first stop.', 'They are going home.', 'They got lost.'], 'Read the O line.', 'Our last stop.', { psg: PP3, noSpeak: true });

const PP4 = '<b>Review: Charon Jet Run</b> ★★★★☆<br>The Charon Jet Run is a thrilling flight between tall ice towers with Pluto\'s moon Charon hanging huge in the sky. The jet sled is easy to steer, and the views are amazing. My only complaint is that the landing pads are small, so I wobbled a few times. Overall, I would recommend it to any explorer who loves speed. <i>Reviewed by Cadet Ari</i>';
L('e4-review', 'english', 4, 'Reading a review', 'AC v9 Year 4 English: Literacy (identify opinions and evaluative language)', [
  { t: 'A <b>review</b> gives the writer\'s <b>opinion</b> of a book, game, film or place, often with a star rating.', vis: big('★★★★☆') },
  { t: 'Good reviews give <b>positives</b>, <b>negatives</b> and a <b>recommendation</b>.', vis: table([['Part', 'Example'], ['positive', 'easy to steer'], ['negative', 'landing pads are small'], ['recommendation', 'for explorers who love speed']]) },
  { t: 'Look for <b>evaluative words</b> like thrilling, amazing, boring, disappointing.', vis: big('thrilling · amazing') },
], [T('How many stars did the reviewer give?', ['4', '5', '3', '1'], 'Count the filled stars.', 'Four filled stars.', { psg: PP4, noSpeak: true }),
    T('What was the reviewer\'s complaint?', ['The landing pads are small.', 'The jet was slow.', 'Charon was hidden.', 'It was too dark.'], 'Find "complaint".', 'The landing pads are small.', { psg: PP4, noSpeak: true })], CH);
Q('english', 4, 'e4-review', 'Who wrote the review?', ['Cadet Ari', 'Sprocket', 'Clyde Tombaugh', 'nobody'], 'Look at the end.', 'Cadet Ari reviewed it.', { psg: PP4, noSpeak: true });
Q('english', 4, 'e4-review', 'Which word is evaluative?', ['thrilling', 'towers', 'moon', 'sled'], 'It gives an opinion.', 'Thrilling shows the writer\'s opinion.', { psg: PP4, noSpeak: true });
Q('english', 4, 'e4-review', 'Who does the reviewer recommend it to?', ['explorers who love speed', 'people who hate flying', 'nobody', 'only robots'], 'Find "recommend".', 'Explorers who love speed.', { psg: PP4, noSpeak: true });

const PP5 = '<b>Pluto Should Be a Planet Again</b><br>Pluto deserves to be called a planet. Firstly, it is round, has an atmosphere, mountains and even weather, just like the planets. Secondly, it has five moons, more than Earth and Mars put together. Finally, millions of people grew up learning that there were nine planets. Some astronomers disagree, but in my view the rules should be changed. Pluto belongs in the planet club!';
L('e5-exposition', 'english', 5, 'Reading an argument', 'AC v9 Year 5 English: Literacy (persuasive texts: position, reasons and conclusion)', [
  { t: 'An <b>exposition</b> argues for one side. It starts with the writer\'s <b>position</b>.', vis: big('📣 my position') },
  { t: 'It then gives <b>reasons</b>, often using connectives like <b>firstly</b>, <b>secondly</b> and <b>finally</b>.', vis: chain(['position', 'reason 1', 'reason 2', 'reason 3', 'conclusion']) },
  { t: 'It ends by <b>restating</b> the position strongly. Readers should check whether each reason is a fact or an opinion.', vis: big('✅ fact? 💭 opinion?') },
], [T('What is the writer\'s position?', ['Pluto should be a planet again.', 'Pluto should be destroyed.', 'There should be no planets.', 'Pluto is a star.'], 'Read the title and first sentence.', 'They argue Pluto should be a planet.', { psg: PP5, noSpeak: true }),
    T('Which connective introduces the second reason?', ['Secondly', 'Firstly', 'Finally', 'But'], 'Look for the order words.', 'Secondly introduces reason two.', { psg: PP5, noSpeak: true })], CH);
Q('english', 5, 'e5-exposition', 'Which reason is about Pluto\'s moons?', ['It has five moons, more than Earth and Mars put together.', 'It is round.', 'People learnt there were nine planets.', 'It has weather.'], 'Find "moons".', 'The second reason is about moons.', { psg: PP5, noSpeak: true });
Q('english', 5, 'e5-exposition', 'Which part is an opinion, not a fact?', ['Pluto belongs in the planet club!', 'It has five moons.', 'It is round.', 'It has mountains.'], 'Facts can be checked.', '"Belongs in the planet club" is the writer\'s view.', { psg: PP5, noSpeak: true });
Q('english', 5, 'e5-exposition', 'How does the writer admit the other side?', ['"Some astronomers disagree"', '"Firstly"', '"Pluto deserves"', '"five moons"'], 'Find who disagrees.', 'They mention that some astronomers disagree.', { psg: PP5, noSpeak: true });

const PP6 = 'Long ago, the Greeks told this story. Persephone, daughter of Demeter, the goddess of the harvest, was taken to the underworld by Hades, its king (the Romans called him Pluto). Demeter was so sad that nothing would grow, and the land turned cold and bare. At last a deal was made: Persephone would spend part of each year below and part above. Whenever she returns, her mother rejoices, and flowers bloom again.';
L('e6-myth', 'english', 6, 'Myths that explain nature', 'AC v9 Year 6 English: Literature (texts from different cultures and times)', [
  { t: 'A <b>myth</b> is a traditional story, often about gods or heroes, that people once used to explain the world.', vis: big('🏛️ myth') },
  { t: 'Many myths explain <b>natural events</b>, like seasons, storms or the stars.', vis: big('🌸 ❄️ why seasons?') },
  { t: 'Many cultures have stories about the sky and land. Aboriginal and Torres Strait Islander peoples have sky stories that also carry knowledge about seasons and food.', vis: big('✨ stories carry knowledge') },
], [T('Which natural event does this myth explain?', ['the seasons', 'earthquakes', 'the tides', 'rainbows'], 'When does the land turn cold, and when do flowers bloom?', 'It explains why seasons change.', { psg: PP6, noSpeak: true }),
    T('What did the Romans call Hades?', ['Pluto', 'Demeter', 'Persephone', 'Neptune'], 'Find "Romans".', 'The Romans called him Pluto.', { psg: PP6, noSpeak: true })], CH);
Q('english', 6, 'e6-myth', 'Why did nothing grow?', ['Demeter was so sad.', 'It never rained.', 'The Sun went out.', 'Hades ate the crops.'], 'Find "nothing would grow".', 'Demeter\'s sadness stopped the plants growing.', { psg: PP6, noSpeak: true });
Q('english', 6, 'e6-myth', 'What happens when Persephone returns?', ['Flowers bloom again.', 'It snows.', 'The sea freezes.', 'Night falls.'], 'Read the last sentence.', 'Her mother rejoices and flowers bloom.', { psg: PP6, noSpeak: true });
Q('english', 6, 'e6-myth', 'Demeter was the goddess of…', ['the harvest', 'the sea', 'war', 'the Moon'], 'Read the second sentence.', 'Demeter was goddess of the harvest.', { psg: PP6, noSpeak: true });

const PP7 = 'The jet sled hovered above the last tower. Jae\'s hands were steady now. <i>Two years ago, at the Earth training bay, Jae had frozen on the first ladder, unable to move, while the others cheered from below. Sprocket had floated up beside him and whispered, "One rung at a time."</i> Jae smiled, eased the throttle forward, and dropped gently onto the pad. One rung at a time, all the way to Pluto.';
L('e7-flashback', 'english', 7, 'Flashbacks in narratives', 'AC v9 Year 7 English: Literature (narrative structure and time shifts)', [
  { t: 'A <b>flashback</b> interrupts the story to show something that happened <b>earlier</b>.', vis: big('⏩ now · ⏪ then · ⏩ now') },
  { t: 'Writers signal flashbacks with time words (<i>two years ago</i>), a tense change (<i>had frozen</i>) or a font change like italics.', vis: table([['Signal', 'Example'], ['time words', 'Two years ago'], ['past perfect tense', 'had frozen'], ['italics', 'a slanted font']]) },
  { t: 'Flashbacks explain a character\'s <b>feelings</b> or growth in the present.', vis: big('💭 why it matters now') },
], [T('Where does the flashback take place?', ['at the Earth training bay', 'on Pluto', 'on Charon', 'at home'], 'Read the italic part.', 'The flashback is at the Earth training bay.', { psg: PP7, noSpeak: true }),
    T('Which words signal the flashback?', ['Two years ago', 'The jet sled hovered', 'Jae smiled', 'all the way to Pluto'], 'Look for time words.', '"Two years ago" moves the story back in time.', { psg: PP7, noSpeak: true })], CH);
Q('english', 7, 'e7-flashback', 'What does the flashback show about Jae?', ['Jae has overcome a fear.', 'Jae has always been fearless.', 'Jae dislikes Sprocket.', 'Jae is lost.'], 'Compare then and now.', 'Jae froze then, but is steady now: growth.', { psg: PP7, noSpeak: true });
Q('english', 7, 'e7-flashback', 'Which phrase from the flashback returns at the end?', ['One rung at a time', 'the last tower', 'the others cheered', 'eased the throttle'], 'Find a repeated phrase.', '"One rung at a time" links past and present.', { psg: PP7, noSpeak: true });
Q('english', 7, 'e7-flashback', 'Which tense is "had frozen"?', ['past perfect', 'present', 'future', 'present continuous'], 'Look at the table.', '"Had frozen" is past perfect, often used for flashbacks.', { psg: PP7, noSpeak: true });

/* ======================= BLADED ICE DRIVE: DIGITAL TECHNOLOGIES ======================= */
L('d3-keys', 'digital', 3, 'Useful keyboard keys', 'AC v9 Year 3 Digital Technologies: Processes and production skills (use digital systems to create content)', [
  { t: 'Keyboards have special keys that help you type.', vis: table([['Key', 'What it does'], ['Shift', 'makes a capital letter'], ['Space bar', 'puts a space between words'], ['Backspace', 'deletes the letter before the cursor'], ['Enter (Return)', 'starts a new line']]) },
  { t: 'Hold <b>Shift</b> while pressing a letter to make a capital: Shift + p = P.', vis: big('⇧ + p = P') },
  { t: 'On an iPad the on-screen keyboard has the same keys, like the ⇧ arrow for capitals.', vis: big('📱 ⇧ ⌫ ⏎') },
], [T('Which key makes a capital letter?', ['Shift', 'Space bar', 'Backspace', 'Enter'], 'Look at the table.', 'Shift makes capitals.'),
    T('Which key deletes the letter before the cursor?', ['Backspace', 'Shift', 'Enter', 'Space bar'], 'Look at the table.', 'Backspace deletes.')], BL);
Q('digital', 3, 'd3-keys', 'Which key starts a new line?', ['Enter', 'Shift', 'Backspace', 'Space bar'], 'Look at the table.', 'Enter (Return) starts a new line.');
Q('digital', 3, 'd3-keys', 'How do you put a gap between two words?', ['press the Space bar', 'press Shift', 'press Backspace', 'turn it off'], 'Look at the table.', 'The Space bar adds a space.');
Q('digital', 3, 'd3-keys', 'How do you type a capital P?', ['hold Shift and press p', 'press p twice', 'press Enter then p', 'press Backspace'], 'Look at the second card.', 'Shift + p = P.');

L('d4-screen', 'digital', 4, 'Healthy screen habits', 'AC v9 Year 4 Digital Technologies: Processes and production skills (safe and healthy use of digital systems)', [
  { t: 'Screens are great for learning and fun, but bodies and eyes need <b>breaks</b>.', vis: big('⏸️ take breaks') },
  { t: 'Good habits: sit up straight, hold the screen at a comfy distance, look into the distance now and then, and get up and move.', vis: table([['Habit', 'Helps'], ['regular breaks', 'eyes and body'], ['sitting up straight', 'back and neck'], ['screens off before bed', 'sleep']]) },
  { t: 'That\'s why Orbit Academy reminds you after an hour of play.', vis: big('⏰ 1 hour reminder') },
], [T('Why should you take breaks from screens?', ['to rest your eyes and body', 'to make the battery bigger', 'because screens get bored', 'there is no reason'], 'Look at the first card.', 'Breaks rest your eyes and body.'),
    T('What helps you sleep better?', ['turning screens off before bed', 'playing games in bed', 'brighter screens at night', 'more screen time'], 'Look at the table.', 'Screens off before bed helps sleep.')], BL);
Q('digital', 4, 'd4-screen', 'Which is a healthy screen habit?', ['getting up to move regularly', 'playing for hours without stopping', 'holding the screen against your nose', 'slouching'], 'Look at the table.', 'Moving regularly is healthy.');
Q('digital', 4, 'd4-screen', 'Sitting up straight helps your…', ['back and neck', 'Wi-Fi', 'battery', 'score'], 'Look at the table.', 'Good posture protects your back and neck.');
Q('digital', 4, 'd4-screen', 'What does Orbit Academy do after an hour of play?', ['shows a reminder', 'deletes your game', 'turns off forever', 'nothing'], 'Look at the last card.', 'It shows a play time reminder.');

L('d5-compress', 'digital', 5, 'Making files smaller', 'AC v9 Year 5 Digital Technologies: Knowledge and understanding (how data is stored and sent)', [
  { t: '<b>Compression</b> makes files smaller, so they take less space and send faster.', vis: big('📦 big ➜ small') },
  { t: '<b>Lossless</b> compression (like a zip file) lets you get every bit back exactly. <b>Lossy</b> compression (like a JPEG photo) throws away detail you probably won\'t notice.', vis: table([['Type', 'Example', 'Get everything back?'], ['lossless', 'zip file', 'yes'], ['lossy', 'JPEG photo', 'no']]) },
  { t: 'New Horizons compressed its Pluto photos so they could be sent back to Earth faster.', vis: big('🛰️ ➜ 📦 ➜ 🌍') },
], [T('What does compression do?', ['makes files smaller', 'makes files bigger', 'deletes files', 'prints files'], 'Look at the first card.', 'Compression makes files smaller.'),
    T('Which type lets you get every bit back exactly?', ['lossless', 'lossy', 'both', 'neither'], 'Look at the table.', 'Lossless keeps everything.')], { ...BL, flag: 'New Horizons stored data and used compression to downlink images; full lossless versions were sent later.' });
Q('digital', 5, 'd5-compress', 'A JPEG photo uses which type of compression?', ['lossy', 'lossless', 'no compression', 'paper'], 'Look at the table.', 'JPEG is lossy.');
Q('digital', 5, 'd5-compress', 'Why compress a file before sending it?', ['It sends faster.', 'It looks bigger.', 'It becomes a game.', 'It adds colours.'], 'Look at the first card.', 'Smaller files send faster.');
Q('digital', 5, 'd5-compress', 'Which should use lossless compression?', ['a computer program', 'a holiday photo', 'a music stream', 'a video call'], 'Every bit of a program matters.', 'Programs must come back exactly, so lossless.');

L('d6-design', 'digital', 6, 'The design process', 'AC v9 Year 6 Digital Technologies: Processes and production skills (define, design, implement and evaluate)', [
  { t: 'Designers solve problems in steps.', vis: chain(['define', 'design', 'build', 'test', 'improve']) },
  { t: '<b>Define</b> the problem and who it is for. <b>Design</b> ideas with sketches. <b>Build</b> a first version (a <b>prototype</b>).', vis: big('✏️ ➜ 🛠️ prototype') },
  { t: '<b>Test</b> it with real users, listen to <b>feedback</b>, then <b>improve</b> it. Repeat!', vis: big('👂 feedback ➜ 🔁') },
], [T('What is a prototype?', ['a first version to test', 'the final product', 'a type of robot', 'a bug'], 'Look at the second card.', 'A prototype is an early version to test.'),
    T('What step comes after testing?', ['improve', 'define', 'give up', 'design'], 'Look at the chain.', 'After testing, you improve.')], BL);
Q('digital', 6, 'd6-design', 'What is the first step of the design process?', ['define the problem', 'build it', 'test it', 'sell it'], 'Look at the chain.', 'First define the problem.');
Q('digital', 6, 'd6-design', 'Why test with real users?', ['to get feedback on what works', 'to make them do the work', 'to finish faster without changes', 'it is not useful'], 'Look at the last card.', 'Users show what works and what doesn\'t.');
Q('digital', 6, 'd6-design', 'Kids said a game\'s buttons were too small. Which step is this?', ['feedback from testing', 'defining', 'building', 'launching'], 'They tried it and told you.', 'It is feedback gathered during testing.');

L('d7-records', 'digital', 7, 'Databases: records and fields', 'AC v9 Year 7 Digital Technologies: Knowledge and understanding (structured data)', [
  { t: 'A <b>database</b> stores data in tables. Each <b>row</b> is a <b>record</b> and each <b>column</b> is a <b>field</b>.', vis: table([['ID', 'World', 'Moons'], ['1', 'Earth', '1'], ['2', 'Mars', '2'], ['3', 'Pluto', '5']]) },
  { t: 'A <b>primary key</b> (like ID) is unique for every record, so no two records get mixed up.', vis: big('🔑 unique ID') },
  { t: 'A <b>query</b> finds records that match a condition: "Moons > 1" finds Mars and Pluto.', vis: big('🔎 Moons > 1') },
], [T('In the table, what is the row for Pluto called?', ['a record', 'a field', 'a key', 'a query'], 'Rows are records.', 'Each row is a record.'),
    T('What must be true of a primary key?', ['It is unique for every record.', 'It is always a name.', 'It can repeat.', 'It is optional.'], 'Look at the second card.', 'Primary keys are unique.')], BL);
Q('digital', 7, 'd7-records', 'In the table, "Moons" is a…', ['field', 'record', 'database', 'query'], 'Columns are fields.', 'Each column is a field.');
Q('digital', 7, 'd7-records', 'Which records match the query "Moons > 1"?', ['Mars and Pluto', 'Earth only', 'all three', 'none'], 'Which have more than 1 moon?', 'Mars (2) and Pluto (5).');
Q('digital', 7, 'd7-records', 'Why not use "World" name as the primary key if two records could share a name?', ['A primary key must be unique.', 'Names are too short.', 'Keys must be numbers only.', 'It would be faster.'], 'Look at the second card.', 'Keys must never repeat.');

/* ======================= ICE MOUNTAIN CLIMB: LANGUAGE (days) ======================= */
const DAYS = {
  fr: { mon: 'lundi', fri: 'vendredi', sat: 'samedi', sun: 'dimanche', today: 'aujourd\'hui' },
  es: { mon: 'lunes', fri: 'viernes', sat: 'sábado', sun: 'domingo', today: 'hoy' },
  de: { mon: 'Montag', fri: 'Freitag', sat: 'Samstag', sun: 'Sonntag', today: 'heute' },
  zh: { mon: '星期一|xīngqīyī', fri: '星期五|xīngqīwǔ', sat: '星期六|xīngqīliù', sun: '星期天|xīngqītiān', today: '今天|jīntiān' },
  ja: { mon: 'げつようび|getsuyōbi', fri: 'きんようび|kin\'yōbi', sat: 'どようび|doyōbi', sun: 'にちようび|nichiyōbi', today: 'きょう|kyō' },
};
for (const [lc, D] of Object.entries(DAYS)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]);
  const fl = LANGDATA[lc].flag; const extra = fl ? { flag: fl } : {};
  L(`l-${lc}-12`, 'language', 0, `${name}: days`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Monday = ${w('mon')}, Friday = ${w('fri')}.`, vis: big('📅 Mon · Fri') },
    { t: `Saturday = ${w('sat')}, Sunday = ${w('sun')}. The weekend!`, vis: big('🎉 Sat · Sun') },
    { t: `today = ${w('today')}. Say what day it is ${w('today')}!`, vis: big('📍 today') },
  ], [T(`What does ${w('mon')} mean?`, ['Monday', 'Friday', 'Sunday', 'today'], 'Look at the first card.', `${w('mon')} means Monday.`, { lang: lc }),
      T('How do you say "Sunday"?', [w('sun'), w('sat'), w('fri'), w('mon')], 'Look at the second card.', `Sunday is ${w('sun')}.`, { lang: lc })], { lang: lc, shared: true, ...TZ, ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-12`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('sat')} mean?`, ['Saturday', 'Sunday', 'Monday', 'Friday'], 'Look at the second card.', `${w('sat')} means Saturday.`);
  LQ(`How do you say "Friday" in ${name}?`, [w('fri'), w('mon'), w('sat'), w('sun')], 'Look at the first card.', `Friday is ${w('fri')}.`);
  LQ(`What does ${w('today')} mean?`, ['today', 'Monday', 'tomorrow', 'Sunday'], 'Look at the last card.', `${w('today')} means today.`);
  LQ(`How do you say "Monday" in ${name}?`, [w('mon'), w('fri'), w('today'), w('sat')], 'Look at the first card.', `Monday is ${w('mon')}.`);
}
