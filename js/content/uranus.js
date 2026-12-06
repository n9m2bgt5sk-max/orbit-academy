// Uranus (Miranda Base): Verona Cliff Climb, Crystal Field, Ice Rover Loop and Uranus View Jet Run lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Uranus facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain } from './vis.js';

const VC = { zone: 'verona' }, CF = { zone: 'crystals' }, IL = { zone: 'icerover' }, UV = { zone: 'skyview' };

/* ======================= VERONA CLIFF CLIMB: SCIENCE (Uranus and space) ======================= */
L('s3-uranus', 'science', 3, 'Uranus: the sideways planet', 'AC v9 Year 3 Science: Earth and space sciences (Earth and other planets)', [
  { t: 'Uranus is the <b>seventh</b> planet from the Sun. It is an <b>ice giant</b>: a big planet made mostly of icy materials, with a thick cloudy sky.', vis: big('🩵 ice giant') },
  { t: 'Uranus is tipped over on its <b>side</b>. It rolls around the Sun like a ball, instead of spinning like a top.', vis: big('🌍 spins like a top · 🩵 rolls on its side') },
  { t: 'Uranus looks <b>blue-green</b> because a gas called methane in its air soaks up red light.', vis: big('🔴 soaked up ➜ 🩵 we see blue-green') },
], [T('What is special about how Uranus spins?', ['It is tipped over on its side.', 'It does not spin at all.', 'It spins faster than light.', 'It spins only at night.'], 'Look at the second card.', 'Uranus is tipped on its side.'),
    T('What colour is Uranus?', ['blue-green', 'red', 'yellow', 'purple'], 'Look at the last card.', 'Uranus looks blue-green.')], VC);
Q('science', 3, 's3-uranus', 'Which number planet from the Sun is Uranus?', ['seventh', 'third', 'fifth', 'ninth'], 'It comes after Saturn.', 'Uranus is the seventh planet.');
Q('science', 3, 's3-uranus', 'What kind of planet is Uranus?', ['an ice giant', 'a rocky planet like Earth', 'a star', 'a dwarf planet'], 'Look at the first card.', 'Uranus is an ice giant.');
Q('science', 3, 's3-uranus', 'Where is your base in the Uranus zone?', ['on Miranda, a moon of Uranus', 'on Uranus\'s clouds', 'on the Sun', 'on Saturn'], 'Uranus has no solid ground.', 'The base is on Miranda, one of Uranus\'s moons.');

L('s4-telescopes', 'science', 4, 'Telescopes', 'AC v9 Year 4 Science: Science as a human endeavour (how tools help us observe)', [
  { t: 'A <b>telescope</b> collects more light than your eye, so faint and far-away things look brighter and bigger.', vis: big('🔭 more light = see more') },
  { t: 'In 1781 William Herschel used a telescope he built himself to discover <b>Uranus</b>, the first planet found with a telescope.', vis: big('🔭 1781 Uranus') },
  { t: 'Today, big telescopes sit on mountains or float in space, like the James Webb Space Telescope. Australia has the Anglo-Australian Telescope at Siding Spring in NSW.', vis: table([['Telescope', 'Where'], ['James Webb', 'in space'], ['Anglo-Australian Telescope', 'Siding Spring, NSW'], ['Parkes radio telescope', 'Parkes, NSW']]) },
], [T('What does a telescope do?', ['collects more light so faint things look brighter', 'makes noise', 'measures temperature', 'stops light'], 'Look at the first card.', 'A telescope gathers more light than your eye.'),
    T('Who discovered Uranus?', ['William Herschel', 'Galileo', 'Captain Cook', 'Isaac Newton'], 'Look at the second card.', 'William Herschel discovered Uranus in 1781.')], VC);
Q('science', 4, 's4-telescopes', 'Which telescope is out in space?', ['the James Webb Space Telescope', 'the Parkes radio telescope', 'the Anglo-Australian Telescope', 'a backyard telescope'], 'Look at the table.', 'James Webb orbits in space.');
Q('science', 4, 's4-telescopes', 'Why are telescopes often built on mountains?', ['The air is thinner and clearer up high.', 'Mountains are closer to the Moon.', 'It is warmer there.', 'So they are hidden.'], 'Less air to look through.', 'High up there is less air and cloud to blur the view.');
Q('science', 4, 's4-telescopes', 'Uranus was the first planet discovered…', ['with a telescope', 'by a spacecraft', 'by the Romans', 'by a robot'], 'Look at the second card.', 'Uranus was the first planet found with a telescope.');

L('s5-planetorder', 'science', 5, 'The order of the planets', 'AC v9 Year 5 Science: Earth and space sciences (the solar system)', [
  { t: 'From the Sun outwards: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.', vis: chain(['☀️', 'Me', 'V', 'E', 'Ma', 'J', 'S', 'U', 'N']) },
  { t: 'A memory trick: "<b>M</b>y <b>V</b>ery <b>E</b>xcited <b>M</b>other <b>J</b>ust <b>S</b>erved <b>U</b>s <b>N</b>oodles."', vis: big('🍜 My Very Excited Mother…') },
  { t: 'The first four are small <b>rocky</b> planets. The next two are <b>gas giants</b>. The last two are <b>ice giants</b>.', vis: table([['Group', 'Planets'], ['rocky', 'Mercury, Venus, Earth, Mars'], ['gas giants', 'Jupiter, Saturn'], ['ice giants', 'Uranus, Neptune']]) },
], [T('Which planet comes after Saturn?', ['Uranus', 'Jupiter', 'Neptune', 'Mars'], 'U comes after S in the trick.', 'Uranus comes after Saturn.'),
    T('Which planets are ice giants?', ['Uranus and Neptune', 'Jupiter and Saturn', 'Earth and Mars', 'Mercury and Venus'], 'Look at the table.', 'Uranus and Neptune are the ice giants.')], VC);
Q('science', 5, 's5-planetorder', 'Which is the fourth planet from the Sun?', ['Mars', 'Earth', 'Jupiter', 'Venus'], 'My Very Excited Mother…', 'Mercury, Venus, Earth, Mars: Mars is fourth.');
Q('science', 5, 's5-planetorder', 'Which planet is farthest from the Sun?', ['Neptune', 'Uranus', 'Saturn', 'Pluto'], 'N for Noodles.', 'Neptune is the farthest planet. Pluto is a dwarf planet.');
Q('science', 5, 's5-planetorder', 'What type of planet is Mars?', ['rocky', 'gas giant', 'ice giant', 'a star'], 'Look at the table.', 'Mars is one of the four rocky planets.');

L('s6-planettypes', 'science', 6, 'Comparing planets', 'AC v9 Year 6 Science: Earth and space sciences (features of the planets)', [
  { t: 'Scientists sort planets by what they are made of. <b>Rocky</b> planets have solid surfaces. <b>Gas giants</b> are mostly hydrogen and helium. <b>Ice giants</b> have lots of water, methane and ammonia ices.', vis: table([['Type', 'Made mostly of', 'Solid surface?'], ['rocky', 'rock and metal', 'yes'], ['gas giant', 'hydrogen and helium', 'no'], ['ice giant', 'icy materials', 'no']]) },
  { t: 'Every giant planet has <b>rings</b> and many <b>moons</b>. The rocky planets have few or no moons and no rings.', vis: big('💍 giants only') },
  { t: 'The outer planets are colder because they are far from the Sun.', vis: big('☀️ near = hot · far = cold') },
], [T('Which planet type has a solid surface?', ['rocky', 'gas giant', 'ice giant', 'none of them'], 'Look at the table.', 'Rocky planets have solid surfaces.'),
    T('Which planets have rings?', ['all four giant planets', 'only Saturn', 'only Earth', 'all eight planets'], 'Look at the second card.', 'All four giants have rings.')], VC);
Q('science', 6, 's6-planettypes', 'Jupiter and Saturn are mostly made of…', ['hydrogen and helium', 'rock and metal', 'water', 'iron'], 'Look at the table.', 'Gas giants are mostly hydrogen and helium.');
Q('science', 6, 's6-planettypes', 'Why are the outer planets so cold?', ['They are far from the Sun.', 'They have no moons.', 'They spin slowly.', 'They are rocky.'], 'Look at the last card.', 'Distance from the Sun makes them cold.');
Q('science', 6, 's6-planettypes', 'Which planet is rocky?', ['Venus', 'Uranus', 'Saturn', 'Neptune'], 'Inner planets are rocky.', 'Venus is one of the four rocky planets.');

L('s7-lighttime', 'science', 7, 'How long light takes to travel', 'AC v9 Year 7 Science: Earth and space sciences and physical sciences (scale of the solar system)', [
  { t: 'Light is the fastest thing in the universe. It travels about <b>300,000 km every second</b>.', vis: big('💡 300,000 km/s') },
  { t: 'Even so, space is huge. Sunlight takes about <b>8 minutes</b> to reach Earth, and about <b>2 hours 40 minutes</b> to reach Uranus.', vis: table([['From the Sun to', 'Light takes about'], ['Earth', '8 minutes'], ['Jupiter', '43 minutes'], ['Uranus', '2 h 40 min'], ['Neptune', '4 h 10 min']]) },
  { t: 'Radio messages travel at the speed of light, so controllers must wait hours to hear back from distant probes.', vis: big('📡 ➜ 🛰️ hours later') },
], [T('About how fast does light travel?', ['300,000 km per second', '300 km per hour', '1,000 km per day', '3 km per second'], 'Look at the first card.', 'Light travels about 300,000 km every second.'),
    T('About how long does sunlight take to reach Earth?', ['8 minutes', '8 seconds', '8 hours', '8 days'], 'Look at the table.', 'About 8 minutes.')], { ...VC, flag: 'Light-travel times are averages (they change as distances change): Jupiter about 43 min, Uranus about 2 h 40 min, Neptune about 4 h 10 min.' });
Q('science', 7, 's7-lighttime', 'Why can\'t mission controllers drive a Uranus probe in real time?', ['Radio messages take hours to get there and back.', 'Radios don\'t work in space.', 'Uranus has no air.', 'The probe has no camera.'], 'Look at the last card.', 'Signals take hours each way.');
Q('science', 7, 's7-lighttime', 'Light takes about 8 minutes to reach Earth. If the Sun suddenly went dark, when would we notice?', ['about 8 minutes later', 'straight away', 'next year', 'never'], 'Light needs time to travel.', 'The last light would still be travelling for about 8 minutes.');
Q('science', 7, 's7-lighttime', 'Which planet does sunlight take longest to reach?', ['Neptune', 'Uranus', 'Jupiter', 'Earth'], 'The farthest one.', 'Neptune is farthest, so light takes longest to get there.');

/* ======================= CRYSTAL FIELD: SCIENCE (Earth and general) ======================= */
L('s3-crystals', 'science', 3, 'Crystals', 'AC v9 Year 3 Science: Chemical sciences (observable properties of materials)', [
  { t: 'A <b>crystal</b> is a solid whose tiny particles are lined up in a neat repeating pattern. That is why crystals have flat faces and sharp edges.', vis: big('💎 flat faces') },
  { t: 'Salt, sugar, snowflakes and many gemstones are crystals. Look at salt with a magnifying glass and you can see tiny cubes!', vis: table([['Crystal', 'Shape'], ['salt', 'cubes'], ['snowflake', 'six points'], ['quartz', 'six-sided columns']]) },
  { t: 'You can grow sugar or salt crystals by letting salty or sugary water slowly dry out.', vis: big('🧂💧 ➜ ☀️ ➜ 💎') },
], [T('What shape are salt crystals?', ['cubes', 'spheres', 'stars', 'rings'], 'Look at the table.', 'Salt crystals are tiny cubes.'),
    T('How many points does a snowflake usually have?', ['six', 'four', 'three', 'ten'], 'Look at the table.', 'Snowflakes usually have six points.')], CF);
Q('science', 3, 's3-crystals', 'Which of these is a crystal?', ['a grain of salt', 'a piece of wool', 'a puddle', 'a cloud'], 'Look at the second card.', 'Salt is made of crystals.');
Q('science', 3, 's3-crystals', 'Why do crystals have flat faces?', ['Their particles line up in a neat pattern.', 'Someone polishes them.', 'They are made of glass.', 'They are always frozen.'], 'Look at the first card.', 'The neat pattern of particles makes flat faces.');
Q('science', 3, 's3-crystals', 'How can you grow salt crystals?', ['let salty water slowly dry out', 'freeze sand', 'boil a rock', 'shake a jar of air'], 'Look at the last card.', 'As the water evaporates, salt crystals form.');

L('s4-plastics', 'science', 4, 'Plastics and their problems', 'AC v9 Year 4 Science: Chemical sciences (properties and uses of materials)', [
  { t: '<b>Plastic</b> is a useful material: it is light, waterproof, strong and can be moulded into almost any shape.', vis: big('🧴 light · waterproof · strong') },
  { t: 'But most plastic takes a very long time to break down. Plastic rubbish can end up in rivers and oceans, where animals like turtles may mistake it for food.', vis: big('🐢 + 🛍️ = ⚠️') },
  { t: 'We can help by choosing reusable bags and bottles, and recycling plastics correctly.', vis: table([['Instead of', 'Try'], ['plastic bags', 'reusable bags'], ['plastic water bottles', 'a refillable bottle'], ['plastic straws', 'no straw or a reusable one']]) },
], [T('Why is plastic useful?', ['It is light, waterproof and strong.', 'It breaks down in a day.', 'It is food for animals.', 'It is made from ice.'], 'Look at the first card.', 'Plastic is light, waterproof and strong.'),
    T('Why is plastic rubbish a problem in the ocean?', ['Animals can mistake it for food.', 'It makes the water warmer.', 'Fish like to eat it safely.', 'It turns into sand quickly.'], 'Look at the second card.', 'Animals like turtles may eat it by mistake.')], CF);
Q('science', 4, 's4-plastics', 'Which choice reduces plastic waste?', ['using a refillable water bottle', 'buying more plastic bottles', 'using two plastic bags', 'throwing plastic in the river'], 'Look at the table.', 'A refillable bottle can be used again and again.');
Q('science', 4, 's4-plastics', 'Which property makes plastic good for raincoats?', ['waterproof', 'see-through', 'heavy', 'magnetic'], 'Rain shouldn\'t get through.', 'Plastic is waterproof.');
Q('science', 4, 's4-plastics', 'Why does plastic last so long in the environment?', ['It takes a very long time to break down.', 'It is alive.', 'It grows back.', 'It is protected by law.'], 'Look at the second card.', 'Most plastics take a very long time to break down.');

L('s5-fossils', 'science', 5, 'Fossils', 'AC v9 Year 5 Science: Biological sciences and Earth and space sciences (evidence of past life)', [
  { t: 'A <b>fossil</b> is the remains or trace of a living thing from long ago, preserved in rock.', vis: big('🦴 ➜ 🪨') },
  { t: 'Most fossils form when a plant or animal is quickly buried in mud or sand. Over millions of years the layers harden into rock.', vis: chain(['buried', 'layers build up', 'rock forms', 'fossil']) },
  { t: 'Australia has famous fossil sites, like the dinosaur footprints at Lark Quarry in Queensland and the Riversleigh fossils in northern Queensland.', vis: big('🦕 Lark Quarry, Qld') },
], [T('What is a fossil?', ['remains or traces of ancient life preserved in rock', 'a type of crystal', 'a living animal', 'a new rock made last year'], 'Look at the first card.', 'A fossil is evidence of ancient life in rock.'),
    T('How do most fossils start to form?', ['The living thing is quickly buried in mud or sand.', 'It is frozen in a fridge.', 'It is struck by lightning.', 'It floats in the air.'], 'Look at the second card.', 'Quick burial in mud or sand helps preserve it.')], CF);
Q('science', 5, 's5-fossils', 'Which famous Queensland site has dinosaur footprints?', ['Lark Quarry', 'Uluru', 'Bondi Beach', 'Kakadu'], 'Look at the last card.', 'Lark Quarry in Queensland has dinosaur footprints.');
Q('science', 5, 's5-fossils', 'What can fossils tell scientists?', ['what living things were like long ago', 'tomorrow\'s weather', 'how to fly', 'nothing'], 'They are evidence of the past.', 'Fossils show what ancient life was like.');
Q('science', 5, 's5-fossils', 'Which is a trace fossil (not a body part)?', ['a footprint', 'a bone', 'a tooth', 'a shell'], 'It shows what the animal did.', 'Footprints are trace fossils.');

L('s6-energyforms', 'science', 6, 'Forms of energy', 'AC v9 Year 6 Science: Physical sciences (energy transfer and transformation)', [
  { t: 'Energy comes in many forms: <b>light</b>, <b>heat</b>, <b>sound</b>, <b>movement</b> (kinetic), <b>electrical</b>, <b>chemical</b> (stored in food and batteries).', vis: big('💡 🔥 🔊 🏃 ⚡ 🔋') },
  { t: 'Energy can be <b>transformed</b> from one form to another. A torch turns chemical energy (battery) into electrical energy, then light (and some heat).', vis: chain(['🔋 chemical', '⚡ electrical', '💡 light + heat']) },
  { t: 'Energy is never used up; it just changes form. Often some becomes heat we don\'t want.', vis: big('🔁 changes form') },
], [T('What energy is stored in a battery?', ['chemical', 'sound', 'light', 'movement'], 'Look at the first card.', 'Batteries store chemical energy.'),
    T('A torch turns electrical energy into…', ['light and heat', 'sound only', 'food', 'wind'], 'Look at the second card.', 'The bulb makes light and some heat.')], CF);
Q('science', 6, 's6-energyforms', 'A speaker changes electrical energy into…', ['sound', 'light', 'chemical', 'heat only'], 'You hear it.', 'Speakers turn electrical energy into sound.');
Q('science', 6, 's6-energyforms', 'What energy does a moving buggy have?', ['kinetic (movement)', 'sound only', 'stored chemical only', 'none'], 'It is moving.', 'Moving objects have kinetic energy.');
Q('science', 6, 's6-energyforms', 'Where does the energy in food come from, originally?', ['the Sun, captured by plants', 'the fridge', 'the oven', 'the Moon'], 'Plants make food using light.', 'Plants capture the Sun\'s energy and store it as chemical energy.');

L('s7-eclipses', 'science', 7, 'Eclipses', 'AC v9 Year 7 Science: Earth and space sciences (the Sun, Earth and Moon system)', [
  { t: 'A <b>solar eclipse</b> happens when the Moon passes between the Sun and Earth, blocking the Sun. It can only happen at <b>new moon</b>.', vis: big('☀️ 🌑 🌍') },
  { t: 'A <b>lunar eclipse</b> happens when Earth passes between the Sun and the Moon, and Earth\'s shadow falls on the Moon. It can only happen at <b>full moon</b>.', vis: big('☀️ 🌍 🌕') },
  { t: 'During a total lunar eclipse the Moon often looks red, because Earth\'s air bends some red sunlight onto it. Never look straight at the Sun, even during a solar eclipse.', vis: big('🌕 ➜ 🔴 blood moon') },
], [T('What blocks the Sun in a solar eclipse?', ['the Moon', 'Earth', 'a cloud', 'Jupiter'], 'Look at the first card.', 'The Moon blocks the Sun.'),
    T('At what phase can a lunar eclipse happen?', ['full moon', 'new moon', 'first quarter', 'any time'], 'Look at the second card.', 'Lunar eclipses happen at full moon.')], CF);
Q('science', 7, 's7-eclipses', 'Why does the Moon look red in a total lunar eclipse?', ['Earth\'s air bends red sunlight onto it.', 'The Moon gets hot.', 'It is covered in rust.', 'It reflects Mars.'], 'Look at the last card.', 'Earth\'s atmosphere bends red light into its shadow.');
Q('science', 7, 's7-eclipses', 'In a lunar eclipse, what is between the Sun and the Moon?', ['Earth', 'Venus', 'the Moon', 'nothing'], 'Earth\'s shadow falls on the Moon.', 'Earth is in the middle.');
Q('science', 7, 's7-eclipses', 'What is the safe way to watch a solar eclipse?', ['use proper eclipse glasses or a pinhole projector', 'stare at it', 'use sunglasses only', 'look through binoculars'], 'Never look straight at the Sun.', 'Only special eclipse glasses or indirect viewing are safe.');

/* ======================= ICE ROVER LOOP: GRAMMAR ======================= */
L('e3-andbutso', 'english', 3, 'Joining words: and, but, so', 'AC v9 Year 3 English: Language (compound sentences with coordinating conjunctions)', [
  { t: 'Joining words (conjunctions) link two ideas into one sentence.', vis: big('and · but · so') },
  { t: '<b>and</b> adds an idea. <b>but</b> shows a difference. <b>so</b> shows a result.', vis: table([['Word', 'Example'], ['and', 'I put on my helmet and I climbed in.'], ['but', 'The cliff was tall but I was brave.'], ['so', 'It was dark so I turned on my torch.']]) },
  { t: 'Choose the joining word that makes the meaning clear.', vis: big('🤔 which one fits?') },
], [T('"It was cold ___ I put on my jacket." Which word fits?', ['so', 'but', 'and', 'or'], 'The jacket is a result.', '"So" shows the result.'),
    T('"I wanted to drive ___ the battery was flat." Which word fits?', ['but', 'so', 'and', 'because'], 'It shows a problem.', '"But" shows a difference or problem.')], IL);
Q('english', 3, 'e3-andbutso', 'Which word adds another idea?', ['and', 'but', 'so', 'not'], 'Look at the table.', '"And" adds an idea.');
Q('english', 3, 'e3-andbutso', '"The rover is fast ___ it is fun." Which word fits best?', ['and', 'but', 'so', 'if'], 'Two good things.', '"And" joins two ideas that go together.');
Q('english', 3, 'e3-andbutso', '"I was hungry ___ I ate a snack." Which word fits best?', ['so', 'but', 'and', 'or'], 'Eating is the result.', '"So" shows the result.');

L('e4-commalist', 'english', 4, 'Commas in lists', 'AC v9 Year 4 English: Language (punctuation: commas in lists)', [
  { t: 'Use <b>commas</b> to separate items in a list. Put <b>and</b> (or <b>or</b>) before the last item.', vis: big('helmets, gloves, boots and torches') },
  { t: 'In Australian English we usually don\'t put a comma before "and" in a simple list.', vis: big('red, blue and green') },
  { t: 'Lists can be of words or groups of words: "We packed warm socks, crunchy snacks and a shiny torch."', vis: big('warm socks, crunchy snacks and a shiny torch') },
], [T('Which list is punctuated correctly?', ['Uranus, Neptune and Saturn', 'Uranus Neptune, and, Saturn', 'Uranus, Neptune, and, Saturn', 'Uranus Neptune and Saturn,'], 'Commas between items, "and" before the last.', '"Uranus, Neptune and Saturn" is correct.'),
    T('What goes before the last item in a list?', ['and (or or)', 'a full stop', 'a question mark', 'nothing'], 'Look at the first card.', 'Put "and" or "or" before the last item.')], IL);
Q('english', 4, 'e4-commalist', 'Where do the commas go? "I saw rocks ice crystals and a cliff."', ['after "rocks" only', 'after "ice" and "crystals"', 'after "and"', 'after "cliff"'], 'Separate the items.', '"I saw rocks, ice crystals and a cliff."');
Q('english', 4, 'e4-commalist', 'How many items are in this list? "pens, pencils, rulers and glue"', ['4', '3', '5', '2'], 'Count each item.', 'Pens, pencils, rulers, glue: 4 items.');
Q('english', 4, 'e4-commalist', 'Why do we use commas in lists?', ['to separate the items clearly', 'to end the sentence', 'to ask a question', 'to show speech'], 'Look at the first card.', 'Commas separate list items.');

L('e5-verbtypes', 'english', 5, 'Types of verbs', 'AC v9 Year 5 English: Language (types of verb: action, saying, thinking and relating)', [
  { t: 'Verbs are not all the same. <b>Action</b> verbs show doing: run, climb, drive.', vis: big('🏃 climb') },
  { t: '<b>Saying</b> verbs show speech: said, whispered. <b>Thinking/feeling</b> verbs show the mind: wondered, hoped. <b>Relating</b> verbs link ideas: is, has, seems.', vis: table([['Type', 'Examples'], ['action', 'jump, drive'], ['saying', 'shouted, replied'], ['thinking/feeling', 'knew, wished'], ['relating', 'is, has, became']]) },
  { t: 'Information texts use lots of relating verbs: "Uranus <b>is</b> an ice giant. It <b>has</b> 13 rings."', vis: big('is · has') },
], [T('Which is a saying verb?', ['whispered', 'climbed', 'wondered', 'is'], 'It shows speech.', '"Whispered" is a saying verb.'),
    T('"Uranus has 13 rings." What type of verb is "has"?', ['relating', 'action', 'saying', 'thinking'], 'It links Uranus with a fact.', '"Has" is a relating verb.')], IL);
Q('english', 5, 'e5-verbtypes', 'Which is a thinking verb?', ['wondered', 'jumped', 'shouted', 'drove'], 'It happens in your mind.', '"Wondered" is a thinking verb.');
Q('english', 5, 'e5-verbtypes', 'Which is an action verb?', ['drove', 'is', 'hoped', 'replied'], 'Something you can do and see.', '"Drove" is an action verb.');
Q('english', 5, 'e5-verbtypes', 'Which verb type is most common in information reports?', ['relating verbs like "is" and "has"', 'saying verbs', 'thinking verbs', 'none'], 'Look at the last card.', 'Reports use many relating verbs.');

L('e6-precise', 'english', 6, 'Choosing precise words', 'AC v9 Year 6 English: Language (vocabulary choices for precision and effect)', [
  { t: 'Strong writers replace <b>vague</b> words with <b>precise</b> ones. "The rover went fast" ➜ "The rover hurtled".', vis: big('went ➜ hurtled') },
  { t: 'Choose words that suit the meaning: a cliff can <b>tower</b>, a light can <b>flicker</b>, ice can <b>glisten</b>.', vis: table([['Vague', 'Precise'], ['said', 'muttered, announced'], ['nice', 'glittering, peaceful'], ['big', 'towering, enormous']]) },
  { t: 'In science writing, use <b>technical</b> words: "ice giant", "orbit", "methane".', vis: big('🔬 technical words') },
], [T('Which is the most precise verb for a fast, wild movement?', ['hurtled', 'went', 'moved', 'got'], 'Which paints the clearest picture?', '"Hurtled" shows speed and force.'),
    T('Which word could replace "big" to describe a huge cliff?', ['towering', 'nice', 'small', 'okay'], 'Look at the table.', '"Towering" is precise and vivid.')], IL);
Q('english', 6, 'e6-precise', 'Which is a technical word in science?', ['orbit', 'stuff', 'thing', 'nice'], 'A subject-specific word.', '"Orbit" is a technical science word.');
Q('english', 6, 'e6-precise', 'Replace "said" with a more precise verb for speaking very quietly.', ['whispered', 'yelled', 'ran', 'laughed'], 'Quiet speech.', '"Whispered" means said very quietly.');
Q('english', 6, 'e6-precise', 'Why use precise words?', ['to give the reader a clearer picture', 'to make writing longer', 'to confuse readers', 'to fill space'], 'Look at the first card.', 'Precise words create clearer meaning.');

L('e7-ellipsis', 'english', 7, 'Ellipses and dashes for effect', 'AC v9 Year 7 English: Language (punctuation for effect)', [
  { t: 'An <b>ellipsis</b> (…) shows words left out, a pause, or a trailing thought. It can build suspense.', vis: big('The cliff edge crumbled…') },
  { t: 'A single <b>dash</b> (–) can add a sudden twist or emphasis at the end of a sentence.', vis: big('The ledge was safe – or so I thought.') },
  { t: 'Use them sparingly. Too many ellipses or dashes make writing hard to read.', vis: big('⚠️ less is more') },
], [T('What effect does "The lights flickered…" create?', ['suspense', 'a list', 'a question', 'a command'], 'It trails off.', 'The ellipsis creates suspense.'),
    T('Which sentence uses a dash for a sudden twist?', ['The cave was empty – except for a glowing crystal.', 'The cave – was empty.', '– The cave was empty.', 'The cave was – empty – except.'], 'Look at the second card.', 'The dash introduces the surprising twist.')], IL);
Q('english', 7, 'e7-ellipsis', 'What can an ellipsis show in a quotation?', ['that words have been left out', 'a new paragraph', 'a question', 'a plural'], 'Look at the first card.', 'An ellipsis can show omitted words.');
Q('english', 7, 'e7-ellipsis', 'Why should writers use ellipses sparingly?', ['Too many make writing hard to read.', 'They are against the rules.', 'They change the tense.', 'They are only for poems.'], 'Look at the last card.', 'Overuse weakens their effect.');
Q('english', 7, 'e7-ellipsis', '"I opened the hatch and saw – nothing." What does the dash do?', ['creates a pause before a surprise', 'joins two lists', 'shows speech', 'marks a question'], 'It builds up to the last word.', 'The dash makes the reader pause before the surprise.');

/* ======================= URANUS VIEW JET RUN: READING ======================= */
const UP3 = 'Monday 4 March<br>Today was the best day ever! We flew the jet sled past the giant ice towers. From the top, Uranus looked like a huge blue-green marble lying on its side. My hands were shaking because it was so high, but I didn\'t give up. Sprocket says tomorrow we can visit the Crystal Field. I can\'t wait!';
L('e3-diary', 'english', 3, 'Reading a diary', 'AC v9 Year 3 English: Literacy (read and recount personal texts)', [
  { t: 'A <b>diary</b> is a personal record of events and feelings. It usually starts with a <b>date</b>.', vis: big('📔 Monday 4 March') },
  { t: 'Diaries use <b>I</b> and <b>we</b>, past tense for what happened, and feeling words.', vis: big('I · we · felt · was') },
  { t: 'They often end with what the writer is looking forward to.', vis: big('➡️ tomorrow…') },
], [T('When was this diary entry written?', ['Monday 4 March', 'Friday 1 May', 'Sunday', 'last year'], 'Look at the start.', 'It is dated Monday 4 March.', { psg: UP3, noSpeak: true }),
    T('What did Uranus look like?', ['a huge blue-green marble lying on its side', 'a red ball', 'a yellow star', 'a ring of fire'], 'Find "Uranus looked like".', 'It looked like a huge blue-green marble lying on its side.', { psg: UP3, noSpeak: true })], UV);
Q('english', 3, 'e3-diary', 'Why were the writer\'s hands shaking?', ['because it was so high', 'because it was hot', 'because they were hungry', 'because they were sad'], 'Find "shaking".', 'Their hands shook because it was so high.', { psg: UP3, noSpeak: true });
Q('english', 3, 'e3-diary', 'Where will they go tomorrow?', ['the Crystal Field', 'home', 'the Moon', 'the beach'], 'Find "tomorrow".', 'They can visit the Crystal Field tomorrow.', { psg: UP3, noSpeak: true });
Q('english', 3, 'e3-diary', 'How did the writer feel about the day?', ['it was the best day ever', 'bored', 'angry', 'it was the worst day'], 'Read the first sentence.', 'They say it was the best day ever.', { psg: UP3, noSpeak: true });

const UP4 = 'The Proud Pebble<br>On an icy moon, a shiny pebble sat at the top of a tall cliff. "Look at me," it boasted to the dull rocks below. "I am the highest and the brightest!" Then a moonquake shook the cliff, and the pebble tumbled all the way down. It landed among the dull rocks, who helped it settle safely into the ice. "Thank you," said the pebble quietly. "I was wrong to look down on you."<br>Moral: Pride comes before a fall.';
L('e4-fable', 'english', 4, 'Fables and morals', 'AC v9 Year 4 English: Literature (the purpose of fables and their morals)', [
  { t: 'A <b>fable</b> is a short story, often with animals or objects that talk, that teaches a <b>lesson</b>.', vis: big('🐢🐇 fable') },
  { t: 'The lesson is called the <b>moral</b>. Sometimes it is written at the end; sometimes you work it out.', vis: big('Moral: slow and steady wins the race') },
  { t: 'Characters in fables often show one trait, like pride, greed or kindness, so the lesson is clear.', vis: table([['Trait', 'Lesson'], ['pride', 'don\'t think you are better than others'], ['greed', 'wanting too much can cost you'], ['kindness', 'helping others is good']]) },
], [T('What is the moral of "The Proud Pebble"?', ['Pride comes before a fall.', 'Always climb cliffs.', 'Rocks can\'t talk.', 'Ice is slippery.'], 'Look at the end.', 'The moral is "Pride comes before a fall".', { psg: UP4, noSpeak: true }),
    T('What trait does the pebble show at the start?', ['pride', 'kindness', 'fear', 'sadness'], 'It boasts.', 'Boasting shows pride.', { psg: UP4, noSpeak: true })], UV);
Q('english', 4, 'e4-fable', 'What made the pebble fall?', ['a moonquake', 'the wind', 'a rover', 'a bird'], 'Find "Then".', 'A moonquake shook the cliff.', { psg: UP4, noSpeak: true });
Q('english', 4, 'e4-fable', 'How did the dull rocks treat the pebble?', ['They helped it settle safely.', 'They laughed at it.', 'They pushed it away.', 'They ignored it.'], 'Read what happened after it landed.', 'They helped it settle safely into the ice.', { psg: UP4, noSpeak: true });
Q('english', 4, 'e4-fable', 'How has the pebble changed by the end?', ['It is humble and thankful.', 'It is prouder.', 'It is angry.', 'It hasn\'t changed.'], 'Read the last thing it says.', 'It thanks the rocks and admits it was wrong.', { psg: UP4, noSpeak: true });

const UP5 = 'William Herschel (1738–1822) was born in Germany and moved to England as a young man. He worked as a musician, but at night he studied the stars. Because good telescopes were expensive, he learned to grind his own mirrors and built some of the best telescopes of his time. On 13 March 1781 he noticed a fuzzy object that moved slowly against the stars. It turned out to be a new planet: Uranus. His sister, Caroline Herschel, also became a famous astronomer, discovering several comets.';
L('e5-biography', 'english', 5, 'Reading a biography', 'AC v9 Year 5 English: Literacy (features of biographies)', [
  { t: 'A <b>biography</b> tells the true story of a real person\'s life, written by someone else, in third person.', vis: big('📘 he · she · they') },
  { t: 'Biographies usually go in <b>time order</b>, with dates for important events.', vis: chain(['born', 'early life', 'achievements', 'legacy']) },
  { t: 'Look for <b>why</b> the person is important.', vis: big('⭐ why remembered?') },
], [T('What was Herschel\'s day job?', ['musician', 'farmer', 'sailor', 'doctor'], 'Find "worked as".', 'He worked as a musician.', { psg: UP5, noSpeak: true }),
    T('Why did Herschel build his own telescopes?', ['Good telescopes were expensive.', 'He didn\'t like shops.', 'Telescopes were illegal.', 'He was bored.'], 'Find "Because".', 'Good telescopes were expensive, so he made his own.', { psg: UP5, noSpeak: true })], { ...UV, flag: 'Date of discovery: Herschel first recorded Uranus on 13 March 1781 (commonly cited).' });
Q('english', 5, 'e5-biography', 'What did Herschel discover in 1781?', ['Uranus', 'Neptune', 'a comet', 'the Moon'], 'Find 1781.', 'He discovered Uranus.', { psg: UP5, noSpeak: true });
Q('english', 5, 'e5-biography', 'Who was Caroline Herschel?', ['his sister, an astronomer who discovered comets', 'his teacher', 'a queen', 'a musician only'], 'Read the last sentence.', 'Caroline was his sister and discovered several comets.', { psg: UP5, noSpeak: true });
Q('english', 5, 'e5-biography', 'What clue showed the object was not a star?', ['It moved slowly against the stars.', 'It was very bright.', 'It was red.', 'It twinkled.'], 'Find "noticed".', 'It moved against the background stars.', { psg: UP5, noSpeak: true });

const UP6 = 'Should we send a new spacecraft to Uranus? Yes! First, Uranus has only been visited once, by Voyager 2 in 1986, which flew past in just a few hours. Second, ice giants seem to be common around other stars, so studying Uranus could help us understand many other worlds. Finally, its strange tilt and its moons, like Miranda, hold mysteries we cannot solve from Earth. A mission would take many years to arrive, but the discoveries would be worth the wait.';
L('e6-argument', 'english', 6, 'Following an argument', 'AC v9 Year 6 English: Literacy (analyse how arguments are structured)', [
  { t: 'An <b>argument</b> (exposition) states a <b>position</b>, then gives <b>reasons</b> with evidence to support it.', vis: big('🗣️ position ➜ reasons ➜ conclusion') },
  { t: 'Signal words like <b>first</b>, <b>second</b> and <b>finally</b> help readers follow the reasons.', vis: chain(['First', 'Second', 'Finally']) },
  { t: 'Good arguments may mention the other side (a counterpoint) and answer it.', vis: big('"…but it would be worth the wait."') },
], [T('What is the writer\'s position?', ['We should send a new spacecraft to Uranus.', 'We should never visit Uranus.', 'Voyager 2 should come home.', 'Uranus is boring.'], 'Look at the start.', 'The writer says "Yes!" to a new mission.', { psg: UP6, noSpeak: true }),
    T('How many reasons does the writer give?', ['three', 'one', 'five', 'none'], 'Count first, second, finally.', 'First, second and finally: three reasons.', { psg: UP6, noSpeak: true })], UV);
Q('english', 6, 'e6-argument', 'What counterpoint does the writer mention?', ['A mission would take many years to arrive.', 'Uranus is too small.', 'Voyager 2 is lost.', 'Miranda is boring.'], 'Find "but".', 'The writer admits a mission would take many years.', { psg: UP6, noSpeak: true });
Q('english', 6, 'e6-argument', 'Which reason uses evidence about other stars?', ['Ice giants seem to be common around other stars.', 'Voyager 2 flew past in 1986.', 'Miranda holds mysteries.', 'It would be worth the wait.'], 'Look for "other stars".', 'The second reason links Uranus to planets around other stars.', { psg: UP6, noSpeak: true });
Q('english', 6, 'e6-argument', 'How long did Voyager 2\'s flyby take, according to the text?', ['just a few hours', 'ten years', 'a few minutes', 'a whole month'], 'Find "flew past".', 'It flew past in just a few hours.', { psg: UP6, noSpeak: true });

const UP7 = 'At the edge of Miranda\'s great cliff stood an old beacon, its light long dead. Each night, Ana climbed up and polished its cracked glass, though no ship had come in years. The others laughed. "It will never shine again," they said. But on the night the storm knocked out the base\'s power, it was Ana\'s beacon, lit by a tiny battery and a lot of hope, that guided the lost rover home.';
L('e7-symbol', 'english', 7, 'Symbolism', 'AC v9 Year 7 English: Literature (symbolism and how it creates meaning)', [
  { t: 'A <b>symbol</b> is an object, colour or image that stands for a bigger idea.', vis: big('🕊️ = peace · 🕯️ = hope') },
  { t: 'Writers use symbols to add deeper meaning. A light in the dark often stands for <b>hope</b> or <b>guidance</b>.', vis: big('💡 in the dark = hope') },
  { t: 'To find a symbol, look for an object the story keeps returning to and ask: what idea does it represent?', vis: big('🔁 repeated object ➜ idea') },
], [T('What does the beacon most likely symbolise?', ['hope', 'anger', 'hunger', 'boredom'], 'A light in the dark…', 'The beacon represents hope and guidance.', { psg: UP7, noSpeak: true }),
    T('What does Ana do every night?', ['polishes the beacon\'s cracked glass', 'drives the rover', 'sleeps on the cliff', 'fixes the base power'], 'Find "Each night".', 'She polishes the beacon\'s glass.', { psg: UP7, noSpeak: true })], UV);
Q('english', 7, 'e7-symbol', 'How do the others feel about the beacon?', ['They think it will never shine again.', 'They love it.', 'They are scared of it.', 'They built it.'], 'Find "laughed".', 'They laughed and said it would never shine again.', { psg: UP7, noSpeak: true });
Q('english', 7, 'e7-symbol', 'What message does the story suggest?', ['Hope and persistence can pay off.', 'Never climb cliffs.', 'Storms are fun.', 'Old things are useless.'], 'Think about what Ana\'s effort led to.', 'Ana\'s hopeful persistence saved the rover.', { psg: UP7, noSpeak: true });
Q('english', 7, 'e7-symbol', 'What powered the beacon that night?', ['a tiny battery', 'the base\'s power', 'the Sun', 'a rover engine'], 'Find "lit by".', 'It was lit by a tiny battery (and a lot of hope).', { psg: UP7, noSpeak: true });

/* ======================= VERONA CLIFF CLIMB: HASS ======================= */
L('h3-features', 'hass', 3, 'Natural, managed and constructed features', 'AC v9 Year 3 HASS: Geography (natural, managed and constructed features of places)', [
  { t: '<b>Natural</b> features are made by nature: mountains, rivers, beaches, cliffs.', vis: big('⛰️ 🏞️ 🏖️') },
  { t: '<b>Managed</b> features are natural things that people look after or use: farms, parks, plantation forests.', vis: big('🌾 🌳 park') },
  { t: '<b>Constructed</b> features are built by people: roads, bridges, buildings, dams.', vis: table([['Natural', 'Managed', 'Constructed'], ['river', 'farm', 'bridge'], ['cliff', 'national park', 'road'], ['beach', 'orchard', 'school']]) },
], [T('Which is a natural feature?', ['a mountain', 'a bridge', 'a road', 'a school'], 'Made by nature.', 'A mountain is natural.'),
    T('Which is a constructed feature?', ['the Sydney Harbour Bridge', 'a river', 'a beach', 'a cliff'], 'Built by people.', 'The bridge was built by people.')], VC);
Q('hass', 3, 'h3-features', 'A farm is an example of a…', ['managed feature', 'natural feature', 'constructed feature only', 'planet'], 'People look after natural land.', 'A farm is a managed feature.');
Q('hass', 3, 'h3-features', 'Which is natural?', ['the Great Barrier Reef', 'a car park', 'a shopping centre', 'a railway'], 'Made by nature.', 'The Great Barrier Reef is a natural feature.');
Q('hass', 3, 'h3-features', 'Is Verona Rupes, the giant cliff on Miranda, natural or constructed?', ['natural', 'constructed', 'managed', 'none'], 'Nobody built it.', 'It formed naturally, so it is a natural feature.');

L('h4-oceania', 'hass', 4, 'Oceania and the Pacific', 'AC v9 Year 4 HASS: Geography (the countries and environments of Oceania)', [
  { t: '<b>Oceania</b> is the region that includes Australia, New Zealand, Papua New Guinea and the many island countries of the Pacific Ocean.', vis: big('🌏 Oceania') },
  { t: 'Pacific Island countries include Fiji, Samoa, Tonga, Vanuatu and the Solomon Islands. Many are made of volcanic islands or coral atolls.', vis: table([['Country', 'Capital'], ['New Zealand', 'Wellington'], ['Papua New Guinea', 'Port Moresby'], ['Fiji', 'Suva']]) },
  { t: 'Rising sea levels are a big worry for low coral islands like Tuvalu and Kiribati.', vis: big('🌊⬆️ 🏝️') },
], [T('Which country is in Oceania?', ['Fiji', 'Japan', 'Canada', 'Egypt'], 'A Pacific island country.', 'Fiji is in Oceania.'),
    T('What is the capital of New Zealand?', ['Wellington', 'Auckland', 'Suva', 'Sydney'], 'Look at the table.', 'Wellington is New Zealand\'s capital.')], VC);
Q('hass', 4, 'h4-oceania', 'Why are rising seas a worry for Tuvalu?', ['Its coral islands are very low.', 'It has tall mountains.', 'It is in the desert.', 'It has no beaches.'], 'Look at the last card.', 'Low coral islands could flood as seas rise.');
Q('hass', 4, 'h4-oceania', 'What is the capital of Papua New Guinea?', ['Port Moresby', 'Suva', 'Wellington', 'Darwin'], 'Look at the table.', 'Port Moresby is the capital.');
Q('hass', 4, 'h4-oceania', 'Which ocean are most Oceania island countries in?', ['the Pacific Ocean', 'the Atlantic Ocean', 'the Arctic Ocean', 'the Indian Ocean only'], 'Look at the first card.', 'They are in the Pacific Ocean.');

L('h5-convicts', 'hass', 5, 'Convict life', 'AC v9 Year 5 HASS: History (the experiences of people in colonial Australia)', [
  { t: 'From 1788 to 1868, Britain sent about <b>162,000 convicts</b> to Australia as punishment, often for small crimes like stealing food.', vis: big('⛓️ 1788–1868') },
  { t: 'Convicts did hard labour: building roads, bridges and buildings. Some were assigned to work for free settlers.', vis: table([['Convict work', 'Example'], ['building', 'roads and bridges'], ['farming', 'clearing land'], ['trades', 'brickmaking, carpentry']]) },
  { t: 'Convicts who behaved well could earn a "ticket of leave" and later their freedom. Some became successful citizens. Sites like Port Arthur in Tasmania are now World Heritage places.', vis: big('🎫 ticket of leave') },
], [T('About how many convicts were sent to Australia?', ['about 162,000', 'about 1,600', 'about 16 million', 'about 100'], 'Look at the first card.', 'About 162,000 convicts were transported.'),
    T('What was a "ticket of leave"?', ['permission for a well-behaved convict to work for themselves', 'a train ticket', 'a free trip home', 'a prison cell'], 'Look at the last card.', 'It let well-behaved convicts work for wages.')], { ...VC, flag: 'Convict numbers: about 162,000 is the commonly cited total (1788–1868). Check you are happy with it.' });
Q('hass', 5, 'h5-convicts', 'Which Tasmanian convict site is now World Heritage listed?', ['Port Arthur', 'Uluru', 'Bondi', 'Kakadu'], 'Look at the last card.', 'Port Arthur is a World Heritage convict site.');
Q('hass', 5, 'h5-convicts', 'What kind of work did convicts often do?', ['building roads and bridges', 'flying planes', 'running schools', 'nothing'], 'Look at the table.', 'They did hard labour like road building.');
Q('hass', 5, 'h5-convicts', 'In which year did convict transportation to Australia end?', ['1868', '1788', '1901', '1945'], 'Look at the first card.', 'Transportation ended in 1868.');

L('h6-constitution', 'hass', 6, 'The Australian Constitution', 'AC v9 Year 6 HASS: Civics and citizenship (the Australian Constitution)', [
  { t: 'The <b>Constitution</b> is Australia\'s most important legal document. It came into force on <b>1 January 1901</b>, when the colonies federated.', vis: big('📜 1901') },
  { t: 'It sets out how the federal Parliament works and divides powers between the federal government and the states.', vis: table([['Federal', 'State'], ['defence', 'schools'], ['currency', 'hospitals'], ['immigration', 'police']]) },
  { t: 'The Constitution can only be changed by a <b>referendum</b>, a vote by all Australian voters. The 1967 referendum, which changed how Aboriginal and Torres Strait Islander people were treated in the Constitution, passed with over 90% voting yes.', vis: big('🗳️ referendum') },
], [T('When did the Constitution come into force?', ['1 January 1901', '26 January 1788', '25 April 1915', '1 July 1967'], 'Look at the first card.', 'It came into force on 1 January 1901.'),
    T('How can the Constitution be changed?', ['by a referendum', 'by the Prime Minister alone', 'by a court', 'it can never change'], 'Look at the last card.', 'Only a referendum can change it.')], VC);
Q('hass', 6, 'h6-constitution', 'Which is a federal responsibility?', ['defence', 'schools', 'local parks', 'state police'], 'Look at the table.', 'Defence is a federal responsibility.');
Q('hass', 6, 'h6-constitution', 'What is a referendum?', ['a vote by all voters to change the Constitution', 'a type of law court', 'a political party', 'a census'], 'Look at the last card.', 'A referendum is a vote on changing the Constitution.');
Q('hass', 6, 'h6-constitution', 'About what share of voters said yes in the 1967 referendum?', ['over 90%', 'about 50%', 'about 10%', 'exactly 100%'], 'Look at the last card.', 'Over 90% voted yes.');

L('h7-maya', 'hass', 7, 'The ancient Maya', 'AC v9 Year 7 HASS: History (the ancient world: the Americas)', [
  { t: 'The <b>Maya</b> civilisation grew in Central America (today\'s Mexico, Guatemala and Belize) and was at its height about 1,100 to 1,700 years ago.', vis: big('🛕 Maya cities') },
  { t: 'The Maya were skilled <b>astronomers</b>. They tracked the Sun, the Moon and Venus and built complex calendars.', vis: big('📅 🌞 🌙 ♀') },
  { t: 'They developed a writing system with glyphs and used a number system that included <b>zero</b>. Millions of Maya people still live in the region today.', vis: table([['Achievement', 'Example'], ['writing', 'glyphs carved in stone'], ['maths', 'a symbol for zero'], ['buildings', 'stepped pyramids']]) },
], [T('Which planet did the Maya track very carefully?', ['Venus', 'Neptune', 'Uranus', 'Saturn'], 'Look at the second card.', 'The Maya tracked Venus closely.'),
    T('Where did the Maya civilisation grow?', ['Central America', 'Australia', 'Egypt', 'China'], 'Look at the first card.', 'It grew in Central America.')], { ...VC, flag: 'Maya Classic period is roughly 250–900 CE; "about 1,100 to 1,700 years ago" is a rounded figure.' });
Q('hass', 7, 'h7-maya', 'Which number idea did the Maya use?', ['zero', 'negative numbers only', 'Roman numerals', 'none'], 'Look at the table.', 'The Maya had a symbol for zero.');
Q('hass', 7, 'h7-maya', 'What were Maya glyphs?', ['symbols in their writing system', 'types of food', 'boats', 'musical instruments'], 'Look at the table.', 'Glyphs were the symbols of Maya writing.');
Q('hass', 7, 'h7-maya', 'Do Maya people still live in Central America?', ['Yes, millions do.', 'No, none remain.', 'Only in museums.', 'They moved to Antarctica.'], 'Look at the last card.', 'Millions of Maya people live there today.');

/* ======================= ICE ROVER LOOP: DIGITAL TECHNOLOGIES ======================= */
L('d3-repeat', 'digital', 3, 'Spotting repeats in instructions', 'AC v9 Year 3 Digital Technologies: Processes and production skills (algorithms with repetition)', [
  { t: 'Instructions often repeat. Instead of writing "step forward" five times, we can write "<b>repeat 5 times: step forward</b>".', vis: big('🔁 repeat 5: ➡️') },
  { t: 'A repeat is called a <b>loop</b>. Loops make instructions shorter and easier to read.', vis: table([['Long way', 'With a loop'], ['➡️ ➡️ ➡️ ➡️', 'repeat 4: ➡️']]) },
  { t: 'You can repeat a group: "repeat 4 times: forward, turn right" draws a square.', vis: big('🔁 4: ➡️ ↩️ = ⬜') },
], [T('How could you write "jump, jump, jump" with a loop?', ['repeat 3 times: jump', 'repeat 1 time: jump', 'jump 3 jump', 'stop'], 'Count the jumps.', 'Repeat 3 times: jump.'),
    T('What is a repeat in instructions called?', ['a loop', 'a bug', 'a key', 'a screen'], 'Look at the second card.', 'A repeat is called a loop.')], IL);
Q('digital', 3, 'd3-repeat', 'What does "repeat 4 times: forward, turn right" draw?', ['a square', 'a circle', 'a line', 'a triangle'], 'Look at the last card.', 'Four sides and four turns make a square.');
Q('digital', 3, 'd3-repeat', 'Why use loops?', ['to make instructions shorter', 'to make them longer', 'to add mistakes', 'to stop the robot'], 'Look at the second card.', 'Loops make instructions shorter.');
Q('digital', 3, 'd3-repeat', '"repeat 2 times: clap, stomp." How many claps?', ['2', '1', '4', '3'], 'One clap each time.', 'Two repeats means two claps.');

L('d4-keywords', 'digital', 4, 'Searching with keywords', 'AC v9 Year 4 Digital Technologies: Processes and production skills (locate information online)', [
  { t: 'A <b>search engine</b> finds web pages that match the <b>keywords</b> you type.', vis: big('🔍 keywords') },
  { t: 'Use a few important words, not a whole sentence: "Uranus rings number" works better than "how many rings does the planet Uranus have please".', vis: table([['Less useful', 'Better keywords'], ['tell me about the big blue planet', 'Neptune facts'], ['what animal lives in the cold', 'Antarctic animals']]) },
  { t: 'Check that results come from <b>trustworthy</b> sites, like museums, universities or space agencies.', vis: big('✅ NASA · museum · university') },
], [T('Which keywords are best for finding Uranus\'s moons?', ['Uranus moons', 'please tell me the things', 'planet stuff', 'hello'], 'Short and specific.', '"Uranus moons" is short and specific.'),
    T('Which site is most trustworthy for space facts?', ['a space agency website', 'a random comment', 'an ad', 'a joke page'], 'Look at the last card.', 'Space agency websites are reliable.')], IL);
Q('digital', 4, 'd4-keywords', 'What is a search engine?', ['a tool that finds web pages matching keywords', 'a car engine', 'a type of keyboard', 'a printer'], 'Look at the first card.', 'A search engine finds pages using keywords.');
Q('digital', 4, 'd4-keywords', 'Why use a few important words instead of a long sentence?', ['They give better results.', 'Long sentences are illegal.', 'Search engines can\'t read.', 'It uses more battery.'], 'Look at the second card.', 'Focused keywords usually give better results.');
Q('digital', 4, 'd4-keywords', 'What should you do with search results?', ['check they come from trustworthy sites', 'believe everything', 'only read ads', 'click every link'], 'Look at the last card.', 'Check results are from trustworthy sources.');

L('d5-wireless', 'digital', 5, 'Wireless communication', 'AC v9 Year 5 Digital Technologies: Knowledge and understanding (how data is transmitted)', [
  { t: '<b>Wireless</b> devices send data using invisible <b>radio waves</b> instead of cables.', vis: big('📶 radio waves') },
  { t: '<b>Wi-Fi</b> connects devices to the internet in a home or school. <b>Bluetooth</b> connects nearby devices, like headphones. <b>Mobile networks</b> use towers to cover big areas.', vis: table([['Technology', 'Range', 'Example'], ['Bluetooth', 'a few metres', 'headphones'], ['Wi-Fi', 'a house or school', 'laptops'], ['mobile network', 'many kilometres', 'phones']]) },
  { t: 'Space probes use radio waves too. Big dishes on Earth catch their faint signals from billions of kilometres away.', vis: big('🛰️ 📡') },
], [T('What do wireless devices use to send data?', ['radio waves', 'water pipes', 'paper', 'sound only'], 'Look at the first card.', 'They use radio waves.'),
    T('Which has the shortest range?', ['Bluetooth', 'Wi-Fi', 'mobile network', 'a space probe link'], 'Look at the table.', 'Bluetooth reaches only a few metres.')], IL);
Q('digital', 5, 'd5-wireless', 'Which technology connects your headphones to a tablet?', ['Bluetooth', 'a mobile tower', 'a satellite dish', 'a USB stick'], 'Look at the table.', 'Bluetooth connects nearby devices.');
Q('digital', 5, 'd5-wireless', 'How do space probes send data to Earth?', ['radio waves', 'cables', 'letters', 'Bluetooth'], 'Look at the last card.', 'Probes use radio waves.');
Q('digital', 5, 'd5-wireless', 'What does Wi-Fi usually connect devices to?', ['the internet', 'the power point', 'the TV aerial only', 'a printer cable'], 'Look at the table.', 'Wi-Fi connects devices to the internet.');

L('d6-cloud', 'digital', 6, 'Cloud storage', 'AC v9 Year 6 Digital Technologies: Knowledge and understanding (how data is stored and accessed)', [
  { t: '<b>Cloud storage</b> keeps your files on powerful computers (servers) in data centres, reached through the internet.', vis: big('☁️ = someone else\'s computer') },
  { t: 'Benefits: you can open files on different devices and they are backed up. Drawbacks: you need internet, and someone else holds your data.', vis: table([['Benefit', 'Drawback'], ['use any device', 'needs internet'], ['backups', 'privacy depends on the company'], ['easy sharing', 'can cost money']]) },
  { t: 'This game keeps your progress <b>on your own iPad</b>, not in the cloud, which is why it has a backup code to move it.', vis: big('📱 local storage') },
], [T('Where is cloud data actually stored?', ['on servers in data centres', 'in real clouds', 'inside your keyboard', 'on the Moon'], 'Look at the first card.', 'Cloud data lives on servers in data centres.'),
    T('What is one drawback of cloud storage?', ['You need an internet connection.', 'You can use any device.', 'Files are backed up.', 'Sharing is easy.'], 'Look at the table.', 'Cloud storage needs internet.')], IL);
Q('digital', 6, 'd6-cloud', 'Where does Orbit Academy keep your progress?', ['on your own iPad', 'in the cloud', 'on a USB stick', 'on paper'], 'Look at the last card.', 'Progress stays on your own device.');
Q('digital', 6, 'd6-cloud', 'Which is a benefit of cloud storage?', ['you can open files on different devices', 'it works without internet', 'nobody else holds your data', 'it is always free'], 'Look at the table.', 'Cloud files can be opened on many devices.');
Q('digital', 6, 'd6-cloud', 'What is a server?', ['a powerful computer that stores and shares data', 'a waiter', 'a type of cable', 'a game'], 'Look at the first card.', 'A server is a computer that stores and serves data.');

L('d7-bubblesort', 'digital', 7, 'Bubble sort', 'AC v9 Year 7 Digital Technologies: Processes and production skills (sorting algorithms)', [
  { t: '<b>Bubble sort</b> sorts a list by comparing neighbouring items and <b>swapping</b> them if they are in the wrong order.', vis: big('[5, 2] ➜ swap ➜ [2, 5]') },
  { t: 'Each pass through the list "bubbles" the biggest remaining value to the end.', vis: table([['Pass', 'List'], ['start', '4 1 3 2'], ['after pass 1', '1 3 2 4'], ['after pass 2', '1 2 3 4']]) },
  { t: 'Bubble sort is simple but slow for big lists. Faster algorithms exist, like merge sort.', vis: big('🐢 simple but slow') },
], [T('What does bubble sort compare?', ['neighbouring items', 'the first and last only', 'random items', 'nothing'], 'Look at the first card.', 'It compares neighbouring pairs.'),
    T('After one pass, where is the biggest value?', ['at the end', 'at the start', 'in the middle', 'deleted'], 'It bubbles up.', 'The biggest value bubbles to the end.')], IL);
Q('digital', 7, 'd7-bubblesort', 'Sort [3, 1] with one bubble sort comparison. What do you get?', ['[1, 3]', '[3, 1]', '[1, 1]', '[3, 3]'], 'Swap if out of order.', '3 > 1, so swap: [1, 3].');
Q('digital', 7, 'd7-bubblesort', 'Why is bubble sort not used for huge lists?', ['It is slow for big lists.', 'It cannot sort numbers.', 'It deletes data.', 'It only works on words.'], 'Look at the last card.', 'It needs many comparisons for big lists.');
Q('digital', 7, 'd7-bubblesort', 'In [2, 5, 4], which pair gets swapped first?', ['5 and 4', '2 and 5', '2 and 4', 'none'], 'Compare left to right.', '2 and 5 are in order; 5 and 4 are not, so they swap.');

/* ======================= CRYSTAL FIELD: LANGUAGE (clothes) ======================= */
const CLOTHES = {
  fr: { hat: 'le chapeau', shirt: 'le tee-shirt', shoes: 'les chaussures', jacket: 'la veste', socks: 'les chaussettes' },
  es: { hat: 'el sombrero', shirt: 'la camiseta', shoes: 'los zapatos', jacket: 'la chaqueta', socks: 'los calcetines' },
  de: { hat: 'der Hut', shirt: 'das T-Shirt', shoes: 'die Schuhe', jacket: 'die Jacke', socks: 'die Socken' },
  zh: { hat: '帽子|màozi', shirt: 'T恤|T xù', shoes: '鞋子|xiézi', jacket: '外套|wàitào', socks: '袜子|wàzi' },
  ja: { hat: 'ぼうし|bōshi', shirt: 'シャツ|shatsu', shoes: 'くつ|kutsu', jacket: 'ジャケット|jaketto', socks: 'くつした|kutsushita' },
};
for (const [lc, D] of Object.entries(CLOTHES)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]);
  const fl = LANGDATA[lc].flag; const extra = fl ? { flag: fl } : {};
  L(`l-${lc}-10`, 'language', 0, `${name}: clothes`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `hat = ${w('hat')}, T-shirt = ${w('shirt')}, jacket = ${w('jacket')}.`, vis: big('🧢 👕 🧥') },
    { t: `shoes = ${w('shoes')}, socks = ${w('socks')}. On icy Miranda you\'d need a very warm ${w('jacket')}!`, vis: big('👟 🧦') },
    { t: 'Getting dressed tomorrow? Say each item as you put it on.', vis: big('👕 🗣️') },
  ], [T(`What does ${w('hat')} mean?`, ['hat', 'shoes', 'socks', 'jacket'], 'Look for the 🧢.', `${w('hat')} means hat.`, { lang: lc }),
      T('How do you say "socks"?', [w('socks'), w('shoes'), w('hat'), w('shirt')], 'Look for the 🧦.', `Socks is ${w('socks')}.`, { lang: lc })], { lang: lc, shared: true, ...CF, ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-10`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('jacket')} mean?`, ['jacket', 'hat', 'socks', 'T-shirt'], 'Look for the 🧥.', `${w('jacket')} means jacket.`);
  LQ(`How do you say "shoes" in ${name}?`, [w('shoes'), w('socks'), w('jacket'), w('hat')], 'Look for the 👟.', `Shoes is ${w('shoes')}.`);
  LQ(`What does ${w('shirt')} mean?`, ['T-shirt', 'jacket', 'shoes', 'hat'], 'Look for the 👕.', `${w('shirt')} means T-shirt.`);
  LQ(`How do you say "hat" in ${name}?`, [w('hat'), w('shirt'), w('shoes'), w('socks')], 'Look for the 🧢.', `Hat is ${w('hat')}.`);
}
