// Stage 3 question pool growth: Year 3 (adds to the existing lessons, so every question still links to its lesson).
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
import { Q } from './reef.js';
const R = { noSpeak: true };

/* ---------- Reef Dive ---------- */
Q('english', 3, 'e3-nounverb', 'Which word is the verb? "The crab runs across the sand."', ['runs', 'crab', 'sand', 'across'], 'A verb is a doing word.', '"Runs" is what the crab does, so it is the verb.');
Q('english', 3, 'e3-nounverb', 'Which word is a noun? "The whale sang loudly."', ['whale', 'sang', 'loudly', 'the'], 'A noun names a person, place or thing.', '"Whale" names an animal, so it is a noun.');
Q('english', 3, 'e3-nounverb', 'Which of these words is a verb?', ['swim', 'beach', 'shell', 'boat'], 'Which one is something you can do?', 'You can swim, so "swim" is a verb.');
Q('english', 3, 'e3-nounverb', 'Which of these words is a noun?', ['island', 'dive', 'splash', 'float'], 'Which one names a place or thing?', '"Island" names a place, so it is a noun.');
Q('english', 3, 'e3-nounverb', 'Which word is the verb? "Mia kicked the ball."', ['kicked', 'Mia', 'ball', 'the'], 'What did Mia do?', 'Mia kicked, so "kicked" is the verb.');
Q('english', 3, 'e3-nounverb', 'How many nouns are in this sentence? "The fish and the octopus hid in the coral."', ['3', '2', '1', '4'], 'Find the things: fish, octopus…', 'Fish, octopus and coral are nouns, so there are 3.');
Q('science', 3, 's3-living', 'Which of these is alive?', ['a mushroom', 'a rock', 'a plastic toy', 'a cloud'], 'Which one grows and reproduces?', 'A mushroom is a fungus. It grows and reproduces, so it is living.');
Q('science', 3, 's3-living', 'A seed is planted and watered. What shows it is living?', ['It grows into a plant.', 'It is brown.', 'It is small.', 'It is hard.'], 'Living things grow.', 'Growing is a sign of life, so the seed is living.');
Q('science', 3, 's3-living', 'Which of these was once living but is now dead?', ['a fallen dry leaf', 'a stone', 'a glass marble', 'a metal spoon'], 'Which one came from a plant?', 'The leaf grew on a living tree, but once it fell and dried out it was no longer alive.');
Q('science', 3, 's3-living', 'Which of these do plants need to live?', ['sunlight', 'chocolate', 'music', 'plastic'], 'Plants make their food using…', 'Plants use sunlight, water and air to make their own food.');
Q('hass', 3, 'h3-states', 'What is the capital city of New South Wales?', ['Sydney', 'Melbourne', 'Brisbane', 'Perth'], 'It has a famous Harbour Bridge.', 'Sydney is the capital of New South Wales.');
Q('hass', 3, 'h3-states', 'What is the capital city of Queensland?', ['Brisbane', 'Cairns', 'Darwin', 'Sydney'], 'It is in the south-east of the state.', 'Brisbane is the capital of Queensland.');
Q('hass', 3, 'h3-states', 'What is the capital city of Western Australia?', ['Perth', 'Adelaide', 'Broome', 'Darwin'], 'It is on the west coast.', 'Perth is the capital of Western Australia.');
Q('hass', 3, 'h3-states', 'How many states does Australia have?', ['6', '8', '4', '10'], 'There are also 2 mainland territories.', 'Australia has 6 states: NSW, Victoria, Queensland, SA, WA and Tasmania.');
Q('hass', 3, 'h3-states', 'Darwin is the capital of…', ['the Northern Territory', 'Queensland', 'Western Australia', 'South Australia'], 'It is in the Top End.', 'Darwin is the capital of the Northern Territory.');
Q('hass', 3, 'h3-states', 'Adelaide is the capital of…', ['South Australia', 'Victoria', 'Tasmania', 'Western Australia'], 'Its name has a direction in it.', 'Adelaide is the capital of South Australia.');
Q('digital', 3, 'd3-algo', 'What is an algorithm?', ['a set of steps to do a task', 'a kind of computer', 'a type of robot arm', 'a picture on a screen'], 'Think of a recipe.', 'An algorithm is a list of steps, in order, to do a task.');
Q('digital', 3, 'd3-algo', 'Brushing teeth: which step comes LAST?', ['Rinse your mouth.', 'Put toothpaste on the brush.', 'Pick up the toothbrush.', 'Brush your teeth.'], 'What do you do after brushing?', 'You rinse at the end, after brushing.');
Q('digital', 3, 'd3-algo', 'A robot starts on square 1 and moves forward 3 squares. Which square is it on?', ['4', '3', '2', '5'], 'Count 3 moves from 1.', '1 + 3 = 4, so it ends on square 4.');
Q('digital', 3, 'd3-algo', 'Which is the best first step for planting a seed?', ['Dig a small hole.', 'Water the plant.', 'Pick the flowers.', 'Cover the seed with soil.'], 'You need somewhere to put the seed.', 'You dig a hole first, then put the seed in, cover it and water it.');
Q('digital', 3, 'd3-algo', 'A robot facing north turns right twice. Which way is it facing now?', ['south', 'east', 'west', 'north'], 'Right once is east. Right again is…', 'North, then east, then south.');

/* ---------- Outback Ranger ---------- */
Q('hass', 3, 'h3-maps', 'In which direction does the Sun rise?', ['east', 'west', 'north', 'south'], 'It sets in the west.', 'The Sun rises in the east.');
Q('hass', 3, 'h3-maps', 'Which direction is opposite east?', ['west', 'north', 'south', 'up'], 'Think of the compass rose.', 'East and west are opposite each other.');
Q('hass', 3, 'h3-maps', 'A map symbol of a small tent most likely shows…', ['a camping area', 'a hospital', 'a school', 'a river'], 'Where do people put up tents?', 'A tent symbol usually shows a place to camp.');
Q('hass', 3, 'h3-maps', 'If you face north, which direction is on your right?', ['east', 'west', 'south', 'north'], 'Draw a compass: N at top, E at…', 'When you face north, east is on your right.');
Q('hass', 3, 'h3-maps', 'A map that shows the whole world on a ball is called a…', ['globe', 'compass', 'atlas page', 'key'], 'It spins on a stand.', 'A globe is a round model of Earth.');
Q('hass', 3, 'h3-maps', 'What do the letters N, E, S and W stand for on a compass?', ['north, east, south, west', 'near, east, side, west', 'north, edge, south, wide', 'none, every, some, where'], 'They are the four main directions.', 'N, E, S and W are north, east, south and west.');
Q('science', 3, 's3-daynight', 'What does Earth spin around?', ['its axis', 'the Moon', 'the stars', 'a planet called Mars'], 'It is an imaginary line through the North and South Poles.', 'Earth spins on its axis, an imaginary line from pole to pole.');
Q('science', 3, 's3-daynight', 'When your side of Earth turns away from the Sun, it is…', ['night', 'day', 'summer', 'noon'], 'No sunlight reaches you.', 'When your side faces away from the Sun, it is night.');
Q('science', 3, 's3-daynight', 'Where is the Sun in the sky in the middle of the day?', ['highest in the sky', 'just rising in the east', 'setting in the west', 'below the ground'], 'Shadows are shortest then.', 'Around midday the Sun is at its highest point.');
Q('science', 3, 's3-daynight', 'Which animal is mostly awake at night?', ['a possum', 'a magpie', 'a kookaburra', 'a butterfly'], 'Nocturnal animals are active at night.', 'Possums are nocturnal, so they are active at night.');
Q('science', 3, 's3-daynight', 'Your shadow points west. Where is the Sun?', ['in the east', 'in the west', 'directly above you', 'behind a cloud'], 'Shadows point away from the light.', 'Shadows point away from the Sun, so the Sun is in the east.');

/* ---------- Rainforest Zipline ---------- */
Q('english', 3, 'e3-punct', 'Which sentence has the right capital letters and end mark?', ['We went to Cairns on Monday.', 'we went to Cairns on Monday.', 'We went to cairns on Monday.', 'We went to Cairns on monday'], 'Check the start, names, days and the end.', 'It starts with a capital, Cairns and Monday have capitals, and it ends with a full stop.');
Q('english', 3, 'e3-punct', 'Which punctuation mark ends a telling sentence?', ['. (full stop)', '? (question mark)', ', (comma)', '" (quotation mark)'], 'A statement ends with…', 'Telling sentences end with a full stop.');
Q('english', 3, 'e3-punct', 'Which word needs a capital letter? "my friend sam lives near the river."', ['my and sam', 'friend and river', 'lives and near', 'only river'], 'First word, and names.', '"My" starts the sentence and "Sam" is a name, so both need capitals.');
Q('english', 3, 'e3-punct', 'Which sentence is a question?', ['Can you see the waterfall?', 'I can see the waterfall.', 'Look at the waterfall!', 'The waterfall is tall.'], 'Which one asks something?', 'It asks something and ends with a question mark.');
Q('english', 3, 'e3-punct', 'Which of these always starts with a capital letter?', ['the name of a month', 'every noun', 'the word "and"', 'every verb'], 'January, February…', 'Names of months, like January, always start with a capital letter.');
Q('english', 3, 'e3-punct', 'Which sentence shows surprise and is punctuated correctly?', ['Wow, look at that butterfly!', 'wow, look at that butterfly!', 'Wow, look at that butterfly?', 'Wow look at that Butterfly'], 'It shows surprise.', 'It starts with a capital and ends with an exclamation mark to show surprise.');
const RF3 = 'The Daintree Rainforest is in far north Queensland. It is one of the oldest rainforests in the world. Many plants and animals live there, such as tree frogs, butterflies and cassowaries. Visitors can walk on boardwalks so they do not damage the plants.';
Q('english', 3, 'e3-mainidea', 'What is the main idea of this text?', ['The Daintree is an old rainforest full of life.', 'Tree frogs are green.', 'Boardwalks are made of wood.', 'Queensland is big.'], 'Which answer is about the whole text?', 'Every sentence tells us about the Daintree Rainforest and the life in it.', { psg: RF3, ...R });
Q('english', 3, 'e3-mainidea', 'Where is the Daintree Rainforest?', ['far north Queensland', 'Tasmania', 'the middle of Australia', 'Victoria'], 'Look at the first sentence.', 'The first sentence says it is in far north Queensland.', { psg: RF3, ...R });
Q('english', 3, 'e3-mainidea', 'Why do visitors walk on boardwalks?', ['so they do not damage the plants', 'because it is faster', 'to see the sea', 'to find cassowaries'], 'Read the last sentence.', 'The text says boardwalks stop visitors damaging the plants.', { psg: RF3, ...R });
Q('english', 3, 'e3-mainidea', 'Which animal is NOT named in the text?', ['kangaroo', 'tree frog', 'butterfly', 'cassowary'], 'Check the list of animals.', 'The text names tree frogs, butterflies and cassowaries, but not kangaroos.', { psg: RF3, ...R });
const RF3b = 'Bats are very important in the rainforest. At night, fruit bats fly from tree to tree. They eat fruit and drink nectar from flowers. As they travel, they carry seeds and pollen, which helps new plants grow.';
Q('english', 3, 'e3-mainidea', 'What is the main idea of this text?', ['Bats help the rainforest by spreading seeds and pollen.', 'Bats fly at night.', 'Flowers have nectar.', 'Fruit is tasty.'], 'Which answer covers everything?', 'The text explains how bats help the rainforest grow.', { psg: RF3b, ...R });
Q('english', 3, 'e3-mainidea', 'When do fruit bats fly?', ['at night', 'in the morning', 'only in winter', 'at lunchtime'], 'Find the word "night".', 'The text says they fly at night.', { psg: RF3b, ...R });

/* ---------- Mission Control ---------- */
Q('digital', 3, 'd3-io', 'Which of these is an input device you type on?', ['a keyboard', 'a printer', 'a speaker', 'a monitor'], 'Input means putting information IN.', 'You type on a keyboard to put information into a computer.');
Q('digital', 3, 'd3-io', 'Which of these is an output device that puts information onto paper?', ['a printer', 'a mouse', 'a microphone', 'a keyboard'], 'Output means information coming OUT.', 'A printer puts information out onto paper.');
Q('digital', 3, 'd3-io', 'You talk to a smart speaker. Your voice is…', ['an input', 'an output', 'a battery', 'a cable'], 'It goes into the device.', 'Your voice goes into the device, so it is an input.');
Q('digital', 3, 'd3-io', 'A camera on a tablet is used to…', ['input pictures', 'output sound', 'print photos', 'charge the battery'], 'It takes pictures in.', 'The camera takes pictures into the tablet, so it is an input device.');
Q('digital', 3, 'd3-io', 'Headphones are…', ['an output device', 'an input device', 'a type of keyboard', 'a computer'], 'Sound comes out of them.', 'Sound comes out of headphones, so they are an output device.');
Q('digital', 3, 'd3-io', 'A game controller with a joystick is…', ['an input device', 'an output device', 'a screen', 'a speaker'], 'You use it to give instructions to the game.', 'You use it to send your moves into the game, so it is an input device.');

/* ---------- Crater Hop ---------- */
Q('science', 3, 's3-heat', 'Which would keep you warmest on a cold night?', ['a woolly jumper', 'a metal sheet', 'a wet T-shirt', 'a paper bag'], 'Which slows heat down best?', 'Wool slows heat leaving your body, so it keeps you warm.');
Q('science', 3, 's3-heat', 'A metal spoon is left in hot soup. What happens to the handle?', ['It gets hot.', 'It gets colder.', 'It melts straight away.', 'Nothing happens.'], 'Metal lets heat through easily.', 'Heat moves through the metal from the soup to the handle, so it gets hot.');
Q('science', 3, 's3-heat', 'Which of these is NOT a heat source?', ['a block of ice', 'a fire', 'the Sun', 'a heater'], 'Which one does not give off heat?', 'Ice does not give off heat. It takes in heat and melts.');
Q('science', 3, 's3-heat', 'Rubbing your hands together quickly makes them…', ['warmer', 'colder', 'wet', 'sticky'], 'Try it!', 'Rubbing makes friction, which makes heat, so your hands get warmer.');
Q('science', 3, 's3-heat', 'Why do people often wear light-coloured clothes on a hot sunny day?', ['Light colours soak up less heat from the Sun.', 'Light colours are heavier.', 'Dark clothes are not allowed.', 'Light colours make you taller.'], 'Dark colours soak up more sunlight.', 'Light colours reflect more sunlight, so they stay cooler than dark colours.');
Q('science', 3, 's3-heat', 'A thermometer measures…', ['how hot or cold something is', 'how heavy something is', 'how long something is', 'how fast something goes'], 'It shows the temperature.', 'A thermometer measures temperature: how hot or cold something is.');

/* ---------- Apollo Trail ---------- */
Q('hass', 3, 'h3-time', 'How many years are in a decade?', ['10', '100', '12', '1000'], '"Dec" means ten.', 'A decade is 10 years.');
Q('hass', 3, 'h3-time', 'How many days are in a week?', ['7', '5', '10', '12'], 'Monday to Sunday.', 'There are 7 days in a week.');
Q('hass', 3, 'h3-time', 'Which year came first?', ['1901', '1969', '2000', '2025'], 'The smallest number is the earliest.', '1901 is the earliest year of these.');
Q('hass', 3, 'h3-time', 'Something that happened long ago is in the…', ['past', 'future', 'present', 'tomorrow'], 'It already happened.', 'Things that have already happened are in the past.');
Q('hass', 3, 'h3-time', 'A timeline shows events…', ['in the order they happened', 'in alphabetical order', 'in order of size', 'in a random order'], 'Time goes in order.', 'A timeline puts events in the order they happened.');
Q('hass', 3, 'h3-time', 'How many years are in two centuries?', ['200', '20', '100', '2000'], 'One century is 100 years.', '2 × 100 = 200 years.');
const AP3b = 'First, the astronauts put on their space suits. Next, they climbed down the ladder of the lander. Then they planted a flag. Finally, they collected Moon rocks to bring home.';
Q('english', 3, 'e3-sequence', 'What did the astronauts do first?', ['put on their space suits', 'planted a flag', 'collected Moon rocks', 'climbed down the ladder'], 'Look for "First".', 'The text begins: "First, the astronauts put on their space suits."', { psg: AP3b, ...R });
Q('english', 3, 'e3-sequence', 'What did they do just after climbing down the ladder?', ['planted a flag', 'put on their suits', 'flew home', 'collected rocks'], 'Look for "Then".', '"Then they planted a flag" comes straight after the ladder.', { psg: AP3b, ...R });
Q('english', 3, 'e3-sequence', 'What did they do last?', ['collected Moon rocks', 'planted a flag', 'climbed down the ladder', 'put on their space suits'], 'Look for "Finally".', '"Finally" tells us the last step: collecting Moon rocks.', { psg: AP3b, ...R });
Q('english', 3, 'e3-sequence', 'Which word in the text tells you a step is the last one?', ['Finally', 'First', 'Next', 'Then'], 'It means "at the end".', '"Finally" signals the last step.', { psg: AP3b, ...R });

/* ---------- Moon Buggy Rally ---------- */
Q('english', 3, 'e3-compound', 'Which two words make "sunshine"?', ['sun + shine', 'su + nshine', 'sunsh + ine', 'sun + sine'], 'Look for two whole words.', '"Sunshine" is "sun" and "shine" joined together.');
Q('english', 3, 'e3-compound', 'moon + light = ?', ['moonlight', 'moonlit', 'lightmoon', 'moonslight'], 'Join them in order.', '"Moon" + "light" makes "moonlight".');
Q('english', 3, 'e3-compound', 'Which of these is a compound word?', ['rainbow', 'rabbit', 'river', 'rocket'], 'Which one is made of two smaller words?', '"Rainbow" is "rain" + "bow".');
Q('english', 3, 'e3-compound', 'Which word can join "star" to make a compound word?', ['fish', 'run', 'big', 'blue'], 'A sea animal shaped like a star…', '"Starfish" is a compound word.');
Q('english', 3, 'e3-compound', 'Which of these is NOT a compound word?', ['planet', 'sandcastle', 'seashell', 'football'], 'Can you split it into two real words?', '"Planet" cannot be split into two real words.');
Q('english', 3, 'e3-compound', 'Which two words make "bedroom"?', ['bed + room', 'be + droom', 'bedr + oom', 'bed + broom'], 'Where do you sleep?', '"Bedroom" is "bed" + "room".');

/* ---------- Far Side Telescope ---------- */
Q('science', 3, 's3-glow', 'Which of these is a light source?', ['a torch that is switched on', 'the Moon', 'a mirror', 'a white wall'], 'Which one gives off light, not just bounces it?', 'A switched-on torch makes its own light. The others only reflect light.');
Q('science', 3, 's3-glow', 'Which surface reflects light best?', ['a shiny mirror', 'a black jumper', 'a muddy rock', 'a dark carpet'], 'Which one can you see yourself in?', 'Smooth, shiny surfaces like mirrors reflect light best.');
Q('science', 3, 's3-glow', 'A shadow forms when…', ['something blocks the light', 'light gets brighter', 'it rains', 'the Moon is full'], 'Light cannot pass through you.', 'A shadow forms where an object blocks light.');
Q('science', 3, 's3-glow', 'Which of these is a natural light source?', ['the Sun', 'a lamp', 'a TV', 'a torch'], 'It was not made by people.', 'The Sun is a natural light source.');
Q('science', 3, 's3-glow', 'Why do bike riders wear reflective strips at night?', ['They bounce car headlights back so drivers see them.', 'They make the bike faster.', 'They keep riders warm.', 'They make their own light.'], 'Reflect means bounce back.', 'Reflective strips bounce light back to drivers, so the rider is easier to see.');
Q('science', 3, 's3-glow', 'We see objects because…', ['light from them enters our eyes', 'our eyes shoot out light', 'objects make noise', 'objects are warm'], 'Think about the dark room.', 'Light bounces off objects into our eyes, which lets us see them.');
Q('digital', 3, 'd3-tally', 'How many does this tally show: 卌 |||', ['8', '7', '9', '5'], 'One bundle is 5.', '5 + 3 = 8.');
Q('digital', 3, 'd3-tally', 'How many does this tally show: 卌 卌 卌', ['15', '3', '12', '10'], 'Count by fives.', '5, 10, 15.');
Q('digital', 3, 'd3-tally', 'The class voted: dogs 7, cats 5, fish 2. Which pet got the most votes?', ['dogs', 'cats', 'fish', 'they tied'], 'Find the biggest number.', 'Dogs got 7 votes, which is the most.');
Q('digital', 3, 'd3-tally', 'The class voted: dogs 7, cats 5, fish 2. How many votes altogether?', ['14', '12', '9', '15'], 'Add them all.', '7 + 5 + 2 = 14.');
Q('digital', 3, 'd3-tally', 'Which question would collect data?', ['What is your favourite fruit?', 'Close the door.', 'Hooray!', 'The sky is blue.'], 'Data is information you collect by asking or counting.', 'Asking everyone their favourite fruit collects information, which is data.');
Q('digital', 3, 'd3-tally', 'Why do we group tally marks in fives?', ['so they are quick to count', 'because it looks pretty', 'to use less ink', 'because 5 is the biggest number'], 'Counting by fives is fast.', 'Bundles of five can be counted quickly: 5, 10, 15…');
