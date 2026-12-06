// The worlds beyond Mars, described as data (no Three.js here, so the content tools can read it too).
// Earth, the Moon and Mars keep their own hand-built scenes; every world listed in WORLDS uses this config.
// Facts are checked against NASA / ESA fact sheets. Anything uncertain is worded "about" or kept out.
/** The order you travel in: each world opens once the one before it is fully lit. Difficulty rises along it. */
export const ORDER = ['earth', 'moon', 'mars', 'venus', 'mercury', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];

// Zone modes (how you travel from stop to stop in a zone):
//   walk = joystick walk · ride = drive a vehicle · hop = jump up rising ledges · fly = fly between pads · zip = zipline between pylons
// Stop props: flag, ledge, floatpad, lander, panel, pylon, crystal, geyser, dish, sample
export const WORLDS = {
  venus: {
    name: 'Venus', the: 'Venus', emoji: '🟡', base: 'Cloud Base', gravity: 0.9,
    hubTip: 'Welcome to Cloud Base, floating high in the clouds of Venus! Down on the surface it is hotter than a pizza oven, so your suit has super heat shields. Follow the yellow arrow to your first Venus beacon.',
    // the surface: dim orange light through thick cloud
    env: { sky: ['#c27a34', '#f0b45e'], fog: ['#e2a258', 22, 95], light: { sky: 0xffd8a0, ground: 0x6a3a1a, hemi: 1.0, key: 1.3, keyColor: 0xffd09a, rim: 0.4 },
      G: { far: '#9c5f34', plain: '#b8743e', rim: '#8a5230', floor: '#a7683a', speck: '#8a4f2a', speck2: '#d8a06a', peb: ['#6e4a36', '#5a3e30', '#7f5640'] },
      sky3d: [{ kind: 'haze', col: 0xffe0a0, at: [30, 60, -150], size: 70 }], extras: ['volcano'] },
    // Cloud Base and the cloud zone: bright yellow-white cloud tops
    hubEnv: { sky: ['#f3c86a', '#fff1c8'], fog: ['#fbe6b0', 45, 150], light: { sky: 0xfff4d8, ground: 0xc9a060, hemi: 1.1, key: 1.5, keyColor: 0xfff0d0, rim: 0.5 },
      G: { far: '#fff0c4', plain: '#d9dde8', rim: '#c4c9d8', floor: '#cfd3e0', speck: '#b9bed0', speck2: '#f4f6ff', peb: ['#b9bed0', '#a9aec2', '#c9cede'] },
      deck: true, sky3d: [{ kind: 'haze', col: 0xfff6d0, at: [-40, 70, -140], size: 60 }], extras: ['cloudsea'] },
    zones: [
      { id: 'clouds', name: 'Cloud Hopper', e: '☁️', col: '#ffc22e', mode: 'fly', prop: 'floatpad', craft: 'fan', env: 'hubEnv', thing: 'cloud pad', verb: 'Start flying', where: 'cloud pad' },
      { id: 'lavaride', name: 'Lava Plains Rover', e: '🔥', col: '#ff5a36', mode: 'ride', prop: 'flag', vehicle: 'rover', thing: 'marker flag', verb: 'Start driving', where: 'marker flag' },
      { id: 'maat', name: 'Maat Mons Climb', e: '🌋', col: '#e0623a', mode: 'hop', prop: 'ledge', thing: 'ledge', verb: 'Start climbing', where: 'ledge', extras: ['bigvolcano'] },
      { id: 'venera', name: 'Lander Trail', e: '🛰️', col: '#8a4dff', mode: 'walk', prop: 'lander', thing: 'lander', verb: 'Start exploring', where: 'lander' },
    ],
    free: { name: 'Volcano Plains Race', mode: 'race', goal: 'Drive the heat-proof rover through all 14 gates, in order, as fast as you can!', emoji: '🌋', g: 14.4, jump: 7, speed: 11, vehicle: 'rover', gates: 14 },
    skin: ['sunset', 'Sunset', '#f08a24', 'Finish the Volcano Plains Race on Venus'],
    card: 'The hottest planet, wrapped in thick clouds. It spins the opposite way to most planets.',
    flightTo: [
      { at: 0.12, t: 'Venus is the closest planet to Earth. At its nearest it is about 38 million km away.' },
      { at: 0.35, t: 'Venus is about the same size as Earth, so it is sometimes called Earth\'s twin. It is a very unfriendly twin!' },
      { at: 0.6, t: 'Venus is often the brightest thing in the night sky after the Moon. People call it the morning star or the evening star.' },
      { at: 0.82, t: 'The thick clouds of Venus are made of droplets of sulfuric acid. They reflect lots of sunlight, which is why Venus shines so brightly.' },
    ],
    info: [
      'Venus is the second planet from the Sun and the hottest planet in the solar system. Its surface is about 465 °C, hot enough to melt lead.',
      'Venus is hotter than Mercury, even though Mercury is closer to the Sun. Its thick carbon dioxide air traps the heat, like a giant greenhouse.',
      'The air pressure on the surface of Venus is about 90 times the pressure on Earth, like being about 900 metres deep in the ocean.',
      'Venus spins backwards compared with most planets, so there the Sun rises in the west and sets in the east.',
      'Venus spins very slowly. One spin takes about 243 Earth days, which is longer than its year of about 225 Earth days.',
      'Venus has no moons.',
    ],
    dome: [
      ['🛰️', 'In 1970 the Soviet Union\'s Venera 7 became the first spacecraft to send back information from the surface of another planet. It lasted only about 23 minutes before the heat and pressure stopped it.'],
      ['📡', 'Thick clouds hide the ground, so the Magellan spacecraft (1990 to 1994) used radar to map almost all of the surface of Venus.'],
      ['☁️', 'About 50 km above the surface, the temperature and air pressure on Venus are a lot like Earth\'s. Some scientists have imagined floating cloud cities there, like Cloud Base.'],
      ['🌋', 'Venus has more volcanoes than any other planet. Maat Mons is its tallest, about 8 km high.'],
    ],
    beliefs: [
      ['💫', 'The ancient Greeks thought the morning star and the evening star were two different stars. They called them Phosphorus and Hesperus. Later they realised both were the planet Venus.'],
      ['🌴', 'Before spacecraft visited, some people imagined that under the clouds Venus was a warm, swampy jungle with dinosaurs. Spacecraft showed it is a scorching, dry desert.'],
      ['🗓️', 'The ancient Maya of Central America tracked Venus very carefully and used its cycle of about 584 days in their calendars.'],
    ],
  },
  mercury: {
    name: 'Mercury', the: 'Mercury', emoji: '⚫', base: 'Mercury Base', gravity: 0.38,
    hubTip: 'Welcome to Mercury Base! The Sun looks huge from here. Mercury has almost no air, so the sky is black even in the daytime. Follow the yellow arrow to your first Mercury beacon.',
    env: { space: true, light: { sky: 0xfff4e0, ground: 0x3a3630, hemi: 0.8, key: 2.2, keyColor: 0xffffff, rim: 0.8, rimColor: 0xffe0b0 },
      G: { far: '#857f76', plain: '#9b948a', rim: '#7c766d', floor: '#8a847b', speck: '#7a746b', speck2: '#bdb6aa', peb: ['#7c766d', '#6e6860', '#a59e93'] },
      craters: true, sky3d: [{ kind: 'sun', at: [60, 40, -160], size: 22 }] },
    zones: [
      { id: 'solar', name: 'Solar Farm', e: '☀️', col: '#ffc22e', mode: 'walk', prop: 'panel', thing: 'solar panel', verb: 'Start the shift', where: 'solar panel' },
      { id: 'rimrover', name: 'Crater Rim Rover', e: '🏎️', col: '#2b5cff', mode: 'ride', prop: 'flag', vehicle: 'buggy', thing: 'rim flag', verb: 'Start driving', where: 'rim flag' },
      { id: 'scarp', name: 'Great Cliff Climb', e: '🧗', col: '#ff5a36', mode: 'hop', prop: 'ledge', thing: 'ledge', verb: 'Start climbing', where: 'ledge' },
      { id: 'icecrater', name: 'Ice Crater Zipline', e: '🧊', col: '#5ec8ff', mode: 'zip', prop: 'pylon', thing: 'pylon', verb: 'Start zipping', where: 'pylon', extras: ['shadowice'] },
    ],
    free: { name: 'Sunrise Coin Dash', mode: 'collect', goal: 'Drive and jump to collect all 20 coins before the long Mercury sunrise!', emoji: '🌅', g: 6.1, jump: 5, speed: 10, vehicle: 'buggy' },
    skin: ['quicksilver', 'Quicksilver', '#b8bcc6', 'Finish the Sunrise Coin Dash on Mercury'],
    card: 'The smallest planet and the closest to the Sun. A year there lasts only about 88 Earth days.',
    flightTo: [
      { at: 0.12, t: 'Mercury is the closest planet to the Sun and the fastest. It zooms around the Sun in about 88 Earth days.' },
      { at: 0.35, t: 'Mercury is only a little bigger than our Moon.' },
      { at: 0.6, t: 'Mercury has almost no air to hold in heat, so its days are scorching and its nights are freezing.' },
      { at: 0.82, t: 'The MESSENGER spacecraft orbited Mercury from 2011 to 2015 and mapped the whole planet.' },
    ],
    info: [
      'Mercury is the smallest planet and the closest to the Sun.',
      'In the daytime, Mercury\'s surface can reach about 430 °C. At night it can drop to about −180 °C.',
      'A year on Mercury is about 88 Earth days. From sunrise to the next sunrise takes about 176 Earth days, so one Mercury day lasts two Mercury years!',
      'Gravity on Mercury is about 38% of Earth\'s, about the same as on Mars.',
      'Even this close to the Sun, there is ice hiding in deep craters near Mercury\'s poles, where sunlight never reaches.',
      'Mercury has no moons.',
    ],
    dome: [
      ['🗺️', 'The MESSENGER spacecraft orbited Mercury from 2011 to 2015 and mapped the whole planet.'],
      ['🛰️', 'BepiColombo, a mission from Europe and Japan, launched in 2018 to study Mercury.'],
      ['🧗', 'Mercury has giant cliffs called scarps, some hundreds of kilometres long. They formed as the planet\'s inside cooled and Mercury shrank a little, wrinkling the surface.'],
      ['🌞', 'From Mercury, the Sun looks about two to three times wider than it does from Earth.'],
    ],
    beliefs: [
      ['🪽', 'The Romans named the planet after Mercury, the speedy messenger of the gods, because it moves so quickly across the sky.'],
      ['🔭', 'For a long time astronomers thought Mercury always kept the same face towards the Sun. In 1965, radar measurements showed it really spins three times for every two trips around the Sun.'],
    ],
  },
  jupiter: {
    name: 'Jupiter', the: 'Jupiter', emoji: '🟠', base: 'Europa Base', gravity: 0.13,
    hubTip: 'Welcome to Europa Base, on one of Jupiter\'s icy moons! Nobody can stand on Jupiter itself, because it is a giant ball of gas. Look up: that huge striped planet is Jupiter. Follow the yellow arrow to your first beacon.',
    // Europa: almost no air, so a black sky; Jupiter fills part of it. White and cream ice with reddish-brown cracks.
    env: { space: true, light: { sky: 0xf4f0ff, ground: 0x6a6a78, hemi: 1.1, key: 1.9, keyColor: 0xfff4e6, rim: 0.9, rimColor: 0xffd8a8 },
      G: { far: '#e4e8f0', plain: '#f6f3ec', rim: '#c9c2b4', floor: '#d4cfc4', speck: '#b78a6a', speck2: '#ffffff', peb: ['#cfd6e2', '#b9c4d4', '#e4e9f0'] },
      sky3d: [{ kind: 'planet', name: 'jupiter', at: [-35, 16, -150], size: 36 }, { kind: 'sun', at: [80, 60, -180], size: 6 }], extras: ['lineae'] },
    zones: [
      { id: 'geyser', name: 'Geyser Field', e: '⛲', col: '#5ec8ff', mode: 'walk', prop: 'geyser', thing: 'ice vent', verb: 'Start exploring', where: 'ice vent' },
      { id: 'lineae', name: 'Crack Canyon Drive', e: '🏎️', col: '#c2563a', mode: 'ride', prop: 'flag', vehicle: 'buggy', thing: 'crack flag', verb: 'Start driving', where: 'crack flag' },
      { id: 'jetsled', name: 'Jet Sled Run', e: '🚀', col: '#8a4dff', mode: 'fly', prop: 'tower', craft: 'jet', thing: 'ice tower pad', verb: 'Start flying', where: 'ice tower pad' },
      { id: 'iceridge', name: 'Ice Ridge Climb', e: '🧊', col: '#2b5cff', mode: 'hop', prop: 'ledge', thing: 'ledge', verb: 'Start climbing', where: 'ice ledge' },
    ],
    free: { name: 'Europa Drone Chase', mode: 'targets', goal: 'Fly the jet sled and tag all 12 moving practice drones with FIRE!', emoji: '🚀', g: 3, jump: 4, speed: 9, vehicle: 'jet', fly: true, top: 11 },
    skin: ['europa', 'Europa Ice', '#cfe6f5', 'Finish the Europa Drone Chase'],
    card: 'The biggest planet, a giant ball of gas with a storm bigger than Earth. Its moon Europa hides an ocean under the ice.',
    flightTo: [
      { at: 0.12, t: 'Jupiter is the biggest planet. More than 1,000 Earths could fit inside it.' },
      { at: 0.35, t: 'On the way you cross the asteroid belt, between Mars and Jupiter. The asteroids are very spread out, so spacecraft fly through safely.' },
      { at: 0.6, t: 'Jupiter spins faster than any other planet. A day there lasts only about 10 hours.' },
      { at: 0.82, t: 'Jupiter has no solid ground to land on, so your base is on Europa, one of its moons.' },
    ],
    info: [
      'Jupiter is the fifth planet from the Sun and the biggest planet in the solar system. It is about 11 times wider than Earth.',
      'Jupiter is a gas giant. It is made mostly of hydrogen and helium, and has no solid surface to stand on.',
      'The Great Red Spot is a giant storm on Jupiter that is wider than Earth. People have watched it for more than 150 years.',
      'A day on Jupiter is about 10 hours. A year is about 12 Earth years.',
      'Jupiter has dozens of moons. The four biggest, Io, Europa, Ganymede and Callisto, were discovered by Galileo in 1610.',
      'Europa is a little smaller than our Moon. Under its icy shell is a deep salty ocean that may hold more water than all of Earth\'s oceans.',
    ],
    dome: [
      ['🛰️', 'NASA\'s Juno spacecraft arrived at Jupiter in 2016 to study its clouds, storms and what is deep inside.'],
      ['🧊', 'NASA\'s Europa Clipper launched in 2024 to study Europa and its hidden ocean. It is due to reach Jupiter in 2030.'],
      ['🌋', 'Io, another of Jupiter\'s moons, is the most volcanic place in the solar system.'],
      ['🌕', 'Ganymede is the biggest moon in the solar system. It is even wider than the planet Mercury.'],
      ['☄️', 'In 1994, pieces of Comet Shoemaker-Levy 9 crashed into Jupiter. It was the first time people watched two objects in the solar system collide.'],
    ],
    beliefs: [
      ['⚡', 'The Romans named Jupiter after the king of their gods, because it is one of the brightest planets in the night sky.'],
      ['🔭', 'Many people once believed everything in the sky circled the Earth. When Galileo saw moons circling Jupiter in 1610, it showed that was not true.'],
      ['🧭', 'Ancient Chinese astronomers called Jupiter the "Year Star", because it takes about 12 years to travel all the way around the sky.'],
    ],
  },
  saturn: {
    name: 'Saturn', the: 'Saturn', emoji: '🪐', base: 'Titan Base', gravity: 0.14,
    hubTip: 'Welcome to Titan Base, on Saturn\'s biggest moon! Titan is the only moon with thick air. The orange haze is so thick that you can\'t see Saturn from the ground. Follow the yellow arrow to your first beacon.',
    // Titan: thick orange haze, dim light, dark dunes and methane lakes
    env: { sky: ['#b8762e', '#e8a85a'], fog: ['#c98a44', 18, 85], light: { sky: 0xffd49a, ground: 0x4a2e1a, hemi: 1.05, key: 1.0, keyColor: 0xffc890, rim: 0.35 },
      G: { far: '#7a5432', plain: '#8f6238', rim: '#6e4a2c', floor: '#7d5634', speck: '#5e3e24', speck2: '#c48c56', peb: ['#d9cdb8', '#c9bba2', '#e6dccb'] },
      sky3d: [{ kind: 'haze', col: 0xffd89a, at: [20, 55, -140], size: 80 }], extras: ['dunes'] },
    zones: [
      { id: 'dragonfly', name: 'Dragonfly Flight', e: '🚁', col: '#ffc22e', mode: 'fly', prop: 'tower', thing: 'landing pad', verb: 'Start flying', where: 'landing pad' },
      { id: 'lake', name: 'Methane Lake Zipline', e: '🌊', col: '#2b5cff', mode: 'zip', prop: 'pylon', thing: 'pylon', verb: 'Start zipping', where: 'pylon', extras: ['lake'] },
      { id: 'dunes', name: 'Dune Buggy Run', e: '🏜️', col: '#ff7a2e', mode: 'ride', prop: 'flag', vehicle: 'buggy', thing: 'dune flag', verb: 'Start driving', where: 'dune flag', extras: ['dunes'] },
      { id: 'huygens', name: 'Huygens Trail', e: '🛰️', col: '#8a4dff', mode: 'walk', prop: 'lander', thing: 'probe', verb: 'Start exploring', where: 'probe' },
    ],
    free: { name: 'Titan Ring Jump', mode: 'rings', goal: 'Jump the buggy through all 10 floating rings in order, then drive through the finish arch!', emoji: '🪐', g: 2.2, jump: 3.8, speed: 10, vehicle: 'buggy' },
    skin: ['titan', 'Titan Haze', '#e0a050', 'Finish the Titan Ring Jump'],
    card: 'The planet with the biggest, brightest rings, made of chunks of ice and rock. Its moon Titan has lakes of liquid methane.',
    flightTo: [
      { at: 0.12, t: 'Saturn is the second-biggest planet. Its rings are hundreds of thousands of kilometres wide, but in most places they are less than 1 km thick.' },
      { at: 0.35, t: 'Saturn\'s rings are made of billions of chunks of ice and rock. Some are as small as grains of sand, and some are as big as a house.' },
      { at: 0.6, t: 'Saturn is mostly hydrogen and helium. It is less dense than water, so it would float, if you could find a bathtub big enough!' },
      { at: 0.82, t: 'Saturn has no solid ground, so your base is on Titan, its biggest moon. Titan is bigger than the planet Mercury.' },
    ],
    info: [
      'Saturn is the sixth planet from the Sun and the second-biggest planet. It is a gas giant with no solid surface.',
      'Saturn has the biggest and brightest rings of any planet. They are made of chunks of ice and rock.',
      'A day on Saturn is about 10 and a half hours. A year is about 29 Earth years.',
      'Saturn has more known moons than any other planet, well over 200.',
      'Titan is Saturn\'s biggest moon. It has thick air, mostly nitrogen, and lakes and seas of liquid methane.',
      'Titan is very cold, about −180 °C, so methane, which is a gas on Earth, is a liquid there.',
    ],
    dome: [
      ['🛰️', 'The Cassini spacecraft orbited Saturn from 2004 to 2017. At the end of its mission it dived into Saturn on purpose.'],
      ['🪂', 'In 2005 the Huygens probe parachuted down to Titan. It is the furthest landing ever made by a spacecraft.'],
      ['🚁', 'NASA\'s Dragonfly mission plans to send a flying drone to Titan. It is due to launch in 2028.'],
      ['⛲', 'Saturn\'s small moon Enceladus shoots jets of icy water out into space from cracks near its south pole.'],
    ],
    beliefs: [
      ['👂', 'When Galileo first saw Saturn through his small telescope in 1610, he thought the rings were two big moons, like ears on each side of the planet.'],
      ['🔭', 'In 1655 Christiaan Huygens discovered Titan. A few years later he worked out that Saturn is surrounded by a thin, flat ring.'],
      ['🌾', 'The Romans named Saturn after their god of farming and harvests. Saturday is named after Saturn too.'],
    ],
  },
  uranus: {
    name: 'Uranus', the: 'Uranus', emoji: '🩵', base: 'Miranda Base', gravity: 0.01,
    hubTip: 'Welcome to Miranda Base, on one of Uranus\'s moons! Miranda has the tallest cliff known in the solar system. Gravity here is so weak that you could jump very high. Follow the yellow arrow to your first beacon.',
    // Miranda: no air, black sky, Uranus a pale blue-green ball; a patchwork of grey and white ice
    env: { space: true, light: { sky: 0xe8f4ff, ground: 0x4a5058, hemi: 1.0, key: 1.7, keyColor: 0xf0f8ff, rim: 0.9, rimColor: 0xa8f0f0 },
      G: { far: '#c9ced6', plain: '#d6dbe2', rim: '#a9b0ba', floor: '#bcc3cc', speck: '#8a929e', speck2: '#f4f8fc', peb: ['#9aa2ae', '#b8c0ca', '#e2e8ee'] },
      craters: true, sky3d: [{ kind: 'planet', name: 'uranus', at: [-35, 18, -150], size: 30 }, { kind: 'sun', at: [80, 55, -190], size: 3 }] },
    zones: [
      { id: 'verona', name: 'Verona Cliff Climb', e: '🧗', col: '#5ec8ff', mode: 'hop', prop: 'ledge', thing: 'ledge', verb: 'Start climbing', where: 'cliff ledge', extras: ['bigcliff'] },
      { id: 'crystals', name: 'Crystal Field', e: '💎', col: '#8a4dff', mode: 'walk', prop: 'crystal', thing: 'crystal', verb: 'Start exploring', where: 'crystal' },
      { id: 'icerover', name: 'Ice Rover Loop', e: '🏎️', col: '#2b5cff', mode: 'ride', prop: 'flag', vehicle: 'buggy', thing: 'loop flag', verb: 'Start driving', where: 'loop flag' },
      { id: 'skyview', name: 'Uranus View Jet Run', e: '🚀', col: '#18a35d', mode: 'fly', prop: 'tower', craft: 'jet', thing: 'ice tower pad', verb: 'Start flying', where: 'ice tower pad' },
    ],
    free: { name: 'Miranda Canyon Race', mode: 'race', goal: 'Drive the buggy through all 14 gates, in order, as fast as you can! Low gravity means big bounces.', emoji: '🏁', g: 3, jump: 4, speed: 11, vehicle: 'buggy', gates: 14 },
    skin: ['miranda', 'Miranda Teal', '#7fd8d8', 'Finish the Miranda Canyon Race'],
    card: 'The tilted ice giant. Uranus spins on its side, so each pole gets about 42 years of sunlight, then 42 years of darkness.',
    flightTo: [
      { at: 0.12, t: 'Uranus is an ice giant. Under its clouds it is mostly water, methane and ammonia ices around a rocky centre.' },
      { at: 0.35, t: 'Uranus is tipped right over on its side. Scientists think a giant crash long ago may have knocked it over.' },
      { at: 0.6, t: 'Methane gas in Uranus\'s air soaks up red light, which is why the planet looks blue-green.' },
      { at: 0.82, t: 'Only one spacecraft has ever visited Uranus: Voyager 2, which flew past in 1986.' },
    ],
    info: [
      'Uranus is the seventh planet from the Sun. It is an ice giant, about four times wider than Earth.',
      'Uranus spins on its side. Its poles take turns pointing at the Sun, so each one gets about 42 years of daylight and then 42 years of darkness.',
      'A year on Uranus is about 84 Earth years. A day is about 17 hours.',
      'Uranus has the coldest air of any planet, down to about −224 °C.',
      'Uranus has 13 known rings and more than two dozen moons, named after characters from plays and poems by William Shakespeare and Alexander Pope.',
      'Miranda, home of your base, has a cliff called Verona Rupes that may be about 20 km tall, the tallest known cliff in the solar system.',
    ],
    dome: [
      ['🔭', 'In 1781 William Herschel spotted Uranus with a telescope from his garden in England. It was the first planet discovered with a telescope.'],
      ['🛰️', 'Voyager 2 flew past Uranus in January 1986. It is still the only spacecraft to have visited.'],
      ['🧩', 'Miranda looks like a patchwork, with grooves, cliffs and smooth patches all jumbled together. Scientists are still working out how it formed.'],
      ['💍', 'Uranus\'s rings were discovered in 1977, when astronomers watched a star blink on and off as the rings passed in front of it.'],
    ],
    beliefs: [
      ['👑', 'Herschel wanted to name the new planet "Georgium Sidus" (George\'s Star) after King George III. Astronomers in other countries chose Uranus, after the Greek god of the sky.'],
      ['🌠', 'Uranus is just bright enough to see without a telescope on a very dark night. Earlier astronomers, such as John Flamsteed in 1690, wrote it down in their star charts, thinking it was a star.'],
    ],
  },
  neptune: {
    name: 'Neptune', the: 'Neptune', emoji: '🔵', base: 'Triton Base', gravity: 0.08,
    hubTip: 'Welcome to Triton Base, on Neptune\'s biggest moon! Triton is one of the coldest places ever measured, and it has geysers that shoot out nitrogen. Follow the yellow arrow to your first beacon.',
    // Triton: no real air (only a wisp), black sky, deep-blue Neptune; pinkish and white nitrogen frost, "cantaloupe" ground
    env: { space: true, light: { sky: 0xf4eef8, ground: 0x4a4048, hemi: 1.0, key: 1.6, keyColor: 0xfff4f4, rim: 0.9, rimColor: 0x8aa8ff },
      G: { far: '#e6d8dc', plain: '#efe2e4', rim: '#cdb8bc', floor: '#dccbce', speck: '#a48a8e', speck2: '#ffffff', peb: ['#c9b8bc', '#e8dcdf', '#b4a2a6'] },
      sky3d: [{ kind: 'planet', name: 'neptune', at: [-35, 18, -150], size: 32 }, { kind: 'sun', at: [80, 55, -190], size: 2 }] },
    zones: [
      { id: 'plumes', name: 'Geyser Plains', e: '⛲', col: '#5ec8ff', mode: 'walk', prop: 'geyser', thing: 'nitrogen geyser', verb: 'Start exploring', where: 'geyser' },
      { id: 'cantaloupe', name: 'Cantaloupe Drive', e: '🍈', col: '#ff7a2e', mode: 'ride', prop: 'flag', vehicle: 'rover', thing: 'trail flag', verb: 'Start driving', where: 'trail flag', extras: ['cantaloupe'] },
      { id: 'frostzip', name: 'Frost Zipline', e: '🧊', col: '#2b5cff', mode: 'zip', prop: 'pylon', thing: 'pylon', verb: 'Start zipping', where: 'pylon' },
      { id: 'polarcap', name: 'Polar Cap Climb', e: '🏔️', col: '#ff7ab6', mode: 'hop', prop: 'ledge', thing: 'ledge', verb: 'Start climbing', where: 'ice ledge' },
    ],
    free: { name: 'Triton Frost Coin Dash', mode: 'collect', goal: 'Drive and jump to collect all 20 coins across the frosty plains of Triton!', emoji: '❄️', g: 4, jump: 4.6, speed: 10, vehicle: 'rover' },
    skin: ['triton', 'Triton Pink', '#f0b8c8', 'Finish the Triton Frost Coin Dash'],
    card: 'The farthest planet from the Sun, a deep-blue ice giant with the fastest winds in the solar system.',
    flightTo: [
      { at: 0.12, t: 'Neptune is the farthest planet from the Sun, about 30 times further away than Earth is.' },
      { at: 0.35, t: 'Neptune was found in 1846 using maths. Astronomers noticed Uranus being tugged by something unseen, worked out where it should be, and found it.' },
      { at: 0.6, t: 'Neptune has the fastest winds in the solar system, faster than 2,000 km/h.' },
      { at: 0.82, t: 'Your base is on Triton, Neptune\'s biggest moon. Triton orbits Neptune backwards, the opposite way to Neptune\'s spin.' },
    ],
    info: [
      'Neptune is the eighth and farthest planet from the Sun. Like Uranus, it is an ice giant.',
      'A year on Neptune is about 165 Earth years. It finished its first full orbit since being discovered in 2011.',
      'A day on Neptune is about 16 hours.',
      'Neptune has the strongest winds of any planet, faster than 2,000 km/h.',
      'Triton is Neptune\'s biggest moon. It goes around Neptune backwards and was probably captured from the Kuiper Belt, where Pluto lives.',
      'Triton\'s surface is about −235 °C, one of the coldest places ever measured in the solar system.',
    ],
    dome: [
      ['🧮', 'Urbain Le Verrier used maths to predict where Neptune should be. In 1846 Johann Galle pointed a telescope there and found it on his first night of searching.'],
      ['🛰️', 'Voyager 2 flew past Neptune in 1989. It is the only spacecraft to have visited, and it found a huge storm called the Great Dark Spot.'],
      ['⛲', 'Voyager 2 saw dark plumes rising about 8 km above Triton. They are thought to be geysers of nitrogen gas and dust.'],
      ['🍈', 'Part of Triton is covered in dimpled ground that looks like the skin of a cantaloupe (rockmelon), so scientists call it "cantaloupe terrain".'],
    ],
    beliefs: [
      ['🔭', 'Galileo saw Neptune through his telescope in 1612 and 1613, but he thought it was a star. It was recognised as a planet more than 230 years later.'],
      ['🔱', 'Neptune is named after the Roman god of the sea, a good match for its deep-blue colour.'],
    ],
  },
  pluto: {
    name: 'Pluto', the: 'Pluto', emoji: '🤍', base: 'Tombaugh Base', gravity: 0.06,
    hubTip: 'Welcome to Tombaugh Base on Pluto, the last stop of your journey! Pluto is a dwarf planet, smaller than our Moon, and the big grey moon in the sky is Charon. Follow the yellow arrow to your first beacon.',
    // Pluto: a very thin atmosphere, so a black sky; tan and reddish-brown ground, a pale heart of nitrogen ice, Charon hanging in the sky
    env: { space: true, light: { sky: 0xfff0e0, ground: 0x5a4636, hemi: 1.05, key: 1.5, keyColor: 0xfff2e4, rim: 0.9, rimColor: 0x9ab8ff },
      G: { far: '#d9c3a6', plain: '#e6d4bc', rim: '#b8987a', floor: '#d6bea0', speck: '#8a5a40', speck2: '#fff6ea', peb: ['#a88466', '#c9b090', '#7a4e38'] },
      craters: true, sky3d: [{ kind: 'planet', name: 'charon', at: [-30, 24, -150], size: 9 }, { kind: 'sun', at: [80, 55, -190], size: 1 }] },
    zones: [
      { id: 'sputnik', name: 'Heart Plains Trek', e: '🤍', col: '#ff7ab6', mode: 'walk', prop: 'flag', thing: 'trail flag', verb: 'Start exploring', where: 'trail flag', extras: ['heartplain'] },
      { id: 'tenzing', name: 'Ice Mountain Climb', e: '⛰️', col: '#5ec8ff', mode: 'hop', prop: 'ledge', thing: 'ledge', verb: 'Start climbing', where: 'ice ledge' },
      { id: 'bladed', name: 'Bladed Ice Drive', e: '❄️', col: '#2b5cff', mode: 'ride', prop: 'flag', vehicle: 'buggy', thing: 'trail flag', verb: 'Start driving', where: 'trail flag', extras: ['blades'] },
      { id: 'charon', name: 'Charon Jet Run', e: '🌑', col: '#9a6bff', mode: 'fly', prop: 'tower', craft: 'jet', thing: 'ice tower', verb: 'Start flying', where: 'tower top' },
    ],
    free: { name: 'Pluto Heart Ring Jump', mode: 'rings', goal: 'Jump the buggy through all 10 floating rings in order, then drive through the finish arch! Pluto\'s gravity is tiny, so you will fly high.', emoji: '🤍', g: 1.6, jump: 3.4, speed: 10, vehicle: 'buggy' },
    skin: ['pluto', 'Pluto Heart', '#f3e3d0', 'Finish the Pluto Heart Ring Jump'],
    card: 'A dwarf planet in the Kuiper Belt, with a giant heart of nitrogen ice and a big moon called Charon.',
    flightTo: [
      { at: 0.12, t: 'Pluto is on average about 40 times further from the Sun than Earth is. Sunlight takes about five and a half hours to get there.' },
      { at: 0.35, t: 'Pluto was found in 1930 by Clyde Tombaugh, a 24-year-old astronomer, who compared photos of the night sky taken days apart.' },
      { at: 0.6, t: 'NASA\'s New Horizons spacecraft flew past Pluto in July 2015, after a journey of more than nine years.' },
      { at: 0.82, t: 'Your base is on Pluto itself. Look for Charon, Pluto\'s biggest moon. It is about half as wide as Pluto.' },
    ],
    info: [
      'Pluto is a dwarf planet in the Kuiper Belt, beyond Neptune. It was called the ninth planet from 1930 until 2006.',
      'Pluto is smaller than our Moon, about 2,380 km across.',
      'A year on Pluto is about 248 Earth years. A day on Pluto is about 6.4 Earth days.',
      'Pluto has five known moons. The biggest, Charon, is about half as wide as Pluto.',
      'Pluto\'s surface is about −230 °C. The left half of its famous heart is a huge plain of frozen nitrogen.',
      'Pluto has a very thin atmosphere with layers of blue haze.',
    ],
    dome: [
      ['🤍', 'Pluto\'s "heart" is called Tombaugh Regio. Its left half, Sputnik Planitia, is a plain of frozen nitrogen about 1,000 km wide, split into giant slowly churning cells.'],
      ['⛰️', 'Pluto has mountains of water ice several kilometres high. Some are named after Tenzing Norgay and Edmund Hillary, the first people to climb Mount Everest.'],
      ['❄️', 'Parts of Pluto are covered in giant blades of ice hundreds of metres tall, lined up in rows like the scales of a snake.'],
      ['🌑', 'Pluto and Charon always face each other. From one side of Pluto, Charon hangs in the same spot in the sky all the time. From the other side, you never see it.'],
    ],
    beliefs: [
      ['🔭', 'In the early 1900s Percival Lowell was sure an unseen "Planet X" lay beyond Neptune. His observatory kept searching, and Clyde Tombaugh found Pluto there in 1930.'],
      ['👧', 'Pluto was named by Venetia Burney, an 11-year-old girl from Oxford in England. She suggested the Roman god of the underworld.'],
      ['🗳️', 'In 2006 astronomers voted to call Pluto a dwarf planet, because it has not cleared its path around the Sun of other icy objects. People still argue about it!'],
    ],
  },
};
/** worlds that are built and can be flown to */
export const READY = Object.keys(WORLDS);

