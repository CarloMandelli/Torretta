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
| Disegno | aerei, livree, boss (`bossArt`, `bossArt3D`), armi, plancia, HUD, schermate |
| Ciclo | `loop`: `update`, `updateAudio`, `draw` |

## Modello
- `state`: `start` → `play` ⇄ `pick` → `over`.
- `phase` del livello: `waves` → `clear` → `calm` → `boss` → `fall`.
- Posizioni in frazioni dello schermo (0–1); dimensioni in pixel scalate su `H / 380`.
- `dt` limitato a 0,05 s; `devicePixelRatio` limitato a 2.
- Chiavi salvate: `torretta.punteggi`, `torretta.audio`.

## HUD e plancia: bonus a tempo e potenziamenti (#21 e #22)
- **Posti dei bonus.** `slots`, cinque elementi con la chiave del bonus o `null`. `openCrate` occupa il primo libero, `update` lo libera alla scadenza. Un posto è occupato se e solo se la chiave è in `timed`.
- **Misure.** Due funzioni pure, che uno script Node può estrarre e verificare:
  - `hudLayout(W, H)`: diametro e centri dei cinque posti dei bonus. Il punteggio ha uno spazio fisso di 45 px per lato.
  - `panelLayout(W, H)`: bordo superiore della plancia, lato delle icone, sei alloggiamenti fissi nell'ordine di `PERM_KEYS` (da estrarre insieme) e distanza dal centro a cui il pannello comincia a scendere (`edge`). La plancia è alta 28 px, 24 sugli schermi bassi, 34 su quelli allungati (rapporto da 2 in su), per la linea bianca degli iPhone.
- **Ordine in `draw`.** Dentro la scossa: `drawPanel` → `drawBossPlate` → particelle → armi → cupola (`drawShield`). Poi, senza scossa: vignettatura e grana → `drawHud` (mirini, barre della vita) → punteggio → `drawBossHud` → `drawBonusHud`.
- **Plancia.** Sta sempre dietro le armi, che restano intere: quando puntano verso il centro possono coprire in parte alloggiamenti e targa. L'immagine esce di `PANEL_PAD` (20 px) dallo schermo, così le scosse non scoprono lo sfondo.
- **Alloggiamenti.** L'immagine li contiene tutti chiusi dal coperchio; `drawPanel` disegna sopra solo quelli dei potenziamenti posseduti. L'emergenza già usata torna coperta.
- **Targa del boss.** `drawBossPlate` mostra nome e vita totale sopra la plancia; le barre dei singoli pezzi restano in `drawBossHud`.
- **Parti pre-calcolate.** `icons` contiene le icone (`TIMED_ICONS` e `PERM_ICONS`, riquadro 64×64) e, in `icons.panel`, metallo e coperchi della plancia. Si creano al primo uso e `resize` le svuota. `icons` si dichiara in cima perché `resize` gira all'avvio, prima delle dichiarazioni successive.
- **Vincolo.** `panelLayout` divide la larghezza per sei: un settimo potenziamento richiede di rivederla.
- **Da guardare sul telefono.** Leggibilità delle icone a 18-20 px; plancia e linea bianca degli iPhone; larghezza del punteggio con il carattere di Android.

## Nuovi nemici: picchiata e bombardiere scortato (#5)
Pubblicati dalla 1.0.35, in attesa della prova sul telefono. Comportamento, valori e criteri in `docs/spec.md` §12.1; i valori sono in `CFG` (`newWait`, `diver…`, `convoy…`). I nemici nuovi stanno in `planes`, con campi in più: contraerea, mira, fine ondate ed esplosioni li trattano già come aerei.

| Campo | Su chi | Significato |
|---|---|---|
| `diver`, `age`, `burst`, `gun` | picchiata | tipo, secondi dalla comparsa, colpi già sparati, arma scelta |
| `x0`, `y0`, `dx`, `phi` | picchiata | partenza, spostamento orizzontale, rotazione del muso verso l'arma |
| `convoy` | bombardiere | ha (o aveva) la scorta |
| `lead` | caccia di scorta | il suo bombardiere; `null` dopo la rottura |
| `dir`, `turn` | scorta | verso di volo; virata da vista di fianco (0) a frontale (1). Solo per il disegno |
| `back` | superstite oltre i margini (5% per lato) | sta rientrando: non rimbalza finché non è dentro |

- **Comparsa.** `addPlane` sceglie il tipo con `wantDiver` e `wantConvoy` (quote per livello da `share`), crea il nemico con `addDiver` o `addConvoy` e restituisce gli intervalli occupati (1, oppure `convoyGap`), che `updateLevel` moltiplica per la durata di un intervallo per ottenere `spawn`. `dived` e `convoyAt` (per livello) danno la garanzia del primo e la distanza tra i gruppi; `seen` (per partita) fa mostrare ad `announce` ogni scritta una volta sola.
- **Livello 1.** Il controllo del livello precede ogni estrazione: nessuna chiamata in più a `Math.random`.
- **Picchiata.** In `flyDiver` la posizione è funzione della sola età: durate indipendenti dal passo, nessuno scatto tra le fasi. L'arma scelta si ricontrolla a ogni colpo; la traiettoria non cambia se cade.
- **Formazione.** I caccia stanno a `convoyStep` dal bombardiere e hanno la velocità del bombardiere, `z` fissa e nessun rimbalzo.
- **Rottura.** `killPlane` chiama `breakConvoy`, qualunque sia la causa: i superstiti ripartono dalla posizione e dalla `z` che hanno.
- **Entrata e uscita.** Il gruppo nasce tutto fuori schermo: a 568×320 il caccia di coda parte da circa -0,33. Il filtro di `planes` toglie quindi solo chi supera il bordo verso cui vola; per la scorta conta il bombardiere, con un margine che lascia uscire anche la coda.
- **Disegno.** `drawPlane` usa `drawDiver` (rotazione e prospettiva da `diverPose`) per la picchiata e `drawFighterSide` per la scorta, che dopo la rottura passa a `drawFighter` a metà virata. L'ordine resta quello degli aerei: dal più lontano al più vicino, secondo `z`. Sagome in `docs/design.md`. Il relitto copia `diver`, `phi`, `age`, `dir` e `turn`, così conserva l'aspetto del momento.

**Rischi.** Fino a due picchiate vicine e grandi a fine discesa: il costo di `drawPlane` cresce con l'area e le scie usano fino a 90 particelle su 500; da provare su un telefono lento. A 568×320 la picchiata nell'avviso è piccola: riconoscibilità da verificare.

**Simulazione.** Script Node fuori dal repository: esegue lo `<script>` di `index.html` con DOM, canvas, audio e memoria sostituiti da oggetti vuoti, casualità con seed e passo di 1/60 s. Senza particelle 3.000 partite richiedono circa un minuto su 10 processi.

## Qualità: stato attuale
- **Nessun test automatico**, nessun `package.json`. La verifica si fa a mano sul telefono.
- La simulazione **non è separata dal disegno**: sta nello stesso file, usa `W` e `H` e genera particelle e suoni.
- La casualità del gioco usa `Math.random` senza seed; `srnd` (con seed) serve solo a scenario e sprite.
- Non c'è un invito per chi apre il gioco da desktop.

La logica si può comunque eseguire in Node senza modificare il gioco (vedi scheda #5). Portare script o test nel repository resta una decisione dell'utente.

## Pubblicazione
GitHub Pages serve la radice di `main` (repository pubblico). Ogni push pubblica tutti i file versionati, `docs/` compresa.
