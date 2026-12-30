# Torretta

A small browser game for smartphones played in landscape. You defend a turret with two machine guns, one for each thumb, shooting down fighters, bombers, bombs and bullets before they destroy you.

The whole game is a single HTML file with no dependencies and no build step. Only the global ranking uses a small server, and the game works without it.

## Play online

Open **https://torretta.omtoca.workers.dev** on your phone and rotate it to landscape.

It redirects to https://carlomandelli.github.io/Torretta/index.html, where the game is hosted on GitHub Pages.

The version number is shown under the title on the start screen. If you don't see the latest version, reload the page (GitHub Pages and the browser may cache it for a few minutes).

## Install on your phone (full screen)

### Android (Chrome)
The game switches to full screen and locks landscape orientation automatically when you tap to start.
To keep it on your home screen: open the menu **⋮ → Add to Home screen** (or **Install app**).

### iPhone (Safari)
Safari on iPhone doesn't let web pages go full screen, so add the game to the home screen:
1. Tap the **Share** button.
2. Choose **Add to Home Screen**.
3. Launch Torretta from the new icon: it opens full screen, without the browser bars.

### If you already have an older icon
An icon that is already on the home screen may not change by itself, and the game works the same with the old one.

- **iPhone: removing the icon deletes the data saved by that copy of the game.** You lose your personal best scores and sound setting, and you become a new player in the global ranking. The old row stays there and can no longer be deleted from the game, so if you don't want to leave it, delete it first from the game's **Privacy** page. Keep the old icon if you care about your scores.
- **Android:** removing the icon normally keeps the data, because it belongs to Chrome. Clearing the site or browser data deletes it.

## Run locally

```sh
git clone https://github.com/CarloMandelli/Torretta.git
cd Torretta
```

Open `index.html` in a browser. To try it on a phone on the same network, serve the folder:

```sh
python3 -m http.server 8000
```

Then open `http://<your-computer-ip>:8000/index.html` on the phone. A local copy never uses the public ranking: to try that part too, start the test server described in `server/README.md`.

## How to play

- **Hold the phone in landscape.** Each half of the screen controls one machine gun.
- **Touch and drag** with a thumb to move that gun's crosshair. The gun **fires as long as your thumb stays on the screen**.
- The target under the crosshair takes damage. Incoming threats (bullets and bombs) are hit first.
- **Each gun has its own magazine**: 96 rounds, about 8 seconds of continuous fire. The circle of the crosshair shows the rounds left. Lift your thumb to reload gradually, and fire again whenever you like. If you empty the magazine, the gun can't fire until a full reload is done (2 seconds), but you can still aim.
- Each gun has its own health bar. A destroyed gun is out of action. The game ends when both are destroyed.

### Sound

Sound starts with your first tap (browsers don't allow it earlier). Use headphones to hear each gun on its own side. The **Audio** button on the start and game over screens turns sound on or off, and the choice is remembered. On iPhone, the silent switch may mute the game.

Besides guns, hits and explosions, some sounds warn you: bombs whistle on the side they are aimed at, an alarm sounds when a gun's health bar turns red, and a siren announces the boss.

### Enemies and points

| Target | Points |
|---|---|
| Fighter (flies towards you, shoots bullets) | 100 |
| Diving fighter (from level 2) | 150 |
| Bomber (crosses the sky, drops bombs) | 300 |
| Bullet or bomb shot down | 20 |
| Rocket shot down (from level 2) | 40 |
| Bonus crate opened | 50 |
| Boss defeated | 2,000 |

- **From level 2, some fighters attack in a dive.** They appear high up, seen from above, and turn their nose towards one of your guns. Then they dive, trailing thin streaks from the wing tips, fire two bullets and pull up over your head. Shoot them down before they fire, or shoot the bullets.
- **From level 3, some bombers have an escort**: two fighters, one in front and one behind, which fire less often while in formation. If you shoot the bomber down first, the fighters break formation and attack as usual.

Bombs, and then rockets, deal much more damage than bullets, so shoot them down first. The shield only halves their damage.

### Levels and the boss

After about 90 seconds no more planes arrive. Once the sky is clear you get 5 seconds of calm, then an **armoured airship** approaches from the distance. Until it reaches the foreground it can't be damaged and doesn't attack.

- **Two turrets** fire bursts, each at the gun on its side. Destroying one drops a bonus crate.
- **The bomb bay** in the middle drops bombs. Destroying it is optional, but makes the final phase safer.
- **The core** is armoured until both turrets are gone. Then it opens up and attacks: destroy it to win.
- **From level 2, rockets** rise from the airship's back, then dive at each working gun. You can shoot them down in flight.
- **From level 3, escort fighters** come out from behind the airship: one at a time at first, two from level 5 and three from level 7. They go down with the airship when it is defeated.

Defeating the boss takes you to the next level: working guns recover 30% of their health, the time of day changes, and planes and boss get tougher. They also wear new colours: there are five liveries, repeating from level 6. Score and upgrades carry over. A promotion follows.

### Best scores

Every finished game is saved in the browser with the level reached, date and time. The left side of the game over screen shows your three best scores with day and month, with the game you just played highlighted. If it didn't make the top three, it appears as a fourth row.

This list stays on the device: it is not shared between phones or browsers, and clearing the browser data deletes it.

### Global ranking

The right side of the game over screen shows the ranking of all players: the top 10 and the total number of players. If you are not in the top 10, you also see your own position, the player before you and the one after you.

- Each player appears once, with their best score and the level reached in that game. If two scores are equal, the one registered first comes first.
- There are no names or accounts. Your row is marked "Tu" (you), and nobody can tell who the other rows belong to.
- The ranking starts from zero: scores saved earlier in the browser are not sent.
- A game counts only if the server can be reached when it starts. Otherwise a short warning tells you, and you can play as usual. If the connection is lost later, the score is sent as soon as possible, within 7 days.
- Another phone or browser, or clearing the browser data, makes you a new player; the old row stays in the ranking. On iPhone, the game opened from the home screen and in Safari may count as two players.

### Privacy

The game doesn't ask for your name, email or any other personal details. For the global ranking it creates a random code, keeps it in your browser and sends it to the server with your score and level. The code is never shown to anyone.

- **Kept in the ranking until you delete it:** the random code, irreversibly scrambled (its SHA-256 hash), your best score, its level and the date and time it was received.
- **Kept for about 8 days:** a record of each game for which the server issued a one-time token, used to stop fake scores. It holds the token number, the same scrambled code and the start time. If a score arrives, it also holds the end time, score, level and the result of the check (accepted or rejected). Times come from the server: the start is when it issued the token, the end is when it received the score, which can be later than the real end of the game.
- **IP address:** the game is hosted on GitHub and the server runs on Cloudflare. Both receive your IP address to deliver the service and limit abuse. The game doesn't save it in its database.
- There is no advertising and no tracking.

**Deleting your data.** Tap **Privacy** on the start or game over screen, then **Cancella i miei dati** (delete my data) and confirm. This removes your ranking row, the records of your games, the random code and any score waiting to be sent. Your personal best scores stay, because they are only in your browser. Cloudflare's recovery copies may keep deleted data for up to 7 more days. If you play again, you join the ranking as a new player.

You can only delete from the browser you played in: without its random code, nobody can tell which row is yours.

**Contact.** The author of the game is responsible for this data. For questions, use the [issues page](https://github.com/CarloMandelli/Torretta/issues): it is public, so don't write personal data there.

## Bonuses

### Timed bonuses (crates)
Downed planes sometimes drop a **crate on a parachute**. Shoot it before it lands to activate its bonus for 10 seconds. The colour on the crate tells you which one it is:

| Bonus | Colour | Effect |
|---|---|---|
| Rapid fire | orange | Double damage, refills the magazines and uses no rounds |
| Wide sight | yellow | Larger hit area |
| Shield | light blue | A dome stops bullets; bombs deal half damage |
| Double points | green | All points are doubled |
| Flak | purple | Automatic anti-aircraft bursts hit planes in the sky |

Active bonuses are shown as round icons on either side of the score, each with a ring that empties as time runs out.

### Permanent upgrades (promotions)
Twice per level, **halfway through the waves and after the boss**, the game pauses and offers up to three upgrades. Tap one to keep it until the end of the game. Each can be taken up to three times, except Emergency repair:

| Upgrade | Effect per level |
|---|---|
| Improved barrels | +15% damage |
| Armour | +20 maximum health to both guns |
| Mechanic | A gun slowly repairs itself after 5 seconds without damage |
| Large magazine | +25% rounds |
| Fast reload | -15% reload time |
| Emergency repair | Brings a destroyed gun back into action at 50% health (once per game) |

The armoured panel between the two guns has six slots, one per upgrade, always in the same order. A slot is covered until you own its upgrade, then it shows the icon and its level. Emergency repair has no number, and its slot closes again once used. During the boss fight, a plate on top of the panel shows the airship's name and health.

Each upgrade changes how the guns look, level by level: more barrels, armour plates, ammunition boxes, and so on.

When there is nothing left to choose, each boss defeated gives both guns 30% health instead, and brings a destroyed one back into action.

## Development

- Sounds can be switched on and off one by one with the `SOUND_FLAGS` object. Volumes are in `VOL`.
- The whole game lives in `index.html`. The global ranking server is in `server/`, with its own instructions (in Italian). Game balance values are in the `CFG` object near the top of the script.
- `manifest.webmanifest` makes the game open full screen in landscape when launched from the home screen.
- The version number (`const VERSION` in `index.html`) is increased automatically on every commit by the `.githooks/pre-commit` hook. Enable it once per clone:

  ```sh
  git config core.hooksPath .githooks
  ```

  The hook only increases the last number. Change the first two by hand when needed.
