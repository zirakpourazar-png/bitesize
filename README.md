# Bitesize

Small free games that run in the browser. No build step, no dependencies: each game is one HTML file. Online games share `shared/room.js`, and party games also share `shared/party.js` and `shared/party.css`. `shared/games.js` is the list of online games shown in every room's menu: add a new one there.

- `index.html`: the home page
- `crown-and-rubble/`: build a castle, then knock down the other one
- `sketchy/`: online drawing game with one faker, 3 to 8 players
- `short-fuse/`: online hot potato with a bomb and 20 tiny tasks, 2 to 8 players
- `sinking-feeling/`: online co-op, shouting orders on a sinking ship, 2 to 8 players
- `sticky-fingers/`: online museum heist with secret moves, 2 to 6 players
- `you-obviously/`: online voting game, who would do it, 3 to 8 players
- `cover-story/`: online spy game, talk to find who doesn't know the place, 3 to 8 players
- `zip-it/`: online team game with banned words and a buzzer, 4 to 10 players; the cards are in `words-en.js` and `words-tr.js`
- `great-minds/`: online word matching in changing pairs, 3 to 9 players
- `fang-club/`: online vampire and villagers game without a narrator, 4 to 10 players
- `wrong-wire/`: online bomb defusing, one phone has the bomb and the others the manual, 2 to 8 players; the modules and the rules are in `modules.js`
- `last-orders/`: online kitchen where everyone has other ingredients and tools, 2 to 8 players
- `going-once/`: online auction with secret bids and one insider, 3 to 8 players
- `guilty/`: online courtroom with silly crimes and evidence, 3 to 9 players; the texts are in `cases.js`
- `hang-on/`: one-thumb swinging with a sloth, 1 player
- `next-please/`: emergency room triage, 1 player; the patients are in `cases.js`, one a line
- `gap-rush/`: one-thumb driving through crossing traffic

## Add a game

1. Put it in its own folder as `index.html`.
2. Add a 1200 x 750 picture to `img/`.
3. Copy one of the cards in the home page's `<main>` and change the link, picture and text. `data-p` says where it shows: `solo`, `multiplayer` or both.

The title font is Bagel Fat One, under the SIL Open Font License (`fonts/OFL.txt`). Sketchy uses Grandstander, under the same license (`fonts/OFL-grandstander.txt`). Short Fuse uses Sigmar One and Rubik, Sinking Feeling uses Bungee and Rubik, Sticky Fingers uses Limelight and Rubik, You, Obviously uses Rammetto One and Rubik, Cover Story uses Saira Stencil One and Rubik, Zip It uses Dela Gothic One and Rubik, Great Minds uses Lalezar and Rubik, Fang Club uses Grenze Gotisch and Rubik, Wrong Wire uses Big Shoulders Stencil and Rubik, Hang On uses Paytone One, Next, Please uses Baloo 2 and Rubik, Guilty! uses Alfa Slab One and Rubik, Going Once uses Abril Fatface and Rubik, Last Orders uses Modak and Rubik, all under the same license.
