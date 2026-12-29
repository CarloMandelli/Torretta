# Architettura

## Stack
HTML, CSS e JavaScript senza librerie, build o server. Canvas 2D per la grafica, Web Audio per i suoni, Pointer Events per il tocco, `localStorage` per i dati.

## File
| File | Ruolo |
|---|---|
| `index.html` | tutto il gioco |
| `manifest.webmanifest` | avvio a schermo intero in orizzontale dalla schermata Home |
| `README.md` | istruzioni e regole (inglese) |
| `.githooks/pre-commit` | incrementa l'ultima cifra di `VERSION` a ogni commit |

L'hook va attivato su ogni clone: `git config core.hooksPath .githooks`.

## Sezioni di `index.html` (nell'ordine)
| Sezione | Contenuto principale |
|---|---|
| Avvio e disegno di base | schermo intero, primitive grafiche, sprite pre-calcolati |
| Scenario | `THEMES`, `buildScene`, `resize` |
| Stato di gioco | `CFG`, `TIMED`, `PERMS`, `reset`, caricatore, promozioni, punteggi |
| Audio | `VOL`, `SOUND_FLAGS`, sintesi dei suoni, suoni continui |
| Input | `pointerdown`, `pointermove`, `release` |
| Particelle e logica | `addPlane`, `updateLevel`, `updateBoss`, `update` |
| Disegno | aerei, livree, boss (`bossArt`, `bossArt3D`), armi, HUD, schermate |
| Ciclo | `loop`: `update`, `updateAudio`, `draw` |

## Modello
- `state`: `start` → `play` ⇄ `pick` → `over`.
- `phase` del livello: `waves` → `clear` → `calm` → `boss` → `fall`.
- Posizioni in frazioni dello schermo (0–1); dimensioni in pixel scalate su `H / 380`.
- `dt` limitato a 0,05 s; `devicePixelRatio` limitato a 2.
- Chiavi salvate: `torretta.punteggi`, `torretta.audio`.

## Qualità: stato attuale
- **Nessun test automatico**, nessun `package.json`. La verifica si fa a mano sul telefono.
- La simulazione **non è separata dal disegno**: sta nello stesso file, usa `W` e `H` e genera particelle e suoni.
- La casualità del gioco usa `Math.random` senza seed; `srnd` (con seed) serve solo a scenario e sprite.
- Non c'è un invito per chi apre il gioco da desktop.

Introdurre test richiederebbe di separare la logica e rendere il caso ripetibile: è un lavoro da decidere, non pianificato.

## Pubblicazione
GitHub Pages serve la radice di `main` (repository pubblico). Ogni push pubblica tutti i file versionati, `docs/` compresa.
