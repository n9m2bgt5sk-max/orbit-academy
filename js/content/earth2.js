// Earth: Outback Ranger, Rainforest Zipline and Mission Control lessons and questions, Years 3 to 7.
// First option is always the correct one. `flag` marks anything not 100% certain (goes to REVIEW.md).
import { Q, L, T, LANGDATA, W, LESSONS } from './reef.js';
import { big, table, chain, blocks, bits } from './vis.js';

/* ======================= OUTBACK RANGER: HASS ======================= */
L('h3-maps', 'hass', 3, 'Maps and compass points', 'AC v9 Year 3 HASS: Geography (maps, symbols and compass directions)', [
  { t: 'A map shows a place from above. Good maps have a <b>title</b>, a <b>key</b> (also called a legend), a <b>compass rose</b> and sometimes a <b>grid</b>.', vis: big('🗺️') },
  { t: 'The <b>key</b> explains what each symbol means, like 🌳 for trees or 💧 for a waterhole.', vis: table([['Symbol', 'Means'], ['🌳', 'trees'], ['💧', 'waterhole'], ['🏠', 'building']]) },
  { t: 'The <b>compass rose</b> shows north, south, east and west. On most maps, <b>north is at the top</b>.', vis: big('⬆️ N<br>W ⬅️ ✳️ ➡️ E<br>⬇️ S') },
  { t: 'The Sun rises in the <b>east</b> and sets in the <b>west</b>. That can help you find directions outside.', vis: big('🌅 east &nbsp; 🌇 west') },
], [T('Which part of a map explains what the symbols mean?', ['the key (legend)', 'the title', 'the compass rose', 'the border'], 'It is like a dictionary for the map.', 'The key, or legend, tells you what each symbol means.'),
    T('The Sun rises in the…', ['east', 'west', 'north', 'south'], 'Think about the lesson picture of sunrise.', 'The Sun rises in the east and sets in the west.')], { zone: 'outback' });
Q('hass', 3, 'h3-maps', 'On most maps, which direction is at the top?', ['north', 'south', 'east', 'west'], 'Look for the "N" on the compass rose.', 'Most maps are drawn with north at the top.');
Q('hass', 3, 'h3-maps', 'What is a map key (legend) for?', ['It explains what the symbols mean.', 'It unlocks the map.', 'It shows the date.', 'It tells you who drew the map.'], 'What would 🌳 or 💧 mean without it?', 'The key explains what each symbol on the map stands for.');
Q('hass', 3, 'h3-maps', 'Which compass direction is opposite north?', ['south', 'east', 'west', 'north-east'], 'Picture the compass rose. What is at the bottom?', 'South is directly opposite north.');
Q('hass', 3, 'h3-maps', 'In which direction does the Sun set?', ['west', 'east', 'north', 'south'], 'It rises in the east…', 'The Sun rises in the east and sets in the west.');

L('h4-landforms', 'hass', 4, 'Australia\'s landforms', 'AC v9 Year 4 HASS: Geography (natural features and landforms of Australia)', [
  { t: 'A <b>landform</b> is a natural shape of the land: mountains, valleys, plains, plateaus, deserts, coasts and islands.', vis: big('⛰️ 🏜️ 🏝️') },
  { t: 'A <b>plateau</b> is a high, flat area of land. A <b>plain</b> is a low, flat area. A <b>valley</b> is low land between hills or mountains.', vis: table([['Landform', 'What it is'], ['plateau', 'high and flat'], ['plain', 'low and flat'], ['valley', 'low land between hills']]) },
  { t: 'The <b>Great Dividing Range</b> runs down the east side of Australia. <b>Uluru</b>, a huge sandstone rock, is in the <b>Northern Territory</b>. It is a sacred place for the Anangu people.', vis: big('⛰️ ➜ 🪨') },
  { t: '<b>Kati Thanda–Lake Eyre</b> in South Australia is the lowest point in Australia. It is usually a dry salt lake, and only sometimes fills with water.', vis: big('🧂 💧') },
], [T('A valley is…', ['low land between hills or mountains', 'a high, flat area', 'a tall mountain', 'an island'], 'Look back at the table in the lesson.', 'A valley is the low land between hills or mountains.'),
    T('Which of these is a landform?', ['a mountain', 'a cloud', 'a kangaroo', 'a road'], 'A landform is a natural shape of the land.', 'A mountain is a natural shape of the land, so it is a landform. Roads are built by people.')], { zone: 'outback' });
Q('hass', 4, 'h4-landforms', 'What is a plateau?', ['a high, flat area of land', 'a deep, narrow valley', 'a small island', 'a pointy mountain peak'], 'Think "high and flat".', 'A plateau is a high, flat area of land.');
Q('hass', 4, 'h4-landforms', 'Which mountain range runs down the east side of Australia?', ['the Great Dividing Range', 'the Himalayas', 'the Andes', 'the MacDonnell Ranges'], 'It "divides" the east coast from the inland.', 'The Great Dividing Range runs down the east side of Australia.');
Q('hass', 4, 'h4-landforms', 'Uluru is in which state or territory?', ['Northern Territory', 'Queensland', 'Western Australia', 'South Australia'], 'It is in the centre of Australia.', 'Uluru is in the Northern Territory.');
Q('hass', 4, 'h4-landforms', 'What is special about Kati Thanda–Lake Eyre?', ['It is the lowest point in Australia and is usually dry.', 'It is the highest mountain in Australia.', 'It is always full of fresh water.', 'It is in Tasmania.'], 'It is a salt lake in South Australia.', 'Kati Thanda–Lake Eyre is the lowest point in Australia, and it is usually a dry salt lake.');

L('h5-climate', 'hass', 5, 'Deserts and climates of Australia', 'AC v9 Year 5 HASS: Geography (environments and climate of Australia)', [
  { t: 'Much of inland Australia is <b>arid</b> (very dry) or semi-arid. A <b>desert</b> is a place that gets very little rain.', vis: big('🏜️ ☀️') },
  { t: 'The <b>Great Victoria Desert</b> is Australia\'s largest desert. Others include the Great Sandy, Tanami and Simpson Deserts.', vis: big('🏜️ 🏜️ 🏜️') },
  { t: 'The far north has a <b>tropical</b> climate with a <b>wet season</b> and a <b>dry season</b>. Darwin and Cairns have hot, rainy summers.', vis: big('🌧️ 🌴 ☀️') },
  { t: 'The south-east, including Melbourne and Hobart, has a <b>temperate</b> climate with four seasons: summer, autumn, winter and spring.', vis: big('☀️ 🍂 ❄️ 🌸') },
], [T('Most of inland Australia is…', ['dry', 'covered in snow', 'tropical rainforest', 'underwater'], 'Think about the outback.', 'Most of inland Australia is arid or semi-arid, which means dry.'),
    T('Darwin has which two main seasons?', ['a wet season and a dry season', 'summer and winter only', 'spring and autumn only', 'a snow season and a sun season'], 'Darwin is in the tropical north.', 'Tropical northern Australia has a wet season and a dry season.')], { zone: 'outback' });
Q('hass', 5, 'h5-climate', 'What is the largest desert in Australia?', ['the Great Victoria Desert', 'the Simpson Desert', 'the Sahara Desert', 'the Tanami Desert'], 'It has "Great" in its name and is named after a queen.', 'The Great Victoria Desert is the largest desert in Australia.');
Q('hass', 5, 'h5-climate', 'Northern Australia\'s tropical climate has which two main seasons?', ['a wet season and a dry season', 'a hot season and a snow season', 'spring and autumn', 'four equal seasons'], 'Think about Darwin.', 'Tropical northern Australia has a wet season and a dry season.');
Q('hass', 5, 'h5-climate', 'Which of these best describes a desert?', ['a place that gets very little rain', 'a place that is always hot and sandy', 'a place covered in forest', 'a place by the beach'], 'Deserts can even be cold. What do they all share?', 'A desert is defined by having very little rain. Antarctica is a desert too!');
Q('hass', 5, 'h5-climate', 'Which part of Australia has a temperate climate with four clear seasons?', ['the south-east, including Melbourne', 'the far north, including Darwin', 'the central desert', 'Cape York'], 'Think about where autumn leaves and winter frosts happen.', 'The south-east has a temperate climate with four seasons.');

L('h6-hazards', 'hass', 6, 'Natural hazards in Australia', 'AC v9 Year 6 HASS: Geography (natural hazards and responses)', [
  { t: 'A <b>natural hazard</b> is a natural event that can harm people or places: bushfires, floods, droughts, cyclones and storms.', vis: big('🔥 🌊 🌀 🏜️') },
  { t: '<b>Tropical cyclones</b> hit northern coastal Australia, mainly from <b>November to April</b>. A <b>drought</b> is a long period with much less rain than usual.', vis: big('🌀 Nov–Apr') },
  { t: '<b>Bushfires</b> are most dangerous in hot, dry, windy weather. Families in fire areas should make a <b>bushfire survival plan</b> before the season.', vis: big('🔥 📋') },
  { t: 'Listen to official warnings from emergency services and the <b>Bureau of Meteorology</b>. Know where you would go and what you would take.', vis: big('📻 🚒') },
], [T('Which of these is a natural hazard?', ['a bushfire', 'a traffic jam', 'a school holiday', 'a power bill'], 'Which one is a natural event that can cause harm?', 'A bushfire is a natural event that can harm people and places.'),
    T('Where should you get official warnings about storms and fires?', ['emergency services and the Bureau of Meteorology', 'a random video online', 'a friend\'s guess', 'nowhere'], 'Who are the experts?', 'Official warnings come from emergency services and the Bureau of Meteorology.')], { zone: 'outback' });
Q('hass', 6, 'h6-hazards', 'Where in Australia do tropical cyclones usually happen?', ['northern coastal areas', 'Tasmania', 'the Snowy Mountains', 'the centre of the desert only'], 'Cyclones form over warm tropical oceans.', 'Tropical cyclones usually affect northern coastal Australia.');
Q('hass', 6, 'h6-hazards', 'What should a family in a bushfire area have before fire season?', ['a bushfire survival plan', 'a new car', 'a bigger garden', 'nothing, just wait and see'], 'Planning ahead keeps people safe.', 'A bushfire survival plan helps a family know what to do before a fire comes.');
Q('hass', 6, 'h6-hazards', 'A long period with much less rain than usual is called a…', ['drought', 'cyclone', 'flood', 'tsunami'], 'Farmers worry about this when dams dry up.', 'A drought is a long period with much less rain than usual.');
Q('hass', 6, 'h6-hazards', 'Australia\'s cyclone season is mainly during…', ['the warmer months, November to April', 'the winter months, June to August', 'every month equally', 'only in September'], 'Cyclones need warm ocean water.', 'The cyclone season runs mainly from November to April, the warmer months.');

L('h7-liveable', 'hass', 7, 'Place and liveability', 'AC v9 Year 7 HASS: Geography (place and liveability)', [
  { t: '<b>Liveability</b> means how well a place meets people\'s needs, and how good it is to live there.', vis: big('🏡 ✅') },
  { t: 'Things that affect liveability: access to <b>services</b> (schools, hospitals, shops), <b>jobs</b>, <b>transport</b>, <b>safety</b>, the <b>environment</b> and a sense of <b>community</b>.', vis: table([['Factor', 'Example'], ['services', 'hospital'], ['transport', 'buses'], ['environment', 'parks, clean air'], ['community', 'sports clubs']]) },
  { t: '<b>Most Australians live near the coast</b>, mainly in the big cities. Fewer people live in central Australia, which is very dry and far from services.', vis: big('🏙️🌊 ≫ 🏜️') },
  { t: '<b>Remote</b> communities are far from big towns. People there may use things like the Royal Flying Doctor Service and School of the Air.', vis: big('✈️ 🩺 📡') },
], [T('Liveability means…', ['how well a place meets people\'s needs', 'how many trees a place has', 'how hot a place is', 'how old a place is'], 'Think about what makes a good place to live.', 'Liveability is how well a place meets people\'s needs.'),
    T('Which capital city is on the west coast of Australia?', ['Perth', 'Brisbane', 'Sydney', 'Hobart'], 'It faces the Indian Ocean.', 'Perth is on the west coast, facing the Indian Ocean.')], { zone: 'outback' });
Q('hass', 7, 'h7-liveable', 'Where do most Australians live?', ['near the coast', 'in the central desert', 'on farms in the outback', 'in the mountains'], 'Think about where the big cities are.', 'Most Australians live near the coast, mainly in the big cities.');
Q('hass', 7, 'h7-liveable', 'Which of these affects a place\'s liveability?', ['access to services like schools and hospitals', 'the colour of the street signs', 'the name of the town', 'how many letters are in its postcode'], 'Which one meets people\'s needs?', 'Being able to reach schools and hospitals is a big part of liveability.');
Q('hass', 7, 'h7-liveable', 'Why do fewer people live in central Australia?', ['It is very dry and far from services and jobs.', 'It is too cold.', 'It is underwater.', 'People are not allowed there.'], 'Think about water and distance.', 'Central Australia is very dry and a long way from most services and jobs.');
Q('hass', 7, 'h7-liveable', 'What does "remote" mean when describing a community?', ['far away from big towns and services', 'very crowded', 'close to the beach', 'built recently'], 'Think of the Royal Flying Doctor Service.', 'A remote community is a long way from big towns and services.');

/* ======================= OUTBACK RANGER: SCIENCE ======================= */
L('s3-daynight', 'science', 3, 'Day and night', 'AC v9 Year 3 Science: Earth and space sciences (Earth\'s rotation, day and night)', [
  { t: 'Earth is always <b>spinning</b>, like a top. This spin is called <b>rotation</b>. One full turn takes about <b>24 hours</b>.', vis: big('🌍 🔄', '1 turn ≈ 24 hours') },
  { t: 'The side of Earth facing the Sun has <b>day</b>. The side facing away has <b>night</b>.', vis: big('☀️ ➜ 🌗') },
  { t: 'The Sun doesn\'t really move across our sky. It only <b>looks</b> like it moves because Earth is turning.', vis: big('🌅 ➜ 🌞 ➜ 🌇') },
  { t: 'When it is daytime in Australia, it is night-time on the opposite side of the world.', vis: big('🇦🇺 ☀️ · 🌙 🌎') },
], [T('Earth\'s spin is called…', ['rotation', 'gravity', 'an orbit', 'a season'], 'It starts with "rot".', 'Earth\'s spin on its axis is called rotation.'),
    T('Is it day or night on the side of Earth facing the Sun?', ['day', 'night', 'both', 'neither'], 'Which side gets sunlight?', 'The side facing the Sun is lit up, so it has day.')], { zone: 'outback' });
Q('science', 3, 's3-daynight', 'What causes day and night?', ['Earth spinning on its axis', 'the Sun moving around Earth', 'clouds covering the Sun', 'the Moon blocking the Sun'], 'Think about the spinning top.', 'Earth spins. The side facing the Sun has day, and the side facing away has night.');
Q('science', 3, 's3-daynight', 'About how long does Earth take to spin around once?', ['24 hours', '1 week', '1 month', '1 year'], 'One day and one night together.', 'One full spin takes about 24 hours, which is one day and night.');
Q('science', 3, 's3-daynight', 'When it is daytime in Australia, what is it like on the opposite side of Earth?', ['It is night-time.', 'It is also daytime.', 'It is always winter.', 'It is lunchtime too.'], 'Only one side faces the Sun at a time.', 'The opposite side faces away from the Sun, so it is night-time there.');
Q('science', 3, 's3-daynight', 'Why does the Sun seem to move across the sky during the day?', ['because Earth is turning', 'because the Sun orbits Earth each day', 'because the wind pushes it', 'because the clouds carry it'], 'Is it the Sun moving, or us?', 'Earth is turning, so from the ground the Sun looks like it moves across the sky.');
Q('science', 3, 's3-daynight', 'When are shadows shortest?', ['around the middle of the day', 'early in the morning', 'late in the afternoon', 'at night'], 'When is the Sun highest in the sky?', 'Around the middle of the day the Sun is highest, so shadows are shortest.');

L('s4-weather', 'science', 4, 'Weathering and erosion', 'AC v9 Year 4 Science: Earth and space sciences (changes to Earth\'s surface)', [
  { t: '<b>Weathering</b> is when rock breaks into smaller pieces. Wind, water, ice, heat and plant roots can all do it.', vis: big('🪨 ➜ 🪨🪨🪨') },
  { t: '<b>Erosion</b> is when those pieces are carried away to a new place by water, wind or ice.', vis: big('🌬️ 🏜️ ➜') },
  { t: 'Plant roots grow into cracks and push them apart. Water freezes in cracks, swells and splits the rock.', vis: big('🌱 ➜ 🪨💥') },
  { t: '<b>Soil</b> is made of tiny bits of weathered rock mixed with rotting plants and animals, water and air. Plants and grasses help hold soil in place.', vis: big('🪨 + 🍂 + 💧 = 🟫') },
], [T('Wind blowing sand away to a new place is…', ['erosion', 'weathering', 'melting', 'growing'], 'Is the sand being broken, or carried away?', 'Carrying bits of rock or soil to a new place is erosion.'),
    T('Which of these is weathering?', ['ice in a crack splitting a rock', 'a river carrying sand to the sea', 'wind blowing dust away', 'a truck moving rocks'], 'Weathering breaks rock where it is.', 'Ice splitting a rock breaks it into smaller pieces, which is weathering.')], { zone: 'outback' });
Q('science', 4, 's4-weather', 'What is weathering?', ['rock breaking down into smaller pieces', 'rain falling from clouds', 'a weather forecast', 'rocks being carried away by a river'], 'It happens to rocks, not to the sky.', 'Weathering is when rock breaks down into smaller pieces.');
Q('science', 4, 's4-weather', 'What is erosion?', ['moving bits of rock and soil to a new place', 'rock breaking where it is', 'water turning into ice', 'plants making food'], 'Think of a river carrying sand.', 'Erosion is when wind, water or ice carry bits of rock and soil away.');
Q('science', 4, 's4-weather', 'How can plant roots weather rock?', ['They grow into cracks and push them apart.', 'They eat the rock.', 'They melt the rock.', 'They paint the rock.'], 'Roots keep growing, even in small spaces.', 'Roots grow into cracks and push the rock apart, breaking it.');
Q('science', 4, 's4-weather', 'Which helps stop soil erosion on a hillside?', ['planting trees and grasses', 'removing all the plants', 'digging the soil loose', 'driving over it'], 'What holds soil in place?', 'Roots hold soil together, so plants help stop erosion.');
Q('science', 4, 's4-weather', 'Soil is made of…', ['bits of rock, rotting plants and animals, water and air', 'only sand', 'only water', 'melted rock'], 'Think about the lesson recipe.', 'Soil is a mix of weathered rock, decaying living things, water and air.');

L('s5-solar', 'science', 5, 'Our solar system', 'AC v9 Year 5 Science: Earth and space sciences (the solar system)', [
  { t: 'The <b>Sun</b> is a star at the centre of our solar system. <b>8 planets</b> travel around it in paths called <b>orbits</b>.', vis: big('☀️ 🪐') },
  { t: 'In order from the Sun: <b>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune</b>. "My Very Excellent Mother Just Served Us Noodles."', vis: table([['1', '2', '3', '4', '5', '6', '7', '8'], ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']]) },
  { t: 'The four inner planets are small and <b>rocky</b>. The four outer planets are <b>giants</b> made mostly of gas and ice. <b>Jupiter</b> is the biggest.', vis: big('🪨🪨🪨🪨 · 🟠🪐🔵🔵') },
  { t: '<b>Pluto</b> was called a planet until 2006. Now it is a <b>dwarf planet</b>, because it is small and shares its orbit with lots of other icy objects.', vis: big('🧊 Pluto') },
], [T('The Sun is a…', ['star', 'planet', 'moon', 'comet'], 'It makes its own light.', 'The Sun is a star.'),
    T('Which planet is famous for its bright rings?', ['Saturn', 'Mars', 'Mercury', 'Venus'], 'It is the sixth planet.', 'Saturn is famous for its bright rings.')], { zone: 'outback' });
Q('science', 5, 's5-solar', 'Which planet is closest to the Sun?', ['Mercury', 'Venus', 'Earth', 'Mars'], '"My Very Excellent Mother…"', 'Mercury is the closest planet to the Sun.');
Q('science', 5, 's5-solar', 'Which is the largest planet in our solar system?', ['Jupiter', 'Saturn', 'Earth', 'Neptune'], 'It is the fifth planet.', 'Jupiter is the largest planet.');
Q('science', 5, 's5-solar', 'How many planets orbit the Sun?', ['8', '9', '7', '10'], 'Pluto is no longer counted.', 'There are 8 planets. Pluto is a dwarf planet.');
Q('science', 5, 's5-solar', 'Which planets are the small, rocky inner planets?', ['Mercury, Venus, Earth and Mars', 'Jupiter, Saturn, Uranus and Neptune', 'Earth, Jupiter, Saturn and Pluto', 'Mars, Jupiter, Saturn and Uranus'], 'They are the four closest to the Sun.', 'Mercury, Venus, Earth and Mars are the rocky inner planets.');
Q('science', 5, 's5-solar', 'About how long does Earth take to orbit the Sun once?', ['365 days', '24 hours', '30 days', '10 years'], 'That length of time has a special name.', 'Earth takes about 365 days, one year, to orbit the Sun.');
Q('science', 5, 's5-solar', 'Why is Pluto now called a dwarf planet?', ['It is small and shares its orbit with many other icy objects.', 'It is too hot.', 'It has no moons.', 'It is made of gas.'], 'Think about the lesson.', 'Pluto is small and hasn\'t cleared its orbit of other objects, so since 2006 it has been called a dwarf planet.');

L('s6-quakes', 'science', 6, 'Earthquakes, volcanoes and tsunamis', 'AC v9 Year 6 Science: Earth and space sciences (sudden geological changes)', [
  { t: 'Earth\'s outer layer is broken into huge pieces called <b>tectonic plates</b>. They move very slowly, a few centimetres a year.', vis: big('🧩 🌏') },
  { t: 'Where plates push, pull or grind past each other, stress builds up and is released as an <b>earthquake</b>.', vis: big('↔️ 💥 📳') },
  { t: '<b>Magma</b> is melted rock under the ground. When it erupts from a <b>volcano</b> onto the surface, it is called <b>lava</b>.', vis: big('🌋', 'magma below, lava above') },
  { t: 'A big earthquake under the sea can cause a <b>tsunami</b>: a series of huge waves. Australia sits in the middle of a plate, so it has fewer big earthquakes than places like Japan or New Zealand.', vis: big('🌊🌊🌊') },
], [T('Earth\'s outer layer is broken into huge pieces called…', ['tectonic plates', 'tiles', 'craters', 'layers of ice'], 'Like a giant jigsaw puzzle.', 'The pieces are called tectonic plates.'),
    T('Magma is…', ['melted rock under the ground', 'a type of cloud', 'frozen water', 'a kind of soil'], 'It turns into lava when it erupts.', 'Magma is melted rock under the ground.')], { zone: 'outback' });
Q('science', 6, 's6-quakes', 'What causes most earthquakes?', ['the movement of Earth\'s tectonic plates', 'heavy rain', 'strong winds', 'the Moon landing on Earth'], 'Think about the giant jigsaw pieces.', 'Most earthquakes happen when tectonic plates move and release built-up stress.');
Q('science', 6, 's6-quakes', 'What is a tsunami?', ['a series of huge waves, often caused by an undersea earthquake', 'a type of storm cloud', 'a volcano under the ice', 'a very high tide every day'], 'It is a Japanese word for "harbour wave".', 'A tsunami is a series of huge waves, often caused by an earthquake under the sea.');
Q('science', 6, 's6-quakes', 'Melted rock that flows out of a volcano onto the surface is called…', ['lava', 'magma', 'granite', 'sediment'], 'It has a different name once it is above ground.', 'Under the ground it is magma. Once it erupts onto the surface, it is called lava.');
Q('science', 6, 's6-quakes', 'Why does Australia have fewer big earthquakes than Japan?', ['Australia is in the middle of a plate, away from plate edges.', 'Australia is too hot for earthquakes.', 'Australia has more trees.', 'Australia is an island.'], 'Where do most big earthquakes happen?', 'Most big earthquakes happen near plate edges. Australia is near the middle of its plate.');
Q('science', 6, 's6-quakes', 'If you are inside during an earthquake, what should you do?', ['Drop, Cover and Hold On', 'run outside straight away', 'stand next to a window', 'use the lift'], 'Get low and protect your head.', 'Drop to the floor, take cover under something sturdy, and hold on until the shaking stops.');

L('s7-seasons', 'science', 7, 'Seasons, eclipses and tides', 'AC v9 Year 7 Science: Earth and space sciences (Sun, Earth and Moon: seasons, eclipses, phases and tides)', [
  { t: 'Earth\'s axis is <b>tilted</b> by about 23.5°. As Earth orbits the Sun, each hemisphere takes turns leaning towards the Sun. That makes the <b>seasons</b>.', vis: big('🌍↗️ ☀️') },
  { t: 'In December, the Southern Hemisphere leans <b>towards</b> the Sun, so it is <b>summer</b> in Australia and winter in Europe. Seasons are not caused by Earth\'s distance from the Sun.', vis: big('🇦🇺 ☀️ · ❄️ 🇬🇧') },
  { t: 'A <b>solar eclipse</b> happens when the Moon passes between the Sun and Earth. A <b>lunar eclipse</b> happens when Earth\'s shadow falls on the Moon.', vis: big('☀️ 🌑 🌍 · ☀️ 🌍 🌕') },
  { t: 'The Moon\'s <b>gravity</b> pulls on Earth\'s oceans, causing <b>tides</b>. Moon <b>phases</b> happen because we see different amounts of the Moon\'s sunlit half as it orbits Earth.', vis: big('🌑🌒🌓🌔🌕') },
], [T('Earth\'s axis is tilted by about…', ['23.5°', '90°', '0°', '45°'], 'It is less than a quarter of a right angle.', 'Earth\'s axis is tilted by about 23.5°.'),
    T('When it is summer in Australia, the Northern Hemisphere has…', ['winter', 'summer', 'spring', 'no season'], 'The hemispheres take turns.', 'When the south leans towards the Sun, the north leans away, so it has winter.')], { zone: 'outback' });
Q('science', 7, 's7-seasons', 'What causes the seasons?', ['the tilt of Earth\'s axis as it orbits the Sun', 'Earth getting closer to and further from the Sun', 'the Moon\'s phases', 'clouds blocking the Sun'], 'Think about the lean, not the distance.', 'Seasons happen because Earth is tilted, so each hemisphere takes turns leaning towards the Sun.');
Q('science', 7, 's7-seasons', 'Why is it summer in Australia in December?', ['The Southern Hemisphere is tilted towards the Sun.', 'Earth is closest to the Sun all year in December.', 'The Moon is full.', 'There are fewer clouds.'], 'Which way is the Southern Hemisphere leaning?', 'In December the Southern Hemisphere leans towards the Sun and gets more direct sunlight.');
Q('science', 7, 's7-seasons', 'What causes the phases of the Moon?', ['how much of the Moon\'s sunlit half we can see from Earth', 'Earth\'s shadow covering the Moon each night', 'clouds on the Moon', 'the Moon changing size'], 'Half of the Moon is always lit by the Sun.', 'As the Moon orbits Earth, we see different amounts of its sunlit half. Earth\'s shadow only matters in an eclipse.');
Q('science', 7, 's7-seasons', 'What mainly causes ocean tides?', ['the Moon\'s gravity pulling on Earth\'s oceans', 'wind blowing the water', 'whales swimming', 'rain filling the ocean'], 'The Moon pulls on things.', 'The Moon\'s gravity pulls on the oceans, which causes tides. (The Sun helps a little too.)');
Q('science', 7, 's7-seasons', 'A solar eclipse happens when…', ['the Moon passes between the Sun and Earth', 'Earth passes between the Sun and the Moon', 'the Sun goes out', 'clouds cover the Sun'], '"Solar" means about the Sun. What blocks it?', 'In a solar eclipse, the Moon blocks the Sun\'s light from part of Earth.');
Q('science', 7, 's7-seasons', 'During a lunar eclipse…', ['Earth\'s shadow falls on the Moon', 'the Moon\'s shadow falls on Earth', 'the Moon disappears forever', 'the Sun is between Earth and the Moon'], '"Lunar" means about the Moon.', 'In a lunar eclipse, Earth is between the Sun and the Moon, so Earth\'s shadow falls on the Moon.');

/* ======================= RAINFOREST ZIPLINE: ENGLISH ======================= */
L('e3-punct', 'english', 3, 'Capital letters and end marks', 'AC v9 Year 3 English: Language (punctuation)', [
  { t: 'Every sentence starts with a <b>capital letter</b>. Names of people and places also need capitals: <b>Mia</b>, <b>Cairns</b>, <b>Queensland</b>. So does the word <b>I</b>.', vis: big('A B C') },
  { t: 'A statement ends with a <b>full stop</b> (.). A question ends with a <b>question mark</b> (?).', vis: big('. ?') },
  { t: 'Strong feelings or warnings end with an <b>exclamation mark</b> (!): "Watch out for that snake!"', vis: big('!') },
  { t: 'Check your sentence: capital at the start? Capitals for names? The right mark at the end?', vis: big('✅ A … .') },
], [T('Which word always needs a capital letter?', ['Brisbane', 'river', 'tree', 'frog'], 'Which one is the name of a place?', 'Brisbane is the name of a place, so it always has a capital letter.'),
    T('What punctuation mark ends a statement?', ['a full stop', 'a question mark', 'a comma', 'a capital letter'], 'A statement just tells you something.', 'A statement ends with a full stop.')], { zone: 'rainforest' });
Q('english', 3, 'e3-punct', 'Which sentence is punctuated correctly?', ['Where is the tree frog?', 'where is the tree frog?', 'Where is the tree frog.', 'where is the tree frog'], 'Check the capital letter AND the end mark.', 'It starts with a capital letter and ends with a question mark because it asks something.');
Q('english', 3, 'e3-punct', 'Which word in the middle of this sentence needs a capital letter? "We saw a cassowary in queensland."', ['queensland', 'saw', 'cassowary', 'in'], 'Which word is the name of a place?', 'Queensland is the name of a place, so it needs a capital: Queensland.');
Q('english', 3, 'e3-punct', 'Which punctuation mark ends a question?', ['?', '.', '!', ','], 'It looks like a hook with a dot.', 'A question ends with a question mark (?).');
Q('english', 3, 'e3-punct', 'Which sentence should end with an exclamation mark?', ['Watch out for that snake', 'The tree is tall', 'I had toast for breakfast', 'What time is it'], 'Which one is a warning or shows a strong feeling?', '"Watch out for that snake!" is a warning, so it ends with an exclamation mark.');

L('e4-pronoun', 'english', 4, 'Pronouns', 'AC v9 Year 4 English: Language (pronouns and cohesion)', [
  { t: 'A <b>pronoun</b> takes the place of a noun, so we don\'t repeat it: I, you, he, she, it, we, they, me, him, her, us, them.', vis: big('🐍 ➜ it') },
  { t: '"The python was cold. <b>It</b> curled up in the sun." "It" means the python.', vis: big('python ➜ it') },
  { t: 'Use <b>they</b> or <b>them</b> for more than one: "The frogs croaked. <b>They</b> were loud."', vis: big('🐸🐸 ➜ they') },
  { t: 'After words like "to" and "with", use me, him, her, us or them: "Dad gave the map to Sam and <b>me</b>." (Take away "Sam and": "to me" sounds right.)', vis: big('to Sam and me ✅') },
], [T('Which of these is a pronoun?', ['she', 'tree', 'jump', 'green'], 'Which one could replace a person\'s name?', '"She" can take the place of a name, so it is a pronoun.'),
    T('"The bird built a nest. ___ used twigs." Which pronoun fits?', ['It', 'They', 'We', 'Them'], 'One bird.', 'One bird, so we use "It".')], { zone: 'rainforest' });
Q('english', 4, 'e4-pronoun', 'Which word is a pronoun? "The python curled up because it was cold."', ['it', 'python', 'curled', 'cold'], 'Which word stands for the python?', '"It" takes the place of "the python", so it is a pronoun.');
Q('english', 4, 'e4-pronoun', 'Choose the pronoun: "Mia and Sam climbed the tree. ___ saw a possum."', ['They', 'He', 'It', 'She'], 'How many people climbed?', 'Two people, so we use "They".');
Q('english', 4, 'e4-pronoun', 'Which pronoun could replace "the frogs"? "The frogs croaked all night."', ['They', 'It', 'He', 'Us'], 'More than one frog.', '"The frogs" is more than one, so "They croaked all night."');
Q('english', 4, 'e4-pronoun', 'Choose the correct word: "Dad gave the binoculars to Sam and ___."', ['me', 'I', 'my', 'mine'], 'Take away "Sam and". Which sounds right after "to"?', '"Dad gave the binoculars to me" sounds right, so it is "to Sam and me".');

L('e5-apost', 'english', 5, 'Apostrophes', 'AC v9 Year 5 English: Language (apostrophes for contraction and possession)', [
  { t: 'An apostrophe can show <b>missing letters</b> in a contraction: do not ➜ <b>don\'t</b>, they are ➜ <b>they\'re</b>, it is ➜ <b>it\'s</b>.', vis: table([['Long', 'Short'], ['do not', "don't"], ['they are', "they're"], ['it is', "it's"]]) },
  { t: 'An apostrophe can show <b>belonging</b>: the possum\'s tail (one possum). For a plural ending in s, put it after the s: the possums\' tails.', vis: big("possum's 🐾 · possums' 🐾🐾") },
  { t: '<b>Its</b> (no apostrophe) means "belonging to it": "The bird flapped its wings." <b>It\'s</b> always means "it is" or "it has".', vis: big("its wings · it's raining") },
  { t: 'Don\'t use apostrophes for ordinary plurals: "three frogs", not "three frog\'s".', vis: big("frogs ✅ · frog's ❌") },
], [T('What does "can\'t" stand for?', ['cannot', 'can it', 'can not do', 'candle'], 'Which letters are missing?', "Can't is short for cannot."),
    T('"It\'s" means…', ['it is (or it has)', 'belonging to it', 'its', 'it was'], 'The apostrophe shows missing letters.', "It's always means it is or it has.")], { zone: 'rainforest' });
Q('english', 5, 'e5-apost', 'What is the contraction for "they are"?', ["they're", 'their', 'there', 'theyre'], 'Which one has an apostrophe where the "a" was?', '"They are" shortens to "they\'re". The apostrophe replaces the missing "a".');
Q('english', 5, 'e5-apost', 'Which shows the tail belonging to ONE possum?', ["the possum's tail", "the possums' tail", 'the possums tail', "the possum'z tail"], 'One owner: apostrophe then s.', "For one possum, add 's: the possum's tail.");
Q('english', 5, 'e5-apost', 'Which sentence uses "its" correctly?', ['The bird flapped its wings.', "The bird flapped it's wings.", 'Its raining today.', "The bird flapped its' wings."], '"It\'s" only ever means "it is" or "it has".', 'The wings belong to the bird, so we use "its" with no apostrophe.');
Q('english', 5, 'e5-apost', 'Which shows the eggs belonging to SEVERAL turtles?', ["the turtles' eggs", "the turtle's eggs", 'the turtles eggs', "the turtles's eggs"], 'The owner is "turtles", which already ends in s.', "For a plural ending in s, put the apostrophe after the s: the turtles' eggs.");

L('e6-speech', 'english', 6, 'Direct and indirect speech', 'AC v9 Year 6 English: Language (punctuating direct speech, reported speech)', [
  { t: '<b>Direct speech</b> shows the exact words someone said, inside <b>quotation marks</b>: "Look at the waterfall!" said Kai.', vis: big('💬 "…"') },
  { t: 'Punctuation that belongs to the spoken words goes <b>inside</b> the quotation marks: "Can we stop here?" asked Leo.', vis: big('"…?" asked Leo.') },
  { t: '<b>Indirect</b> (reported) speech tells what someone said without their exact words, and with no quotation marks: Kai said that he could see a waterfall.', vis: big('Kai said that…') },
  { t: 'When you report speech, the tense and pronouns often change: Ava said, "I am tired." ➜ Ava said that <b>she was</b> tired.', vis: big('I am ➜ she was') },
], [T('Which sentence is indirect speech?', ['Jo said that she liked the rainforest.', '"I like the rainforest," said Jo.', '"Do you like it?" asked Jo.', '"Wow!" said Jo.'], 'Which one has no quotation marks?', 'It reports what Jo said without her exact words, so it is indirect speech.'),
    T('What do quotation marks show?', ['the exact words someone said', 'a question', 'a list', 'the title of a book only'], 'Think of direct speech.', 'Quotation marks show the exact words someone said.')], { zone: 'rainforest' });
Q('english', 6, 'e6-speech', 'Which sentence uses direct speech?', ['"Look at the waterfall!" said Kai.', 'Kai said that he could see a waterfall.', 'Kai told us about the waterfall.', 'Kai asked if we could see the waterfall.'], 'Look for the exact words inside quotation marks.', 'Only the first sentence shows Kai\'s exact words inside quotation marks.');
Q('english', 6, 'e6-speech', 'Change to indirect speech: Ava said, "I am tired."', ['Ava said that she was tired.', 'Ava said that I am tired.', 'Ava said, "She was tired."', 'Ava said that I was tired.'], 'Change "I" to fit Ava, and move the tense back.', '"I am" becomes "she was": Ava said that she was tired.');
Q('english', 6, 'e6-speech', 'Which is punctuated correctly?', ['"Can we stop here?" asked Leo.', '"Can we stop here"? asked Leo.', 'Can we stop here? "asked Leo."', '"Can we stop here." asked Leo?'], 'The question mark belongs to the spoken words.', 'The question mark is part of what Leo said, so it goes inside the quotation marks.');
Q('english', 6, 'e6-speech', 'In direct speech, the exact words spoken go inside…', ['quotation marks', 'brackets', 'full stops', 'capital letters'], 'They look like little floating commas.', 'The exact words go inside quotation marks.');

L('e7-voice', 'english', 7, 'Active and passive voice', 'AC v9 Year 7 English: Language (active and passive voice)', [
  { t: 'In the <b>active voice</b>, the doer comes first: "<b>The cassowary</b> spread the seeds."', vis: big('🐦 ➜ 🌱') },
  { t: 'In the <b>passive voice</b>, the thing acted on comes first: "The seeds <b>were spread by</b> the cassowary."', vis: big('🌱 ⬅ 🐦') },
  { t: 'Passive sentences often use a form of "be" (is, was, were) plus a verb, and sometimes "by…". The doer can even be left out: "The samples were collected."', vis: big('was / were + verb') },
  { t: 'Active is usually clearer and more lively. Passive is useful when the action matters more than who did it, like in science reports.', vis: table([['Active', 'Passive'], ['clear, direct', 'focuses on the action'], ['stories', 'science reports']]) },
], [T('"The frog caught the fly." Active or passive?', ['active', 'passive', 'neither', 'both'], 'Who comes first: the doer or the thing acted on?', 'The doer (the frog) comes first, so it is active.'),
    T('"The fly was caught by the frog." Active or passive?', ['passive', 'active', 'neither', 'both'], 'Look for "was … by".', 'The thing acted on (the fly) comes first with "was caught by", so it is passive.')], { zone: 'rainforest' });
Q('english', 7, 'e7-voice', 'Which sentence is in the passive voice?', ['The seeds were spread by the cassowary.', 'The cassowary spread the seeds.', 'The cassowary eats fruit.', 'Cassowaries run fast.'], 'Look for "were … by".', 'The seeds (acted on) come first, with "were spread by", so it is passive.');
Q('english', 7, 'e7-voice', 'Change to active voice: "The tree was climbed by the possum."', ['The possum climbed the tree.', 'The tree climbed the possum.', 'The possum was climbed by the tree.', 'The tree was climbing.'], 'Put the doer first.', 'The possum did the climbing, so it goes first: The possum climbed the tree.');
Q('english', 7, 'e7-voice', 'In "The canopy was damaged by the storm", what did the action?', ['the storm', 'the canopy', 'nobody', 'the reader'], 'Look after the word "by".', 'The storm did the damaging. In passive voice, the doer often comes after "by".');
Q('english', 7, 'e7-voice', 'Why might a scientist write "The samples were collected" instead of "I collected the samples"?', ['to focus on the action rather than who did it', 'because it is shorter', 'to make it a question', 'because "I" is not allowed in English'], 'What matters most in a science report?', 'The passive voice puts the focus on what was done, which suits science reports.');

/* ======================= RAINFOREST ZIPLINE: READING ======================= */
const RP3 = 'Cassowaries are large birds that live in the rainforests of far north Queensland. They cannot fly, but they can run fast and jump high. Cassowaries eat fruit that has fallen to the ground, and they spread the seeds through the forest in their droppings. This helps new trees to grow.';
L('e3-mainidea', 'english', 3, 'Finding the main idea', 'AC v9 Year 3 English: Literacy (identifying main ideas)', [
  { t: 'The <b>main idea</b> is what the whole text is <b>mostly about</b>.', vis: big('🎯') },
  { t: 'Details tell you more about the main idea. A detail is only about one part.', vis: big('🎯 + 🔹🔹🔹') },
  { t: 'Ask yourself: "If I had to tell a friend what this is about in one sentence, what would I say?"', vis: big('🗣️ one sentence') },
  { t: 'Check that your main idea fits <b>every</b> sentence, not just one of them.', vis: big('✅✅✅') },
], [T('What is this text mostly about?', ['how wombats dig burrows', 'what wombats eat for lunch', 'the colour of wombats', 'why wombats are sleepy'], 'Which answer fits every sentence?', 'Every sentence is about wombats digging burrows, so that is the main idea.', { psg: 'Wombats are expert diggers. They use their strong claws to dig long burrows. Some burrows have many rooms and tunnels.', noSpeak: true }),
    T('Which sentence is a detail, not the main idea?', ['Some burrows have many rooms and tunnels.', 'Wombats are expert diggers.', 'This text is about wombats digging.', 'Wombats dig burrows.'], 'A detail tells about just one part.', '"Some burrows have many rooms" tells one detail about the burrows.', { psg: 'Wombats are expert diggers. They use their strong claws to dig long burrows. Some burrows have many rooms and tunnels.', noSpeak: true })], { zone: 'rainforest' });
Q('english', 3, 'e3-mainidea', 'What is the main idea of this text?', ['Cassowaries are big rainforest birds that help new trees grow.', 'Cassowaries cannot fly.', 'Fruit falls to the ground.', 'Queensland is in the north.'], 'Which answer covers the whole text, not just one sentence?', 'The whole text is about cassowaries and how they help the rainforest grow.', { psg: RP3, noSpeak: true });
Q('english', 3, 'e3-mainidea', 'What do cassowaries eat?', ['fruit that has fallen to the ground', 'fish from the river', 'leaves from the treetops', 'insects in the air'], 'Find the word "eat".', 'The text says they "eat fruit that has fallen to the ground".', { psg: RP3, noSpeak: true });

const RP4 = 'A rainforest has layers, like a giant building. At the bottom is the forest floor, which is dark and damp. Above it is the understorey, where small trees and shrubs grow. Higher up is the canopy, a thick roof of leaves where most of the animals live. A few giant trees, called emergents, poke out above the canopy.';
L('e4-details', 'english', 4, 'Main idea and supporting details', 'AC v9 Year 4 English: Literacy (main ideas and supporting details)', [
  { t: 'Many paragraphs have a <b>topic sentence</b> that states the main idea. It is often the <b>first</b> sentence.', vis: big('1️⃣ 🎯') },
  { t: 'The other sentences are <b>supporting details</b>: facts, examples or reasons that back up the main idea.', vis: big('🎯 ⬅ 🔹🔹🔹') },
  { t: 'Picture a table: the main idea is the tabletop, and the details are the legs holding it up.', vis: big('🟫<br>| | | |') },
  { t: 'To find a detail, scan for a key word from the question, then read the whole sentence.', vis: big('🔍') },
], [T('Which sentence is the topic sentence?', ['Echidnas have clever ways to stay safe.', 'They can curl into a spiky ball.', 'They can also dig straight down into the soil.', 'Predators find this hard to deal with.'], 'Which sentence do the others back up?', 'The first sentence states the main idea. The others give details about how echidnas stay safe.', { psg: 'Echidnas have clever ways to stay safe. They can curl into a spiky ball. They can also dig straight down into the soil. Predators find this hard to deal with.', noSpeak: true }),
    T('Which is a supporting detail?', ['They can curl into a spiky ball.', 'Echidnas have clever ways to stay safe.', 'Echidnas are animals.', 'This is a text.'], 'Which one gives an example?', '"Curl into a spiky ball" is an example of how echidnas stay safe.', { psg: 'Echidnas have clever ways to stay safe. They can curl into a spiky ball. They can also dig straight down into the soil. Predators find this hard to deal with.', noSpeak: true })], { zone: 'rainforest' });
Q('english', 4, 'e4-details', 'Which sentence states the main idea?', ['A rainforest has layers, like a giant building.', 'At the bottom is the forest floor.', 'A few giant trees poke out above the canopy.', 'Small trees and shrubs grow in the understorey.'], 'Which sentence do all the others explain?', 'Every other sentence describes one layer, so "A rainforest has layers" is the main idea.', { psg: RP4, noSpeak: true });
Q('english', 4, 'e4-details', 'According to the text, where do most of the animals live?', ['in the canopy', 'on the forest floor', 'in the understorey', 'in the emergents'], 'Find the word "animals".', 'The text says the canopy is "where most of the animals live".', { psg: RP4, noSpeak: true });

L('e5-types', 'english', 5, 'Text types and their purpose', 'AC v9 Year 5 English: Literacy (text structure and purpose)', [
  { t: 'Writers choose a <b>text type</b> to match their purpose.', vis: big('✍️ 🎯') },
  { t: '<b>Narrative</b>: tells a story to entertain. <b>Persuasive</b>: tries to convince you. <b>Informative</b>: gives facts. <b>Procedure</b>: tells you how to do something.', vis: table([['Text type', 'Purpose'], ['narrative', 'entertain'], ['persuasive', 'convince'], ['informative', 'inform'], ['procedure', 'instruct']]) },
  { t: 'Clues: procedures use <b>numbered steps</b> and bossy verbs (first, next, mix). Persuasive texts use words like <b>should</b>, <b>must</b> and <b>best</b>.', vis: big('1. 2. 3. · should!') },
  { t: 'Informative texts use facts and a serious tone. Narratives have characters, a problem and a resolution.', vis: big('📊 · 🧒 ➜ ❗ ➜ 🙂') },
], [T('What type of text is a recipe?', ['procedure', 'narrative', 'persuasive', 'poem'], 'It tells you how to do something.', 'A recipe gives steps to follow, so it is a procedure.'),
    T('Which text type is mainly written to convince the reader?', ['persuasive', 'procedure', 'narrative', 'informative'], 'Think "should" and "must".', 'Persuasive texts try to convince the reader.')], { zone: 'rainforest' });
Q('english', 5, 'e5-types', 'What type of text is this?', ['procedure (instructions)', 'narrative', 'persuasive', 'poem'], 'Look at "First", "Next" and "Then".', 'It gives steps in order to do something, so it is a procedure.', { psg: 'First, fill the pot with soil. Next, plant the seed 2 cm deep. Then water it every day.', noSpeak: true });
Q('english', 5, 'e5-types', 'What type of text is this?', ['persuasive', 'procedure', 'informative report', 'narrative'], 'Look for "should" and big feeling words.', 'It uses "should" and "most amazing" to convince you, so it is persuasive.', { psg: 'Everyone should visit the rainforest. It is the most amazing place on Earth, and you will never forget it!', noSpeak: true });
Q('english', 5, 'e5-types', 'Which text type is mainly written to entertain?', ['narrative', 'procedure', 'persuasive', 'informative report'], 'Think of a story.', 'Narratives tell stories to entertain the reader.');
Q('english', 5, 'e5-types', 'What type of text is this?', ['informative report', 'persuasive', 'narrative', 'procedure'], 'Is it giving facts, telling a story, giving steps, or trying to convince you?', 'It gives facts in a serious tone, so it is an informative report.', { psg: 'Rainforests get a lot of rain each year. They are home to many different kinds of plants and animals.', noSpeak: true });

L('e6-purpose', 'english', 6, 'Author\'s purpose and audience', 'AC v9 Year 6 English: Literacy (purpose, audience and language choices)', [
  { t: 'Every text has a <b>purpose</b> (why it was written) and an <b>audience</b> (who it was written for).', vis: big('🎯 + 👥') },
  { t: 'Common purposes: to <b>persuade</b>, to <b>inform</b>, to <b>entertain</b>, to <b>instruct</b>.', vis: big('📣 📘 🎭 📋') },
  { t: 'Language gives clues. "Book today!" and "Don\'t miss out!" persuade. "Hey kids!" shows the audience is children.', vis: big('"Book today!" 📣') },
  { t: 'Ask: Who would read this? What does the writer want them to think, feel or do?', vis: big('🤔') },
], [T('What is the main purpose of this text?', ['to persuade people to come to the show', 'to give facts about bats', 'to tell a story', 'to explain how to build a cave'], 'What does the writer want you to do?', '"Don\'t miss" and "Buy tickets now" try to get you to come, so its purpose is to persuade.', { psg: 'Don\'t miss the amazing Night Bat Show! Buy your tickets now!', noSpeak: true }),
    T('Who is the audience for this text?', ['children', 'scientists', 'pilots', 'farmers'], 'Who does "Hey kids!" speak to?', '"Hey kids!" shows it is written for children.', { psg: 'Hey kids! Ready for the coolest jungle adventure ever? Grab your hat and let\'s go!', noSpeak: true })], { zone: 'rainforest' });
Q('english', 6, 'e6-purpose', 'What is the main purpose of this text?', ['to persuade people to book a tour', 'to give facts about treetops', 'to tell a story about a zipline', 'to explain how ziplines are built'], 'What does the writer want the reader to do?', '"Don\'t miss" and "Book today" try to get people to book, so the purpose is to persuade.', { psg: 'Don\'t miss the Treetop Zipline Tour! Glide above the treetops and see the rainforest like never before. Book today!', noSpeak: true });
Q('english', 6, 'e6-purpose', 'What is the main purpose of this text?', ['to inform readers about the frog', 'to persuade readers to buy a frog', 'to entertain with a funny story', 'to give instructions'], 'Is it facts, a story, or trying to convince you?', 'It gives facts in a plain tone, so its purpose is to inform.', { psg: 'The green tree frog grows to about 10 cm long. It eats insects and is often found near water.', noSpeak: true });
Q('english', 6, 'e6-purpose', 'Who is the audience for this text?', ['children', 'doctors', 'business owners', 'pilots'], 'Look at the first two words.', '"Hey kids!" speaks directly to children.', { psg: 'Hey kids! Ready for the coolest jungle adventure ever? Grab your hat and let\'s go!', noSpeak: true });
Q('english', 6, 'e6-purpose', 'Why does the writer use the words "like never before"?', ['to make the tour sound exciting and special', 'to give a scientific fact', 'to tell the reader the time', 'to warn about danger'], 'How do those words make you feel about the tour?', '"Like never before" makes the experience sound new and exciting, which helps persuade.', { psg: 'Don\'t miss the Treetop Zipline Tour! Glide above the treetops and see the rainforest like never before. Book today!', noSpeak: true });

const RP7 = 'Rainforests cover only a small part of Earth\'s land, yet they are home to about half of the world\'s plant and animal species. Many foods we enjoy, such as bananas, coffee and chocolate, come from plants that were first found in tropical forests. Rainforests also store huge amounts of carbon, which helps to slow climate change. Sadly, large areas are cleared every year for farming and logging.';
L('e7-summary', 'english', 7, 'Summarising', 'AC v9 Year 7 English: Literacy (summarising main ideas)', [
  { t: 'A <b>summary</b> gives the main points of a text in a few sentences, in your own words.', vis: big('📄 ➜ 📝') },
  { t: 'Step 1: Find the <b>key point</b> of each sentence or paragraph.', vis: big('🔑🔑🔑') },
  { t: 'Step 2: Leave out <b>examples</b>, repeated ideas and small details.', vis: big('✂️ examples') },
  { t: 'Step 3: Join the key points into one or two clear sentences. Check that nothing important is missing.', vis: big('🔑 + 🔑 = 📝') },
], [T('Which is the best summary?', ['Koalas sleep most of the day to save energy, because their gum-leaf diet gives them little.', 'Koalas sleep.', 'Gum leaves are leaves.', 'Koalas live in trees and eat leaves and are grey.'], 'Which one has the key point AND the reason, without extra detail?', 'It gives the key point (koalas sleep a lot) and the reason (their diet gives little energy).', { psg: 'Koalas sleep for up to 20 hours a day. Their diet of gum leaves gives them very little energy, so resting helps them save it.', noSpeak: true }),
    T('When you summarise, what should you usually leave out?', ['small details and examples', 'the main idea', 'the key points', 'the topic'], 'A summary is short.', 'A summary keeps the main ideas and leaves out small details and examples.')], { zone: 'rainforest' });
Q('english', 7, 'e7-summary', 'Which is the best summary of this text?', ['Rainforests are small in area but very important for living things, food and climate, and they are under threat.', 'Bananas, coffee and chocolate come from plants.', 'Rainforests store carbon.', 'Some areas of rainforest are cleared for farming every year, which is sad.'], 'Which answer includes all the key points, but no examples?', 'It covers every key point: their importance for species, food and climate, and the threat of clearing.', { psg: RP7, noSpeak: true });
Q('english', 7, 'e7-summary', 'Which detail could be left out of a short summary?', ['the examples of bananas, coffee and chocolate', 'that rainforests are home to many species', 'that rainforests help slow climate change', 'that rainforests are being cleared'], 'Summaries skip examples.', 'The list of foods is an example. The other three are key points.', { psg: RP7, noSpeak: true });

/* ======================= MISSION CONTROL: DIGITAL TECHNOLOGIES ======================= */
L('d3-io', 'digital', 3, 'Inputs and outputs', 'AC v9 Year 3 Digital Technologies: Knowledge and understanding (digital systems, inputs and outputs)', [
  { t: 'A <b>digital system</b> is a device like a computer, tablet or games console. It takes <b>input</b>, processes it, and gives <b>output</b>.', vis: big('⌨️ ➜ 💻 ➜ 🖥️') },
  { t: '<b>Input</b> devices send information in: keyboard, mouse, microphone, camera, touchscreen.', vis: big('⌨️ 🖱️ 🎤 📷') },
  { t: '<b>Output</b> devices send information out: screen, speaker, printer, headphones.', vis: big('🖥️ 🔊 🖨️ 🎧') },
  { t: 'An iPad touchscreen does <b>both</b>: you tap it (input) and it shows pictures (output).', vis: big('📱 = input + output') },
], [T('Is a keyboard an input or an output device?', ['input', 'output', 'both', 'neither'], 'Does it send information in, or show it to you?', 'You type into a keyboard, so it is an input device.'),
    T('Is a printer an input or an output device?', ['output', 'input', 'both', 'neither'], 'What comes out of a printer?', 'A printer puts information out onto paper, so it is an output device.')], { zone: 'mission' });
Q('digital', 3, 'd3-io', 'Which of these is an input device?', ['a microphone', 'a speaker', 'a printer', 'a monitor'], 'Which one sends information into the computer?', 'A microphone sends sound into the computer, so it is an input device.');
Q('digital', 3, 'd3-io', 'Which of these is an output device?', ['a speaker', 'a keyboard', 'a mouse', 'a microphone'], 'Which one gives information to you?', 'A speaker gives out sound, so it is an output device.');
Q('digital', 3, 'd3-io', 'An iPad touchscreen is…', ['both an input and an output device', 'only an input device', 'only an output device', 'not part of a digital system'], 'You tap it AND look at it.', 'You tap it to give input, and it shows you output, so it is both.');
Q('digital', 3, 'd3-io', 'Which of these is a digital system?', ['a tablet', 'a pencil', 'a book', 'a ball'], 'Which one takes input and processes it?', 'A tablet takes input, processes it and gives output, so it is a digital system.');

L('d4-debug', 'digital', 4, 'Debugging', 'AC v9 Year 4 Digital Technologies: Processes and production skills (testing and debugging)', [
  { t: '<b>Debugging</b> means finding and fixing mistakes (bugs) in code.', vis: big('🐞 ➜ 🔧') },
  { t: 'Step 1: <b>Test</b> it. Run the code and watch what happens.', vis: big('▶️ 👀') },
  { t: 'Step 2: <b>Find</b> where it goes wrong. Follow the code one step at a time and compare with what should happen.', vis: blocks([{ t: 'move forward 2' }, { t: 'turn left', c: '#ff5a36' }, { t: 'move forward 1' }], { highlight: 1 }) },
  { t: 'Step 3: <b>Fix</b> it, then test again. Here the robot needed to turn <b>right</b>, not left.', vis: blocks([{ t: 'move forward 2' }, { t: 'turn right', c: '#18a35d' }, { t: 'move forward 1' }]) },
], [T('Debugging means…', ['finding and fixing mistakes in code', 'deleting all the code', 'adding more bugs', 'turning the computer off'], 'Think "de-bug".', 'Debugging means finding and fixing mistakes (bugs) in code.'),
    T('A robot should move forward 2, but the code says "move forward 3". How do you fix it?', ['Change the 3 to a 2.', 'Add another move.', 'Delete the whole program.', 'Turn the robot around.'], 'Make the code match what should happen.', 'Changing 3 to 2 makes the code do what we want.')], { zone: 'mission' });
Q('digital', 4, 'd4-debug', 'A star is 2 squares ahead and then 1 square to the RIGHT. The code is: move forward 2, turn left, move forward 1. What is the bug?', ['It should turn right, not left.', 'It should move forward 3.', 'It needs more stars.', 'There is no bug.'], 'Follow the code step by step. Which way does it turn?', 'The star is to the right, but the code turns left. Changing it to "turn right" fixes the bug.');
Q('digital', 4, 'd4-debug', 'Your code doesn\'t work. What is the best first step?', ['Test it step by step to find where it goes wrong.', 'Give up.', 'Delete everything and start again.', 'Change random lines.'], 'You need to find the bug before you can fix it.', 'Testing step by step shows exactly where the code goes wrong.');
Q('digital', 4, 'd4-debug', 'Code: REPEAT 3 times: move forward 1. The robot needs to move 4 squares. How do you fix it?', ['Change REPEAT 3 to REPEAT 4.', 'Change "move forward 1" to "move back 1".', 'Add a turn.', 'Change REPEAT 3 to REPEAT 2.'], 'How many times does it move now?', 'It only moves 3 times. Repeating 4 times makes it move 4 squares.');
Q('digital', 4, 'd4-debug', 'Why do programmers test their code?', ['to find and fix bugs before others use it', 'to make the code longer', 'to use more electricity', 'because tests are fun to fail'], 'What could happen if nobody tested a game?', 'Testing finds bugs so they can be fixed before people use the program.');

L('d5-pixels', 'digital', 5, 'Pixels and digital images', 'AC v9 Year 5 Digital Technologies: Knowledge and understanding (representing images as data)', [
  { t: 'Digital pictures are made of tiny squares of colour called <b>pixels</b>.', vis: big('🟥🟧🟨<br>🟩🟦🟪') },
  { t: 'A picture 10 pixels wide and 10 pixels high has 10 × 10 = <b>100 pixels</b>.', vis: big('10 × 10 = 100') },
  { t: 'Computers store pixels as <b>numbers</b>. In a black-and-white picture, 1 could mean black and 0 white.', vis: bits('0110', { values: false }) },
  { t: 'More pixels (higher <b>resolution</b>) can show more detail, so photos look sharper.', vis: big('🔍 sharper') },
], [T('Digital images are made of…', ['pixels', 'paint', 'paper', 'pencils'], 'Tiny squares of colour.', 'Digital images are made of tiny squares called pixels.'),
    T('A picture is 5 pixels wide and 4 pixels high. How many pixels is that?', ['20', '9', '1', '54'], 'Width × height.', '5 × 4 = 20 pixels.')], { zone: 'mission' });
Q('digital', 5, 'd5-pixels', 'What is a pixel?', ['one tiny dot of colour in a digital picture', 'a type of camera', 'a computer virus', 'a kind of printer'], 'Pictures are made of lots of them.', 'A pixel is one tiny dot or square of colour in a digital image.');
Q('digital', 5, 'd5-pixels', 'A picture is 10 pixels wide and 10 pixels high. How many pixels does it have?', ['100', '20', '10', '1,000'], 'Width × height.', '10 × 10 = 100 pixels.');
Q('digital', 5, 'd5-pixels', 'In an image code, 1 = black and 0 = white. What does 0110 show?', ['white, black, black, white', 'black, white, white, black', 'all black', 'all white'], 'Read each digit from left to right.', '0 is white, 1 is black: white, black, black, white.');
Q('digital', 5, 'd5-pixels', 'Why does a photo with more pixels usually look sharper?', ['More pixels can show more detail.', 'More pixels make it brighter.', 'More pixels make it smaller.', 'Pixels don\'t affect pictures.'], 'Think about tiny squares showing small details.', 'With more pixels, each one is smaller, so the picture can show finer detail.');

L('d6-safety', 'digital', 6, 'Staying safe online', 'AC v9 Year 6 Digital Technologies: Processes and production skills (privacy and security)', [
  { t: 'A <b>strong password</b> is long and hard to guess. A good trick is a few random words with numbers and symbols: <b>Purple-Wombat-Jumps-42!</b>', vis: big('🔐') },
  { t: 'Never use your name, birthday or "password". Never share your password, except with a parent or carer.', vis: big('❌ password123') },
  { t: 'Keep <b>personal information</b> private: your full name, address, school, phone number and photos of yourself.', vis: big('🏠 📞 🏫 🤫') },
  { t: 'Everything you post leaves a <b>digital footprint</b>. If something online makes you uncomfortable, don\'t reply, and <b>tell a trusted adult</b>.', vis: big('👣 · 🧑‍🤝‍🧑') },
], [T('Should you share your password with friends?', ['No, keep it private (a parent or carer can know it).', 'Yes, with all your friends.', 'Yes, post it online.', 'Only with strangers.'], 'Passwords protect your accounts.', 'Keep passwords private. Only a parent or carer should know them.'),
    T('Which of these is personal information?', ['your home address', 'your favourite colour', 'the weather today', 'the name of a planet'], 'Which one could help a stranger find you?', 'Your home address is personal information and should stay private.')], { zone: 'mission' });
Q('digital', 6, 'd6-safety', 'Which is the strongest password?', ['Purple-Wombat-Jumps-42!', 'password', '123456', 'Sam2015'], 'Long, random and with symbols is best.', 'It is long, uses random words, numbers and symbols, and has nothing personal in it.');
Q('digital', 6, 'd6-safety', 'Which information should you keep private online?', ['your home address', 'your favourite planet', 'the name of a famous book', 'the capital of Australia'], 'What could help a stranger find you?', 'Your home address is personal information and should stay private.');
Q('digital', 6, 'd6-safety', 'Someone you don\'t know messages you asking for a photo of yourself. What should you do?', ['Don\'t reply, and tell a trusted adult.', 'Send the photo.', 'Ask them where they live.', 'Keep it a secret.'], 'Who can help you stay safe?', 'Don\'t reply, and tell a parent, carer or teacher straight away.');
Q('digital', 6, 'd6-safety', 'What is a digital footprint?', ['the trail of information you leave online', 'a footprint on a computer screen', 'a type of shoe', 'a computer game'], 'Everything you post leaves a trace.', 'Your digital footprint is the record of what you do and post online.');

L('d7-flow', 'digital', 7, 'Flowcharts', 'AC v9 Year 7 Digital Technologies: Processes and production skills (designing algorithms with flowcharts and pseudocode)', [
  { t: 'A <b>flowchart</b> is a diagram of an algorithm. Arrows show the order of steps.', vis: big('⬭ ➜ ▭ ➜ ◇') },
  { t: 'An <b>oval</b> shows Start or End. A <b>rectangle</b> shows a process (an action, like "add 1 to score").', vis: table([['Shape', 'Meaning'], ['oval', 'start or end'], ['rectangle', 'process (action)'], ['diamond', 'decision'], ['parallelogram', 'input or output']]) },
  { t: 'A <b>diamond</b> shows a decision. It asks a yes-or-no question and has two exits.', vis: blocks([{ t: 'Is fuel > 50%?', c: '#e0a400' }, { t: 'Yes → Launch', indent: 1, c: '#18a35d' }, { t: 'No → Refuel', indent: 1, c: '#ff5a36' }]) },
  { t: '<b>Pseudocode</b> writes the same steps in plain, code-like words: IF fuel > 50 THEN launch ELSE refuel.', vis: big('IF … THEN … ELSE') },
], [T('A diamond in a flowchart usually has how many exits?', ['two (yes and no)', 'one', 'four', 'none'], 'It asks a yes-or-no question.', 'A decision has two exits: yes and no.'),
    T('Pseudocode is…', ['code-like steps written in plain language', 'a real programming language', 'a secret code', 'a type of flowchart shape'], '"Pseudo" means not quite real.', 'Pseudocode describes an algorithm in plain, code-like language.')], { zone: 'mission' });
Q('digital', 7, 'd7-flow', 'In a flowchart, which shape shows a decision?', ['a diamond', 'an oval', 'a rectangle', 'a circle'], 'It asks a yes-or-no question.', 'Decisions are shown with a diamond.');
Q('digital', 7, 'd7-flow', 'In a flowchart, which shape shows Start or End?', ['an oval', 'a diamond', 'a rectangle', 'a triangle'], 'It is round at the ends.', 'Start and End are shown with an oval (a rounded shape).');
Q('digital', 7, 'd7-flow', 'A flowchart asks "Is fuel > 50%?" Yes → Launch. No → Refuel. The fuel is 40%. What happens?', ['Refuel', 'Launch', 'Both', 'Nothing'], 'Is 40 more than 50?', '40% is not more than 50%, so the answer is No, and the flowchart says Refuel.');
Q('digital', 7, 'd7-flow', 'What does a rectangle (process box) show in a flowchart?', ['an action or step, like "add 1 to score"', 'a yes-or-no question', 'the start of the program', 'an arrow'], 'It is where something gets done.', 'A rectangle shows a process: an action the algorithm carries out.');

/* ======================= MISSION CONTROL: LANGUAGE (space and colours) ======================= */
const SPACE = {
  fr: { sun: 'le soleil', moon: 'la lune', star: "l'étoile", red: 'rouge', green: 'vert', yellow: 'jaune' },
  es: { sun: 'el sol', moon: 'la luna', star: 'la estrella', red: 'rojo', green: 'verde', yellow: 'amarillo' },
  de: { sun: 'die Sonne', moon: 'der Mond', star: 'der Stern', red: 'rot', green: 'grün', yellow: 'gelb' },
  zh: { sun: '太阳|tàiyáng', moon: '月亮|yuèliang', star: '星星|xīngxing', red: '红色|hóngsè', green: '绿色|lǜsè', yellow: '黄色|huángsè' },
  ja: { sun: 'たいよう|taiyō', moon: 'つき|tsuki', star: 'ほし|hoshi', red: 'あか|aka', green: 'みどり|midori', yellow: 'きいろ|kiiro' },
};
for (const [lc, D] of Object.entries(SPACE)) {
  const name = LANGDATA[lc].name, w = k => W(lc, D[k]); const extra = LANGDATA[lc].flag ? { flag: LANGDATA[lc].flag } : {};
  L(`l-${lc}-3`, 'language', 0, `${name}: space and colours`, `AC v9 Languages (${name}): Foundation to Year 6 sequence, communicating`, [
    { t: `Space words: sun = ${w('sun')}, moon = ${w('moon')}, star = ${w('star')}.`, vis: big('☀️ 🌙 ⭐') },
    { t: `Colours: red = ${w('red')}, green = ${w('green')}, yellow = ${w('yellow')}.`, vis: big('🔴 🟢 🟡') },
    { t: 'Point at things around you and name them: the sun, a star sticker, a red rocket! Say each word out loud.', vis: big('👉 🗣️') },
  ], [T(`What does ${w('sun')} mean?`, ['the sun', 'the moon', 'a star', 'red'], 'Look at the first space word.', `${w('sun')} means the sun.`, { lang: lc }),
      T('How do you say "green"?', [w('green'), w('red'), w('yellow'), w('star')], 'Look at the colours card.', `Green is ${w('green')}.`, { lang: lc })], { lang: lc, shared: true, zone: 'mission', ...extra });
  const LQ = (q, o, hint, why) => Q('language', 0, `l-${lc}-3`, q, o, hint, why, { lang: lc, ...extra });
  LQ(`What does ${w('moon')} mean?`, ['the moon', 'the sun', 'a star', 'yellow'], 'It shines at night.', `${w('moon')} means the moon.`);
  LQ(`How do you say "star" in ${name}?`, [w('star'), w('sun'), w('moon'), w('red')], 'Look at the first lesson card.', `Star is ${w('star')}.`);
  LQ(`What colour is ${w('red')}?`, ['red', 'green', 'yellow', 'blue'], 'It is the colour of a rocket in the lesson.', `${w('red')} means red.`);
  LQ(`How do you say "yellow" in ${name}?`, [w('yellow'), w('green'), w('red'), w('sun')], 'The colour of the Sun in pictures.', `Yellow is ${w('yellow')}.`);
}
