// Saturn (Titan Base): Dragonfly Flight, Methane Lake Zipline, Dune Buggy Run and Huygens Trail lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Saturn facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain } from './vis.js';

const DF = { zone: 'dragonfly' }, LK = { zone: 'lake' }, DN = { zone: 'dunes' }, HY = { zone: 'huygens' };

/* ======================= DRAGONFLY FLIGHT: SCIENCE (Saturn and Titan) ======================= */
L('s3-saturn', 'science', 3, 'Saturn and its rings', 'AC v9 Year 3 Science: Earth and space sciences (Earth and other planets)', [
  { t: 'Saturn is the <b>sixth</b> planet from the Sun and the <b>second-biggest</b>. Like Jupiter, it is a gas giant.', vis: chain(['☿', '♀', '🌍', '♂', '♃', '🪐 Saturn']) },
  { t: 'Saturn has beautiful <b>rings</b>. They are made of billions of chunks of <b>ice and rock</b>, from tiny grains to pieces as big as a house.', vis: big('🪐 🧊🪨') },
  { t: 'Jupiter, Uranus and Neptune have rings too, but they are thin and dark. Saturn\'s are the biggest and brightest.', vis: big('💍 brightest rings') },
], [T('What are Saturn\'s rings made of?', ['chunks of ice and rock', 'gold', 'clouds of fire', 'one solid sheet of metal'], 'Look at the second card.', 'The rings are billions of chunks of ice and rock.'),
    T('Which planet is the second-biggest?', ['Saturn', 'Earth', 'Mars', 'Venus'], 'Look at the first card.', 'Saturn is the second-biggest planet, after Jupiter.')], DF);
Q('science', 3, 's3-saturn', 'Which number planet from the Sun is Saturn?', ['sixth', 'third', 'first', 'ninth'], 'Count: Mercury, Venus, Earth, Mars, Jupiter, …', 'Saturn is the sixth planet from the Sun.');
Q('science', 3, 's3-saturn', 'Do other planets have rings?', ['Yes, Jupiter, Uranus and Neptune have thin, dark rings.', 'No, only Saturn.', 'Only Earth.', 'Only Mars.'], 'Look at the last card.', 'All four giant planets have rings, but Saturn\'s are the brightest.');
Q('science', 3, 's3-saturn', 'Where is your base in the Saturn zone?', ['on Titan, Saturn\'s biggest moon', 'on Saturn\'s rings', 'inside Saturn', 'on Earth'], 'Saturn has no ground.', 'The base is on Titan, because Saturn is a gas giant with no ground.');

L('s4-titan', 'science', 4, 'Titan: a moon with weather', 'AC v9 Year 4 Science: Earth and space sciences (the solar system)', [
  { t: 'Titan is Saturn\'s biggest moon. It is the only moon with <b>thick air</b>, mostly nitrogen, like Earth\'s air.', vis: big('🌫️ thick orange haze') },
  { t: 'Titan is about −180 °C. So cold that <b>methane</b>, a gas on Earth, is a <b>liquid</b> there. It forms rain, rivers, lakes and seas.', vis: table([['', 'Earth', 'Titan'], ['rain made of', 'water', 'methane'], ['lakes made of', 'water', 'methane and ethane'], ['temperature', 'mild', 'about −180 °C']]) },
  { t: 'Titan is the only place in the solar system, other than Earth, known to have liquid lakes on its surface.', vis: big('🌍 + 🟠 = liquid lakes') },
], [T('What is Titan\'s rain made of?', ['methane', 'water', 'lava', 'sand'], 'Look at the table.', 'On Titan, it rains liquid methane.'),
    T('What makes Titan special among moons?', ['It has thick air.', 'It is the hottest moon.', 'It has no surface.', 'It is made of gold.'], 'Look at the first card.', 'Titan is the only moon with thick air.')], DF);
Q('science', 4, 's4-titan', 'About how cold is Titan?', ['about −180 °C', 'about 20 °C', 'about 100 °C', 'about 0 °C'], 'Look at the table.', 'Titan is about −180 °C.');
Q('science', 4, 's4-titan', 'Besides Earth, where are there liquid lakes on the surface?', ['Titan', 'Mars', 'the Moon', 'Mercury'], 'Look at the last card.', 'Titan is the only other place known to have surface lakes.');
Q('science', 4, 's4-titan', 'Titan\'s air is mostly…', ['nitrogen', 'oxygen', 'water vapour', 'smoke'], 'Same as most of Earth\'s air.', 'Titan\'s air is mostly nitrogen.');

L('s5-parachute', 'science', 5, 'Air resistance and parachutes', 'AC v9 Year 5 Science: Physical sciences (forces acting on objects)', [
  { t: 'When something falls through air, the air pushes back against it. This force is called <b>air resistance</b> (or drag).', vis: big('⬇️ gravity · ⬆️ air resistance') },
  { t: 'A <b>parachute</b> has a big surface area, so it catches lots of air. More air resistance means a slower, safer fall.', vis: table([['Shape', 'Air resistance', 'Fall'], ['scrunched paper', 'small', 'fast'], ['open parachute', 'large', 'slow']]) },
  { t: 'Titan\'s air is thicker than Earth\'s, so parachutes work very well there. In 2005, the Huygens probe floated down by parachute for over two hours.', vis: big('🪂 2 hours +') },
], [T('What does a parachute increase?', ['air resistance', 'gravity', 'weight', 'speed'], 'Look at the second card.', 'A parachute increases air resistance to slow the fall.'),
    T('Which falls faster?', ['a scrunched-up piece of paper', 'a flat sheet of paper', 'both exactly the same in air', 'neither falls'], 'Less surface area, less air resistance.', 'A scrunched ball has less air resistance, so it falls faster.')], { ...DF, flag: 'Huygens descent lasted about 2 h 28 min (ESA). The lesson says "over two hours".' });
Q('science', 5, 's5-parachute', 'Why do parachutes work so well on Titan?', ['Titan\'s air is thick.', 'Titan has no air.', 'Titan is hot.', 'Titan spins fast.'], 'Look at the last card.', 'Thick air gives lots of air resistance.');
Q('science', 5, 's5-parachute', 'Which force pulls a skydiver down?', ['gravity', 'air resistance', 'magnetism', 'friction with the ground'], 'It pulls everything towards the ground.', 'Gravity pulls the skydiver down.');
Q('science', 5, 's5-parachute', 'Which design would make a toy parachute fall most slowly?', ['a large canopy', 'a tiny canopy', 'no canopy', 'a heavy metal canopy with holes'], 'More area, more air resistance.', 'A larger canopy catches more air.');

L('s6-probes', 'science', 6, 'How space probes work', 'AC v9 Year 6 Science: Science as a human endeavour (how technology helps science)', [
  { t: 'A <b>space probe</b> is a robot spacecraft with no people on board. It carries cameras and instruments to study planets and moons.', vis: big('🛰️ no crew') },
  { t: 'Probes send their data back to Earth as <b>radio waves</b>. Big dish antennas, like the ones at Tidbinbilla near Canberra, listen for them.', vis: big('🛰️ 📡 ➜ 🇦🇺 Canberra') },
  { t: 'Far from the Sun, sunlight is weak, so probes like Cassini used a <b>nuclear power source</b> instead of only solar panels.', vis: table([['Probe', 'Went to'], ['Cassini', 'Saturn (2004–2017)'], ['Juno', 'Jupiter (2016)'], ['Voyager 2', 'Uranus and Neptune']]) },
], [T('How do probes send their data home?', ['as radio waves', 'by post', 'on USB sticks', 'by shouting'], 'Look at the second card.', 'Probes send data back as radio waves.'),
    T('Why did Cassini not rely only on solar panels?', ['Sunlight is weak so far from the Sun.', 'Solar panels are too heavy for space.', 'Saturn is very bright.', 'It had no batteries.'], 'Look at the last card.', 'Far from the Sun, sunlight is too weak for solar panels alone.')], DF);
Q('science', 6, 's6-probes', 'Which Australian site near Canberra helps talk to space probes?', ['Tidbinbilla', 'Uluru', 'the Sydney Opera House', 'Kakadu'], 'Look at the second card.', 'The Canberra Deep Space Communication Complex is at Tidbinbilla.');
Q('science', 6, 's6-probes', 'Which probe studied Saturn from 2004 to 2017?', ['Cassini', 'Juno', 'Apollo 11', 'Curiosity'], 'Look at the table.', 'Cassini orbited Saturn from 2004 to 2017.');
Q('science', 6, 's6-probes', 'What is a space probe?', ['a robot spacecraft with no crew', 'a spacesuit', 'a telescope on a hill', 'a type of rocket fuel'], 'Look at the first card.', 'A probe is an uncrewed robot spacecraft.');

L('s7-density', 'science', 7, 'Density: will it float?', 'AC v9 Year 7 Science: Chemical sciences (properties of substances, including density)', [
  { t: '<b>Density</b> is how much mass is packed into a certain volume: density = mass ÷ volume.', vis: big('ρ = m ÷ V') },
  { t: 'Things <b>float</b> in water if they are <b>less dense</b> than water (1 g per cm³) and <b>sink</b> if they are more dense.', vis: table([['Substance', 'Density (g/cm³)', 'In water'], ['cork', 'about 0.2', 'floats'], ['ice', 'about 0.92', 'floats'], ['iron', 'about 7.9', 'sinks']]) },
  { t: 'Saturn is the only planet less dense than water. In an impossibly huge bathtub, it would float!', vis: big('🪐 🛁') },
], [T('A block has mass 40 g and volume 50 cm³. What is its density?', ['0.8 g/cm³', '2,000 g/cm³', '1.25 g/cm³', '90 g/cm³'], 'Mass ÷ volume.', '40 ÷ 50 = 0.8 g/cm³.'),
    T('Will a substance with density 0.8 g/cm³ float in water?', ['yes', 'no', 'only if it is red', 'only in the dark'], 'Water is 1 g/cm³.', '0.8 is less than 1, so it floats.')], DF);
Q('science', 7, 's7-density', 'Why does ice float on water?', ['Ice is less dense than liquid water.', 'Ice is heavier than water.', 'Ice has air pumped into it.', 'Water pushes everything up equally.'], 'Look at the table.', 'Ice (about 0.92 g/cm³) is less dense than water.');
Q('science', 7, 's7-density', 'Which planet is less dense than water?', ['Saturn', 'Earth', 'Mercury', 'Mars'], 'Look at the last card.', 'Saturn\'s average density is less than water\'s.');
Q('science', 7, 's7-density', 'A rock has mass 300 g and volume 100 cm³. What is its density?', ['3 g/cm³', '30,000 g/cm³', '0.33 g/cm³', '400 g/cm³'], 'Mass ÷ volume.', '300 ÷ 100 = 3 g/cm³.');

/* ======================= METHANE LAKE ZIPLINE: SCIENCE (Earth and general) ======================= */
L('s3-habitats', 'science', 3, 'Habitats', 'AC v9 Year 3 Science: Biological sciences (living things and their environments)', [
  { t: 'A <b>habitat</b> is the place where a plant or animal lives. It gives it food, water and shelter.', vis: big('🏠 habitat') },
  { t: 'Australia has many habitats: rainforests, deserts, wetlands, oceans and grasslands.', vis: table([['Habitat', 'Animal'], ['wetland', 'brolga'], ['desert', 'thorny devil'], ['rainforest', 'cassowary'], ['ocean', 'dugong']]) },
  { t: 'Animals have features that suit their habitat. A platypus has webbed feet for swimming in rivers.', vis: big('🦆 webbed feet ➜ 🏞️ rivers') },
], [T('What is a habitat?', ['the place where a living thing lives', 'a type of food', 'a weather report', 'a zoo'], 'Look at the first card.', 'A habitat is where a plant or animal lives.'),
    T('Which animal lives in the desert?', ['thorny devil', 'dugong', 'cassowary', 'brolga'], 'Look at the table.', 'The thorny devil lives in the desert.')], LK);
Q('science', 3, 's3-habitats', 'What does a habitat give an animal?', ['food, water and shelter', 'toys', 'a car', 'nothing'], 'Look at the first card.', 'A habitat provides food, water and shelter.');
Q('science', 3, 's3-habitats', 'Where does a dugong live?', ['in the ocean', 'in the desert', 'in the snow', 'in a tree'], 'Look at the table.', 'Dugongs live in warm coastal oceans.');
Q('science', 3, 's3-habitats', 'Why does a platypus have webbed feet?', ['to swim in rivers', 'to climb trees', 'to dig in sand dunes', 'to fly'], 'Look at the last card.', 'Webbed feet help it swim.');

L('s4-pollinate', 'science', 4, 'Pollination', 'AC v9 Year 4 Science: Biological sciences (relationships between plants and animals)', [
  { t: 'Many plants need <b>pollen</b> moved from one flower to another to make <b>seeds</b>. This is called <b>pollination</b>.', vis: big('🌸 ➜ 🐝 ➜ 🌸 ➜ 🌱') },
  { t: 'Animals such as bees, birds, bats and insects carry pollen while they drink nectar. Wind can carry pollen too.', vis: table([['Pollinator', 'Example'], ['insects', 'native bees, butterflies'], ['birds', 'honeyeaters'], ['mammals', 'flying foxes'], ['wind', 'grasses']]) },
  { t: 'Plants and pollinators help each other: the animal gets food, and the plant gets pollinated.', vis: big('🤝 both win') },
], [T('What is pollination?', ['moving pollen between flowers so seeds can form', 'watering plants', 'cutting flowers', 'planting seeds in rows'], 'Look at the first card.', 'Pollination moves pollen so seeds can form.'),
    T('What do pollinators usually get from flowers?', ['nectar (food)', 'water bottles', 'shelter from rain', 'nothing'], 'Look at the second card.', 'Pollinators feed on nectar.')], LK);
Q('science', 4, 's4-pollinate', 'Which Australian mammal pollinates trees at night?', ['the flying fox', 'the koala', 'the wombat', 'the echidna'], 'It flies at night.', 'Flying foxes pollinate many native trees.');
Q('science', 4, 's4-pollinate', 'Which can carry pollen without being alive?', ['wind', 'a bee', 'a honeyeater', 'a butterfly'], 'It blows.', 'Wind carries the pollen of plants like grasses.');
Q('science', 4, 's4-pollinate', 'What do plants make after pollination?', ['seeds', 'nectar only', 'rocks', 'honey'], 'Look at the first card.', 'Pollination lets plants make seeds.');

L('s5-evaporation', 'science', 5, 'What speeds up evaporation?', 'AC v9 Year 5 Science: Chemical sciences (liquids and gases, changes of state)', [
  { t: '<b>Evaporation</b> is when a liquid slowly turns into a gas, without boiling. Puddles dry up because the water evaporates.', vis: big('💧 ➜ ☁️') },
  { t: 'Evaporation is faster when it is <b>warmer</b>, <b>windier</b>, and when the liquid has a <b>bigger surface area</b>.', vis: table([['Change', 'Evaporation'], ['warmer', 'faster'], ['windier', 'faster'], ['wider dish', 'faster'], ['covered with a lid', 'slower']]) },
  { t: 'Washing dries fastest on a warm, windy day. On Titan, methane lakes evaporate and fall back as methane rain, like a water cycle.', vis: big('👕 ☀️🌬️ = dry fast') },
], [T('Which makes washing dry fastest?', ['a warm, windy day', 'a cold, still day', 'a damp cupboard', 'a closed bag'], 'Look at the table.', 'Warmth and wind speed up evaporation.'),
    T('Evaporation changes a…', ['liquid into a gas', 'gas into a solid', 'solid into a liquid', 'gas into a liquid'], 'Look at the first card.', 'Evaporation changes a liquid into a gas.')], LK);
Q('science', 5, 's5-evaporation', 'Which dish of water would evaporate fastest?', ['a wide, shallow dish', 'a tall, narrow glass', 'a jar with a lid', 'a bottle with a cap'], 'Bigger surface area.', 'A wide dish has a large surface area, so it evaporates faster.');
Q('science', 5, 's5-evaporation', 'What does a lid do to evaporation?', ['slows it down', 'speeds it up', 'has no effect', 'turns water into ice'], 'Look at the table.', 'A lid traps the vapour, so evaporation is slower.');
Q('science', 5, 's5-evaporation', 'On Titan, which liquid evaporates and falls as rain?', ['methane', 'water', 'lava', 'milk'], 'Look at the last card.', 'Titan has a methane cycle.');

L('s6-generate', 'science', 6, 'Generating electricity', 'AC v9 Year 6 Science: Physical sciences (energy transfer and electricity generation)', [
  { t: 'Most power stations spin a <b>turbine</b> connected to a <b>generator</b>, which makes electricity.', vis: chain(['energy source', 'turbine spins', 'generator', '⚡']) },
  { t: '<b>Renewable</b> sources won\'t run out: sun, wind, flowing water (hydro). <b>Non-renewable</b> sources will: coal, oil and gas.', vis: table([['Renewable', 'Non-renewable'], ['solar', 'coal'], ['wind', 'natural gas'], ['hydro', 'oil']]) },
  { t: 'Solar panels are different: they turn sunlight straight into electricity, with no turbine. Snowy Hydro in NSW uses flowing water.', vis: big('☀️ ➜ ⚡ no turbine') },
], [T('Which is a renewable energy source?', ['wind', 'coal', 'oil', 'natural gas'], 'It won\'t run out.', 'Wind is renewable.'),
    T('What does a generator do?', ['turns movement into electricity', 'turns electricity into wind', 'stores coal', 'makes sunlight'], 'Look at the first card.', 'A generator turns the turbine\'s movement into electricity.')], LK);
Q('science', 6, 's6-generate', 'Which way of making electricity does NOT use a turbine?', ['solar panels', 'wind turbines', 'hydro power', 'coal power stations'], 'Look at the last card.', 'Solar panels turn light straight into electricity.');
Q('science', 6, 's6-generate', 'The Snowy Hydro scheme makes electricity from…', ['flowing water', 'burning coal', 'the Moon', 'volcanoes'], 'Hydro means water.', 'It uses flowing water to spin turbines.');
Q('science', 6, 's6-generate', 'Why are coal, oil and gas called non-renewable?', ['They will run out.', 'They are always free.', 'They come from the Sun each day.', 'They never pollute.'], 'Look at the table.', 'They take millions of years to form, so they will run out.');

L('s7-invasive', 'science', 7, 'Human impacts: invasive species', 'AC v9 Year 7 Science: Biological sciences (human activity and ecosystems)', [
  { t: 'An <b>invasive species</b> is a plant or animal brought to a new place, where it spreads and harms native living things.', vis: big('🐸 ➜ 🇦🇺 ⚠️') },
  { t: 'Cane toads were brought to Queensland in 1935 to eat cane beetles. They didn\'t control the beetles, and their poison kills native predators like quolls and goannas.', vis: table([['Invasive species', 'Problem'], ['cane toad', 'poisons native predators'], ['rabbit', 'eats plants, causes erosion'], ['red fox', 'hunts small native animals']]) },
  { t: 'Invasive species can upset whole <b>food webs</b>. Biosecurity rules, like checking bags at airports, help keep new ones out.', vis: big('🛃 biosecurity') },
], [T('Why were cane toads brought to Australia?', ['to eat cane beetles', 'as pets', 'for food', 'for zoos'], 'Look at the second card.', 'They were brought in 1935 to control cane beetles.'),
    T('What is an invasive species?', ['a living thing that spreads in a new place and harms native life', 'any native animal', 'a type of virus only', 'a plant that only grows indoors'], 'Look at the first card.', 'Invasive species spread in new places and harm native living things.')], LK);
Q('science', 7, 's7-invasive', 'How do cane toads harm quolls?', ['Quolls die from the toads\' poison when they eat them.', 'Toads steal quoll nests.', 'Toads eat quolls.', 'They don\'t harm quolls.'], 'Look at the table.', 'Cane toads are poisonous to predators that eat them.');
Q('science', 7, 's7-invasive', 'Why do airports check bags for food and plants?', ['to stop new pests and diseases arriving', 'to collect snacks', 'to weigh luggage', 'to find lost toys'], 'Biosecurity.', 'Biosecurity checks stop invasive species entering.');
Q('science', 7, 's7-invasive', 'How can rabbits cause erosion?', ['They eat plants that hold the soil together.', 'They dig rivers.', 'They make wind.', 'They plant trees.'], 'Roots hold soil.', 'Rabbits strip plants, leaving soil bare and easily eroded.');

/* ======================= DUNE BUGGY RUN: GRAMMAR ======================= */
L('e3-capitals', 'english', 3, 'Capital letters', 'AC v9 Year 3 English: Language (capital letters for sentences and proper nouns)', [
  { t: 'Use a <b>capital letter</b> at the start of every sentence and for the word <b>I</b>.', vis: big('<b>T</b>he buggy is fast. <b>I</b> love it.') },
  { t: '<b>Proper nouns</b> are names of particular people, places, days and months. They always start with a capital.', vis: table([['Common noun', 'Proper noun'], ['moon', 'Titan'], ['city', 'Brisbane'], ['day', 'Saturday']]) },
  { t: 'Saturday is named after Saturn, so it gets a capital letter, just like the planet.', vis: big('<b>S</b>aturn ➜ <b>S</b>aturday') },
], [T('Which word needs a capital letter?', ['brisbane', 'city', 'river', 'tree'], 'It is the name of a place.', 'Brisbane is a proper noun, so it needs a capital B.'),
    T('Which sentence is written correctly?', ['On Saturday I visited Titan.', 'on saturday i visited titan.', 'On saturday I visited titan.', 'on Saturday i visited Titan.'], 'Check the start, I, and names.', 'Sentence start, Saturday, I and Titan all need capitals.')], DN);
Q('english', 3, 'e3-capitals', 'Which is a proper noun?', ['Saturn', 'planet', 'ring', 'moon'], 'It is a particular name.', 'Saturn is the name of a particular planet.');
Q('english', 3, 'e3-capitals', 'Why does "I" always have a capital letter?', ['It is a rule for the word I.', 'It is a place.', 'It is a month.', 'It is at the end of a sentence.'], 'Look at the first card.', 'The word I is always written as a capital.');
Q('english', 3, 'e3-capitals', 'Which month is written correctly?', ['March', 'march', 'mARCH', 'marCH'], 'Months are proper nouns.', 'Months start with a capital letter.');

L('e4-antonyms', 'english', 4, 'Antonyms', 'AC v9 Year 4 English: Language (word relationships)', [
  { t: '<b>Antonyms</b> are words with <b>opposite</b> meanings: hot and cold, fast and slow.', vis: big('🔥 hot ↔️ cold 🧊') },
  { t: 'Some antonyms are made with a <b>prefix</b>: happy ➜ <b>un</b>happy, visible ➜ <b>in</b>visible.', vis: table([['Word', 'Antonym'], ['happy', 'unhappy'], ['possible', 'impossible'], ['agree', 'disagree']]) },
  { t: 'Antonyms help writers show contrast: "The dunes were high, but the lake was low."', vis: big('high ↔️ low') },
], [T('What is the antonym of "ancient"?', ['modern', 'old', 'dusty', 'huge'], 'Opposite of very old.', 'Ancient and modern are opposites.'),
    T('Which prefix makes the antonym of "possible"?', ['im-', 'un-', 're-', 'pre-'], 'Look at the table.', 'Possible ➜ impossible.')], DN);
Q('english', 4, 'e4-antonyms', 'Which pair are antonyms?', ['empty and full', 'big and large', 'quick and fast', 'shout and yell'], 'Opposite meanings.', 'Empty and full are opposites.');
Q('english', 4, 'e4-antonyms', 'What is the antonym of "agree"?', ['disagree', 'unagree', 'imagree', 'agreed'], 'Look at the table.', 'Agree ➜ disagree.');
Q('english', 4, 'e4-antonyms', 'What is the antonym of "shallow"?', ['deep', 'wet', 'blue', 'calm'], 'Think of a pool.', 'Shallow and deep are opposites.');

L('e5-idioms', 'english', 5, 'Idioms', 'AC v9 Year 5 English: Language (figurative language and idioms)', [
  { t: 'An <b>idiom</b> is a saying whose meaning is different from the meanings of its words.', vis: big('🐱🐶 "raining cats and dogs" = raining heavily') },
  { t: 'You can\'t work out an idiom word by word. You need to know it, or use clues from the sentence.', vis: table([['Idiom', 'Meaning'], ['over the moon', 'very happy'], ['a piece of cake', 'very easy'], ['hit the sack', 'go to bed'], ['once in a blue moon', 'very rarely']]) },
  { t: 'Australian English has idioms too: "flat out like a lizard drinking" means very busy!', vis: big('🦎 flat out = very busy') },
], [T('"That test was a piece of cake." What does it mean?', ['The test was very easy.', 'There was cake at the test.', 'The test was about baking.', 'The test was hard.'], 'Look at the table.', '"A piece of cake" means very easy.'),
    T('"I was over the moon!" means…', ['I was very happy.', 'I flew in a rocket.', 'I was tired.', 'I jumped high.'], 'Look at the table.', '"Over the moon" means very happy.')], DN);
Q('english', 5, 'e5-idioms', 'What does "once in a blue moon" mean?', ['very rarely', 'every night', 'when the Moon turns blue', 'at midnight'], 'Look at the table.', 'It means very rarely.');
Q('english', 5, 'e5-idioms', '"It\'s time to hit the sack." What should you do?', ['go to bed', 'punch a bag', 'go shopping', 'play sport'], 'Look at the table.', '"Hit the sack" means go to bed.');
Q('english', 5, 'e5-idioms', 'Why can\'t you understand an idiom word by word?', ['Its meaning is different from its words.', 'It is in another language.', 'It has no words.', 'It is always a question.'], 'Look at the first card.', 'An idiom\'s meaning is different from the literal words.');

L('e6-subordinate', 'english', 6, 'Subordinating conjunctions', 'AC v9 Year 6 English: Language (complex sentences and subordinate clauses)', [
  { t: 'A <b>subordinating conjunction</b> starts a clause that depends on the main clause: <b>because, although, unless, when, if, while, since</b>.', vis: big('although · because · unless · when') },
  { t: 'The clause can come first or last. If it comes first, put a comma after it.', vis: table([['Clause first', 'Clause last'], ['Although it was cold, we explored.', 'We explored although it was cold.']]) },
  { t: 'Each conjunction shows a relationship: because = reason, although = contrast, unless = condition, when = time.', vis: table([['Conjunction', 'Shows'], ['because', 'reason'], ['although', 'contrast'], ['unless', 'condition'], ['when', 'time']]) },
], [T('Which conjunction shows a contrast?', ['although', 'because', 'when', 'if'], 'Look at the table.', '"Although" shows a contrast.'),
    T('"We cannot launch ___ the beacons are lit." Which word fits best?', ['unless', 'although', 'because', 'while'], 'It is a condition.', '"Unless" shows a condition.')], DN);
Q('english', 6, 'e6-subordinate', 'Where does the comma go? "When the haze cleared we saw the lake."', ['after "cleared"', 'after "When"', 'after "saw"', 'no comma needed'], 'The subordinate clause comes first.', '"When the haze cleared," is followed by a comma.');
Q('english', 6, 'e6-subordinate', 'Which conjunction gives a reason?', ['because', 'although', 'unless', 'while'], 'Look at the table.', '"Because" gives a reason.');
Q('english', 6, 'e6-subordinate', 'Find the subordinate clause: "The probe kept working although it was freezing."', ['although it was freezing', 'The probe kept working', 'kept working although', 'it was'], 'It starts with the conjunction.', '"although it was freezing" depends on the main clause.');

L('e7-parenthesis', 'english', 7, 'Parenthesis: brackets, dashes and commas', 'AC v9 Year 7 English: Language (punctuation to add extra information)', [
  { t: '<b>Parenthesis</b> is extra information added to a sentence. The sentence still makes sense without it.', vis: big('Titan (Saturn\'s biggest moon) has lakes.') },
  { t: 'You can mark parenthesis with <b>brackets</b> ( ), <b>dashes</b> – –, or a pair of <b>commas</b>.', vis: table([['Mark', 'Example'], ['brackets', 'Huygens (a probe) landed in 2005.'], ['dashes', 'Huygens – a probe – landed in 2005.'], ['commas', 'Huygens, a probe, landed in 2005.']]) },
  { t: 'Dashes feel stronger and more dramatic; brackets feel quieter, like an aside.', vis: big('– bold – · ( quiet )') },
], [T('Which part is the parenthesis? "Cassini, a NASA probe, studied Saturn."', ['a NASA probe', 'Cassini', 'studied Saturn', 'Saturn'], 'Remove it and the sentence still works.', '"a NASA probe" is extra information.'),
    T('Which sentence uses brackets correctly?', ['Saturn (the ringed planet) is huge.', 'Saturn (the ringed planet is huge.', '(Saturn the) ringed planet is huge.', 'Saturn the (ringed) planet) is huge.'], 'Brackets come in pairs around the extra information.', 'Brackets go around "the ringed planet".')], DN);
Q('english', 7, 'e7-parenthesis', 'What happens if you remove the parenthesis from a sentence?', ['It still makes sense.', 'It no longer makes sense.', 'It becomes a question.', 'It changes tense.'], 'Look at the first card.', 'Parenthesis is extra, so the sentence still makes sense.');
Q('english', 7, 'e7-parenthesis', 'Which pair of marks can show parenthesis?', ['two dashes', 'two full stops', 'two question marks', 'two apostrophes'], 'Look at the table.', 'A pair of dashes can mark parenthesis.');
Q('english', 7, 'e7-parenthesis', 'Which choice adds the most drama? "The probe ___ against all odds ___ survived."', ['dashes', 'brackets', 'no punctuation', 'full stops'], 'Look at the last card.', 'Dashes feel stronger and more dramatic.');

/* ======================= HUYGENS TRAIL: READING ======================= */
const SP3 = 'The orange haze hung low over Titan. Zara and her robot friend Bolt stood at the edge of a dark, glassy lake. Tall dunes rose behind them like sleeping giants. "It\'s so quiet," whispered Zara. Bolt\'s antenna twitched. Far across the lake, something was glinting in the haze.';
L('e3-setting', 'english', 3, 'Characters and setting', 'AC v9 Year 3 English: Literature (characters and settings in stories)', [
  { t: 'The <b>characters</b> are the people, animals or robots in a story.', vis: big('👧 🤖') },
  { t: 'The <b>setting</b> is <b>where</b> and <b>when</b> the story happens. Authors use describing words to help you picture it.', vis: big('📍 where · 🕐 when') },
  { t: 'Look for clues: "orange haze", "dark, glassy lake" and "tall dunes" all describe the setting.', vis: big('🌫️ 🌊 🏜️') },
], [T('Who are the characters?', ['Zara and Bolt', 'Titan and Saturn', 'the dunes and the lake', 'nobody'], 'Who is in the story?', 'Zara and her robot friend Bolt are the characters.', { psg: SP3, noSpeak: true }),
    T('Where is the story set?', ['by a lake on Titan', 'in a city', 'at school', 'on Earth\'s beach'], 'Find the place words.', 'They are at the edge of a lake on Titan.', { psg: SP3, noSpeak: true })], HY);
Q('english', 3, 'e3-setting', 'What colour is the haze?', ['orange', 'blue', 'green', 'white'], 'Read the first sentence.', 'The haze is orange.', { psg: SP3, noSpeak: true });
Q('english', 3, 'e3-setting', 'What do the dunes look like, according to the story?', ['sleeping giants', 'ice cream', 'mountains of gold', 'big waves'], 'Find "like".', 'The dunes rose "like sleeping giants".', { psg: SP3, noSpeak: true });
Q('english', 3, 'e3-setting', 'What was glinting?', ['something far across the lake', 'Bolt\'s antenna', 'Zara\'s helmet', 'the Sun'], 'Read the last sentence.', 'Something was glinting far across the lake.', { psg: SP3, noSpeak: true });

const SP4 = '<b>Dunes of Titan</b><br><b>What they are:</b> Titan has huge fields of dunes near its equator. Some are about 100 metres high and hundreds of kilometres long.<br><b>What they are made of:</b> Not quartz sand like Australian beaches. Scientists think Titan\'s "sand" is made of grains of frozen hydrocarbons, a bit like specks of plastic.<br><b>How they formed:</b> Winds blowing over millions of years piled the grains into long ridges.';
L('e4-report', 'english', 4, 'Information reports', 'AC v9 Year 4 English: Literacy (structure of information texts)', [
  { t: 'An <b>information report</b> gives facts about one topic. It has a <b>title</b>, sometimes an opening statement, and <b>sections</b> with headings.', vis: big('📄 title ➜ sections') },
  { t: 'Each section is about <b>one</b> part of the topic, so you can find facts quickly.', vis: table([['Heading', 'Tells you'], ['What they are', 'description'], ['Made of', 'materials'], ['How they formed', 'causes']]) },
  { t: 'Reports use facts, technical words and the present tense ("Titan has…").', vis: big('✅ facts · present tense') },
], [T('Which section tells what the dunes are made of?', ['What they are made of', 'How they formed', 'What they are', 'the title'], 'Match the heading.', 'The "What they are made of" section explains this.', { psg: SP4, noSpeak: true }),
    T('About how high are some of Titan\'s dunes?', ['about 100 metres', 'about 1 metre', 'about 10 kilometres', 'about 5 centimetres'], 'Look in "What they are".', 'Some are about 100 metres high.', { psg: SP4, noSpeak: true })], { ...HY, flag: 'Titan dune facts (heights around 100 m, grains of organic/hydrocarbon material) are from NASA/Cassini summaries. Check you are happy with "about 100 metres".' });
Q('english', 4, 'e4-report', 'How did the dunes form?', ['Winds piled the grains into ridges.', 'Rivers carved them.', 'People built them.', 'They fell from space.'], 'Find "How they formed".', 'Winds over millions of years piled grains into ridges.', { psg: SP4, noSpeak: true });
Q('english', 4, 'e4-report', 'How is Titan\'s "sand" different from Australian beach sand?', ['It is frozen hydrocarbons, not quartz.', 'It is made of gold.', 'It is wet and muddy.', 'It is exactly the same.'], 'Look in "What they are made of".', 'Titan\'s grains are thought to be frozen hydrocarbons, not quartz.', { psg: SP4, noSpeak: true });
Q('english', 4, 'e4-report', 'Why does a report use headings?', ['so readers can find facts quickly', 'to make it rhyme', 'to tell a story', 'to hide the facts'], 'Look at the second card.', 'Headings help readers find information quickly.', { psg: SP4, noSpeak: true });

const SP5 = '<b>Exploring Saturn: a timeline</b><br>1610 – Galileo sees odd "ears" on Saturn through his telescope.<br>1655 – Christiaan Huygens discovers Titan.<br>1979 – Pioneer 11 is the first spacecraft to fly past Saturn.<br>2004 – Cassini begins orbiting Saturn.<br>2005 – The Huygens probe lands on Titan.<br>2017 – Cassini dives into Saturn, ending its mission.';
L('e5-timeline', 'english', 5, 'Reading a timeline', 'AC v9 Year 5 English: Literacy (interpret information in visual texts)', [
  { t: 'A <b>timeline</b> lists events in the order they happened, from earliest to latest.', vis: chain(['1610', '1655', '1979', '2004', '2005', '2017']) },
  { t: 'To find how long between two events, <b>subtract</b> the years: 2017 − 2004 = 13 years.', vis: big('2017 − 2004 = 13') },
  { t: 'Timelines help you see patterns, like how quickly discoveries sped up once spacecraft were invented.', vis: big('🔭 ➜ 🛰️') },
], [T('Which event happened first?', ['Galileo sees "ears" on Saturn', 'Huygens discovers Titan', 'Cassini begins orbiting', 'Huygens lands on Titan'], 'Look at the earliest year.', '1610 is the earliest year.', { psg: SP5, noSpeak: true }),
    T('How many years did Cassini orbit Saturn?', ['13', '12', '5', '2017'], '2017 − 2004.', '2017 − 2004 = 13 years.', { psg: SP5, noSpeak: true })], HY);
Q('english', 5, 'e5-timeline', 'Which was the first spacecraft to fly past Saturn?', ['Pioneer 11', 'Cassini', 'Huygens', 'Apollo 11'], 'Find 1979.', 'Pioneer 11 flew past in 1979.', { psg: SP5, noSpeak: true });
Q('english', 5, 'e5-timeline', 'How many years after Huygens discovered Titan did a probe land on it?', ['350', '50', '1,655', '26'], '2005 − 1655.', '2005 − 1655 = 350 years.', { psg: SP5, noSpeak: true });
Q('english', 5, 'e5-timeline', 'What happened in 2017?', ['Cassini dived into Saturn.', 'Galileo saw the rings.', 'Huygens landed.', 'Titan was discovered.'], 'Find 2017.', 'In 2017 Cassini dived into Saturn, ending its mission.', { psg: SP5, noSpeak: true });

const SP6 = 'Orientation: Leo had flown the Dragonfly drone a hundred times over Titan\'s dunes.<br>Complication: Today, a methane storm rolled in, and the drone\'s signal began to crackle and fade.<br>Rising action: Leo steered blind through the haze, counting the seconds as the battery dropped.<br>Resolution: At the last moment, the landing lights of Titan Base blinked through the rain, and the drone touched down safely.';
L('e6-structure', 'english', 6, 'Narrative structure', 'AC v9 Year 6 English: Literature (how narratives are structured)', [
  { t: 'Most stories follow a structure: <b>orientation</b> (who, where, when), <b>complication</b> (a problem), <b>rising action</b>, <b>climax</b> and <b>resolution</b> (how it ends).', vis: chain(['orientation', 'complication', 'rising action', 'resolution']) },
  { t: 'The complication creates <b>tension</b>. The resolution solves the problem.', vis: big('⚠️ problem ➜ ✅ solved') },
  { t: 'Knowing the structure helps you predict what will happen and understand why authors order events as they do.', vis: big('📈 tension builds') },
], [T('What is the complication in this story?', ['A storm makes the drone\'s signal fade.', 'Leo has flown a hundred times.', 'The drone lands safely.', 'Titan has dunes.'], 'What is the problem?', 'The storm and fading signal are the problem.', { psg: SP6, noSpeak: true }),
    T('What does the orientation tell us?', ['who the character is and where the story is set', 'how the story ends', 'the problem', 'the author\'s name'], 'Look at the first card.', 'The orientation introduces character and setting.', { psg: SP6, noSpeak: true })], HY);
Q('english', 6, 'e6-structure', 'How is the problem solved?', ['Leo sees the base lights and lands safely.', 'The storm never ends.', 'The drone flies away forever.', 'Leo goes home on foot.'], 'Look at the resolution.', 'The landing lights guide him down safely.', { psg: SP6, noSpeak: true });
Q('english', 6, 'e6-structure', 'Which detail builds tension in the rising action?', ['the battery dropping', 'a hundred earlier flights', 'the base lights', 'the dunes'], 'Time is running out.', 'The falling battery makes the reader worry.', { psg: SP6, noSpeak: true });
Q('english', 6, 'e6-structure', 'Which part usually comes first in a narrative?', ['orientation', 'resolution', 'climax', 'complication'], 'It sets the scene.', 'The orientation comes first.', { psg: SP6, noSpeak: true });

const SP7 = 'Source A (a space agency website): "The Huygens probe landed on Titan on 14 January 2005 and sent back data from the surface for about 72 minutes."<br>Source B (an anonymous social media post): "Huygens found ALIENS on Titan!!! They are hiding it from us!!!"<br>Source C (a science magazine article quoting mission scientists): "Huygens photographed rounded pebbles, probably made of water ice, on a damp, sandy surface."';
L('e7-reliable', 'english', 7, 'Judging how reliable a source is', 'AC v9 Year 7 English: Literacy (evaluate the reliability of texts)', [
  { t: 'A <b>reliable</b> source gives accurate information you can trust. Ask: <b>Who</b> wrote it? <b>Why</b>? Can it be <b>checked</b>?', vis: big('❓ who · why · evidence') },
  { t: 'Expert organisations and articles that quote experts are usually more reliable than anonymous posts.', vis: table([['Clue', 'More reliable', 'Less reliable'], ['author', 'named experts', 'anonymous'], ['tone', 'calm, factual', 'shouty, emotional'], ['evidence', 'dates, data, quotes', 'none']]) },
  { t: 'Lots of capitals and exclamation marks, and claims of secret cover-ups with no evidence, are warning signs.', vis: big('⚠️ !!! CAPS !!!') },
], [T('Which source is least reliable?', ['Source B', 'Source A', 'Source C', 'all are equal'], 'Look for warning signs.', 'Source B is anonymous, shouty and has no evidence.', { psg: SP7, noSpeak: true }),
    T('According to Source A, how long did Huygens send data from the surface?', ['about 72 minutes', 'about 72 days', 'about 7 seconds', 'about 2 years'], 'Find the number.', 'Source A says about 72 minutes.', { psg: SP7, noSpeak: true })], { ...HY, flag: 'Huygens transmitted from Titan\'s surface for about 72 minutes before Cassini moved out of range (ESA). Pebbles "probably water ice" is the mission scientists\' interpretation.' });
Q('english', 7, 'e7-reliable', 'Why is Source C fairly reliable?', ['It quotes mission scientists.', 'It uses lots of capitals.', 'It is anonymous.', 'It is the shortest.'], 'Who is it based on?', 'It quotes the scientists who ran the mission.', { psg: SP7, noSpeak: true });
Q('english', 7, 'e7-reliable', 'Which is a warning sign of an unreliable source?', ['claims of secret cover-ups with no evidence', 'a named author', 'exact dates', 'quotes from experts'], 'Look at the last card.', 'Unsupported cover-up claims are a warning sign.', { psg: SP7, noSpeak: true });
Q('english', 7, 'e7-reliable', 'What did Huygens photograph, according to Source C?', ['rounded pebbles, probably water ice', 'aliens', 'a city', 'oceans of water'], 'Read Source C.', 'It photographed rounded pebbles, probably made of water ice.', { psg: SP7, noSpeak: true });

/* ======================= DUNE BUGGY RUN: HASS ======================= */
L('h3-hemispheres', 'hass', 3, 'The equator and hemispheres', 'AC v9 Year 3 HASS: Geography (location of Australia, the equator and hemispheres)', [
  { t: 'The <b>equator</b> is an imaginary line around the middle of Earth. It splits Earth into the <b>Northern</b> and <b>Southern Hemispheres</b>.', vis: big('🌍 ⬆️ Northern · — equator — · ⬇️ Southern') },
  { t: 'Australia is in the <b>Southern Hemisphere</b>. So are New Zealand and Antarctica.', vis: table([['Northern Hemisphere', 'Southern Hemisphere'], ['Japan', 'Australia'], ['England', 'New Zealand'], ['Canada', 'Antarctica']]) },
  { t: 'When it is summer in Australia, it is winter in the Northern Hemisphere. That is why Christmas is in summer here!', vis: big('🎄☀️ in Australia') },
], [T('Which hemisphere is Australia in?', ['Southern', 'Northern', 'Western only', 'neither'], 'Look at the table.', 'Australia is in the Southern Hemisphere.'),
    T('What is the equator?', ['an imaginary line around the middle of Earth', 'a real wall', 'a river', 'a mountain range'], 'Look at the first card.', 'The equator is an imaginary line around Earth\'s middle.')], DN);
Q('hass', 3, 'h3-hemispheres', 'When it is summer in Australia, what season is it in Japan?', ['winter', 'summer', 'spring', 'the same'], 'Opposite hemispheres.', 'The seasons are opposite, so it is winter in Japan.');
Q('hass', 3, 'h3-hemispheres', 'Which country is in the Northern Hemisphere?', ['Canada', 'Australia', 'New Zealand', 'Antarctica'], 'Look at the table.', 'Canada is in the Northern Hemisphere.');
Q('hass', 3, 'h3-hemispheres', 'What does "hemisphere" mean?', ['half of a sphere (ball)', 'a whole planet', 'a type of weather', 'a capital city'], 'Hemi means half.', 'A hemisphere is half of a sphere.');

L('h4-murray', 'hass', 4, 'Rivers: the Murray–Darling', 'AC v9 Year 4 HASS: Geography (the importance of environments, including water)', [
  { t: 'The <b>Murray–Darling Basin</b> is Australia\'s largest river system. It covers parts of Queensland, NSW, Victoria, South Australia and the ACT.', vis: big('🏞️ Murray + Darling') },
  { t: 'Its rivers supply water for farms, towns and wetlands. Much of Australia\'s food is grown in the basin.', vis: table([['Use', 'Example'], ['farming', 'fruit, rice, cotton'], ['towns', 'drinking water'], ['environment', 'wetlands for birds and fish']]) },
  { t: 'Many First Nations groups have cared for these rivers for tens of thousands of years. Sharing the water fairly is an ongoing challenge.', vis: big('🤝 sharing water') },
], [T('What is Australia\'s largest river system?', ['the Murray–Darling', 'the Yarra', 'the Brisbane River', 'the Swan River'], 'Look at the first card.', 'The Murray–Darling Basin is the largest.'),
    T('Which is a use of river water in the basin?', ['watering crops', 'making sand dunes', 'building rockets', 'cooling the Sun'], 'Look at the table.', 'River water is used to water crops.')], DN);
Q('hass', 4, 'h4-murray', 'Which state does the Murray River reach the sea in?', ['South Australia', 'Queensland', 'Western Australia', 'Tasmania'], 'Near Adelaide.', 'The Murray reaches the sea in South Australia.');
Q('hass', 4, 'h4-murray', 'Why are wetlands important?', ['They are habitat for birds and fish.', 'They are good car parks.', 'They make rivers salty.', 'They stop all rain.'], 'Look at the table.', 'Wetlands provide habitat for many animals.');
Q('hass', 4, 'h4-murray', 'Why is sharing river water a challenge?', ['Farms, towns and the environment all need it.', 'There is too much water everywhere.', 'Nobody uses it.', 'Rivers never change.'], 'Look at the last card.', 'Many users need the same water.');

L('h5-bushfire', 'hass', 5, 'Bushfires and caring for Country', 'AC v9 Year 5 HASS: Geography (managing environments and the effects of bushfires)', [
  { t: 'Bushfires are a natural part of many Australian environments. Some plants, like many eucalypts and banksias, even need fire to regrow or release seeds.', vis: big('🔥 ➜ 🌱') },
  { t: 'Big, hot fires can destroy homes and habitats. People manage the risk with <b>hazard reduction burns</b>, fire plans and warnings.', vis: table([['Action', 'Purpose'], ['hazard reduction burn', 'remove dry fuel'], ['bushfire plan', 'know when to leave'], ['fire danger rating', 'warn people']]) },
  { t: 'First Nations Peoples have used <b>cultural burning</b> for tens of thousands of years: small, cool fires that care for Country and reduce fuel.', vis: big('🔥 cool, small, patchy') },
], [T('What is a hazard reduction burn for?', ['removing dry fuel so fires are less dangerous', 'cooking food', 'making smoke signals', 'warming houses'], 'Look at the table.', 'It removes dry fuel before the fire season.'),
    T('What is cultural burning?', ['small, cool fires used by First Nations Peoples to care for Country', 'burning rubbish', 'fireworks', 'a type of barbecue'], 'Look at the last card.', 'Cultural burning uses small, cool fires to care for Country.')], DN);
Q('hass', 5, 'h5-bushfire', 'Why do some Australian plants survive bushfires?', ['They are adapted to regrow or release seeds after fire.', 'They are made of metal.', 'They live underwater.', 'Fire never reaches them.'], 'Look at the first card.', 'Many plants have adaptations to recover after fire.');
Q('hass', 5, 'h5-bushfire', 'What should every family in a bushfire area have?', ['a bushfire plan', 'a swimming pool', 'a boat', 'a fireworks licence'], 'Look at the table.', 'A bushfire plan helps people know what to do and when to leave.');
Q('hass', 5, 'h5-bushfire', 'What does a fire danger rating do?', ['warns people how dangerous a fire would be that day', 'measures rain', 'counts trees', 'starts fires'], 'Look at the table.', 'Fire danger ratings warn people of the risk.');

L('h6-un', 'hass', 6, 'Australia and the world', 'AC v9 Year 6 HASS: Civics and citizenship and Geography (Australia\'s global connections)', [
  { t: 'Australia is connected to other countries through <b>trade</b>, <b>travel</b>, <b>migration</b>, <b>culture</b> and <b>aid</b>.', vis: big('🇦🇺 ↔️ 🌏') },
  { t: 'Australia is a founding member of the <b>United Nations</b> (UN), set up in 1945 to help keep peace and cooperation between countries.', vis: big('🇺🇳 1945') },
  { t: 'Australia gives <b>aid</b> to help neighbours after disasters, and works with other countries on science, like space missions and radio telescopes.', vis: table([['Connection', 'Example'], ['aid', 'help after cyclones in the Pacific'], ['science', 'tracking space probes from Canberra'], ['sport', 'the Olympics']]) },
], [T('When was the United Nations set up?', ['1945', '1901', '1788', '2000'], 'Look at the second card.', 'The UN was set up in 1945.'),
    T('Which is an example of aid?', ['helping a Pacific country after a cyclone', 'selling iron ore', 'a holiday in Bali', 'watching a movie'], 'Look at the table.', 'Aid means help given to people in need.')], DN);
Q('hass', 6, 'h6-un', 'What is the main purpose of the United Nations?', ['to help keep peace and cooperation between countries', 'to run the Olympics', 'to sell goods', 'to govern Australia'], 'Look at the second card.', 'The UN promotes peace and cooperation.');
Q('hass', 6, 'h6-un', 'How does Australia help international space science?', ['by tracking space probes from Canberra', 'by launching every rocket', 'by owning Saturn', 'it does not'], 'Look at the table.', 'Australia\'s deep space station near Canberra helps talk to probes.');
Q('hass', 6, 'h6-un', 'Which is a global connection?', ['migration (people moving between countries)', 'sleeping', 'cleaning your room', 'reading alone'], 'Look at the first card.', 'Migration connects Australia with other countries.');

L('h7-india', 'hass', 7, 'Ancient India', 'AC v9 Year 7 HASS: History (the ancient world: India)', [
  { t: 'One of the world\'s earliest cities was in the <b>Indus Valley</b> (in today\'s Pakistan and north-west India), about 4,500 years ago. Cities like Mohenjo-daro had drains and planned streets.', vis: big('🏙️ Indus Valley') },
  { t: 'Later, ancient India had great empires, like the <b>Mauryan Empire</b>. Its emperor <b>Ashoka</b> spread messages of peace carved on stone pillars.', vis: big('🗿 Ashoka\'s pillars') },
  { t: 'Ancient Indian mathematicians helped develop the number system we use today, including the idea of <b>zero</b> as a number.', vis: big('0 1 2 3 4 5 6 7 8 9') },
], [T('Which idea in maths was developed in ancient India?', ['zero as a number', 'the calculator', 'Roman numerals', 'the abacus only'], 'Look at the last card.', 'Indian mathematicians developed zero as a number.'),
    T('What was special about Mohenjo-daro?', ['planned streets and drains', 'skyscrapers', 'a space port', 'it was underwater'], 'Look at the first card.', 'It had planned streets and drains.')], { ...DN, flag: 'Indus Valley dates vary by source (mature phase about 2600–1900 BCE). "About 4,500 years ago" is a rounded figure.' });
Q('hass', 7, 'h7-india', 'Who was Ashoka?', ['a Mauryan emperor who spread messages of peace', 'a Greek philosopher', 'a Roman general', 'an Egyptian pharaoh'], 'Look at the second card.', 'Ashoka was a Mauryan emperor.');
Q('hass', 7, 'h7-india', 'Where was the Indus Valley civilisation?', ['in today\'s Pakistan and north-west India', 'in Egypt', 'in China', 'in Greece'], 'Look at the first card.', 'It was in today\'s Pakistan and north-west India.');
Q('hass', 7, 'h7-india', 'The digits we use (0 to 9) are often called…', ['Hindu–Arabic numerals', 'Roman numerals', 'Greek letters', 'Egyptian hieroglyphs'], 'Developed in India, spread by Arab scholars.', 'They are called Hindu–Arabic numerals.');

/* ======================= DRAGONFLY FLIGHT: DIGITAL TECHNOLOGIES ======================= */
L('d3-patterns', 'digital', 3, 'Patterns in data', 'AC v9 Year 3 Digital Technologies: Knowledge and understanding (patterns in data)', [
  { t: 'Computers are very good at finding <b>patterns</b>. A pattern is something that repeats in a predictable way.', vis: big('🔴🔵🔴🔵🔴 ?') },
  { t: 'Spotting the repeating <b>unit</b> helps predict what comes next: 🔴🔵 repeats, so next is 🔵.', vis: big('[🔴🔵] [🔴🔵] [🔴…') },
  { t: 'Data patterns help in real life, like seeing that the shop is busiest on Saturdays.', vis: table([['Day', 'Visitors'], ['Thursday', '20'], ['Friday', '25'], ['Saturday', '60']]) },
], [T('What comes next? 🟢🟡🟡🟢🟡🟡🟢 …', ['🟡', '🟢', '🔴', '🔵'], 'Find the repeating unit.', 'The unit is 🟢🟡🟡, so after 🟢 comes 🟡.'),
    T('From the table, which day is busiest?', ['Saturday', 'Thursday', 'Friday', 'Monday'], 'Find the biggest number.', 'Saturday has 60 visitors.')], DF);
Q('digital', 3, 'd3-patterns', 'What is the repeating unit in A B C A B C A B C?', ['A B C', 'A B', 'A', 'C A'], 'What repeats?', 'A B C repeats.');
Q('digital', 3, 'd3-patterns', 'Why are patterns useful?', ['They help predict what comes next.', 'They make data disappear.', 'They are always random.', 'They break computers.'], 'Look at the second card.', 'Patterns help us predict.');
Q('digital', 3, 'd3-patterns', 'What comes next? 2, 4, 6, 8, …', ['10', '9', '12', '16'], 'Add 2 each time.', 'The pattern adds 2, so next is 10.');

L('d4-copyright', 'digital', 4, 'Using other people\'s work', 'AC v9 Year 4 Digital Technologies: Processes and production skills (acknowledging sources and ethical use)', [
  { t: 'Pictures, music, videos and writing belong to the people who made them. This is protected by <b>copyright</b>.', vis: big('©️ the creator\'s work') },
  { t: 'Before you use someone else\'s work, <b>ask permission</b> or use things marked as free to use, and <b>give credit</b> to the creator.', vis: big('🙋 ask · 🏷️ credit') },
  { t: 'Copying someone\'s work and saying it is yours is called <b>plagiarism</b>. It isn\'t fair to the creator.', vis: table([['Fair ✅', 'Not fair ❌'], ['Picture by Sam Lee (used with permission)', 'copying a drawing and saying you made it']]) },
], [T('What is plagiarism?', ['copying someone\'s work and saying it is yours', 'drawing your own picture', 'giving credit', 'asking permission'], 'Look at the last card.', 'Plagiarism is passing off someone else\'s work as your own.'),
    T('What should you do when you use a photo someone else took?', ['give credit to the creator', 'pretend you took it', 'remove their name', 'change one pixel and keep it'], 'Look at the second card.', 'Always give credit, and get permission if needed.')], DF);
Q('digital', 4, 'd4-copyright', 'What does the © symbol stand for?', ['copyright', 'computer', 'colour', 'camera'], 'Look at the first card.', '© stands for copyright.');
Q('digital', 4, 'd4-copyright', 'Which is fair use of a song in a school video?', ['using a song marked free to use and crediting it', 'copying any song without asking', 'saying you wrote the song', 'removing the singer\'s name'], 'Ask or use free music, and credit it.', 'Free-to-use music with credit is fair.');
Q('digital', 4, 'd4-copyright', 'Who owns a drawing you made yourself?', ['you do', 'the internet', 'nobody', 'your computer'], 'You are the creator.', 'The creator owns their work.');

L('d5-storage', 'digital', 5, 'Storing data: bytes and beyond', 'AC v9 Year 5 Digital Technologies: Knowledge and understanding (how data is stored)', [
  { t: 'Computers store data as <b>bits</b> (0s and 1s). 8 bits make a <b>byte</b>, about enough to store one letter.', vis: big('8 bits = 1 byte = "A"') },
  { t: 'Bigger amounts use bigger units: kilobyte (KB), megabyte (MB), gigabyte (GB), terabyte (TB). Each is about 1,000 times the one before.', vis: chain(['byte', 'KB', 'MB', 'GB', 'TB']) },
  { t: 'Text is small, photos are bigger and videos are biggest. A song might be a few MB; a film might be a few GB.', vis: table([['Item', 'Rough size'], ['a page of text', 'a few KB'], ['a photo', 'a few MB'], ['a movie', 'a few GB']]) },
], [T('How many bits are in a byte?', ['8', '2', '10', '100'], 'Look at the first card.', '8 bits make 1 byte.'),
    T('Which is the biggest unit?', ['terabyte (TB)', 'kilobyte (KB)', 'megabyte (MB)', 'byte'], 'Look at the chain.', 'A terabyte is the biggest of these.')], DF);
Q('digital', 5, 'd5-storage', 'Which usually takes up the most storage?', ['a movie', 'a text message', 'a page of text', 'a single letter'], 'Look at the table.', 'Videos take up the most space.');
Q('digital', 5, 'd5-storage', 'About how many megabytes make a gigabyte?', ['1,000', '10', '8', '1'], 'Each unit is about 1,000 times bigger.', 'About 1,000 MB make 1 GB.');
Q('digital', 5, 'd5-storage', 'What is a bit?', ['a 0 or a 1', 'a whole photo', 'a keyboard key', 'a small computer'], 'Binary digit.', 'A bit is a single binary digit: 0 or 1.');

L('d6-interface', 'digital', 6, 'Designing user interfaces', 'AC v9 Year 6 Digital Technologies: Processes and production skills (design user interfaces)', [
  { t: 'A <b>user interface</b> (UI) is how people interact with a program: buttons, menus, icons and text.', vis: big('🔘 📋 🖼️') },
  { t: 'Good UIs are <b>clear</b>, <b>consistent</b> and <b>easy to use</b>. Buttons look like buttons, and important ones are big and easy to find.', vis: table([['Good design', 'Why'], ['big, clear buttons', 'easy to tap'], ['same style everywhere', 'easy to learn'], ['high contrast text', 'easy to read']]) },
  { t: 'Designers <b>test</b> their UI with real users and improve it. In this game, tips never cover the joystick, so you can always move.', vis: big('🧪 test ➜ improve') },
], [T('What is a user interface?', ['how people interact with a program', 'the computer\'s fan', 'a type of cable', 'the battery'], 'Look at the first card.', 'The UI is everything you use to interact with a program.'),
    T('Why should important buttons be big?', ['so they are easy to find and tap', 'to fill the screen', 'to look scary', 'to slow users down'], 'Look at the table.', 'Big buttons are easier to find and press.')], DF);
Q('digital', 6, 'd6-interface', 'Why should a UI be consistent?', ['so users learn it quickly', 'so it changes every day', 'to confuse users', 'to use more colours'], 'Same style everywhere.', 'Consistency makes it easy to learn.');
Q('digital', 6, 'd6-interface', 'What is the best way to find problems in a UI?', ['test it with real users', 'never show anyone', 'add more buttons', 'make the text smaller'], 'Look at the last card.', 'Testing with users shows what is confusing.');
Q('digital', 6, 'd6-interface', 'Which text is easiest to read?', ['dark text on a light background', 'yellow text on white', 'grey text on grey', 'tiny text'], 'High contrast.', 'High contrast text is easiest to read.');

L('d7-datavis', 'digital', 7, 'Choosing the right graph', 'AC v9 Year 7 Digital Technologies: Processes and production skills (visualise data to create information)', [
  { t: 'Data becomes <b>information</b> when it is organised and presented so people can understand it.', vis: big('🔢 ➜ 📊 ➜ 💡') },
  { t: 'Choose the graph that fits your data.', vis: table([['Graph', 'Best for'], ['column or bar graph', 'comparing categories'], ['line graph', 'change over time'], ['pie chart', 'parts of a whole'], ['scatter plot', 'relationship between two variables']]) },
  { t: 'Always label axes, include units and give a title, or the graph can mislead.', vis: big('🏷️ title · axes · units') },
], [T('Which graph best shows temperature changing over a day?', ['a line graph', 'a pie chart', 'a pictograph of fruit', 'a word cloud'], 'Change over time.', 'Line graphs show change over time.'),
    T('Which graph shows parts of a whole?', ['a pie chart', 'a line graph', 'a scatter plot', 'a timeline'], 'Like slices of a pie.', 'A pie chart shows parts of a whole.')], DF);
Q('digital', 7, 'd7-datavis', 'Which graph best compares the number of moons of each planet?', ['a column graph', 'a line graph', 'a pie chart', 'a scatter plot'], 'Comparing categories.', 'Column graphs compare categories.');
Q('digital', 7, 'd7-datavis', 'Why must graphs have labelled axes?', ['so readers know what the numbers mean', 'to make them colourful', 'to hide the data', 'they don\'t need labels'], 'Look at the last card.', 'Labels and units tell readers what the data means.');
Q('digital', 7, 'd7-datavis', 'Which graph shows whether taller students have longer arm spans?', ['a scatter plot', 'a pie chart', 'a single column', 'a timeline'], 'Two variables.', 'A scatter plot shows the relationship between two variables.');

/* ======================= METHANE LAKE ZIPLINE: LANGUAGE (body parts) ======================= */
const BODY = {
  fr: { head: 'la tête', hand: 'la main', eyes: 'les yeux', mouth: 'la bouche', foot: 'le pied' },
  es: { head: 'la cabeza', hand: 'la mano', eyes: 'los ojos', mouth: 'la boca', foot: 'el pie' },
  de: { head: 'der Kopf', hand: 'die Hand', eyes: 'die Augen', mouth: 'der Mund', foot: 'der Fuß' },
  zh: { head: '头|tóu', hand: '手|shǒu', eyes: '眼睛|yǎnjing', mouth: '嘴巴|zuǐba', foot: '脚|jiǎo' },
  ja: { head: 'あたま|atama', hand: 'て|te', eyes: 'め|me', mouth: 'くち|kuchi', foot: 'あし|ashi' },
};
for (const [lc, D] of Object.entries(BODY)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]);
  const fl = LANGDATA[lc].flag; const extra = lc === 'ja' ? { flag: (fl ? fl + ' ' : '') + 'あし (ashi) means both "foot" and "leg".' } : fl ? { flag: fl } : {};
  L(`l-${lc}-9`, 'language', 0, `${name}: my body`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `head = ${w('head')}, eyes = ${w('eyes')}, mouth = ${w('mouth')}.`, vis: big('🙂 👀 👄') },
    { t: `hand = ${w('hand')}, foot = ${w('foot')}. Space suits have special gloves for your ${w('hand')}!`, vis: big('✋ 🦶') },
    { t: 'Play a game: point to each part as you say its name.', vis: big('👉 🗣️') },
  ], [T(`What does ${w('hand')} mean?`, ['hand', 'foot', 'head', 'mouth'], 'Look for the ✋.', `${w('hand')} means hand.`, { lang: lc }),
      T('How do you say "eyes"?', [w('eyes'), w('mouth'), w('head'), w('foot')], 'Look for the 👀.', `Eyes is ${w('eyes')}.`, { lang: lc })], { lang: lc, shared: true, ...LK, ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-9`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('head')} mean?`, ['head', 'hand', 'eyes', 'foot'], 'Look for the 🙂.', `${w('head')} means head.`);
  LQ(`How do you say "mouth" in ${name}?`, [w('mouth'), w('eyes'), w('hand'), w('head')], 'Look for the 👄.', `Mouth is ${w('mouth')}.`);
  LQ(`What does ${w('foot')} mean?`, ['foot', 'hand', 'mouth', 'eyes'], 'Look for the 🦶.', `${w('foot')} means foot.`);
  LQ(`How do you say "head" in ${name}?`, [w('head'), w('foot'), w('mouth'), w('hand')], 'Look for the 🙂.', `Head is ${w('head')}.`);
}
