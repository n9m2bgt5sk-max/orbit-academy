// Jupiter (Europa Base): Geyser Field, Crack Canyon Drive, Jet Sled Run and Ice Ridge Climb lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Jupiter facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain } from './vis.js';

const GF = { zone: 'geyser' }, CC = { zone: 'lineae' }, JS = { zone: 'jetsled' }, IR = { zone: 'iceridge' };

/* ======================= ICE RIDGE CLIMB: SCIENCE (Jupiter and its moons) ======================= */
L('s3-jupiter', 'science', 3, 'Jupiter: the giant planet', 'AC v9 Year 3 Science: Earth and space sciences (Earth and other planets)', [
  { t: 'Jupiter is the <b>biggest</b> planet. It is about 11 times wider than Earth. More than 1,000 Earths could fit inside it!', vis: big('🟠 Jupiter · 🌍 Earth') },
  { t: 'Jupiter is a <b>gas giant</b>. It is made mostly of gas, so there is no solid ground to stand on.', vis: big('☁️ gas, no ground') },
  { t: 'Jupiter has stripes of cloud and a giant storm called the <b>Great Red Spot</b>. The storm is wider than Earth.', vis: big('🌀 Great Red Spot') },
], [T('Which is the biggest planet?', ['Jupiter', 'Earth', 'Mars', 'Mercury'], 'Look at the first card.', 'Jupiter is the biggest planet.'),
    T('Why can\'t you stand on Jupiter?', ['It is made of gas and has no solid ground.', 'It is too small.', 'It is covered in water.', 'It is too dark.'], 'It is a gas giant.', 'Jupiter is a gas giant with no solid surface.')], IR);
Q('science', 3, 's3-jupiter', 'What is the Great Red Spot?', ['a giant storm on Jupiter', 'a volcano on Mars', 'a red moon', 'a crater on Earth'], 'Look at the last card.', 'The Great Red Spot is a giant storm on Jupiter.');
Q('science', 3, 's3-jupiter', 'What kind of planet is Jupiter?', ['a gas giant', 'a rocky planet', 'an ice moon', 'a star'], 'It is mostly gas.', 'Jupiter is a gas giant.');
Q('science', 3, 's3-jupiter', 'Where is your base in the Jupiter zone?', ['on Europa, one of Jupiter\'s moons', 'on Jupiter\'s clouds', 'on the Sun', 'on Mars'], 'Jupiter has no ground.', 'The base is on Europa, an icy moon, because Jupiter has no solid ground.');

L('s4-moons', 'science', 4, 'Moons of the planets', 'AC v9 Year 4 Science: Earth and space sciences (the solar system)', [
  { t: 'A <b>moon</b> is a natural object that travels around (orbits) a planet. Earth has one moon.', vis: big('🌍 ⟲ 🌕') },
  { t: 'Jupiter has dozens of moons. The four biggest were discovered by <b>Galileo</b> in 1610: Io, Europa, Ganymede and Callisto.', vis: table([['Moon', 'Famous for'], ['Io', 'volcanoes'], ['Europa', 'ice and a hidden ocean'], ['Ganymede', 'the biggest moon of all'], ['Callisto', 'lots of craters']]) },
  { t: 'Mercury and Venus have <b>no</b> moons. Mars has two small ones.', vis: table([['Planet', 'Moons'], ['Mercury', '0'], ['Venus', '0'], ['Earth', '1'], ['Mars', '2']]) },
], [T('What does a moon orbit?', ['a planet', 'nothing', 'a comet', 'a star only'], 'Look at the first card.', 'A moon orbits a planet.'),
    T('Who discovered Jupiter\'s four biggest moons?', ['Galileo', 'Captain Cook', 'Isaac Newton', 'Neil Armstrong'], 'Look at the second card.', 'Galileo discovered them in 1610.')], IR);
Q('science', 4, 's4-moons', 'Which moon is the biggest in the whole solar system?', ['Ganymede', 'our Moon', 'Europa', 'Io'], 'Look at the table.', 'Ganymede is the biggest moon in the solar system.');
Q('science', 4, 's4-moons', 'How many moons does Mars have?', ['2', '0', '1', '4'], 'Look at the last card.', 'Mars has two small moons, Phobos and Deimos.');
Q('science', 4, 's4-moons', 'Which of Jupiter\'s moons has lots of volcanoes?', ['Io', 'Europa', 'Callisto', 'Ganymede'], 'Look at the table.', 'Io is the most volcanic place in the solar system.');

L('s5-europaocean', 'science', 5, 'An ocean under the ice', 'AC v9 Year 5 Science: Earth and space sciences and biological sciences (conditions for life)', [
  { t: 'Europa is covered in a shell of ice many kilometres thick. Scientists have strong evidence that a <b>salty ocean</b> of liquid water lies underneath.', vis: big('🧊 ice shell<br>🌊 ocean<br>🪨 rock') },
  { t: 'Living things on Earth need <b>liquid water</b>, <b>energy</b> and certain <b>chemicals</b>. Europa might have all three, so scientists want to look for signs of life there.', vis: big('💧 + ⚡ + 🧪 = ?') },
  { t: 'Jupiter\'s strong pull squeezes and stretches Europa. This makes heat inside it, which keeps the ocean from freezing.', vis: big('🟠 squeeze ➜ 🔥 heat ➜ 🌊 stays liquid') },
], [T('What is under Europa\'s ice?', ['a salty ocean of liquid water', 'lava', 'a big empty cave', 'sand'], 'Look at the first card.', 'Scientists think a salty liquid ocean lies under the ice.'),
    T('Why are scientists interested in Europa?', ['It might have what life needs.', 'It is the hottest moon.', 'It has cities.', 'It is the closest moon to Earth.'], 'Look at the second card.', 'Liquid water, energy and chemicals might be there, so life is possible.')], { ...IR, flag: 'Europa\'s ocean is very strongly supported by evidence (Galileo magnetometer data) but has not been seen directly. Wording says "strong evidence". Check you are happy.' });
Q('science', 5, 's5-europaocean', 'What keeps Europa\'s ocean from freezing?', ['heat made by Jupiter squeezing and stretching it', 'the Sun is very close', 'hot springs from Earth', 'a big heater'], 'Look at the last card.', 'Jupiter\'s pull squeezes and stretches Europa, which makes heat.');
Q('science', 5, 's5-europaocean', 'Which spacecraft launched in 2024 to study Europa?', ['Europa Clipper', 'Apollo 11', 'Voyager 1', 'Curiosity'], 'It is named after the moon.', 'NASA\'s Europa Clipper launched in 2024.');
Q('science', 5, 's5-europaocean', 'Which of these do all living things on Earth need?', ['liquid water', 'sunglasses', 'snow', 'sand'], 'Look at the second card.', 'All known living things need liquid water.');

L('s6-storms', 'science', 6, 'Storms on Earth and Jupiter', 'AC v9 Year 6 Science: Earth and space sciences (sudden events and their effects)', [
  { t: 'A <b>tropical cyclone</b> is a huge spinning storm that forms over warm ocean water. In northern Australia, the cyclone season is from November to April.', vis: big('🌀 warm ocean ➜ cyclone') },
  { t: 'Cyclones bring very strong winds, heavy rain and floods. People prepare by tying things down, storing water and food, and following warnings.', vis: table([['Get ready', 'Why'], ['tie down loose things', 'wind can throw them'], ['store water and food', 'shops may close'], ['listen to warnings', 'know when to shelter']]) },
  { t: 'Jupiter\'s Great Red Spot is a storm too. It is wider than Earth and has lasted more than 150 years. Earth\'s cyclones usually last days to weeks.', vis: big('🌀 days · 🟠 150+ years') },
], [T('Where do tropical cyclones form?', ['over warm ocean water', 'over deserts', 'on mountains', 'at the South Pole'], 'Look at the first card.', 'Cyclones form over warm ocean water.'),
    T('Which storm has lasted more than 150 years?', ['the Great Red Spot on Jupiter', 'Cyclone Tracy', 'a summer thunderstorm', 'a dust storm in Sydney'], 'Look at the last card.', 'Jupiter\'s Great Red Spot has lasted more than 150 years.')], IR);
Q('science', 6, 's6-storms', 'Which city was badly damaged by Cyclone Tracy on Christmas Day 1974?', ['Darwin', 'Hobart', 'Melbourne', 'Adelaide'], 'It is in the Northern Territory.', 'Cyclone Tracy destroyed much of Darwin in 1974.');
Q('science', 6, 's6-storms', 'When is the cyclone season in northern Australia?', ['November to April', 'June to August', 'only in July', 'all year evenly'], 'Look at the first card.', 'The cyclone season runs from November to April.');
Q('science', 6, 's6-storms', 'Which is a good way to prepare for a cyclone?', ['tie down loose things outside', 'open all the windows', 'go to the beach', 'ignore the warnings'], 'Strong winds can throw things.', 'Tying down loose objects stops the wind turning them into flying hazards.');

L('s7-magnetism', 'science', 7, 'Magnetic fields', 'AC v9 Year 7 Science: Physical sciences (forces, including magnetic forces)', [
  { t: 'A <b>magnet</b> has a north pole and a south pole. Opposite poles <b>attract</b>; like poles <b>repel</b>. Magnetism is a force that acts at a distance.', vis: big('N S ➜ 🧲 attract · N N ➜ repel') },
  { t: 'Earth acts like a giant magnet. A <b>compass</b> needle is a small magnet that lines up with Earth\'s magnetic field, so it points roughly north.', vis: big('🧭 ⬆️ N') },
  { t: 'Jupiter has the <b>strongest</b> magnetic field of any planet. Magnetic fields steer charged particles from the Sun towards the poles, making <b>auroras</b> on both Earth and Jupiter.', vis: big('☀️ particles ➜ 🧲 ➜ 🌌 aurora') },
], [T('What happens when two north poles are pushed together?', ['They repel (push apart).', 'They attract.', 'Nothing.', 'They melt.'], 'Like poles…', 'Like poles repel.'),
    T('Which planet has the strongest magnetic field?', ['Jupiter', 'Earth', 'Mercury', 'Mars'], 'Look at the last card.', 'Jupiter has the strongest magnetic field of any planet.')], IR);
Q('science', 7, 's7-magnetism', 'Why does a compass needle point roughly north?', ['It is a magnet that lines up with Earth\'s magnetic field.', 'It is pulled by the Sun.', 'It is heavier at one end.', 'The wind pushes it.'], 'Earth acts like a giant magnet.', 'The needle is a small magnet that lines up with Earth\'s magnetic field.');
Q('science', 7, 's7-magnetism', 'What is the Aurora Australis?', ['glowing lights in the sky near the South Pole', 'a southern volcano', 'a type of cyclone', 'a star in the Southern Cross'], 'Australis means southern.', 'The Aurora Australis is the southern lights, caused by particles from the Sun.');
Q('science', 7, 's7-magnetism', 'Which material is attracted to a magnet?', ['iron', 'wood', 'plastic', 'glass'], 'Think of a fridge magnet.', 'Iron is a magnetic material.');

/* ======================= GEYSER FIELD: SCIENCE (Earth and general) ======================= */
L('s3-needs', 'science', 3, 'What living things need', 'AC v9 Year 3 Science: Biological sciences (living and non-living things)', [
  { t: 'Living things <b>grow</b>, <b>need food or energy</b>, <b>reproduce</b> and <b>respond</b> to things around them. Non-living things don\'t.', vis: table([['Living', 'Non-living'], ['a koala', 'a rock'], ['a gum tree', 'a spoon'], ['a mushroom', 'a cloud']]) },
  { t: 'Animals need <b>food, water, air and shelter</b>. Plants need <b>sunlight, water, air and nutrients</b> from soil.', vis: big('🐨 🍃💧🌬️🏠 · 🌱 ☀️💧🌬️') },
  { t: 'Things that were once alive, like a dead leaf or a log, are not living now, but they are still made of living material.', vis: big('🍂 once living') },
], [T('Which of these is living?', ['a gum tree', 'a rock', 'a cloud', 'a spoon'], 'Does it grow and need food or energy?', 'A gum tree grows and needs water and sunlight, so it is living.'),
    T('What do plants need to make their food?', ['sunlight', 'chocolate', 'darkness', 'plastic'], 'Look at the second card.', 'Plants use sunlight to make their food.')], GF);
Q('science', 3, 's3-needs', 'Which of these is non-living?', ['a rock', 'a frog', 'a fern', 'a mushroom'], 'Does it grow?', 'A rock does not grow, eat or reproduce, so it is non-living.');
Q('science', 3, 's3-needs', 'What do animals need?', ['food, water, air and shelter', 'only sunlight', 'only toys', 'nothing at all'], 'Look at the second card.', 'Animals need food, water, air and shelter.');
Q('science', 3, 's3-needs', 'A fallen log was once part of a tree. What is it now?', ['once living, but not living now', 'living', 'never living', 'a rock'], 'Look at the last card.', 'A fallen log was once living but is not living now.');

L('s4-erosion', 'science', 4, 'Weathering and erosion', 'AC v9 Year 4 Science: Earth and space sciences (changes to Earth\'s surface)', [
  { t: '<b>Weathering</b> breaks rock into smaller pieces. Wind, water, ice, plant roots and changes in temperature can all do it.', vis: big('🪨 ➜ 🪨🪨 ➜ ⚫⚫⚫') },
  { t: '<b>Erosion</b> carries the broken pieces away, by water, wind, ice or gravity.', vis: big('💧🌬️ ➜ carry away') },
  { t: 'Over a very long time, weathering and erosion carved landforms like the Twelve Apostles in Victoria and the gorges of Karijini in Western Australia.', vis: big('🌊🪨 Twelve Apostles') },
], [T('What does weathering do?', ['breaks rock into smaller pieces', 'makes rocks bigger', 'makes rain', 'paints rocks'], 'Look at the first card.', 'Weathering breaks rock into smaller pieces.'),
    T('What does erosion do?', ['carries broken pieces of rock and soil away', 'builds mountains in a day', 'makes volcanoes', 'stops rivers'], 'Look at the second card.', 'Erosion moves pieces of rock and soil to new places.')], GF);
Q('science', 4, 's4-erosion', 'Which of these can cause erosion?', ['running water', 'a quiet library', 'a painted fence', 'moonlight'], 'What can carry soil away?', 'Running water carries soil and rock away.');
Q('science', 4, 's4-erosion', 'How do plant roots help prevent erosion?', ['They hold the soil together.', 'They make the soil wet.', 'They eat the soil.', 'They make wind.'], 'Roots grip the ground.', 'Roots hold soil in place so it is not washed or blown away.');
Q('science', 4, 's4-erosion', 'The Twelve Apostles were shaped mostly by…', ['waves wearing away the cliffs', 'volcanoes', 'people with tools', 'earthquakes in one day'], 'They stand in the ocean.', 'Waves eroded the soft limestone cliffs, leaving rock stacks.');

L('s5-gases', 'science', 5, 'Gases are matter too', 'AC v9 Year 5 Science: Chemical sciences (properties of solids, liquids and gases)', [
  { t: 'A <b>gas</b> spreads out to <b>fill</b> any container. It has no fixed shape and no fixed volume.', vis: table([['', 'Shape', 'Volume'], ['solid', 'fixed', 'fixed'], ['liquid', 'takes container\'s shape', 'fixed'], ['gas', 'fills container', 'fills container']]) },
  { t: 'Gases are <b>matter</b>: they take up space and have mass. Blowing up a balloon shows air takes up space.', vis: big('🎈 air takes up space') },
  { t: 'Gases can be <b>squashed</b> (compressed) into a smaller space, which is how scuba tanks hold lots of air.', vis: big('🤿 squashed air') },
], [T('Which state of matter spreads out to fill its container?', ['gas', 'solid', 'liquid', 'none'], 'Look at the table.', 'A gas spreads out to fill its container.'),
    T('What does blowing up a balloon show?', ['Air takes up space.', 'Air has no mass.', 'Air is a solid.', 'Balloons are alive.'], 'The balloon gets bigger.', 'The air inside takes up space and stretches the balloon.')], GF);
Q('science', 5, 's5-gases', 'Which of these is a gas?', ['steam (water vapour)', 'ice', 'milk', 'a rock'], 'Which one floats in the air?', 'Steam, or water vapour, is water as a gas.');
Q('science', 5, 's5-gases', 'Which state of matter can be squashed into a much smaller space?', ['gas', 'solid', 'liquid', 'they all squash the same'], 'Think of a scuba tank.', 'Gases can be compressed a lot; solids and liquids hardly at all.');
Q('science', 5, 's5-gases', 'Jupiter is mostly made of which gas?', ['hydrogen', 'oxygen', 'carbon dioxide', 'steam'], 'It is the lightest gas.', 'Jupiter is mostly hydrogen, with some helium.');

L('s6-extremes', 'science', 6, 'Life in extreme places', 'AC v9 Year 6 Science: Biological sciences (how physical conditions affect living things)', [
  { t: 'Some living things survive in places that would kill most others. They are called <b>extremophiles</b> ("lovers of extremes").', vis: big('🔥 🧊 🧂 🌑') },
  { t: 'Some microbes live in boiling hot springs. Others live deep in the ocean by hot vents, with no sunlight at all, getting energy from chemicals.', vis: table([['Place', 'What lives there'], ['hot springs', 'heat-loving microbes'], ['deep-sea vents', 'tube worms and microbes'], ['Antarctic ice', 'tiny algae and microbes']]) },
  { t: 'Tiny animals called <b>tardigrades</b> (water bears) can survive drying out completely and freezing. Extremophiles give hope that life could exist on icy moons like Europa.', vis: big('🐻 tardigrade') },
], [T('What is an extremophile?', ['a living thing that survives in extreme conditions', 'a type of rock', 'a very big animal', 'a weather instrument'], 'Look at the first card.', 'An extremophile lives in conditions that are extreme for most life.'),
    T('Where can deep-sea vent life get energy, without sunlight?', ['from chemicals', 'from the Moon', 'from torches', 'from snow'], 'Look at the second card.', 'They get energy from chemicals coming out of the vents.')], GF);
Q('science', 6, 's6-extremes', 'What are tardigrades also called?', ['water bears', 'ice wolves', 'sea dragons', 'rock ants'], 'Look at the last card.', 'Tardigrades are also called water bears.');
Q('science', 6, 's6-extremes', 'Why do extremophiles interest space scientists?', ['They show life might survive in harsh places like icy moons.', 'They live on Mars already.', 'They can fly in space.', 'They make rockets.'], 'Think about Europa.', 'If life survives extremes on Earth, it might survive on other worlds.');
Q('science', 6, 's6-extremes', 'Which physical condition can affect how plants grow?', ['the amount of light', 'the colour of the pot', 'the day of the week', 'the name of the plant'], 'Plants make food from…', 'Light affects how plants grow.');

L('s7-separate', 'science', 7, 'Separating mixtures', 'AC v9 Year 7 Science: Chemical sciences (separating mixtures)', [
  { t: 'A <b>mixture</b> has two or more substances that are not chemically joined, so they can be separated.', vis: big('🧂 + 💧 = salty water') },
  { t: '<b>Filtration</b> separates solids that don\'t dissolve from a liquid. <b>Evaporation</b> gets a dissolved solid back by drying off the liquid.', vis: table([['Mixture', 'Method'], ['sand and water', 'filtration'], ['salt and water (keep the salt)', 'evaporation'], ['salt and water (keep the water)', 'distillation'], ['iron filings and sand', 'magnet']]) },
  { t: '<b>Distillation</b> boils a liquid, then cools the vapour to collect pure liquid. Some places get drinking water from seawater this way, called desalination.', vis: big('🌊 ➜ ♨️ ➜ ❄️ ➜ 💧') },
], [T('Which method separates sand from water?', ['filtration', 'evaporation only', 'magnetism', 'freezing'], 'Sand does not dissolve.', 'Filtration traps the sand and lets the water through.'),
    T('How can you get salt back from salty water?', ['evaporate the water', 'filter it', 'use a magnet', 'stir it'], 'Salt dissolves.', 'Evaporating the water leaves the salt behind.')], GF);
Q('science', 7, 's7-separate', 'Which method collects pure water from seawater?', ['distillation', 'filtration', 'using a magnet', 'sieving'], 'Boil, then cool the vapour.', 'Distillation collects pure water from the vapour.');
Q('science', 7, 's7-separate', 'How could you separate iron filings from sand?', ['with a magnet', 'with filter paper', 'by evaporating', 'by adding water'], 'Iron is magnetic.', 'A magnet pulls out the iron filings.');
Q('science', 7, 's7-separate', 'What is desalination?', ['removing salt from seawater to make fresh water', 'adding salt to food', 'making sea ice', 'cleaning sand'], 'De- means remove.', 'Desalination removes salt from seawater. Perth and other Australian cities use it.');

/* ======================= CRACK CANYON DRIVE: GRAMMAR ======================= */
L('e3-sentences', 'english', 3, 'Four kinds of sentences', 'AC v9 Year 3 English: Language (statements, questions, exclamations and commands)', [
  { t: 'A <b>statement</b> tells something and ends with a full stop. A <b>question</b> asks something and ends with a question mark.', vis: table([['Kind', 'Example'], ['statement', 'Europa is icy.'], ['question', 'Is Europa icy?']]) },
  { t: 'An <b>exclamation</b> shows strong feeling and ends with an exclamation mark. A <b>command</b> tells someone to do something.', vis: table([['Kind', 'Example'], ['exclamation', 'What a huge planet!'], ['command', 'Put on your helmet.']]) },
  { t: 'Questions often start with words like who, what, where, when, why, how, is, can or do.', vis: big('❓ who · what · where · when · why · how') },
], [T('Which sentence is a question?', ['Where is the rover?', 'The rover is here.', 'Drive the rover.', 'What a fast rover!'], 'It asks something.', '"Where is the rover?" asks something and ends with a question mark.'),
    T('"Put on your helmet." What kind of sentence is this?', ['a command', 'a question', 'an exclamation', 'a statement'], 'It tells someone to do something.', 'It tells you to do something, so it is a command.')], CC);
Q('english', 3, 'e3-sentences', 'Which punctuation mark ends a question?', ['?', '.', '!', ','], 'It looks like a hook.', 'A question ends with a question mark.');
Q('english', 3, 'e3-sentences', '"What an amazing view!" is…', ['an exclamation', 'a command', 'a question', 'a statement'], 'It shows strong feeling.', 'It shows strong feeling and ends with !, so it is an exclamation.');
Q('english', 3, 'e3-sentences', 'Which is a statement?', ['Jupiter has many moons.', 'Does Jupiter have moons?', 'Look at Jupiter.', 'Wow, look at Jupiter!'], 'It just tells something.', '"Jupiter has many moons." tells a fact and ends with a full stop.');

L('e4-adverbs', 'english', 4, 'Adverbs', 'AC v9 Year 4 English: Language (adverbs and adverb groups)', [
  { t: 'An <b>adverb</b> tells us more about a verb: <b>how</b>, <b>when</b> or <b>where</b> something happens.', vis: table([['Question', 'Adverb'], ['how?', 'slowly, carefully, loudly'], ['when?', 'yesterday, soon, now'], ['where?', 'outside, here, everywhere']]) },
  { t: 'Many "how" adverbs end in <b>-ly</b>: quick ➜ quickly, careful ➜ carefully.', vis: big('quick + ly = quickly') },
  { t: 'In "The buggy crept <b>slowly</b> along the crack", slowly tells how it crept.', vis: big('crept ➜ how? slowly') },
], [T('Which word is an adverb? "She drove carefully."', ['carefully', 'she', 'drove', 'the'], 'It tells how she drove.', '"Carefully" tells how she drove.'),
    T('"We will launch soon." The adverb tells…', ['when', 'where', 'how', 'who'], 'Soon is about time.', '"Soon" tells when.')], CC);
Q('english', 4, 'e4-adverbs', 'Which adverb tells where? "The robot waited outside."', ['outside', 'robot', 'waited', 'the'], 'Where did it wait?', '"Outside" tells where the robot waited.');
Q('english', 4, 'e4-adverbs', 'Turn "quiet" into an adverb.', ['quietly', 'quieter', 'quietest', 'quietness'], 'Add -ly.', 'Quiet + ly = quietly.');
Q('english', 4, 'e4-adverbs', 'Which sentence has an adverb?', ['The crater glowed brightly.', 'The crater was big.', 'A big crater.', 'Craters and rocks.'], 'Look for a word ending in -ly.', '"Brightly" tells how the crater glowed.');

L('e5-relative', 'english', 5, 'Relative clauses', 'AC v9 Year 5 English: Language (complex sentences with relative clauses)', [
  { t: 'A <b>relative clause</b> adds information about a noun. It often starts with <b>who</b>, <b>which</b> or <b>that</b>.', vis: big('the moon <b>that has an ocean</b>') },
  { t: 'Use <b>who</b> for people and <b>which</b> or <b>that</b> for things.', vis: table([['Noun', 'Relative clause'], ['the scientist', 'who studies Europa'], ['the spacecraft', 'which launched in 2024']]) },
  { t: 'Example: "Galileo, <b>who lived in Italy</b>, discovered four of Jupiter\'s moons."', vis: big('Galileo, who lived in Italy, …') },
], [T('Which word starts a relative clause about a person?', ['who', 'which', 'and', 'but'], 'People = …', 'Use "who" for people.'),
    T('Find the relative clause: "The rover that I drove was fast."', ['that I drove', 'The rover', 'was fast', 'I drove was'], 'It tells which rover.', '"that I drove" tells us which rover.')], CC);
Q('english', 5, 'e5-relative', 'Choose the right word: "The probe ___ landed on Titan was called Huygens."', ['which', 'who', 'where', 'when'], 'A probe is a thing.', 'Use "which" (or "that") for things.');
Q('english', 5, 'e5-relative', 'Choose the right word: "The astronaut ___ walked on the Moon was Neil Armstrong."', ['who', 'which', 'what', 'where'], 'An astronaut is a person.', 'Use "who" for people.');
Q('english', 5, 'e5-relative', 'Which sentence has a relative clause?', ['The ice that covers Europa is thick.', 'The ice is thick.', 'Ice! Thick ice!', 'Europa is cold and icy.'], 'Look for who, which or that.', '"that covers Europa" is a relative clause about the ice.');

L('e6-semicolon', 'english', 6, 'Semicolons and colons', 'AC v9 Year 6 English: Language (punctuation for clauses and lists)', [
  { t: 'A <b>semicolon</b> (;) joins two closely related sentences without "and" or "but".', vis: big('Europa is icy; its ocean is hidden.') },
  { t: 'A <b>colon</b> (:) introduces a list or an explanation.', vis: big('Pack three things: a helmet, a torch and water.') },
  { t: 'Each side of a semicolon should make sense as a sentence on its own.', vis: table([['Correct ✅', 'Not correct ❌'], ['It was late; we went home.', 'It was late; and tired.']]) },
], [T('Which mark introduces a list?', ['colon (:)', 'semicolon (;)', 'comma (,)', 'question mark (?)'], 'Two dots, one above the other.', 'A colon introduces a list.'),
    T('Which sentence uses a semicolon correctly?', ['The storm grew; we went inside.', 'The storm; grew.', 'We; went inside.', 'The; storm grew inside.'], 'Both sides must be full sentences.', '"The storm grew" and "we went inside" are both full sentences.')], CC);
Q('english', 6, 'e6-semicolon', 'Where should the colon go? "You need two things ___ courage and a map."', ['after "things"', 'after "You"', 'after "and"', 'after "map"'], 'The list comes after it.', 'The colon goes before the list: "two things: courage and a map".');
Q('english', 6, 'e6-semicolon', 'A semicolon can replace…', ['a full stop between two related sentences', 'a capital letter', 'a question mark', 'an apostrophe'], 'It joins two sentences.', 'A semicolon can join two closely related sentences.');
Q('english', 6, 'e6-semicolon', 'Which uses a colon correctly?', ['Jupiter has four big moons: Io, Europa, Ganymede and Callisto.', 'Jupiter: has four big moons.', 'Jupiter has: four big moons.', 'Jupiter has four: big moons.'], 'The colon comes before the list.', 'The colon introduces the list of moons.');

L('e7-cohesion', 'english', 7, 'Cohesion: holding a text together', 'AC v9 Year 7 English: Language (text cohesion through reference and word choice)', [
  { t: '<b>Cohesion</b> is what makes a text flow. Writers link ideas using <b>pronouns</b> that refer back, <b>synonyms</b> and <b>linking words</b>.', vis: big('🔗 it · this · however · the giant planet') },
  { t: 'Reference: "Jupiter is huge. <b>It</b> could hold 1,000 Earths." "It" points back to Jupiter.', vis: big('Jupiter ⬅️ It') },
  { t: 'Word chains: writers use different words for the same thing to avoid repeating: Jupiter ➜ the gas giant ➜ the planet.', vis: chain(['Jupiter', 'the gas giant', 'the planet']) },
], [T('"The rover stopped. It had a flat battery." What does "It" refer to?', ['the rover', 'the battery', 'the stop', 'the driver'], 'What stopped?', '"It" refers back to the rover.'),
    T('Which word could replace "Europa" to avoid repeating it?', ['the icy moon', 'the hot planet', 'the Sun', 'the ocean liner'], 'Find a phrase meaning the same thing.', '"The icy moon" refers to Europa.')], CC);
Q('english', 7, 'e7-cohesion', 'Which linking word shows a contrast?', ['however', 'also', 'firstly', 'because'], 'It shows something different.', '"However" introduces a contrasting idea.');
Q('english', 7, 'e7-cohesion', '"Scientists found salt on Europa. This suggests the ocean touches rock." What does "This" refer to?', ['finding salt on Europa', 'the scientists', 'the rock', 'the ocean'], 'What suggests something?', '"This" refers back to the discovery of salt.');
Q('english', 7, 'e7-cohesion', 'Why do writers use word chains like "Jupiter… the gas giant… the planet"?', ['to link ideas without repeating the same word', 'to confuse the reader', 'to make the text shorter', 'to add rhymes'], 'Repeating one word gets boring.', 'Word chains keep the text linked while avoiding repetition.');

/* ======================= JET SLED RUN: READING ======================= */
const JP3 = 'Dear Grandma,<br>Today I visited the Geyser Field on Europa! First we put on our heavy suits. Then we walked to the ice vents. Every few minutes one went WHOOSH and puffed white vapour into the black sky. Jupiter hung above us like a giant striped ball. I was a bit scared at first, but Sprocket held my hand. Tomorrow we are driving the buggy along the red cracks.<br>Love, Sam';
L('e3-letter', 'english', 3, 'Reading a letter', 'AC v9 Year 3 English: Literacy (read and recall information in texts)', [
  { t: 'A <b>letter</b> starts with a <b>greeting</b> (Dear …) and ends with a <b>sign-off</b> (Love, From) and the writer\'s name.', vis: big('Dear … ➜ message ➜ Love, Sam') },
  { t: 'Letters often <b>recount</b> what happened, in order, using words like first, then and tomorrow.', vis: chain(['First', 'Then', 'Tomorrow']) },
  { t: 'To answer questions, find the part of the letter that talks about that thing.', vis: big('🔍') },
], [T('Who wrote the letter?', ['Sam', 'Grandma', 'Sprocket', 'Jupiter'], 'Look at the end.', 'The letter is signed "Love, Sam".', { psg: JP3, noSpeak: true }),
    T('Who is the letter to?', ['Grandma', 'Sam', 'Sprocket', 'a teacher'], 'Look at the greeting.', 'It starts "Dear Grandma".', { psg: JP3, noSpeak: true })], JS);
Q('english', 3, 'e3-letter', 'What did the ice vents do?', ['puffed white vapour', 'sprayed orange lava', 'played music', 'nothing'], 'Find WHOOSH.', 'Each vent puffed white vapour into the sky.', { psg: JP3, noSpeak: true });
Q('english', 3, 'e3-letter', 'What will Sam do tomorrow?', ['drive the buggy along the red cracks', 'go home', 'visit the Sun', 'fly a kite'], 'Find "Tomorrow".', 'Tomorrow they are driving the buggy along the red cracks.', { psg: JP3, noSpeak: true });
Q('english', 3, 'e3-letter', 'How did Sam feel at first?', ['a bit scared', 'bored', 'angry', 'sleepy'], 'Find "at first".', 'Sam says "I was a bit scared at first".', { psg: JP3, noSpeak: true });

const JP4 = '"Are you sure this sled can fly?" asked Mira, gripping the handles.<br>"Of course," beeped Sprocket. "Jet sleds don\'t need air. They push themselves with thrusters."<br>"Then why is it wobbling?" Mira whispered.<br>Sprocket\'s lights blinked pink. "Because you are holding the brake."<br>Mira let go, and the sled shot up towards the ice towers. "Woohoo!" she yelled.';
L('e4-dialogue', 'english', 4, 'Following dialogue', 'AC v9 Year 4 English: Literacy (understand how dialogue shows characters)', [
  { t: '<b>Dialogue</b> is the words characters say. Speech marks (" ") go around the spoken words.', vis: big('"Hello," said Sam.') },
  { t: 'Words like asked, whispered, yelled and beeped tell us <b>who</b> is speaking and <b>how</b> they say it.', vis: table([['Verb', 'Shows'], ['whispered', 'quiet, maybe worried'], ['yelled', 'loud, excited or angry'], ['asked', 'a question']]) },
  { t: 'A new line usually starts when a new person speaks.', vis: big('↩️ new speaker, new line') },
], [T('Who says "Of course"?', ['Sprocket', 'Mira', 'the sled', 'nobody'], 'Look at the word after it.', 'Sprocket beeped "Of course".', { psg: JP4, noSpeak: true }),
    T('How does Mira say "Then why is it wobbling?"', ['in a whisper', 'with a shout', 'in a song', 'in a letter'], 'Find the speaking verb.', 'Mira whispered it.', { psg: JP4, noSpeak: true })], JS);
Q('english', 4, 'e4-dialogue', 'Why was the sled wobbling?', ['Mira was holding the brake.', 'There was no air.', 'It was out of fuel.', 'The towers were moving.'], 'Read Sprocket\'s answer.', 'Sprocket says it is because she is holding the brake.', { psg: JP4, noSpeak: true });
Q('english', 4, 'e4-dialogue', 'How does Mira feel at the end?', ['excited', 'sad', 'bored', 'angry'], 'She yelled "Woohoo!"', '"Woohoo!" shows she is excited.', { psg: JP4, noSpeak: true });
Q('english', 4, 'e4-dialogue', 'According to Sprocket, why don\'t jet sleds need air?', ['They push themselves with thrusters.', 'They have big wings.', 'They float on water.', 'They are pulled by ropes.'], 'Find "don\'t need air".', 'Sprocket says they push themselves with thrusters.', { psg: JP4, noSpeak: true });

const JP5 = '<b>Life on an Ice Moon</b><br>Europa\'s surface is covered in <b>lineae</b>, long cracks in the ice. Scientists think they form when Jupiter\'s pull stretches the <b>ice shell</b>. Some cracks are reddish-brown, which may come from salts that rose up from the ocean below.<br><i>Glossary</i><br><b>lineae</b>: long, narrow lines or cracks on the surface of a moon or planet<br><b>ice shell</b>: the thick, frozen outer layer of an icy moon';
L('e5-glossary', 'english', 5, 'Text features: bold words and glossaries', 'AC v9 Year 5 English: Literacy (use text features to locate and understand information)', [
  { t: 'Information texts use <b>bold words</b> to show important terms. These words are usually explained in a <b>glossary</b>.', vis: big('<b>word</b> ➜ 📖 glossary') },
  { t: 'A glossary is a mini dictionary at the end of a text. It explains special words in that topic.', vis: big('📖 lineae: long cracks') },
  { t: 'Titles and headings tell you what the text or section is about.', vis: big('<b>Life on an Ice Moon</b>') },
], [T('What does "lineae" mean?', ['long, narrow lines or cracks on a surface', 'a type of moon', 'an ocean', 'a spacecraft'], 'Check the glossary.', 'The glossary says lineae are long, narrow lines or cracks.', { psg: JP5, noSpeak: true }),
    T('Why are some words in bold?', ['They are important terms explained in the glossary.', 'They are spelled wrong.', 'They are names of people.', 'They are jokes.'], 'Look at the first card.', 'Bold words are key terms, explained in the glossary.', { psg: JP5, noSpeak: true })], JS);
Q('english', 5, 'e5-glossary', 'What might make some cracks reddish-brown?', ['salts that rose up from the ocean', 'red paint', 'rust from rovers', 'lava from Io'], 'Find "reddish-brown".', 'The text says the colour may come from salts from the ocean below.', { psg: JP5, noSpeak: true });
Q('english', 5, 'e5-glossary', 'What is the ice shell?', ['the thick, frozen outer layer of an icy moon', 'a seashell made of ice', 'a spacecraft part', 'a crack in the ice'], 'Check the glossary.', 'The glossary defines the ice shell as the thick frozen outer layer.', { psg: JP5, noSpeak: true });
Q('english', 5, 'e5-glossary', 'How do scientists think the cracks form?', ['Jupiter\'s pull stretches the ice shell.', 'Meteorites cut them.', 'Rovers drove there.', 'Rivers wore them away.'], 'Find "form".', 'Scientists think Jupiter\'s pull stretches the ice shell.', { psg: JP5, noSpeak: true });

const JP6 = 'Text A: I pressed my glove against the frozen ground and felt it hum. Somewhere below me, under kilometres of ice, an ocean was moving. I couldn\'t see it, but I knew it was there.<br><br>Text B: Kai pressed his glove against the frozen ground and felt it hum. Somewhere below him, under kilometres of ice, an ocean was moving. He couldn\'t see it, but he knew it was there.';
L('e6-viewpoint', 'english', 6, 'First person and third person', 'AC v9 Year 6 English: Literature (narrative point of view)', [
  { t: 'A <b>first person</b> narrator tells their own story using <b>I</b>, <b>me</b> and <b>we</b>.', vis: big('I · me · my · we') },
  { t: 'A <b>third person</b> narrator tells the story from outside, using <b>he</b>, <b>she</b>, <b>they</b> or names.', vis: big('he · she · they · Kai') },
  { t: 'First person feels close and personal. Third person can show more than one character\'s view.', vis: table([['Point of view', 'Feels'], ['first person', 'close, like a diary'], ['third person', 'like watching from outside']]) },
], [T('Which text is written in first person?', ['Text A', 'Text B', 'both', 'neither'], 'Look for "I".', 'Text A uses "I" and "me".', { psg: JP6, noSpeak: true }),
    T('Which pronoun shows third person?', ['he', 'I', 'me', 'my'], 'Not the narrator talking about themself.', '"He" is third person.', { psg: JP6, noSpeak: true })], JS);
Q('english', 6, 'e6-viewpoint', 'What is the main difference between Text A and Text B?', ['the point of view', 'the setting', 'the events', 'the season'], 'Same events, different pronouns.', 'The events are the same, but A is first person and B is third person.', { psg: JP6, noSpeak: true });
Q('english', 6, 'e6-viewpoint', 'What did the narrator feel through the glove?', ['the ground humming', 'warm sunlight', 'water splashing', 'a crack opening'], 'Find "felt".', 'They felt the ground hum.', { psg: JP6, noSpeak: true });
Q('english', 6, 'e6-viewpoint', 'Why might an author choose first person?', ['to make the story feel close and personal', 'to show every character\'s thoughts', 'to make it a poem', 'to make it shorter'], 'Look at the table.', 'First person makes the reader feel close to the narrator.', { psg: JP6, noSpeak: true });

const JP7 = 'Jupiter rose over the ice like a striped lantern, filling a quarter of the sky. Its bands of cream and rust swirled slowly, and the Great Red Spot stared down like a sleepless eye. The ice crunched under my boots, sharp as broken glass, and the cold crept through my suit like a quiet thief.';
L('e7-imagery', 'english', 7, 'Imagery and sensory language', 'AC v9 Year 7 English: Literature (language features that create imagery)', [
  { t: '<b>Imagery</b> is language that helps readers picture, hear, feel, smell or taste a scene.', vis: big('👀 👂 ✋ 👃 👅') },
  { t: '<b>Similes</b> compare using like or as. <b>Personification</b> gives human actions to non-human things.', vis: table([['Feature', 'Example'], ['simile', 'like a striped lantern'], ['personification', 'the Spot stared down']]) },
  { t: 'Good imagery creates a <b>mood</b>. Words like crept, thief and sleepless can make a scene feel tense or eerie.', vis: big('🌑 eerie mood') },
], [T('"Jupiter rose… like a striped lantern" is an example of…', ['a simile', 'personification', 'alliteration', 'a rhyme'], 'It uses "like".', 'It compares using "like", so it is a simile.', { psg: JP7, noSpeak: true }),
    T('Which phrase is personification?', ['the Great Red Spot stared down', 'cream and rust', 'a quarter of the sky', 'under my boots'], 'Which thing does a human action?', 'A storm cannot stare, so this is personification.', { psg: JP7, noSpeak: true })], JS);
Q('english', 7, 'e7-imagery', 'Which sense does "the ice crunched under my boots" appeal to?', ['hearing', 'taste', 'smell', 'sight only'], 'Crunch is a sound.', '"Crunched" is a sound, so it appeals to hearing.', { psg: JP7, noSpeak: true });
Q('english', 7, 'e7-imagery', 'What mood does "the cold crept… like a quiet thief" create?', ['uneasy and eerie', 'cheerful and bright', 'silly', 'angry'], 'Thieves sneak.', 'Creeping like a thief makes the cold feel sneaky and unsettling.', { psg: JP7, noSpeak: true });
Q('english', 7, 'e7-imagery', '"sharp as broken glass" describes…', ['the ice', 'Jupiter', 'the suit', 'the sky'], 'What crunched?', 'It describes the ice.', { psg: JP7, noSpeak: true });

/* ======================= GEYSER FIELD: HASS ======================= */
L('h3-celebrate', 'hass', 3, 'Celebrations and commemorations', 'AC v9 Year 3 HASS: History (celebrations and commemorations in Australia)', [
  { t: 'Australians <b>celebrate</b> happy events and <b>commemorate</b> (remember) important ones.', vis: big('🎉 celebrate · 🕯️ commemorate') },
  { t: '<b>Anzac Day</b> (25 April) remembers Australians and New Zealanders who served and died in wars. <b>NAIDOC Week</b> (July) celebrates the history, culture and achievements of Aboriginal and Torres Strait Islander Peoples.', vis: table([['Day', 'When', 'What'], ['Anzac Day', '25 April', 'remembers those who served'], ['NAIDOC Week', 'July', 'celebrates First Nations cultures'], ['Harmony Week', 'March', 'celebrates cultural diversity']]) },
  { t: 'Many Australian families also celebrate festivals from around the world, like Lunar New Year, Diwali, Eid and Christmas.', vis: big('🏮 🪔 🌙 🎄') },
], [T('What date is Anzac Day?', ['25 April', '26 January', '25 December', '1 July'], 'Look at the table.', 'Anzac Day is on 25 April.'),
    T('What does NAIDOC Week celebrate?', ['Aboriginal and Torres Strait Islander history and cultures', 'the start of winter', 'cricket', 'Christmas'], 'Look at the table.', 'NAIDOC Week celebrates First Nations history, culture and achievements.')], { ...GF, flag: 'Harmony Week is held in March (around 21 March). NAIDOC Week is usually the first full week of July. Check you are happy with the month-level wording.' });
Q('hass', 3, 'h3-celebrate', 'What does "commemorate" mean?', ['to remember an important event or person', 'to have a party', 'to forget', 'to buy a present'], 'Look at the first card.', 'To commemorate is to remember and honour.');
Q('hass', 3, 'h3-celebrate', 'Which day remembers Australians who served in wars?', ['Anzac Day', 'Harmony Week', 'New Year\'s Day', 'Lunar New Year'], 'It is on 25 April.', 'Anzac Day remembers those who served and died in wars.');
Q('hass', 3, 'h3-celebrate', 'Diwali is a festival of…', ['lights', 'snow', 'cricket', 'kites only'], 'Look at the 🪔 lamp.', 'Diwali is known as the festival of lights.');

L('h4-sustain', 'hass', 4, 'Using resources sustainably', 'AC v9 Year 4 HASS: Geography (sustainable use and management of resources)', [
  { t: '<b>Natural resources</b> come from the environment: water, soil, trees, fish and minerals.', vis: big('💧 🌳 🐟 ⛏️') },
  { t: 'Using resources <b>sustainably</b> means using them in a way that leaves enough for the future.', vis: big('♻️ now and later') },
  { t: 'We can reduce, reuse and recycle, save water, and protect forests and fish stocks. First Nations Peoples have cared for Country sustainably for tens of thousands of years, for example with cool-season burning.', vis: table([['Action', 'Helps save'], ['short showers', 'water'], ['recycling paper', 'trees'], ['catch limits', 'fish']]) },
], [T('What does "sustainable" mean?', ['using resources so there is enough left for the future', 'using everything up quickly', 'buying more things', 'never using any resources'], 'Look at the second card.', 'Sustainable use leaves enough for the future.'),
    T('Which is a natural resource?', ['water', 'a plastic toy', 'a video game', 'a car'], 'It comes from the environment.', 'Water comes straight from the environment.')], GF);
Q('hass', 4, 'h4-sustain', 'Which action saves water?', ['taking shorter showers', 'leaving taps running', 'hosing the driveway', 'filling the bath twice'], 'Use less.', 'Shorter showers use less water.');
Q('hass', 4, 'h4-sustain', 'Why do fishing rules have catch limits?', ['so there are enough fish in the future', 'to make fishing boring', 'to stop people eating', 'because fish are not food'], 'Think about the future.', 'Catch limits stop fish being taken faster than they can breed.');
Q('hass', 4, 'h4-sustain', 'What are the three Rs?', ['reduce, reuse, recycle', 'read, write, run', 'rain, river, reef', 'red, rust, rose'], 'They help reduce waste.', 'Reduce, reuse and recycle cut down waste.');

L('h5-landuse', 'hass', 5, 'How people use land', 'AC v9 Year 5 HASS: Geography (how people use and change environments)', [
  { t: 'People use land for many things: <b>farming</b>, <b>mining</b>, <b>towns and cities</b>, <b>forests</b> and <b>national parks</b>.', vis: big('🌾 ⛏️ 🏙️ 🌳 🏞️') },
  { t: 'Much of inland Australia is used for grazing cattle and sheep. Wheat is grown in areas with enough rain, like parts of NSW, WA and SA.', vis: table([['Land use', 'Example'], ['grazing', 'cattle stations in Queensland'], ['crops', 'the wheat belt in WA'], ['mining', 'iron ore in the Pilbara']]) },
  { t: 'Changing land use has effects: clearing land for farms removes habitat, while national parks protect it.', vis: big('⚖️ benefits and costs') },
], [T('Which land use protects plants and animals?', ['national parks', 'mining', 'car parks', 'factories'], 'Look at the last card.', 'National parks protect habitats.'),
    T('What is the Pilbara in WA famous for mining?', ['iron ore', 'gold only', 'opals', 'salt'], 'Look at the table.', 'The Pilbara is famous for iron ore.')], GF);
Q('hass', 5, 'h5-landuse', 'What is grazing?', ['animals like cattle and sheep feeding on grass', 'growing wheat', 'digging for gold', 'building houses'], 'Think of cows.', 'Grazing is when farm animals feed on grass and plants.');
Q('hass', 5, 'h5-landuse', 'What is one effect of clearing land for farms?', ['animals lose their habitat', 'more rainforests grow', 'the land gets more trees', 'nothing changes'], 'Clearing removes plants.', 'Clearing removes the plants that animals live in.');
Q('hass', 5, 'h5-landuse', 'Why is wheat grown in some areas but not others?', ['It needs enough rain.', 'It only grows near the beach.', 'It needs snow.', 'It grows anywhere equally.'], 'Look at the second card.', 'Wheat needs enough rainfall.');

L('h6-rights', 'hass', 6, 'Rights and responsibilities', 'AC v9 Year 6 HASS: Civics and citizenship (rights and responsibilities of citizens)', [
  { t: 'Australian citizens have <b>rights</b>: things they are allowed or entitled to, like voting, free speech and a fair trial.', vis: big('✅ rights') },
  { t: 'They also have <b>responsibilities</b>: things they should do, like obeying laws, voting in elections and serving on a jury if asked.', vis: table([['Right', 'Responsibility'], ['to vote', 'to vote in every election'], ['to a fair trial', 'to serve on a jury if asked'], ['to be safe', 'to obey the law']]) },
  { t: 'In Australia, voting is <b>compulsory</b> for citizens aged 18 and over.', vis: big('🗳️ 18+') },
], [T('Which is a responsibility of an Australian citizen?', ['obeying the law', 'eating ice cream', 'owning a car', 'going on holiday'], 'Something you should do.', 'Obeying the law is a responsibility.'),
    T('At what age is voting compulsory in Australia?', ['18', '12', '16', '21'], 'Look at the last card.', 'Voting is compulsory from 18.')], GF);
Q('hass', 6, 'h6-rights', 'What is a jury?', ['a group of citizens who decide a court case', 'a type of judge\'s hat', 'a law', 'a political party'], 'Citizens can be asked to serve on one.', 'A jury is a group of citizens who decide the facts of a trial.');
Q('hass', 6, 'h6-rights', 'Which is a right?', ['free speech', 'paying for other people\'s lunches', 'doing homework for others', 'cleaning the streets'], 'Something you are entitled to.', 'Freedom of speech is a right.');
Q('hass', 6, 'h6-rights', 'Why do rights come with responsibilities?', ['so everyone\'s rights are protected', 'to make life boring', 'because rights are not real', 'so nobody votes'], 'Think about fairness.', 'Responsibilities help protect everyone\'s rights.');

L('h7-greece', 'hass', 7, 'Ancient Greece', 'AC v9 Year 7 HASS: History (the ancient world: Greece)', [
  { t: 'Ancient Greece was made up of independent <b>city-states</b>, such as Athens and Sparta, each with its own government.', vis: big('🏛️ Athens · ⚔️ Sparta') },
  { t: 'Athens developed an early form of <b>democracy</b> around 2,500 years ago: male citizens voted directly on laws. Women, enslaved people and foreigners could not vote.', vis: big('🗳️ demos = people, kratos = power') },
  { t: 'Greek ideas still shape our world: the Olympic Games, theatre, geometry and many English words. The planets Jupiter and Saturn have Roman names, but the Greeks called them Zeus and Kronos.', vis: big('🏅 🎭 📐') },
], [T('What does "democracy" mean?', ['power of the people', 'rule by a king', 'war', 'a big city'], 'demos = people, kratos = power.', 'Democracy means power of the people.'),
    T('Who could NOT vote in ancient Athens?', ['women, enslaved people and foreigners', 'all male citizens', 'only generals', 'nobody voted'], 'Look at the second card.', 'Only male citizens could vote.')], GF);
Q('hass', 7, 'h7-greece', 'Which famous sporting event began in ancient Greece?', ['the Olympic Games', 'the Melbourne Cup', 'the World Cup', 'the Ashes'], 'It has five rings today.', 'The Olympic Games began in ancient Greece.');
Q('hass', 7, 'h7-greece', 'What was a city-state?', ['a city with its own government, like Athens', 'a state in Australia', 'a type of temple', 'a ship'], 'Look at the first card.', 'A city-state was an independent city with its own government.');
Q('hass', 7, 'h7-greece', 'What did the ancient Greeks call the planet we call Jupiter?', ['Zeus', 'Ares', 'Hermes', 'Poseidon'], 'King of the Greek gods.', 'The Greeks named it after Zeus, king of their gods.');

/* ======================= JET SLED RUN: DIGITAL TECHNOLOGIES ======================= */
L('d3-internet', 'digital', 3, 'What is the internet?', 'AC v9 Year 3 Digital Technologies: Knowledge and understanding (digital systems and networks)', [
  { t: 'The <b>internet</b> is a huge network that connects millions of computers around the world so they can share information.', vis: big('💻 ↔️ 🌐 ↔️ 📱') },
  { t: 'A <b>website</b> is a set of pages on the internet. You use a <b>web browser</b> app to look at websites.', vis: table([['Word', 'Meaning'], ['internet', 'the network that links computers'], ['website', 'pages you can visit'], ['browser', 'the app that shows websites']]) },
  { t: 'Information travels through cables, Wi-Fi and even under the sea. Always ask an adult before going online.', vis: big('🌊 cables under the sea') },
], [T('What is the internet?', ['a network connecting computers around the world', 'a single computer', 'a type of game', 'a keyboard'], 'Look at the first card.', 'The internet links computers around the world.'),
    T('What app do you use to look at websites?', ['a web browser', 'a calculator', 'a camera', 'a clock'], 'Look at the table.', 'A web browser shows websites.')], JS);
Q('digital', 3, 'd3-internet', 'What is a website?', ['a set of pages on the internet', 'a spider\'s home', 'a cable', 'a printer'], 'You visit it in a browser.', 'A website is a set of pages on the internet.');
Q('digital', 3, 'd3-internet', 'How can information travel between computers?', ['through cables and Wi-Fi', 'by post only', 'by shouting', 'it can\'t'], 'Look at the last card.', 'Information travels through cables and Wi-Fi.');
Q('digital', 3, 'd3-internet', 'What should you do before going online?', ['ask an adult', 'turn off the lights', 'share your password', 'close your eyes'], 'Stay safe.', 'Always ask an adult first.');

L('d4-privacy', 'digital', 4, 'Keeping personal information private', 'AC v9 Year 4 Digital Technologies: Processes and production skills (privacy and safe use)', [
  { t: '<b>Personal information</b> is anything that can identify you: your full name, address, school, phone number, birthday or photos.', vis: big('🏠 📞 🏫 🎂 📷') },
  { t: 'Keep it <b>private</b> online. Use a nickname in games and never share your address or school.', vis: table([['Safe to share', 'Keep private'], ['your favourite colour', 'your home address'], ['a game nickname', 'your school'], ['your favourite planet', 'your password']]) },
  { t: 'If someone online asks for personal information, don\'t answer. Tell a trusted adult.', vis: big('🛑 ➜ 🧑‍🏫') },
], [T('Which is personal information?', ['your home address', 'your favourite colour', 'the name of a planet', 'the weather'], 'It could identify you.', 'Your address could identify where you live.'),
    T('Someone in a game asks what school you go to. What should you do?', ['not answer and tell a trusted adult', 'tell them', 'send a photo', 'give them your password'], 'Look at the last card.', 'Don\'t share it, and tell a trusted adult.')], JS);
Q('digital', 4, 'd4-privacy', 'What is a safe username for a game?', ['StarPilot42', 'your full name and age', 'your address', 'your school name'], 'It should not identify you.', 'A made-up nickname keeps you private.');
Q('digital', 4, 'd4-privacy', 'Which is safe to share online?', ['your favourite planet', 'your phone number', 'your birthday', 'your password'], 'Look at the table.', 'Your favourite planet doesn\'t identify you.');
Q('digital', 4, 'd4-privacy', 'Why should you think before posting a photo?', ['It can show where you are and can be hard to delete.', 'Photos use too much battery.', 'Photos are always blurry.', 'It is against the law to take photos.'], 'Photos can share more than you think.', 'Photos can reveal personal details and may stay online.');

L('d5-ai', 'digital', 5, 'What is artificial intelligence?', 'AC v9 Year 5 Digital Technologies: Knowledge and understanding (how digital systems use data)', [
  { t: '<b>Artificial intelligence (AI)</b> is when computers do tasks that usually need human thinking, like recognising faces, understanding speech or suggesting songs.', vis: big('🤖 🗣️ 🖼️ 🎵') },
  { t: 'Many AI systems <b>learn from data</b>. Show a program thousands of labelled pictures of cats, and it learns patterns to spot cats in new pictures.', vis: chain(['data', 'learn patterns', 'make a guess']) },
  { t: 'AI can make <b>mistakes</b>, especially if its data was poor or one-sided. Always check important answers.', vis: big('⚠️ check it') },
], [T('What does AI stand for?', ['artificial intelligence', 'automatic internet', 'animal instinct', 'all information'], 'Look at the first card.', 'AI stands for artificial intelligence.'),
    T('How do many AI systems learn?', ['from lots of data', 'by sleeping', 'by reading minds', 'they never learn'], 'Look at the second card.', 'They learn patterns from lots of data.')], JS);
Q('digital', 5, 'd5-ai', 'Which is an example of AI?', ['a phone recognising your voice', 'a light switch', 'a pencil', 'a paper map'], 'It does a thinking task.', 'Recognising speech is a task AI can do.');
Q('digital', 5, 'd5-ai', 'Why can AI make mistakes?', ['Its data might be poor or one-sided.', 'Computers get tired.', 'AI is always perfect.', 'It runs out of ink.'], 'Look at the last card.', 'Poor or one-sided data can lead to wrong answers.');
Q('digital', 5, 'd5-ai', 'What should you do with an important answer from AI?', ['check it with a reliable source', 'believe it without checking', 'share it straight away', 'ignore all AI forever'], 'AI can be wrong.', 'Check important answers with a reliable source.');

L('d6-lists', 'digital', 6, 'Lists in programs', 'AC v9 Year 6 Digital Technologies: Processes and production skills (data structures in programs)', [
  { t: 'A <b>list</b> stores many values under one name, in order. moons = [Io, Europa, Ganymede, Callisto]', vis: big('moons = [Io, Europa, Ganymede, Callisto]') },
  { t: 'Each item has a <b>position</b> (index). In many languages the first item is at position <b>0</b>.', vis: table([['Index', 'Item'], ['0', 'Io'], ['1', 'Europa'], ['2', 'Ganymede'], ['3', 'Callisto']]) },
  { t: 'You can loop through a list to do something with every item, or add new items to the end.', vis: big('for each moon in moons: say moon') },
], [T('In moons = [Io, Europa, Ganymede, Callisto], what is at index 1 (counting from 0)?', ['Europa', 'Io', 'Ganymede', 'Callisto'], 'Index 0 is the first item.', 'Index 0 is Io, index 1 is Europa.'),
    T('Why use a list?', ['to store many values under one name', 'to draw a picture', 'to make the screen brighter', 'to delete the program'], 'Look at the first card.', 'A list keeps many values together under one name.')], JS);
Q('digital', 6, 'd6-lists', 'How many items are in [3, 8, 2, 9, 5]?', ['5', '4', '27', '9'], 'Count them.', 'There are 5 items.');
Q('digital', 6, 'd6-lists', 'In [red, green, blue] (counting from 0), what index is "blue"?', ['2', '3', '1', '0'], 'red is 0.', 'red = 0, green = 1, blue = 2.');
Q('digital', 6, 'd6-lists', 'What does "for each item in the list" do?', ['repeats something for every item', 'deletes the list', 'stops the program', 'sorts the list backwards'], 'It is a loop.', 'It loops over every item in the list.');

L('d7-trace', 'digital', 7, 'Tracing code', 'AC v9 Year 7 Digital Technologies: Processes and production skills (trace algorithms to predict output)', [
  { t: '<b>Tracing</b> means stepping through code line by line, writing down the value of each variable as it changes.', vis: big('🔍 line by line') },
  { t: 'Example: x = 2, then repeat 3 times: x = x × 2. Trace: 2 ➜ 4 ➜ 8 ➜ 16.', vis: table([['Step', 'x'], ['start', '2'], ['1', '4'], ['2', '8'], ['3', '16']]) },
  { t: 'A <b>trace table</b> helps you find bugs, because you can see exactly where a value goes wrong.', vis: big('🐞 found it!') },
], [T('x = 5. Repeat 2 times: x = x + 3. What is x at the end?', ['11', '8', '10', '13'], '5 ➜ 8 ➜ ?', '5 + 3 = 8, then 8 + 3 = 11.'),
    T('What is a trace table for?', ['tracking variable values step by step', 'drawing pictures', 'storing passwords', 'making the code faster'], 'Look at the last card.', 'A trace table records variable values to check the code.')], JS);
Q('digital', 7, 'd7-trace', 'total = 0. For n in [4, 6, 10]: total = total + n. What is total?', ['20', '10', '0', '240'], 'Add each number in turn.', '0 + 4 = 4, + 6 = 10, + 10 = 20.');
Q('digital', 7, 'd7-trace', 'x = 1. Repeat 4 times: x = x × 3. What is x?', ['81', '12', '27', '64'], '1 ➜ 3 ➜ 9 ➜ …', '1 ➜ 3 ➜ 9 ➜ 27 ➜ 81.');
Q('digital', 7, 'd7-trace', 'a = 7, b = 2. a = a − b. b = a + b. What is b now?', ['7', '5', '2', '9'], 'Use the new value of a.', 'a becomes 5, then b = 5 + 2 = 7.');

/* ======================= CRACK CANYON DRIVE: LANGUAGE (family and friends) ======================= */
const FAMILY = {
  fr: { mum: 'maman', dad: 'papa', baby: 'le bébé', family: 'la famille', friend: "l'ami" },
  es: { mum: 'mamá', dad: 'papá', baby: 'el bebé', family: 'la familia', friend: 'el amigo' },
  de: { mum: 'Mama', dad: 'Papa', baby: 'das Baby', family: 'die Familie', friend: 'der Freund' },
  zh: { mum: '妈妈|māma', dad: '爸爸|bàba', baby: '宝宝|bǎobao', family: '家人|jiārén', friend: '朋友|péngyou' },
  ja: { mum: 'おかあさん|okaasan', dad: 'おとうさん|otousan', baby: 'あかちゃん|akachan', family: 'かぞく|kazoku', friend: 'ともだち|tomodachi' },
};
for (const [lc, D] of Object.entries(FAMILY)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]);
  const fl = LANGDATA[lc].flag; const extra = fl ? { flag: fl } : {};
  L(`l-${lc}-8`, 'language', 0, `${name}: family and friends`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Family: mum = ${w('mum')}, dad = ${w('dad')}, baby = ${w('baby')}.`, vis: big('👩 👨 👶') },
    { t: `family = ${w('family')}, friend = ${w('friend')}. Jupiter has a big family of moons!`, vis: big('👨‍👩‍👧 🤝') },
    { t: 'Try saying these words when you talk about the people at home.', vis: big('🏠 🗣️') },
  ], [T(`What does ${w('friend')} mean?`, ['friend', 'baby', 'dad', 'family'], 'Look for the 🤝.', `${w('friend')} means friend.`, { lang: lc }),
      T('How do you say "mum"?', [w('mum'), w('dad'), w('baby'), w('friend')], 'Look for the 👩.', `Mum is ${w('mum')}.`, { lang: lc })], { lang: lc, shared: true, ...CC, ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-8`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('dad')} mean?`, ['dad', 'mum', 'friend', 'baby'], 'Look for the 👨.', `${w('dad')} means dad.`);
  LQ(`How do you say "baby" in ${name}?`, [w('baby'), w('family'), w('dad'), w('mum')], 'Look for the 👶.', `Baby is ${w('baby')}.`);
  LQ(`What does ${w('family')} mean?`, ['family', 'friend', 'baby', 'mum'], 'Look for the 👨‍👩‍👧.', `${w('family')} means family.`);
  LQ(`How do you say "friend" in ${name}?`, [w('friend'), w('mum'), w('baby'), w('family')], 'Look for the 🤝.', `Friend is ${w('friend')}.`);
}
