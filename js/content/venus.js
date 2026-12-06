// Venus: Cloud Hopper, Lava Plains Rover, Maat Mons Climb and Lander Trail lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Venus facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain } from './vis.js';

const CL = { zone: 'clouds' }, LR = { zone: 'lavaride' }, MT = { zone: 'maat' }, VN = { zone: 'venera' };

/* ======================= CLOUD HOPPER: SCIENCE (Venus and the planets) ======================= */
L('s3-venus', 'science', 3, 'Venus: the hottest planet', 'AC v9 Year 3 Science: Earth and space sciences (Earth and other planets)', [
  { t: 'Venus is the <b>second</b> planet from the Sun, between Mercury and Earth. It is about the <b>same size</b> as Earth.', vis: chain(['☀️ Sun', 'Mercury', '🟡 Venus', '🌍 Earth']) },
  { t: 'Venus is covered in thick, yellowish <b>clouds</b>. We can\'t see its ground through them with ordinary telescopes.', vis: big('☁️☁️☁️ 🟡') },
  { t: 'Venus is the <b>hottest</b> planet, hotter than an oven. Its thick air traps the Sun\'s heat like a blanket. It has <b>no moons</b>.', vis: table([['', 'Earth', 'Venus'], ['size', 'about the same', 'about the same'], ['moons', '1', '0'], ['temperature', 'just right for life', 'hot enough to melt lead']]) },
], [T('Which planet is the hottest?', ['Venus', 'Mercury', 'Mars', 'Earth'], 'It has a thick blanket of air.', 'Venus is the hottest planet because its thick air traps heat.'),
    T('How many moons does Venus have?', ['0', '1', '2', '10'], 'Look at the table.', 'Venus has no moons.')], CL);
Q('science', 3, 's3-venus', 'Venus is the ___ planet from the Sun.', ['second', 'first', 'third', 'fourth'], 'Mercury is first.', 'Venus is the second planet from the Sun.');
Q('science', 3, 's3-venus', 'Compared with Earth, Venus is…', ['about the same size', 'much bigger', 'much smaller', 'bigger than the Sun'], 'People call it Earth\'s twin.', 'Venus is about the same size as Earth.');
Q('science', 3, 's3-venus', 'Why can\'t we see the ground of Venus through a normal telescope?', ['It is covered in thick clouds.', 'It is too dark.', 'It is too small.', 'It has no ground.'], 'Look at the first picture.', 'Thick clouds cover Venus and hide its ground.');

L('s4-watercycle', 'science', 4, 'Clouds and the water cycle', 'AC v9 Year 4 Science: Earth and space sciences (the water cycle)', [
  { t: 'The Sun heats water in oceans, lakes and puddles. The water turns into an invisible gas called <b>water vapour</b>. This is <b>evaporation</b>.', vis: big('🌊 ☀️ ➜ 💨 water vapour') },
  { t: 'High up, the air is cooler. Water vapour cools and turns back into tiny droplets that make <b>clouds</b>. This is <b>condensation</b>.', vis: big('💨 ❄️ ➜ ☁️') },
  { t: 'When droplets join and get heavy, they fall as rain, hail or snow. This is <b>precipitation</b>. The water flows back to the sea and the cycle starts again.', vis: chain(['evaporation', 'condensation', 'precipitation', 'collection']) },
], [T('What is it called when water turns into water vapour?', ['evaporation', 'condensation', 'precipitation', 'freezing'], 'The Sun heats the water.', 'Water turning into vapour is evaporation.'),
    T('Rain, hail and snow are all kinds of…', ['precipitation', 'evaporation', 'condensation', 'vapour'], 'Water falling from clouds.', 'Water falling from clouds is precipitation.')], CL);
Q('science', 4, 's4-watercycle', 'What is a cloud made of?', ['tiny droplets of water or ice', 'smoke', 'cotton', 'dust only'], 'Water vapour cools and condenses.', 'Clouds on Earth are made of tiny droplets of water or ice crystals.');
Q('science', 4, 's4-watercycle', 'What is it called when water vapour cools and turns into droplets?', ['condensation', 'evaporation', 'melting', 'precipitation'], 'Think of a cold glass getting wet on the outside.', 'Vapour turning back into liquid is condensation.');
Q('science', 4, 's4-watercycle', 'What gives the water cycle its energy?', ['the Sun', 'the Moon', 'the wind only', 'fish'], 'It heats the water.', 'The Sun\'s heat drives evaporation, which keeps the cycle going.');
Q('science', 4, 's4-watercycle', 'The clouds of Venus are not water. What are they mostly made of?', ['droplets of sulfuric acid', 'water vapour', 'cotton wool', 'ice cream'], 'Check the flight facts!', 'The clouds of Venus are made of droplets of sulfuric acid, which makes them dangerous.');

L('s5-greenhouse', 'science', 5, 'Why is Venus so hot?', 'AC v9 Year 5 Science: Earth and space sciences (the solar system) and physical sciences (heat)', [
  { t: 'Mercury is closer to the Sun, but <b>Venus is hotter</b>. Distance isn\'t the whole story!', vis: table([['Planet', 'Distance from Sun', 'Surface temperature'], ['Mercury', 'closest', 'up to about 430 °C in the day'], ['Venus', 'second', 'about 465 °C, day and night']]) },
  { t: 'Venus has very thick air made mostly of <b>carbon dioxide</b>. Sunlight gets in and warms the ground, but the heat can\'t escape. This is a runaway <b>greenhouse effect</b>.', vis: chain(['☀️ in', '🟫 ground warms', '🔥 heat trapped']) },
  { t: 'Earth has a greenhouse effect too, but a much gentler one. It keeps Earth warm enough for life. Mercury has almost no air, so its heat escapes at night.', vis: big('🌍 just right · 🟡 too much · ⚫ none') },
], [T('Why is Venus hotter than Mercury?', ['Its thick air traps the heat.', 'It is closer to the Sun.', 'It has more volcanoes erupting all the time.', 'It is bigger than the Sun.'], 'Mercury is closer, so it isn\'t distance.', 'Venus\'s thick carbon dioxide air traps heat, so it is hotter than Mercury.'),
    T('Venus\'s air is mostly…', ['carbon dioxide', 'oxygen', 'water vapour', 'helium'], 'The same gas we breathe out.', 'Venus\'s air is mostly carbon dioxide.')], CL);
Q('science', 5, 's5-greenhouse', 'What does the greenhouse effect do?', ['traps heat near a planet\'s surface', 'makes plants grow faster on Venus', 'cools a planet down', 'makes the Sun brighter'], 'Like a blanket.', 'The greenhouse effect traps heat, keeping the surface warmer.');
Q('science', 5, 's5-greenhouse', 'Why does Mercury get so cold at night?', ['It has almost no air to hold in the heat.', 'It is far from the Sun.', 'It has no Sun at all.', 'It is made of ice.'], 'No blanket.', 'With almost no air, Mercury\'s heat escapes into space at night.');
Q('science', 5, 's5-greenhouse', 'Is the greenhouse effect on Earth useful?', ['Yes, a gentle one keeps Earth warm enough for life.', 'No, Earth has none.', 'No, it makes Earth as hot as Venus.', 'Yes, it makes Earth freezing.'], 'Without it, Earth would be much colder.', 'Earth\'s gentle greenhouse effect keeps it warm enough for life.');

L('s6-phases', 'science', 6, 'Galileo and the phases of Venus', 'AC v9 Year 6 Science: Science as a human endeavour (how ideas change with new evidence)', [
  { t: 'Long ago most people believed everything, even the Sun, went around <b>Earth</b>. In 1543 Nicolaus Copernicus argued that the planets go around the <b>Sun</b>.', vis: big('🌍 centre? or ☀️ centre?') },
  { t: 'Around 1610, <b>Galileo</b> used a telescope to watch Venus. He saw it go through <b>phases</b> like the Moon: crescent, half and nearly full.', vis: big('🌒 🌓 🌔 Venus') },
  { t: 'The full set of phases only made sense if Venus goes around the <b>Sun</b>. New evidence helped change people\'s ideas.', vis: chain(['observation', 'evidence', 'new idea']) },
], [T('What did Galileo see when he looked at Venus?', ['It has phases like the Moon.', 'It has rings.', 'It has two moons.', 'It is green.'], 'Crescent, half…', 'Galileo saw Venus go through phases.'),
    T('The phases of Venus were evidence that Venus goes around…', ['the Sun', 'Earth', 'the Moon', 'Mars'], 'Copernicus\'s idea.', 'The phases made sense only if Venus orbits the Sun.')], CL);
Q('science', 6, 's6-phases', 'Who argued in 1543 that the planets go around the Sun?', ['Nicolaus Copernicus', 'Isaac Newton', 'Neil Armstrong', 'Albert Einstein'], 'A Polish astronomer.', 'Nicolaus Copernicus published the idea in 1543.');
Q('science', 6, 's6-phases', 'What tool helped Galileo see the phases of Venus?', ['a telescope', 'a microscope', 'a thermometer', 'a compass'], 'It makes far things look closer.', 'Galileo used a telescope.');
Q('science', 6, 's6-phases', 'What is the best way to change a scientific idea?', ['with new evidence from observations', 'by voting', 'by shouting loudest', 'by never testing it'], 'Galileo used observations.', 'Scientific ideas change when new evidence is found.');

L('s7-data', 'science', 7, 'Using data: is closer always hotter?', 'AC v9 Year 7 Science: Science inquiry (analysing data and evaluating claims)', [
  { t: 'A <b>claim</b>: "The closer a planet is to the Sun, the hotter it is." Scientists test claims with <b>data</b>.', vis: big('🧪 claim ➜ 📊 data ➜ ✅ or ❌') },
  { t: 'Average surface temperatures (about): Mercury 167 °C, Venus 464 °C, Earth 15 °C, Mars −65 °C. Mercury is closest, but Venus is hottest.', vis: table([['Planet', 'Order from Sun', 'Average temp'], ['Mercury', '1', 'about 167 °C'], ['Venus', '2', 'about 464 °C'], ['Earth', '3', 'about 15 °C'], ['Mars', '4', 'about −65 °C']]) },
  { t: 'One result that doesn\'t fit (Venus) shows the claim is <b>not always true</b>. A better claim adds another factor: how thick the air is.', vis: big('distance + atmosphere ➜ temperature') },
], [T('Which planet does NOT fit the claim "closer is always hotter"?', ['Venus', 'Earth', 'Mars', 'none of them'], 'Compare Mercury and Venus.', 'Venus is further out than Mercury but hotter, so it does not fit the claim.'),
    T('A result that doesn\'t fit a claim means…', ['the claim needs changing or more factors', 'the data must be thrown away', 'the claim is proven', 'nothing at all'], 'Good scientists don\'t ignore data.', 'Data that doesn\'t fit shows the claim needs to be improved.')], { ...CL, flag: 'Average temperatures are NASA fact-sheet values (Mercury 167, Venus 464, Earth 15, Mars −65 °C), rounded. Check they match the source you prefer.' });
Q('science', 7, 's7-data', 'According to the table, which planet has the lowest average temperature?', ['Mars', 'Earth', 'Venus', 'Mercury'], 'Look for the negative number.', 'Mars, at about −65 °C, is the coldest of the four.', { flag: 'Uses NASA average temperatures, rounded.' });
Q('science', 7, 's7-data', 'Besides distance from the Sun, what else affects a planet\'s temperature?', ['how thick its atmosphere is', 'how many moons it has', 'its name', 'the colour of its rings'], 'Think about the greenhouse effect.', 'A thick atmosphere can trap heat, as on Venus.');
Q('science', 7, 's7-data', 'What should a scientist do with a result that does not fit their claim?', ['use it to rethink the claim', 'hide it', 'change the numbers', 'ignore it'], 'Honesty matters in science.', 'Results that do not fit help scientists improve their claims.');

/* ======================= MAAT MONS CLIMB: SCIENCE (Earth and general) ======================= */
L('s3-lifecycle', 'science', 3, 'Life cycles', 'AC v9 Year 3 Science: Biological sciences (living things grow and change)', [
  { t: 'A <b>life cycle</b> is how a living thing is born, grows, has young, and the cycle starts again.', vis: big('🥚 ➜ 🐣 ➜ 🐔 ➜ 🥚') },
  { t: 'A frog: egg ➜ tadpole ➜ froglet ➜ adult frog. A tadpole lives in water and breathes with gills.', vis: chain(['egg', 'tadpole', 'froglet', 'frog']) },
  { t: 'A butterfly: egg ➜ caterpillar ➜ pupa (chrysalis) ➜ adult butterfly. The big change is called <b>metamorphosis</b>.', vis: chain(['egg', '🐛 caterpillar', 'pupa', '🦋 butterfly']) },
], [T('What does a tadpole grow into?', ['a frog', 'a fish', 'a butterfly', 'a snake'], 'It lives in a pond first.', 'A tadpole grows into a frog.'),
    T('What comes after the caterpillar in a butterfly\'s life cycle?', ['pupa (chrysalis)', 'egg', 'tadpole', 'adult frog'], 'It wraps up and changes.', 'The caterpillar becomes a pupa, then a butterfly.')], MT);
Q('science', 3, 's3-lifecycle', 'What is the first stage in a frog\'s life cycle?', ['egg', 'tadpole', 'froglet', 'adult frog'], 'Most life cycles start the same way.', 'A frog\'s life cycle starts with an egg.');
Q('science', 3, 's3-lifecycle', 'The big change from caterpillar to butterfly is called…', ['metamorphosis', 'evaporation', 'hibernation', 'condensation'], 'A long word meaning change of shape.', 'This change is called metamorphosis.');
Q('science', 3, 's3-lifecycle', 'Which of these is NOT a living thing with a life cycle?', ['a rock', 'a frog', 'a butterfly', 'a chicken'], 'Does it grow and have young?', 'A rock does not grow or have young, so it has no life cycle.');

L('s4-friction', 'science', 4, 'Friction: the force that slows things', 'AC v9 Year 4 Science: Physical sciences (forces, including friction)', [
  { t: '<b>Friction</b> is a force that happens when two surfaces rub. It works <b>against</b> movement and slows things down.', vis: big('➡️ push · ⬅️ friction') },
  { t: '<b>Rough</b> surfaces like carpet or gravel make more friction. <b>Smooth</b> surfaces like ice make less.', vis: table([['Surface', 'Friction'], ['ice', 'low'], ['wooden floor', 'medium'], ['carpet', 'high']]) },
  { t: 'Friction is useful: it helps shoes grip and brakes stop a bike. Rubbing your hands together makes them <b>warm</b>: friction makes heat.', vis: big('👟 grip · 🚲 brakes · 🙌 warm') },
], [T('Which surface has the least friction?', ['ice', 'carpet', 'gravel', 'sandpaper'], 'You slide easily on it.', 'Ice is smooth, so it has very little friction.'),
    T('What does friction do to a moving object?', ['slows it down', 'speeds it up', 'makes it float', 'nothing'], 'It works against movement.', 'Friction acts against movement and slows things down.')], MT);
Q('science', 4, 's4-friction', 'Why do rubbing your hands together make them warm?', ['Friction makes heat.', 'Your hands are magnets.', 'Gravity pulls them.', 'Air is hot.'], 'Rubbing surfaces…', 'Friction between your hands turns movement into heat.');
Q('science', 4, 's4-friction', 'Why do bike brakes work?', ['They use friction to slow the wheel.', 'They push the bike faster.', 'They make the bike lighter.', 'They use magnets.'], 'They rub against the wheel.', 'Brake pads rub on the wheel, and friction slows it.');
Q('science', 4, 's4-friction', 'Which shoes would grip best on a steep rocky slope?', ['shoes with rough, bumpy soles', 'smooth plastic soles', 'socks only', 'ice skates'], 'More friction means more grip.', 'Rough soles make more friction, so they grip better.');

L('s5-sound', 'science', 5, 'Sound: making vibrations', 'AC v9 Year 5 Science: Physical sciences (energy, including sound)', [
  { t: 'Sound is made when something <b>vibrates</b> (shakes quickly back and forth). Touch your throat while you hum and feel it buzz!', vis: big('〰️ vibration ➜ 🔊') },
  { t: 'Sound travels through solids, liquids and gases. It <b>cannot</b> travel through empty space, because there is nothing to vibrate.', vis: table([['Through', 'Sound?'], ['air', 'yes'], ['water', 'yes'], ['wood', 'yes'], ['empty space', 'no']]) },
  { t: '<b>Pitch</b> is how high or low a sound is. Fast vibrations make high sounds. Slow vibrations make low sounds.', vis: big('🐭 high · 🐘 low') },
], [T('What makes a sound?', ['something vibrating', 'something glowing', 'something melting', 'a shadow'], 'Feel your throat when you hum.', 'All sounds are made by vibrations.'),
    T('Can sound travel through empty space?', ['No, there is nothing to vibrate.', 'Yes, very fast.', 'Yes, but only at night.', 'Only on the Moon.'], 'Sound needs something to travel through.', 'Sound needs a material to travel through, so it can\'t cross empty space.')], MT);
Q('science', 5, 's5-sound', 'Fast vibrations make a sound that is…', ['high-pitched', 'low-pitched', 'silent', 'always loud'], 'Think of a mouse squeak.', 'Fast vibrations make high-pitched sounds.');
Q('science', 5, 's5-sound', 'Astronauts on a spacewalk talk to each other by radio. Why?', ['Sound can\'t travel through empty space.', 'Their voices are too quiet.', 'Radios are more fun.', 'Space is too noisy.'], 'What is between them?', 'Sound needs a material to travel through, so astronauts use radio, which can cross space.');
Q('science', 5, 's5-sound', 'Can sound travel through water?', ['yes', 'no', 'only salt water', 'only frozen water'], 'Whales sing to each other.', 'Sound travels through liquids like water.');

L('s6-heatmove', 'science', 6, 'How heat moves', 'AC v9 Year 6 Science: Physical sciences (energy transfer)', [
  { t: 'Heat always moves from <b>hotter</b> things to <b>cooler</b> things. A hot drink cools down; an ice block warms up.', vis: big('🔥 ➜ ❄️') },
  { t: '<b>Conduction</b>: heat moves through touching solids, like a metal spoon in hot soup. <b>Convection</b>: hot liquids and gases rise and cooler ones sink, making currents.', vis: table([['Way', 'Example'], ['conduction', 'metal spoon gets hot'], ['convection', 'warm air rises from a heater'], ['radiation', 'warmth from the Sun']]) },
  { t: '<b>Radiation</b>: heat can travel as rays, even through empty space. That is how the Sun warms Earth (and Venus!).', vis: big('☀️ 〰️〰️ ➜ 🌍') },
], [T('Which way does heat move?', ['from hotter to cooler things', 'from cooler to hotter things', 'only upwards', 'it never moves'], 'Your hot drink cools down.', 'Heat flows from hotter things to cooler things.'),
    T('How does the Sun\'s heat reach Earth across empty space?', ['radiation', 'conduction', 'convection', 'friction'], 'It travels as rays.', 'Radiation can travel through empty space.')], MT);
Q('science', 6, 's6-heatmove', 'A metal spoon in hot soup gets hot. This is…', ['conduction', 'convection', 'radiation', 'evaporation'], 'Heat moving through a touching solid.', 'Heat moves through the solid spoon by conduction.');
Q('science', 6, 's6-heatmove', 'Hot air rising from a heater is an example of…', ['convection', 'conduction', 'radiation', 'condensation'], 'Warm gases rise.', 'Warm air rising and cool air sinking is convection.');
Q('science', 6, 's6-heatmove', 'Which material is best for a saucepan handle, to stop heat reaching your hand?', ['wood or plastic', 'copper', 'iron', 'aluminium'], 'You want a poor conductor.', 'Wood and plastic are poor conductors of heat, so handles stay cool.');

L('s7-foodweb', 'science', 7, 'Food webs and human impact', 'AC v9 Year 7 Science: Biological sciences (food webs and human activity)', [
  { t: 'A <b>food web</b> shows many food chains joined together. Arrows point from the food to the eater, showing where energy goes.', vis: chain(['🌿 grass', '🦘 kangaroo', '🐕 dingo']) },
  { t: '<b>Producers</b> (plants) make their own food from sunlight. <b>Consumers</b> eat other living things. <b>Decomposers</b> (fungi, bacteria) break down dead things.', vis: table([['Role', 'Example'], ['producer', 'gum tree'], ['consumer', 'koala'], ['decomposer', 'fungi']]) },
  { t: 'Changing one part of a web affects others. Introduced animals like cane toads and foxes have harmed many Australian native animals.', vis: big('🐸 cane toads ➜ ⚠️ native predators') },
], [T('In a food web, arrows point…', ['from the food to the eater', 'from the eater to the food', 'up to the Sun', 'anywhere'], 'They show where energy goes.', 'Arrows point from the food to the animal that eats it.'),
    T('What role do fungi play?', ['decomposer', 'producer', 'top predator', 'herbivore'], 'They break down dead things.', 'Fungi are decomposers.')], MT);
Q('science', 7, 's7-foodweb', 'Which living thing is a producer?', ['a gum tree', 'a koala', 'a dingo', 'a mushroom'], 'It makes its own food from sunlight.', 'Plants are producers.');
Q('science', 7, 's7-foodweb', 'Cane toads were brought to Queensland in 1935. Why have they harmed native animals?', ['They are poisonous, so animals that eat them can die.', 'They eat all the gum trees.', 'They make the air hot.', 'They are friendly to everyone.'], 'Think about what happens to predators.', 'Cane toads are poisonous, and many native predators that eat them die.');
Q('science', 7, 's7-foodweb', 'If all the grass in a food web disappeared, what would happen to the kangaroos?', ['They would have less food and their numbers would drop.', 'Nothing.', 'They would grow bigger.', 'They would become producers.'], 'Kangaroos eat grass.', 'Without grass, kangaroos lose their food, so fewer survive.');

/* ======================= LAVA PLAINS ROVER: ENGLISH (grammar and words) ======================= */
L('e3-prep', 'english', 3, 'Prepositions: where and when', 'AC v9 Year 3 English: Language (prepositions)', [
  { t: 'A <b>preposition</b> shows where something is, or when something happens: in, on, under, behind, between, before, after.', vis: big('🚙 <b>under</b> the cloud · <b>after</b> lunch') },
  { t: 'The rover is <b>beside</b> the volcano. The balloon floats <b>above</b> the clouds. We leave <b>at</b> noon.', vis: table([['Where', 'When'], ['in, on, under, above', 'before, after, during'], ['beside, between, behind', 'at, until, since']]) },
  { t: 'A preposition usually comes before a noun group: <b>over</b> the hill, <b>through</b> the crater.', vis: big('<b>through</b> the crater') },
], [T('Which word is a preposition? "The probe landed on the rocks."', ['on', 'probe', 'landed', 'rocks'], 'Which word tells you where?', '"On" tells us where the probe landed.'),
    T('Choose the best preposition: "We waited ___ the storm ended."', ['until', 'under', 'between', 'beside'], 'It is about time, not place.', '"Until" tells us when the waiting stopped.')], LR);
Q('english', 3, 'e3-prep', 'Which word is a preposition? "The cat hid behind the couch."', ['behind', 'cat', 'hid', 'couch'], 'Where did it hide?', '"Behind" tells us where the cat hid.');
Q('english', 3, 'e3-prep', 'Choose the right word: "The balloon floats ___ the clouds."', ['above', 'quickly', 'happy', 'balloon'], 'Where is it?', '"Above" is a preposition showing where the balloon is.');
Q('english', 3, 'e3-prep', 'Which sentence uses a preposition of time?', ['We play after school.', 'We play in the park.', 'The ball is under the bed.', 'The dog is beside me.'], 'Look for when, not where.', '"After" tells us when, so it is a preposition of time.');

L('e4-noungroup', 'english', 4, 'Noun groups', 'AC v9 Year 4 English: Language (expanded noun groups)', [
  { t: 'A <b>noun group</b> is a noun plus the words that tell us more about it.', vis: big('a rover ➜ <b>a dusty orange rover</b>') },
  { t: 'Noun groups can have a <b>pointer</b> (a, the, those), <b>describers</b> (adjectives) and a <b>noun</b>. Sometimes extra detail comes after the noun.', vis: table([['Pointer', 'Describers', 'Noun', 'More detail'], ['the', 'huge, glowing', 'volcano', 'on the horizon']]) },
  { t: 'Good writers use noun groups to paint a clear picture without lots of extra sentences.', vis: big('"the old silver lander with three legs"') },
], [T('What is the noun in "the huge glowing volcano"?', ['volcano', 'huge', 'the', 'glowing'], 'The thing being described.', 'Volcano is the noun; the other words describe it.'),
    T('Which is the best noun group to describe a cloud?', ['a thick yellow cloud', 'a cloud', 'cloud', 'the'], 'Which paints the clearest picture?', '"A thick yellow cloud" tells us the most.')], LR);
Q('english', 4, 'e4-noungroup', 'Which words are the describers in "two tiny brown frogs"?', ['tiny brown', 'two frogs', 'frogs', 'two'], 'Describers are adjectives.', '"Tiny" and "brown" describe the frogs.');
Q('english', 4, 'e4-noungroup', 'What is the noun in "the tall gum tree by the river"?', ['tree', 'tall', 'river', 'by'], 'Which thing is the main one being described?', 'The main noun is "tree". "By the river" adds more detail about it.');
Q('english', 4, 'e4-noungroup', 'Which is an expanded noun group?', ['a bright red rocket on the pad', 'rocket', 'it flew', 'very quickly'], 'It has a noun plus describing words.', '"A bright red rocket on the pad" is a noun with describers and extra detail.');

L('e5-modal', 'english', 5, 'Modal verbs: how sure are we?', 'AC v9 Year 5 English: Language (modality)', [
  { t: '<b>Modal verbs</b> show how certain or how necessary something is: must, should, will, can, could, might, may.', vis: big('<b>must</b> ➜ <b>should</b> ➜ <b>might</b>') },
  { t: '<b>High</b> modality sounds certain or strong: must, will. <b>Low</b> modality sounds unsure or gentle: might, could, may.', vis: table([['High', 'Medium', 'Low'], ['must, will', 'should, would', 'might, could, may']]) },
  { t: 'Rules use high modality: "You <b>must</b> wear a heat suit." Guesses use low modality: "It <b>might</b> rain acid."', vis: big('"must" = no choice') },
], [T('Which modal verb shows the highest certainty?', ['must', 'might', 'could', 'may'], 'No choice about it.', '"Must" is high modality.'),
    T('"The rover might reach the volcano today." How sure is the writer?', ['not very sure', 'completely certain', 'it is a rule', 'it already happened'], '"Might" is low modality.', '"Might" shows the writer is not very sure.')], LR);
Q('english', 5, 'e5-modal', 'Which word makes this a strong rule? "Visitors ___ stay behind the yellow line."', ['must', 'might', 'could', 'may'], 'A rule leaves no choice.', '"Must" is high modality, so it sounds like a rule.');
Q('english', 5, 'e5-modal', 'Which sentence has low modality?', ['It could be a meteor.', 'It is a meteor.', 'It must be a meteor.', 'It will be a meteor.'], 'Which sounds unsure?', '"Could" shows low certainty.');
Q('english', 5, 'e5-modal', 'Which word is a modal verb?', ['should', 'quickly', 'volcano', 'hot'], 'It helps another verb.', '"Should" is a modal verb.');

L('e6-connect', 'english', 6, 'Text connectives', 'AC v9 Year 6 English: Language (cohesion and text connectives)', [
  { t: '<b>Text connectives</b> link ideas between sentences and paragraphs. They help a reader follow your thinking.', vis: big('first · however · therefore · finally') },
  { t: 'Different connectives do different jobs.', vis: table([['Job', 'Connectives'], ['add an idea', 'also, in addition, furthermore'], ['contrast', 'however, on the other hand'], ['cause and effect', 'therefore, as a result'], ['order', 'firstly, next, finally']]) },
  { t: '"Venus is the second planet from the Sun. <b>However</b>, it is hotter than Mercury." "However" shows a surprise or contrast.', vis: big('<b>However</b> = contrast') },
], [T('Which connective shows a result?', ['therefore', 'however', 'firstly', 'also'], 'Because of this…', '"Therefore" introduces a result.'),
    T('Which connective shows contrast?', ['however', 'furthermore', 'next', 'as a result'], 'It shows something different or surprising.', '"However" shows contrast.')], LR);
Q('english', 6, 'e6-connect', 'Choose the best connective: "The probe was built to be tough. ___, it only lasted 23 minutes."', ['However', 'Furthermore', 'Firstly', 'Also'], 'The second idea is a surprise.', '"However" shows that the second idea contrasts with the first.');
Q('english', 6, 'e6-connect', 'Which connective adds another idea?', ['in addition', 'however', 'as a result', 'finally'], 'It means "also".', '"In addition" adds another idea.');
Q('english', 6, 'e6-connect', 'Choose the best connective: "The air on Venus traps heat. ___, the surface is extremely hot."', ['As a result', 'However', 'Firstly', 'On the other hand'], 'The second sentence is caused by the first.', '"As a result" shows cause and effect.');

L('e7-nominal', 'english', 7, 'Nominalisation', 'AC v9 Year 7 English: Language (nominalisation in formal texts)', [
  { t: '<b>Nominalisation</b> turns a verb or adjective into a noun. It makes writing sound more formal and lets you pack in more information.', vis: big('explore ➜ <b>exploration</b>') },
  { t: 'Examples: decide ➜ decision, erupt ➜ eruption, hot ➜ heat, discover ➜ discovery, able ➜ ability.', vis: table([['Verb / adjective', 'Noun'], ['erupt', 'eruption'], ['discover', 'discovery'], ['able', 'ability']]) },
  { t: '"The volcano erupted and the rocks got hot" ➜ "The <b>eruption</b> raised the rocks\' <b>temperature</b>." Scientific and formal writing uses lots of nominalisation.', vis: big('verbs ➜ nouns = formal') },
], [T('What is the nominalised form of "discover"?', ['discovery', 'discovering', 'discovered', 'discovers'], 'Turn it into a noun.', '"Discovery" is the noun form.'),
    T('Why do writers use nominalisation?', ['to sound formal and pack in information', 'to make stories funnier', 'to use fewer nouns', 'to write in the future tense'], 'Think of science reports.', 'Nominalisation makes writing more formal and compact.')], LR);
Q('english', 7, 'e7-nominal', 'Which word is a nominalisation of "explore"?', ['exploration', 'explored', 'exploring', 'explorer\'s'], 'It names the action as a thing.', '"Exploration" is the noun formed from "explore".');
Q('english', 7, 'e7-nominal', 'Which sentence uses nominalisation?', ['The eruption of Maat Mons was studied.', 'Maat Mons erupted.', 'The volcano is erupting now.', 'It will erupt.'], 'Look for an action turned into a noun.', '"Eruption" is a nominalisation of "erupt".');
Q('english', 7, 'e7-nominal', 'What is the noun form of "decide"?', ['decision', 'decided', 'deciding', 'decisive'], 'It ends in -sion.', 'The noun form of "decide" is "decision".');

/* ======================= LAVA PLAINS ROVER: ENGLISH (reading) ======================= */
const VP3 = 'Monday. Today our class went to the planetarium. First, we sat in big soft chairs that leaned back. Then the lights went out and the whole ceiling filled with stars! The guide showed us Venus. She said it is the brightest planet in our sky. After that, we ate lunch on the grass outside. Mia dropped her sandwich and a magpie grabbed it. Everyone laughed, even Mia. It was the best excursion ever.';
L('e3-recount', 'english', 3, 'Reading a recount', 'AC v9 Year 3 English: Literacy (reading and understanding recounts)', [
  { t: 'A <b>recount</b> tells what happened, in the order it happened. Diaries and excursion reports are recounts.', vis: big('📔 what happened') },
  { t: 'Recounts often say <b>when</b> and <b>where</b> at the start, use <b>past tense</b> verbs, and use time words like first, then, after that.', vis: chain(['first', 'then', 'after that', 'finally']) },
  { t: 'Many recounts finish with how the writer felt.', vis: big('"It was the best excursion ever."') },
], [T('Where did the class go?', ['the planetarium', 'the beach', 'the zoo', 'the library'], 'Read the second sentence.', 'The recount says they went to the planetarium.', { psg: VP3, noSpeak: true }),
    T('What happened to Mia\'s sandwich?', ['A magpie grabbed it.', 'She shared it.', 'It fell in a pond.', 'The guide ate it.'], 'Look near the end.', 'A magpie grabbed it after she dropped it.', { psg: VP3, noSpeak: true })], LR);
Q('english', 3, 'e3-recount', 'What did the class do first?', ['sat in big soft chairs', 'ate lunch', 'looked at Venus', 'fed a magpie'], 'Find the word "First".', 'The recount says "First, we sat in big soft chairs".', { psg: VP3, noSpeak: true });
Q('english', 3, 'e3-recount', 'What did the guide say about Venus?', ['It is the brightest planet in our sky.', 'It is the biggest planet.', 'It has rings.', 'It is cold.'], 'Find the sentence about Venus.', 'The guide said Venus is the brightest planet in our sky.', { psg: VP3, noSpeak: true });
Q('english', 3, 'e3-recount', 'How did the writer feel about the day?', ['It was the best excursion ever.', 'It was boring.', 'They were scared.', 'They wanted to go home.'], 'Read the last sentence.', 'The last sentence says it was the best excursion ever.', { psg: VP3, noSpeak: true });

const VP4 = 'Evening Star\nShining low in the twilight glow,\nbrighter than all the stars I know,\nyou wink at me as the daylight dies,\na silver lamp in the purple skies.\nAt dawn you\'re back, a morning friend,\nwaiting where the night will end.';
L('e4-poem', 'english', 4, 'Reading poems: rhyme and imagery', 'AC v9 Year 4 English: Literature (poetry, rhyme and imagery)', [
  { t: 'Poems often use <b>rhyme</b>: words that end with the same sound, like glow and know.', vis: big('gl<b>ow</b> · kn<b>ow</b>') },
  { t: 'Poets use <b>imagery</b>: words that help you picture something. "A silver lamp in the purple skies" helps you see the planet.', vis: big('🪔 silver lamp') },
  { t: '<b>Personification</b> gives a non-living thing human actions. "You wink at me" makes the star seem alive.', vis: big('😉 the planet winks') },
], [T('Which word rhymes with "glow" in the poem?', ['know', 'stars', 'twilight', 'brighter'], 'Look at the end of line 2.', '"Glow" and "know" rhyme.', { psg: VP4, noSpeak: true }),
    T('"You wink at me" is an example of…', ['personification', 'a fact', 'a question', 'a rhyme'], 'Can a planet really wink?', 'Giving the planet a human action is personification.', { psg: VP4, noSpeak: true })], LR);
Q('english', 4, 'e4-poem', 'What does the poet compare the evening star to?', ['a silver lamp', 'a golden coin', 'a candle on a cake', 'a firefly'], 'Look at line 4.', 'The poem calls it "a silver lamp in the purple skies".', { psg: VP4, noSpeak: true });
Q('english', 4, 'e4-poem', 'When does the star come back?', ['at dawn', 'at lunchtime', 'in winter only', 'never'], 'Look at the second-last line.', '"At dawn you\'re back, a morning friend."', { psg: VP4, noSpeak: true });
Q('english', 4, 'e4-poem', 'Which planet is the poem most likely about?', ['Venus', 'Jupiter', 'Neptune', 'Saturn'], 'The evening star and the morning star are the same planet.', 'Venus is known as both the evening star and the morning star.', { psg: VP4, noSpeak: true });

const VP5 = 'Text A (a travel brochure): Visit Cloud Base! Float in comfort high above Venus, where the air is pleasantly warm and the views are breathtaking. Book now for the trip of a lifetime!\n\nText B (a science report): Cloud Base would float about 50 km above the surface of Venus. At that height, the temperature and pressure are similar to Earth\'s. However, the clouds contain sulfuric acid, so the base would need acid-proof materials.';
L('e5-compare', 'english', 5, 'Comparing two texts', 'AC v9 Year 5 English: Literacy (compare texts and their purposes)', [
  { t: 'Two texts can be about the <b>same topic</b> but have different <b>purposes</b>. One might persuade, another might inform.', vis: big('📰 inform · 📢 persuade') },
  { t: 'Persuasive texts use exciting, emotive words (breathtaking, trip of a lifetime) and commands (Book now!). Informative texts use facts and numbers.', vis: table([['Persuasive', 'Informative'], ['emotive words', 'facts and figures'], ['commands', 'calm statements'], ['may leave out problems', 'includes problems too']]) },
  { t: 'Ask: what does each text <b>leave out</b>? That tells you a lot about its purpose.', vis: big('🔍 what\'s missing?') },
], [T('What is the purpose of Text A?', ['to persuade people to visit', 'to explain how clouds form', 'to tell a scary story', 'to give instructions for building a base'], 'Look at "Book now!"', 'Text A is a brochure trying to persuade people to visit.', { psg: VP5, noSpeak: true }),
    T('Which important fact does Text A leave out?', ['The clouds contain sulfuric acid.', 'The views are nice.', 'The base floats.', 'It is above Venus.'], 'Compare with Text B.', 'Text A doesn\'t mention the acid clouds, which Text B does.', { psg: VP5, noSpeak: true })], LR);
Q('english', 5, 'e5-compare', 'How high would Cloud Base float, according to Text B?', ['about 50 km', 'about 5 km', 'about 500 km', 'on the ground'], 'Find the number in Text B.', 'Text B says about 50 km above the surface.', { psg: VP5, noSpeak: true });
Q('english', 5, 'e5-compare', 'Which word in Text A is an emotive (feeling) word?', ['breathtaking', 'above', 'Venus', 'air'], 'It tries to make you excited.', '"Breathtaking" is an emotive word.', { psg: VP5, noSpeak: true });
Q('english', 5, 'e5-compare', 'Which text would be more useful for an engineer designing the base?', ['Text B, because it gives facts and problems', 'Text A, because it is exciting', 'neither', 'Text A, because it says "Book now"'], 'Engineers need facts.', 'Text B gives facts, including the acid problem, which an engineer needs.', { psg: VP5, noSpeak: true });

const VP6 = 'How a volcano erupts. Deep underground, rock gets so hot that it melts into magma. Because magma is lighter than the solid rock around it, it slowly rises. It collects in a magma chamber under the volcano. As more magma gathers, the pressure builds up, a bit like shaking a bottle of fizzy drink. When the pressure becomes too great, the magma bursts out through cracks and vents. Once it reaches the surface, it is called lava. As the lava cools, it hardens into new rock, and over many eruptions the volcano grows taller.';
L('e6-explain', 'english', 6, 'Reading explanations', 'AC v9 Year 6 English: Literacy (explanation texts and cause and effect)', [
  { t: 'An <b>explanation</b> tells how or why something happens. It has a title, a step-by-step sequence, and lots of cause-and-effect.', vis: chain(['cause', 'effect', 'next effect']) },
  { t: 'Look for linking words: because, so, as a result, when, once.', vis: big('<b>because</b> · <b>when</b> · <b>as</b>') },
  { t: 'Explanations often use technical words and comparisons to help you understand ("like shaking a bottle of fizzy drink").', vis: big('🥤 = pressure') },
], [T('Why does magma rise?', ['It is lighter than the solid rock around it.', 'The wind pulls it up.', 'It is cold.', 'People pump it.'], 'Find "Because".', 'The text says magma rises because it is lighter than the rock around it.', { psg: VP6, noSpeak: true }),
    T('What is magma called once it reaches the surface?', ['lava', 'ash', 'steam', 'crystal'], 'Near the end.', 'Once magma reaches the surface it is called lava.', { psg: VP6, noSpeak: true })], LR);
Q('english', 6, 'e6-explain', 'What causes the magma to burst out?', ['the pressure becoming too great', 'rain', 'an earthquake far away', 'the lava cooling'], 'Find "When the pressure…".', 'When the pressure becomes too great, the magma bursts out.', { psg: VP6, noSpeak: true });
Q('english', 6, 'e6-explain', 'Why does the writer mention a bottle of fizzy drink?', ['to compare it with pressure building up', 'to tell you to drink water', 'because volcanoes are sweet', 'to start a new topic'], 'It is a comparison.', 'The comparison helps you understand how pressure builds.', { psg: VP6, noSpeak: true });
Q('english', 6, 'e6-explain', 'How does a volcano grow taller?', ['Lava cools into new rock over many eruptions.', 'It is pushed up by the wind.', 'Magma chambers float.', 'People build it.'], 'Read the last sentence.', 'Lava hardens into new rock, and over many eruptions the volcano grows.', { psg: VP6, noSpeak: true });

const VP7 = 'Letter to the editor. Sending robots to Venus is a total waste of money. Every probe ever sent to the surface was destroyed within hours. Meanwhile, our town still doesn\'t have a decent skate park. Scientists say Venus can teach us about climate change on Earth, but surely we already know enough. Spend the money where it matters: here at home. — A. Ratepayer';
L('e7-bias', 'english', 7, 'Spotting bias', 'AC v9 Year 7 English: Literacy (analyse how texts present viewpoints)', [
  { t: '<b>Bias</b> means presenting only one side, or making one side look better than it is.', vis: big('⚖️ ➜ tipped to one side') },
  { t: 'Clues: strong opinion words (total waste, surely), only one side\'s evidence, and dismissing the other side without reasons.', vis: table([['Biased', 'Balanced'], ['"a total waste"', '"costly, but useful because…"'], ['ignores other views', 'considers other views']]) },
  { t: 'A biased text can still contain true facts. Your job is to notice what is chosen, what is left out, and how words are used.', vis: big('🔍 chosen · missing · loaded words') },
], [T('Which phrase shows the writer\'s bias?', ['a total waste of money', 'sent to the surface', 'our town', 'here at home'], 'Look for a loaded opinion.', '"A total waste of money" is a strong, one-sided opinion.', { psg: VP7, noSpeak: true }),
    T('How does the writer treat the scientists\' view?', ['dismisses it without giving reasons', 'explains it carefully', 'agrees with it', 'tests it with an experiment'], 'Find "surely".', 'The writer just says "surely we already know enough" without evidence.', { psg: VP7, noSpeak: true })], LR);
Q('english', 7, 'e7-bias', 'What is the writer\'s main viewpoint?', ['Money should be spent at home, not on Venus robots.', 'Venus probes are great value.', 'Skate parks are dangerous.', 'Scientists should study Venus more.'], 'Read the last sentences.', 'The writer argues the money should be spent at home instead.', { psg: VP7, noSpeak: true });
Q('english', 7, 'e7-bias', 'Which statement in the letter is a fact that could be checked?', ['Every probe sent to the surface was destroyed within hours.', 'It is a total waste of money.', 'Surely we already know enough.', 'Spend the money where it matters.'], 'Facts can be proved true or false.', 'Whether probes lasted only hours can be checked with records.', { psg: VP7, noSpeak: true });
Q('english', 7, 'e7-bias', 'What would make this letter more balanced?', ['including the benefits scientists describe, with evidence', 'using more exclamation marks', 'adding more insults', 'removing all facts'], 'Balanced texts consider both sides.', 'Including the other side\'s evidence makes a text more balanced.', { psg: VP7, noSpeak: true });

/* ======================= LANDER TRAIL: HASS ======================= */
L('h3-symbols', 'hass', 3, 'Australia\'s national symbols', 'AC v9 Year 3 HASS: Civics and citizenship (national symbols)', [
  { t: 'Symbols stand for something bigger. Australia has three official flags: the <b>Australian National Flag</b>, the <b>Australian Aboriginal Flag</b> and the <b>Torres Strait Islander Flag</b>.', vis: big('🇦🇺 · Aboriginal Flag · Torres Strait Islander Flag') },
  { t: 'Australia\'s <b>national colours</b> are green and gold. The <b>floral emblem</b> is the golden wattle.', vis: big('💚💛 · 🌼 golden wattle') },
  { t: 'The <b>Coat of Arms</b> shows a kangaroo and an emu. People say they were chosen partly because neither can easily walk backwards, a symbol of moving forward.', vis: big('🦘 🛡️ 🐦') },
], [T('What are Australia\'s national colours?', ['green and gold', 'red and blue', 'black and white', 'purple and orange'], 'Think of sports uniforms.', 'Australia\'s national colours are green and gold.'),
    T('What is Australia\'s floral emblem?', ['golden wattle', 'red rose', 'tulip', 'sunflower'], 'A yellow, fluffy flower.', 'The golden wattle is Australia\'s floral emblem.')], { ...VN, flag: 'The "can\'t walk backwards" reason for the Coat of Arms animals is a popular explanation, not an official one. Worded as "people say".' });
Q('hass', 3, 'h3-symbols', 'Which two animals are on Australia\'s Coat of Arms?', ['kangaroo and emu', 'koala and wombat', 'platypus and echidna', 'dingo and kookaburra'], 'Look at the third card.', 'The Coat of Arms shows a kangaroo and an emu.');
Q('hass', 3, 'h3-symbols', 'How many official flags does Australia have?', ['3', '1', '2', '6'], 'Count the flags on the first card.', 'Australia has three official flags.');
Q('hass', 3, 'h3-symbols', 'What is Australia\'s national anthem called?', ['Advance Australia Fair', 'Waltzing Matilda', 'Down Under', 'Home Among the Gum Trees'], 'It starts "Australians all let us rejoice".', 'The national anthem is "Advance Australia Fair".');

L('h4-country', 'hass', 4, 'First Nations Australians and Country', 'AC v9 Year 4 HASS: History and geography (First Nations Australians\' connection to Country/Place)', [
  { t: 'Aboriginal and Torres Strait Islander Peoples have lived in Australia for <b>more than 60,000 years</b>. They are the world\'s oldest continuing cultures.', vis: big('60,000+ years') },
  { t: 'Before 1788 there were <b>more than 250</b> different First Nations languages in Australia. Many are still spoken and some are being brought back.', vis: big('🗣️ 250+ languages') },
  { t: '<b>Country</b> means more than land. It includes the land, water, sky, plants, animals, stories and the responsibility to care for them.', vis: big('🌏 land · 💧 water · ✨ sky · 📖 stories') },
], [T('About how long have First Nations Peoples lived in Australia?', ['more than 60,000 years', 'about 200 years', 'about 1,000 years', 'about 100 years'], 'Look at the first card.', 'First Nations Peoples have lived in Australia for more than 60,000 years.'),
    T('In First Nations cultures, "Country" includes…', ['land, water, sky, living things and stories', 'only the roads', 'only cities', 'only the ocean'], 'It means much more than land.', 'Country includes land, water, sky, living things, stories and responsibilities.')], { ...VN, flag: '"More than 60,000 years" and "more than 250 languages" follow common Australian government and AIATSIS wording; some sources say 65,000 years. Check you are happy with this wording.' });
Q('hass', 4, 'h4-country', 'About how many First Nations languages were spoken in Australia before 1788?', ['more than 250', 'about 5', 'just 1', 'about 20'], 'Look at the second card.', 'There were more than 250 First Nations languages.', { flag: 'Common AIATSIS wording; counts vary by source.' });
Q('hass', 4, 'h4-country', 'What does it mean to "care for Country"?', ['to look after the land, water, plants and animals', 'to build more roads', 'to leave rubbish', 'to stay indoors'], 'Country includes all living things.', 'Caring for Country means looking after the land, water and all living things.');
Q('hass', 4, 'h4-country', 'What is an Acknowledgement of Country?', ['showing respect to the Traditional Custodians of the land you are on', 'a type of map', 'a school sports award', 'a weather report'], 'It is often said at the start of assemblies.', 'An Acknowledgement of Country shows respect to the Traditional Custodians.');

L('h5-colonies', 'hass', 5, 'The Australian colonies', 'AC v9 Year 5 HASS: History (the development of British colonies in Australia)', [
  { t: 'After 1788, Britain set up <b>colonies</b> in Australia. A colony is a place ruled by another country.', vis: big('🇬🇧 ➜ colonies') },
  { t: 'By 1859 there were six colonies: New South Wales, Tasmania (first called Van Diemen\'s Land), Western Australia, South Australia, Victoria and Queensland.', vis: table([['Colony', 'Began'], ['New South Wales', '1788'], ['Van Diemen\'s Land (Tasmania)', 'separate colony 1825'], ['Western Australia', '1829'], ['South Australia', '1836'], ['Victoria', 'separated from NSW 1851'], ['Queensland', 'separated from NSW 1859']]) },
  { t: 'Colonisation had a terrible impact on First Nations Peoples, who lost land, lives and the freedom to live on Country.', vis: big('⚖️ two sides of the story') },
], [T('How many colonies were there by 1859?', ['6', '3', '8', '1'], 'Count the table.', 'There were six colonies.'),
    T('What was Tasmania first called?', ['Van Diemen\'s Land', 'New Holland', 'Botany Bay', 'Port Phillip'], 'Look at the table.', 'Tasmania was first called Van Diemen\'s Land.')], VN);
Q('hass', 5, 'h5-colonies', 'Which colony was the first, in 1788?', ['New South Wales', 'Queensland', 'Victoria', 'Western Australia'], 'Where the First Fleet arrived.', 'New South Wales was the first colony, in 1788.');
Q('hass', 5, 'h5-colonies', 'Queensland separated from which colony in 1859?', ['New South Wales', 'Victoria', 'South Australia', 'Tasmania'], 'Look at the table.', 'Queensland separated from New South Wales in 1859.');
Q('hass', 5, 'h5-colonies', 'What is a colony?', ['a place ruled by another country', 'a big city', 'a type of ship', 'a gold mine'], 'Look at the first card.', 'A colony is a place ruled by another country.');

L('h6-vote', 'hass', 6, 'Voting and democracy in Australia', 'AC v9 Year 6 HASS: Civics and citizenship (Australia\'s democracy and voting)', [
  { t: 'In a <b>democracy</b>, citizens choose their leaders by voting. Australian citizens aged <b>18 and over</b> must enrol and vote in federal elections.', vis: big('🗳️ 18+') },
  { t: 'Voting is <b>compulsory</b> in Australian federal elections, and has been since 1924. Australia was one of the first countries to make it compulsory.', vis: big('compulsory since 1924') },
  { t: 'Not everyone always had the vote. South Australian women won the vote in 1894. First Nations Australians gained the right to vote in all federal elections in 1962.', vis: table([['Year', 'Event'], ['1894', 'South Australian women win the vote'], ['1902', 'most women can vote federally'], ['1962', 'all First Nations Australians can vote federally']]) },
], [T('At what age do Australian citizens have to enrol to vote?', ['18', '16', '21', '12'], 'Look at the first card.', 'Citizens must enrol and vote from age 18.'),
    T('Since when has voting been compulsory in federal elections?', ['1924', '1788', '2000', '1962'], 'Look at the second card.', 'Voting has been compulsory in federal elections since 1924.')], { ...VN, flag: '1902: the Commonwealth Franchise Act gave most women the federal vote but excluded most Aboriginal people. Worded "most women". Check you are happy with this simplification.' });
Q('hass', 6, 'h6-vote', 'In what year did all First Nations Australians gain the right to vote in federal elections?', ['1962', '1901', '1924', '1788'], 'Look at the table.', 'All First Nations Australians gained the federal vote in 1962.');
Q('hass', 6, 'h6-vote', 'Which colony gave women the vote in 1894?', ['South Australia', 'Victoria', 'Queensland', 'Tasmania'], 'Look at the table.', 'South Australian women won the vote in 1894.');
Q('hass', 6, 'h6-vote', 'What is a democracy?', ['a system where citizens choose leaders by voting', 'a country ruled by one king forever', 'a type of election poster', 'a sports competition'], 'Demo means people.', 'In a democracy, citizens choose their leaders by voting.');

L('h7-rome', 'hass', 7, 'Ancient Rome', 'AC v9 Year 7 HASS: History (the ancient world: Rome)', [
  { t: 'Ancient Rome grew from a small city in Italy into a huge <b>empire</b> around the Mediterranean Sea. Roman legend says Rome was founded in 753 BC.', vis: big('🏛️ Rome · 753 BC (legend)') },
  { t: 'Romans built <b>roads</b>, <b>aqueducts</b> (channels that carried water to cities) and the <b>Colosseum</b>, a giant arena finished around AD 80.', vis: table([['Roman idea', 'What it did'], ['roads', 'moved armies and trade'], ['aqueducts', 'carried fresh water'], ['Latin', 'became the root of many languages']]) },
  { t: 'The Romans named planets after their gods: <b>Venus</b> (love), <b>Mars</b> (war), <b>Mercury</b> (messenger), <b>Jupiter</b> (king of the gods) and <b>Saturn</b>.', vis: chain(['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn']) },
], [T('What was an aqueduct used for?', ['carrying fresh water to cities', 'fighting battles', 'storing grain', 'watching games'], 'Aqua means water.', 'Aqueducts carried fresh water to Roman cities.'),
    T('Venus was the Roman goddess of…', ['love', 'war', 'the sea', 'the harvest'], 'Look at the last card.', 'Venus was the Roman goddess of love.')], { ...VN, flag: '753 BC is the traditional (legendary) founding date of Rome; the Colosseum was finished around AD 80. Both worded with "legend" and "around".' });
Q('hass', 7, 'h7-rome', 'Which language did the ancient Romans speak?', ['Latin', 'English', 'Greek only', 'French'], 'Many English words come from it.', 'The Romans spoke Latin.');
Q('hass', 7, 'h7-rome', 'Which planet is named after the Roman god of war?', ['Mars', 'Venus', 'Mercury', 'Jupiter'], 'It is red like blood.', 'Mars is named after the Roman god of war.');
Q('hass', 7, 'h7-rome', 'Why were Roman roads important?', ['They helped armies and trade move quickly.', 'They were only for decoration.', 'They carried water.', 'They were made of gold.'], 'Look at the table.', 'Roman roads helped armies and traders move across the empire.');

/* ======================= LANDER TRAIL: DIGITAL TECHNOLOGIES ======================= */
L('d3-files', 'digital', 3, 'Files and folders', 'AC v9 Year 3 Digital Technologies: Digital systems (store and organise data)', [
  { t: 'A <b>file</b> holds one piece of work: a story, a photo, a song. A <b>folder</b> holds files, like a drawer holds papers.', vis: big('📁 folder ➜ 📄📄📷') },
  { t: 'Give files clear <b>names</b> so you can find them again: "Venus poster" is better than "untitled 7".', vis: big('✅ venus-poster · ❌ untitled7') },
  { t: 'Folders can go inside folders. A "School" folder could hold "Science" and "Art" folders.', vis: chain(['📁 School', '📁 Science', '📄 Venus poster']) },
], [T('What does a folder hold?', ['files', 'only photos', 'electricity', 'the internet'], 'Like a drawer.', 'Folders hold files.'),
    T('Which is the best file name?', ['volcano-report', 'untitled 7', 'aaaa', 'file'], 'Which tells you what is inside?', '"volcano-report" tells you exactly what the file is.')], VN);
Q('digital', 3, 'd3-files', 'Why should you give files clear names?', ['so you can find them again easily', 'to make them bigger', 'to make the computer faster', 'so nobody can open them'], 'Think about searching later.', 'Clear names help you find files later.');
Q('digital', 3, 'd3-files', 'Where would you put your Venus poster file?', ['in a Science folder', 'in a Music folder', 'in the recycle bin', 'nowhere'], 'Which subject is Venus?', 'A Science folder is a sensible place for it.');
Q('digital', 3, 'd3-files', 'Can a folder hold other folders?', ['Yes', 'No', 'Only on Tuesdays', 'Only if it is empty'], 'School ➜ Science ➜ poster.', 'Folders can hold other folders.');

L('d4-passwords', 'digital', 4, 'Strong passwords', 'AC v9 Year 4 Digital Technologies: Privacy and security', [
  { t: 'A <b>password</b> protects your accounts. A strong password is <b>long</b> and hard to guess.', vis: big('🔐 long + hard to guess') },
  { t: 'A good trick is a <b>passphrase</b>: three or four random words joined together, like "purple-volcano-kettle-jump".', vis: big('purple-volcano-kettle-jump') },
  { t: 'Never use your name, birthday or pet\'s name. Never share your password with friends. Only share with a trusted grown-up.', vis: table([['❌ Weak', '✅ Strong'], ['password', 'purple-volcano-kettle-jump'], ['123456', 'cloud-tiger-lamp-ocean']]) },
], [T('Which password is the strongest?', ['purple-volcano-kettle-jump', 'password', '123456', 'mia2016'], 'Long and hard to guess.', 'A long passphrase of random words is hardest to guess.'),
    T('Who can you share your password with?', ['a trusted grown-up, like a parent', 'your best friend', 'anyone who asks online', 'everyone in your class'], 'Keep it private.', 'Only share passwords with a trusted grown-up.')], VN);
Q('digital', 4, 'd4-passwords', 'Why is your birthday a bad password?', ['Other people might know it or guess it.', 'It is too long.', 'Computers don\'t like numbers.', 'It is too hard to remember.'], 'Who knows your birthday?', 'Birthdays are easy for others to find out or guess.');
Q('digital', 4, 'd4-passwords', 'What is a passphrase?', ['several random words joined together', 'a single short word', 'your name backwards', 'a secret handshake'], 'Look at the second card.', 'A passphrase is a few random words joined together.');
Q('digital', 4, 'd4-passwords', 'A website pop-up asks for your password to win a prize. What should you do?', ['Don\'t type it, and tell a grown-up.', 'Type it in quickly.', 'Send it to a friend first.', 'Type your parent\'s password instead.'], 'Is this safe?', 'Never give your password to pop-ups. Tell a trusted grown-up.');

L('d5-tables', 'digital', 5, 'Organising data in tables', 'AC v9 Year 5 Digital Technologies: Data (acquire, store and organise data)', [
  { t: 'A <b>table</b> organises data into <b>rows</b> (across) and <b>columns</b> (down). Each column holds one kind of data.', vis: table([['Probe', 'Year', 'Lasted'], ['Venera 7', '1970', '23 min'], ['Venera 13', '1982', '127 min']]) },
  { t: 'The top row has <b>headings</b>. Each row below is one <b>record</b> (one thing).', vis: big('headings ➜ records') },
  { t: 'Sorting a column puts the records in order, like shortest to longest time. Spreadsheets can sort with one click.', vis: big('⬆️⬇️ sort') },
], [T('In a table, columns go…', ['down', 'across', 'diagonally', 'in circles'], 'Like the columns holding up a building.', 'Columns run up and down.'),
    T('What does the top row of a table usually hold?', ['headings', 'the biggest number', 'nothing', 'pictures only'], 'It tells you what each column means.', 'The top row holds the headings.')], { ...VN, flag: 'Venera 13 (1982) is recorded as lasting about 127 minutes on the surface; Venera 7 (1970) sent data for about 23 minutes. Check the figures if you use them elsewhere.' });
Q('digital', 5, 'd5-tables', 'In the table, how long did Venera 13 last?', ['127 min', '23 min', '1982 min', '13 min'], 'Find the Venera 13 row.', 'The Venera 13 row says 127 minutes.', { vis: table([['Probe', 'Year', 'Lasted'], ['Venera 7', '1970', '23 min'], ['Venera 13', '1982', '127 min']]), flag: 'Uses the Venera surface times above.' });
Q('digital', 5, 'd5-tables', 'Each row under the headings is called a…', ['record', 'heading', 'column', 'password'], 'One thing\'s information.', 'Each row is one record.');
Q('digital', 5, 'd5-tables', 'You sort a table of probes from the shortest to the longest time. What comes first?', ['the probe with the shortest time', 'the newest probe', 'the probe with the longest name', 'a random probe'], 'Shortest to longest.', 'Sorting smallest first puts the shortest time at the top.');

L('d6-events', 'digital', 6, 'Events: when something happens', 'AC v9 Year 6 Digital Technologies: Algorithms and implementation (user input and events)', [
  { t: 'An <b>event</b> is something that happens which a program reacts to: a tap, a key press, a timer ending.', vis: big('👆 tap ➜ 🚀 launch') },
  { t: 'Programs use <b>event handlers</b>: "WHEN the button is tapped, DO play a sound". The code waits until the event happens.', vis: big('WHEN tapped ➜ DO play sound') },
  { t: 'Games are full of events. In Orbit Academy, "WHEN the joystick moves, DO walk the explorer".', vis: table([['Event', 'Action'], ['tap FIRE', 'shoot a laser'], ['stick moves', 'walk'], ['answer correct', 'add coins']]) },
], [T('Which of these is an event?', ['the user taps a button', 'the number 5', 'a colour', 'a file name'], 'Something that happens.', 'A tap is an event a program can react to.'),
    T('"WHEN the green flag is clicked, DO start the game." What is the event?', ['the green flag is clicked', 'start the game', 'the game', 'DO'], 'The event comes after WHEN.', 'The event is clicking the green flag.')], VN);
Q('digital', 6, 'd6-events', 'What does an event handler do?', ['runs code when an event happens', 'deletes events', 'turns off the computer', 'stores passwords'], 'WHEN… DO…', 'An event handler runs code when its event happens.');
Q('digital', 6, 'd6-events', 'In a game, "WHEN an asteroid is hit, DO add 1 coin." What happens if no asteroid is hit?', ['No coin is added.', 'A coin is added anyway.', 'The game crashes.', 'All coins are lost.'], 'The action only runs when the event happens.', 'The code waits for the event, so no coin is added.');
Q('digital', 6, 'd6-events', 'Which is an example of a timer event?', ['after 60 seconds, end the round', 'tap the screen', 'press the space bar', 'shake the iPad'], 'It is about time passing.', '"After 60 seconds" is a timer event.');

L('d7-validate', 'digital', 7, 'Checking input: validation', 'AC v9 Year 7 Digital Technologies: Algorithms and implementation (validate user input)', [
  { t: '<b>Validation</b> means checking that input makes sense before using it. It stops mistakes and crashes.', vis: big('input ➜ ✅ check ➜ use') },
  { t: 'Types of checks: <b>range</b> (age between 5 and 18), <b>type</b> (must be a number), <b>presence</b> (can\'t be left empty), <b>length</b> (password at least 12 characters).', vis: table([['Check', 'Example'], ['range', 'year level 3 to 7'], ['type', 'age must be a number'], ['presence', 'name can\'t be empty'], ['length', 'at least 12 characters']]) },
  { t: 'An algorithm: IF the input fails a check, THEN show a helpful message and ask again, ELSE carry on.', vis: big('IF bad ➜ ask again · ELSE ➜ continue') },
], [T('A form asks for a year level from 3 to 7. Someone types 12. Which check catches it?', ['range check', 'presence check', 'length check', 'spelling check'], 'Is 12 between 3 and 7?', 'A range check catches numbers outside 3 to 7.'),
    T('What should a program do when input fails validation?', ['show a helpful message and ask again', 'crash', 'delete everything', 'use the input anyway'], 'Be helpful.', 'Good programs explain the problem and ask again.')], VN);
Q('digital', 7, 'd7-validate', 'Which check makes sure a name box isn\'t left empty?', ['presence check', 'range check', 'type check', 'length check'], 'Is something present?', 'A presence check makes sure something was entered.');
Q('digital', 7, 'd7-validate', 'Someone types "ten" into a box that needs a number. Which check catches it?', ['type check', 'range check', 'presence check', 'length check'], 'Is it the right kind of data?', 'A type check makes sure the input is a number.');
Q('digital', 7, 'd7-validate', 'Why do programs validate input?', ['to stop errors from bad data', 'to make the program slower', 'to annoy users', 'to save electricity'], 'Bad data in, bad results out.', 'Validation stops errors caused by bad or missing data.');

/* ======================= CLOUD HOPPER: LANGUAGE (food words) ======================= */
const FOOD = {
  fr: { bread: 'le pain', water: "l'eau", apple: 'la pomme', milk: 'le lait', rice: 'le riz' },
  es: { bread: 'el pan', water: 'el agua', apple: 'la manzana', milk: 'la leche', rice: 'el arroz' },
  de: { bread: 'das Brot', water: 'das Wasser', apple: 'der Apfel', milk: 'die Milch', rice: 'der Reis' },
  zh: { bread: '面包|miànbāo', water: '水|shuǐ', apple: '苹果|píngguǒ', milk: '牛奶|niúnǎi', rice: '米饭|mǐfàn' },
  ja: { bread: 'パン|pan', water: 'みず|mizu', apple: 'りんご|ringo', milk: 'ぎゅうにゅう|gyūnyū', rice: 'ごはん|gohan' },
};
const FFLAG = { es: 'Spanish: "el agua" uses "el" even though agua is a feminine noun (it starts with a stressed a). This is correct, but may surprise learners.', zh: 'Mandarin: 米饭 (mǐfàn) is cooked rice; uncooked rice is 米 (mǐ).', ja: 'Japanese: ごはん (gohan) means cooked rice and also "a meal". Kana and romaji not checked by a native speaker.' };
for (const [lc, D] of Object.entries(FOOD)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]);
  const fl = [LANGDATA[lc].flag, FFLAG[lc]].filter(Boolean).join(' '); const extra = fl ? { flag: fl } : {};
  L(`l-${lc}-7`, 'language', 0, `${name}: food and drink`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Food: bread = ${w('bread')}, apple = ${w('apple')}, rice = ${w('rice')}.`, vis: big('🍞 🍎 🍚') },
    { t: `Drinks: water = ${w('water')}, milk = ${w('milk')}. Up at Cloud Base, everyone needs lots of ${w('water')}!`, vis: big('💧 🥛') },
    { t: 'Try saying the word for each thing you eat and drink at your next meal.', vis: big('🍽️ ➜ 🗣️') },
  ], [T(`What does ${w('apple')} mean?`, ['apple', 'bread', 'milk', 'rice'], 'Look for the 🍎.', `${w('apple')} means apple.`, { lang: lc }),
      T('How do you say "water"?', [w('water'), w('milk'), w('bread'), w('rice')], 'Look for the 💧.', `Water is ${w('water')}.`, { lang: lc })], { lang: lc, shared: true, ...CL, ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-7`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('bread')} mean?`, ['bread', 'apple', 'water', 'milk'], 'Look for the 🍞.', `${w('bread')} means bread.`);
  LQ(`How do you say "milk" in ${name}?`, [w('milk'), w('water'), w('rice'), w('apple')], 'Look for the 🥛.', `Milk is ${w('milk')}.`);
  LQ(`What does ${w('rice')} mean?`, ['rice', 'bread', 'apple', 'water'], 'Look for the 🍚.', `${w('rice')} means rice.`);
  LQ(`How do you say "apple" in ${name}?`, [w('apple'), w('bread'), w('milk'), w('water')], 'Look for the 🍎.', `Apple is ${w('apple')}.`);
}
