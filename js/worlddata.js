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
};
/** worlds that are built and can be flown to */
export const READY = Object.keys(WORLDS);

