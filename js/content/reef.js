// Reef Dive (Earth) lessons and questions, Years 3 to 7. Australian English.
// Convention: in every question the FIRST option is the correct one. The game shuffles them.
// flag: '…' marks anything the author is not 100% sure of; it appears on the review list (REVIEW.md).
import { big, table, chain, blocks, bits } from './vis.js';
import { MATHS_LESSONS } from './maths.js';

const POOL = [];
const LESSONS = { ...MATHS_LESSONS };
let n = 0;
function Q(subj, year, lesson, q, o, hint, why, extra = {}) { POOL.push({ id: `${lesson}-${++n}`, subj, year, lesson, q, o, hint, why, ...extra }); }
function L(id, subj, year, title, ac, steps, tryQs, extra = {}) { LESSONS[id] = { subj, year, title, ac, steps, tryQs, ...extra }; }
const T = (q, o, hint, why, extra = {}) => ({ q, o, hint, why, ...extra });

/* ================= ENGLISH ================= */
L('e3-nounverb', 'english', 3, 'Nouns and verbs', 'AC v9 Year 3 English: Language (word classes)', [
  { t: 'A <b>noun</b> names a person, place, animal or thing. Turtle, beach, shell and Cairns are all nouns.', vis: big('🐢 🏖️ 🐚', 'nouns name things') },
  { t: 'A <b>verb</b> is a doing or being word. Swims, dives, eats and is are all verbs.', vis: big('🏊 🤿 🍽️', 'verbs are doing words') },
  { t: 'In "The turtle <b>swims</b> to the reef", <b>turtle</b> and <b>reef</b> are nouns. <b>Swims</b> is the verb.', vis: big('turtle · swims · reef') },
  { t: 'Quick test: if you can put "I" or "they" in front of it (they swim, they dive), it is probably a verb. If you can put "the" in front of it (the shell), it is probably a noun.', vis: big('they ___ ?<br>the ___ ?') },
], [T('Which word is a noun? "The crab hides."', ['crab', 'hides', 'The', 'none of them'], 'Which word names an animal?', '"Crab" names an animal, so it is a noun.'),
    T('Which word is the verb? "Fish swim fast."', ['swim', 'Fish', 'fast', 'none of them'], 'Which word is the doing word?', '"Swim" is what the fish do, so it is the verb.')]);
Q('english', 3, 'e3-nounverb', 'Which word is the verb? "The dolphin jumped over the wave."', ['jumped', 'dolphin', 'over', 'wave'], 'What did the dolphin do?', '"Jumped" is the doing word, so it is the verb.');
Q('english', 3, 'e3-nounverb', 'Which word is a noun? "A shark glided past quietly."', ['shark', 'glided', 'past', 'quietly'], 'Which word names an animal or thing?', '"Shark" names an animal, so it is a noun.');
Q('english', 3, 'e3-nounverb', 'Which word is the verb? "Seagulls fly above the beach."', ['fly', 'Seagulls', 'above', 'beach'], 'Put "they" in front of each word. Which one makes sense?', '"They fly" makes sense. "Fly" is the doing word.');
Q('english', 3, 'e3-nounverb', 'How many nouns are in this sentence? "The turtle ate seagrass near the island."', ['3', '2', '4', '1'], 'Look for words that name an animal, a plant, a place or a thing.', 'Turtle, seagrass and island are nouns. That makes 3.');

L('e4-adj', 'english', 4, 'Adjectives and adverbs', 'AC v9 Year 4 English: Language (adjectives and adverbs)', [
  { t: 'An <b>adjective</b> describes a noun. It tells you what kind, which one or how many. A <b>tiny</b> seahorse. A <b>spotty</b> eel.', vis: big('🐠 tiny, stripy, bright') },
  { t: 'An <b>adverb</b> usually describes a verb. It tells you <b>how</b>, <b>when</b> or <b>where</b> something happens.', vis: big('🐋 sang loudly', 'how did it sing?') },
  { t: 'Many adverbs end in <b>-ly</b>: slowly, quickly, gently. Some don\'t: soon, here, often.', vis: table([['Adverb', 'Tells us'], ['slowly', 'how'], ['yesterday', 'when'], ['outside', 'where']]) },
  { t: 'Try it: "The <b>huge</b> whale swam <b>gracefully</b>." Huge describes the whale (adjective). Gracefully describes how it swam (adverb).', vis: big('huge 🐋 gracefully') },
], [T('Which word is an adjective? "The tiny seahorse swayed."', ['tiny', 'seahorse', 'swayed', 'The'], 'Which word describes the seahorse?', '"Tiny" tells us what the seahorse is like, so it is an adjective.'),
    T('Which word is an adverb? "The whale sang loudly."', ['loudly', 'whale', 'sang', 'The'], 'Which word tells you how the whale sang?', '"Loudly" tells us how it sang, so it is an adverb.')]);
Q('english', 4, 'e4-adj', 'Which word is an adjective? "A spotty eel peeked out of the rock."', ['spotty', 'peeked', 'rock', 'out'], 'Which word describes what the eel looks like?', '"Spotty" describes the eel, so it is an adjective.');
Q('english', 4, 'e4-adj', 'Which word is an adverb? "The octopus moved slowly across the sand."', ['slowly', 'octopus', 'moved', 'sand'], 'Which word tells you how the octopus moved?', '"Slowly" tells us how it moved, so it is an adverb.');
Q('english', 4, 'e4-adj', 'Which of these words is an adjective?', ['spiky', 'quickly', 'swim', 'ocean'], 'Which word could describe a noun, like "a ___ puffer fish"?', '"A spiky puffer fish" makes sense. Spiky describes a noun, so it is an adjective.', { flag: 'Option "ocean" is a noun, but it can describe another noun ("ocean breeze"). The question is still fair, but check you are happy with it.' });
Q('english', 4, 'e4-adj', '"The waves crashed noisily." What does the adverb "noisily" tell us?', ['how the waves crashed', 'where the waves crashed', 'when the waves crashed', 'what colour the waves were'], 'Adverbs tell us how, when or where. Which one fits "noisily"?', '"Noisily" tells us how the waves crashed.');

L('e5-conj', 'english', 5, 'Conjunctions: joining ideas', 'AC v9 Year 5 English: Language (clauses and conjunctions)', [
  { t: 'A <b>conjunction</b> joins two ideas into one sentence. Common ones: and, but, so, because, when, although, if.', vis: big('idea + conjunction + idea') },
  { t: '<b>And</b> adds an idea. <b>But</b> and <b>although</b> show a contrast. <b>Because</b> gives a reason. <b>So</b> shows a result.', vis: table([['Conjunction', 'Job'], ['and', 'adds'], ['but, although', 'contrast'], ['because', 'reason'], ['so', 'result'], ['when, if', 'time or condition']]) },
  { t: '"We stayed in the shade <b>because</b> it was hot." The second part gives the reason.', vis: big('😎 because ☀️') },
  { t: 'Pick a conjunction by asking: is the second idea a reason, a result, a contrast or a time?', vis: big('🤔') },
], [T('Choose the conjunction that shows a reason: "I wore a rash vest ____ the sun was strong."', ['because', 'but', 'or', 'although'], 'Is the second part a reason?', 'The strong sun is the reason, so "because" fits.'),
    T('Which word is a conjunction? "I like crabs but I don\'t like jellyfish."', ['but', 'like', 'crabs', 'jellyfish'], 'Which word joins the two ideas?', '"But" joins the two ideas and shows a contrast.')]);
Q('english', 5, 'e5-conj', 'Choose the conjunction that shows a contrast: "The reef is beautiful ____ it is in danger from warming seas."', ['but', 'because', 'so', 'when'], 'The two ideas are opposite in feeling. Which word shows that?', '"But" shows a contrast between beautiful and in danger.');
Q('english', 5, 'e5-conj', 'Choose the best conjunction: "We wore hats ____ the sun was very hot."', ['because', 'but', 'although', 'or'], 'Is the second part a reason or a contrast?', 'The hot sun is the reason we wore hats, so "because" fits.');
Q('english', 5, 'e5-conj', 'Choose the conjunction that shows time: "Turtles come ashore ____ they are ready to lay eggs."', ['when', 'but', 'or', 'although'], 'Which word tells us at what time something happens?', '"When" tells us the time the turtles come ashore.');
Q('english', 5, 'e5-conj', 'Which word is the conjunction? "I wanted to snorkel, but the water was too rough."', ['but', 'wanted', 'water', 'rough'], 'Which word joins the two ideas?', '"But" joins "I wanted to snorkel" and "the water was too rough".');

L('e6-fact', 'english', 6, 'Fact or opinion?', 'AC v9 Year 6 English: Literacy (analysing texts, fact and opinion)', [
  { t: 'A <b>fact</b> can be checked and proven true, for example by measuring, counting or looking it up.', vis: big('📏 ✅', 'can be checked') },
  { t: 'An <b>opinion</b> is what someone thinks or feels. Other people might disagree.', vis: big('💭 🤷', 'what someone thinks') },
  { t: 'Opinion clue words: best, worst, cutest, should, I think, amazing, boring.', vis: big('best · should · cutest') },
  { t: '"Sea turtles breathe air" is a <b>fact</b>. "Sea turtles are the most beautiful animals" is an <b>opinion</b>.', vis: table([['Fact', 'Opinion'], ['Turtles breathe air.', 'Turtles are beautiful.']]) },
], [T('Which is a fact?', ['Koalas eat gum leaves.', 'Koalas are the cutest animals.', 'Koalas should live in every park.', 'Koalas are boring.'], 'Which one could you check in a book about animals?', 'You can check that koalas eat gum leaves, so it is a fact. The others are what someone thinks.'),
    T('"Summer is the best season." Is this a fact or an opinion?', ['opinion', 'fact', 'both', 'neither'], 'Look for a clue word like "best".', '"Best" shows what someone thinks. Other people might like winter, so it is an opinion.')]);
Q('english', 6, 'e6-fact', 'Which sentence is a fact?', ['The Great Barrier Reef is off the coast of Queensland.', 'Clownfish are the cutest fish.', 'Snorkelling is the best holiday activity.', 'Coral looks nicer than seaweed.'], 'Which one could be checked on a map?', 'You can check where the reef is on a map, so that is a fact. The others are opinions.');
Q('english', 6, 'e6-fact', 'Which sentence is an opinion?', ['Sea turtles are the most beautiful animals.', 'Sea turtles breathe air.', 'Sea turtles lay eggs on beaches.', 'Sea turtles have flippers.'], 'Which one is about what someone feels?', '"Most beautiful" is what someone thinks, so it is an opinion. The others can be checked.');
Q('english', 6, 'e6-fact', 'Which word is a clue that a sentence might be an opinion?', ['best', 'kilometres', 'June', 'eggs'], 'Which word shows a judgement rather than something you can measure?', '"Best" is a judgement word. People can disagree about what is best.');
Q('english', 6, 'e6-fact', '"Sharks are scary." Why is this an opinion?', ['It shows how someone feels, and others might disagree.', 'It has a number in it.', 'It is about an animal.', 'It is a short sentence.'], 'Could everyone agree on it, or does it depend on the person?', 'Some people find sharks scary and some don\'t. It is a feeling, so it is an opinion.');

L('e7-figurative', 'english', 7, 'Figurative language', 'AC v9 Year 7 English: Literature (figurative language)', [
  { t: 'Writers use <b>figurative language</b> to paint pictures with words. The words don\'t mean exactly what they say.', vis: big('🎨 ✍️') },
  { t: 'A <b>simile</b> compares using "like" or "as": "The jellyfish drifted <b>like</b> a plastic bag."<br>A <b>metaphor</b> says something <b>is</b> something else: "The reef <b>is</b> a busy city."', vis: table([['Simile', 'Metaphor'], ['like / as', 'is / was']]) },
  { t: '<b>Personification</b> gives human actions or feelings to things that aren\'t human: "The waves <b>whispered</b>."', vis: big('🌊 💬') },
  { t: '<b>Hyperbole</b> is a big exaggeration for effect: "I\'ve told you a <b>million</b> times!"', vis: big('💯💯💯') },
], [T('"Her eyes sparkled like the sea." What is this?', ['simile', 'metaphor', 'personification', 'hyperbole'], 'Look for "like" or "as".', 'It compares using "like", so it is a simile.'),
    T('"The wind howled all night." What is this?', ['personification', 'simile', 'metaphor', 'hyperbole'], 'Can the wind really howl like an animal or a person?', 'Howling is something a living creature does. Giving it to the wind is personification.')]);
Q('english', 7, 'e7-figurative', '"The jellyfish drifted like a plastic bag." What type of language is this?', ['simile', 'metaphor', 'personification', 'alliteration'], 'Look for "like" or "as".', 'It compares the jellyfish to a bag using "like", so it is a simile.');
Q('english', 7, 'e7-figurative', '"The coral reef is a busy city under the sea." What type of language is this?', ['metaphor', 'simile', 'personification', 'onomatopoeia'], 'Does it use "like" or "as", or does it say the reef IS something?', 'It says the reef is a city, without "like" or "as", so it is a metaphor.');
Q('english', 7, 'e7-figurative', '"The waves whispered secrets to the shore." What type of language is this?', ['personification', 'simile', 'metaphor', 'hyperbole'], 'Can waves really whisper?', 'Whispering is a human action given to waves, so it is personification.');
Q('english', 7, 'e7-figurative', '"I\'ve told you a million times to wear sunscreen!" What type of language is this?', ['hyperbole', 'simile', 'metaphor', 'personification'], 'Has it really been said a million times?', 'It is a huge exaggeration for effect, so it is hyperbole.');

// Reading comprehension: read-aloud is switched off for these.
L('e-read', 'english', 0, 'Reading for detail and clues', 'AC v9 English: Literacy (comprehension strategies), Years 3 to 7', [
  { t: 'Read the <b>question first</b>, so you know what you are looking for.', vis: big('❓ ➜ 📖') },
  { t: '<b>Scan</b> the passage for a key word from the question, like a name or a place.', vis: big('🔍') },
  { t: 'Read the <b>whole sentence</b> around that word, not just the word itself.', vis: big('📖 ➜ ✏️') },
  { t: 'Some answers aren\'t written exactly. Look for <b>clues</b>: what people do, say or how they act. Then choose the answer the passage <b>supports</b>, not one that just sounds right.', vis: big('🕵️ clues') },
], [T('What did Sam pack?', ['a towel, sunscreen and a mask', 'a book and a pillow', 'a scarf and gloves', 'a lunch box only'], 'Find the sentence that starts with "Sam packed".', 'The passage says Sam packed "a towel, sunscreen and a mask".', { psg: 'Sam packed a towel, sunscreen and a mask. "I can\'t wait to see the fish!" he said, running to the car.', noSpeak: true }),
    T('Where is Sam most likely going?', ['snorkelling at the beach', 'to school', 'to bed', 'to the snow'], 'What clues do the things he packed give you? What does he want to see?', 'A mask, sunscreen and wanting to see fish are clues that he is going snorkelling.', { psg: 'Sam packed a towel, sunscreen and a mask. "I can\'t wait to see the fish!" he said, running to the car.', noSpeak: true })], { shared: true });
const P3 = 'Pip the green sea turtle lived near a coral reef. Every morning she swam to the seagrass meadow to eat. One day she saw a plastic bag floating in the water. It looked like a jellyfish, but Pip knew better. She swam around it and went back to her breakfast.';
Q('english', 3, 'e-read', 'Where did Pip go every morning?', ['to the seagrass meadow', 'to the beach', 'to the jellyfish', 'to a boat'], 'Find the words "every morning".', 'The passage says "Every morning she swam to the seagrass meadow to eat."', { psg: P3, noSpeak: true });
Q('english', 3, 'e-read', 'Why did Pip swim around the bag?', ['She knew it was not really a jellyfish.', 'She was scared of all bags.', 'She wanted to play with it.', 'It was her breakfast.'], 'Read the sentence with "Pip knew better".', 'It looked like a jellyfish, "but Pip knew better". She knew it wasn\'t food, so she swam around it.', { psg: P3, noSpeak: true });
const P4 = 'The clownfish darted back into the anemone. The anemone\'s long tentacles can sting most fish, but a slimy coat of mucus keeps the clownfish safe. In return, the clownfish chases away fish that try to nibble the anemone. Both animals are better off living together.';
Q('english', 4, 'e-read', 'What keeps the clownfish safe from the stings?', ['a slimy coat of mucus', 'its sharp fins', 'its bright colours', 'the tentacles are too short'], 'Find the word "safe".', 'The passage says "a slimy coat of mucus keeps the clownfish safe".', { psg: P4, noSpeak: true });
Q('english', 4, 'e-read', 'What does "better off" mean in the last sentence?', ['in a better situation', 'richer', 'further away', 'smaller'], 'Think about how each animal helps the other.', 'Each animal helps the other, so living together puts both in a better situation.', { psg: P4, noSpeak: true });
const P5 = 'Coral might look like rock or a plant, but it is made of tiny animals called polyps. Each polyp builds a hard cup of limestone around its soft body. Over hundreds of years, millions of these cups pile up to form a reef. Many polyps also share their home with tiny algae, which make food from sunlight and give the coral its colour.';
Q('english', 5, 'e-read', 'What is coral made of?', ['tiny animals called polyps', 'rocks', 'plants', 'sand'], 'Find the words "made of".', 'The passage says coral "is made of tiny animals called polyps".', { psg: P5, noSpeak: true });
Q('english', 5, 'e-read', 'Why do many corals need sunlight?', ['The algae living in them make food from sunlight.', 'Polyps like to sunbake.', 'Sunlight dries out their cups.', 'Polyps need light to see.'], 'Find the word "sunlight" and read the whole sentence.', 'The algae "make food from sunlight", and they share their home with the polyps.', { psg: P5, noSpeak: true });
const P6 = 'At first light, Kai pulled on his mask and slipped off the boat. Below him, the water was strangely quiet. Where he remembered bright purple and orange coral last summer, there were pale white branches. His dad floated beside him and shook his head slowly. Neither of them spoke on the swim back.';
Q('english', 6, 'e-read', 'How do Kai and his dad most likely feel?', ['sad and worried', 'excited and happy', 'bored', 'angry with each other'], 'Look at the clues: what they see, the head shake and the silence.', 'The coral has lost its colour, Dad shakes his head and they don\'t speak. These clues suggest they feel sad and worried.', { psg: P6, noSpeak: true });
Q('english', 6, 'e-read', 'What has changed since last summer?', ['The coral has turned pale white.', 'They have a new boat.', 'There are more fish.', 'Kai has a new mask.'], 'Find the words "last summer".', 'Last summer the coral was purple and orange. Now there are "pale white branches".', { psg: P6, noSpeak: true });
const P7 = 'Mangroves are often dismissed as smelly mud flats, yet they are among the hardest-working places on the coast. Their tangled roots trap sediment that would otherwise smother nearby seagrass and coral. Juvenile fish shelter among the roots until they are large enough to venture out. During storms, the dense forest absorbs the force of the waves, protecting the shoreline behind it.';
Q('english', 7, 'e-read', 'Which statement best sums up the author\'s view?', ['Mangroves are valuable, even if they don\'t look appealing.', 'Mangroves should be cleared away.', 'Mangroves are only useful for fish.', 'Mangroves smell nice.'], 'Look at the word "yet" in the first sentence and what follows.', 'The author admits people call mangroves smelly, "yet" lists the important jobs they do. So the view is that they are valuable.', { psg: P7, noSpeak: true });
Q('english', 7, 'e-read', 'What does "juvenile" mean in this passage?', ['young', 'colourful', 'sleepy', 'saltwater'], 'Read on: they shelter "until they are large enough".', 'The fish stay until they are large enough to go out, so juvenile means young.', { psg: P7, noSpeak: true });

/* ================= SCIENCE ================= */
L('s3-living', 'science', 3, 'Living and non-living things', 'AC v9 Year 3 Science: Biological sciences (living and non-living things)', [
  { t: '<b>Living things</b> grow, need food and water, use air, respond to the world around them and make more of their kind.', vis: big('🐢 🌿 🐨 🍄') },
  { t: '<b>Non-living things</b> do none of these things. Rocks, sand, water and clouds are non-living.', vis: big('🪨 💧 ☁️') },
  { t: 'Coral looks like rock, but it is actually made of tiny <b>animals</b>. It is living!', vis: big('🪸', 'living animals') },
  { t: 'Ask: Does it grow? Does it need food? Does it make young? If yes, it is living.', vis: table([['', 'Grows?', 'Needs food?'], ['🐟 fish', '✅', '✅'], ['🪨 rock', '❌', '❌']]) },
], [T('Which of these is living?', ['a sea star', 'a rock', 'sea water', 'sand'], 'Which one grows and needs food?', 'A sea star is an animal. It grows and needs food, so it is living.'),
    T('Which of these is non-living?', ['a pebble', 'a crab', 'seaweed', 'a seagull'], 'Which one never grows or eats?', 'A pebble doesn\'t grow, eat or make young, so it is non-living.')]);
Q('science', 3, 's3-living', 'Which of these is a living thing?', ['seagrass', 'sand', 'sea water', 'a shell-shaped rock'], 'Which one grows and makes more of its kind?', 'Seagrass is a plant. It grows and needs water and sunlight, so it is living.');
Q('science', 3, 's3-living', 'Which of these is NOT a sign that something is alive?', ['It is shiny.', 'It grows.', 'It needs food.', 'It has young.'], 'Think about what all living things do.', 'Growing, needing food and having young are signs of life. Being shiny is not: a coin is shiny but not alive.');
Q('science', 3, 's3-living', 'Coral is…', ['made of living animals', 'a type of rock', 'non-living sand', 'a kind of fish'], 'Think back to the lesson. Coral looks like rock, but…', 'Coral is made of tiny animals called polyps, so it is living.');
Q('science', 3, 's3-living', 'What do ALL living things need?', ['water', 'sunscreen', 'sand', 'a shell'], 'Plants, animals and people all need this.', 'Every living thing needs water to stay alive.');
Q('science', 3, 's3-living', 'A koala eats gum leaves. Why does it need to eat?', ['to get energy to live and grow', 'to keep its fur clean', 'to make the leaves grow back', 'so it can sleep less'], 'What does food give living things?', 'Food gives living things energy to live and grow.');
Q('science', 3, 's3-living', 'Which of these is non-living?', ['a cloud', 'a mushroom', 'a gum tree', 'a wombat'], 'Which one doesn\'t grow from food or make young?', 'A cloud is made of water droplets. It doesn\'t eat, grow or make young, so it is non-living.');

L('s4-food', 'science', 4, 'Food chains: who eats what', 'AC v9 Year 4 Science: Biological sciences (producers, consumers, decomposers and food chains)', [
  { t: '<b>Producers</b> make their own food using sunlight. Plants, seagrass and algae are producers.', vis: big('☀️ ➜ 🌿') },
  { t: '<b>Consumers</b> eat other living things. Turtles, sharks, koalas and people are consumers.', vis: big('🐢 🦈 🐨') },
  { t: 'A <b>food chain</b> shows who eats what. The arrow points to the eater. It shows which way the energy goes.', vis: chain(['🌿 seagrass', '🐢 turtle', '🦈 tiger shark']) },
  { t: '<b>Decomposers</b>, like fungi, bacteria and worms, break down dead plants and animals and return goodness to the soil and water.', vis: big('🍄 🪱') },
], [T('In "seagrass → dugong", which is the producer?', ['seagrass', 'dugong', 'both', 'neither'], 'Which one makes its own food from sunlight?', 'Seagrass makes its own food using sunlight, so it is the producer.'),
    T('In a food chain, what does the arrow point to?', ['the living thing that does the eating', 'the living thing that gets eaten', 'the sun', 'the biggest animal'], 'Think of the arrow as "is eaten by".', 'The arrow means "is eaten by", so it points to the eater.')]);
Q('science', 4, 's4-food', 'In "seagrass → green turtle → tiger shark", which is the producer?', ['seagrass', 'green turtle', 'tiger shark', 'all of them'], 'Which one makes its own food from sunlight?', 'Seagrass is a plant that makes food from sunlight, so it is the producer.');
Q('science', 4, 's4-food', 'Which of these is a decomposer?', ['a mushroom', 'a kookaburra', 'a gum tree', 'a kangaroo'], 'Which one breaks down dead things?', 'Mushrooms are fungi. Fungi break down dead plants and animals, so they are decomposers.');
Q('science', 4, 's4-food', 'In "gum leaves → koala", what is the koala?', ['a consumer', 'a producer', 'a decomposer', 'non-living'], 'Does the koala make its own food or eat something?', 'The koala eats gum leaves, so it is a consumer.');
Q('science', 4, 's4-food', 'What does a producer use to make its own food?', ['sunlight', 'moonlight', 'other animals', 'rocks'], 'Think about what plants need to grow.', 'Producers like plants and algae use energy from sunlight to make their food.');
Q('science', 4, 's4-food', 'Dugongs eat mostly seagrass. If the seagrass disappeared, what would most likely happen to the dugongs?', ['They would struggle to find food.', 'They would grow bigger.', 'Nothing would change.', 'They would start eating rocks.'], 'What happens to a consumer when its food is gone?', 'Without seagrass, dugongs lose their main food. They would struggle to survive there.');
Q('science', 4, 's4-food', 'What do decomposers do?', ['break down dead plants and animals', 'make food from sunlight', 'hunt other animals', 'pollinate flowers'], 'Think about worms and fungi.', 'Decomposers break down dead things and return nutrients to the soil and water.');

L('s5-adapt', 'science', 5, 'Adaptations: built to survive', 'AC v9 Year 5 Science: Biological sciences (structural and behavioural adaptations)', [
  { t: 'An <b>adaptation</b> is a feature that helps a living thing survive in its habitat.', vis: big('🐢 🦘 🦔') },
  { t: '<b>Structural</b> adaptations are body parts: a turtle\'s flippers, an echidna\'s spines, a whale\'s thick blubber.', vis: big('🐢 flippers') },
  { t: '<b>Behavioural</b> adaptations are things an animal <b>does</b>: a kangaroo licks its forearms to cool down, and many desert animals hide in burrows during the hot day.', vis: big('🦘 👅 ❄️') },
  { t: 'Ask: is it a <b>body part</b> (structural) or an <b>action</b> (behavioural)?', vis: table([['Structural', 'Behavioural'], ['body part', 'action'], ['flippers', 'migrating']]) },
], [T('A kangaroo licks its forearms to cool down. What kind of adaptation is this?', ['behavioural', 'structural', 'neither', 'both'], 'Is licking a body part or something the kangaroo does?', 'Licking is an action, so it is a behavioural adaptation.'),
    T('A sea turtle\'s flippers are what kind of adaptation?', ['structural', 'behavioural', 'neither', 'both'], 'Are flippers a body part or an action?', 'Flippers are a body part, so they are a structural adaptation.')]);
Q('science', 5, 's5-adapt', 'Why does a sea turtle have flippers instead of feet with toes?', ['to swim well through water', 'to dig for worms', 'to climb trees', 'to keep warm'], 'Think about where sea turtles spend most of their lives.', 'Sea turtles live in the ocean. Flippers push through water much better than feet.');
Q('science', 5, 's5-adapt', 'A stonefish looks just like a rock. How does this help it survive?', ['It is camouflaged, so it can hide and catch prey.', 'It helps it swim faster.', 'It keeps it warm.', 'It helps it breathe.'], 'Why would looking like a rock be useful for hunting?', 'Looking like a rock is camouflage. Prey swims close without noticing, and predators miss it too.');
Q('science', 5, 's5-adapt', 'Which of these is a behavioural adaptation?', ['Many desert animals stay in burrows during the hot day.', 'An echidna has sharp spines.', 'A duck has webbed feet.', 'A whale has thick blubber.'], 'Which one is an action, not a body part?', 'Staying in a burrow is something the animal does, so it is behavioural. The others are body parts.');
Q('science', 5, 's5-adapt', 'Which of these is a structural adaptation?', ['an echidna\'s sharp spines', 'a bird migrating for winter', 'a frog burrowing during a drought', 'a kangaroo licking its arms'], 'Which one is a body part?', 'Spines are a body part, so they are a structural adaptation.');
Q('science', 5, 's5-adapt', 'Why do whales have a thick layer of blubber?', ['to keep warm in cold water', 'to see in the dark', 'to breathe underwater', 'to change colour'], 'Blubber is a layer of fat. What does fat do for the body?', 'Blubber is a thick layer of fat that holds in body heat in cold water. It also stores energy.');
Q('science', 5, 's5-adapt', 'The thorny devil lizard lives in the dry Australian outback. Tiny grooves in its skin carry water to its mouth. This is…', ['a structural adaptation for dry places', 'a behavioural adaptation for cold places', 'not an adaptation', 'a behavioural adaptation for swimming'], 'Is skin a body part? Where does the thorny devil live?', 'The grooves are part of its body, so it is structural. They help it get water in a dry place.');

L('s6-cond', 'science', 6, 'Conditions for growth and survival', 'AC v9 Year 6 Science: Biological sciences (physical conditions affect growth and survival)', [
  { t: 'Living things need the right <b>physical conditions</b>: temperature, light, water, air and nutrients.', vis: big('🌡️ ☀️ 💧') },
  { t: 'Seagrass needs <b>light</b>. When floods make the water muddy for a long time, less light gets through and seagrass can die off.', vis: big('🌊🟫 ➜ 🌿❌') },
  { t: 'Coral needs the right <b>temperature</b>. If the water stays too warm for too long, coral pushes out the tiny algae that live in it and turns white. This is called <b>coral bleaching</b>.', vis: big('🪸 ➜ 🤍', 'coral bleaching') },
  { t: 'Scientists test one condition at a time. In a <b>fair test</b>, only one thing changes and everything else stays the same.', vis: table([['Plant A', 'Plant B'], ['☀️ light', '🌑 dark'], ['same water', 'same water'], ['same soil', 'same soil']]) },
], [T('Which of these is a physical condition?', ['temperature', 'a predator', 'a parasite', 'a friend'], 'Physical conditions are not living things.', 'Temperature is a non-living condition of the environment. The others are living things.'),
    T('Seedlings kept in a dark cupboard for a week will most likely be…', ['tall, pale and weak', 'short, dark green and strong', 'exactly the same as ones in sunlight', 'covered in flowers'], 'Plants need light to make food and stay green.', 'Without light, seedlings stretch tall looking for it, and turn pale and weak.')]);
Q('science', 6, 's6-cond', 'What most often causes coral bleaching?', ['sea water that stays too warm for too long', 'too many fish', 'cold winter nights', 'full moons'], 'Which physical condition changes in a heatwave?', 'When the water stays too warm, coral pushes out its algae and turns white.');
Q('science', 6, 's6-cond', 'A bean plant gets no water for two weeks. What will most likely happen?', ['It will wilt and may die.', 'It will grow faster.', 'It will grow flowers.', 'Nothing will change.'], 'Water is a condition plants need.', 'Plants need water to survive. Without it they wilt and can die.');
Q('science', 6, 's6-cond', 'Bread mould grows fastest in which place?', ['a warm, damp place', 'a cold, dry place', 'a freezer', 'a hot, dry oven'], 'Mould is a fungus. Fungi like moisture and warmth.', 'Moulds grow best with warmth and moisture, so a warm, damp place suits them.');
Q('science', 6, 's6-cond', 'You want to test how light affects plant growth. Which is a fair test?', ['Same plants, soil and water. Only the light changes.', 'Different plants, different water and different light.', 'One plant in the sun only.', 'Change the soil and the light at the same time.'], 'In a fair test, how many things should change?', 'Only one thing (light) changes. Everything else stays the same, so any difference must come from the light.');
Q('science', 6, 's6-cond', 'Seagrass needs sunlight. What happens if floods keep the water muddy for months?', ['Less light reaches the seagrass, so it may die off.', 'The seagrass grows faster.', 'Nothing, because seagrass doesn\'t need light.', 'The seagrass turns into coral.'], 'Muddy water blocks something seagrass needs.', 'Muddy water blocks sunlight. Without enough light, seagrass can\'t make food and may die off.');
Q('science', 6, 's6-cond', 'Which of these is NOT a physical condition?', ['the number of predators', 'temperature', 'the amount of light', 'the amount of water'], 'Physical conditions are non-living parts of the environment.', 'Predators are living things. Temperature, light and water are physical conditions.');

L('s7-class', 'science', 7, 'Classifying living things', 'AC v9 Year 7 Science: Biological sciences (classification and keys)', [
  { t: 'Scientists sort living things into groups by <b>shared features</b>. This is called <b>classification</b>.', vis: big('🗂️') },
  { t: '<b>Vertebrates</b> have a backbone: fish, amphibians, reptiles, birds and mammals. <b>Invertebrates</b> don\'t: jellyfish, octopuses, sea stars, insects.', vis: table([['Vertebrates', 'Invertebrates'], ['🐟 🐢 🐦 🐬', '🪼 🐙 🦀 🐛']]) },
  { t: '<b>Mammals</b> have hair or fur and feed their young milk. Dolphins and dugongs are mammals, even though they live in the sea. Platypuses and echidnas are mammals that lay eggs!', vis: big('🐬 🦭 🦔') },
  { t: 'A <b>dichotomous key</b> uses pairs of yes-or-no questions to identify a living thing. "Does it have a backbone? Yes → go to 2. No → go to 5."', vis: blocks([{ t: '1. Backbone? yes → 2, no → 5', c: '#18a35d' }, { t: '2. Fur or hair? yes → mammal', c: '#2b5cff' }, { t: '   no → 3 …', c: '#2b5cff' }]) },
], [T('Which of these is a vertebrate?', ['a dugong', 'a jellyfish', 'a sea star', 'an octopus'], 'Which one has a backbone?', 'A dugong is a mammal with a backbone, so it is a vertebrate.'),
    T('What does each step of a dichotomous key do?', ['It asks a question with two choices.', 'It lists every animal on Earth.', 'It counts the animals.', 'It names the animal straight away.'], '"Di" means two.', 'Each step gives two choices, splitting the group in two until only one living thing is left.')]);
Q('science', 7, 's7-class', 'Which of these animals is a mammal?', ['a dolphin', 'a shark', 'a sea turtle', 'a sea snake'], 'Which one breathes air AND feeds its young milk?', 'Dolphins breathe air, are warm-blooded and feed their young milk, so they are mammals.');
Q('science', 7, 's7-class', 'A platypus lays eggs, has fur and feeds its young milk. Which group is it in?', ['mammals', 'reptiles', 'birds', 'amphibians'], 'Which features are only found in one group?', 'Fur and feeding young milk make it a mammal. It is a monotreme, a mammal that lays eggs.');
Q('science', 7, 's7-class', 'Which of these is an invertebrate?', ['an octopus', 'a dugong', 'a manta ray', 'a sea snake'], 'Which one has no backbone?', 'An octopus has no backbone, so it is an invertebrate. Sea snakes, dugongs and manta rays all have backbones (a ray\'s backbone is made of cartilage).');
Q('science', 7, 's7-class', 'What is a dichotomous key?', ['a tool that uses pairs of choices to identify living things', 'a key that opens a science lab', 'a list of animals in alphabetical order', 'a map of habitats'], '"Di" means two.', 'A dichotomous key gives two choices at each step to identify a living thing.');
Q('science', 7, 's7-class', 'A sea turtle has scaly skin, breathes air and lays eggs on land. It is a…', ['reptile', 'amphibian', 'fish', 'mammal'], 'Which group has scales and lays eggs on land?', 'Scaly skin, breathing air and laying eggs on land are features of reptiles.');
Q('science', 7, 's7-class', 'Why are sharks classified as fish and not as mammals?', ['They breathe with gills and don\'t feed their young milk.', 'They live in water.', 'They are very big.', 'They have fins.'], 'Dolphins also live in water and have fins. What is different about sharks?', 'Sharks use gills to breathe and don\'t feed their young milk. Living in water or having fins doesn\'t decide it: dolphins do both and are mammals.');

/* ================= HASS ================= */
L('h3-states', 'hass', 3, 'Australia\'s states and territories', 'AC v9 Year 3 HASS: Geography (Australia\'s states, territories and capital cities)', [
  { t: 'Australia has <b>6 states</b> and <b>2 mainland territories</b>.', vis: big('🇦🇺', '6 states + 2 territories') },
  { t: 'Each state and territory has a <b>capital city</b>.', vis: table([['State or territory', 'Capital'], ['Queensland', 'Brisbane'], ['New South Wales', 'Sydney'], ['Victoria', 'Melbourne'], ['Tasmania', 'Hobart'], ['South Australia', 'Adelaide'], ['Western Australia', 'Perth'], ['Northern Territory', 'Darwin'], ['Australian Capital Territory', 'Canberra']]) },
  { t: '<b>Canberra</b> is the capital city of the whole country. Parliament meets there.', vis: big('🏛️ Canberra') },
  { t: 'Tasmania is an <b>island</b> state. The Great Barrier Reef runs along the coast of <b>Queensland</b>.', vis: big('🏝️ 🪸') },
], [T('What is the capital city of Queensland?', ['Brisbane', 'Cairns', 'Sydney', 'Townsville'], 'Look at the table in the lesson.', 'Brisbane is the capital city of Queensland.'),
    T('How many states does Australia have?', ['6', '5', '7', '8'], 'States, not territories.', 'Australia has 6 states (plus 2 mainland territories).')]);
Q('hass', 3, 'h3-states', 'What is the capital city of Victoria?', ['Melbourne', 'Sydney', 'Hobart', 'Geelong'], 'Victoria is in the south-east.', 'Melbourne is the capital city of Victoria.');
Q('hass', 3, 'h3-states', 'Which Australian state is an island?', ['Tasmania', 'Victoria', 'Queensland', 'South Australia'], 'It is south of Victoria, across the sea.', 'Tasmania is an island state, south of Victoria across Bass Strait.');
Q('hass', 3, 'h3-states', 'The Great Barrier Reef is off the coast of which state?', ['Queensland', 'Western Australia', 'Victoria', 'Tasmania'], 'It is in the north-east of Australia.', 'The Great Barrier Reef runs along the coast of Queensland.');
Q('hass', 3, 'h3-states', 'What is the capital city of Australia?', ['Canberra', 'Sydney', 'Melbourne', 'Brisbane'], 'Parliament meets there.', 'Canberra is Australia\'s capital city. It is in the Australian Capital Territory.');

L('h4-world', 'hass', 4, 'Continents and oceans', 'AC v9 Year 4 HASS: Geography (continents, oceans and Australia\'s place in the world)', [
  { t: 'Earth has <b>7 continents</b>: Africa, Antarctica, Asia, Australia, Europe, North America and South America.', vis: big('🌍 🌏 🌎') },
  { t: 'It has <b>5 oceans</b>: Pacific, Atlantic, Indian, Southern and Arctic. The <b>Pacific</b> is the biggest.', vis: table([['Ocean', 'Where'], ['Pacific', 'east of Australia'], ['Indian', 'west of Australia'], ['Southern', 'around Antarctica'], ['Atlantic', 'between the Americas and Europe and Africa'], ['Arctic', 'around the North Pole']]) },
  { t: 'Australia sits between the <b>Indian Ocean</b> to the west and the <b>Pacific Ocean</b> to the east. The <b>Southern Ocean</b> is to the south.', vis: big('🌊 🇦🇺 🌊') },
  { t: '<b>Antarctica</b> is the coldest continent. It is covered in thick ice.', vis: big('🧊 🐧') },
], [T('How many continents are there?', ['7', '5', '6', '8'], 'Count them in the lesson.', 'There are 7 continents.', { flag: 'Most Australian schools teach 7 continents and 5 oceans, but some models count differently (for example, 6 continents, or "Oceania" instead of "Australia").' }),
    T('Which is the largest ocean?', ['Pacific Ocean', 'Indian Ocean', 'Arctic Ocean', 'Southern Ocean'], 'It is east of Australia.', 'The Pacific Ocean is the largest ocean.')]);
Q('hass', 4, 'h4-world', 'Which ocean lies to the west of Australia?', ['Indian Ocean', 'Pacific Ocean', 'Arctic Ocean', 'Atlantic Ocean'], 'Perth faces this ocean.', 'The Indian Ocean is to the west of Australia.');
Q('hass', 4, 'h4-world', 'Which ocean lies to the east of Australia?', ['Pacific Ocean', 'Indian Ocean', 'Arctic Ocean', 'Atlantic Ocean'], 'Brisbane and Sydney face this ocean.', 'The Pacific Ocean is to the east of Australia. The Coral Sea is part of it.');
Q('hass', 4, 'h4-world', 'Which is the coldest continent?', ['Antarctica', 'Europe', 'Asia', 'Australia'], 'It is around the South Pole.', 'Antarctica is the coldest continent. It is covered in thick ice.');
Q('hass', 4, 'h4-world', 'Which of these is a continent?', ['Africa', 'the Indian Ocean', 'Tasmania', 'Brazil'], 'A continent is a huge area of land, bigger than any country or island state.', 'Africa is a continent. The Indian Ocean is an ocean, Tasmania is a state and Brazil is a country.');

L('h5-lines', 'hass', 5, 'The Equator, hemispheres and the tropics', 'AC v9 Year 5 HASS: Geography (location, latitude and climate)', [
  { t: 'The <b>Equator</b> is an imaginary line around the middle of Earth, halfway between the North and South Poles.', vis: big('🌐', '— Equator —') },
  { t: 'It splits Earth into the <b>Northern</b> and <b>Southern Hemispheres</b>. Australia is in the Southern Hemisphere.', vis: big('⬆️ North<br>⬇️ South 🇦🇺') },
  { t: '<b>Lines of latitude</b> run east to west and tell you how far north or south a place is. The <b>Tropic of Capricorn</b> crosses Queensland near Rockhampton.', vis: big('📍 Rockhampton', 'Tropic of Capricorn') },
  { t: 'Seasons are <b>opposite</b> in the two hemispheres. When it is summer in Australia, it is winter in Europe and Japan.', vis: big('☀️🇦🇺 ❄️🇯🇵') },
], [T('Australia is in which hemisphere (north or south)?', ['Southern Hemisphere', 'Northern Hemisphere', 'both equally', 'neither'], 'Is Australia above or below the Equator?', 'Australia is south of the Equator, so it is in the Southern Hemisphere.'),
    T('Which way do lines of latitude run?', ['east to west', 'north to south', 'in circles around the poles only', 'diagonally'], 'The Equator is a line of latitude. Which way does it go?', 'Lines of latitude run east to west, like the Equator.')]);
Q('hass', 5, 'h5-lines', 'What is the Equator?', ['an imaginary line around the middle of Earth', 'a real wall built across the world', 'the line between Australia and Asia', 'the coldest place on Earth'], 'It is halfway between the North and South Poles.', 'The Equator is an imaginary line around the middle of Earth, halfway between the poles.');
Q('hass', 5, 'h5-lines', 'Which line crosses Queensland near Rockhampton?', ['the Tropic of Capricorn', 'the Equator', 'the Tropic of Cancer', 'the Arctic Circle'], 'It is the southern tropic line.', 'The Tropic of Capricorn crosses Queensland near Rockhampton.');
Q('hass', 5, 'h5-lines', 'If you travel from Brisbane to Cairns, which direction do you mostly go?', ['north', 'south', 'east', 'west'], 'Cairns is closer to the Equator.', 'Cairns is further north than Brisbane, so you travel mostly north.');
Q('hass', 5, 'h5-lines', 'It is summer in Australia. What season is it in Japan?', ['winter', 'summer', 'spring', 'autumn'], 'Japan is in the Northern Hemisphere.', 'Seasons are opposite in the two hemispheres, so it is winter in Japan.');

L('h6-neighbours', 'hass', 6, 'Australia\'s neighbours', 'AC v9 Year 6 HASS: Geography (Australia\'s connections with Asia and the Pacific)', [
  { t: 'Australia is part of the <b>Asia–Pacific</b> region. Many of our nearest neighbours are in Asia and the Pacific.', vis: big('🌏') },
  { t: '<b>Papua New Guinea</b> is our nearest neighbour to the north, just across the Torres Strait from Cape York.', vis: big('🇦🇺 ⬆️ 🇵🇬') },
  { t: '<b>Indonesia</b>, to the north-west, is made up of thousands of islands. <b>Timor-Leste</b> is also close to the north.', vis: big('🏝️🏝️🏝️') },
  { t: '<b>New Zealand</b> is to the south-east, across the <b>Tasman Sea</b>. Its capital is <b>Wellington</b>.', vis: big('🇦🇺 ➡️ 🌊 ➡️ 🇳🇿') },
], [T('Which country is across the Tasman Sea from Australia?', ['New Zealand', 'Fiji', 'Japan', 'Indonesia'], 'It is to the south-east.', 'New Zealand is across the Tasman Sea, to the south-east of Australia.'),
    T('Which country is just across the Torres Strait from Cape York?', ['Papua New Guinea', 'New Zealand', 'Japan', 'India'], 'Cape York is the northern tip of Queensland.', 'Papua New Guinea is just across the Torres Strait from Cape York.')]);
Q('hass', 6, 'h6-neighbours', 'Which of these countries is Australia\'s nearest neighbour to the north?', ['Papua New Guinea', 'Japan', 'China', 'India'], 'It is just across the Torres Strait.', 'Papua New Guinea is our nearest neighbour to the north.');
Q('hass', 6, 'h6-neighbours', 'Which sea lies between Australia and New Zealand?', ['Tasman Sea', 'Coral Sea', 'Timor Sea', 'Arafura Sea'], 'It is named after an explorer, Abel Tasman.', 'The Tasman Sea lies between Australia and New Zealand.');
Q('hass', 6, 'h6-neighbours', 'Indonesia is made up of…', ['thousands of islands', 'one large island', 'two islands', 'no islands at all'], 'Look back at the lesson picture.', 'Indonesia is made up of thousands of islands.');
Q('hass', 6, 'h6-neighbours', 'What is the capital city of New Zealand?', ['Wellington', 'Auckland', 'Christchurch', 'Sydney'], 'It is not the biggest city.', 'Wellington is the capital of New Zealand. Auckland is bigger, but it isn\'t the capital.');

L('h7-water', 'hass', 7, 'Water in the world', 'AC v9 Year 7 HASS: Geography (water as a resource, the water cycle)', [
  { t: 'Water moves around Earth in the <b>water cycle</b>: evaporation, condensation, precipitation and collection.', vis: big('☀️💧 ➜ ☁️ ➜ 🌧️ ➜ 🌊') },
  { t: '<b>Evaporation</b>: the Sun heats water and it turns into water vapour. <b>Condensation</b>: the vapour cools and forms clouds. <b>Precipitation</b>: rain, hail or snow falls.', vis: table([['Step', 'What happens'], ['Evaporation', 'liquid → vapour'], ['Condensation', 'vapour → droplets (clouds)'], ['Precipitation', 'rain, hail, snow'], ['Collection', 'rivers, lakes, oceans, groundwater']]) },
  { t: 'Australia is the <b>driest inhabited continent</b>. Its rainfall is <b>variable</b>: some years bring drought, others bring floods.', vis: big('🏜️ ↔️ 🌊') },
  { t: 'Much of Australia\'s water is stored underground. The <b>Great Artesian Basin</b> is one of the largest underground water stores in the world.', vis: big('⬇️💧⬇️') },
], [T('Which is the driest inhabited continent?', ['Australia', 'Europe', 'Asia', 'South America'], 'It is where you live!', 'Australia is the driest inhabited continent. (Antarctica is drier, but nobody lives there permanently.)'),
    T('What comes after evaporation in the water cycle?', ['condensation', 'precipitation', 'collection', 'evaporation again'], 'The vapour rises and cools…', 'After water evaporates, the vapour cools and condenses into clouds.')]);
Q('hass', 7, 'h7-water', 'What is evaporation?', ['liquid water turning into water vapour', 'water vapour turning into rain', 'water soaking into the ground', 'water freezing into ice'], 'The Sun heats water in the ocean…', 'Evaporation is when liquid water is heated and turns into water vapour.');
Q('hass', 7, 'h7-water', 'What forms when water vapour cools high in the sky?', ['clouds', 'rivers', 'groundwater', 'salt'], 'This step is called condensation.', 'Water vapour cools and condenses into tiny droplets, which form clouds.');
Q('hass', 7, 'h7-water', 'Australia\'s rainfall is described as "variable". What does this mean?', ['It changes a lot from year to year, with droughts and floods.', 'It rains the same amount every year.', 'It only rains in winter.', 'It never rains.'], 'Variable means likely to change.', 'Variable means it changes a lot. Some years bring drought and others bring floods.');
Q('hass', 7, 'h7-water', 'What is the Great Artesian Basin?', ['one of the world\'s largest stores of underground water', 'a huge salt lake in the desert', 'a dam in Sydney', 'a coral reef'], 'Artesian water is found under the ground.', 'The Great Artesian Basin is a huge underground store of water under much of inland Australia.');

/* ================= DIGITAL TECHNOLOGIES ================= */
L('d3-algo', 'digital', 3, 'Algorithms: steps in order', 'AC v9 Year 3 Digital Technologies: Processes and production skills (algorithms)', [
  { t: 'An <b>algorithm</b> is a set of steps, in order, to do a job or solve a problem.', vis: blocks([{ t: '1. Swim to the clam' }, { t: '2. Open the clam' }, { t: '3. Collect the pearl' }]) },
  { t: '<b>Order matters!</b> If you collect the pearl before opening the clam, it won\'t work.', vis: blocks([{ t: '1. Collect the pearl ❌', c: '#ff5a36' }, { t: '2. Open the clam', c: '#ff5a36' }]) },
  { t: 'Robots follow steps exactly. "Turn right" from facing north means you now face <b>east</b>.', vis: big('⬆️ ➜ ➡️', 'north → turn right → east') },
  { t: 'A mistake in an algorithm is called a <b>bug</b>. Fixing it is called <b>debugging</b>.', vis: big('🐞 ➜ 🔧') },
], [T('What is an algorithm?', ['a set of steps in order to do a job', 'a kind of robot', 'a computer screen', 'a type of game'], 'Think about the clam and pearl steps.', 'An algorithm is a set of steps in order to do a job or solve a problem.'),
    T('A robot faces north and turns right. Which way does it face now?', ['east', 'west', 'south', 'north'], 'Picture a compass. Turn clockwise from north.', 'Turning right from north points you east.')]);
Q('digital', 3, 'd3-algo', 'A robot is making toast. Which step comes first?', ['Put the bread in the toaster.', 'Eat the toast.', 'Spread butter on the toast.', 'Take the toast out.'], 'What has to happen before anything else?', 'The bread has to go in the toaster first. The other steps need toast.');
Q('digital', 3, 'd3-algo', 'Why does the order of steps in an algorithm matter?', ['Steps in the wrong order can give the wrong result.', 'It doesn\'t matter at all.', 'Robots like long lists.', 'It makes the computer faster.'], 'Think about collecting the pearl before opening the clam.', 'If steps are in the wrong order, the job may not work.');
Q('digital', 3, 'd3-algo', 'A robot fish starts facing north. It follows: move forward 2, turn right, move forward 1. Which way is it facing at the end?', ['east', 'north', 'west', 'south'], 'Only the turn changes the direction.', 'It turns right once. Right from north is east. Moving forward doesn\'t change direction.');
Q('digital', 3, 'd3-algo', 'In coding, what is a "bug"?', ['a mistake that stops the code working properly', 'an insect inside the computer', 'the last step', 'a very fast step'], 'Fixing it is called debugging.', 'A bug is a mistake in code or an algorithm. Fixing it is debugging.');

L('d4-branch', 'digital', 4, 'Making decisions: IF, THEN, ELSE', 'AC v9 Year 4 Digital Technologies: Processes and production skills (branching)', [
  { t: 'Programs can make <b>decisions</b>. This is called <b>branching</b>.', vis: big('🔀') },
  { t: '<b>IF</b> something is true, <b>THEN</b> do one thing. <b>ELSE</b> (otherwise) do something different.', vis: blocks([{ t: 'IF clam has a pearl', c: '#e0a400' }, { t: 'THEN collect it', indent: 1 }, { t: 'ELSE', c: '#e0a400' }, { t: 'swim on', indent: 1 }]) },
  { t: 'The computer checks the condition. Only <b>one</b> branch runs each time.', vis: big('✅ or ❌') },
  { t: 'Watch for "more than". IF score is more than 9: a score of 9 is <b>not</b> more than 9, but 10 is.', vis: big('9 > 9 ❌<br>10 > 9 ✅') },
], [T('IF it is raining THEN take an umbrella ELSE wear a hat. It is raining. What do you do?', ['take an umbrella', 'wear a hat', 'both', 'nothing'], 'Is the condition true?', 'It is raining, so the condition is true and the THEN part runs: take an umbrella.'),
    T('Which word starts a decision in code?', ['IF', 'REPEAT', 'MOVE', 'END'], 'Look at the yellow blocks in the lesson.', 'IF starts a decision.')]);
Q('digital', 4, 'd4-branch', 'IF it is raining THEN take an umbrella ELSE wear a hat. It is sunny. What do you do?', ['wear a hat', 'take an umbrella', 'both', 'nothing'], 'Is it raining? If not, which part runs?', 'It is not raining, so the ELSE part runs: wear a hat.');
Q('digital', 4, 'd4-branch', 'IF the clam has a pearl THEN collect it ELSE swim on. The clam is empty. What happens?', ['swim on', 'collect the pearl', 'open it again', 'stop the game'], 'Is the condition true or false?', 'The clam has no pearl, so the condition is false and the ELSE part runs: swim on.');
Q('digital', 4, 'd4-branch', 'A game says: IF score is more than 9 THEN light the beacon. The score is 9. What happens?', ['The beacon stays dark.', 'The beacon lights up.', 'The score goes to 10.', 'The game ends.'], 'Is 9 more than 9?', '9 is not more than 9, so the condition is false and the beacon stays dark.');
Q('digital', 4, 'd4-branch', 'What is branching in a program?', ['choosing what to do based on a condition', 'repeating steps over and over', 'drawing a tree', 'deleting code'], 'Think of IF, THEN, ELSE.', 'Branching means the program chooses a path depending on whether a condition is true.');

L('d5-loop', 'digital', 5, 'Loops: repeat it!', 'AC v9 Year 5 Digital Technologies: Processes and production skills (iteration)', [
  { t: 'A <b>loop</b> repeats steps, so you don\'t have to write them again and again.', vis: blocks([{ t: 'REPEAT 4 times', c: '#18a35d' }, { t: 'move forward 5', indent: 1 }, { t: 'turn right 90°', indent: 1 }]) },
  { t: 'This loop draws a <b>square</b>: 4 equal sides and 4 right-angle turns.', vis: big('⬜') },
  { t: 'To work out a loop, multiply. REPEAT 3 times: collect 2 pearls → 3 × 2 = <b>6 pearls</b>.', vis: big('🦪🦪 × 3 = 6') },
  { t: 'Loops make code <b>shorter</b> and easier to fix. Change one number to change every repeat.', vis: big('✂️ 🔁') },
], [T('REPEAT 3 times: jump. How many jumps?', ['3', '1', '6', '4'], 'Count the repeats.', 'The jump happens once for each repeat: 3 jumps.'),
    T('Why do coders use loops?', ['to repeat steps without writing them out again', 'to make the computer hotter', 'to delete steps', 'to draw circles only'], 'Think about writing "move forward" 100 times.', 'Loops repeat steps, so code is shorter and easier to fix.')]);
Q('digital', 5, 'd5-loop', 'REPEAT 4 times: move forward 2 steps. How many steps does the robot move?', ['8', '6', '4', '2'], 'Multiply the repeats by the steps.', '4 repeats × 2 steps = 8 steps.');
Q('digital', 5, 'd5-loop', 'Which shape does this draw? REPEAT 4 times: move forward 5, turn right 90°', ['a square', 'a triangle', 'a circle', 'a straight line'], 'Four equal sides and four right-angle turns…', 'Four equal sides with four 90° turns make a square.');
Q('digital', 5, 'd5-loop', 'You start with 3 pearls. Then: REPEAT 5 times: collect 2 pearls. How many pearls do you have?', ['13', '10', '15', '8'], 'Work out the loop first, then add what you started with.', 'The loop collects 5 × 2 = 10 pearls. 3 + 10 = 13 pearls.');
Q('digital', 5, 'd5-loop', 'What is the main reason to use a loop?', ['It repeats steps without writing them many times.', 'It makes a decision.', 'It stores a number.', 'It ends the program.'], 'Loop means repeat.', 'A loop repeats steps, which makes code shorter and easier to change.');

L('d6-binary', 'digital', 6, 'Binary numbers', 'AC v9 Year 6 Digital Technologies: Knowledge and understanding (representing data in binary)', [
  { t: 'Computers store everything using only two digits: <b>0</b> and <b>1</b>. This is called <b>binary</b>.', vis: bits('0101', { values: false }) },
  { t: 'Each place is worth <b>double</b> the one to its right: 1, 2, 4, 8, 16…', vis: bits('0000') },
  { t: 'Add up the places that have a <b>1</b>. 1010 = 8 + 2 = <b>10</b>.', vis: bits('1010') },
  { t: 'To turn 6 into binary: 6 = 4 + 2, so put a 1 in the 4s and 2s places: <b>110</b>.', vis: bits('0110') },
], [T('Which digits does binary use?', ['0 and 1', '1 and 2', '0 to 9', '1 to 10'], 'Look at the first lesson picture.', 'Binary uses only 0 and 1.'),
    T('What number is binary 11?', ['3', '11', '2', '1'], 'The places are 2 and 1.', '11 in binary is one 2 and one 1: 2 + 1 = 3.')]);
Q('digital', 6, 'd6-binary', 'What number is binary 110?', ['6', '110', '3', '5'], 'The places are 4, 2 and 1.', '110 = one 4 + one 2 + no 1s = 6.');
Q('digital', 6, 'd6-binary', 'What number is binary 1001?', ['9', '1001', '3', '17'], 'The places are 8, 4, 2 and 1.', '1001 = one 8 + no 4s + no 2s + one 1 = 9.');
Q('digital', 6, 'd6-binary', 'What is 7 in binary?', ['111', '7', '101', '110'], '7 = 4 + 2 + 1.', '7 = 4 + 2 + 1, so there is a 1 in every place: 111.');
Q('digital', 6, 'd6-binary', 'What number is binary 1010?', ['10', '1010', '5', '12'], 'The places are 8, 4, 2 and 1.', '1010 = one 8 + no 4s + one 2 + no 1s = 10.');

L('d7-var', 'digital', 7, 'Variables', 'AC v9 Year 7 Digital Technologies: Processes and production skills (variables in programs)', [
  { t: 'A <b>variable</b> is a named place to store a value that can <b>change</b>, like a labelled box.', vis: big('📦 score = 0') },
  { t: '<b>score = score + 10</b> means: take the old score, add 10, and store the answer back in score.', vis: blocks([{ t: 'score = 5', c: '#8a4dff' }, { t: 'score = score + 10', c: '#8a4dff' }, { t: '→ score is now 15', c: '#18a35d' }]) },
  { t: 'Work through code <b>one line at a time</b>, keeping track of each variable. This is called <b>tracing</b>.', vis: table([['Line', 'x'], ['x = 3', '3'], ['x = x × 2', '6'], ['x = x + 1', '7']]) },
  { t: 'Variables work with loops too. pearls = 0, then REPEAT 4 times: pearls = pearls + 3 gives <b>12</b>.', vis: big('0 → 3 → 6 → 9 → 12') },
], [T('lives = 3, then lives = lives − 1. What is lives now?', ['2', '3', '4', '1'], 'Take the old value and subtract 1.', '3 − 1 = 2, so lives is now 2.'),
    T('What is a variable?', ['a named place to store a value that can change', 'a mistake in code', 'a type of loop', 'a computer screen'], 'Think of a labelled box.', 'A variable is a named place to store a value that can change.')]);
Q('digital', 7, 'd7-var', 'score = 5, then score = score + 10. What is score now?', ['15', '10', '5', '510'], 'Take the old value of score and add 10.', '5 + 10 = 15, so score is now 15.');
Q('digital', 7, 'd7-var', 'x = 3, then x = x × 2, then x = x + 1. What is x at the end?', ['7', '6', '8', '9'], 'Trace one line at a time.', 'x starts at 3. 3 × 2 = 6. 6 + 1 = 7.');
Q('digital', 7, 'd7-var', 'pearls = 0, then REPEAT 4 times: pearls = pearls + 3. What is pearls at the end?', ['12', '3', '7', '4'], 'Track pearls each time the loop runs.', '0 → 3 → 6 → 9 → 12. Four repeats of adding 3 gives 12.');
Q('digital', 7, 'd7-var', 'Why is it called a "variable"?', ['Its value can change while the program runs.', 'It is always the same.', 'It is very big.', 'It only stores words.'], 'Think of the word "vary".', 'Variables can vary: the value stored can change while the program runs.');

/* ================= LANGUAGES ================= */
// Markers like [[fr:bonjour]] are read aloud with a French voice; the brackets are hidden on screen.
const LANGDATA = {
  fr: { name: 'French', hello: 'bonjour', bye: 'au revoir', thanks: 'merci', nums: ['un', 'deux', 'trois', 'quatre', 'cinq'], fish: 'le poisson', turtle: 'la tortue', sea: 'la mer', blue: 'bleu', shark: 'le requin', star: "l'étoile de mer" },
  es: { name: 'Spanish', hello: 'hola', bye: 'adiós', thanks: 'gracias', nums: ['uno', 'dos', 'tres', 'cuatro', 'cinco'], fish: 'el pez', turtle: 'la tortuga', sea: 'el mar', blue: 'azul', shark: 'el tiburón', star: 'la estrella de mar' },
  de: { name: 'German', hello: 'Hallo', bye: 'Auf Wiedersehen', thanks: 'Danke', nums: ['eins', 'zwei', 'drei', 'vier', 'fünf'], fish: 'der Fisch', turtle: 'die Schildkröte', sea: 'das Meer', blue: 'blau', shark: 'der Hai', star: 'der Seestern' },
  zh: { name: 'Mandarin', hello: '你好|nǐ hǎo', bye: '再见|zàijiàn', thanks: '谢谢|xièxie', nums: ['一|yī', '二|èr', '三|sān', '四|sì', '五|wǔ'], fish: '鱼|yú', turtle: '海龟|hǎiguī', sea: '海|hǎi', blue: '蓝色|lánsè', shark: '鲨鱼|shāyú', star: '海星|hǎixīng',
    flag: 'Mandarin: characters and tones checked by the author, but not by a native speaker.' },
  ja: { name: 'Japanese', hello: 'こんにちは|konnichiwa', bye: 'さようなら|sayōnara', thanks: 'ありがとう|arigatō', nums: ['いち|ichi', 'に|ni', 'さん|san', 'よん|yon', 'ご|go'], fish: 'さかな|sakana', turtle: 'かめ|kame', sea: 'うみ|umi', blue: 'あお|ao', shark: 'さめ|same', star: 'ひとで|hitode',
    flag: 'Japanese: kana and romaji checked by the author, but not by a native speaker. 4 can also be "し (shi)".' },
};
const W = (lang, w) => { const [main, rom] = w.split('|'); return `[[${lang}:${main}]]${rom ? ` (${rom})` : ''}`; };
for (const [lc, D] of Object.entries(LANGDATA)) {
  const w = k => W(lc, D[k]);
  const extra = D.flag ? { flag: D.flag } : {};
  L(`l-${lc}-1`, 'language', 0, `${D.name}: hello and numbers`, `AC v9 Languages (${D.name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Say hello: ${w('hello')}. Say goodbye: ${w('bye')}. Say thank you: ${w('thanks')}.`, vis: big('👋 🙏') },
    { t: `Count from 1 to 5: ${D.nums.map((x, i) => `${i + 1} = ${W(lc, x)}`).join(', ')}.`, vis: big('1 2 3 4 5') },
    { t: 'Tap 🔊 to hear each word, then say it back out loud. Saying words aloud helps you remember them.', vis: big('🔊 ➜ 🗣️') },
  ], [T(`What does ${w('hello')} mean?`, ['hello', 'goodbye', 'thank you', 'five'], 'It is the first word in the lesson.', `${w('hello')} means hello.`, { lang: lc }),
      T(`Which number is ${W(lc, D.nums[1])}?`, ['2', '1', '3', '5'], 'Count along the lesson list.', `${W(lc, D.nums[1])} is 2.`, { lang: lc })], { lang: lc, shared: true, ...extra });
  L(`l-${lc}-2`, 'language', 0, `${D.name}: under the sea`, `AC v9 Languages (${D.name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Sea words: fish = ${w('fish')}, turtle = ${w('turtle')}, sea = ${w('sea')}.`, vis: big('🐟 🐢 🌊') },
    { t: `More: shark = ${w('shark')}, sea star = ${w('star')}, blue = ${w('blue')}.`, vis: big('🦈 ⭐ 🔵') },
    { t: 'Make a picture in your head for each word. Picture a blue turtle swimming past a shark!', vis: big('🔵🐢 🦈') },
  ], [T(`What does ${w('sea')} mean?`, ['the sea', 'the fish', 'blue', 'the shark'], 'Picture the waves.', `${w('sea')} means the sea.`, { lang: lc }),
      T(`How do you say "shark"?`, [w('shark'), w('fish'), w('turtle'), w('sea')], 'Look at the second lesson card.', `Shark is ${w('shark')}.`, { lang: lc })], { lang: lc, shared: true, ...extra });
  const LQ = (lesson, q, o, hint, why) => Q('language', 0, lesson, q, o, hint, why, { lang: lc, ...extra });
  LQ(`l-${lc}-1`, `How do you say "thank you" in ${D.name}?`, [w('thanks'), w('hello'), w('bye'), W(lc, D.nums[0])], 'It is the third word in the lesson.', `Thank you is ${w('thanks')}.`);
  LQ(`l-${lc}-1`, `What does ${w('bye')} mean?`, ['goodbye', 'hello', 'thank you', 'please'], 'You say it when you leave.', `${w('bye')} means goodbye.`);
  LQ(`l-${lc}-1`, `How do you say "three" in ${D.name}?`, [W(lc, D.nums[2]), W(lc, D.nums[1]), W(lc, D.nums[3]), W(lc, D.nums[4])], 'Count 1, 2, 3 along the list.', `Three is ${W(lc, D.nums[2])}.`);
  LQ(`l-${lc}-1`, `Which number is ${W(lc, D.nums[4])}?`, ['5', '4', '3', '2'], 'It is the last number in the lesson.', `${W(lc, D.nums[4])} is 5.`);
  LQ(`l-${lc}-2`, `What does ${w('fish')} mean?`, ['fish', 'turtle', 'sea', 'shark'], 'Look at the first sea word.', `${w('fish')} means fish.`);
  LQ(`l-${lc}-2`, `How do you say "turtle" in ${D.name}?`, [w('turtle'), w('shark'), w('sea'), w('star')], 'Picture the turtle card.', `Turtle is ${w('turtle')}.`);
  LQ(`l-${lc}-2`, `What colour is ${w('blue')}?`, ['blue', 'red', 'green', 'yellow'], 'It is the colour of the sea in the picture.', `${w('blue')} means blue.`);
  LQ(`l-${lc}-2`, `What does ${w('star')} mean?`, ['sea star', 'shark', 'fish', 'sea'], 'Look for the ⭐ on the second card.', `${w('star')} means sea star (also called a starfish).`);
}

/* ================= ZONE SET-UP ================= */
export const REEF = {
  id: 'reef', name: 'Reef Dive', world: 'earth',
  // which lessons the Training Bay offers, per year level
  lessonsFor(year, lang) {
    const by = { 3: ['m3-jump', 'e3-nounverb', 's3-living', 'h3-states', 'd3-algo'], 4: ['m4-split', 'e4-adj', 's4-food', 'h4-world', 'd4-branch'],
      5: ['m5-money', 'e5-conj', 's5-adapt', 'h5-lines', 'd5-loop'], 6: ['m6-fractions', 'e6-fact', 's6-cond', 'h6-neighbours', 'd6-binary'], 7: ['m7-integers', 'e7-figurative', 's7-class', 'h7-water', 'd7-var'] }[year];
    return [...by, 'e-read', `l-${lang}-1`, `l-${lang}-2`];
  },
};
export { POOL, LESSONS, Q, L, T, LANGDATA, W };
