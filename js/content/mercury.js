// Mercury: Solar Farm, Crater Rim Rover, Great Cliff Climb and Ice Crater Zipline lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Mercury facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain } from './vis.js';

const SF = { zone: 'solar' }, RR = { zone: 'rimrover' }, SC = { zone: 'scarp' }, IC = { zone: 'icecrater' };

/* ======================= GREAT CLIFF CLIMB: SCIENCE (Mercury) ======================= */
L('s3-mercury', 'science', 3, 'Mercury: the smallest, fastest planet', 'AC v9 Year 3 Science: Earth and space sciences (Earth and other planets)', [
  { t: 'Mercury is the <b>closest</b> planet to the Sun and the <b>smallest</b> planet. It is only a little bigger than our Moon.', vis: chain(['☀️ Sun', '⚫ Mercury', 'Venus', '🌍 Earth']) },
  { t: 'Mercury is the <b>fastest</b> planet. It goes all the way around the Sun in only about <b>88 days</b>. Earth takes 365 days.', vis: big('⚫ 88 days · 🌍 365 days') },
  { t: 'Mercury has almost no air, so its sky is <b>black</b> even in the daytime. It is covered in <b>craters</b> and has no moons.', vis: big('🌑 craters · 0 moons') },
], [T('Which planet is closest to the Sun?', ['Mercury', 'Venus', 'Earth', 'Mars'], 'It is first in line.', 'Mercury is the closest planet to the Sun.'),
    T('About how long is a year on Mercury?', ['88 days', '365 days', '687 days', '1 day'], 'It is the fastest planet.', 'Mercury goes around the Sun in about 88 days.')], SC);
Q('science', 3, 's3-mercury', 'Which planet is the smallest?', ['Mercury', 'Earth', 'Jupiter', 'Venus'], 'It is only a bit bigger than our Moon.', 'Mercury is the smallest planet.');
Q('science', 3, 's3-mercury', 'Why is Mercury\'s sky black, even in the daytime?', ['It has almost no air.', 'It is always night there.', 'It is painted black.', 'The Sun is switched off.'], 'Air is what makes Earth\'s sky blue.', 'With almost no air to scatter sunlight, Mercury\'s sky looks black.');
Q('science', 3, 's3-mercury', 'How many moons does Mercury have?', ['0', '1', '2', '4'], 'Look at the last card.', 'Mercury has no moons.');

L('s4-craters', 'science', 4, 'Craters: scars from space rocks', 'AC v9 Year 4 Science: Earth and space sciences (changes to surfaces)', [
  { t: 'A <b>crater</b> is a bowl-shaped hole made when a space rock (a meteorite) smashes into a surface.', vis: big('☄️ ➜ 💥 ➜ 🥣 crater') },
  { t: 'Mercury and the Moon have <b>thousands</b> of craters because they have almost no air to burn up space rocks, and no wind or rain to wear craters away.', vis: table([['', 'Earth', 'Mercury'], ['air to burn up rocks', 'yes', 'almost none'], ['wind and rain wear things away', 'yes', 'no'], ['craters you can see', 'a few', 'thousands']]) },
  { t: 'Earth has craters too, but most have been worn away by <b>erosion</b>. Wolfe Creek Crater in Western Australia is one you can still visit.', vis: big('🇦🇺 Wolfe Creek Crater') },
], [T('What makes a crater?', ['a space rock hitting the surface', 'a volcano blowing out', 'an earthquake', 'a river'], 'Look at the first card.', 'A crater is made when a space rock hits the surface.'),
    T('Why does Earth have fewer craters you can see?', ['wind, rain and erosion wear them away', 'Earth is never hit', 'Earth is too big', 'craters on Earth are invisible'], 'Think about weather.', 'Erosion wears Earth\'s craters away over time.')], SC);
Q('science', 4, 's4-craters', 'Why do most small space rocks never reach Earth\'s ground?', ['They burn up in Earth\'s air.', 'They bounce off.', 'They melt in the ocean.', 'They turn around.'], 'We see them as shooting stars.', 'Most small space rocks burn up in the air as shooting stars.');
Q('science', 4, 's4-craters', 'Which Australian state has Wolfe Creek Crater?', ['Western Australia', 'Victoria', 'Tasmania', 'Queensland'], 'Look at the last card.', 'Wolfe Creek Crater is in Western Australia.');
Q('science', 4, 's4-craters', 'What shape is a crater?', ['bowl-shaped', 'a tall spike', 'a perfect cube', 'a long straight line'], 'Like a dish.', 'Craters are bowl-shaped holes.');

L('s5-sunsize', 'science', 5, 'Sunlight and distance', 'AC v9 Year 5 Science: Earth and space sciences (the solar system) and physical sciences (light)', [
  { t: 'The closer you are to a light, the <b>bigger</b> and <b>brighter</b> it looks. The Sun is no different.', vis: big('🔦 near = big and bright · far = small and dim') },
  { t: 'From Mercury, the Sun looks about <b>two to three times wider</b> than it does from Earth, and the sunlight is much stronger.', vis: big('⚫ ☀️☀️ · 🌍 ☀️') },
  { t: 'Far out at Neptune, the Sun looks like a very bright star, and sunlight is very weak. That is why the outer planets are so cold.', vis: table([['Planet', 'How the Sun looks'], ['Mercury', 'huge and dazzling'], ['Earth', 'the size we know'], ['Neptune', 'a tiny, very bright star']]) },
], [T('From Mercury, the Sun looks…', ['bigger and brighter than from Earth', 'smaller than from Earth', 'the same as from Earth', 'green'], 'Mercury is closer.', 'Being closer, the Sun looks bigger and brighter from Mercury.'),
    T('Why are the outer planets so cold?', ['They are far from the Sun, so sunlight is weak.', 'They are made of ice cream.', 'They have no rocks.', 'They spin too fast.'], 'Think about distance.', 'Far from the Sun, the sunlight that reaches them is very weak.')], SC);
Q('science', 5, 's5-sunsize', 'A torch is moved further away from you. How does it look?', ['smaller and dimmer', 'bigger and brighter', 'exactly the same', 'a different colour'], 'Think of a car\'s headlights far away.', 'Lights look smaller and dimmer the further away they are.');
Q('science', 5, 's5-sunsize', 'Is the Sun a star?', ['Yes, it is our closest star.', 'No, it is a planet.', 'No, it is a moon.', 'Only in summer.'], 'It makes its own light.', 'The Sun is a star, the closest one to Earth.');
Q('science', 5, 's5-sunsize', 'Where would the Sun look the smallest?', ['from Neptune', 'from Mercury', 'from Venus', 'from Earth'], 'The furthest planet.', 'Neptune is furthest from the Sun, so the Sun looks smallest there.');

L('s6-shadowice', 'science', 6, 'Ice in the shadows', 'AC v9 Year 6 Science: Earth and space sciences and physical sciences (light, shadows and heat)', [
  { t: 'Mercury\'s spin axis is almost <b>straight up and down</b>, so near its poles the Sun always stays <b>low</b> on the horizon.', vis: big('☀️ low ➜ long shadows') },
  { t: 'Low sunlight makes <b>long shadows</b>. The floors of some deep craters near the poles are <b>always</b> in shadow. Sunlight never reaches them.', vis: big('🕳️ always in shadow') },
  { t: 'With no sunlight, these crater floors stay freezing cold, so <b>water ice</b> can last there. The MESSENGER spacecraft found evidence of this ice.', vis: big('🧊 ice on the closest planet to the Sun!') },
], [T('Why is there ice on Mercury, so close to the Sun?', ['Some crater floors near the poles are always in shadow.', 'Mercury is far from the Sun.', 'Mercury has big oceans.', 'The ice is fake.'], 'Look at the second card.', 'Crater floors near the poles never get sunlight, so ice can last there.'),
    T('When the Sun is low in the sky, shadows are…', ['long', 'short', 'invisible', 'green'], 'Think of shadows in the evening.', 'Low sunlight makes long shadows.')], SC);
Q('science', 6, 's6-shadowice', 'When are shadows shortest on Earth?', ['around midday, when the Sun is highest', 'at sunrise', 'at sunset', 'at night'], 'Think about where the Sun is.', 'Shadows are shortest when the Sun is highest, around midday.');
Q('science', 6, 's6-shadowice', 'Which spacecraft found evidence of ice in Mercury\'s polar craters?', ['MESSENGER', 'Apollo 11', 'Voyager 1', 'Curiosity'], 'Look at the last card.', 'NASA\'s MESSENGER spacecraft found evidence of the ice.');
Q('science', 6, 's6-shadowice', 'A shadow forms when…', ['an object blocks light', 'light passes through glass', 'it rains', 'a mirror reflects light'], 'Light travels in straight lines.', 'A shadow forms where an object blocks light.');

L('s7-weight', 'science', 7, 'Mass and weight on other worlds', 'AC v9 Year 7 Science: Physical sciences (gravity and forces)', [
  { t: '<b>Mass</b> is how much matter is in something, measured in kilograms. <b>Weight</b> is the force of gravity pulling on that mass, measured in newtons (N).', vis: table([['', 'Mass', 'Weight'], ['what it is', 'amount of matter', 'pull of gravity'], ['unit', 'kg', 'newtons (N)'], ['changes on another planet?', 'no', 'yes']]) },
  { t: 'Your mass stays the same everywhere. On Earth, gravity pulls about 9.8 N on each kilogram. On Mercury and Mars, gravity is only about <b>38%</b> as strong.', vis: big('🌍 100% · ⚫ about 38% · 🌕 about 17%') },
  { t: 'A 30 kg explorer weighs about 294 N on Earth, but only about 112 N on Mercury. Same mass, less weight!', vis: big('30 kg ➜ 294 N 🌍 · about 112 N ⚫') },
], [T('A rover has a mass of 900 kg on Earth. What is its mass on Mercury?', ['900 kg', 'about 340 kg', '0 kg', 'about 2,400 kg'], 'Mass doesn\'t change.', 'Mass stays the same everywhere: 900 kg.'),
    T('Weight is measured in…', ['newtons', 'kilograms', 'metres', 'litres'], 'It is a force.', 'Weight is a force, measured in newtons.')], SC);
Q('science', 7, 's7-weight', 'Why do you weigh less on Mercury than on Earth?', ['Mercury\'s gravity is weaker.', 'You lose mass in space.', 'Mercury is hotter.', 'There is no air.'], 'Weight is the pull of gravity.', 'Mercury\'s gravity is weaker, so it pulls less on your mass.');
Q('science', 7, 's7-weight', 'Which world has the weakest gravity of these?', ['the Moon', 'Mercury', 'Mars', 'Earth'], 'Look at the percentages.', 'The Moon\'s gravity is about 17% of Earth\'s, the weakest of these.');
Q('science', 7, 's7-weight', 'What would a set of kitchen scales really be measuring?', ['the pull of gravity on the object (its weight)', 'the object\'s colour', 'the object\'s temperature', 'the object\'s height'], 'Scales work by being pushed down.', 'Scales measure the force of gravity pulling the object down, then show it as a mass for Earth.');

/* ======================= SOLAR FARM: SCIENCE (Earth and general) ======================= */
L('s3-shadows', 'science', 3, 'Shadows and the Sun', 'AC v9 Year 3 Science: Physical sciences (light) and Earth and space sciences (the Sun)', [
  { t: 'A <b>shadow</b> forms when something blocks light. Light travels in straight lines, so it can\'t bend around the object.', vis: big('☀️ ➜ 🧍 ➜ ▬ shadow') },
  { t: 'As Earth spins, the Sun seems to move across the sky. So shadows <b>move</b> and change <b>length</b> during the day.', vis: table([['Time', 'Sun', 'Shadow'], ['morning', 'low in the east', 'long, pointing west'], ['midday', 'high', 'short'], ['afternoon', 'low in the west', 'long, pointing east']]) },
  { t: 'People used shadows to tell the time with a <b>sundial</b>, long before clocks.', vis: big('🕰️ sundial') },
], [T('When is your shadow shortest?', ['around midday', 'early morning', 'late afternoon', 'at night'], 'When is the Sun highest?', 'Shadows are shortest when the Sun is highest, around midday.'),
    T('What makes a shadow?', ['something blocking light', 'a mirror', 'wind', 'rain'], 'Light can\'t get through.', 'A shadow forms when an object blocks light.')], SF);
Q('science', 3, 's3-shadows', 'What old tool used shadows to tell the time?', ['a sundial', 'a compass', 'a ruler', 'a thermometer'], 'Look at the last card.', 'A sundial uses a shadow to show the time.');
Q('science', 3, 's3-shadows', 'In the morning the Sun is in the east. Which way does your shadow point?', ['west', 'east', 'straight up', 'nowhere'], 'Shadows point away from the light.', 'Shadows point away from the Sun, so in the morning they point west.');
Q('science', 3, 's3-shadows', 'Why does the Sun seem to move across the sky?', ['Earth is spinning.', 'The Sun is walking.', 'Clouds push it.', 'The Moon pulls it.'], 'Day and night.', 'Earth spins, so the Sun seems to move across our sky.');

L('s4-plants', 'science', 4, 'What plants need', 'AC v9 Year 4 Science: Biological sciences (plants and their needs)', [
  { t: 'Plants need <b>light</b>, <b>water</b>, <b>air</b> and <b>nutrients</b> from the soil to grow and stay healthy.', vis: big('☀️ 💧 💨 🌱') },
  { t: 'Plants make their own food in their leaves using sunlight. This is called <b>photosynthesis</b>. It also releases the <b>oxygen</b> we breathe.', vis: chain(['☀️ light', '🍃 leaf makes food', '💨 oxygen out']) },
  { t: '<b>Roots</b> take in water and hold the plant in place. The <b>stem</b> carries water up to the leaves.', vis: table([['Part', 'Job'], ['roots', 'take in water, hold the plant'], ['stem', 'carries water'], ['leaves', 'make food']]) },
], [T('What do plants make in their leaves?', ['food', 'rocks', 'shadows', 'plastic'], 'Using sunlight.', 'Plants make their own food in their leaves.'),
    T('Which part of a plant takes in water from the soil?', ['roots', 'leaves', 'flowers', 'seeds'], 'They are underground.', 'Roots take in water from the soil.')], SF);
Q('science', 4, 's4-plants', 'What gas do plants release that we breathe?', ['oxygen', 'carbon dioxide', 'helium', 'smoke'], 'We need it to live.', 'Plants release oxygen during photosynthesis.');
Q('science', 4, 's4-plants', 'A plant is kept in a dark cupboard for weeks. What will probably happen?', ['It will become weak and pale, because it needs light.', 'It will grow faster.', 'Nothing.', 'It will turn into a mushroom.'], 'Plants need light to make food.', 'Without light the plant can\'t make enough food, so it becomes weak.');
Q('science', 4, 's4-plants', 'What is photosynthesis?', ['how plants make food using sunlight', 'how plants drink water', 'how seeds fall', 'how flowers smell'], 'Photo means light.', 'Photosynthesis is how plants use sunlight to make food.');

L('s5-solarenergy', 'science', 5, 'Energy from the Sun', 'AC v9 Year 5 Science: Physical sciences (energy and its sources)', [
  { t: 'The Sun gives us <b>light</b> and <b>heat</b> energy. Almost all life on Earth depends on it.', vis: big('☀️ ➜ 💡 + 🔥') },
  { t: '<b>Solar panels</b> turn sunlight into <b>electricity</b>. Australia gets lots of sunshine, and millions of Australian homes have solar panels on their roofs.', vis: chain(['☀️ sunlight', '▦ solar panel', '⚡ electricity']) },
  { t: 'Solar power is <b>renewable</b>: the Sun keeps shining, so it won\'t run out for billions of years.', vis: big('♻️ renewable') },
], [T('What do solar panels make from sunlight?', ['electricity', 'water', 'wind', 'rocks'], 'It powers lights and TVs.', 'Solar panels turn sunlight into electricity.'),
    T('Why is solar power called renewable?', ['The Sun won\'t run out for billions of years.', 'It is green.', 'It only works at night.', 'It uses coal.'], 'Will the sunlight run out?', 'The Sun keeps shining, so solar power is renewable.')], { ...SF, flag: '"Millions of Australian homes have solar panels" follows Clean Energy Regulator / Australian Energy Council figures (over 3 million rooftop systems by the mid-2020s). Check you are happy with "millions".' });
Q('science', 5, 's5-solarenergy', 'When do solar panels make the most electricity?', ['on a sunny day around midday', 'at midnight', 'on a cloudy night', 'in a dark cupboard'], 'They need sunlight.', 'Solar panels work best in strong, direct sunlight.');
Q('science', 5, 's5-solarenergy', 'Which two kinds of energy does the Sun give us?', ['light and heat', 'sound and smell', 'wind and rain', 'magnets and gravity'], 'Look at the first card.', 'The Sun gives us light and heat.');
Q('science', 5, 's5-solarenergy', 'Why does Mercury Base use solar panels?', ['Sunlight is very strong so close to the Sun.', 'There is coal everywhere.', 'It is always dark.', 'Panels look nice.'], 'Think about how bright the Sun is there.', 'Close to the Sun, sunlight is very strong, so solar panels work well.');

L('s6-conduct', 'science', 6, 'Conductors and insulators', 'AC v9 Year 6 Science: Physical sciences (electrical energy)', [
  { t: 'An electrical <b>conductor</b> lets electricity flow through it easily. Most <b>metals</b> are good conductors, like copper and aluminium.', vis: big('⚡ ➜ copper ➜ 💡') },
  { t: 'An <b>insulator</b> does not let electricity flow easily. Plastic, rubber, glass and dry wood are insulators.', vis: table([['Conductors', 'Insulators'], ['copper', 'plastic'], ['aluminium', 'rubber'], ['steel', 'glass']]) },
  { t: 'Wires have a <b>copper</b> core to carry electricity and a <b>plastic</b> coating to keep us safe.', vis: big('🟠 copper inside · 🟦 plastic outside') },
], [T('Which material is a good conductor of electricity?', ['copper', 'plastic', 'rubber', 'glass'], 'A metal.', 'Copper is a metal and a good conductor.'),
    T('Why are wires covered in plastic?', ['Plastic is an insulator, so it keeps us safe.', 'Plastic conducts better.', 'It makes them heavier.', 'Plastic makes electricity.'], 'Insulators block electricity.', 'The plastic insulates the wire so we don\'t get a shock.')], SF);
Q('science', 6, 's6-conduct', 'Which of these is an insulator?', ['rubber', 'copper', 'aluminium', 'steel'], 'Not a metal.', 'Rubber is an insulator.');
Q('science', 6, 's6-conduct', 'In a test circuit, a light globe glows when a spoon is added to the gap. The spoon is probably made of…', ['metal', 'plastic', 'wood', 'rubber'], 'Electricity flowed through it.', 'The globe glowed, so the spoon conducts: it is probably metal.');
Q('science', 6, 's6-conduct', 'Why should you never touch power points with wet hands?', ['Water can let electricity flow through you.', 'Water makes the light brighter.', 'It is fine to do it.', 'Water is an insulator.'], 'Water with dissolved salts conducts.', 'Water can conduct electricity, which makes a shock much more likely.');

L('s7-resources', 'science', 7, 'Renewable and non-renewable resources', 'AC v9 Year 7 Science: Earth and space sciences (renewable and non-renewable resources)', [
  { t: 'A <b>renewable</b> resource can be replaced naturally within a human lifetime: sunlight, wind, water flow, and trees (if replanted).', vis: big('☀️ 💨 💧 🌳') },
  { t: 'A <b>non-renewable</b> resource is used up much faster than it forms: coal, oil, natural gas and minerals. They took millions of years to form.', vis: big('⛏️ coal · 🛢️ oil · 🔥 gas') },
  { t: 'Using more renewables and recycling helps resources last longer. Burning coal, oil and gas also releases carbon dioxide, which adds to climate change.', vis: table([['Renewable', 'Non-renewable'], ['solar', 'coal'], ['wind', 'oil'], ['hydro (water)', 'natural gas']]) },
], [T('Which resource is renewable?', ['wind', 'coal', 'oil', 'natural gas'], 'It won\'t run out.', 'Wind keeps blowing, so it is renewable.'),
    T('Why is coal non-renewable?', ['It took millions of years to form and we use it much faster.', 'It is black.', 'It is found in Australia.', 'It burns.'], 'Think about how long it takes to form.', 'Coal formed over millions of years, so it can\'t be replaced in a human lifetime.')], SF);
Q('science', 7, 's7-resources', 'Which energy source is non-renewable?', ['natural gas', 'solar', 'wind', 'hydro'], 'It comes from underground and took millions of years to form.', 'Natural gas is a fossil fuel, so it is non-renewable.');
Q('science', 7, 's7-resources', 'Burning fossil fuels releases which gas that adds to climate change?', ['carbon dioxide', 'oxygen', 'helium', 'nitrogen'], 'The same gas that makes Venus so hot.', 'Burning fossil fuels releases carbon dioxide.');
Q('science', 7, 's7-resources', 'How can people make non-renewable resources last longer?', ['use less, reuse and recycle', 'use more', 'burn them faster', 'bury them'], 'Think about saving.', 'Using less and recycling helps resources last longer.');

/* ======================= ICE CRATER ZIPLINE: ENGLISH (grammar and words) ======================= */
L('e3-agree', 'english', 3, 'Making verbs agree', 'AC v9 Year 3 English: Language (subject–verb agreement)', [
  { t: 'The <b>verb</b> must match its <b>subject</b>. One thing ➜ "is", "was", "runs". More than one ➜ "are", "were", "run".', vis: table([['One', 'Many'], ['The crater is deep.', 'The craters are deep.'], ['The rover runs.', 'The rovers run.']]) },
  { t: 'For one thing, many present-tense verbs add <b>-s</b>: she zips, it shines. For many things, no -s: they zip, they shine.', vis: big('it shine<b>s</b> · they shine') },
  { t: 'Watch out for "I" and "you": I <b>am</b>, you <b>are</b>, I <b>run</b>, you <b>run</b>.', vis: big('I am · you are · it is') },
], [T('Choose the right verb: "The ice ___ very cold."', ['is', 'are', 'were', 'am'], 'Ice is one thing.', 'One thing (the ice) takes "is".'),
    T('Choose the right verb: "The explorers ___ across the crater."', ['zip', 'zips', 'is zipping', 'was zipping'], 'More than one explorer.', 'Plural "explorers" takes "zip".')], IC);
Q('english', 3, 'e3-agree', 'Which sentence is correct?', ['The dogs are barking.', 'The dogs is barking.', 'The dog are barking.', 'The dogs was barking.'], 'More than one dog.', '"The dogs are barking" matches a plural subject with a plural verb.');
Q('english', 3, 'e3-agree', 'Choose the right verb: "The Sun ___ very bright on Mercury."', ['shines', 'shine', 'are shining', 'were shining'], 'There is one Sun.', 'One subject (the Sun) takes "shines".');
Q('english', 3, 'e3-agree', 'Choose the right verb: "I ___ ready to zip."', ['am', 'is', 'are', 'be'], 'I…', 'We say "I am".');

L('e4-para', 'english', 4, 'Paragraphs and topic sentences', 'AC v9 Year 4 English: Language (paragraphs and topic sentences)', [
  { t: 'A <b>paragraph</b> is a group of sentences about <b>one main idea</b>. Start a new paragraph when the idea changes.', vis: big('¶ one idea per paragraph') },
  { t: 'The <b>topic sentence</b> is usually first. It tells the reader what the paragraph is about.', vis: big('"Mercury is a planet of extremes."') },
  { t: 'The other sentences give <b>details</b> that support the topic sentence: facts, examples or explanations.', vis: chain(['topic sentence', 'detail', 'detail', 'detail']) },
], [T('What is a topic sentence?', ['the sentence that tells the main idea of a paragraph', 'the last word of a story', 'a question', 'a sentence with no verb'], 'It is usually first.', 'A topic sentence tells the main idea of the paragraph.'),
    T('When should you start a new paragraph?', ['when the main idea changes', 'after every sentence', 'never', 'only at the end'], 'One idea per paragraph.', 'Start a new paragraph when you move to a new idea.')], IC);
Q('english', 4, 'e4-para', 'Which is the best topic sentence for a paragraph about Mercury\'s temperatures?', ['Mercury has scorching days and freezing nights.', 'I like ice cream.', 'Rockets are fast.', 'The end.'], 'It should introduce the idea.', 'This sentence introduces the main idea: Mercury\'s temperatures.');
Q('english', 4, 'e4-para', 'Which sentence would be a supporting detail for "Mercury is the fastest planet"?', ['It orbits the Sun in about 88 days.', 'Mars is red.', 'My dog is fast.', 'Venus is hot.'], 'Which gives evidence for the main idea?', 'Orbiting in 88 days supports the idea that Mercury is fastest.');
Q('english', 4, 'e4-para', 'Where is the topic sentence usually found?', ['at the start of the paragraph', 'in the middle of a word', 'in the title only', 'after the full stop'], 'It sets up the paragraph.', 'Topic sentences usually come first.');

L('e5-advphrase', 'english', 5, 'Adverbial phrases', 'AC v9 Year 5 English: Language (adverbial phrases for when, where, how)', [
  { t: 'An <b>adverbial phrase</b> is a group of words that tells us <b>when</b>, <b>where</b> or <b>how</b> something happens.', vis: big('<b>Before sunrise</b>, we zipped <b>across the crater</b> <b>very carefully</b>.') },
  { t: 'When: at dawn, after lunch, in 1974. Where: under the ice, near the pylon. How: with great care, in a hurry.', vis: table([['When', 'Where', 'How'], ['at dawn', 'under the ice', 'with great care']]) },
  { t: 'Adverbial phrases can move around. Putting one at the start adds variety: "<b>In the shadows</b>, the ice never melts."', vis: big('<b>In the shadows</b>, …') },
], [T('What does "at dawn" tell us?', ['when', 'where', 'how', 'who'], 'Dawn is a time.', '"At dawn" tells us when.'),
    T('Find the adverbial phrase of place: "The ice hides in the dark craters."', ['in the dark craters', 'the ice', 'hides', 'the dark'], 'Where does it hide?', '"In the dark craters" tells us where.')], IC);
Q('english', 5, 'e5-advphrase', 'What does "with great care" tell us?', ['how', 'when', 'where', 'why'], 'The way something is done.', '"With great care" tells us how.');
Q('english', 5, 'e5-advphrase', 'Which adverbial phrase tells us when?', ['after the storm', 'under the bridge', 'very slowly', 'behind the door'], 'A time.', '"After the storm" tells us when.');
Q('english', 5, 'e5-advphrase', 'Find the adverbial phrase: "Across the plain, the rover rolled slowly."', ['Across the plain', 'the rover', 'rolled', 'the plain rolled'], 'Where did it roll?', '"Across the plain" tells us where.');

L('e6-formal', 'english', 6, 'Formal and informal language', 'AC v9 Year 6 English: Language (choosing language for purpose and audience)', [
  { t: '<b>Informal</b> language is chatty and relaxed, for friends: "Hey! That crater was awesome!"', vis: big('😎 "awesome!"') },
  { t: '<b>Formal</b> language is polite and precise, for reports, letters to officials and speeches: "The crater was remarkably deep."', vis: table([['Informal', 'Formal'], ['kids', 'children'], ['lots of', 'many'], ['find out', 'discover'], ['can\'t', 'cannot']]) },
  { t: 'Choose the language that suits your <b>audience</b> and <b>purpose</b>. A science report needs formal language.', vis: big('👥 audience + 🎯 purpose') },
], [T('Which is the most formal?', ['We would like to request more information.', 'Hey, tell us more!', 'Gimme the info.', 'What\'s up with that?'], 'Polite and precise.', 'The first sentence is polite and formal.'),
    T('Which piece of writing should use formal language?', ['a science report', 'a text to your best friend', 'a joke', 'a birthday card to your cousin'], 'Think of the audience.', 'A science report needs formal language.')], IC);
Q('english', 6, 'e6-formal', 'What is a more formal way to say "lots of"?', ['many', 'heaps of', 'loads of', 'tons of'], 'Look at the table.', '"Many" is more formal.');
Q('english', 6, 'e6-formal', 'What is a more formal way to say "find out"?', ['discover', 'suss out', 'check it', 'look-see'], 'Look at the table.', '"Discover" is more formal.');
Q('english', 6, 'e6-formal', 'Which word is informal?', ['awesome', 'remarkable', 'significant', 'considerable'], 'Which would you say to a friend?', '"Awesome" is informal.');

L('e7-confused', 'english', 7, 'Commonly confused words', 'AC v9 Year 7 English: Language (spelling and word meanings)', [
  { t: '<b>Affect</b> is usually a verb (to change something). <b>Effect</b> is usually a noun (the result).', vis: big('The heat <b>affects</b> the probe. The <b>effect</b> is damage.') },
  { t: '<b>Its</b> means "belonging to it". <b>It\'s</b> means "it is" or "it has".', vis: big('<b>It\'s</b> cold. The crater keeps <b>its</b> ice.') },
  { t: '<b>Then</b> is about time. <b>Than</b> is for comparing.', vis: table([['Word', 'Use'], ['then', 'time: first this, then that'], ['than', 'compare: hotter than'], ['their', 'belonging to them'], ['there', 'a place'], ['they\'re', 'they are']]) },
], [T('Choose the right word: "Mercury is smaller ___ Earth."', ['than', 'then', 'that', 'thin'], 'You are comparing.', '"Than" is used for comparing.'),
    T('Choose the right word: "___ freezing in the shadows."', ['It\'s', 'Its', 'Its\'', 'It'], 'It is freezing.', '"It\'s" means "it is".')], IC);
Q('english', 7, 'e7-confused', 'Choose the right word: "The cold did not ___ the rover."', ['affect', 'effect', 'affection', 'effective'], 'You need a verb.', '"Affect" is the verb meaning to change something.');
Q('english', 7, 'e7-confused', 'Choose the right word: "The explorers parked ___ rover by the pylon."', ['their', 'there', 'they\'re', 'theyre'], 'Belonging to them.', '"Their" means belonging to them.');
Q('english', 7, 'e7-confused', 'Choose the right word: "The crater keeps ___ ice all year."', ['its', 'it\'s', 'its\'', 'it is'], 'Belonging to the crater.', '"Its" shows belonging; "it\'s" means "it is".');

/* ======================= CRATER RIM ROVER: ENGLISH (reading) ======================= */
const MP3 = 'FACT FILE: The Platypus\nWhere it lives: rivers and streams in eastern Australia, including Tasmania.\nSize: about 40 to 50 cm long.\nFood: insects, shrimps and worms from the river bed.\nAmazing fact: the platypus is one of the very few mammals that lay eggs.\nDid you know? It closes its eyes and ears under water and finds food with its bill.';
L('e3-factfile', 'english', 3, 'Reading a fact file', 'AC v9 Year 3 English: Literacy (reading information texts)', [
  { t: 'A <b>fact file</b> gives short facts about one topic. It uses <b>headings</b> so you can find information fast.', vis: big('📇 Where · Size · Food · Amazing fact') },
  { t: 'You don\'t have to read every word. Look for the <b>heading</b> that matches your question, then read that part.', vis: big('❓ What does it eat? ➜ Food:') },
  { t: 'Fact files use facts, not opinions or stories.', vis: big('✅ facts') },
], [T('Under which heading would you find what a platypus eats?', ['Food', 'Size', 'Where it lives', 'Did you know?'], 'Eating = food.', 'The "Food" heading tells you what it eats.', { psg: MP3, noSpeak: true }),
    T('How long is a platypus?', ['about 40 to 50 cm', 'about 4 m', 'about 1 cm', 'about 10 m'], 'Look under "Size".', 'The fact file says about 40 to 50 cm long.', { psg: MP3, noSpeak: true })], { ...RR, flag: 'Platypus length: Australian Museum gives roughly 40 to 50 cm including the tail (males larger). Check you are happy with this range.' });
Q('english', 3, 'e3-factfile', 'What is amazing about the platypus?', ['It is a mammal that lays eggs.', 'It can fly.', 'It lives in the desert.', 'It eats gum leaves.'], 'Look under "Amazing fact".', 'The platypus is one of very few mammals that lay eggs.', { psg: MP3, noSpeak: true });
Q('english', 3, 'e3-factfile', 'How does the platypus find food under water?', ['with its bill', 'with its eyes', 'with its ears', 'with a torch'], 'Look under "Did you know?"', 'It closes its eyes and ears and finds food with its bill.', { psg: MP3, noSpeak: true });
Q('english', 3, 'e3-factfile', 'Where does the platypus live?', ['rivers and streams in eastern Australia', 'the ocean', 'deserts', 'snowy mountains only'], 'Look under "Where it lives".', 'It lives in rivers and streams in eastern Australia.', { psg: MP3, noSpeak: true });

const MP4 = 'Kai pressed his helmet against the rover window. The dark crater rim loomed ahead, and the battery light flashed orange. "Twenty minutes of power left," said the robot. Kai looked at the long shadow stretching towards the base. He had collected six rock samples, and the seventh was glittering just over the rim. He chewed his lip. Then he reached for the steering stick.';
L('e4-predict', 'english', 4, 'Making predictions', 'AC v9 Year 4 English: Literacy (use clues to predict and infer)', [
  { t: 'Good readers <b>predict</b>: they guess what will happen next, using <b>clues</b> from the text.', vis: big('🔍 clues ➜ 💭 prediction') },
  { t: 'Clues can be what characters do, say or feel, and details like time running out.', vis: table([['Clue', 'What it suggests'], ['battery light flashing', 'power is running low'], ['chewed his lip', 'he is worried or deciding']]) },
  { t: 'There may be more than one sensible prediction. The best ones are backed by clues.', vis: big('💭 + 🔍 = ✅') },
], [T('What clue shows the rover is low on power?', ['The battery light flashed orange.', 'Kai pressed his helmet.', 'The rim loomed ahead.', 'He had six samples.'], 'Look for a warning.', 'The flashing orange battery light shows power is low.', { psg: MP4, noSpeak: true }),
    T('"He chewed his lip" suggests Kai is…', ['worried and deciding what to do', 'very hungry', 'asleep', 'singing'], 'How do people act when they are unsure?', 'Chewing your lip often shows worry or thinking hard.', { psg: MP4, noSpeak: true })], RR);
Q('english', 4, 'e4-predict', 'What does Kai most likely do next?', ['drives towards the seventh sample', 'goes to sleep', 'leaves the rover on foot', 'turns off the robot'], 'He reached for the steering stick.', 'Reaching for the steering stick suggests he will drive, probably to the glittering sample.', { psg: MP4, noSpeak: true });
Q('english', 4, 'e4-predict', 'How many rock samples has Kai collected so far?', ['six', 'seven', 'twenty', 'one'], 'Find the number.', 'He has collected six samples.', { psg: MP4, noSpeak: true });
Q('english', 4, 'e4-predict', 'Which detail makes the story feel tense?', ['Only twenty minutes of power left', 'the rover has a window', 'Kai wears a helmet', 'the robot can talk'], 'Time is running out.', 'Limited power left makes the story tense.', { psg: MP4, noSpeak: true });

const MP5 = 'How the Solar Farm works. Each solar panel faces the Sun. Sunlight hits the panel and is turned into electricity. Cables carry the electricity to the battery store, shown in the diagram as a blue box. The battery store keeps energy for when the base is in shadow. From the battery store, power flows to the base: 60% goes to life support, 25% to the labs and 15% to lights.';
L('e5-diagram', 'english', 5, 'Reading diagrams and numbers in texts', 'AC v9 Year 5 English: Literacy (interpret texts that combine words, numbers and images)', [
  { t: 'Information texts often combine <b>words</b>, <b>diagrams</b> and <b>numbers</b>. Read them together.', vis: chain(['☀️', '▦ panels', '🔋 battery store', '🏠 base']) },
  { t: 'Arrows in a flow diagram show the <b>order</b> or <b>direction</b> things move.', vis: big('➡️ direction of flow') },
  { t: 'Percentages tell you how something is <b>shared</b>. All the parts add up to 100%.', vis: table([['Use', 'Share'], ['life support', '60%'], ['labs', '25%'], ['lights', '15%']]) },
], [T('Where does the electricity go straight after the panels?', ['the battery store', 'the lights', 'the labs', 'the Sun'], 'Follow the cables.', 'Cables carry the electricity to the battery store.', { psg: MP5, noSpeak: true }),
    T('What share of the power goes to life support?', ['60%', '25%', '15%', '100%'], 'Find the percentages.', 'The text says 60% goes to life support.', { psg: MP5, noSpeak: true })], RR);
Q('english', 5, 'e5-diagram', 'Why does the base need a battery store?', ['to keep energy for when the base is in shadow', 'to make sunlight', 'to cool the panels', 'to store rocks'], 'Find "keeps energy".', 'The battery store keeps energy for when the base is in shadow.', { psg: MP5, noSpeak: true });
Q('english', 5, 'e5-diagram', 'Which gets the smallest share of power?', ['lights', 'labs', 'life support', 'the panels'], 'Compare 60%, 25% and 15%.', 'Lights get 15%, the smallest share.', { psg: MP5, noSpeak: true });
Q('english', 5, 'e5-diagram', 'How is the battery store shown in the diagram?', ['as a blue box', 'as a red circle', 'as a yellow sun', 'it isn\'t shown'], 'The text describes it.', 'The text says it is shown as a blue box.', { psg: MP5, noSpeak: true });

const MP6 = 'The two messengers had raced across the plains for ten years. Swift always won, laughing as he passed the slower Tumble. One day, a dust storm hid the track. Swift charged ahead blindly and was soon lost. Tumble remembered every rock and dip she had passed, slowly, year after year. She found the way, then turned back to find Swift and led him home. That night, Swift didn\'t laugh. "Being fast," he said quietly, "isn\'t the same as knowing the way."';
L('e6-theme', 'english', 6, 'Theme: the big message', 'AC v9 Year 6 English: Literature (themes and messages)', [
  { t: 'A story\'s <b>theme</b> is its big message or lesson about life. It is usually not stated directly. You work it out.', vis: big('📖 ➜ 💡 message') },
  { t: 'Clues to the theme: how characters <b>change</b>, what they <b>learn</b>, and what they <b>say</b> at the end.', vis: chain(['character at start', 'problem', 'character changes', 'lesson']) },
  { t: 'Themes are often things like friendship, courage, honesty, or that there are different kinds of strength.', vis: big('🤝 💪 🧠') },
], [T('What is the theme of a story?', ['its big message or lesson', 'its title', 'its main character\'s name', 'the number of pages'], 'It is about life.', 'The theme is the big message of the story.', { psg: MP6, noSpeak: true }),
    T('How does Swift change by the end?', ['He stops laughing and learns a lesson.', 'He gets faster.', 'He leaves Tumble behind.', 'He doesn\'t change.'], 'Read the last lines.', 'Swift stops laughing and realises speed isn\'t everything.', { psg: MP6, noSpeak: true })], RR);
Q('english', 6, 'e6-theme', 'Which is the best statement of the theme?', ['Knowledge and patience can matter more than speed.', 'Dust storms are dangerous.', 'Running is fun.', 'Always race at night.'], 'What did Swift say at the end?', 'Swift\'s final words show the theme: knowing the way matters more than speed.', { psg: MP6, noSpeak: true });
Q('english', 6, 'e6-theme', 'Why could Tumble find the way?', ['She remembered every rock and dip she had passed slowly.', 'She had a map.', 'She was faster.', 'The storm stopped.'], 'Find "remembered".', 'Tumble remembered the track because she travelled it slowly.', { psg: MP6, noSpeak: true });
Q('english', 6, 'e6-theme', 'What does Tumble\'s choice to go back for Swift show about her?', ['She is kind.', 'She is selfish.', 'She is lost.', 'She is angry.'], 'She helped someone who laughed at her.', 'Going back to help shows kindness.', { psg: MP6, noSpeak: true });

const MP7a = 'I gripped the zipline handle and stared down into the black crater. My heart thumped. Somewhere below, the ice had waited in darkness for millions of years. I pushed off.';
const MP7b = 'Lena gripped the zipline handle and stared down into the black crater. Her heart thumped. Somewhere below, the ice had waited in darkness for millions of years. Back at the base, Commander Osei watched the screen nervously. Lena pushed off.';
const MP7 = `Version A: ${MP7a}\n\nVersion B: ${MP7b}`;
L('e7-narrator', 'english', 7, 'Point of view: who tells the story?', 'AC v9 Year 7 English: Literature (narrative point of view)', [
  { t: '<b>First person</b>: the narrator is a character and uses "I" and "me". We only know what they know and feel.', vis: big('"<b>I</b> pushed off."') },
  { t: '<b>Third person</b>: the narrator is outside the story and uses "he", "she", "they" and names. A third-person narrator can show several places and characters.', vis: big('"<b>Lena</b> pushed off."') },
  { t: 'Writers choose a point of view on purpose. First person feels close and personal. Third person can show more of the story world.', vis: table([['', 'First person', 'Third person'], ['pronouns', 'I, me, my', 'he, she, they, names'], ['can show other places?', 'not easily', 'yes']]) },
], [T('Which version is told in first person?', ['Version A', 'Version B', 'both', 'neither'], 'Look for "I".', 'Version A uses "I", so it is first person.', { psg: MP7, noSpeak: true }),
    T('What can Version B show that Version A cannot easily show?', ['what Commander Osei is doing back at the base', 'how Lena\'s heart felt', 'the black crater', 'the zipline'], 'Look for another place.', 'Version B\'s third-person narrator can show the commander at the base.', { psg: MP7, noSpeak: true })], RR);
Q('english', 7, 'e7-narrator', 'Which pronoun is a clue that a story is in first person?', ['I', 'she', 'they', 'he'], 'The narrator talks about themselves.', 'First person uses "I".', { psg: MP7, noSpeak: true });
Q('english', 7, 'e7-narrator', 'Why might a writer choose first person for this scene?', ['to make the reader feel close to the zipliner\'s fear', 'to show lots of other characters', 'to make it a poem', 'to make it longer'], 'Think about feelings.', 'First person puts the reader inside the character\'s feelings.', { psg: MP7, noSpeak: true });
Q('english', 7, 'e7-narrator', 'In Version B, who is the narrator?', ['someone outside the story', 'Lena', 'Commander Osei', 'the ice'], 'Does the narrator say "I"?', 'Version B is third person, told by a narrator outside the story.', { psg: MP7, noSpeak: true });

/* ======================= ICE CRATER ZIPLINE: HASS ======================= */
L('h3-climate2', 'hass', 3, 'Hot and cold places on Earth', 'AC v9 Year 3 HASS: Geography (climate zones and places)', [
  { t: 'Places near the <b>equator</b> are hot all year because the Sun is high in the sky. Places near the <b>poles</b> are cold because sunlight arrives at a low angle.', vis: big('🧊 pole · 🌴 equator · 🧊 pole') },
  { t: 'Earth has <b>climate zones</b>: tropical (hot and wet), arid (dry deserts), temperate (mild with four seasons) and polar (icy).', vis: table([['Zone', 'Example'], ['tropical', 'Darwin'], ['arid', 'central Australia'], ['temperate', 'Hobart'], ['polar', 'Antarctica']]) },
  { t: 'Australia has tropical, arid and temperate climates. Australia\'s Antarctic stations, like Mawson, are in the polar zone.', vis: big('🇦🇺 many climates') },
], [T('Why is it hot near the equator?', ['The Sun is high in the sky there.', 'There are more volcanoes.', 'It is closer to the Moon.', 'There is no air.'], 'Think about the Sun\'s angle.', 'Near the equator the Sun is high, so sunlight is strong.'),
    T('Which climate zone is Antarctica in?', ['polar', 'tropical', 'arid', 'temperate'], 'Icy.', 'Antarctica is in the polar zone.')], IC);
Q('hass', 3, 'h3-climate2', 'Which Australian city has a tropical climate?', ['Darwin', 'Hobart', 'Melbourne', 'Canberra'], 'It is in the far north.', 'Darwin, in the far north, is tropical.');
Q('hass', 3, 'h3-climate2', 'What is an arid climate like?', ['very dry, like a desert', 'icy all year', 'wet every day', 'snowy and windy'], 'Look at the table.', 'Arid climates are very dry.');
Q('hass', 3, 'h3-climate2', 'Where are the coldest places on Earth?', ['near the poles', 'at the equator', 'in the tropics', 'in deserts at midday'], 'Low sunlight.', 'The poles are coldest because sunlight arrives at a low angle.');

L('h4-magellan', 'hass', 4, 'Sailing around the world', 'AC v9 Year 4 HASS: History (world exploration)', [
  { t: 'In 1519, Ferdinand <b>Magellan</b> set out from Spain with five ships to find a western sea route to the Spice Islands.', vis: big('⛵⛵⛵⛵⛵ 1519') },
  { t: 'Magellan was killed in the Philippines in 1521. Juan Sebastián <b>Elcano</b> led the last ship, the Victoria, home to Spain in 1522.', vis: chain(['Spain 1519', 'South America', 'Pacific Ocean', 'Philippines 1521', 'Spain 1522']) },
  { t: 'It was the first voyage to sail all the way around the world. Only one ship and about 18 of the original crew made it back.', vis: big('🌏 first circumnavigation') },
], [T('Who led the last ship home in 1522?', ['Juan Sebastián Elcano', 'Ferdinand Magellan', 'James Cook', 'Abel Tasman'], 'Magellan had died.', 'Elcano led the Victoria home to Spain.'),
    T('What were the explorers looking for?', ['a western sea route to the Spice Islands', 'gold in Australia', 'the South Pole', 'a new planet'], 'Spices were very valuable.', 'They wanted a western route to the Spice Islands.')], { ...IC, flag: '"About 18 of the original crew made it back" follows the usual count of survivors on the Victoria in 1522; sources differ slightly. Worded "about".' });
Q('hass', 4, 'h4-magellan', 'In which year did Magellan\'s expedition set out?', ['1519', '1788', '1969', '1606'], 'Look at the first card.', 'The expedition set out in 1519.');
Q('hass', 4, 'h4-magellan', 'What does "circumnavigation" mean?', ['sailing all the way around the world', 'drawing a map', 'finding gold', 'building a ship'], 'Circum means around.', 'Circumnavigation means travelling all the way around.');
Q('hass', 4, 'h4-magellan', 'How many ships returned to Spain?', ['1', '5', '3', 'none'], 'Look at the last card.', 'Only one ship, the Victoria, returned.');

L('h5-migration', 'hass', 5, 'Coming to Australia', 'AC v9 Year 5 HASS: History (migration and how it shaped Australia)', [
  { t: '<b>Migration</b> means moving to live in a new country. Since 1788, millions of people from all over the world have migrated to Australia.', vis: big('🌏 ➜ 🇦🇺') },
  { t: 'Some came for gold in the 1850s, many came after World War II, and people keep arriving today. People migrate for work, safety, family or a new start.', vis: table([['Time', 'Example'], ['1850s', 'gold rush migrants, including from China'], ['after 1945', 'migrants from Europe, e.g. Italy and Greece'], ['today', 'migrants from many countries, e.g. India and China']]) },
  { t: 'Today, more than a quarter of Australians were born overseas. Migrants have shaped Australian food, languages and festivals.', vis: big('🍜 🍝 🥟 🎉') },
], [T('What does migration mean?', ['moving to live in a new country', 'going on a holiday', 'building a house', 'learning to swim'], 'Look at the first card.', 'Migration means moving to live in a new country.'),
    T('Why do people migrate?', ['for work, safety, family or a new start', 'only for holidays', 'because they have to every year', 'to visit the Moon'], 'Look at the second card.', 'People migrate for work, safety, family or a new start.')], { ...IC, flag: '"More than a quarter of Australians were born overseas" follows ABS figures (about 30% in recent years). Check the latest ABS release.' });
Q('hass', 5, 'h5-migration', 'Which event in the 1850s brought many migrants to Australia?', ['the gold rushes', 'the Moon landing', 'the First Fleet', 'the Olympics'], 'Look at the table.', 'The gold rushes of the 1850s brought many migrants.');
Q('hass', 5, 'h5-migration', 'How have migrants shaped life in Australia?', ['through food, languages and festivals', 'they haven\'t at all', 'by changing the weather', 'by moving the continents'], 'Look at the last card.', 'Migrants have shaped Australian food, languages and festivals.');
Q('hass', 5, 'h5-migration', 'After which war did many migrants come from Europe?', ['World War II', 'the Trojan War', 'the Hundred Years War', 'no war'], 'After 1945.', 'Many migrants came from Europe after World War II.');

L('h6-trade', 'hass', 6, 'Australia trades with the world', 'AC v9 Year 6 HASS: Geography and economics (Australia\'s connections with other countries)', [
  { t: '<b>Exports</b> are things a country sells to other countries. <b>Imports</b> are things it buys from them.', vis: big('📦➡️ export · ⬅️📦 import') },
  { t: 'Australia exports lots of <b>iron ore</b>, <b>coal</b>, natural gas, and farm products like beef and wheat. It imports things like cars, phones and fuel.', vis: table([['Exports', 'Imports'], ['iron ore', 'cars'], ['coal', 'phones and computers'], ['beef and wheat', 'refined fuel']]) },
  { t: 'China is Australia\'s biggest trading partner. Japan, the United States and South Korea are other big partners.', vis: big('🇨🇳 🇯🇵 🇺🇸 🇰🇷') },
], [T('What is an export?', ['something a country sells to another country', 'something a country buys', 'a type of ship', 'a tax'], 'Ex means out.', 'Exports are goods sold to other countries.'),
    T('Which of these is a big Australian export?', ['iron ore', 'cars', 'phones', 'refined fuel'], 'It comes from mines in Western Australia.', 'Iron ore is one of Australia\'s biggest exports.')], { ...IC, flag: 'Trading partners and main exports follow DFAT trade statistics (China is the largest two-way partner). These can change; check the latest DFAT "Trade and investment at a glance".' });
Q('hass', 6, 'h6-trade', 'Which country is Australia\'s biggest trading partner?', ['China', 'France', 'Brazil', 'Canada'], 'Look at the last card.', 'China is Australia\'s biggest trading partner.', { flag: 'DFAT figures; can change over time.' });
Q('hass', 6, 'h6-trade', 'A car made in Japan and sold in Australia is an Australian…', ['import', 'export', 'colony', 'law'], 'Australia is buying it.', 'Australia buys it from Japan, so it is an import.');
Q('hass', 6, 'h6-trade', 'Why do countries trade?', ['to get things they can\'t make or grow easily, and to sell what they have', 'to make the ocean bigger', 'because it is the law everywhere', 'to stop making things'], 'Swapping helps everyone.', 'Trade lets countries sell what they produce and buy what they need.');

L('h7-china', 'hass', 7, 'Ancient China', 'AC v9 Year 7 HASS: History (the ancient world: China)', [
  { t: 'In 221 BC, <b>Qin Shi Huang</b> united China and became its first emperor. He was buried with the <b>Terracotta Army</b>, thousands of life-sized clay soldiers.', vis: big('🗿🗿🗿 Terracotta Army') },
  { t: 'Long walls were built to protect the north. Later dynasties joined and rebuilt them into what we call the <b>Great Wall</b>.', vis: big('🧱 Great Wall') },
  { t: 'Ancient China gave the world inventions like <b>paper</b>, the magnetic <b>compass</b> and <b>silk</b>. The <b>Silk Road</b> trade routes linked China with Central Asia and Europe.', vis: table([['Invention', 'Use'], ['paper', 'writing and records'], ['compass', 'finding direction'], ['silk', 'fine cloth for trade']]) },
], [T('Who was the first emperor of a united China?', ['Qin Shi Huang', 'Julius Caesar', 'Tutankhamun', 'Marco Polo'], 'Look at the first card.', 'Qin Shi Huang became the first emperor in 221 BC.'),
    T('What was the Silk Road?', ['trade routes linking China with Central Asia and Europe', 'a road paved with silk', 'a river', 'a wall'], 'It was about trade.', 'The Silk Road was a network of trade routes.')], { ...IC, flag: 'The Terracotta Army was found in 1974 near Xi\'an; "thousands" follows common estimates (about 8,000 figures). Check you are happy with the wording.' });
Q('hass', 7, 'h7-china', 'Which of these was invented in ancient China?', ['paper', 'the telephone', 'the aeroplane', 'the internet'], 'You write on it.', 'Paper was invented in ancient China.');
Q('hass', 7, 'h7-china', 'What is the Terracotta Army?', ['thousands of life-sized clay soldiers buried with the first emperor', 'a modern army', 'a type of tea', 'a festival'], 'Terracotta is baked clay.', 'It is an army of clay soldiers buried with Qin Shi Huang.');
Q('hass', 7, 'h7-china', 'Why was the magnetic compass useful?', ['for finding direction', 'for measuring weight', 'for telling the time', 'for cooking'], 'North, south, east, west.', 'A compass helps people find direction.');

/* ======================= SOLAR FARM: DIGITAL TECHNOLOGIES ======================= */
L('d3-hardware', 'digital', 3, 'Hardware and software', 'AC v9 Year 3 Digital Technologies: Digital systems (hardware and software)', [
  { t: '<b>Hardware</b> is the parts of a digital system you can touch: screen, keyboard, mouse, camera, speakers.', vis: big('🖥️ ⌨️ 🖱️ 📷') },
  { t: '<b>Software</b> is the programs and apps that tell the hardware what to do: games, drawing apps, web browsers.', vis: big('📱 apps = software') },
  { t: 'They work together. A camera (hardware) needs a camera app (software) to take a photo.', vis: table([['Hardware', 'Software'], ['camera', 'camera app'], ['screen', 'game'], ['microphone', 'voice recorder app']]) },
], [T('Which of these is hardware?', ['a keyboard', 'a game app', 'a web browser', 'a drawing program'], 'You can touch it.', 'A keyboard is hardware.'),
    T('Which of these is software?', ['a drawing app', 'a mouse', 'a screen', 'a speaker'], 'A program.', 'A drawing app is software.')], SF);
Q('digital', 3, 'd3-hardware', 'An iPad\'s touch screen is…', ['hardware', 'software', 'an app', 'a password'], 'Can you touch it?', 'The touch screen is a physical part, so it is hardware.');
Q('digital', 3, 'd3-hardware', 'What does software do?', ['tells the hardware what to do', 'keeps the computer cool', 'holds the screen on', 'makes electricity'], 'Programs give instructions.', 'Software gives the hardware instructions.');
Q('digital', 3, 'd3-hardware', 'Which pair works together to record your voice?', ['a microphone and a recorder app', 'a mouse and a game', 'a screen and a ruler', 'a keyboard and a speaker cable'], 'Hardware + software.', 'A microphone (hardware) and a recorder app (software) record your voice.');

L('d4-footprint', 'digital', 4, 'Your digital footprint', 'AC v9 Year 4 Digital Technologies: Privacy and security (digital footprints)', [
  { t: 'Your <b>digital footprint</b> is the trail of information you leave online: posts, photos, comments and searches.', vis: big('👣 ➜ 💻') },
  { t: 'Things posted online can be <b>copied</b> and <b>shared</b>, and may be very hard to delete.', vis: big('📸 ➜ 📤📤📤') },
  { t: 'Before posting, THINK: is it True, Helpful, Inspiring, Necessary, Kind? Never share your full name, address, school or phone number with strangers.', vis: table([['Keep private', 'Why'], ['home address', 'safety'], ['school name', 'safety'], ['passwords', 'security']]) },
], [T('What is a digital footprint?', ['the trail of information you leave online', 'a shoe print on a screen', 'a type of virus', 'a computer\'s size'], 'Look at the first card.', 'It is the trail of information you leave online.'),
    T('Which should you keep private online?', ['your home address', 'your favourite colour', 'your favourite planet', 'that you like dogs'], 'What could help a stranger find you?', 'Your home address should always stay private.')], SF);
Q('digital', 4, 'd4-footprint', 'Why should you think before posting a photo?', ['It can be copied and shared, and is hard to delete.', 'Photos use up electricity.', 'Photos are always deleted after a day.', 'It doesn\'t matter.'], 'Look at the second card.', 'Posts can spread and be very hard to remove.');
Q('digital', 4, 'd4-footprint', 'A stranger in a game chat asks which school you go to. What should you do?', ['Don\'t answer, and tell a trusted grown-up.', 'Tell them.', 'Send a photo of your uniform.', 'Give them your address instead.'], 'Keep personal details private.', 'Never share personal details with strangers; tell a trusted grown-up.');
Q('digital', 4, 'd4-footprint', 'In THINK, what does the K stand for?', ['Kind', 'Keep', 'Know', 'Kick'], 'Be nice.', 'K stands for Kind.');

L('d5-andor', 'digital', 5, 'Decisions with AND, OR and NOT', 'AC v9 Year 5 Digital Technologies: Algorithms (branching with conditions)', [
  { t: 'Programs make decisions with conditions. <b>AND</b> means both must be true. <b>OR</b> means at least one must be true.', vis: big('AND = both · OR = either') },
  { t: 'IF it is daytime AND the panel is clean, THEN make full power. IF it is night OR the panel is covered, THEN use the battery.', vis: table([['Daytime?', 'Clean?', 'AND result'], ['yes', 'yes', 'true'], ['yes', 'no', 'false'], ['no', 'yes', 'false']]) },
  { t: '<b>NOT</b> flips true and false. IF NOT raining, THEN go outside.', vis: big('NOT true = false') },
], [T('"IF sunny AND warm THEN swim." It is sunny but cold. Do you swim?', ['No', 'Yes', 'Only for 5 minutes', 'Twice'], 'AND needs both to be true.', 'It is not warm, so "sunny AND warm" is false. No swim.'),
    T('"IF tired OR sick THEN rest." You are tired but not sick. Do you rest?', ['Yes', 'No', 'Only if it rains', 'Never'], 'OR needs at least one.', 'Tired is true, so "tired OR sick" is true. Rest.')], SF);
Q('digital', 5, 'd5-andor', 'Which word means BOTH conditions must be true?', ['AND', 'OR', 'NOT', 'ELSE'], 'Both…', 'AND needs both conditions to be true.');
Q('digital', 5, 'd5-andor', '"IF NOT dark THEN turn off the lights." It is dark. Are the lights turned off?', ['No', 'Yes', 'Half of them', 'They explode'], 'NOT dark is false when it is dark.', 'It is dark, so "NOT dark" is false and the lights stay on.');
Q('digital', 5, 'd5-andor', '"IF the battery is low OR it is night THEN charge." It is daytime and the battery is low. Does it charge?', ['Yes', 'No', 'Only at night', 'Only on Mercury'], 'OR needs just one.', 'The battery is low, so the condition is true: it charges.');

L('d6-formula', 'digital', 6, 'Spreadsheet formulas', 'AC v9 Year 6 Digital Technologies: Data (use software to manipulate and calculate data)', [
  { t: 'A <b>spreadsheet</b> is a grid of <b>cells</b>. Each cell has an address: column letter then row number, like <b>B3</b>.', vis: table([['', 'A', 'B'], ['1', 'Day', 'Power (kWh)'], ['2', 'Mon', '12'], ['3', 'Tue', '15']]) },
  { t: 'A <b>formula</b> starts with <b>=</b> and calculates for you. =B2+B3 adds the two cells: 12 + 15 = <b>27</b>.', vis: big('=B2+B3 ➜ 27') },
  { t: '=SUM(B2:B8) adds every cell from B2 to B8. If a number changes, the formula updates automatically.', vis: big('=SUM(B2:B8)') },
], [T('What does every spreadsheet formula start with?', ['=', '+', '#', '?'], 'Equals…', 'Formulas start with an equals sign.'),
    T('In the table, what is in cell B3?', ['15', '12', 'Tue', 'Day'], 'Column B, row 3.', 'Cell B3 holds 15.')], SF);
Q('digital', 6, 'd6-formula', 'B2 holds 12 and B3 holds 15. What does =B3-B2 show?', ['3', '27', '12', '15'], 'Subtract.', '15 − 12 = 3.');
Q('digital', 6, 'd6-formula', 'What does =SUM(B2:B8) do?', ['adds all the cells from B2 to B8', 'multiplies B2 by B8', 'deletes B2 to B8', 'sorts the column'], 'Sum means total.', 'SUM adds every cell in the range.');
Q('digital', 6, 'd6-formula', 'Why use a formula instead of typing the answer?', ['It updates automatically if the numbers change.', 'It looks fancier.', 'It uses more paper.', 'Formulas are never correct.'], 'Think about changes.', 'Formulas recalculate automatically when data changes.');

L('d7-func', 'digital', 7, 'Functions: reusable code', 'AC v9 Year 7 Digital Technologies: Algorithms and implementation (modular programs)', [
  { t: 'A <b>function</b> is a named block of code you can use again and again. You write it once and <b>call</b> it whenever you need it.', vis: big('define once ➜ call many times') },
  { t: 'Functions can take <b>inputs</b> (parameters) and give back an <b>output</b> (return value).', vis: big('area(4, 5) ➜ 20') },
  { t: 'Functions make programs shorter, easier to read and easier to fix: fix the function once and every call is fixed.', vis: table([['Without functions', 'With functions'], ['same code copied 10 times', 'one function, called 10 times'], ['fix 10 places', 'fix 1 place']]) },
], [T('What is a function?', ['a named block of code you can reuse', 'a type of computer', 'a password', 'an error'], 'Write once, use many times.', 'A function is reusable named code.'),
    T('A function rectArea(l, w) returns l × w. What does rectArea(3, 7) return?', ['21', '10', '37', '4'], 'Multiply the inputs.', '3 × 7 = 21.')], SF);
Q('digital', 7, 'd7-func', 'What are the inputs to a function called?', ['parameters', 'outputs', 'loops', 'bugs'], 'They go inside the brackets.', 'Inputs to a function are called parameters.');
Q('digital', 7, 'd7-func', 'A function double(n) returns n × 2. What is double(double(3))?', ['12', '6', '9', '5'], 'Work from the inside out.', 'double(3) = 6, then double(6) = 12.');
Q('digital', 7, 'd7-func', 'Why are functions useful when fixing bugs?', ['You fix the code in one place and every call is fixed.', 'They stop all bugs forever.', 'They make code longer.', 'You don\'t need to test.'], 'One place to fix.', 'Fixing a function fixes it everywhere it is called.');

/* ======================= CRATER RIM ROVER: LANGUAGE (animals) ======================= */
const ANIMALS = {
  fr: { cat: 'le chat', dog: 'le chien', bird: "l'oiseau", horse: 'le cheval', rabbit: 'le lapin' },
  es: { cat: 'el gato', dog: 'el perro', bird: 'el pájaro', horse: 'el caballo', rabbit: 'el conejo' },
  de: { cat: 'die Katze', dog: 'der Hund', bird: 'der Vogel', horse: 'das Pferd', rabbit: 'das Kaninchen' },
  zh: { cat: '猫|māo', dog: '狗|gǒu', bird: '鸟|niǎo', horse: '马|mǎ', rabbit: '兔子|tùzi' },
  ja: { cat: 'ねこ|neko', dog: 'いぬ|inu', bird: 'とり|tori', horse: 'うま|uma', rabbit: 'うさぎ|usagi' },
};
for (const [lc, D] of Object.entries(ANIMALS)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]);
  const fl = LANGDATA[lc].flag; const extra = fl ? { flag: fl } : {};
  L(`l-${lc}-6`, 'language', 0, `${name}: animals`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Pets: cat = ${w('cat')}, dog = ${w('dog')}, rabbit = ${w('rabbit')}.`, vis: big('🐱 🐶 🐰') },
    { t: `More animals: bird = ${w('bird')}, horse = ${w('horse')}. The planet Mercury is named after a speedy messenger, as fast as a ${w('horse')}!`, vis: big('🐦 🐴') },
    { t: 'Next time you see an animal, try saying its name out loud.', vis: big('👀 ➜ 🗣️') },
  ], [T(`What does ${w('dog')} mean?`, ['dog', 'cat', 'horse', 'bird'], 'Look for the 🐶.', `${w('dog')} means dog.`, { lang: lc }),
      T('How do you say "cat"?', [w('cat'), w('dog'), w('rabbit'), w('bird')], 'Look for the 🐱.', `Cat is ${w('cat')}.`, { lang: lc })], { lang: lc, shared: true, ...RR, ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-6`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('horse')} mean?`, ['horse', 'dog', 'rabbit', 'cat'], 'Look for the 🐴.', `${w('horse')} means horse.`);
  LQ(`How do you say "bird" in ${name}?`, [w('bird'), w('cat'), w('horse'), w('dog')], 'Look for the 🐦.', `Bird is ${w('bird')}.`);
  LQ(`What does ${w('rabbit')} mean?`, ['rabbit', 'bird', 'cat', 'horse'], 'Look for the 🐰.', `${w('rabbit')} means rabbit.`);
  LQ(`How do you say "dog" in ${name}?`, [w('dog'), w('rabbit'), w('bird'), w('cat')], 'Look for the 🐶.', `Dog is ${w('dog')}.`);
}
