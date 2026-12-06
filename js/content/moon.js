// Moon: Crater Hop, Apollo Trail, Moon Buggy Rally and Far Side Telescope lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
// About half the Science and HASS here is Earth, Australian or general knowledge, not only Moon facts.
import { Q, L, T, LANGDATA, W } from './reef.js';
import { big, table, chain } from './vis.js';

const C = { zone: 'crater' }, A = { zone: 'apollo' }, B = { zone: 'buggy' }, F = { zone: 'farside' };

/* ======================= CRATER HOP: SCIENCE (heat, forces and energy) ======================= */
L('s3-heat', 'science', 3, 'Heat: hot and cold', 'AC v9 Year 3 Science: Physical sciences (heat sources and how heat moves)', [
  { t: '<b>Heat</b> is a kind of energy. Things that give off heat are called <b>heat sources</b>: the Sun, a campfire, a toaster, even your own body.', vis: big('☀️ 🔥 🍞 🧍') },
  { t: 'Heat always moves from something <b>hotter</b> to something <b>cooler</b>. A hot drink cools down because its heat moves into the air around it.', vis: chain(['☕ hot drink', '💨 air', '🧊 cooler']) },
  { t: 'Some materials let heat through easily, like metal. Others slow heat down, like wool, wood and plastic. That is why pot handles are often plastic.', vis: table([['Lets heat through', 'Slows heat down'], ['metal spoon', 'woolly jumper'], ['frying pan', 'wooden spoon']]) },
  { t: 'The Moon has no air to hold heat in. In sunlight its surface can reach about <b>120 °C</b>. At night it can drop to about <b>−130 °C</b>!', vis: big('🌞 120 °C<br>🌚 −130 °C') },
], [T('Which of these is a heat source?', ['a campfire', 'an ice cube', 'a glass of cold water', 'a snowball'], 'Which one gives off heat?', 'A campfire gives off heat, so it is a heat source.'),
    T('Heat moves from…', ['hotter things to cooler things', 'cooler things to hotter things', 'nowhere, it stays still', 'only from the Sun'], 'Think about a hot drink cooling down.', 'Heat always moves from hotter things to cooler things.')], C);
Q('science', 3, 's3-heat', 'Why do saucepans often have plastic or wooden handles?', ['Plastic and wood slow heat down, so the handle stays cooler.', 'Plastic is heavier than metal.', 'Wood makes food cook faster.', 'Metal handles are too pretty.'], 'Which materials slow heat down?', 'Plastic and wood do not let heat through easily, so the handle stays cool enough to hold.');
Q('science', 3, 's3-heat', 'What is the main heat source for Earth?', ['the Sun', 'the Moon', 'volcanoes', 'the stars at night'], 'It rises every morning.', 'The Sun warms the whole Earth.');
Q('science', 3, 's3-heat', 'An ice block is left on a sunny table. What happens?', ['Heat moves into it and it melts.', 'Cold moves out of it into the Sun.', 'It gets colder.', 'Nothing happens.'], 'Heat moves from hotter things to cooler things.', 'Heat from the warm air and sunshine moves into the ice, so it melts.');
Q('science', 3, 's3-heat', 'Why does the Moon get so cold at night?', ['It has no air to hold the heat in.', 'It is made of ice.', 'It is very close to the Sun.', 'It has lots of clouds.'], 'What does Earth have around it that the Moon doesn\'t?', 'The Moon has almost no air, so heat escapes quickly when the Sun goes down.');

L('s4-forces', 'science', 4, 'Pushes, pulls and forces', 'AC v9 Year 4 Science: Physical sciences (contact and non-contact forces)', [
  { t: 'A <b>force</b> is a push or a pull. Forces can make things start moving, stop, speed up, slow down, turn or change shape.', vis: big('👐 push · 🧲 pull') },
  { t: '<b>Contact forces</b> happen when things touch: kicking a ball, pushing a trolley, and <b>friction</b>, which slows things that rub together.', vis: big('⚽ 🛒') },
  { t: '<b>Non-contact forces</b> work from a distance: <b>magnetism</b> (magnets pull iron) and <b>gravity</b> (Earth pulls everything towards its centre).', vis: big('🧲 · 🌍⬇️') },
  { t: 'Friction is useful: it stops your shoes slipping. Rough surfaces make more friction than smooth ones.', vis: big('👟 on 🪵 vs 🧊') },
], [T('Which of these is a non-contact force?', ['a magnet pulling a paperclip', 'kicking a ball', 'pushing a door', 'pulling a wagon'], 'Which one works without touching?', 'A magnet can pull a paperclip without touching it, so magnetism is a non-contact force.'),
    T('Friction usually makes moving things…', ['slow down', 'speed up', 'float', 'change colour'], 'Think about brakes on a bike.', 'Friction acts against movement, so it slows things down.')], C);
Q('science', 4, 's4-forces', 'A force is…', ['a push or a pull', 'a type of energy drink', 'something only magnets make', 'the speed of an object'], 'Think of the lesson\'s first card.', 'A force is a push or a pull.');
Q('science', 4, 's4-forces', 'What force pulls a dropped apple to the ground?', ['gravity', 'friction', 'magnetism', 'air'], 'It pulls everything towards Earth\'s centre.', 'Gravity pulls the apple towards Earth.');
Q('science', 4, 's4-forces', 'Which surface would make a toy car slow down the fastest?', ['carpet', 'smooth ice', 'a shiny tiled floor', 'polished wood'], 'Which is the roughest?', 'Carpet is rough, so it makes the most friction and slows the car fastest.');
Q('science', 4, 's4-forces', 'A magnet will pull on…', ['an iron nail', 'a wooden pencil', 'a plastic cup', 'a paper plane'], 'Magnets attract some metals.', 'Magnets attract iron, so they pull on an iron nail.');

L('s5-gravity', 'science', 5, 'Gravity on Earth and the Moon', 'AC v9 Year 5 Science: Physical and Earth and space sciences (gravity)', [
  { t: '<b>Gravity</b> is a pulling force between objects. Big objects like Earth pull strongly, which keeps us on the ground.', vis: big('🌍⬇️🧍') },
  { t: 'The Moon is much smaller than Earth, so its gravity is weaker: about <b>one sixth</b> of Earth\'s. You could jump about six times as high there!', vis: big('🌍 1 · 🌙 1/6') },
  { t: 'Your <b>mass</b> (how much stuff you are made of) stays the same on the Moon. Your <b>weight</b> (how hard gravity pulls you) gets smaller.', vis: table([['', 'Earth', 'Moon'], ['mass', 'same', 'same'], ['weight', 'more', 'less']]) },
  { t: 'In 1971, astronaut David Scott dropped a hammer and a feather on the Moon. With no air to slow the feather, they hit the ground <b>at the same time</b>.', vis: big('🔨 🪶 ⬇️⬇️') },
], [T('Why is gravity weaker on the Moon than on Earth?', ['The Moon is much smaller than Earth.', 'The Moon is further from the Sun.', 'The Moon has no water.', 'The Moon spins faster.'], 'Big objects pull more strongly.', 'The Moon has much less mass than Earth, so its gravity is weaker.'),
    T('On the Moon, your mass…', ['stays the same', 'becomes six times bigger', 'becomes zero', 'halves'], 'Mass is how much stuff you are made of.', 'You are made of the same stuff wherever you go, so your mass stays the same. Only your weight changes.')], C);
Q('science', 5, 's5-gravity', 'Gravity on the Moon is about what fraction of gravity on Earth?', ['one sixth', 'one half', 'double', 'exactly the same'], 'You could jump about six times as high.', 'The Moon\'s gravity is about one sixth of Earth\'s.');
Q('science', 5, 's5-gravity', 'An astronaut drops a hammer and a feather on the Moon. What happens?', ['They land at the same time.', 'The hammer lands first.', 'The feather lands first.', 'They float away.'], 'There is no air on the Moon to slow the feather.', 'With no air resistance, gravity makes both fall at the same rate, so they land together. Astronaut David Scott showed this in 1971.');
Q('science', 5, 's5-gravity', 'What is weight?', ['how hard gravity pulls on you', 'how much stuff you are made of', 'how tall you are', 'how fast you can run'], 'It changes when gravity changes.', 'Weight is the pull of gravity on your mass.');
Q('science', 5, 's5-gravity', 'What keeps the Moon in orbit around Earth?', ['Earth\'s gravity', 'the wind', 'magnets', 'the Moon\'s rockets'], 'It is the same force that pulls you down.', 'Earth\'s gravity pulls on the Moon and keeps it travelling around Earth.');

L('s6-circuits', 'science', 6, 'Electric circuits', 'AC v9 Year 6 Science: Physical sciences (electrical circuits and energy transfer)', [
  { t: 'Electricity flows around a <b>circuit</b>: a complete loop from a power source (like a battery), through wires, to a device (like a globe) and back.', vis: chain(['🔋 battery', '〰️ wire', '💡 globe', '〰️ back']) },
  { t: 'If there is a <b>gap</b> in the loop, electricity stops flowing. A <b>switch</b> opens and closes the gap.', vis: big('🔘 on ✅ · off ⛔') },
  { t: '<b>Conductors</b> let electricity through easily, like copper and other metals. <b>Insulators</b> don\'t, like plastic, rubber and wood. Wires are copper inside, plastic outside.', vis: table([['Conductors', 'Insulators'], ['copper', 'plastic'], ['aluminium', 'rubber'], ['iron', 'wood']]) },
  { t: '<b>Solar panels</b> change light energy into electrical energy. A moon base would need them, because there is no power station on the Moon!', vis: big('☀️ ➜ 🔲 ➜ ⚡') },
], [T('What does a switch do in a circuit?', ['opens or closes a gap in the loop', 'makes the battery bigger', 'changes the colour of the light', 'turns plastic into metal'], 'Switched off means there is a gap.', 'A switch opens or closes a gap, which stops or starts the flow of electricity.'),
    T('Which material is a good conductor?', ['copper', 'rubber', 'plastic', 'wood'], 'Wires are made of it.', 'Copper is a metal that lets electricity flow easily.')], C);
Q('science', 6, 's6-circuits', 'A globe does not light up. Which is the most likely reason?', ['There is a gap in the circuit.', 'The wires are too shiny.', 'The battery is too clean.', 'The room is too bright.'], 'Electricity needs a complete loop.', 'If the loop is broken anywhere, electricity cannot flow and the globe stays off.');
Q('science', 6, 's6-circuits', 'Why are electrical wires covered in plastic?', ['Plastic is an insulator, so it keeps the electricity inside the wire.', 'Plastic makes electricity faster.', 'Plastic is a good conductor.', 'It makes the wires heavier.'], 'Does plastic let electricity through?', 'Plastic is an insulator. It stops electricity escaping and keeps people safe.');
Q('science', 6, 's6-circuits', 'A solar panel changes…', ['light energy into electrical energy', 'electrical energy into light energy', 'sound into heat', 'water into electricity'], 'It sits in the sunshine.', 'Solar panels take in light and make electricity.');
Q('science', 6, 's6-circuits', 'Which of these is an insulator?', ['rubber', 'copper', 'aluminium', 'iron'], 'Which one is not a metal?', 'Rubber does not let electricity through easily, so it is an insulator.');

L('s7-balanced', 'science', 7, 'Balanced and unbalanced forces', 'AC v9 Year 7 Science: Physical sciences (balanced and unbalanced forces, gravity)', [
  { t: 'Most objects have several forces acting on them at once. If they cancel out, the forces are <b>balanced</b>, and the object\'s motion does not change.', vis: big('➡️ 10 N · 10 N ⬅️<br>balanced') },
  { t: 'If one force is bigger, the forces are <b>unbalanced</b>. The object speeds up, slows down or changes direction, towards the bigger force.', vis: big('➡️ 15 N · 10 N ⬅️<br>moves right') },
  { t: 'Forces are measured in <b>newtons</b> (N). The <b>net force</b> is the difference: 15 N − 10 N = <b>5 N</b> to the right.', vis: big('net = 5 N ➡️') },
  { t: 'A rocket lifts off when the thrust pushing up is <b>bigger</b> than its weight pulling down. In space, with no air resistance, a moving object keeps moving.', vis: big('🚀 thrust > weight') },
], [T('A box has 20 N pushing right and 20 N pushing left. What happens?', ['Its motion does not change: the forces are balanced.', 'It moves right.', 'It moves left.', 'It flies up.'], 'Are the forces equal?', 'Equal and opposite forces are balanced, so the box\'s motion does not change.'),
    T('What unit are forces measured in?', ['newtons', 'metres', 'kilograms', 'litres'], 'Named after Isaac Newton.', 'Forces are measured in newtons (N).')], C);
Q('science', 7, 's7-balanced', 'In a tug-of-war, Team A pulls with 300 N and Team B with 250 N. What is the net force?', ['50 N towards Team A', '550 N towards Team B', '50 N towards Team B', '0 N'], 'Subtract the smaller force from the bigger one.', '300 − 250 = 50 N, in the direction of the bigger force, towards Team A.');
Q('science', 7, 's7-balanced', 'A rocket\'s engines push up with a bigger force than its weight. What happens?', ['It speeds up upwards.', 'It stays still.', 'It falls.', 'It moves sideways.'], 'The forces are unbalanced.', 'The upward thrust is bigger than the downward weight, so the rocket accelerates upwards.');
Q('science', 7, 's7-balanced', 'A book rests on a table. Which statement is true?', ['Gravity pulls it down and the table pushes up equally.', 'There are no forces on the book.', 'Only gravity acts on it.', 'The table pulls it down.'], 'It is not moving, so the forces must be…', 'The book is still because gravity down and the table\'s push up are balanced.');
Q('science', 7, 's7-balanced', 'Why does a spacecraft keep moving in space after its engines turn off?', ['There is almost no air resistance or friction to slow it down.', 'Space pushes it along.', 'Its weight pushes it forward.', 'The Sun blows it.'], 'What slows things down on Earth?', 'On Earth, friction and air resistance slow things. In space there is almost nothing to slow it, so it keeps moving.');

/* ======================= APOLLO TRAIL: HASS (history and timelines) ======================= */
L('h3-time', 'hass', 3, 'Timelines, decades and centuries', 'AC v9 Year 3 HASS: History (time and chronology, timelines)', [
  { t: 'A <b>timeline</b> shows events in the order they happened. The oldest event goes first.', vis: chain(['👶 born', '🏫 started school', '🎂 turned 9']) },
  { t: 'A <b>decade</b> is <b>10 years</b>. A <b>century</b> is <b>100 years</b>. A <b>millennium</b> is 1,000 years.', vis: table([['Word', 'Years'], ['decade', '10'], ['century', '100'], ['millennium', '1,000']]) },
  { t: 'We use words like <b>past</b>, <b>present</b> and <b>future</b>. Yesterday is in the past. Next week is in the future.', vis: big('⬅️ past · now · future ➡️') },
  { t: 'Calendars help us keep track of time: 7 days in a week, 12 months in a year, and 365 days in most years.', vis: big('📅 7 · 12 · 365') },
], [T('How many years are in a decade?', ['10', '100', '7', '12'], '"Dec" means ten, like a decagon.', 'A decade is 10 years.'),
    T('On a timeline, where does the oldest event go?', ['first', 'last', 'in the middle', 'anywhere'], 'Timelines go in time order.', 'The oldest event goes first.')], A);
Q('hass', 3, 'h3-time', 'How many years are in a century?', ['100', '10', '1,000', '50'], 'Think "cent", like 100 cents in a dollar.', 'A century is 100 years.');
Q('hass', 3, 'h3-time', 'Put these in order, oldest first: you learnt to walk, you started school, you were born.', ['born, walk, school', 'school, walk, born', 'walk, born, school', 'born, school, walk'], 'What has to happen first?', 'You were born, then learnt to walk, then started school.');
Q('hass', 3, 'h3-time', 'How many months are in a year?', ['12', '7', '10', '52'], 'January to December.', 'There are 12 months in a year.');
Q('hass', 3, 'h3-time', 'Which word describes something that has not happened yet?', ['future', 'past', 'yesterday', 'history'], 'Tomorrow is in the…', 'The future is the time that has not happened yet.');

L('h4-explore', 'hass', 4, 'Exploring and mapping Australia', 'AC v9 Year 4 HASS: History (First Nations Australians and early European exploration)', [
  { t: 'First Nations Australians have lived on this continent for <b>tens of thousands of years</b>. They knew the land, waterways and night sky in great detail, and passed knowledge on through stories, songs and art.', vis: big('🪃 🎨 ✨') },
  { t: 'In <b>1616</b>, Dutch sailor Dirk Hartog landed on an island off Western Australia, now called Dirk Hartog Island.', vis: big('⛵ 1616') },
  { t: 'In <b>1770</b>, James Cook sailed the ship <b>Endeavour</b> along Australia\'s east coast and mapped it.', vis: big('⛵ 1770') },
  { t: 'In <b>1788</b>, the <b>First Fleet</b> of 11 ships arrived from Britain and set up a colony at Sydney Cove. This had a huge impact on First Nations peoples, whose land it was.', vis: big('⛵×11 1788') },
], [T('Who lived in Australia for tens of thousands of years before Europeans arrived?', ['First Nations Australians', 'Dutch sailors', 'the crew of the Endeavour', 'nobody'], 'Read the first lesson card again.', 'First Nations Australians have lived here for tens of thousands of years.'),
    T('Which ship did James Cook sail along the east coast in 1770?', ['Endeavour', 'Titanic', 'Eagle', 'First Fleet'], 'It is also the name of a space shuttle.', 'Cook sailed the Endeavour in 1770.')], A);
Q('hass', 4, 'h4-explore', 'In what year did the First Fleet arrive at Sydney Cove?', ['1788', '1770', '1901', '1616'], 'It is 18 years after Cook\'s voyage.', 'The First Fleet arrived in 1788.');
Q('hass', 4, 'h4-explore', 'How many ships were in the First Fleet?', ['11', '1', '3', '50'], 'More than ten.', 'The First Fleet had 11 ships.');
Q('hass', 4, 'h4-explore', 'Dirk Hartog landed off which part of Australia in 1616?', ['Western Australia', 'Tasmania', 'Queensland', 'Victoria'], 'An island off the west coast is named after him.', 'Dirk Hartog landed on an island off Western Australia.');
Q('hass', 4, 'h4-explore', 'Put these in order, earliest first.', ['Hartog lands (1616), Cook maps the east coast (1770), First Fleet arrives (1788)', 'Cook (1770), Hartog (1616), First Fleet (1788)', 'First Fleet (1788), Cook (1770), Hartog (1616)', 'Hartog (1616), First Fleet (1788), Cook (1770)'], 'Compare the years.', '1616 comes before 1770, which comes before 1788.');

L('h5-spacerace', 'hass', 5, 'The space race', 'AC v9 Year 5 HASS: History (significant events and people; science and technology in the 20th century)', [
  { t: 'After World War II, the <b>United States</b> and the <b>Soviet Union</b> competed to be first in space. This was called the <b>space race</b>.', vis: big('🇺🇸 vs ☭') },
  { t: '<b>1957</b>: the Soviet Union launched <b>Sputnik 1</b>, the first artificial satellite. <b>1961</b>: <b>Yuri Gagarin</b> became the first person in space.', vis: big('🛰️ 1957 · 🧑‍🚀 1961') },
  { t: '<b>1969</b>: Apollo 11 landed on the Moon. <b>Neil Armstrong</b> was the first person to walk on it, followed by <b>Buzz Aldrin</b>. Michael Collins orbited above.', vis: big('🌙👣 1969') },
  { t: 'Between 1969 and 1972, <b>12 astronauts</b> walked on the Moon. Apollo 17, in 1972, was the last visit so far.', vis: big('12 👨‍🚀') },
], [T('Who was the first person in space?', ['Yuri Gagarin', 'Neil Armstrong', 'Buzz Aldrin', 'James Cook'], 'He flew in 1961.', 'Yuri Gagarin of the Soviet Union became the first person in space in 1961.'),
    T('What was Sputnik 1?', ['the first artificial satellite', 'the first Moon rover', 'a space station', 'a rocket engine'], 'It was launched in 1957.', 'Sputnik 1 was the first artificial satellite, launched in 1957.')], A);
Q('hass', 5, 'h5-spacerace', 'Who was the first person to walk on the Moon?', ['Neil Armstrong', 'Buzz Aldrin', 'Michael Collins', 'Yuri Gagarin'], 'He stepped out of the lunar module first in 1969.', 'Neil Armstrong was first, then Buzz Aldrin.');
Q('hass', 5, 'h5-spacerace', 'In what year did Apollo 11 land on the Moon?', ['1969', '1957', '1972', '1961'], 'The late 1960s.', 'Apollo 11 landed on the Moon in 1969.');
Q('hass', 5, 'h5-spacerace', 'How many people have walked on the Moon?', ['12', '2', '3', '24'], 'Six Apollo missions landed, with two moonwalkers each.', '12 astronauts walked on the Moon between 1969 and 1972.');
Q('hass', 5, 'h5-spacerace', 'Which two countries competed in the space race?', ['the United States and the Soviet Union', 'Australia and Britain', 'France and Germany', 'China and Japan'], 'One launched Sputnik, the other landed on the Moon.', 'The space race was between the United States and the Soviet Union.');

L('h6-nation', 'hass', 6, 'Australia becomes a nation', 'AC v9 Year 6 HASS: History (Federation and Australia\'s development as a nation)', [
  { t: 'Before 1901, Australia was six separate British colonies, each with its own government, laws and even railway track sizes.', vis: big('6 colonies') },
  { t: 'On <b>1 January 1901</b>, the colonies joined together to form the <b>Commonwealth of Australia</b>. This is called <b>Federation</b>. The six colonies became six states.', vis: big('🇦🇺 1901') },
  { t: 'Australia\'s first Prime Minister was <b>Edmund Barton</b>. The rules for how Australia is governed are written in the <b>Australian Constitution</b>. Canberra was later chosen as the capital.', vis: big('📜 🏛️') },
  { t: 'In 1969, Australian dishes at <b>Honeysuckle Creek</b> (near Canberra) and <b>Parkes</b> (in New South Wales) helped send TV pictures of the first Moon walk to the world.', vis: big('📡 🇦🇺 ➜ 🌙') },
], [T('In what year did Australia\'s colonies federate?', ['1901', '1788', '1969', '1854'], 'The start of the 20th century.', 'Federation happened on 1 January 1901.'),
    T('Who was Australia\'s first Prime Minister?', ['Edmund Barton', 'James Cook', 'Neil Armstrong', 'Dirk Hartog'], 'Look at the third lesson card.', 'Edmund Barton was Australia\'s first Prime Minister.')], A);
Q('hass', 6, 'h6-nation', 'What does "Federation" mean in Australia\'s history?', ['the colonies joining to form one nation', 'the First Fleet arriving', 'a gold rush', 'landing on the Moon'], 'It happened in 1901.', 'Federation was the joining of the six colonies to form the Commonwealth of Australia.');
Q('hass', 6, 'h6-nation', 'What is the capital city of Australia?', ['Canberra', 'Sydney', 'Melbourne', 'Brisbane'], 'It is in the Australian Capital Territory.', 'Canberra is Australia\'s capital.');
Q('hass', 6, 'h6-nation', 'Which document sets out the rules for how Australia is governed?', ['the Australian Constitution', 'the First Fleet\'s log book', 'a newspaper', 'the national anthem'], 'Look at the third lesson card.', 'The Australian Constitution sets out how Australia is governed.');
Q('hass', 6, 'h6-nation', 'How did Australia help with Apollo 11 in 1969?', ['Dishes at Honeysuckle Creek and Parkes received TV pictures from the Moon.', 'Australia built the rocket.', 'An Australian walked on the Moon.', 'The landing happened in Australia.'], 'Think about radio dishes.', 'Australian dishes at Honeysuckle Creek and Parkes helped send the Moon walk TV pictures to the world.');

L('h7-sky', 'hass', 7, 'Reading the sky in ancient times', 'AC v9 Year 7 HASS: History (the ancient world, knowledge and ideas)', [
  { t: 'People have studied the sky for thousands of years to keep time, plan food gathering and navigate. Many First Nations Australians see an <b>Emu in the Sky</b>, made by dark dust clouds along the Milky Way. Its position in the sky is linked with when emus lay their eggs.', vis: big('🌌 🦤') },
  { t: 'Around 350 BCE, the Greek thinker <b>Aristotle</b> noticed Earth\'s shadow on the Moon during a lunar eclipse is always <b>curved</b>. He argued this showed Earth is round.', vis: big('🌍 ➜ 🌘') },
  { t: 'Around 240 BCE, <b>Eratosthenes</b> compared shadows in two Egyptian cities and estimated the distance around Earth surprisingly well.', vis: big('📏 🌍') },
  { t: 'Polynesian navigators crossed huge areas of the Pacific Ocean by reading the stars, waves and birds. Many calendars, like the one used for Ramadan, follow the Moon.', vis: big('⛵ ⭐ 🌊') },
], [T('What makes the Emu in the Sky?', ['dark dust clouds along the Milky Way', 'a line of bright planets', 'the Moon\'s craters', 'aeroplane trails'], 'It is the dark shapes, not the bright stars.', 'The Emu in the Sky is made of dark dust clouds along the Milky Way.'),
    T('What did Aristotle notice during a lunar eclipse?', ['Earth\'s shadow on the Moon is curved.', 'The Moon turns green.', 'The Sun goes out.', 'The stars move backwards.'], 'He used it to argue Earth is round.', 'Earth\'s shadow on the Moon is always curved, which suggested Earth is a sphere.')], A);
Q('hass', 7, 'h7-sky', 'Why did many ancient peoples study the stars?', ['to keep time, plan seasons and navigate', 'to make electricity', 'to build rockets', 'to send emails'], 'Think about calendars and travel.', 'The sky helped people keep track of time and seasons and find their way.');
Q('hass', 7, 'h7-sky', 'Who estimated the distance around Earth using shadows, around 240 BCE?', ['Eratosthenes', 'Aristotle', 'Neil Armstrong', 'James Cook'], 'He compared shadows in two Egyptian cities.', 'Eratosthenes compared shadows in two places to estimate Earth\'s circumference.');
Q('hass', 7, 'h7-sky', 'How did Polynesian navigators find their way across the Pacific?', ['by reading the stars, waves and birds', 'with GPS', 'by following roads', 'with radio signals'], 'This was long before modern technology.', 'They used the stars, ocean swells and birds to navigate.');
Q('hass', 7, 'h7-sky', 'For many First Nations groups, the Emu in the Sky\'s position is linked with…', ['when emus lay their eggs', 'when it will rain fish', 'the start of school', 'when the Moon is full'], 'Look at the first lesson card.', 'Its position in the night sky is linked with the time emus lay eggs, which helped people know when to collect them.');

/* ======================= APOLLO TRAIL: ENGLISH (reading space history) ======================= */
const AP3 = 'Astronauts left footprints on the Moon in 1969. There is no wind or rain on the Moon to blow or wash them away. So the footprints will probably stay there for a very, very long time. The astronauts also left a flag and some science tools behind.';
L('e3-sequence', 'english', 3, 'Reading in order: first, next, last', 'AC v9 Year 3 English: Literacy (comprehension, sequence of events)', [
  { t: 'Many texts tell events in <b>order</b>. Words like <b>first</b>, <b>then</b>, <b>next</b>, <b>after that</b> and <b>finally</b> are clues.', vis: big('first ➜ next ➜ finally') },
  { t: '"First, the astronauts put on their suits. Next, they climbed into the rocket. Finally, the engines roared." What happened second? <b>They climbed into the rocket.</b>', vis: chain(['🧑‍🚀 suits', '🚀 climb in', '🔥 engines']) },
  { t: 'Also look for <b>time words</b>: in the morning, later, at night, in 1969.', vis: big('🌅 ➜ 🌇 ➜ 🌙') },
], [T('What happened first?', ['The rocket was built.', 'The rocket flew to the Moon.', 'The astronauts climbed in.', 'The engines roared.'], 'Look for "first".', 'The text says "First, the rocket was built."', { psg: 'First, the rocket was built. Then the astronauts climbed in. After that, the engines roared and the rocket flew to the Moon.', noSpeak: true }),
    T('Which word tells you something happened later?', ['then', 'rocket', 'built', 'Moon'], 'It is a sequence word.', '"Then" tells you this happened after the first event.', { psg: 'First, the rocket was built. Then the astronauts climbed in. After that, the engines roared and the rocket flew to the Moon.', noSpeak: true })], A);
Q('english', 3, 'e3-sequence', 'Why will the footprints on the Moon stay for a long time?', ['There is no wind or rain to remove them.', 'The astronauts glued them down.', 'The Moon is made of cheese.', 'People visit every year to fix them.'], 'Find the sentence with "wind".', 'The text says there is no wind or rain to blow or wash the footprints away.', { psg: AP3, noSpeak: true });
Q('english', 3, 'e3-sequence', 'When were the footprints made?', ['in 1969', 'last week', 'in 2001', 'the text does not say'], 'Look for a year.', 'The first sentence says 1969.', { psg: AP3, noSpeak: true });
Q('english', 3, 'e3-sequence', 'What else did the astronauts leave behind?', ['a flag and some science tools', 'their rocket and car', 'a pet dog', 'some food'], 'Check the last sentence.', 'The last sentence says they left a flag and some science tools.', { psg: AP3, noSpeak: true });
Q('english', 3, 'e3-sequence', 'What is this text mostly about?', ['footprints and things left on the Moon', 'how to build a rocket', 'rain on Earth', 'a flag in Australia'], 'Which answer fits the whole text?', 'The whole text is about the footprints and objects astronauts left on the Moon.', { psg: AP3, noSpeak: true });

const AP4 = 'The Parkes radio telescope stands in a sheep paddock in New South Wales. Its giant dish is 64 metres across. It does not take pictures with light. Instead, it listens for radio waves coming from space. In 1969 it helped bring TV pictures of the Apollo 11 Moon walk to millions of people. Today, scientists still use it to study distant stars and galaxies.';
L('e4-scan', 'english', 4, 'Finding facts fast: scanning', 'AC v9 Year 4 English: Literacy (comprehension, locating information)', [
  { t: 'When you need one fact, you don\'t have to read every word again. <b>Scan</b>: run your eyes over the text looking for a <b>key word</b>.', vis: big('👀 ➜ 🔑') },
  { t: 'Question: "How wide is the dish?" Key words: <b>wide</b>, <b>metres</b>, <b>across</b>. Look for numbers too!', vis: big('64 metres ✓') },
  { t: 'When you find the key word, read the <b>whole sentence</b> around it to check it really answers the question.', vis: big('🔍 read the sentence') },
], [T('Scan for the year. When did the telescope start work?', ['1961', '1969', '1901', 'The text does not say.'], 'Look for a number that is a year.', 'The text says it started work in 1961.', { psg: 'The Parkes telescope started work in 1961. Eight years later, it helped with Apollo 11.', noSpeak: true }),
    T('What is the best key word to scan for to answer "What does the dish listen for?"', ['listens', 'sheep', 'football', 'Parkes'], 'Which word is in the question?', '"Listen" is in the question, so scan for "listens".')], A);
Q('english', 4, 'e4-scan', 'How wide is the Parkes dish?', ['64 metres', '1969 metres', 'as wide as a sheep', '10 metres'], 'Scan for "metres".', 'The text says the dish is 64 metres across.', { psg: AP4, noSpeak: true });
Q('english', 4, 'e4-scan', 'What does the telescope listen for?', ['radio waves from space', 'sheep in the paddock', 'music', 'thunder'], 'Scan for "listens".', 'It listens for radio waves coming from space.', { psg: AP4, noSpeak: true });
Q('english', 4, 'e4-scan', 'Where is the telescope?', ['in a sheep paddock in New South Wales', 'on the Moon', 'in a city centre', 'in Western Australia'], 'Look at the first sentence.', 'It stands in a sheep paddock in New South Wales.', { psg: AP4, noSpeak: true });
Q('english', 4, 'e4-scan', 'What do scientists use it for today?', ['to study distant stars and galaxies', 'to watch TV', 'to count sheep', 'to land on the Moon'], 'Scan for "Today".', 'The last sentence says scientists use it to study distant stars and galaxies.', { psg: AP4, noSpeak: true });

const AP5 = 'In July 1969, the lunar module Eagle landed on the Moon. Neil Armstrong stepped out first, followed by Buzz Aldrin. Michael Collins stayed in orbit above, flying the command module Columbia, ready to carry everyone home. For about two and a half hours, the two moonwalkers collected rocks, set up experiments and took photographs. Then they climbed back into Eagle, blasted off and rejoined Collins.';
L('e5-infer', 'english', 5, 'Inference: reading between the lines', 'AC v9 Year 5 English: Literacy (comprehension, inferring meaning)', [
  { t: 'Sometimes a text doesn\'t say something directly, but gives you <b>clues</b>. Working it out from clues is called <b>inferring</b>.', vis: big('🔎 clues ➜ 💡') },
  { t: '"Mia grabbed her umbrella and raincoat." The text doesn\'t say it is raining, but we can <b>infer</b> it is raining (or about to).', vis: big('☂️ ➜ 🌧️') },
  { t: 'Clue + what you already know = inference. Always be ready to say <b>which words</b> gave you the idea.', vis: big('clue + know = infer') },
], [T('What can you infer about Sam?', ['Sam was tired.', 'Sam was hungry.', 'Sam was angry.', 'Sam was cold.'], 'What do yawning and rubbing eyes tell you?', 'Yawning and rubbing your eyes are clues that someone is tired.', { psg: 'Sam yawned, rubbed his eyes and lay his head on the desk.', noSpeak: true }),
    T('Which words help you infer it was hot?', ['"wiped the sweat from her face"', '"walked"', '"the park"', '"her"'], 'Which words show how the body feels?', 'Wiping sweat away is a clue that it was hot.', { psg: 'Jess walked through the park and wiped the sweat from her face.', noSpeak: true })], A);
Q('english', 5, 'e5-infer', 'Why did Michael Collins stay in orbit?', ['so the command module was ready to carry everyone home', 'because he was scared', 'because Eagle had no room', 'to take photos of Earth'], 'Look for "ready to".', 'The text says he stayed in Columbia "ready to carry everyone home". That tells us someone had to fly the ship that would take them back.', { psg: AP5, noSpeak: true });
Q('english', 5, 'e5-infer', 'Who was the second person to step onto the Moon?', ['Buzz Aldrin', 'Neil Armstrong', 'Michael Collins', 'the text does not say'], '"Followed by…"', 'Armstrong stepped out first, "followed by Buzz Aldrin".', { psg: AP5, noSpeak: true });
Q('english', 5, 'e5-infer', 'What can you infer about Eagle?', ['It could take off from the Moon again.', 'It stayed on the Moon forever.', 'It never landed.', 'Collins flew it.'], 'What did they do after climbing back in?', 'The text says they "blasted off" in Eagle and rejoined Collins, so Eagle could take off again.', { psg: AP5, noSpeak: true });
Q('english', 5, 'e5-infer', 'About how long did the moonwalk last?', ['about two and a half hours', 'two days', 'ten minutes', 'a week'], 'Scan for "hours".', 'The text says "about two and a half hours".', { psg: AP5, noSpeak: true });

const AP6 = 'In 1971, astronaut David Scott stood on the Moon holding a hammer in one hand and a falcon feather in the other. On Earth, the feather would drift down slowly because air pushes against it. But the Moon has almost no air. Scott let go of both at the same moment. Because there was no air to slow the feather, the hammer and the feather hit the ground together, just as the scientist Galileo had predicted hundreds of years earlier.';
L('e6-cause', 'english', 6, 'Cause and effect', 'AC v9 Year 6 English: Literacy (comprehension, cause and effect)', [
  { t: 'A <b>cause</b> is why something happens. The <b>effect</b> is what happens.', vis: big('cause ➜ effect') },
  { t: 'Signal words: <b>because</b>, <b>so</b>, <b>as a result</b>, <b>therefore</b>, <b>since</b>. "The road was icy, <b>so</b> the car slid." Cause: icy road. Effect: the car slid.', vis: big('🧊 ➜ 🚗💨') },
  { t: 'Sometimes the effect comes first: "The game was cancelled <b>because</b> of the storm." The storm is still the cause.', vis: big('effect ⬅️ because ⬅️ cause') },
], [T('What is the cause?', ['the heavy rain', 'the river flooding', 'the bridge', 'the town'], 'Which happened first and made the other happen?', 'The heavy rain caused the river to flood.', { psg: 'Because of the heavy rain, the river flooded the town\'s bridge.', noSpeak: true }),
    T('Which signal word shows cause and effect?', ['therefore', 'blue', 'quickly', 'under'], 'It links a reason to a result.', '"Therefore" signals a result.')], A);
Q('english', 6, 'e6-cause', 'Why would a feather fall slowly on Earth?', ['Air pushes against it.', 'It is heavier than a hammer.', 'Gravity is stronger on feathers.', 'Feathers are magnetic.'], 'Find the word "because".', 'The text says the feather drifts slowly "because air pushes against it".', { psg: AP6, noSpeak: true });
Q('english', 6, 'e6-cause', 'What was the effect of having no air on the Moon?', ['The hammer and feather hit the ground together.', 'The feather floated away.', 'The hammer fell slowly.', 'Scott could not let go.'], 'What happened when he let go?', 'With no air to slow the feather, both landed together.', { psg: AP6, noSpeak: true });
Q('english', 6, 'e6-cause', 'Who had predicted this result hundreds of years earlier?', ['Galileo', 'David Scott', 'Neil Armstrong', 'a falcon'], 'Check the last sentence.', 'The text says Galileo had predicted it.', { psg: AP6, noSpeak: true });
Q('english', 6, 'e6-cause', 'Why did Scott let go of both objects at the same moment?', ['to make it a fair test', 'because his arms were tired', 'to scare the falcon', 'because the hammer was hot'], 'What would happen if he dropped one first?', 'Letting go at the same moment made it a fair test, so any difference would come only from the air (or lack of it).', { psg: AP6, noSpeak: true });

const AP7 = 'Some people say the Moon landings were faked. However, the evidence that they happened is overwhelming. Astronauts brought back 382 kilograms of Moon rock, which scientists around the world have studied. Mirrors left on the Moon\'s surface are still used today: observatories bounce lasers off them to measure the Moon\'s distance. Spacecraft orbiting the Moon have even photographed the landing sites, showing the equipment and the astronauts\' tracks. In my view, anyone who looks honestly at this evidence will agree: we really did go to the Moon.';
L('e7-evidence', 'english', 7, 'Viewpoint and evidence', 'AC v9 Year 7 English: Literacy (analysing arguments, evidence and the author\'s point of view)', [
  { t: 'Persuasive texts have a <b>viewpoint</b> (the author\'s opinion) and give <b>evidence</b> (facts that can be checked) to support it.', vis: big('🗣️ view + 📊 evidence') },
  { t: 'Strong evidence is specific and checkable: numbers, measurements, photographs, experts. Weak evidence is vague: "everyone knows".', vis: table([['Strong', 'Weak'], ['382 kg of rock', '"everyone knows"'], ['photographs', '"I just feel"']]) },
  { t: 'Watch for <b>signal phrases</b> that show opinion: "in my view", "I believe", "clearly". A good reader asks: <b>does the evidence really support the view?</b>', vis: big('"In my view…" 🤔') },
], [T('Which is the strongest evidence?', ['Tests showed the water had 3 times more salt.', 'Everyone knows the water is salty.', 'I feel the water is salty.', 'The water seems salty, probably.'], 'Which can be checked?', 'A measured test result can be checked, so it is the strongest evidence.'),
    T('Which phrase signals an opinion?', ['"I believe"', '"was measured at"', '"in 1969"', '"382 kilograms"'], 'It tells you what someone thinks.', '"I believe" signals an opinion.')], A);
Q('english', 7, 'e7-evidence', 'What is the author\'s viewpoint?', ['The Moon landings really happened.', 'The Moon landings were faked.', 'Moon rock is boring.', 'Lasers are dangerous.'], 'Look at the last sentence.', 'The author argues that we really did go to the Moon.', { psg: AP7, noSpeak: true });
Q('english', 7, 'e7-evidence', 'Which piece of evidence does the author give?', ['Mirrors on the Moon still reflect lasers from Earth.', 'Everyone believes in the Moon landings.', 'The author has seen the Moon.', 'Rockets are very loud.'], 'Which is a checkable fact in the text?', 'The text says observatories still bounce lasers off mirrors left on the Moon.', { psg: AP7, noSpeak: true });
Q('english', 7, 'e7-evidence', 'Which phrase shows the author\'s opinion?', ['"In my view"', '"382 kilograms"', '"bounce lasers"', '"landing sites"'], 'Look for words about what someone thinks.', '"In my view" signals the author\'s opinion.', { psg: AP7, noSpeak: true });
Q('english', 7, 'e7-evidence', 'Why does the author mention scientists "around the world"?', ['to show the evidence was checked by many independent experts', 'to say scientists like travelling', 'to fill up space', 'to prove the Moon is round'], 'Why would many different scientists matter?', 'If many independent scientists studied the rocks, the evidence is harder to fake, which strengthens the argument.', { psg: AP7, noSpeak: true });

/* ======================= MOON BUGGY RALLY: ENGLISH (word study) ======================= */
L('e3-compound', 'english', 3, 'Compound words', 'AC v9 Year 3 English: Language (spelling, compound words)', [
  { t: 'A <b>compound word</b> is made by joining two smaller words. <b>moon</b> + <b>light</b> = <b>moonlight</b>.', vis: big('🌙 + 💡 = moonlight') },
  { t: 'More: space + ship = spaceship, sun + flower = sunflower, foot + print = footprint.', vis: table([['Word 1', 'Word 2', 'Compound'], ['space', 'ship', 'spaceship'], ['foot', 'print', 'footprint']]) },
  { t: 'Spell each part, then join them with <b>no gap</b>.', vis: big('star + fish = starfish') },
], [T('Which is a compound word?', ['sunflower', 'flower', 'sunny', 'flowers'], 'Can you split it into two whole words?', 'Sun + flower = sunflower.'),
    T('rain + bow = ?', ['rainbow', 'rain bow', 'rainbo', 'bowrain'], 'Join them with no gap.', 'Rain + bow = rainbow.')], B);
Q('english', 3, 'e3-compound', 'Which two words make "footprint"?', ['foot + print', 'fo + otprint', 'foo + tprint', 'feet + prints'], 'Split it into two real words.', 'Foot + print = footprint.');
Q('english', 3, 'e3-compound', 'space + ship = ?', ['spaceship', 'space ship', 'spaceshipp', 'shipspace'], 'Join them with no gap.', 'Space + ship = spaceship.');
Q('english', 3, 'e3-compound', 'Which word is NOT a compound word?', ['rocket', 'moonlight', 'starfish', 'sunshine'], 'Which one can\'t be split into two words?', '"Rocket" is one word. The others are two words joined.');
Q('english', 3, 'e3-compound', 'Which compound word means a quick look at the time on your wrist?', ['wristwatch', 'wristband', 'stopwatch', 'clockwise'], 'Wrist + something you tell time with.', 'Wrist + watch = wristwatch.');

L('e4-prefix', 'english', 4, 'Prefixes: un-, re-, dis- and pre-', 'AC v9 Year 4 English: Language (prefixes and word meaning)', [
  { t: 'A <b>prefix</b> is a group of letters added to the <b>start</b> of a word. It changes the meaning.', vis: big('un + lock = unlock') },
  { t: '<b>un-</b> and <b>dis-</b> often mean "not" or "the opposite": unhappy, disagree. <b>re-</b> means "again": rebuild. <b>pre-</b> means "before": preheat.', vis: table([['Prefix', 'Meaning', 'Example'], ['un-', 'not', 'unsafe'], ['dis-', 'opposite', 'disconnect'], ['re-', 'again', 'recharge'], ['pre-', 'before', 'preview']]) },
  { t: 'The spelling of the base word does not change: dis + appear = disappear (with one s).', vis: big('dis + appear = disappear') },
], [T('What does "recharge" mean?', ['charge again', 'not charge', 'charge before', 'charge loudly'], 're- means…', 're- means again, so recharge means charge again.'),
    T('Which prefix makes the opposite of "connect"?', ['dis-', 're-', 'pre-', 'super-'], 'You disconnect a cable.', 'dis + connect = disconnect, the opposite of connect.')], B);
Q('english', 4, 'e4-prefix', 'What does "unsafe" mean?', ['not safe', 'very safe', 'safe again', 'safe before'], 'un- means not.', 'Unsafe means not safe.');
Q('english', 4, 'e4-prefix', 'Add "pre-" to "view". What does "preview" mean?', ['to see before', 'to see again', 'to not see', 'to see badly'], 'pre- means before.', 'A preview is a look at something before it happens.');
Q('english', 4, 'e4-prefix', 'Which word has a prefix that means "again"?', ['rebuild', 'unkind', 'disagree', 'builder'], 'Look for re-.', 'Rebuild means build again.');
Q('english', 4, 'e4-prefix', 'Which is spelt correctly?', ['disappear', 'dissappear', 'disapear', 'dissapear'], 'dis + appear: don\'t change appear.', 'dis + appear = disappear, with one s and two p\'s.');

L('e5-suffix', 'english', 5, 'Suffixes: -ful, -less, -ness and -ly', 'AC v9 Year 5 English: Language (suffixes and spelling rules)', [
  { t: 'A <b>suffix</b> goes at the <b>end</b> of a word and changes how it is used. help + ful = helpful.', vis: big('help + ful = helpful') },
  { t: '<b>-ful</b> means full of (careful). <b>-less</b> means without (careless). <b>-ness</b> makes a noun (kindness). <b>-ly</b> often makes an adverb (quickly).', vis: table([['Suffix', 'Example'], ['-ful', 'hopeful'], ['-less', 'fearless'], ['-ness', 'darkness'], ['-ly', 'slowly']]) },
  { t: 'Spelling rule: if a word ends in a consonant + <b>y</b>, change the y to <b>i</b>: happy ➜ happiness, easy ➜ easily.', vis: big('happy ➜ happiness') },
  { t: 'The suffix -ful has only <b>one l</b>: careful, beautiful, wonderful.', vis: big('care<b>ful</b> ✓') },
], [T('What does "fearless" mean?', ['without fear', 'full of fear', 'fear again', 'a little fear'], '-less means without.', 'Fearless means without fear.'),
    T('happy + ness = ?', ['happiness', 'happyness', 'hapiness', 'happness'], 'Change the y to i.', 'Happy ends in a consonant + y, so change y to i: happiness.')], B);
Q('english', 5, 'e5-suffix', 'Which is spelt correctly?', ['beautiful', 'beautifull', 'beautyful', 'beautefull'], '-ful has one l, and y changes to i.', 'Beauty + ful = beautiful (y changes to i, and -ful has one l).');
Q('english', 5, 'e5-suffix', 'easy + ly = ?', ['easily', 'easyly', 'easly', 'easilly'], 'Consonant + y: change y to i.', 'Easy becomes easily.');
Q('english', 5, 'e5-suffix', 'Which word means "full of hope"?', ['hopeful', 'hopeless', 'hoping', 'hopeness'], '-ful means full of.', 'Hopeful means full of hope.');
Q('english', 5, 'e5-suffix', 'Which suffix turns "dark" into a noun?', ['-ness', '-ly', '-ful', '-er'], 'The ___ of space.', 'Dark + ness = darkness, a noun.');

L('e6-homophone', 'english', 6, 'Homophones', 'AC v9 Year 6 English: Language (spelling homophones)', [
  { t: '<b>Homophones</b> sound the same but have different spellings and meanings: <b>there</b>, <b>their</b> and <b>they\'re</b>.', vis: big('there · their · they\'re') },
  { t: '<b>there</b> = a place (over there). <b>their</b> = belongs to them (their rover). <b>they\'re</b> = they are.', vis: table([['Word', 'Test'], ['there', 'here/there'], ['their', 'belongs to them'], ["they're", 'they are']]) },
  { t: 'More: <b>to</b> (towards), <b>too</b> (also, or too much), <b>two</b> (2). <b>your</b> (belongs to you), <b>you\'re</b> (you are).', vis: big('to · too · two') },
  { t: 'Test it: say the long form. If "they are" fits, write they\'re. If "you are" fits, write you\'re.', vis: big('they\'re = they are ✓') },
], [T('Choose the right word: "___ parking the buggy now."', ["They're", 'There', 'Their', 'Thair'], 'Does "they are" fit?', '"They are parking the buggy now" makes sense, so the answer is they\'re.'),
    T('Choose: "I want to come ___!"', ['too', 'to', 'two', 'tow'], 'It means "also".', 'Too means also.')], B);
Q('english', 6, 'e6-homophone', 'Choose: "The astronauts checked ___ oxygen tanks."', ['their', 'there', "they're", 'thier'], 'The tanks belong to them.', 'Their shows the tanks belong to the astronauts.');
Q('english', 6, 'e6-homophone', 'Choose: "___ going to love the rally!"', ["You're", 'Your', 'Yore', 'Youre'], 'Does "you are" fit?', '"You are going to love the rally", so you\'re.');
Q('english', 6, 'e6-homophone', 'Choose: "The rover has ___ wheels on each side."', ['two', 'to', 'too', 'tow'], 'It is a number.', 'Two is the number 2.');
Q('english', 6, 'e6-homophone', 'Which pair are homophones?', ['flour and flower', 'moon and noon', 'rock and sock', 'star and start'], 'They must sound exactly the same.', 'Flour and flower sound the same but mean different things.');

L('e7-roots', 'english', 7, 'Greek and Latin word roots', 'AC v9 Year 7 English: Language (word origins and morphology)', [
  { t: 'Many English words are built from Greek and Latin <b>roots</b>. Knowing them helps you work out new words.', vis: big('tele + scope') },
  { t: '<b>tele</b> = far. <b>scope</b> = look at. So a <b>telescope</b> is for looking at far things.', vis: table([['Root', 'Meaning', 'Example'], ['tele', 'far', 'telephone'], ['astro / aster', 'star', 'astronaut'], ['scope', 'look', 'microscope'], ['micro', 'small', 'microchip']]) },
  { t: 'More roots: <b>graph</b> = write (autograph), <b>port</b> = carry (transport), <b>aqua</b> = water (aquarium), <b>naut</b> = sailor (astronaut = star sailor).', vis: big('astro + naut = star sailor') },
], [T('What does "tele" mean?', ['far', 'small', 'water', 'star'], 'Think of telescope and telephone.', 'Tele means far.'),
    T('What does "astronaut" literally mean?', ['star sailor', 'far writer', 'small looker', 'water carrier'], 'astro + naut', 'Astro means star and naut means sailor, so star sailor.')], B);
Q('english', 7, 'e7-roots', 'Using roots, what is a "microscope" for?', ['looking at very small things', 'looking at far things', 'writing small words', 'carrying water'], 'micro = small, scope = look.', 'A microscope is for looking at very small things.');
Q('english', 7, 'e7-roots', 'Which root means "carry"?', ['port', 'graph', 'tele', 'aqua'], 'Think of transport.', 'Port means carry, as in transport and portable.');
Q('english', 7, 'e7-roots', 'An "asteroid" is named after which root?', ['aster (star)', 'aqua (water)', 'port (carry)', 'micro (small)'], 'Through a telescope, asteroids looked like little points of light.', 'Aster means star. Early astronomers named asteroids because they looked star-like through telescopes.');
Q('english', 7, 'e7-roots', 'What does "autograph" mean, using roots? (auto = self)', ['writing by yourself, your own signature', 'a photo of a car', 'a far-away picture', 'a small drawing'], 'graph = write.', 'Auto = self and graph = write, so an autograph is your own signature.');

/* ======================= MOON BUGGY RALLY: LANGUAGE (driving words) ======================= */
const DRIVE = {
  fr: { left: 'gauche', right: 'droite', big: 'grand', small: 'petit', fast: 'rapide', slow: 'lent' },
  es: { left: 'izquierda', right: 'derecha', big: 'grande', small: 'pequeño', fast: 'rápido', slow: 'lento' },
  de: { left: 'links', right: 'rechts', big: 'groß', small: 'klein', fast: 'schnell', slow: 'langsam' },
  zh: { left: '左|zuǒ', right: '右|yòu', big: '大|dà', small: '小|xiǎo', fast: '快|kuài', slow: '慢|màn' },
  ja: { left: 'ひだり|hidari', right: 'みぎ|migi', big: 'おおきい|ōkii', small: 'ちいさい|chiisai', fast: 'はやい|hayai', slow: 'おそい|osoi' },
};
for (const [lc, D] of Object.entries(DRIVE)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]); const extra = LANGDATA[lc].flag ? { flag: LANGDATA[lc].flag } : {};
  L(`l-${lc}-4`, 'language', 0, `${name}: driving words`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Directions: left = ${w('left')}, right = ${w('right')}.`, vis: big('⬅️ ➡️') },
    { t: `Describing: big = ${w('big')}, small = ${w('small')}, fast = ${w('fast')}, slow = ${w('slow')}.`, vis: big('🪨 · 🪨 · 🏎️ · 🐢') },
    { t: 'Play "rover says": a grown-up calls out a word and you point left or right, or move fast or slow!', vis: big('🗣️ ➜ 👉') },
  ], [T(`What does ${w('left')} mean?`, ['left', 'right', 'fast', 'big'], 'Look at the first card.', `${w('left')} means left.`, { lang: lc }),
      T('How do you say "slow"?', [w('slow'), w('fast'), w('small'), w('right')], 'Think of the 🐢.', `Slow is ${w('slow')}.`, { lang: lc })], { lang: lc, shared: true, zone: 'buggy', ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-4`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('right')} mean?`, ['right', 'left', 'slow', 'small'], 'The opposite of left.', `${w('right')} means right.`);
  LQ(`How do you say "fast" in ${name}?`, [w('fast'), w('slow'), w('big'), w('left')], 'Think of the 🏎️.', `Fast is ${w('fast')}.`);
  LQ(`What does ${w('big')} mean?`, ['big', 'small', 'fast', 'right'], 'The opposite of small.', `${w('big')} means big.`);
  LQ(`How do you say "small" in ${name}?`, [w('small'), w('big'), w('slow'), w('left')], 'The opposite of big.', `Small is ${w('small')}.`);
}

/* ======================= FAR SIDE TELESCOPE: SCIENCE (light and the sky) ======================= */
L('s3-glow', 'science', 3, 'Making light and reflecting light', 'AC v9 Year 3 Science: Physical sciences (sources of light)', [
  { t: 'Some things <b>make their own light</b>. They are called <b>light sources</b>: the Sun and other stars, fire, torches and lightning.', vis: big('☀️ ⭐ 🔥 🔦') },
  { t: 'Other things only <b>reflect</b> light: light bounces off them into our eyes. A mirror, a bike reflector and the Moon all reflect light.', vis: big('🪞 🌙') },
  { t: 'The Moon makes <b>no light of its own</b>. Moonlight is really <b>sunlight</b> bouncing off the Moon.', vis: chain(['☀️ Sun', '🌙 Moon', '👀 you']) },
], [T('Which of these is a light source?', ['a torch', 'the Moon', 'a mirror', 'a bike reflector'], 'Which one makes its own light?', 'A torch makes its own light. The others only reflect light.'),
    T('Why does the Moon shine?', ['It reflects light from the Sun.', 'It is on fire.', 'It has giant light bulbs.', 'It is a star.'], 'Read the last card again.', 'The Moon reflects sunlight. It makes no light of its own.')], F);
Q('science', 3, 's3-glow', 'Which of these makes its own light?', ['a star', 'a planet', 'the Moon', 'a window'], 'Our Sun is one of these.', 'Stars make their own light, like our Sun.');
Q('science', 3, 's3-glow', 'Which of these reflects light but does not make it?', ['a mirror', 'a campfire', 'the Sun', 'a lit candle'], 'Light bounces off it.', 'A mirror only reflects light.');
Q('science', 3, 's3-glow', 'Moonlight is really…', ['sunlight reflected off the Moon', 'light made inside the Moon', 'light from Earth\'s cities', 'starlight made by the Moon'], 'Where does the Moon get its light?', 'Moonlight is sunlight that has bounced off the Moon.');
Q('science', 3, 's3-glow', 'Why can\'t you see anything in a completely dark room?', ['There is no light to bounce into your eyes.', 'Your eyes are switched off.', 'Darkness is a solid.', 'The walls absorb your eyes.'], 'We see things when light reaches our eyes.', 'We see objects when light bounces off them into our eyes. With no light at all, nothing reaches our eyes.');

L('s4-phases', 'science', 4, 'Phases of the Moon', 'AC v9 Year 4 Science: Earth and space sciences (the Moon\'s phases)', [
  { t: 'The Moon seems to change shape over about a month. These shapes are called <b>phases</b>.', vis: big('🌑 🌒 🌓 🌔 🌕') },
  { t: 'The Sun always lights up <b>half</b> of the Moon. As the Moon travels around Earth, we see different amounts of that lit half.', vis: chain(['☀️', '🌗', '🌍']) },
  { t: '<b>New Moon</b>: we can\'t see the lit side. <b>Full Moon</b>: we see all of the lit side. In between we see crescents, quarters and gibbous shapes.', vis: table([['Phase', 'How much we see lit'], ['new moon', 'none'], ['quarter', 'half the disc'], ['full moon', 'the whole disc']]) },
  { t: 'When the lit part is growing, the Moon is <b>waxing</b>. When it is shrinking, it is <b>waning</b>. A full cycle takes about <b>29.5 days</b>.', vis: big('waxing ➜ full ➜ waning') },
], [T('What causes the Moon\'s phases?', ['seeing different amounts of its sunlit half as it orbits Earth', 'Earth\'s shadow covering it every night', 'the Moon changing its real shape', 'clouds on the Moon'], 'The Sun always lights half the Moon.', 'As the Moon orbits, we see different amounts of the half lit by the Sun.'),
    T('When the lit part of the Moon is growing, the Moon is…', ['waxing', 'waning', 'new', 'eclipsed'], 'Wax on, wax up!', 'A growing Moon is waxing.')], F);
Q('science', 4, 's4-phases', 'About how long does the Moon take to go through all its phases?', ['about 29.5 days', 'one day', 'one week', 'one year'], 'About a month.', 'A full cycle of phases takes about 29.5 days.');
Q('science', 4, 's4-phases', 'During a full Moon, we see…', ['all of the Moon\'s sunlit side', 'none of the sunlit side', 'only a thin crescent', 'only the far side'], '"Full" is a clue.', 'At full Moon the whole side facing us is lit.');
Q('science', 4, 's4-phases', 'Which phase comes after a full Moon?', ['waning gibbous', 'waxing crescent', 'new moon straight away', 'waxing gibbous'], 'After full, the lit part starts shrinking.', 'After full Moon, the lit part shrinks, so the next phase is waning gibbous.');
Q('science', 4, 's4-phases', 'During a new Moon, why can\'t we see the Moon?', ['Its lit side faces away from Earth.', 'It has moved behind the Sun forever.', 'It has stopped orbiting.', 'It is hidden by clouds on Earth.'], 'Where is the sunlit half pointing?', 'At new Moon, the sunlit half faces away from us, so the side we see is dark.');

L('s5-lightpath', 'science', 5, 'How light travels', 'AC v9 Year 5 Science: Physical sciences (light travels in straight lines, reflection, shadows)', [
  { t: 'Light travels in <b>straight lines</b>. That is why you can\'t see around corners.', vis: big('🔦 ➡️➡️➡️') },
  { t: 'When light hits something <b>opaque</b> (like wood or a person), it is blocked and a <b>shadow</b> forms behind it.', vis: big('🔦 ➡️ 🧍 ▓ shadow') },
  { t: '<b>Transparent</b> materials (clear glass) let light straight through. <b>Translucent</b> materials (frosted glass, baking paper) let some light through but you can\'t see clearly.', vis: table([['Type', 'Example'], ['transparent', 'clear glass'], ['translucent', 'baking paper'], ['opaque', 'brick']]) },
  { t: 'Light <b>reflects</b> off surfaces. Smooth, shiny surfaces like mirrors reflect light neatly, so you can see an image.', vis: big('🪞 ↗️') },
], [T('Why do shadows form?', ['An opaque object blocks the light.', 'Light bends around objects.', 'The object makes darkness.', 'Light is sucked into the ground.'], 'Light travels in straight lines.', 'An opaque object blocks the straight-line light, leaving a dark area behind it.'),
    T('Frosted glass is…', ['translucent', 'transparent', 'opaque', 'a light source'], 'Some light gets through, but it is blurry.', 'Frosted glass lets some light through but you can\'t see clearly, so it is translucent.')], F);
Q('science', 5, 's5-lightpath', 'Which material is transparent?', ['clear glass', 'cardboard', 'brick', 'a wooden door'], 'You can see straight through it.', 'Clear glass lets light straight through.');
Q('science', 5, 's5-lightpath', 'Why can\'t you see around a corner?', ['Light travels in straight lines.', 'Corners absorb light.', 'Light is too slow.', 'Your eyes only look down.'], 'How does light travel?', 'Light travels in straight lines, so it doesn\'t bend around corners to reach your eyes.');
Q('science', 5, 's5-lightpath', 'A torch shines on a wall. You hold your hand in the beam. What appears on the wall?', ['a shadow of your hand', 'a rainbow', 'a reflection of the torch', 'nothing changes'], 'Your hand is opaque.', 'Your hand blocks the light, so its shadow appears.');
Q('science', 5, 's5-lightpath', 'Which surface reflects light best to make a clear image?', ['a smooth mirror', 'a woolly jumper', 'a brick wall', 'tree bark'], 'Smooth and shiny.', 'A smooth, shiny mirror reflects light neatly, making a clear image.');

L('s6-refract', 'science', 6, 'Bending light: refraction and lenses', 'AC v9 Year 6 Science: Physical sciences (light, refraction and lenses)', [
  { t: 'Light changes speed when it moves from one material into another, like from air into water. This makes it <b>bend</b>. Bending light is called <b>refraction</b>.', vis: big('〰️ air ➜ 💧 water') },
  { t: 'That is why a straw in a glass of water looks <b>bent</b> or broken at the water line.', vis: big('🥤 ➜ looks bent') },
  { t: 'A <b>lens</b> is curved glass that bends light on purpose. Magnifying glasses, glasses, cameras and many telescopes use lenses.', vis: big('🔍 👓 📷 🔭') },
  { t: 'A <b>prism</b> bends each colour by a slightly different amount, so it splits white light into a <b>rainbow</b> of colours.', vis: big('⚪ ➜ 🔺 ➜ 🌈') },
], [T('Why does a straw look bent in water?', ['Light bends as it passes from water into air.', 'Water melts straws.', 'The straw really bends.', 'Water is a mirror.'], 'This is refraction.', 'Light changes direction at the water\'s surface, so the straw looks bent.'),
    T('What does a prism do to white light?', ['splits it into a rainbow of colours', 'turns it off', 'makes it white again', 'makes it hotter'], 'Think of a rainbow.', 'A prism bends each colour a different amount, spreading white light into colours.')], F);
Q('science', 6, 's6-refract', 'What is refraction?', ['the bending of light as it passes from one material into another', 'light bouncing off a mirror', 'light being blocked to make a shadow', 'light being made by a torch'], 'It happens at the water line.', 'Refraction is light bending as it moves between materials.');
Q('science', 6, 's6-refract', 'Which of these uses a lens?', ['a magnifying glass', 'a brick', 'a cardboard box', 'a metal spoon'], 'It makes things look bigger.', 'A magnifying glass uses a curved lens to bend light.');
Q('science', 6, 's6-refract', 'White light is really…', ['a mixture of colours', 'just one colour', 'a type of sound', 'made of shadows'], 'What does a prism show?', 'A prism shows that white light is a mixture of all the colours of the rainbow.');
Q('science', 6, 's6-refract', 'Raindrops can bend sunlight and split it into colours. What do we see?', ['a rainbow', 'lightning', 'an eclipse', 'a shadow'], 'It has seven colour bands.', 'Raindrops act like tiny prisms and make a rainbow.');

L('s7-spectrum', 'science', 7, 'Light we can\'t see: the electromagnetic spectrum', 'AC v9 Year 7 Science: Physical and Earth and space sciences (radiation and telescopes)', [
  { t: 'Visible light is just one part of a family of waves called the <b>electromagnetic spectrum</b>. All of them travel at the speed of light.', vis: big('📻 · 🔥 · 🌈 · ☀️ · 🦴') },
  { t: 'From longest waves to shortest: <b>radio</b>, <b>microwaves</b>, <b>infrared</b>, <b>visible light</b>, <b>ultraviolet</b>, <b>X-rays</b>, <b>gamma rays</b>.', vis: table([['Wave', 'Used for'], ['radio', 'radio telescopes, phones'], ['infrared', 'heat cameras, remotes'], ['ultraviolet', 'causes sunburn'], ['X-rays', 'seeing bones']]) },
  { t: '<b>Radio telescopes</b>, like the dish at Parkes, collect radio waves from space. Radio waves can pass through dust clouds that block visible light.', vis: big('📡 ⬅️ 〰️ 🌌') },
  { t: 'Earth\'s atmosphere blocks some waves, like most X-rays and some ultraviolet. That is why some telescopes are put in space.', vis: big('🛰️ 🔭') },
], [T('Which type of wave do radio telescopes collect?', ['radio waves', 'X-rays', 'sound waves', 'water waves'], 'It is in the name.', 'Radio telescopes collect radio waves.'),
    T('Which waves cause sunburn?', ['ultraviolet', 'radio', 'microwaves', 'infrared'], 'Sunscreen protects you from them.', 'Ultraviolet (UV) light causes sunburn.')], F);
Q('science', 7, 's7-spectrum', 'Which of these has the longest waves?', ['radio waves', 'visible light', 'X-rays', 'gamma rays'], 'Look at the order in the lesson.', 'Radio waves are the longest in the electromagnetic spectrum.');
Q('science', 7, 's7-spectrum', 'Doctors use which waves to see bones?', ['X-rays', 'radio waves', 'infrared', 'microwaves'], 'You get one if you break your arm.', 'X-rays pass through soft tissue but are blocked by bone.');
Q('science', 7, 's7-spectrum', 'Why are some telescopes put in space?', ['Earth\'s atmosphere blocks some types of waves.', 'Space is closer to the stars by a lot.', 'It is cheaper.', 'Telescopes don\'t work on the ground.'], 'Think about what the air blocks.', 'The atmosphere blocks most X-rays and some ultraviolet, so telescopes that study them need to be above it.');
Q('science', 7, 's7-spectrum', 'What do all electromagnetic waves have in common?', ['They travel at the speed of light.', 'They are all visible.', 'They all cause sunburn.', 'They all need air to travel.'], 'Read the first lesson card again.', 'All electromagnetic waves travel at the speed of light, and they can travel through empty space.');

/* ======================= FAR SIDE TELESCOPE: DIGITAL TECHNOLOGIES (data and networks) ======================= */
L('d3-tally', 'digital', 3, 'Collecting data with tallies and tables', 'AC v9 Year 3 Digital Technologies: Knowledge and understanding (data collection and representation)', [
  { t: '<b>Data</b> is information we collect, like how many craters we counted or each student\'s favourite planet.', vis: big('📋 📊') },
  { t: 'A <b>tally</b> is a quick way to count. Draw a line for each one. The fifth line crosses the other four to make a bundle of 5.', vis: big('卌 || = 7') },
  { t: 'A <b>table</b> organises data into rows and columns so it is easy to read and compare.', vis: table([['Planet', 'Votes'], ['Mars', '7'], ['Saturn', '5'], ['Earth', '3']]) },
], [T('How many does this tally show: 卌 |||', ['8', '3', '5', '6'], 'A bundle is 5.', '5 + 3 = 8.'),
    T('In the lesson table, which planet got the most votes?', ['Mars', 'Saturn', 'Earth', 'Jupiter'], 'Find the biggest number.', 'Mars has 7, the most votes.')], F);
Q('digital', 3, 'd3-tally', 'How many does this tally show: 卌 卌 |', ['11', '3', '10', '13'], 'Two bundles of 5 plus one.', '5 + 5 + 1 = 11.');
Q('digital', 3, 'd3-tally', 'What is data?', ['information we collect', 'a type of computer', 'a kind of game', 'a planet'], 'Counts, votes and measurements are all…', 'Data is information we collect, like counts or measurements.');
Q('digital', 3, 'd3-tally', 'Why do we put data in a table?', ['to make it easy to read and compare', 'to hide it', 'to make it longer', 'to delete it'], 'Rows and columns.', 'Tables organise data so it is easy to read and compare.');
Q('digital', 3, 'd3-tally', 'In a tally, the fifth mark…', ['crosses the other four to make a bundle', 'is drawn bigger', 'is a circle', 'is left out'], 'It makes counting by fives easy.', 'The fifth mark crosses the first four, making a bundle of 5.');

const MORSE = { S: '· · ·', O: '— — —', E: '·', T: '—' };
L('d4-codes', 'digital', 4, 'Codes: representing data with symbols', 'AC v9 Year 4 Digital Technologies: Knowledge and understanding (representing data with codes and symbols)', [
  { t: 'Computers and people can turn information into <b>codes</b>: patterns of symbols that stand for something else.', vis: big('🔤 ➜ · — ➜ 🔤') },
  { t: '<b>Morse code</b> uses short signals (dots) and long signals (dashes). It was used to send messages by radio and wire.', vis: table([['Letter', 'Morse'], ['S', MORSE.S], ['O', MORSE.O], ['E', MORSE.E], ['T', MORSE.T]]) },
  { t: 'The famous distress signal <b>SOS</b> is: · · · — — — · · ·', vis: big('· · · — — — · · ·') },
  { t: 'Codes are everywhere: traffic lights, emoji, barcodes and QR codes all represent information with symbols.', vis: big('🚦 😀 ▮▯▮ 🔳') },
], [T('In Morse code, what is "S"?', ['· · ·', '— — —', '·', '—'], 'Look at the table.', 'S is three dots.'),
    T('What do the colours of a traffic light represent?', ['instructions: stop, slow down or go', 'the weather', 'the time', 'nothing'], 'Red, amber, green…', 'Traffic light colours are a code for stop, slow down and go.')], F);
Q('digital', 4, 'd4-codes', 'In Morse code, what is "O"?', ['— — —', '· · ·', '·', '— ·'], 'Look at the lesson table.', 'O is three dashes.');
Q('digital', 4, 'd4-codes', 'What does · · · — — — · · · spell in Morse code?', ['SOS', 'OSO', 'SET', 'TOE'], 'Three dots is S, three dashes is O.', '· · · is S and — — — is O, so it spells SOS.');
Q('digital', 4, 'd4-codes', 'What is a code?', ['a pattern of symbols that stands for information', 'a type of computer screen', 'a password you must never change', 'a broken program'], 'Morse, emoji and barcodes are examples.', 'A code uses symbols to represent information.');
Q('digital', 4, 'd4-codes', 'Which of these is a code that a scanner reads at the shops?', ['a barcode', 'a receipt', 'a shopping bag', 'a price sticker colour'], 'It is made of black and white lines.', 'A barcode represents a product number as lines that a scanner can read.');

L('d5-networks', 'digital', 5, 'Networks and the internet', 'AC v9 Year 5 Digital Technologies: Knowledge and understanding (networks and how data is transmitted)', [
  { t: 'A <b>network</b> is two or more devices connected so they can share data, like computers in a school or tablets at home.', vis: big('💻 ↔️ 📱 ↔️ 🖨️') },
  { t: 'Devices connect with <b>wires</b> (cables) or <b>wirelessly</b> (Wi-Fi, Bluetooth, mobile signals).', vis: table([['Wired', 'Wireless'], ['network cable', 'Wi-Fi'], ['fibre optic', 'Bluetooth']]) },
  { t: 'A <b>router</b> directs data between devices and connects your home network to the internet.', vis: big('📱 ➜ 📶 router ➜ 🌐') },
  { t: 'The <b>internet</b> is a giant network of networks that links millions of networks around the world.', vis: big('🌐 = 🕸️ of networks') },
], [T('What is a network?', ['devices connected so they can share data', 'a single computer', 'a type of keyboard', 'a computer game'], 'Think of computers in a school.', 'A network is connected devices sharing data.'),
    T('Which of these is a wireless connection?', ['Wi-Fi', 'a network cable', 'a USB cable', 'a fibre optic cable'], 'No wires!', 'Wi-Fi sends data through the air with radio waves.')], F);
Q('digital', 5, 'd5-networks', 'What does a router do?', ['directs data between devices and the internet', 'prints documents', 'stores photos only', 'charges batteries'], 'It "routes" data.', 'A router directs data around the network and connects it to the internet.');
Q('digital', 5, 'd5-networks', 'The internet is best described as…', ['a giant network of networks', 'one big computer', 'a website', 'a type of cable'], 'It links networks all over the world.', 'The internet connects millions of networks.');
Q('digital', 5, 'd5-networks', 'Which is a wired connection?', ['a network cable', 'Bluetooth', 'Wi-Fi', 'a mobile signal'], 'You can see it.', 'A network cable is a wired connection.');
Q('digital', 5, 'd5-networks', 'Why do schools connect their computers into a network?', ['to share files, printers and the internet', 'to make the computers heavier', 'so they use more power', 'to stop them working'], 'What can connected devices do?', 'Networks let devices share data, printers and an internet connection.');

L('d6-packets', 'digital', 6, 'How data travels: packets', 'AC v9 Year 6 Digital Technologies: Knowledge and understanding (how data is transmitted across networks)', [
  { t: 'Big files are not sent in one piece. They are split into small chunks called <b>packets</b>.', vis: big('📦📦📦📦') },
  { t: 'Each packet carries a label with the <b>address</b> it is going to and its <b>number</b>, so it can be put back in order.', vis: table([['Packet', 'To', 'Number'], ['📦', '192.168.1.5', '1 of 3'], ['📦', '192.168.1.5', '2 of 3']]) },
  { t: 'Packets can take <b>different routes</b> and arrive out of order. The receiving device puts them back together. Missing packets are sent again.', vis: big('📦3 📦1 📦2 ➜ 1 2 3') },
  { t: 'Signals from spacecraft are radio waves too. Australia\'s <b>Canberra Deep Space Communication Complex</b> is one of three stations around the world that talk to deep space missions.', vis: big('🛰️ 〰️ 📡 🇦🇺') },
], [T('Why are files split into packets?', ['Small pieces travel through networks more easily and can be re-sent if lost.', 'To make the file bigger.', 'Because computers can\'t read whole files.', 'To slow the network down.'], 'What happens if one piece is lost?', 'Small packets share the network well, and only a lost packet needs re-sending, not the whole file.'),
    T('Why does each packet have a number?', ['so the packets can be put back in the right order', 'to make it heavier', 'to show the price', 'to decorate it'], 'Packets can arrive out of order.', 'The numbers let the receiver rebuild the file in the right order.')], F);
Q('digital', 6, 'd6-packets', 'Packets arrive in the order 3, 1, 2. What does the receiving device do?', ['puts them back in order: 1, 2, 3', 'throws them all away', 'uses them in the order 3, 1, 2', 'sends them back'], 'Each packet has a number.', 'The device uses the packet numbers to rebuild the data in order.');
Q('digital', 6, 'd6-packets', 'What information does each packet carry so it reaches the right device?', ['an address', 'a picture of the sender', 'a password', 'a stamp'], 'Like a letter in the post.', 'Each packet is labelled with the address of where it is going.');
Q('digital', 6, 'd6-packets', 'One packet goes missing. What usually happens?', ['Only that packet is sent again.', 'The whole internet stops.', 'The file is deleted.', 'Nothing can ever be sent again.'], 'Why use small packets?', 'Only the missing packet needs to be re-sent.');
Q('digital', 6, 'd6-packets', 'Which Australian facility communicates with deep space missions?', ['the Canberra Deep Space Communication Complex', 'the Sydney Opera House', 'the Great Barrier Reef', 'Uluru'], 'It is near the nation\'s capital.', 'The Canberra Deep Space Communication Complex is one of three stations that talk to spacecraft far from Earth.');

// Caesar cipher answers are worked out by code, so they are always right.
const caesar = (s, k) => s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65));
L('d7-cipher', 'digital', 7, 'Encryption: keeping messages secret', 'AC v9 Year 7 Digital Technologies: Knowledge and understanding (encryption and securing data)', [
  { t: '<b>Encryption</b> scrambles a message so only someone with the <b>key</b> can read it. It keeps passwords, messages and bank details safe online.', vis: big('🔓 ➜ 🔐') },
  { t: 'One of the oldest is the <b>Caesar cipher</b>: shift every letter along the alphabet by the same number (the key).', vis: big('A ➜ D · B ➜ E · C ➜ F') },
  { t: `With a key of 3, MOON becomes <b>${caesar('MOON', 3)}</b>. To decrypt, shift back by 3.`, vis: big(`MOON ➜ ${caesar('MOON', 3)}`) },
  { t: 'A Caesar cipher is easy to crack: there are only 25 possible keys to try. Modern encryption uses keys so long that guessing would take computers billions of years.', vis: big('25 keys 🤏 vs 🔢🔢🔢') },
], [T('With a key of 1, what does CAT become?', [caesar('CAT', 1), 'BZS', 'DBS', 'CAT'], 'Shift each letter one step along.', `C ➜ D, A ➜ B, T ➜ U, so ${caesar('CAT', 1)}.`),
    T('What do you need to decrypt a message?', ['the key', 'a faster computer', 'a bigger screen', 'nothing'], 'It unlocks the code.', 'You need the key to unscramble an encrypted message.')], F);
Q('digital', 7, 'd7-cipher', `Using a Caesar cipher with a key of 3, what does STAR become?`, [caesar('STAR', 3), caesar('STAR', 1), caesar('STAR', -3), 'RATS'], 'Shift each letter 3 places forward.', `S ➜ V, T ➜ W, A ➜ D, R ➜ U, so ${caesar('STAR', 3)}.`);
Q('digital', 7, 'd7-cipher', `This message used a key of 1: ${caesar('ROVER', 1)}. What does it say?`, ['ROVER', caesar('ROVER', 2), 'QNUDQ', 'RIVER'], 'Shift each letter 1 place back.', `Shifting ${caesar('ROVER', 1)} back by 1 gives ROVER.`);
Q('digital', 7, 'd7-cipher', 'Why is a Caesar cipher easy to crack?', ['There are only 25 possible keys to try.', 'It uses numbers.', 'It is written backwards.', 'It is too long.'], 'How many different shifts are there?', 'There are only 25 useful shifts, so you can try them all quickly.');
Q('digital', 7, 'd7-cipher', 'What is encryption used for online?', ['keeping data like passwords and messages private', 'making websites load slower', 'changing the screen colour', 'deleting viruses'], 'Think about what needs to stay secret.', 'Encryption protects private data so others can\'t read it.');
