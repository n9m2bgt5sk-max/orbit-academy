// Mars: Rover Drive, Olympus Climb, Dust Storm Glide and Polar Ice Drill lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Mars facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain, gridMap } from './vis.js';

const RV = { zone: 'rover' }, OL = { zone: 'olympus' }, GL = { zone: 'glide' }, ICE = { zone: 'icedrill' };

/* ======================= OLYMPUS CLIMB: SCIENCE (Mars, rocks and the planets) ======================= */
L('s3-mars', 'science', 3, 'Mars: our red neighbour', 'AC v9 Year 3 Science: Earth and space sciences (Earth and other planets)', [
  { t: 'Mars is the <b>fourth</b> planet from the Sun. Earth is the third, so Mars is one of our nearest neighbours.', vis: chain(['☀️ Sun', 'Mercury', 'Venus', '🌍 Earth', '🔴 Mars']) },
  { t: 'Mars looks red because its dust and rocks have lots of <b>iron</b> in them, and the iron has <b>rusted</b>. It is like a rusty old bike, but a whole planet!', vis: big('🔴 = rusty dust') },
  { t: 'Mars is about <b>half as wide</b> as Earth. It is very cold, and its air is very thin. People could not breathe it.', vis: table([['', 'Earth', 'Mars'], ['width', 'bigger', 'about half'], ['air', 'we can breathe it', 'thin, not breathable'], ['moons', '1', '2']]) },
  { t: 'Mars has <b>two</b> small moons called <b>Phobos</b> and <b>Deimos</b>. They are lumpy, like giant potatoes.', vis: big('🥔 Phobos · 🥔 Deimos') },
], [T('Why does Mars look red?', ['Its dust has rusty iron in it.', 'It is very hot.', 'It is covered in red paint.', 'It is on fire.'], 'Think of a rusty bike.', 'The iron in Mars dust has rusted, which makes it look red.'),
    T('How many moons does Mars have?', ['2', '1', '0', '10'], 'Phobos and…', 'Mars has two moons, Phobos and Deimos.')], OL);
Q('science', 3, 's3-mars', 'Mars is the ___ planet from the Sun.', ['fourth', 'first', 'third', 'tenth'], 'Earth is third. Mars comes next.', 'Mars is the fourth planet from the Sun, just after Earth.');
Q('science', 3, 's3-mars', 'Could you breathe the air on Mars?', ['No, it is too thin and not the right gas.', 'Yes, it is just like Earth.', 'Yes, but only at night.', 'Yes, if you run fast.'], 'Astronauts would need spacesuits.', 'The air on Mars is very thin and mostly carbon dioxide, so people could not breathe it.');
Q('science', 3, 's3-mars', 'Compared with Earth, Mars is…', ['smaller', 'much bigger', 'exactly the same size', 'bigger than the Sun'], 'It is about half as wide.', 'Mars is about half as wide as Earth, so it is smaller.');
Q('science', 3, 's3-mars', 'What are Phobos and Deimos?', ['the two moons of Mars', 'two Mars rovers', 'two stars', 'two volcanoes on Earth'], 'They travel around Mars.', 'Phobos and Deimos are the two small moons of Mars.');

L('s4-rocks', 'science', 4, 'Rocks: how they form', 'AC v9 Year 4 Science: Earth and space sciences (Earth\'s surface and natural processes)', [
  { t: 'Rocks are made in different ways. Scientists sort them into three big groups: <b>igneous</b>, <b>sedimentary</b> and <b>metamorphic</b>.', vis: big('🌋 · 🏜️ · 💎') },
  { t: '<b>Igneous</b> rock forms when melted rock (lava or magma) cools and hardens. Basalt from volcanoes is igneous rock.', vis: chain(['🌋 lava', '❄️ cools', '🪨 basalt']) },
  { t: '<b>Sedimentary</b> rock forms when layers of sand, mud or shells are pressed together over a very long time. Sandstone is sedimentary. Look for the stripes!', vis: big('▤ layers ➜ sandstone') },
  { t: '<b>Metamorphic</b> rock is rock that has been changed by great heat and pressure deep underground. Marble is made from limestone this way.', vis: chain(['limestone', '🔥 heat + pressure', 'marble']) },
], [T('Which kind of rock forms when lava cools?', ['igneous', 'sedimentary', 'metamorphic', 'plastic'], 'Think of volcanoes.', 'When lava cools and hardens it makes igneous rock.'),
    T('Sandstone with stripes of layers is…', ['sedimentary', 'igneous', 'metamorphic', 'not a rock'], 'Layers pressed together.', 'Sandstone forms from layers of sand pressed together, so it is sedimentary.')], OL);
Q('science', 4, 's4-rocks', 'Marble forms when limestone is changed by heat and pressure. What kind of rock is marble?', ['metamorphic', 'igneous', 'sedimentary', 'volcanic ash'], 'Meta means change.', 'Rock changed by heat and pressure is metamorphic.');
Q('science', 4, 's4-rocks', 'Basalt comes from cooled lava. What kind of rock is it?', ['igneous', 'sedimentary', 'metamorphic', 'a fossil'], 'Lava is melted rock.', 'Basalt forms when lava cools, so it is igneous.');
Q('science', 4, 's4-rocks', 'Where are you most likely to find fossils?', ['in sedimentary rock', 'in fresh lava', 'inside a light globe', 'in the air'], 'Shells and bones get buried in layers of mud.', 'Fossils form when plants and animals are buried in layers of sediment, so they are found in sedimentary rock.');
Q('science', 4, 's4-rocks', 'Olympus Mons on Mars is a giant volcano. What kind of rock would its lava make?', ['igneous', 'sedimentary', 'metamorphic', 'sandstone'], 'Lava cools and hardens.', 'Cooled lava makes igneous rock, on Mars just like on Earth.');

L('s5-sizes', 'science', 5, 'Planet sizes and distances', 'AC v9 Year 5 Science: Earth and space sciences (the solar system)', [
  { t: 'In order from the Sun: <b>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune</b>. One memory trick: "My Very Easy Method Just Speeds Up Naming".', vis: chain(['☀️', 'Me', 'V', 'E', 'Ma', 'J', 'S', 'U', 'N']) },
  { t: 'The first four are small <b>rocky</b> planets. The last four are <b>giant</b> planets made mostly of gas or ice.', vis: table([['Rocky', 'Giants'], ['Mercury, Venus, Earth, Mars', 'Jupiter, Saturn, Uranus, Neptune']]) },
  { t: '<b>Jupiter</b> is the biggest planet. <b>Mercury</b> is the smallest. Mars is the second smallest.', vis: big('🟠 Jupiter ≫ 🌍 ≫ 🔴 ≫ ⚫ Mercury') },
  { t: 'Space is huge. Light from the Sun takes about <b>8 minutes</b> to reach Earth, even though light is the fastest thing there is.', vis: big('☀️ ➜ ⏱️ 8 min ➜ 🌍') },
], [T('Which planet is the biggest?', ['Jupiter', 'Mars', 'Earth', 'Mercury'], 'It is a giant gas planet.', 'Jupiter is the biggest planet in our solar system.'),
    T('Which planet comes straight after Earth, going out from the Sun?', ['Mars', 'Venus', 'Jupiter', 'Saturn'], 'My Very Easy Method…', 'The order is Mercury, Venus, Earth, Mars, so Mars comes after Earth.')], OL);
Q('science', 5, 's5-sizes', 'Which planet is the smallest?', ['Mercury', 'Mars', 'Earth', 'Neptune'], 'It is closest to the Sun.', 'Mercury is the smallest planet.');
Q('science', 5, 's5-sizes', 'Which of these is a rocky planet?', ['Mars', 'Jupiter', 'Saturn', 'Neptune'], 'The rocky planets are the first four.', 'Mars is one of the four rocky planets, with Mercury, Venus and Earth.');
Q('science', 5, 's5-sizes', 'About how long does sunlight take to reach Earth?', ['about 8 minutes', 'about 8 seconds', 'about 8 days', 'it arrives instantly'], 'Look at the last lesson card.', 'Sunlight takes about 8 minutes to travel from the Sun to Earth.');
Q('science', 5, 's5-sizes', 'Which planet is furthest from the Sun?', ['Neptune', 'Mars', 'Jupiter', 'Mercury'], 'It is last in the memory trick.', 'Neptune is the eighth and furthest planet from the Sun.');

L('s6-orbits', 'science', 6, 'Days and years on other planets', 'AC v9 Year 6 Science: Earth and space sciences (Earth\'s rotation and orbit, the solar system)', [
  { t: 'A <b>day</b> is how long a planet takes to <b>spin</b> once. A <b>year</b> is how long it takes to travel once <b>around the Sun</b>.', vis: big('🔄 spin = day · ⭕ orbit = year') },
  { t: 'Mars spins a little slower than Earth. A day on Mars (scientists call it a <b>sol</b>) is about <b>24 hours and 40 minutes</b>.', vis: big('🌍 24 h · 🔴 about 24 h 40 min') },
  { t: 'Planets further from the Sun take longer to go around it. A year on Mars is about <b>687 Earth days</b>, almost two Earth years.', vis: table([['Planet', 'One year'], ['Mercury', 'about 88 Earth days'], ['Earth', 'about 365 days'], ['Mars', 'about 687 Earth days']]) },
  { t: 'Some planets are strange. Venus spins so slowly that one Venus day is <b>longer</b> than one Venus year!', vis: big('🟡 Venus: day > year') },
], [T('What is a year?', ['the time a planet takes to go once around the Sun', 'the time a planet takes to spin once', '12 hours', 'the time the Moon takes to rise'], 'Orbit = year.', 'A year is one full trip around the Sun.'),
    T('A Mars year is about how many Earth days?', ['687', '365', '88', '24'], 'Almost two Earth years.', 'Mars takes about 687 Earth days to orbit the Sun.')], OL);
Q('science', 6, 's6-orbits', 'What causes day and night on a planet?', ['the planet spinning', 'the planet orbiting the Sun', 'the Moon blocking the Sun', 'clouds'], 'A day is one spin.', 'As a planet spins, each side turns towards the Sun (day) and then away from it (night).');
Q('science', 6, 's6-orbits', 'Why does Mars have a longer year than Earth?', ['It is further from the Sun, so its trip around the Sun is longer.', 'It spins faster.', 'It is bigger than Earth.', 'It has two moons.'], 'Think of running round a bigger track.', 'Mars is further from the Sun than Earth, so its orbit is longer and takes more time.');
Q('science', 6, 's6-orbits', 'About how long is a day (a sol) on Mars?', ['24 hours and 40 minutes', '12 hours', '687 days', '10 hours'], 'A little longer than an Earth day.', 'A sol is about 24 hours and 40 minutes.');
Q('science', 6, 's6-orbits', 'Mercury is the closest planet to the Sun. Its year is…', ['shorter than Earth\'s', 'longer than Earth\'s', 'the same as Earth\'s', 'longer than Mars\'s'], 'Closer to the Sun means a shorter trip.', 'Mercury\'s year is only about 88 Earth days, much shorter than ours.');

L('s7-marswater', 'science', 7, 'Evidence: was there water on Mars?', 'AC v9 Year 7 Science: Science inquiry (evidence and conclusions) with Earth and space sciences', [
  { t: 'Scientists can\'t go back in time, so they use <b>evidence</b>: clues they can observe and measure. A <b>conclusion</b> must be backed by evidence.', vis: chain(['👀 observe', '🔎 evidence', '💡 conclusion']) },
  { t: 'Orbiting spacecraft have photographed <b>dry river channels</b> and <b>deltas</b> on Mars. On Earth, these shapes are made by flowing water.', vis: big('〰️ channels · 🔺 deltas') },
  { t: 'Rovers have found rocks and minerals that, on Earth, only form in <b>water</b>. The rover Perseverance landed in <b>Jezero Crater</b> in 2021 because it was once a lake.', vis: big('🚙 ➜ 🏞️ old lake') },
  { t: 'Today, Mars has frozen water at its <b>polar ice caps</b> and under the ground. It is too cold and the air is too thin for liquid water to last long on the surface.', vis: big('🧊 poles · ❄️ underground') },
], [T('What is evidence?', ['observations and measurements that support an idea', 'a guess with no facts', 'a story someone made up', 'the title of an experiment'], 'Clues you can observe.', 'Evidence is information you can observe or measure that supports (or does not support) an idea.'),
    T('Why are dry river channels on Mars evidence of past water?', ['On Earth, the same shapes are carved by flowing water.', 'They are full of fish fossils.', 'They are blue.', 'Rovers drink from them.'], 'Compare with Earth.', 'On Earth, flowing water makes channels like these, so they suggest water once flowed on Mars.')], OL);
Q('science', 7, 's7-marswater', 'Where is water found on Mars today?', ['frozen at the poles and under the ground', 'in big blue oceans', 'in rivers flowing every day', 'nowhere at all'], 'It is very cold on Mars.', 'Today Mars has water as ice, at the polar caps and below the surface.');
Q('science', 7, 's7-marswater', 'Why was Jezero Crater chosen as a landing site for the rover Perseverance?', ['It was once a lake, so it may hold clues about past life.', 'It is the hottest place on Mars.', 'It is the top of Olympus Mons.', 'It has a city.'], 'Look at the third card.', 'Jezero Crater was once a lake with a river delta, a good place to look for signs of ancient life.');
Q('science', 7, 's7-marswater', 'A student says "Mars had water, so it definitely had life." What is wrong with this conclusion?', ['Water makes life possible, but it is not evidence that life was there.', 'Nothing, it is proven.', 'Mars never had water.', 'Life does not need water.'], 'Does the evidence show life, or only water?', 'Evidence of water shows Mars could have supported life. It does not prove life existed. That needs its own evidence.');
Q('science', 7, 's7-marswater', 'Why can\'t liquid water last long on the surface of Mars today?', ['It is too cold and the air is too thin.', 'The rovers drink it.', 'The Sun is too close.', 'Mars has too many moons.'], 'Think about temperature and air pressure.', 'Mars is very cold and its air is very thin, so surface water quickly freezes or turns to gas.');

/* ======================= OLYMPUS CLIMB: HASS ======================= */
L('h3-days', 'hass', 3, 'Days we celebrate and remember', 'AC v9 Year 3 HASS: History (celebrations and commemorations)', [
  { t: 'Communities mark special days. Some are <b>celebrations</b> (happy events) and some are <b>commemorations</b> (days to remember and honour people).', vis: big('🎉 celebrate · 🌺 remember') },
  { t: '<b>Australia Day</b> is on <b>26 January</b>. It marks the arrival of the First Fleet in 1788. For many Aboriginal and Torres Strait Islander people it is a sad day, so some people call it Survival Day or Invasion Day.', vis: big('📅 26 January') },
  { t: '<b>Anzac Day</b> is on <b>25 April</b>. Australians and New Zealanders remember people who served and died in wars. Many go to a dawn service.', vis: big('📅 25 April 🌅') },
  { t: '<b>NAIDOC Week</b> celebrates the history, cultures and achievements of Aboriginal and Torres Strait Islander peoples. Australians also celebrate days from many cultures, like Lunar New Year, Diwali, Eid and Christmas.', vis: big('🖤💛❤️ · 🏮 · 🪔 · 🌙 · 🎄') },
], [T('When is Anzac Day?', ['25 April', '26 January', '25 December', '1 January'], 'Look at the third card.', 'Anzac Day is on 25 April.'),
    T('A commemoration is a day to…', ['remember and honour people or events', 'eat birthday cake', 'go back to school', 'buy new clothes'], 'Think of Anzac Day.', 'A commemoration is a day to remember and honour people or events.')], OL);
Q('hass', 3, 'h3-days', 'What date is Australia Day?', ['26 January', '25 April', '1 July', '25 December'], 'It is in summer, early in the year.', 'Australia Day is on 26 January.');
Q('hass', 3, 'h3-days', 'NAIDOC Week celebrates…', ['the history, cultures and achievements of Aboriginal and Torres Strait Islander peoples', 'the start of the cricket season', 'the first day of school', 'the planet Mars'], 'Look at the fourth card.', 'NAIDOC Week celebrates Aboriginal and Torres Strait Islander peoples\' history, cultures and achievements.');
Q('hass', 3, 'h3-days', 'On Anzac Day many people go to a service at…', ['dawn', 'midnight', 'lunchtime', 'the beach only'], 'It is very early in the morning.', 'Many Anzac Day services are held at dawn.');
Q('hass', 3, 'h3-days', 'Diwali, Lunar New Year and Eid are…', ['celebrations from different cultures that many Australians enjoy', 'names of Mars moons', 'Australian states', 'kinds of rock'], 'Look at the fourth card.', 'They are festivals from different cultures, celebrated by many Australians.');

L('h4-fleet', 'hass', 4, 'The First Fleet arrives', 'AC v9 Year 4 HASS: History (First Nations Australians and the arrival of the First Fleet)', [
  { t: 'Aboriginal and Torres Strait Islander peoples have lived in Australia for <b>more than 60,000 years</b>. There were hundreds of different groups, each with its own Country and languages.', vis: big('🖤💛❤️ 60,000+ years') },
  { t: 'In <b>1788</b>, the <b>First Fleet</b> of <b>11 ships</b> sailed from Britain to set up a colony. Most of the people on board were convicts.', vis: big('⛵ × 11 · 1788') },
  { t: 'The fleet was led by <b>Captain Arthur Phillip</b>. It first reached Botany Bay, then moved to <b>Sydney Cove</b>, where the colony began on <b>26 January 1788</b>.', vis: chain(['🇬🇧 Britain', '🌊 8 months at sea', '⚓ Botany Bay', '🏕️ Sydney Cove']) },
  { t: 'The land around Sydney Cove was the Country of the <b>Gadigal</b> people. The arrival of the British changed their lives forever, bringing disease and taking their land.', vis: big('🏞️ Gadigal Country') },
], [T('How many ships were in the First Fleet?', ['11', '1', '3', '100'], 'Look at the second card.', 'There were 11 ships in the First Fleet.'),
    T('Who led the First Fleet?', ['Captain Arthur Phillip', 'Captain James Cook', 'Ned Kelly', 'Queen Victoria'], 'Look at the third card.', 'Captain Arthur Phillip led the First Fleet.')], OL);
Q('hass', 4, 'h4-fleet', 'In what year did the First Fleet arrive?', ['1788', '1901', '1770', '1969'], 'Look at the second card.', 'The First Fleet arrived in 1788.');
Q('hass', 4, 'h4-fleet', 'Most of the people on the First Fleet were…', ['convicts', 'tourists', 'astronauts', 'farmers from Australia'], 'Britain was sending them away as punishment.', 'Most of the people on board were convicts.');
Q('hass', 4, 'h4-fleet', 'Whose Country is the land around Sydney Cove?', ['the Gadigal people', 'the British', 'Captain Phillip', 'nobody\'s'], 'Look at the last card.', 'Sydney Cove is on Gadigal Country.');
Q('hass', 4, 'h4-fleet', 'How long had Aboriginal and Torres Strait Islander peoples lived in Australia before 1788?', ['more than 60,000 years', 'about 100 years', 'about 10 years', 'about 1,000 years'], 'It is a very, very long time.', 'They had lived here for more than 60,000 years.');

L('h5-gold', 'hass', 5, 'The gold rushes', 'AC v9 Year 5 HASS: History (the Australian colonies in the 1800s)', [
  { t: 'In <b>1851</b>, gold was found in New South Wales, near Bathurst, and soon after in Victoria at places like <b>Ballarat</b> and <b>Bendigo</b>.', vis: big('🪙 1851') },
  { t: 'Thousands of people rushed to the goldfields from around the world, including many from <b>China</b>. The colonies\' populations grew very quickly.', vis: big('🌏 ➜ ⛏️ 📈') },
  { t: 'Miners had to pay for an expensive <b>licence</b> to dig, even if they found nothing. In <b>1854</b>, miners at Ballarat built a stockade and protested. This was the <b>Eureka Stockade</b>.', vis: big('⛏️ ✊ Eureka 1854') },
  { t: 'Soldiers attacked the stockade and people were killed. Afterwards the licence was replaced and miners won the right to vote. Eureka is remembered as a step towards democracy.', vis: chain(['💸 licence', '✊ protest', '🗳️ vote']) },
], [T('Where was the Eureka Stockade?', ['Ballarat', 'Sydney', 'Perth', 'Darwin'], 'Look at the third card.', 'The Eureka Stockade was at Ballarat, in Victoria.'),
    T('Why did miners protest at Eureka?', ['They had to pay an expensive licence to dig.', 'They wanted more rain.', 'They wanted a railway to Mars.', 'They had found too much gold.'], 'Licence…', 'Miners were angry about paying expensive licences, even when they found nothing.')], OL);
Q('hass', 5, 'h5-gold', 'In what year did the gold rushes begin?', ['1851', '1788', '1901', '1854'], 'Look at the first card.', 'Gold was found in 1851, which started the gold rushes.');
Q('hass', 5, 'h5-gold', 'What happened to the population of the colonies during the gold rushes?', ['It grew very quickly.', 'It got much smaller.', 'It stayed the same.', 'Everyone moved to Mars.'], 'Thousands of people rushed in.', 'Thousands of people arrived, so the population grew very quickly.');
Q('hass', 5, 'h5-gold', 'What year was the Eureka Stockade?', ['1854', '1851', '1788', '1915'], 'A few years after gold was found.', 'The Eureka Stockade was in 1854.');
Q('hass', 5, 'h5-gold', 'Why is the Eureka Stockade remembered today?', ['as a step towards democracy and the right to vote', 'as the place gold was first found', 'as the first Australian space launch', 'as the start of the First Fleet'], 'Look at the last card.', 'After Eureka, miners won the right to vote, so it is remembered as a step towards democracy.');

L('h6-govt', 'hass', 6, 'Three levels of government', 'AC v9 Year 6 HASS: Civics and citizenship (roles of the three levels of government)', [
  { t: 'Australia has <b>three levels of government</b>: <b>federal</b> (for the whole country), <b>state or territory</b>, and <b>local</b> (your council).', vis: chain(['🇦🇺 federal', '🗺️ state', '🏘️ local']) },
  { t: 'The <b>federal</b> government meets in <b>Parliament House, Canberra</b>. It looks after things for all Australians, like defence, passports and money. It is led by the <b>Prime Minister</b>.', vis: big('🏛️ Canberra') },
  { t: '<b>State and territory</b> governments look after things like schools, public hospitals and police. A state government is led by a <b>Premier</b>.', vis: big('🏫 🏥 🚓') },
  { t: '<b>Local councils</b> look after the neighbourhood: rubbish collection, parks, libraries and local roads. Australian citizens aged 18 and over must vote.', vis: big('🗑️ 🌳 📚 🗳️') },
], [T('Which level of government collects your household rubbish?', ['local council', 'federal', 'state', 'none of them'], 'It is the level closest to your street.', 'Local councils look after rubbish collection.'),
    T('Who leads the federal government?', ['the Prime Minister', 'the Premier', 'the Mayor', 'the Principal'], 'Look at the second card.', 'The Prime Minister leads the federal government.')], OL);
Q('hass', 6, 'h6-govt', 'Where does the federal Parliament meet?', ['Canberra', 'Sydney', 'Melbourne', 'Brisbane'], 'It is the national capital.', 'Federal Parliament meets at Parliament House in Canberra.');
Q('hass', 6, 'h6-govt', 'Which level of government looks after passports?', ['federal', 'local', 'state', 'the school'], 'Passports are for the whole country.', 'Passports are handled by the federal government.');
Q('hass', 6, 'h6-govt', 'A state government is led by…', ['a Premier', 'a Prime Minister', 'a King', 'a Mayor'], 'Look at the third card.', 'A state government is led by a Premier.');
Q('hass', 6, 'h6-govt', 'At what age must Australian citizens vote?', ['18 and over', '10 and over', '16 and over', '30 and over'], 'Look at the last card.', 'Australian citizens aged 18 and over must vote.');

L('h7-egypt', 'hass', 7, 'Ancient Egypt', 'AC v9 Year 7 HASS: History (the ancient world, Egypt)', [
  { t: 'Ancient Egypt grew up along the <b>Nile River</b>. Each year the Nile flooded and left rich, dark soil, so farmers could grow crops in the desert.', vis: chain(['🌊 flood', '🟫 rich soil', '🌾 crops']) },
  { t: 'Egypt was ruled by kings called <b>pharaohs</b>. Egyptians believed in life after death, so they preserved bodies as <b>mummies</b>.', vis: big('👑 pharaoh · ⚱️ mummy') },
  { t: 'The <b>pyramids</b> at Giza were built as <b>tombs</b> for pharaohs. They are more than 4,000 years old.', vis: big('🔺🔺🔺 Giza') },
  { t: 'Egyptians wrote with picture symbols called <b>hieroglyphs</b>. The <b>Rosetta Stone</b>, which has the same text in three scripts, helped experts learn to read them.', vis: big('𓂀 𓆣 𓋹') },
], [T('Why was the Nile River so important?', ['Its floods left rich soil for farming.', 'It was full of gold.', 'It was the only road.', 'It made the desert colder.'], 'Look at the first card.', 'The Nile\'s yearly floods left rich soil, so farmers could grow food.'),
    T('What were the pyramids at Giza built as?', ['tombs for pharaohs', 'houses for farmers', 'schools', 'lighthouses'], 'Look at the third card.', 'The pyramids were built as tombs for pharaohs.')], OL);
Q('hass', 7, 'h7-egypt', 'What were the rulers of ancient Egypt called?', ['pharaohs', 'emperors of Rome', 'premiers', 'mayors'], 'Look at the second card.', 'The rulers of ancient Egypt were called pharaohs.');
Q('hass', 7, 'h7-egypt', 'What are hieroglyphs?', ['picture symbols used for writing', 'Egyptian boats', 'pyramid stones', 'types of crops'], 'Look at the last card.', 'Hieroglyphs are the picture symbols Egyptians used for writing.');
Q('hass', 7, 'h7-egypt', 'How did the Rosetta Stone help historians?', ['It had the same text in three scripts, so hieroglyphs could be decoded.', 'It was a map of the pyramids.', 'It showed how to make mummies.', 'It was used to build the Nile.'], 'Three scripts, one message.', 'Because it had the same text in hieroglyphs and in Greek, experts could use it to work out hieroglyphs.');
Q('hass', 7, 'h7-egypt', 'Why did Egyptians make mummies?', ['They believed in life after death.', 'To scare robbers.', 'To grow crops.', 'To decorate the Nile.'], 'Look at the second card.', 'Egyptians believed in life after death, so they preserved bodies.');

/* ======================= POLAR ICE DRILL: SCIENCE (materials and matter) ======================= */
L('s3-melt', 'science', 3, 'Melting and freezing', 'AC v9 Year 3 Science: Chemical sciences (how heating and cooling change materials)', [
  { t: 'Heating and cooling can change materials. When ice is heated it <b>melts</b> into liquid water. When water is cooled enough it <b>freezes</b> into ice.', vis: chain(['🧊 ice', '🔥 heat', '💧 water', '❄️ cool', '🧊 ice']) },
  { t: 'Pure water freezes at <b>0 °C</b>. Your freezer is colder than that, so ice blocks stay frozen.', vis: big('🌡️ 0 °C') },
  { t: 'Lots of things melt when heated: chocolate, butter, candle wax and ice cream. Melting and freezing can be <b>undone</b>: melted chocolate can set hard again.', vis: big('🍫 🧈 🕯️ 🍦') },
  { t: 'The poles of Mars have huge ice caps. They grow in winter and shrink in summer, as some of the ice turns back into gas.', vis: big('🔴 🧊 poles') },
], [T('What happens when you heat ice?', ['It melts into water.', 'It gets colder.', 'It turns into rock.', 'Nothing.'], 'Think of an ice block in the sun.', 'Heating ice makes it melt into liquid water.'),
    T('At what temperature does pure water freeze?', ['0 °C', '100 °C', '50 °C', '20 °C'], 'Look at the second card.', 'Pure water freezes at 0 °C.')], ICE);
Q('science', 3, 's3-melt', 'Which of these melts on a hot day?', ['an ice cream', 'a rock', 'a metal spoon', 'a wooden block'], 'Which one drips?', 'Ice cream melts quickly in the heat.');
Q('science', 3, 's3-melt', 'Water is put in the freezer. What happens?', ['It freezes into ice.', 'It boils.', 'It disappears.', 'It turns into juice.'], 'Freezers are very cold.', 'Cooling water enough makes it freeze into ice.');
Q('science', 3, 's3-melt', 'Melted chocolate is put in the fridge. What happens?', ['It goes hard again.', 'It stays runny forever.', 'It turns into milk.', 'It catches fire.'], 'Melting can be undone.', 'Cooling the chocolate makes it solid again.');
Q('science', 3, 's3-melt', 'Which word means changing from solid to liquid?', ['melting', 'freezing', 'boiling', 'sleeping'], 'Ice to water.', 'Melting is when a solid turns into a liquid.');

L('s4-materials', 'science', 4, 'Materials and their properties', 'AC v9 Year 4 Science: Chemical sciences (natural and made materials and their properties)', [
  { t: 'Everything is made of <b>materials</b>. <b>Natural</b> materials come from nature: wood, wool, cotton, stone. <b>Made</b> (processed) materials are changed by people: plastic, glass, paper, steel.', vis: table([['Natural', 'Made'], ['wood', 'plastic'], ['wool', 'glass'], ['stone', 'paper']]) },
  { t: 'A material\'s <b>properties</b> describe it: hard or soft, flexible or stiff, waterproof or absorbent, see-through (transparent) or not.', vis: big('🪨 hard · 🧽 soft · 🪟 see-through') },
  { t: 'We choose materials for jobs by their properties. A raincoat needs to be <b>waterproof</b>. A window needs to be <b>transparent</b>.', vis: big('🧥 waterproof · 🪟 transparent') },
  { t: 'A Mars base would need very special materials: strong, airtight, and good at keeping heat in!', vis: big('🏠 🔒 🌡️') },
], [T('Which material is natural?', ['wool', 'plastic', 'glass', 'steel'], 'It comes from sheep.', 'Wool comes straight from sheep, so it is natural.'),
    T('Which property does a raincoat need?', ['waterproof', 'absorbent', 'see-through', 'soft'], 'It must keep rain out.', 'A raincoat must be waterproof so rain cannot get through.')], ICE);
Q('science', 4, 's4-materials', 'Why are windows made of glass?', ['Glass is transparent, so light comes through.', 'Glass is soft.', 'Glass is absorbent.', 'Glass is natural.'], 'You need to see through a window.', 'Glass is transparent, so we can see through it and light gets in.');
Q('science', 4, 's4-materials', 'Which of these is a made (processed) material?', ['plastic', 'cotton', 'stone', 'wood'], 'People make it in factories.', 'Plastic is made by people, so it is a processed material.');
Q('science', 4, 's4-materials', 'A sponge soaks up water. It is…', ['absorbent', 'waterproof', 'transparent', 'magnetic'], 'It takes in water.', 'Materials that soak up water are absorbent.');
Q('science', 4, 's4-materials', 'Which material would be best for a bucket?', ['plastic', 'paper', 'cotton', 'wool'], 'It must hold water without soaking it up.', 'Plastic is waterproof and strong, so it makes a good bucket.');

L('s5-states', 'science', 5, 'Solids, liquids and gases', 'AC v9 Year 5 Science: Chemical sciences (solids, liquids and gases)', [
  { t: 'Matter can be a <b>solid</b>, a <b>liquid</b> or a <b>gas</b>. Water can be all three: ice, water and steam (water vapour).', vis: big('🧊 · 💧 · ♨️') },
  { t: '<b>Solids</b> keep their own shape. <b>Liquids</b> flow and take the shape of their container, but keep the same volume. <b>Gases</b> spread out to fill any container.', vis: table([['', 'Own shape?', 'Fills container?'], ['solid', 'yes', 'no'], ['liquid', 'no', 'no, keeps its volume'], ['gas', 'no', 'yes']]) },
  { t: 'This is because of tiny <b>particles</b>. In solids they are packed tightly. In liquids they slide past each other. In gases they zoom around far apart.', vis: big('●●● · ● ●● · ●   ●') },
  { t: 'Changing state: <b>melting</b> (solid to liquid), <b>freezing</b> (liquid to solid), <b>evaporating</b> (liquid to gas), <b>condensing</b> (gas to liquid).', vis: chain(['🧊', 'melt ➜ 💧', 'evaporate ➜ ♨️']) },
], [T('Which state of matter spreads out to fill any container?', ['gas', 'solid', 'liquid', 'none'], 'Think of air in a balloon.', 'A gas spreads out to fill its container.'),
    T('Water vapour turning into drops on a cold window is called…', ['condensing', 'melting', 'freezing', 'evaporating'], 'Gas to liquid.', 'When a gas turns into a liquid it is condensing.')], ICE);
Q('science', 5, 's5-states', 'Which of these is a liquid?', ['milk', 'a brick', 'air', 'a pencil'], 'It flows and can be poured.', 'Milk flows and takes the shape of its container, so it is a liquid.');
Q('science', 5, 's5-states', 'A puddle disappears on a sunny day. What happened to the water?', ['It evaporated into the air.', 'It froze.', 'It melted.', 'It turned into sand.'], 'Liquid to gas.', 'The Sun heats the water and it evaporates into water vapour.');
Q('science', 5, 's5-states', 'In which state are the particles packed most tightly?', ['solid', 'liquid', 'gas', 'all the same'], 'Solids keep their shape.', 'Particles in a solid are packed tightly together.');
Q('science', 5, 's5-states', 'Juice is poured from a tall glass into a wide bowl. What stays the same?', ['the amount (volume) of juice', 'the shape of the juice', 'the height of the juice', 'nothing'], 'Liquids change shape but…', 'A liquid takes the shape of its container, but its volume stays the same.');

L('s6-changes', 'science', 6, 'Reversible and irreversible changes', 'AC v9 Year 6 Science: Chemical sciences (reversible and irreversible changes)', [
  { t: 'A <b>reversible</b> change can be undone. Melting ice, freezing water and dissolving salt in water are reversible: you can get the original material back.', vis: big('🧊 ⇄ 💧') },
  { t: 'An <b>irreversible</b> change makes a <b>new</b> material and cannot be undone. Cooking an egg, burning wood and baking a cake are irreversible.', vis: big('🥚 ➜ 🍳 (no way back)') },
  { t: '<b>Rusting</b> is irreversible too. Iron reacts with oxygen and water to make rust. Mars is red because iron in its rocks and dust has rusted!', vis: chain(['⚙️ iron', '+ oxygen + water', '🟠 rust']) },
  { t: 'Clues to a new material: a change of colour, gas bubbles, light or heat being given off, or a smell.', vis: big('🎨 🫧 🔥 👃') },
], [T('Which change is irreversible?', ['cooking an egg', 'melting ice', 'freezing water', 'melting chocolate'], 'Which one can\'t be undone?', 'A cooked egg can never go back to raw, so cooking is irreversible.'),
    T('Why is Mars red?', ['Iron in its dust has rusted.', 'It is very hot.', 'It reflects the Sun\'s red light only.', 'It is made of bricks.'], 'Look at the third card.', 'Iron in Mars rocks and dust has rusted, giving it a red colour.')], ICE);
Q('science', 6, 's6-changes', 'Salt dissolves in water. How could you get the salt back?', ['Let the water evaporate.', 'Freeze the water.', 'Stir it more.', 'You can\'t ever.'], 'Dissolving is reversible.', 'If the water evaporates, the salt is left behind, so dissolving is reversible.');
Q('science', 6, 's6-changes', 'Which of these is a reversible change?', ['water freezing into ice', 'paper burning', 'bread toasting', 'a nail rusting'], 'Which can be undone?', 'Ice can melt back into water, so freezing is reversible.');
Q('science', 6, 's6-changes', 'Which is a clue that a new material has been made?', ['gas bubbles appear', 'it was cut in half', 'it was moved', 'it was painted the same colour'], 'Look at the last card.', 'Gas bubbles can show that a new substance has formed.');
Q('science', 6, 's6-changes', 'Rust forms when iron reacts with…', ['oxygen and water', 'sand and salt', 'sunlight only', 'plastic'], 'Bikes left out in the rain rust.', 'Iron rusts when it reacts with oxygen and water.');

L('s7-mixtures', 'science', 7, 'Mixtures and separating them', 'AC v9 Year 7 Science: Chemical sciences (mixtures and separation techniques)', [
  { t: 'A <b>mixture</b> is two or more substances mixed but not joined chemically. Sand in water, salty water and trail mix are mixtures.', vis: big('🥜🍫🍇 trail mix') },
  { t: '<b>Filtering</b> separates an <b>insoluble</b> solid from a liquid: the water passes through filter paper and the sand stays behind.', vis: chain(['🟤💧 sandy water', '🧻 filter', '💧 clear water']) },
  { t: '<b>Evaporation</b> separates a <b>dissolved</b> solid from a liquid: heat salty water and the water leaves as vapour, leaving salt crystals.', vis: chain(['🧂💧', '🔥 heat', '🧂 salt crystals']) },
  { t: 'Other methods: <b>sieving</b> (different sized solids), <b>magnets</b> (iron from other materials) and <b>decanting</b> (pouring off a liquid). Melted Mars ice would need cleaning before people could drink it.', vis: big('🕸️ sieve · 🧲 magnet · 🫗 decant') },
], [T('Which method separates sand from water?', ['filtering', 'evaporation', 'a magnet', 'freezing'], 'The sand doesn\'t dissolve.', 'Filtering traps the insoluble sand while water passes through.'),
    T('How can you get salt back from salty water?', ['evaporation', 'filtering', 'a magnet', 'sieving'], 'The salt is dissolved.', 'Evaporating the water leaves the dissolved salt behind.')], ICE);
Q('science', 7, 's7-mixtures', 'Which method separates iron filings from sand?', ['a magnet', 'evaporation', 'filtering', 'dissolving'], 'Iron is magnetic.', 'A magnet attracts the iron filings and leaves the sand.');
Q('science', 7, 's7-mixtures', 'Which of these is a mixture?', ['sand and water', 'pure water', 'pure gold', 'pure oxygen'], 'Two substances mixed together.', 'Sand and water are two substances mixed but not joined, so it is a mixture.');
Q('science', 7, 's7-mixtures', 'Which method would separate small pebbles from fine sand?', ['sieving', 'evaporation', 'a magnet', 'condensing'], 'Different sized pieces.', 'A sieve lets the fine sand through and keeps the pebbles.');
Q('science', 7, 's7-mixtures', 'A substance that does not dissolve in water is…', ['insoluble', 'soluble', 'evaporated', 'transparent'], 'In- means not.', 'A substance that does not dissolve is insoluble.');

/* ======================= POLAR ICE DRILL: LANGUAGE (weather words) ======================= */
const WEATHER = {
  fr: { hot: 'chaud', cold: 'froid', snow: 'la neige', wind: 'le vent', rain: 'la pluie', cloud: 'le nuage' },
  es: { hot: 'caliente', cold: 'frío', snow: 'la nieve', wind: 'el viento', rain: 'la lluvia', cloud: 'la nube' },
  de: { hot: 'heiß', cold: 'kalt', snow: 'der Schnee', wind: 'der Wind', rain: 'der Regen', cloud: 'die Wolke' },
  zh: { hot: '热|rè', cold: '冷|lěng', snow: '雪|xuě', wind: '风|fēng', rain: '雨|yǔ', cloud: '云|yún' },
  ja: { hot: 'あつい|atsui', cold: 'さむい|samui', snow: 'ゆき|yuki', wind: 'かぜ|kaze', rain: 'あめ|ame', cloud: 'くも|kumo' },
};
const WFLAG = { es: 'Spanish: "caliente" is hot to touch; for hot weather Spanish says "hace calor". Check this is acceptable.', ja: 'Japanese: "さむい (samui)" is cold weather; cold to touch is "つめたい (tsumetai)". Kana and romaji not checked by a native speaker.' };
for (const [lc, D] of Object.entries(WEATHER)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]);
  const fl = [LANGDATA[lc].flag, WFLAG[lc]].filter(Boolean).join(' '); const extra = fl ? { flag: fl } : {};
  L(`l-${lc}-5`, 'language', 0, `${name}: weather words`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Hot and cold: hot = ${w('hot')}, cold = ${w('cold')}. Mars is very ${w('cold')}!`, vis: big('🥵 · 🥶') },
    { t: `Weather: snow = ${w('snow')}, wind = ${w('wind')}, rain = ${w('rain')}, cloud = ${w('cloud')}.`, vis: big('❄️ 💨 🌧️ ☁️') },
    { t: 'Be the weather reporter! Look outside each morning and say the weather word out loud.', vis: big('🪟 ➜ 🗣️') },
  ], [T(`What does ${w('cold')} mean?`, ['cold', 'hot', 'snow', 'wind'], 'Mars is very…', `${w('cold')} means cold.`, { lang: lc }),
      T('How do you say "rain"?', [w('rain'), w('snow'), w('cloud'), w('wind')], 'Look at the 🌧️ on the second card.', `Rain is ${w('rain')}.`, { lang: lc })], { lang: lc, shared: true, ...ICE, ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-5`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('hot')} mean?`, ['hot', 'cold', 'rain', 'cloud'], 'The opposite of cold.', `${w('hot')} means hot.`);
  LQ(`How do you say "snow" in ${name}?`, [w('snow'), w('rain'), w('wind'), w('hot')], 'Look for the ❄️.', `Snow is ${w('snow')}.`);
  LQ(`What does ${w('wind')} mean?`, ['wind', 'cloud', 'snow', 'hot'], 'Look for the 💨.', `${w('wind')} means wind.`);
  LQ(`How do you say "cloud" in ${name}?`, [w('cloud'), w('wind'), w('rain'), w('cold')], 'Look for the ☁️.', `Cloud is ${w('cloud')}.`);
}

/* ======================= DUST STORM GLIDE: ENGLISH (grammar and words) ======================= */
L('e3-plural', 'english', 3, 'Plurals: -s, -es and -ies', 'AC v9 Year 3 English: Language (spelling, plurals)', [
  { t: 'A <b>plural</b> means more than one. Most words just add <b>-s</b>: rock → rocks, planet → planets.', vis: big('🪨 → 🪨🪨 rocks') },
  { t: 'Words ending in <b>s, sh, ch, x</b> or <b>z</b> add <b>-es</b>: box → boxes, dish → dishes, lunch → lunches.', vis: table([['One', 'Many'], ['box', 'boxes'], ['dish', 'dishes'], ['lunch', 'lunches']]) },
  { t: 'Words ending in a consonant + <b>y</b>: change the y to <b>i</b> and add <b>-es</b>. Story → stories, puppy → puppies.', vis: big('story → stor<b>ies</b>') },
  { t: 'Some plurals are irregular: child → children, mouse → mice, foot → feet.', vis: big('🧒 → 🧒🧒 children') },
], [T('What is the plural of "box"?', ['boxes', 'boxs', 'boxies', 'box'], 'Words ending in x add -es.', 'Box ends in x, so it becomes boxes.'),
    T('What is the plural of "story"?', ['stories', 'storys', 'storyes', 'storeys'], 'Change the y to i and add -es.', 'Story ends in a consonant + y, so it becomes stories.')], GL);
Q('english', 3, 'e3-plural', 'What is the plural of "lunch"?', ['lunches', 'lunchs', 'lunchies', 'lunch'], 'It ends in ch.', 'Words ending in ch add -es: lunches.');
Q('english', 3, 'e3-plural', 'What is the plural of "puppy"?', ['puppies', 'puppys', 'puppyes', 'puppes'], 'Consonant + y.', 'Change the y to i and add -es: puppies.');
Q('english', 3, 'e3-plural', 'What is the plural of "child"?', ['children', 'childs', 'childes', 'childies'], 'It is an irregular plural.', 'Child is irregular: one child, many children.');
Q('english', 3, 'e3-plural', 'Which word is spelt correctly?', ['planets', 'planetes', 'planeties', 'planetz'], 'Most words just add -s.', 'Planet just adds -s: planets.');

L('e4-tense', 'english', 4, 'Verb tenses: past, present and future', 'AC v9 Year 4 English: Language (verb tense)', [
  { t: 'The <b>tense</b> of a verb tells us <b>when</b> something happens: in the <b>past</b>, <b>present</b> or <b>future</b>.', vis: big('⬅️ past · now · future ➡️') },
  { t: 'Past: "The rover <b>drove</b> to the crater." Present: "The rover <b>drives</b> to the crater." Future: "The rover <b>will drive</b> to the crater."', vis: table([['Past', 'Present', 'Future'], ['drove', 'drives', 'will drive'], ['landed', 'lands', 'will land']]) },
  { t: 'Many past tense verbs add <b>-ed</b>: land → landed. Some are irregular: drive → drove, fly → flew, see → saw.', vis: big('land → landed · fly → flew') },
  { t: 'Keep the same tense through a piece of writing unless the time really changes.', vis: big('✅ walked … climbed<br>❌ walked … climbs') },
], [T('Which sentence is in the future tense?', ['The helicopter will fly tomorrow.', 'The helicopter flew yesterday.', 'The helicopter flies now.', 'The helicopter is a machine.'], 'Look for "will".', '"Will fly" tells us it is going to happen, so it is future tense.'),
    T('What is the past tense of "fly"?', ['flew', 'flied', 'flown', 'flys'], 'It is irregular.', 'The past tense of fly is flew.')], GL);
Q('english', 4, 'e4-tense', 'What is the past tense of "see"?', ['saw', 'seed', 'seen', 'sees'], 'It is irregular.', 'The past tense of see is saw: "I saw a dust storm."');
Q('english', 4, 'e4-tense', '"The rover landed in a crater." What tense is this?', ['past', 'present', 'future', 'no tense'], 'Landed ends in -ed.', '"Landed" tells us it already happened, so it is past tense.');
Q('english', 4, 'e4-tense', 'Choose the right verb: "Tomorrow we ___ the volcano."', ['will climb', 'climbed', 'climbs', 'climbing'], 'Tomorrow is in the future.', 'Tomorrow needs the future tense: will climb.');
Q('english', 4, 'e4-tense', 'Which sentence keeps the same tense?', ['She opened the hatch and stepped outside.', 'She opened the hatch and steps outside.', 'She opens the hatch and stepped outside.', 'She will open the hatch and stepped outside.'], 'Both verbs should match.', '"Opened" and "stepped" are both past tense.');

L('e5-synonym', 'english', 5, 'Synonyms and antonyms', 'AC v9 Year 5 English: Language (vocabulary, word meanings)', [
  { t: '<b>Synonyms</b> are words with the same or nearly the same meaning: big, huge, enormous.', vis: big('big = huge = enormous') },
  { t: '<b>Antonyms</b> are words with opposite meanings: hot and cold, ancient and modern, arrive and depart.', vis: big('hot ↔ cold') },
  { t: 'Writers choose synonyms to make writing more precise and interesting. "The dust storm was <b>bad</b>" is weaker than "The dust storm was <b>ferocious</b>".', vis: big('bad ➜ ferocious') },
  { t: 'Synonyms are not always perfect swaps. "Skinny" and "slim" both mean thin, but they feel different.', vis: big('slim 🙂 · skinny 😐') },
], [T('Which word is a synonym of "enormous"?', ['huge', 'tiny', 'quick', 'quiet'], 'Same meaning.', 'Enormous and huge both mean very big.'),
    T('Which word is an antonym of "ancient"?', ['modern', 'old', 'ruined', 'dusty'], 'Opposite meaning.', 'Ancient means very old, so modern is the opposite.')], GL);
Q('english', 5, 'e5-synonym', 'Which word is an antonym of "arrive"?', ['depart', 'reach', 'land', 'come'], 'The opposite of arriving.', 'To depart means to leave, the opposite of arrive.');
Q('english', 5, 'e5-synonym', 'Which word is a synonym of "freezing"?', ['icy', 'boiling', 'warm', 'sunny'], 'Very, very cold.', 'Icy and freezing both mean very cold.');
Q('english', 5, 'e5-synonym', 'Which word would make this more precise? "The wind was strong."', ['fierce', 'nice', 'okay', 'thing'], 'Choose the most vivid word.', '"Fierce" gives a clearer, stronger picture than "strong".');
Q('english', 5, 'e5-synonym', 'Which pair are antonyms?', ['visible and invisible', 'large and big', 'happy and glad', 'shout and yell'], 'Opposites.', 'Visible and invisible are opposites.');

L('e6-commas', 'english', 6, 'Using commas', 'AC v9 Year 6 English: Language (punctuation, commas)', [
  { t: 'Use commas to separate items in a <b>list</b>: "We packed water, food, oxygen and a torch." (In Australia we usually don\'t need a comma before "and".)', vis: big('water, food, oxygen and a torch') },
  { t: 'Use a comma after an <b>introductory</b> word or phrase: "Suddenly, the storm hit." "After lunch, we explored the crater."', vis: big('After lunch, …') },
  { t: 'Use commas around <b>extra information</b> in the middle of a sentence: "Mars, the fourth planet, has two moons."', vis: big('Mars, the fourth planet, …') },
  { t: 'Use a comma before a <b>name</b> when speaking to someone: "Hurry up, Sprocket!"', vis: big('Hurry up, Sprocket!') },
], [T('Which sentence uses commas correctly?', ['We saw dust, rocks and craters.', 'We saw, dust rocks and craters.', 'We, saw dust rocks, and craters.', 'We saw dust rocks and, craters.'], 'Commas separate list items.', 'Commas go between the items in the list: dust, rocks and craters.'),
    T('Where does the comma go? "Suddenly the helicopter lifted off."', ['after "Suddenly"', 'after "helicopter"', 'after "lifted"', 'no comma needed'], 'Introductory word.', 'An introductory word is followed by a comma: "Suddenly, the helicopter lifted off."')], GL);
Q('english', 6, 'e6-commas', 'Which sentence is punctuated correctly?', ['Olympus Mons, a giant volcano, is on Mars.', 'Olympus Mons a giant volcano, is on Mars.', 'Olympus Mons, a giant volcano is on Mars.', 'Olympus, Mons a giant volcano is on Mars.'], 'Extra information needs a comma on each side.', 'The extra information "a giant volcano" needs commas before and after it.');
Q('english', 6, 'e6-commas', 'Which sentence uses a comma correctly with a name?', ['Look out, Mia!', 'Look, out Mia!', 'Look out Mia, !', ',Look out Mia!'], 'The comma goes before the name.', 'When you speak to someone, put a comma before their name: "Look out, Mia!"');
Q('english', 6, 'e6-commas', 'Why is there a comma in "After the storm, we checked the rover."?', ['It follows an introductory phrase.', 'It separates a list.', 'It shows a question.', 'It joins two names.'], 'What does "After the storm" do?', '"After the storm" is an introductory phrase, so a comma follows it.');
Q('english', 6, 'e6-commas', 'How many commas does this list need? "We need ropes torches tape and food."', ['2', '3', '1', '0'], 'Commas between the items, but not before "and".', '"We need ropes, torches, tape and food." needs 2 commas.', { flag: 'Assumes Australian style with no comma before "and" (no Oxford comma). Some style guides would use 3.' });

L('e7-clauses', 'english', 7, 'Main and subordinate clauses', 'AC v9 Year 7 English: Language (clauses and complex sentences)', [
  { t: 'A <b>clause</b> is a group of words with a verb. A <b>main clause</b> makes sense on its own: "The helicopter landed."', vis: big('The helicopter landed. ✅') },
  { t: 'A <b>subordinate clause</b> does not make sense on its own. It often starts with a word like <b>because, when, although, if, while</b> or <b>after</b>: "because the storm was coming".', vis: big('because the storm was coming … ❓') },
  { t: 'Join them to make a <b>complex sentence</b>: "The helicopter landed <b>because the storm was coming</b>."', vis: chain(['main clause', '+', 'subordinate clause', '= complex sentence']) },
  { t: 'If the subordinate clause comes first, add a comma: "<b>Although</b> it was cold, the team kept drilling."', vis: big('Although …, main clause.') },
], [T('Which is a main clause?', ['The rover stopped.', 'because the wheel was stuck', 'when the sun set', 'although it was late'], 'Which makes sense on its own?', '"The rover stopped." is complete on its own, so it is a main clause.'),
    T('Which word often starts a subordinate clause?', ['because', 'the', 'rover', 'quickly'], 'Look at the second card.', '"Because" often starts a subordinate clause.')], GL);
Q('english', 7, 'e7-clauses', 'In "We waited inside until the storm passed", what is the subordinate clause?', ['until the storm passed', 'We waited inside', 'We waited', 'inside'], 'Which part can\'t stand alone?', '"until the storm passed" does not make sense on its own, so it is the subordinate clause.');
Q('english', 7, 'e7-clauses', 'Which sentence is a complex sentence?', ['When the dust settled, we saw the volcano.', 'We saw the volcano.', 'Look at the volcano!', 'The volcano.'], 'It has a main clause and a subordinate clause.', '"When the dust settled" is a subordinate clause joined to the main clause "we saw the volcano".');
Q('english', 7, 'e7-clauses', 'Where does the comma go? "If the drill breaks we will fix it."', ['after "breaks"', 'after "If"', 'after "will"', 'after "drill"'], 'After the subordinate clause that comes first.', '"If the drill breaks, we will fix it." The comma follows the opening subordinate clause.');
Q('english', 7, 'e7-clauses', 'Which group of words is NOT a complete sentence?', ['Although the ice was hard.', 'The ice was hard.', 'The drill was strong.', 'We drilled all day.'], 'Which leaves you waiting for more?', '"Although the ice was hard." is only a subordinate clause, so it is not a complete sentence.');

/* ======================= ROVER DRIVE: ENGLISH (reading) ======================= */
const RP3 = 'How to make a pretend Mars rock. You will need: a cup of flour, half a cup of salt, some water and red food colouring. First, mix the flour and salt in a bowl. Next, add a few drops of red food colouring to the water. Then, slowly pour the red water into the bowl and squish it into a dough. Finally, roll the dough into lumpy rock shapes and leave them to dry for two days.';
L('e3-procedure', 'english', 3, 'Reading instructions', 'AC v9 Year 3 English: Literacy (texts that instruct, comprehension)', [
  { t: 'A <b>procedure</b> tells you how to do or make something. It usually has a <b>goal</b>, a list of <b>materials</b> ("you will need") and <b>steps</b> in order.', vis: chain(['🎯 goal', '🧺 materials', '1️⃣2️⃣3️⃣ steps']) },
  { t: 'Steps often start with a <b>bossy verb</b> (a command): mix, add, pour, roll, cut.', vis: big('Mix! Pour! Roll!') },
  { t: 'Order words like <b>first, next, then</b> and <b>finally</b> help you follow the steps.', vis: big('first ➜ next ➜ then ➜ finally') },
], [T('What is the goal of this procedure?', ['to make a pretend Mars rock', 'to bake a cake', 'to drive a rover', 'to grow a plant'], 'Look at the title.', 'The title says it is how to make a pretend Mars rock.', { psg: RP3, noSpeak: true }),
    T('What do you do first?', ['mix the flour and salt', 'roll the dough', 'add food colouring', 'leave it to dry'], 'Find the word "First".', 'The text says "First, mix the flour and salt in a bowl."', { psg: RP3, noSpeak: true })], RV);
Q('english', 3, 'e3-procedure', 'What colour is the food colouring?', ['red', 'blue', 'green', 'yellow'], 'Mars is the red planet.', 'The text says red food colouring.', { psg: RP3, noSpeak: true });
Q('english', 3, 'e3-procedure', 'How long do the rocks need to dry?', ['two days', 'two hours', 'one week', 'ten minutes'], 'Look at the last step.', 'The last step says leave them to dry for two days.', { psg: RP3, noSpeak: true });
Q('english', 3, 'e3-procedure', 'Which word in the text is a bossy verb?', ['pour', 'flour', 'bowl', 'red'], 'It tells you to do something.', '"Pour" is a command telling you what to do.', { psg: RP3, noSpeak: true });
Q('english', 3, 'e3-procedure', 'What do you do just before rolling the dough into shapes?', ['pour in the red water and squish it into a dough', 'mix the flour and salt', 'leave it to dry', 'buy some rocks'], 'Find the step before "Finally".', 'The "Then" step comes just before "Finally": pour in the water and make the dough.', { psg: RP3, noSpeak: true });

const RP4 = 'The rover crept towards the crater\'s rim. Its wheels crunched over the brittle crust of dust, which cracked like thin ice. Ahead, the slope was treacherous: one wrong move and the rover could slide to the bottom and never climb out. The drivers on Earth studied every photo before sending the next command.';
L('e4-context', 'english', 4, 'Working out new words from context', 'AC v9 Year 4 English: Literacy (comprehension strategies, word meanings)', [
  { t: 'When you meet a word you don\'t know, look at the words and sentences <b>around</b> it. This is called using <b>context</b>.', vis: big('… ❓ … ➜ 🔎 clues') },
  { t: '"The dust was <b>brittle</b> and cracked like thin ice." Thin ice cracks easily, so brittle must mean <b>hard but easily broken</b>.', vis: big('brittle = breaks easily') },
  { t: 'Try your guess in the sentence. If it still makes sense, you are probably right!', vis: big('✅ swap test') },
], [T('What does "brittle" most likely mean?', ['hard but easily broken', 'soft and squishy', 'very wet', 'bright and shiny'], 'It "cracked like thin ice".', 'The dust cracked like thin ice, so brittle means it breaks easily.', { psg: RP4, noSpeak: true }),
    T('What does "crept" tell you about how the rover moved?', ['slowly and carefully', 'very fast', 'backwards', 'it flew'], 'Think of creeping up on someone.', 'To creep is to move slowly and carefully.', { psg: RP4, noSpeak: true })], RV);
Q('english', 4, 'e4-context', 'What does "treacherous" most likely mean?', ['dangerous', 'beautiful', 'flat and easy', 'very small'], 'One wrong move and the rover could slide down.', 'The text explains that one wrong move could trap the rover, so treacherous means dangerous.', { psg: RP4, noSpeak: true });
Q('english', 4, 'e4-context', 'Why did the drivers study every photo?', ['so they did not make a dangerous mistake', 'because they were bored', 'to choose a holiday spot', 'to paint the rover'], 'Think about the slope.', 'The slope was dangerous, so they checked carefully before each command.', { psg: RP4, noSpeak: true });
Q('english', 4, 'e4-context', 'Where were the rover\'s drivers?', ['on Earth', 'inside the rover', 'on the Moon', 'at the bottom of the crater'], 'Find the word "Earth".', 'The text says "The drivers on Earth".', { psg: RP4, noSpeak: true });
Q('english', 4, 'e4-context', 'What does "rim" mean in this text?', ['the edge of the crater', 'a wheel', 'a type of dust', 'a photo'], 'The rover was heading towards it before the slope.', 'The rim is the edge around the top of the crater.', { psg: RP4, noSpeak: true });

const RP5 = 'Kira pressed her helmet against the window of Mars Base One. Outside, the dust storm turned the afternoon sky a muddy orange. Her little brother Jem was meant to be home from the greenhouse twenty minutes ago. Kira grabbed the radio. "Jem? Can you hear me?" Only crackling came back. She bit her lip, zipped up her suit, and reached for the airlock button.';
L('e5-character', 'english', 5, 'Characters and setting', 'AC v9 Year 5 English: Literature (characters, setting and plot)', [
  { t: 'The <b>setting</b> is where and when a story happens. Authors describe what characters see, hear and feel to build the setting.', vis: big('📍 where · 🕐 when') },
  { t: 'We learn about <b>characters</b> from what they <b>say</b>, <b>do</b> and <b>think</b>. If a character bites their lip, they are probably worried.', vis: big('🗣️ say · 🏃 do · 💭 think') },
  { t: 'Authors often <b>show</b> feelings instead of telling them. "Her hands shook" shows fear without the word "scared".', vis: big('show, don\'t tell') },
], [T('Where is the story set?', ['at a base on Mars', 'in a school on Earth', 'on a boat', 'in a forest'], 'Look at the first sentence.', 'Kira is at Mars Base One, so the story is set on Mars.', { psg: RP5, noSpeak: true }),
    T('How is Kira feeling?', ['worried', 'bored', 'sleepy', 'angry at the storm'], 'She bit her lip.', 'Biting her lip and calling Jem shows she is worried about him.', { psg: RP5, noSpeak: true })], RV);
Q('english', 5, 'e5-character', 'Why is Kira worried?', ['Her brother is late and doesn\'t answer the radio.', 'She lost her helmet.', 'The greenhouse is on fire.', 'She is hungry.'], 'What happened to Jem?', 'Jem is twenty minutes late and only crackling comes back on the radio.', { psg: RP5, noSpeak: true });
Q('english', 5, 'e5-character', 'What is Kira probably about to do?', ['go outside to look for Jem', 'go to sleep', 'eat dinner', 'play a game'], 'She zipped up her suit and reached for the airlock.', 'Zipping her suit and reaching for the airlock shows she is going outside to find Jem.', { psg: RP5, noSpeak: true });
Q('english', 5, 'e5-character', 'What time of day is it?', ['afternoon', 'early morning', 'midnight', 'the text does not say'], 'Look at the description of the sky.', 'The text mentions "the afternoon sky".', { psg: RP5, noSpeak: true });
Q('english', 5, 'e5-character', 'Which detail best shows that Kira is brave?', ['She zips up her suit to go out into the storm.', 'She looks out the window.', 'She has a little brother.', 'The sky is orange.'], 'What does she choose to do?', 'Heading out into a dust storm to find her brother shows bravery.', { psg: RP5, noSpeak: true });

const RP6 = 'Should humans go to Mars? Absolutely! Exploring Mars will teach us how planets change, and whether life ever existed beyond Earth. The technology we invent to survive there, like better recycling of air and water, will help people on Earth too. Some say it costs too much. However, every great adventure in history seemed impossible at first. Surely our generation can be brave enough to take this giant leap.';
L('e6-persuade', 'english', 6, 'Persuasive texts', 'AC v9 Year 6 English: Literacy (persuasive texts and language devices)', [
  { t: 'A <b>persuasive</b> text tries to make the reader agree with the writer. It states a <b>position</b> and gives <b>reasons</b>.', vis: chain(['📢 position', '💡 reasons', '🏁 conclusion']) },
  { t: 'Persuasive writers use strong, <b>emotive</b> words (absolutely, surely, brave) and <b>rhetorical questions</b> (questions that don\'t need an answer).', vis: big('Absolutely! · Surely…? ') },
  { t: 'Good persuasive texts also deal with the <b>other side</b>: "Some say it costs too much. However…"', vis: big('⚖️ counter-argument') },
], [T('What is the writer\'s position?', ['Humans should go to Mars.', 'Humans should never go to Mars.', 'Mars is boring.', 'The writer has no opinion.'], 'Look at the first two sentences.', 'The writer asks "Should humans go to Mars?" and answers "Absolutely!"', { psg: RP6, noSpeak: true }),
    T('Which word is an example of emotive (strong feeling) language?', ['Absolutely', 'Mars', 'planets', 'water'], 'Which word shows strong feeling?', '"Absolutely" shows strong feeling and certainty.', { psg: RP6, noSpeak: true })], RV);
Q('english', 6, 'e6-persuade', 'Which sentence deals with the other side of the argument?', ['Some say it costs too much.', 'Absolutely!', 'Should humans go to Mars?', 'Exploring Mars will teach us how planets change.'], 'Look for an opposing view.', '"Some say it costs too much." presents the opposing view, which the writer then answers.', { psg: RP6, noSpeak: true });
Q('english', 6, 'e6-persuade', 'Which reason does the writer give?', ['Technology invented for Mars will help people on Earth.', 'Mars has the best beaches.', 'It will be cheap.', 'Aliens invited us.'], 'Look in the middle of the text.', 'The writer says the technology we invent will help people on Earth too.', { psg: RP6, noSpeak: true });
Q('english', 6, 'e6-persuade', 'What is "Should humans go to Mars?" an example of?', ['a rhetorical question used to introduce the topic', 'a question the reader must answer in writing', 'a fact', 'a list'], 'The writer answers it straight away.', 'It is a rhetorical question: the writer answers it immediately to state their position.', { psg: RP6, noSpeak: true });
Q('english', 6, 'e6-persuade', 'What does the word "However" do in the text?', ['It signals the writer is about to argue against the opposing view.', 'It starts a list.', 'It ends the text.', 'It asks a question.'], 'What comes after it?', '"However" turns from the opposing view back to the writer\'s own argument.', { psg: RP6, noSpeak: true });

const RP7 = 'The dust storm did not arrive; it devoured the horizon. Within an hour the sun had shrunk to a pale coin, and the rover\'s solar panels sipped at a trickle of light. Down in the control room on Earth, nobody spoke. They had planned for everything except silence.';
L('e7-tone', 'english', 7, 'Tone and word choice', 'AC v9 Year 7 English: Literature (language features, how word choice creates tone and mood)', [
  { t: '<b>Tone</b> is the feeling or attitude a writer creates, such as tense, playful, gloomy or hopeful. It comes from <b>word choice</b>.', vis: big('😟 tense · 😄 playful · 😔 gloomy') },
  { t: 'Writers choose verbs with strong <b>connotations</b> (extra feelings). "Devoured" suggests something hungry and frightening; "covered" is neutral.', vis: big('covered 😐 vs devoured 😱') },
  { t: '<b>Personification</b> gives human or animal actions to things: "the solar panels sipped at light" makes the rover seem weak and thirsty.', vis: big('🔲 sipped 💧') },
  { t: 'Short sentences can build <b>tension</b>: "Nobody spoke."', vis: big('Short. Sharp. Tense.') },
], [T('What tone does the passage create?', ['tense and worried', 'cheerful and silly', 'calm and relaxed', 'angry and loud'], 'Think about "nobody spoke".', 'The storm imagery and silence create a tense, worried tone.', { psg: RP7, noSpeak: true }),
    T('Why does the writer say the storm "devoured" the horizon?', ['to make the storm seem huge, hungry and frightening', 'because storms eat food', 'to show the storm was small', 'to make readers laugh'], 'Think of the connotations of "devour".', '"Devoured" suggests something powerful and frightening swallowing the land.', { psg: RP7, noSpeak: true })], RV);
Q('english', 7, 'e7-tone', '"The solar panels sipped at a trickle of light" is an example of…', ['personification', 'a list', 'a rhetorical question', 'alliteration only'], 'Panels can\'t really sip.', 'Giving the panels the human action of sipping is personification.', { psg: RP7, noSpeak: true });
Q('english', 7, 'e7-tone', 'Why is "the sun had shrunk to a pale coin" effective?', ['It shows how much dust blocked the sunlight.', 'It means the sun really got smaller.', 'It tells us about money on Mars.', 'It makes the scene cheerful.'], 'The sun did not really shrink.', 'The image shows the dust was so thick that the sun looked small and dim.', { psg: RP7, noSpeak: true });
Q('english', 7, 'e7-tone', 'What does the last sentence suggest?', ['The team had lost contact with the rover.', 'The team was having a party.', 'The rover was making too much noise.', 'The storm had ended.'], '"Silence" from a rover…', 'Planning "for everything except silence" suggests the rover had stopped sending signals.', { psg: RP7, noSpeak: true });
Q('english', 7, 'e7-tone', 'What is the effect of the short sentence "nobody spoke"?', ['It builds tension.', 'It makes the text funny.', 'It explains the science.', 'It gives a list of names.'], 'Look at the last lesson card.', 'The short sentence slows the reader and builds tension.', { psg: RP7, noSpeak: true });

/* ======================= ROVER DRIVE: DIGITAL TECHNOLOGIES ======================= */
L('d3-robot', 'digital', 3, 'Giving a robot directions', 'AC v9 Year 3 Digital Technologies: Processes and production skills (following and describing algorithms)', [
  { t: 'Robots only do <b>exactly</b> what they are told. We give them simple commands, one at a time, like <b>forward</b>, <b>turn left</b> and <b>turn right</b>.', vis: big('⬆️ forward · ↩️ left · ↪️ right') },
  { t: 'A list of commands in order is an <b>algorithm</b>. If the order is wrong, the robot ends up in the wrong place!', vis: chain(['⬆️', '⬆️', '↪️', '⬆️']) },
  { t: 'Turning does not move the robot. It only changes which way it faces. Then "forward" moves it one square the new way.', vis: gridMap(4, 3, [{ c: 0, r: 2, e: '🚙' }, { c: 2, r: 0, e: '🪨' }]) },
], [T('A robot faces north. It turns right. Which way does it face now?', ['east', 'west', 'south', 'north'], 'Right of north on a compass.', 'Turning right from north means facing east.'),
    T('What does "turn left" do to the robot?', ['changes the way it faces, without moving it', 'moves it one square left', 'makes it go backwards', 'turns it off'], 'Look at the third card.', 'Turning only changes which way the robot faces.')], RV);
Q('digital', 3, 'd3-robot', 'A rover is told: forward, forward, forward. How many squares does it move?', ['3', '1', '2', '4'], 'Count the forwards.', 'Each forward is one square, so it moves 3 squares.');
Q('digital', 3, 'd3-robot', 'A robot faces east and turns right twice. Which way does it face?', ['west', 'east', 'north', 'south'], 'East, then south, then…', 'East → right → south → right → west.');
Q('digital', 3, 'd3-robot', 'Why must robot instructions be in the right order?', ['The robot follows them exactly, in order.', 'Robots read instructions backwards.', 'Order doesn\'t matter.', 'Robots ignore the first step.'], 'Robots do exactly what they are told.', 'A robot follows commands exactly, one after another, so the order matters.');
Q('digital', 3, 'd3-robot', 'A robot facing north does: turn right, forward. Which way did it move?', ['east', 'north', 'west', 'south'], 'Turn first, then move.', 'After turning right it faces east, so forward moves it east.');

L('d4-sort', 'digital', 4, 'Sorting data', 'AC v9 Year 4 Digital Technologies: Knowledge and understanding (data organisation)', [
  { t: '<b>Sorting</b> puts data in order so it is easier to use. We can sort words <b>alphabetically</b> (A to Z) or numbers from <b>smallest to largest</b>.', vis: big('A ➜ Z · 1 ➜ 9') },
  { t: 'To sort words alphabetically, look at the first letter. If the first letters match, look at the second letter: <b>Mars</b> comes before <b>Mercury</b> because a comes before e.', vis: big('M<b>a</b>rs · M<b>e</b>rcury') },
  { t: 'Sorted data is much faster to <b>search</b>. That is why dictionaries and phone contacts are in alphabetical order.', vis: big('📖 🔎 ⚡') },
], [T('Which comes first alphabetically?', ['Jupiter', 'Saturn', 'Venus', 'Mars'], 'Look at the first letters: J, S, V, M.', 'J comes before M, S and V, so Jupiter is first.'),
    T('Sort from smallest to largest: 42, 7, 19. Which is in the middle?', ['19', '42', '7', 'none'], '7, ?, 42', '7, 19, 42. So 19 is in the middle.')], RV);
Q('digital', 4, 'd4-sort', 'Which comes first alphabetically?', ['Mars', 'Mercury', 'Moon', 'Mimas'], 'All start with M. Look at the second letters: a, e, o, i.', 'a comes before e, i and o, so Mars is first.');
Q('digital', 4, 'd4-sort', 'Why are dictionaries sorted alphabetically?', ['so you can find words quickly', 'to make them heavier', 'so all words are the same length', 'because computers wrote them'], 'Sorted data is faster to search.', 'Alphabetical order makes it quick to find any word.');
Q('digital', 4, 'd4-sort', 'Sort these rocks by mass from lightest to heaviest: 30 g, 12 g, 25 g. What comes last?', ['30 g', '12 g', '25 g', 'they are equal'], 'Lightest to heaviest.', '12 g, 25 g, 30 g. The heaviest, 30 g, comes last.');
Q('digital', 4, 'd4-sort', 'Sorted largest to smallest, what is first? 56, 65, 6, 60', ['65', '56', '60', '6'], 'Find the biggest.', '65 is the largest, so it comes first.');

L('d5-sensors', 'digital', 5, 'Sensors and robots', 'AC v9 Year 5 Digital Technologies: Knowledge and understanding (digital systems, sensors, inputs and outputs)', [
  { t: 'A <b>sensor</b> is an input device that measures something in the world: light, temperature, distance, sound or touch.', vis: big('💡 🌡️ 📏 🔊 ✋') },
  { t: 'A robot uses sensors (<b>inputs</b>) to collect data, a computer to <b>process</b> it, and motors, lights or speakers (<b>outputs</b>) to act.', vis: chain(['📷 input', '🧠 process', '⚙️ output']) },
  { t: 'Radio messages take between about <b>3 and 22 minutes</b> to travel between Earth and Mars, depending on where the planets are. So rovers use sensors to spot hazards and make some decisions by themselves.', vis: big('🌍 ➜ ⏱️ 3–22 min ➜ 🔴') },
], [T('Which of these is a sensor?', ['a thermometer that sends temperature data', 'a motor', 'a speaker', 'a wheel'], 'It measures something.', 'A temperature sensor measures temperature, so it is an input.'),
    T('Why do Mars rovers need to make some decisions on their own?', ['Messages from Earth take minutes to arrive.', 'Mars has no radio.', 'Rovers don\'t like being told what to do.', 'It is too dark to see.'], 'Look at the third card.', 'Messages take minutes, so the rover must react to hazards itself.')], RV);
Q('digital', 5, 'd5-sensors', 'A rover\'s camera is an example of…', ['an input', 'an output', 'a battery', 'a wheel'], 'It collects data.', 'A camera collects images, so it is an input device.');
Q('digital', 5, 'd5-sensors', 'An automatic door opens when someone walks up to it. What does it most likely use?', ['a motion or distance sensor', 'a speaker', 'a printer', 'a keyboard'], 'It needs to detect you.', 'A sensor detects the person, then the motor opens the door.');
Q('digital', 5, 'd5-sensors', 'Which is an output?', ['a light that switches on', 'a light sensor', 'a microphone', 'a touch sensor'], 'Outputs act; inputs measure.', 'A light switching on is the result (output) of the system.');
Q('digital', 5, 'd5-sensors', 'A rover\'s distance sensor detects a big rock ahead. What should its program do next?', ['stop or steer around it', 'speed up', 'turn off its camera', 'send a birthday message'], 'Input → process → output.', 'The program processes the sensor data and outputs a safe action: stop or steer around.');

L('d6-bits', 'digital', 6, 'Bits and bytes', 'AC v9 Year 6 Digital Technologies: Knowledge and understanding (how digital systems represent data)', [
  { t: 'Computers store everything as <b>bits</b>. A bit is a single <b>0</b> or <b>1</b>, like a switch that is off or on.', vis: big('0 = off · 1 = on') },
  { t: 'With more bits you can store more different values. 1 bit has <b>2</b> values. 2 bits have <b>4</b>. 3 bits have <b>8</b>. Each extra bit <b>doubles</b> the number.', vis: table([['Bits', 'Different values'], ['1', '2'], ['2', '4'], ['3', '8'], ['8', '256']]) },
  { t: 'A group of <b>8 bits</b> is called a <b>byte</b>. One byte can store one of 256 different values, enough for a letter or symbol on your keyboard.', vis: big('8 bits = 1 byte') },
], [T('How many bits are in a byte?', ['8', '2', '10', '256'], 'Look at the last card.', 'A byte is 8 bits.'),
    T('How many different values can 3 bits store?', ['8', '3', '6', '9'], 'Each extra bit doubles it: 2, 4, …', '2 × 2 × 2 = 8 different values.')], RV);
Q('digital', 6, 'd6-bits', 'A single bit can be…', ['0 or 1', 'any number from 0 to 9', 'a letter', 'a colour'], 'Off or on.', 'A bit is either 0 or 1.');
Q('digital', 6, 'd6-bits', 'How many different values can 4 bits store?', ['16', '8', '4', '12'], 'Double 8.', '3 bits give 8, so 4 bits give 16.');
Q('digital', 6, 'd6-bits', 'How many bits are in 2 bytes?', ['16', '8', '2', '10'], '1 byte = 8 bits.', '2 × 8 = 16 bits.');
Q('digital', 6, 'd6-bits', 'What happens to the number of possible values when you add one more bit?', ['It doubles.', 'It goes up by one.', 'It halves.', 'It stays the same.'], 'Look at the table.', 'Every extra bit doubles the number of possible values.');

L('d7-search', 'digital', 7, 'Searching: linear and binary search', 'AC v9 Year 7 Digital Technologies: Processes and production skills (algorithms, comparing efficiency)', [
  { t: '<b>Linear search</b> checks items one by one from the start. It works on any list, but on a long list it can be slow.', vis: chain(['1', '2', '3', '…', '✅']) },
  { t: '<b>Binary search</b> only works on a <b>sorted</b> list. Check the middle item; if the target is smaller, throw away the top half, otherwise throw away the bottom half. Repeat.', vis: big('½ ➜ ¼ ➜ ⅛ ➜ ✅') },
  { t: 'Each guess halves the list. To find a number from 1 to 100, binary search never needs more than <b>7</b> checks, because 2⁷ = 128 is more than 100.', vis: big('100 ➜ 50 ➜ 25 ➜ 13 ➜ 7 ➜ 4 ➜ 2 ➜ 1') },
], [T('What must be true before you can use binary search?', ['The list must be sorted.', 'The list must be short.', 'The list must contain only words.', 'Nothing.'], 'You need to know which half to throw away.', 'Binary search only works on sorted data.'),
    T('In the worst case, how many checks does linear search need for a list of 100 items?', ['100', '7', '50', '1'], 'It may have to check every item.', 'If the target is last (or missing), linear search checks all 100.')], RV);
Q('digital', 7, 'd7-search', 'Binary search on the sorted list 3, 8, 12, 15, 21, 27, 30 for 27. Which number is checked first?', ['15', '3', '27', '30'], 'Start in the middle.', 'There are 7 items, and the middle (4th) is 15.');
Q('digital', 7, 'd7-search', 'A sorted list doubles in length. How many extra checks might binary search need?', ['about 1 more', 'twice as many', '10 more', 'none'], 'One check halves the list.', 'One extra check halves the doubled list back to the old size, so only about 1 more check.');
Q('digital', 7, 'd7-search', 'Which search can work on an unsorted list?', ['linear search', 'binary search', 'both need sorting', 'neither'], 'Which one checks every item?', 'Linear search checks items one by one, so it works without sorting.');
Q('digital', 7, 'd7-search', 'Guessing a secret number from 1 to 100, with "higher" or "lower" hints, what is the best first guess?', ['50', '1', '100', '99'], 'Halve the possibilities.', 'Guessing 50 throws away half the numbers whatever the answer.');
