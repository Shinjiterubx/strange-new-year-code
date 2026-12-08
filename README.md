<p align="center">
  <img src="docs/img/logo_hu.png" alt="Különös Szilveszter" width="46%">
  &nbsp;
  <img src="docs/img/logo_en.png" alt="Strange New Year" width="46%">
</p>

<p align="center">
  <b>PS1 / Silent Hill-hangulatú szilveszteri horror · egyetlen HTML fájlban</b><br>
  <i>A PS1 / Silent Hill-style New Year's Eve horror game · in a single HTML file</i>
</p>

<p align="center">
  <img alt="Made with Claude" src="https://img.shields.io/badge/vibecoded%20with-Claude%20Opus%205.0-d97757?style=flat-square">
  <img alt="Single HTML file" src="https://img.shields.io/badge/single%20file-index.html-8a2a1a?style=flat-square">
  <img alt="WebGL" src="https://img.shields.io/badge/engine-custom%20WebGL-444?style=flat-square">
  <img alt="Language" src="https://img.shields.io/badge/nyelv%20%2F%20language-magyar-5a4630?style=flat-square">
</p>

<p align="center">
  <a href="#magyar">🇭🇺 Magyar</a> &nbsp;·&nbsp; <a href="#english">🇬🇧 English</a>
</p>

<p align="center">
  <img src="docs/img/gif_n1_walk.gif" alt="Hazaút a ködben / Walking home in the fog" width="80%">
</p>

---

## Magyar

### Miről szól?

**2026. december 30.** A barátaid a parkban maradnak, neked haza kell érned: a szüleid a mamánál alszanak, Bodri és Morzsa egyedül van otthon, és a szomszédok már durrogtatnak. A ködben valaki követ.

A **Különös Szilveszter** egy összefüggő történet két fejezetben: négy egymásra épülő éjszaka, egy szabadon bejárható szilveszteri nap, és egy nyomozós második fejezet. Alacsony felbontású, alacsony felbontású, PS1-es stílusú horrorjáték. Van benne gyalogos menekülés a ködben, szabadon bejárható kétszintes családi ház, FNAF-szerű „túléld a műszakot” éjszaka a számítógép előtt (Discord- és Counter-Strike-szerver-adminkodás közben), és egy éjszakai kert, ahol nem vagy egyedül.

> 🎮 **Claude vibecode projekt.** Az egész játék (motor, grafika, hangok, történet, minijátékok) promptolással készült a **Claude Opus 5.0** segítségével. Nincs külső játékmotor és nincs letöltött asset: a textúrák és a hangok kódból generálódnak. A logót és a jumpscare-képeket a szerző adta.

### A történet

| | Éjszaka | Röviden |
|---|---|---|
| **I.** | **Hazaút** · dec. 30., 19:40 | Gyalog a ködös városon át. Elágazó útvonalak, kóbor kutyák, temető, aluljáró és valaki, aki követ. Otthon vacsora, áramszünet, a saját CS-szervered megmentése… és egy cetli a kapunál. |
| **31.** | **Szilveszter napja** · dec. 31., délelőtt | Lencsefőzés anyával, szögelés apával, aztán ki az utcára: szomszédok, a Sarki ABC, Animal energiaital estére. A döntéseid és a vásárlásaid kihatnak az éjszakára. |
| **II.** | **Szilveszter** · dec. 31., 14:30 | A szobádban, a gép előtt. Bannolj, válaszolj a barátaidnak, és ne bukj le: anya feljön a lépcsőn, apa az ablaknál cigarettázik, a kutyák pedig pánikolnak a petárdáktól. |
| **III.** | **Utóhang** · jan. 1., 18:30 | A kutyák kitörtek. Zseblámpa, fütty, köd, és a Ködember, aki tudja, hol laksz. |
| **IV.** | **???** | Titkos éjszaka. Csak az láthatja, aki mindhárom éjszakát RÉMÁLOM fokozaton teljesíti. |
| **II.F** | **Nincs ott** · 2027. jan. 3. | A II. fejezet (~15 perc). Ki az a „nincs_ott”? Szabadon bejárható utca, kikérdezhető szomszédok, keresés a saját gépeden, egy elfelejtett fórum jelszava, aztán te vezetsz fel apa Suzukijával a Hollókői kőfejtőhöz. Három befejezés. A III. éjszaka után nyílik meg, a titkos IV. éjszaka nem kell hozzá. |

### Funkciók

- 🧭 **Történet mód:** a fejezetek sorrendben nyílnak meg, és **checkpointokkal** folytathatók. A napválasztóból külön is indítható a Szilveszter napja, a II. éjszaka és a II. fejezet.
- 🌭 **A döntéseid számítanak:** a virsli, az elhagyott kulcscsomó, a szomszédokkal való viszony vagy a boltban elköltött pénz a későbbi éjszakákra is hat. Az I. fejezetnek két, a II. fejezetnek három befejezése van.
- 🏘️ **Szabadon bejárható utca:** a Hársfa utca szomszédokkal (Rozi néni, Laci, Feri bácsi, a gyerekek), párbeszédválasztásokkal és a Sarki ABC-vel.
- 🥤 **Animal energiaital:** a II. éjszaka második felében elálmosodsz; egy Animal segít, de túl sok remegést okoz.
- 🎆 **Éjféli visszaszámlálás** a családdal a kertben… és valaki a kerítésnél.
- 🔎 **Nyomozás a gépen:** a „Keresgélő” böngészőben szabadon kereshetsz (régi újságcikk, helytörténet, legenda, archivált CS-fórum jelszóval).
- 🚗 **Vezetés:** 2–3 perces éjszakai út a ködös hegyi úton, a te irányításoddal.
- 📓 **Napló:** 22 összegyűjthető nyom a teljes történetből. Szabad mozgás közben a `J` gombbal, vagy a menüből nyitható meg. Ha mindet összegyűjtöd, titkos befejezés jár.
- 💬 **Párbeszédek és minijátékok** saját, sötét felülettel és pixeles ikonokkal (bolt, lencsefőzés, szögelés). Billentyűvel is irányíthatók (`E`, `1`–`6`).
- 📅 **Heti arcade kihívás:** minden héten más fix beállítás, heti rekorddal.
- 🕹️ **Arcade mód** (a történet után): a II. éjszaka hat állítható beállítással, *Kevesebb* fokozattól *BRUTÁLIS*-ig.
- 🔐 **Minijátékok:**
  - kulcsfordítás szoruló zárban;
  - lakatpiszkálás;
  - kerítésmászás;
  - kulcsszéfkód a kertben szétszórt tárgyakból;
  - RAM-csere;
  - BudiCheck vécépapírtorony;
  - véletlenszerű QTE-k.
- 🏆 **Achievementek** ritkasági szintekkel, titkos jutalmakkal.
- 👁️ **Saját WebGL renderer:**
  - alacsony belső felbontás, vertex-remegés, affine textúrák;
  - dithering, köd, scanline, filmszemcse;
  - mindegyik kapcsolható.
- 🔊 **Kódból generált hangok** (Web Audio): léptek, ugatás, petárdák, nyikorgás. Fejhallgatóval az irányuk is hallható.
- ♿ **Akadálymentesítés:** tompított jumpscare-ek és villogás, hang-feliratok, állítható fényerő és látószög.

### Képek

<p align="center">
  <img src="docs/img/shot_menu.png" width="49%" alt="Főmenü">
  <img src="docs/img/shot_h1_hall.png" width="49%" alt="A ház előszobája">
  <img src="docs/img/shot_n2_room.png" width="49%" alt="Szilveszter éjjel a szobában">
  <img src="docs/img/shot_n2_discord.png" width="49%" alt="Discord-moderálás">
  <img src="docs/img/shot_h1_pc.png" width="49%" alt="Az admin-chat a gépen">
  <img src="docs/img/shot_n3_keypad.png" width="49%" alt="Kulcsszéf">
  <img src="docs/img/shot_n3_lock.png" width="49%" alt="Kulcsfordítós minijáték">
  <img src="docs/img/shot_n4.png" width="49%" alt="IV. éjszaka">
  <img src="docs/img/shot_d31_kitchen.png" width="49%" alt="Szilveszter délelőtt: lencsefőzés anyával">
  <img src="docs/img/shot_d31_feri.png" width="49%" alt="Feri bácsi a padon, Hársfa utca">
  <img src="docs/img/shot_c2_browser.png" width="49%" alt="Keresés a gépen: Ködfalvi Hírek, 2007">
  <img src="docs/img/shot_c2_drive.png" width="49%" alt="Vezetés a Hollókői úton">
  <img src="docs/img/shot_c2_chapel.png" width="49%" alt="A kápolnarom a kőfejtőnél">
  <img src="docs/img/shot_c2_mine.png" width="49%" alt="A lezárt tárna">
</p>

### Gameplay

| | |
|---|---|
| <img src="docs/img/gif_h1_house.gif" alt="Szabad mozgás a házban"> | <img src="docs/img/gif_n2_turn.gif" alt="Szilveszter éjjel a szobában"> |
| *I/B · otthon: szabad mozgás a kétszintes házban* | *II. · szilveszter: körülnézés a szobában, kint petárdák* |
| <img src="docs/img/gif_n3_flashlight.gif" alt="Zseblámpa a ködös kertben"> | <img src="docs/img/shot_n3_yard.png" alt="A kert éjjel"> |
| *III. · zseblámpa a ködben… valaki áll a kerítésnél* | *A kert és a kiskertek* |

<details>
<summary>⚠️ <b>Jumpscare-előnézet (spoiler, villogás)</b></summary>
<br>
<p align="center"><img src="docs/img/gif_jumpscare.gif" width="70%" alt="Jumpscare"></p>
</details>

### Indítás

Nincs telepítés és nincs build.

1. Töltsd le a repót, vagy csak az **`index.html`**-t.
2. Nyisd meg egy modern böngészőben (Chrome, Edge vagy Firefox).
3. Kattints bele, és tegyél fel fejhallgatót. 🎧

**GitHub Pages:**
1. A repó *Settings → Pages* menüjében válaszd a `main` ágat és a `/ (root)` mappát.
2. A játék elérhető lesz a `https://<felhasználónév>.github.io/<repó>/` címen.

> Ha beágyazott előnézetben (pl. iframe) az egér rögzítése nem engedélyezett, a játék a képernyő szélén forduló kamerára vált.

### Irányítás

| Rész | Irányítás |
|---|---|
| **I. Hazaút** | `W` / bal klikk nyomva: séta · `Shift`: futás · `S` / jobb klikk: hátranézés · egér: nézelődés · `F`: elemlámpa · `1`–`3`: választás |
| **Ház és III. éjszaka** | kattints a képernyőre az egeres nézéshez · `WASD`: mozgás · `Shift`: futás · `E` / bal klikk: interakció · `F`: elemlámpa · `Q` / jobb klikk: fütty |
| **II. és IV. éjszaka** | `A` / `D`, nyilak vagy a szélső gombok: fordulás · `S`: megfordulás · bal klikk: monitor, telefon, ajtó, ablak · nyomva tartás: kutyák behívása · jobb klikk: vissza |
| **Utca és II. fejezet** | `WASD`: mozgás · `Shift`: futás · `E`: beszélgetés / interakció · `1`–`4`: válasz · `J`: napló · `F`: zseblámpa |
| **Vezetés** | `W`: gáz · `S`: fék / hátra · `A` / `D`: kormány · egér: körülnézés |
| **Felugró ablakok** | `E`, jobb klikk vagy a ✕ gomb: bezárás |
| **Mindenhol** | `ESC` / `P`: szünet |

### Technika

- **Egyetlen önálló `index.html`:** saját WebGL1 renderer, pontfények és zseblámpa (spotlight), exp² köd, PS1-es utófeldolgozás.
- **Procedurális textúrák** canvasra rajzolva, **procedurális hangok** Web Audio API-val.
- **Mentés `localStorage`-ba:** beállítások, achievementek, rekordok, checkpointok.
- **Nincs függőség,** nincs internetkapcsolat-igény.

### Figyelmeztetés

A játék villogó képeket, hirtelen ijesztéseket és hangos hangokat tartalmaz. A villogás és a jumpscare-ek a **Beállítások → Játék** menüben tompíthatók.

### Készítők

**Készítette:** Scooby Doo és **Claude Opus 5.0**<br>
*Köszönet Bodrinak és Morzsának, akik idén is túlélték a petárdákat.*

---

## English

### What is it?

**December 30, 2026.** Your friends are staying at the park, but you have to get home: your parents are sleeping over at grandma's, your dogs Bodri and Morzsa are alone, and the neighbours have already started setting off fireworks. Someone is following you in the fog.

**Strange New Year** (*Különös Szilveszter*) is a low-res, PS1-style horror game told as one connected story in two chapters: four nights, a free-roam New Year's Eve day, and an investigative second chapter. It has:
- an on-foot escape through a foggy town;
- a free-roam two-storey family house;
- a FNAF-style "survive the shift" night at your computer, while you moderate a Discord server and a Counter-Strike server;
- a night-time garden where you are not alone.

> 🎮 **A Claude vibecoding project.** The whole game was built by prompting **Claude Opus 5.0**: engine, graphics, audio, story and minigames. No external game engine and no downloaded assets: textures and sounds are generated in code. The logo and the jumpscare images were provided by the author.

> 🇭🇺 The in-game text is **Hungarian**.

### The story

| | Night | In short |
|---|---|---|
| **I.** | **The way home** · Dec 30, 19:40 | Walk home through a foggy town. Branching routes, stray dogs, a cemetery, an underpass and someone behind you. At home: dinner, a power cut, saving your own CS server… and a note at the gate. |
| **31.** | **New Year's Eve day** · Dec 31, morning | Cook lentils with mom, nail a plank with dad, then head out: neighbours, the corner shop, an Animal energy drink for the night. Your choices and purchases change the night. |
| **II.** | **New Year's Eve** · Dec 31, 14:30 | In your room, at your PC. Ban rule-breakers, answer your friends, and don't get caught: mom is coming up the stairs, dad smokes by the window, and the dogs panic at every firework. |
| **III.** | **Aftermath** · Jan 1, 18:30 | The dogs broke out. A flashlight, a whistle, the fog, and the Fog Man, who knows where you live. |
| **IV.** | **???** | A secret night, only for those who beat nights I–III on NIGHTMARE. |
| **Ch. II** | **Not There** · Jan 3, 2027 | Chapter two (~15 min). Who is "nincs_ott"? Free-roam street, neighbours to question, searching on your own PC, a forgotten forum password, then you drive dad's Suzuki up to the Hollókő quarry. Three endings. Unlocks after night III; the secret night IV is not required. |

### Features

- 🧭 **Story mode:** chapters unlock in order, with **checkpoints**. The New Year's Eve day, night II and chapter II can also be started directly from the chapter select.
- 🌭 **Choices carry over:** the sausage, the dropped keys, how you treat the neighbours and what you buy all affect later nights. Chapter I has two endings, chapter II has three.
- 🏘️ **Free-roam street** with neighbours, dialogue choices and a corner shop.
- 🥤 **Animal energy drink:** you get sleepy late in night II; a can helps, too many make you shake.
- 🎆 **Midnight countdown** with the family in the garden… and someone at the fence.
- 🔎 **Investigate on your PC** with an in-game search engine (old news, local history, a legend, an archived CS forum behind a password).
- 🚗 **Driving:** a 2–3 minute night drive up a foggy mountain road, under your control.
- 📓 **Journal:** 22 collectible clues across the story, opened with `J` while exploring or from the menu; collect them all for a secret ending.
- 💬 **Dialogue and minigames** with their own dark UI and pixel-art icons (shop, cooking, nailing), fully playable from the keyboard (`E`, `1`–`6`).
- 📅 **Weekly arcade challenge** with fixed settings and a weekly best score.
- 🕹️ **Arcade mode** (after the story): replay night II with six sliders, from *Less* to *BRUTAL*.
- 🔐 **Minigames:**
  - turning a key in a stiff lock;
  - picking a padlock;
  - climbing a fence;
  - working out a key-safe code from objects in the garden;
  - swapping a RAM stick;
  - a toilet-paper stacking phone game;
  - random QTEs.
- 🏆 **Achievements** with rarities and secret rewards.
- 👁️ **Custom WebGL renderer:**
  - low internal resolution, vertex jitter, affine textures;
  - dithering, fog, scanlines, film grain;
  - every effect can be toggled.
- 🔊 **Procedural audio** (Web Audio): footsteps, barking, fireworks and creaks, positioned in stereo.
- ♿ **Accessibility:** reduced jumpscares and flashing, sound captions, adjustable brightness and field of view.

### Screenshots

<p align="center">
  <img src="docs/img/shot_splash.png" width="49%" alt="Splash">
  <img src="docs/img/shot_n1_fog.png" width="49%" alt="Night I in the fog">
  <img src="docs/img/shot_n2_discord.png" width="49%" alt="Discord moderation">
  <img src="docs/img/shot_n3_kennel.png" width="49%" alt="Locked in the kennel">
  <img src="docs/img/shot_d31_street.png" width="49%" alt="Hársfa Street on New Year's Eve">
  <img src="docs/img/shot_c2_browser.png" width="49%" alt="Searching on your PC">
  <img src="docs/img/shot_c2_drive.png" width="49%" alt="Driving up the mountain road">
  <img src="docs/img/shot_c2_mine.png" width="49%" alt="The sealed mine">
</p>

### Gameplay

| | |
|---|---|
| <img src="docs/img/gif_n1_walk.gif" alt="Walking home"> | <img src="docs/img/gif_h1_house.gif" alt="Free-roam house"> |
| *Night I: walking home through the fog* | *Free-roaming the family house* |
| <img src="docs/img/gif_n2_turn.gif" alt="New Year's Eve in the room"> | <img src="docs/img/gif_n3_flashlight.gif" alt="Flashlight in the garden"> |
| *Night II: fireworks outside, threats inside* | *Night III: someone is standing by the fence* |

<details>
<summary>⚠️ <b>Jumpscare preview (spoiler, flashing)</b></summary>
<br>
<p align="center"><img src="docs/img/gif_jumpscare.gif" width="70%" alt="Jumpscare"></p>
</details>

### How to play

No install and no build step.

1. Download the repo, or just **`index.html`**.
2. Open it in a modern browser (Chrome, Edge or Firefox).
3. Click in and put on headphones. 🎧

**GitHub Pages:**
1. In *Settings → Pages*, choose the `main` branch and the `/ (root)` folder.
2. The game will be playable at `https://<user>.github.io/<repo>/`.

> If pointer lock is blocked (e.g. inside an embedded iframe), the game switches to edge-of-screen camera turning.

### Controls

| Part | Controls |
|---|---|
| **Night I: way home** | `W` / hold left click: walk · `Shift`: run · `S` / right click: look back · mouse: look around · `F`: flashlight · `1`–`3`: choose |
| **House and night III** | click the screen for mouse look · `WASD`: move · `Shift`: run · `E` / left click: interact · `F`: flashlight · `Q` / right click: whistle |
| **Nights II and IV** | `A` / `D`, arrow keys or the side buttons: turn · `S`: turn around · left click: monitor, phone, door, window · hold: call the dogs · right click: back |
| **Street and chapter II** | `WASD`: move · `Shift`: run · `E`: talk / interact · `1`–`4`: answer · `J`: journal · `F`: flashlight |
| **Driving** | `W`: throttle · `S`: brake / reverse · `A` / `D`: steer · mouse: look around |
| **Popups** | `E`, right click or the ✕ button: close |
| **Anywhere** | `ESC` / `P`: pause |

### Tech

- **One self-contained `index.html`:** a custom WebGL1 renderer with point lights, a flashlight spotlight, exp² fog and PS1-style post-processing.
- **Procedural textures** drawn on canvas, **procedural sound** with the Web Audio API.
- **Saves in `localStorage`:** settings, achievements, records and checkpoints.
- **No dependencies,** works offline.

### Warning

This game contains flashing images, sudden jumpscares and loud sounds. Flashing and jumpscares can be reduced in **Settings → Game** (*Beállítások → Játék*).

### Credits

**Made by:** Scooby Doo and **Claude Opus 5.0**<br>
*Thanks to Bodri and Morzsa, who survived the fireworks again this year.*