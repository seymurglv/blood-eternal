# Blood Eternal

![Porcelain statues burn and burst in a round arena under a great eclipse, while giants look over its walls](picture.jpg)

A shooter in the browser, written in [Blood](https://blood-lang.org/). You stand in the middle of a white arena under a great eclipse, and giants look over its walls. The statues walk in from all sides, and they are full of blood. Break them, walk through what they spill and fire it back.

Every wave is another fight: a swarm, a night, an elder, spears from the sky. The Mother of the Hall comes with the tenth, and whoever beats her may go on. A shot in the head takes the head, and the body falls: every part of it has weight, bends at its joints, tears off where you hit it and breaks when you go on. Four of the seven weapons you have to find, and all of them wear skins that burn, bleed or shine. You grow in might, grace, vigor and thirst, and the statues evolve with you. Ten kills in a row, and it rains blood: every shot is free. Whatever you spill stays where it fell, and the game counts how much of the floor is red.

The arena, the statues, the weapons, 69 sounds and the music are made in Blood when the page opens: no models, textures or recordings are loaded. The game keeps up to 12,000 drops of blood in the air and paints every one that lands. WebGL 2 draws it all.

The page is written in Blood too: input, sound, loading, drawing. The browser hands its functions only to JavaScript, so [bridge.js](web/bridge.js), under a hundred lines, passes them on and knows nothing about the game. The same file starts copies of the program on other cores, and they bake the light and make the sounds together.

| Where | What |
|---|---|
| `game/` | the game, which runs and is tested without a browser: world, statues, blood, light, sounds, music |
| `page/` | the page: `web.blood` speaks to the browser, `gl.blood` draws, `audio.blood` plays, `crew.blood` shares the loading among cores |
| `web/` | the finished site |

## Run

With Blood 0.0.23 and any static server:

```sh
sh scripts/build.sh
python3 -m http.server -d web
```

| Key | |
|---|---|
| `W` `A` `S` `D`, `Space`, `Shift` | move, jump twice, dash |
| Left button | fire |
| Right button or `E` | drink blood from afar; blood under your feet is yours anyway |
| `F` | punch, or shatter a glowing statue |
| `R` | throw a thread of blood at a statue or a wall and fly along it |
| `C` | in the air: come down on them |
| `Q` | raise the tide when it is full |
| `1` to `7` or wheel | Lancet, Ruptor, Comet, Censer, Nail, Rosary, Aureole; the same number again brings back the last one |
| `T` | look the weapon over |
| `X` | change its skin |

MIT. The fonts are Grenze Gotisch and Grenze, under the [Open Font License](web/fonts/OFL.txt).
