# Orbit Academy

A space learning adventure for explorers in Years 3 to 7, built for iPad Safari.

**Play:** https://n9m2bgt5sk-max.github.io/orbit-academy/

## What's in this build (Earth complete)

- Profiles and a character creator: a human or seven animals (kangaroo, koala, puppy, kitten, fox, penguin, axolotl) with colours, outfits, hats, eyewear and back items.
- Year level (3 to 7) and a language (French, Spanish, Mandarin, Japanese or German) per explorer.
- Earth hub: walk with an on-screen joystick, follow the yellow guide arrow to the next goal. Hangar shop, Results board, Discovery Dome, launch pad and four zone portals.
- Four Earth zones, each with a Training Bay (learn, then try it together) and 10 questions (3 Maths, 2 English, 2 Science, 1 HASS, 1 Digital Technologies, 1 language):
  - Reef Dive: swim between giant clams.
  - Outback Ranger: drive a quad bike between ranger flags (maps and position, landforms, climate, hazards, Earth and space science).
  - Rainforest Zipline: zip between treetop platforms (multiplication and division, grammar and punctuation, reading comprehension).
  - Mission Control: visit glowing consoles (time and rates, Digital Technologies, language), then put the launch steps in order.
- The rocket launches once all 4 Earth beacons are lit.
- Question engine: hint on the first miss, worked solution on the second, a "Show me the lesson" button, read-aloud (off for reading comprehension), and a similar question later in the zone.
- Field Guide: every finished lesson, searchable by subject.
- Flight to the Moon in its real direction for today's date, with the real Earth–Moon distance on screen, Sun facts, and asteroids to blast.
- Works offline once installed to the Home Screen.

## Privacy

Everything a child does stays on their iPad (browser storage). This repository and website hold only game code and questions: no names, emails, photos or results.

## For grown-ups

- `REVIEW.md`: questions the author was not 100% sure of, for checking.
- `QUESTIONS.md`: every written question with its answer.
- Every question in the game has a "This looks wrong" link. Reports appear in Settings.

## How it's built

Plain HTML, CSS and JavaScript modules with [Three.js](https://threejs.org) (MIT licence). No build step: GitHub Pages serves the files as they are. Fonts: Fredoka and Nunito (SIL Open Font License). All characters, models and art are original and made in code.

Planet positions use NASA JPL's approximate Keplerian elements. The Moon's position uses a shortened series from Jean Meeus, *Astronomical Algorithms*, checked against Wolfram|Alpha.

To update the offline file list after changing files, run `python3 tools/build.py .` (it rewrites `sw.js`).
