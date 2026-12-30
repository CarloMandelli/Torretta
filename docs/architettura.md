# Architettura

## Stack
HTML, CSS e JavaScript senza librerie, build o server. Canvas 2D per la grafica, Web Audio per i suoni, Pointer Events per il tocco, `localStorage` per i dati.

## File
| File | Ruolo |
|---|---|
| `index.html` | tutto il gioco |
| `manifest.webmanifest` | avvio a schermo intero in orizzontale dalla schermata Home, icone per l'installazione |
| `README.md` | istruzioni e regole (inglese) |
| `.githooks/pre-commit` | incrementa l'ultima cifra di `VERSION` a ogni commit |

L'hook va attivato su ogni clone: `git config core.hooksPath .githooks`.

## Sezioni di `index.html` (nell'ordine)
| Sezione | Contenuto principale |
|---|---|
| Avvio e disegno di base | schermo intero, primitive grafiche, sprite pre-calcolati |
| Scenario | `THEMES`, `buildScene`, `resize` |
| Stato di gioco | `CFG`, `TIMED`, `PERMS`, `reset`, caricatore, promozioni, punteggi |
| Classifica globale (#24) | `RANK`, `startMatch`, `endMatch`, `sendPending`, `world`, `wipe` (#25) |
| Audio | `VOL`, `SOUND_FLAGS`, sintesi dei suoni, suoni continui |
| Input | `pointerdown`, `pointermove`, `release` |
| Particelle e logica | `addPlane`, `updateLevel`, `updateBoss`, `update` |
| Disegno | aerei, livree, boss (`bossArt`, `bossArt3D`), armi, plancia, HUD, schermate, pagina «Privacy» (`page`, `drawPage`) |
| Ciclo | `loop`: `update`, `updateAudio`, `draw` |

## Modello
- `state`: `start` → `play` ⇄ `pick` → `over`.
- `phase` del livello: `waves` → `clear` → `calm` → `boss` → `fall`.
- Posizioni in frazioni dello schermo (0–1); dimensioni in pixel scalate su `H / 380`.
- `dt` limitato a 0,05 s; `devicePixelRatio` limitato a 2.
- Chiavi salvate: `torretta.punteggi`, `torretta.audio`, `torretta.giocatore`, `torretta.sospeso`.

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
Pubblicati dalla 1.0.35, approvati dall'utente dopo la prova della 1.0.36. Comportamento, valori e criteri in `docs/spec.md` §12.1; i valori sono in `CFG` (`newWait`, `diver…`, `convoy…`). I nemici nuovi stanno in `planes`, con campi in più: contraerea, mira, fine ondate ed esplosioni li trattano già come aerei.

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

## Classifica globale (#24)
**Pubblicata con la 1.0.37 e approvata dall'utente dopo la prova.** I due server sono in linea. Requisiti e criteri in `docs/spec.md` §15, aspetto in `docs/design.md`, testo della nota sui dati in `docs/spec.md` §15.1.

| Ambiente | Indirizzo | Origini ammesse |
|---|---|---|
| Pubblico | https://torretta-classifica.omtoca.workers.dev | solo il sito del gioco |
| Prova | https://torretta-classifica-prova.omtoca.workers.dev | tutte |

Ogni ambiente ha il proprio database D1, in Europa occidentale.

### Scelte
- **Un Worker e un database D1**, piano gratuito, senza librerie. Il gioco resta un solo file e funziona anche se il server non risponde.
- **Una riga per giocatore** in `classifica` e **una riga per gettone** in `partite`: la seconda basta per monouso, invii ripetuti e limite orario.
- **Una sola query** per primi 10, posizione, vicini e totale. Legge tutta la classifica: va bene per pochi utenti; in «Costi» è indicato quando cambiarla.
- **Impronta**: SHA-256 di `torretta|` + identificativo. L'identificativo ha 128 bit casuali, quindi dall'impronta non si risale per tentativi e non serve una seconda chiave.

### File
| File | Contenuto |
|---|---|
| `server/worker.js` | tutto il server: `fetch` (API) e `scheduled` (pulizia giornaliera) |
| `server/schema.sql` | tabelle e indici, con `IF NOT EXISTS` |
| `server/wrangler.jsonc` | configurazione, senza segreti né `account_id` |
| `server/README.md` | pubblicazione, prove, cancellazione di un punteggio |
| `server/.dev.vars` | chiave finta per le prove locali, **mai versionata** |

`.gitignore` esclude `server/.dev.vars*`, `server/.env*` e `server/.wrangler/`. GitHub Pages espone anche `server/`: è codice già pubblico. Serve lo strumento `wrangler` (dalla 4.36), avviato con `npx` senza `package.json` nel repository.

`wrangler.jsonc`:
- ambiente principale: Worker `torretta-classifica`, database `torretta-classifica`, `ORIGINI` = `https://carlomandelli.github.io`;
- `env.prova`: Worker `torretta-classifica-prova`, **database separato** `torretta-classifica-prova`, `ORIGINI` = `*`. Binding, `vars` e limiti non si ereditano: vanno ripetuti;
- `DB` (D1), `LIMITE_RETE` (`ratelimits`, 120 richieste ogni 60 s, `namespace_id` diverso nei due ambienti), `triggers.crons` una volta al giorno;
- i `database_id` dei due database: non sono segreti;
- `workers_dev: true`, `preview_urls: false`, `observability.enabled: false`: i registri sono attivi di serie nei Worker nuovi e possono contenere dati delle richieste. Il codice non scrive nei registri corpo, identificativi o indirizzi.

### Schema
```sql
CREATE TABLE IF NOT EXISTS classifica (
  giocatore TEXT PRIMARY KEY,            -- impronta
  punti INTEGER NOT NULL, livello INTEGER NOT NULL,
  quando INTEGER NOT NULL                -- ricezione sul server, millisecondi
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS classifica_ordine ON classifica (punti DESC, quando, giocatore, livello);

CREATE TABLE IF NOT EXISTS partite (
  id TEXT PRIMARY KEY, giocatore TEXT NOT NULL, emesso INTEGER NOT NULL,
  usato INTEGER, punti INTEGER, livello INTEGER, esito TEXT   -- 'ok' o 'respinto'
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS partite_giocatore ON partite (giocatore, emesso);
```
La pulizia giornaliera cancella le `partite` emesse da più di 7 giorni: una riga vive quindi **fino a 8 giorni**. Le copie di ripristino di D1 (Time Travel) possono conservarla per altri 7 giorni. Il README e la pagina «Privacy» (#25) devono rispettare questi tempi.

### API
Solo `POST` con corpo JSON di al massimo 1 KB. Percorso o metodo diversi danno 400 `richiesta_non_valida`. L'identificativo sta nel corpo, mai nell'indirizzo. Tutte le risposte hanno `Cache-Control: no-store`.

| Percorso | Richiesta | Risposta 200 |
|---|---|---|
| `/partite` | `{giocatore}` | `{gettone}` |
| `/punteggi` | `{giocatore, gettone, punti, livello}` | `{totale, righe}` |
| `/classifica` | `{giocatore}` oppure `{}` | `{totale, righe}` |
| `/cancella` | `{giocatore}` | `{cancellati}` (vedi «Pagina Privacy») |

`righe` contiene al massimo 13 elementi `{posizione, punti, livello, tu}`, senza impronte. Il gioco mette il separatore dove le posizioni saltano e ricava «Il tuo migliore resta N» dalla riga `tu`.

| Stato | `errore` | Il punteggio in attesa |
|---|---|---|
| 400 | `richiesta_non_valida` (anche percorso o metodo sbagliato) | si elimina |
| 403 | `origine_non_ammessa` (nell'ambiente pubblico anche se `Origin` manca) | resta |
| 403 | `gettone_non_valido` (firma, altro giocatore, riga cancellata) | si elimina |
| 409 | `gettone_usato` con un altro punteggio | si elimina |
| 410 | `gettone_scaduto` | si elimina |
| 422 | `punteggio_non_plausibile` | si elimina |
| 429 | `troppe_richieste` | resta |
| 503 | `non_disponibile` (D1, quota, chiave mancante o errore imprevisto) | resta |

Quando il punteggio si elimina, la pagina mostra «Punteggio non registrato» e il gioco chiede `/classifica`, così le righe si vedono comunque.

**CORS.** Il gioco invia il JSON come `text/plain`: la richiesta è «semplice» e il browser non ne fa una preliminare, quindi metà richieste e meno attesa. Il server risponde comunque a `OPTIONS`. `Access-Control-Allow-Origin` riporta l'origine solo se è in `ORIGINI`, con `Vary: Origin`, anche negli errori. L'ambiente `prova` accetta ogni origine; quello pubblico rifiuta anche le richieste senza `Origin`, quindi con `curl` va indicata. Il controllo dell'origine vale per i browser, non è una protezione: fuori dal browser si può falsificare.

### Gettone
Formato: `1.<id>.<emesso>.<firma>`. `id`: 128 bit casuali; `emesso`: millisecondi sull'orologio del server; `firma`: HMAC-SHA256 di `gettone|1|id|emesso|impronta`. Il server ricalcola l'impronta dall'identificativo ricevuto: un altro giocatore ottiene una firma non valida, e il gettone non contiene l'impronta. La verifica usa `crypto.subtle.verify`. Scade 7 giorni dopo `emesso`.

**Emissione.** Un solo `INSERT ... SELECT ... WHERE (conteggio dell'ultima ora) < 60`: conteggio e scrittura sono indivisibili. Nessuna riga scritta significa 429.

**Invio del punteggio.** Prima formato, firma e scadenza, senza toccare il database; poi la plausibilità, che dà `esito`. Infine un `batch` di D1, cioè una sola transazione:
1. `UPDATE partite` con punteggio, livello, ora ed `esito`, solo se `usato IS NULL`.
2. `INSERT INTO classifica ... SELECT` dalla riga di `partite` con `esito = 'ok'`; `ON CONFLICT (giocatore) DO UPDATE ... WHERE excluded.punti > classifica.punti`.
3. Lettura della riga di `partite`: assente → 403; punteggio o livello diversi dalla richiesta → 409; `respinto` → 422.
4. Classifica aggiornata.

Un invio ripetuto, anche contemporaneo, trova la riga già usata e ottiene lo stesso esito. Anche un punteggio respinto consuma il gettone: altrimenti, ripetendolo più tardi, il tempo trascorso potrebbe farlo accettare.

### Query della classifica
```sql
WITH ordinata AS (
  SELECT giocatore, punti, livello, COUNT(*) OVER () AS totale,
         ROW_NUMBER() OVER (ORDER BY punti DESC, quando, giocatore) AS posizione
  FROM classifica),
mia AS (SELECT posizione FROM ordinata WHERE giocatore = ?1)
SELECT posizione, punti, livello, giocatore = ?1 AS tu, totale FROM ordinata
WHERE posizione <= 10 OR posizione BETWEEN (SELECT posizione FROM mia) - 1
                                       AND (SELECT posizione FROM mia) + 1
ORDER BY posizione;
```
Parità: prima chi ha registrato prima; nello stesso millisecondo decide l'impronta, così l'ordine non cambia mai tra due letture. Classifica vuota: nessuna riga, totale 0. Prova in SQLite locale: 114 casi (0, 1, 9, 10, 11, 12, 13 e 50 giocatori, in ogni posizione e non registrato), tutti uguali al risultato atteso; corretti anche invio ripetuto, 61º gettone, punteggio inferiore e respinto.

### Costi e limiti gratuiti
Limiti letti nella documentazione di Cloudflare il 2026-12-30: Workers 100.000 richieste al giorno e 10 ms di CPU per richiesta; D1 5 milioni di righe lette e 100.000 scritte al giorno, 500 MB per database. Si azzerano a mezzanotte UTC; oltre il limite il servizio dà errore, senza addebiti.

| Operazione | Righe lette | Righe scritte |
|---|---|---|
| Gettone | fino a circa 60 | 2 |
| Punteggio (con classifica) | circa 8 N | fino a 4 |
| Sola classifica | come sopra | 0 |
| Pulizia | tutte le `partite`, una volta al giorno | 2 per gettone |

N = giocatori in classifica. Una partita costa 2 richieste e circa 8 righe scritte: le scritture bastano per circa **12.000 partite al giorno**. Le letture sono il primo limite a crescere, perché la query ripassa più volte tutta la classifica. Misura con `meta.rows_read` sul D1 locale:

| Giocatori | Righe lette per classifica | Classifiche al giorno |
|---|---|---|
| 100 | 817 | circa 6.100 |
| 1.000 | 8.017 | circa 620 |

Se ogni giocatore facesse 5 partite al giorno, la quota finirebbe verso i 350 giocatori: **la query va cambiata prima di arrivare a 300**, o prima se le letture nel pannello di Cloudflare superano metà della quota. L'alternativa è leggere solo ciò che serve, nello stesso `batch`: totale e posizione con conteggi, primi 10 con `LIMIT`, precedente e successivo cercati sull'indice.

**Limite per rete.** 120 richieste al minuto per indirizzo IP, controllate prima di toccare il database con il binding `ratelimits`. L'IP è solo la chiave di questo contatore di Cloudflare: il codice non lo scrive in D1. Il contatore è approssimato e separato per ogni sede di Cloudflare: frena gli abusi, non li esclude. Prova su Cloudflare: di 150 richieste insieme, 115 passate e 35 respinte con 429. Chi volesse potrebbe esaurire le quote del giorno: la classifica si ferma, il gioco no.

### Plausibilità: misure e formula
Simulazione con la logica vera della 1.0.36, a passo di 1/60 s, controllando il punteggio **ogni 5 s** e non solo alla fine. `T` è il solo tempo di gioco meno 5 s, il caso peggiore: gettone arrivato tardi e nessuna pausa.

Punteggio massimo adottato (`docs/spec.md` §15.3, con gli altri controlli):

`P ≤ 26.000 × L + 1.500 × L × (L − 1) + (100 + 10 × L) × max(0, T − 106,5 × L)`

| Giocatore (844×390) | Partite | Livello mediano / massimo | Punti mediani / massimi | Quota massima, formula precedente | Quota massima, formula adottata |
|---|---|---|---|---|---|
| Debole | 1.000 | 2 / 6 | 22.450 / 78.430 | 66,5% | 59,9% |
| Medio | 1.000 | 5 / 13 | 69.240 / 276.360 | 64,3% | 58,0% |
| Buono | 1.000 | 9 / 17 | 148.180 / 425.910 | **71,7%** | 64,7% |
| Quasi perfetto | 1.000 | 10 / 19 | 181.110 / 459.060 | 65,7% | 59,8% |
| Quasi perfetto, ogni boss prolungato di 5 minuti | 200 | 16 / 17 | 781.360 / 858.890 | 53,6% | 43,9% |
| Buono, ogni boss prolungato di 5 minuti | 200 | 10 / 18 | 309.890 / 864.850 | 55,7% | 49,3% |

Le partite con il boss prolungato si fermano a 2 ore simulate: 91 su 200 e 25 su 200 non erano ancora finite. Nessuna partita respinta con nessuna delle due formule; nessuna viola tempo minimo, punti minimi o multipli di 10. Il tempo più breve è 1,085 volte il minimo. A 568×320 e 932×430 (1.800 partite) e a 30 e 120 passi al secondo (500) la quota della formula adottata non supera il 62,7%.

**Perché non la formula precedente** (23.000 per livello, 150 punti al secondo).
- Il picco è a fine livello 1, con Punti doppi al momento giusto: 17.440 punti a 120 s. Da qui 26.000 invece di 23.000, per restare sotto il 70% chiesto da CG.17.
- Prolungando il boss i punti al secondo crescono con il livello, quindi un coefficiente fisso di 150 non basta. Misura con armi indistruttibili, 20 minuti per prova, 20 prove per livello:

| Livello | 1 | 5 | 10 | 16 | 20 | 30 |
|---|---|---|---|---|---|---|
| Punti al secondo, massimo tra le prove | 35 | 70 | 106 | 147 | 177 | 251 |
| Quota di `100 + 10 × L` | 32% | 46% | 53% | 57% | 59% | 63% |

**Che cosa non ferma.** Al livello 1 il massimo accetta 26.000 punti anche subito, e chi aspetta con un gettone valido può dichiarare punteggi alti ma ammessi. È il limite noto del §15.5: per questo serve la cancellazione a mano. I giocatori simulati non coprono ogni strategia umana; il margine del 30% serve a questo.

Se cambiano punti o tempi in `CFG`, si rifà la misura e si aggiorna il server **prima** del gioco, senza stringere i limiti finché la versione precedente può essere ancora aperta.

### Lato gioco, in `index.html`
Sezione «Classifica globale», dopo i punteggi personali. `CFG` e il calcolo del punteggio non cambiano; in `update` c'è solo il tempo dell'avviso.

| Elemento | Compito |
|---|---|
| `RANK_URL` | indirizzo del server pubblico, senza barra finale |
| `RANK` | sito pubblico, attese (5 s gettone, 10 s classifica), giorni di validità del gettone |
| `RANK_MSG`, `DROP` | testi dei messaggi; errori dopo i quali il punteggio si elimina |
| `storedId()`, `playerId()` | leggono `torretta.giocatore`; solo la seconda lo crea, a inizio partita, scrivendo e rileggendo: `null` se la memoria non funziona |
| `ask(path, body, wait)` | `fetch` in `text/plain` con `AbortController`; non lancia mai errori, `status` 0 se non c'è una risposta valida |
| `startMatch()` | dopo `reset()` nel tocco d'avvio: crea `match` e chiede il gettone, senza far aspettare la partita |
| `endMatch()` | alla fine di `saveScore`: crea `world`, mette il punteggio in attesa e lo invia con `refreshRank()` |
| `loadPending()`, `setPending()`, `keepPending()`, `sendPending()` | punteggio in attesa: lettura, scrittura, scelta del migliore e invio, uno per volta |
| `refreshRank(w)` | invia ciò che è in attesa e completa la pagina finale |
| `retryRank()` | riprova all'apertura, con `online` e al ritorno in primo piano |
| `notice` | avviso a inizio partita, `{txt, t}`; `drawNotice` lo mostra per circa 5 s. `note` dura 1,6 s e non basta |
| `world` | classifica della pagina finale: `status`, `rows`, `total`, `msg` |
| `overLayout`, `noticeLayout` | misure di pagina finale e avviso, funzioni pure come `hudLayout` |

**Gettone in `match`.** `token` è `null` finché il server non risponde; `issue` dice perché la partita non entra in classifica:

| `issue` | Quando | Avviso |
|---|---|---|
| `memory` | `localStorage` non funziona: nessuna richiesta | subito, «Questo browser non salva i dati: …» |
| `offline` | `navigator.onLine` è falso all'avvio, o quando la richiesta fallisce o scade | entro 1 s, «Senza connessione: …» |
| `server` | dispositivo in rete e richiesta fallita, risposta di errore o nessuna risposta in 5 s | entro 1 s dal fallimento, o tra 5 e 6 s dall'avvio, «Classifica non raggiungibile: …» |

`issue` si decide una volta sola e non cambia più: a fine partita si ripete lo stesso testo e un gettone tardivo si scarta. I testi interi sono in `docs/spec.md` §15.1. Ogni risposta conserva il riferimento ai propri `match` e `world`: se nel frattempo è iniziata un'altra partita, non la tocca.

**Stati di `world`.** `status`: `load` → `ok` o `error`; dopo 10 s senza risposta è `error`, e una risposta successiva può ancora portarlo a `ok`. `msg` indica il messaggio: `memory`, `offline`, `server`, `pending`, `rejected`, `best` o nessuno. Il disegno legge soltanto `world` e `notice`; rete e memoria si usano solo a inizio e fine partita e nei nuovi tentativi.

**Punteggio in attesa.** `torretta.sospeso` = `{gettone, punti, livello, salvato}`, scritto **prima** dell'invio. Ne resta uno solo, il migliore; quello salvato da più di 7 giorni si scarta prima del confronto. Dopo la risposta si elimina solo se il gettone in memoria è ancora quello inviato. Si conserva con rete assente, attesa scaduta, 429, 5xx e origine non ammessa. Se la memoria non accetta la scrittura resta in `unsaved`, solo per la sessione.

**Punteggio in attesa rifiutato.** Se era già in attesa un punteggio più alto, `keepPending` tiene quello e la partita appena conclusa resta in `w.cur`. Quando il server rifiuta in modo definitivo il più alto, per esempio perché il gettone è scaduto, `refreshRank` mette in attesa e invia `w.cur`: così un punteggio valido non si perde per colpa di uno non valido. «Punteggio non registrato» compare solo se è rifiutato anche questo. `settle` svuota `w.cur` **appena** il server ha risposto su quel punteggio, cioè se lo ha registrato, se lo ha rifiutato o se ne ha accettato uno più alto: farlo più tardi, dopo un controllo di `wiping`, lascerebbe da inviare un punteggio già risolto. `w.cur` vive solo nella pagina: chiudendo il gioco prima della risposta si perde.

**Compatibilità.**
- Identificativo da `crypto.getRandomValues` (16 byte), non `randomUUID`: quest'ultimo manca su Safari meno recente e nelle prove da telefono via `http`. Per lo stesso motivo `AbortController` e non `AbortSignal.timeout`.
- `navigator.onLine` è affidabile solo quando dice «senza rete». Su iPhone `online` può non arrivare: per questo si riprova anche in altri momenti.
- Oltre la quota di Workers la pagina d'errore non ha le intestazioni CORS: il browser la presenta come una richiesta fallita. Per questo il testo si sceglie da `navigator.onLine`, non dal tipo di errore.
- Senza rete la pagina non si ricarica: il caso riguarda chi l'ha già aperta.

**Rischi.** Spazio della doppia pagina a 568×320; avviso sovrapposto a scritte o mirini; costo del testo su canvas con 13 righe, ridisegnate a ogni fotogramma, da controllare su un telefono lento; riquadri che cambiano altezza con le righe (CG.19), senza spostare il resto quando arriva la risposta. Da provare: Safari, gioco dalla schermata Home, Chrome su Android, modalità aereo prima, durante e alla fine.

### Prove in locale
Non servono account né rete: `wrangler dev` usa un database locale.
1. In `server/`: chiave finta in `.dev.vars`, poi `npx wrangler d1 execute torretta-classifica-prova --env prova --local --file=schema.sql`.
2. `npx wrangler dev --env prova --ip 0.0.0.0` (porta 8787). La pulizia si prova con `--test-scheduled`.
3. Dalla radice: `python3 -m http.server 8000`; aprire il gioco dal computer o dal telefono sulla stessa rete.

Il gioco usa il server pubblico **solo** se `location.hostname` è quello di GitHub Pages; altrimenti chiama la porta 8787 dello stesso computer. Le prove non possono quindi scrivere nel database pubblico. Aprendo il file direttamente la classifica risulta non raggiungibile.

Si verificano con uno script temporaneo CG.1-CG.3 e CG.13-CG.15; lato gioco server lento (oltre 5 s), spento, risposta persa e doppio invio.

### Pubblicazione
Sempre a mano, mai collegata al push. Il server va **prima** del gioco.
Account, sottodominio, database e chiavi esistono già. Comandi completi in `server/README.md`. Per una modifica al server:
1. `npx wrangler login`, se serve, autorizzato dall'utente nel browser.
2. Ambiente di prova: schema con `--remote` se è cambiato, `npx wrangler deploy --env prova`, verifica delle API.
3. Ambiente pubblico, con l'accordo dell'utente: stessi passi senza `--env`. Lì si controlla solo `/classifica`, che non scrive.
4. Solo dopo, se serve, commit e push di `index.html`.

Dopo la **prima** pubblicazione di un Worker l'indirizzo dà per alcuni minuti errori 404 e 500 intermittenti: si aspetta prima di provare e di pubblicare il gioco.

**Chiave.** `openssl rand -base64 32 | npx wrangler secret put CHIAVE_GETTONI` (con `--env prova` per la prova): non compare a schermo, nei file o nella cronologia. Non serve conservarla. Se si cambia, valgono solo i gettoni nuovi; la classifica resta. Finché manca, il server risponde 503.

**Tornare indietro.** `npx wrangler rollback` per il server; per il gioco un nuovo commit. Le modifiche allo schema devono restare compatibili con il Worker precedente.

### Verificato su Cloudflare
Nell'ambiente di prova, salvo dove indicato:
- gettone riusato con un altro punteggio, gettone di un altro giocatore e punteggi impossibili: respinti;
- 12 invii contemporanei con lo stesso gettone: una sola registrazione;
- corpo da 2 MB: 400;
- limite per rete attivo, ma approssimato (vedi «Costi»);
- circa 60 ms per ottenere un gettone, contro i 5 s di attesa massima;
- CORS del server pubblico: corretto.

**Da verificare:** righe lette sul D1 vero, perché le misure dei costi sono locali.

### Cancellare un punteggio sospetto
Dal sito di Cloudflare: database `torretta-classifica`, scheda della console. Prima si trova la riga:
```sql
SELECT giocatore, punti, livello, datetime(quando / 1000, 'unixepoch') AS ricevuto
FROM classifica ORDER BY punti DESC, quando LIMIT 20;
```
Poi si copia il valore di `giocatore` in entrambi i comandi:
```sql
DELETE FROM classifica WHERE giocatore = 'IMPRONTA';
DELETE FROM partite WHERE giocatore = 'IMPRONTA';
```
Il secondo impedisce a un invio ripetuto di rimettere il punteggio. Chi è stato cancellato può comunque tornare con una nuova partita, e si perde anche un suo eventuale migliore autentico. In caso di errore, Time Travel di D1 riporta l'**intero** database a un momento degli ultimi 7 giorni, compresi i dati che un giocatore ha cancellato nel frattempo: solo in casi gravi.

## Pagina «Privacy» e cancellazione dei dati (#25)
**Pubblicata con la 1.0.38 e approvata dall'utente dopo la prova.** Requisiti, testi e criteri in `docs/spec.md` §16, aspetto in `docs/design.md`.

### Server
`POST /cancella` (funzione `cancella`), corpo `{giocatore}`, risposta 200 `{cancellati}`: `true` se c'era almeno una riga in una delle due tabelle. Un solo `batch` di D1, quindi una sola transazione:
```sql
DELETE FROM classifica WHERE giocatore = ?1;
DELETE FROM partite WHERE giocatore = ?1;
```
`cancellati` si ricava da `meta.changes` dei due comandi. Schema invariato: bastano la chiave di `classifica` e l'indice `partite_giocatore`.

- **Errori:** quelli esistenti. 400 se il codice manca o non è valido, 403 per l'origine, 429 per il limite di rete, 503 per D1, quota o chiave. Ripetere la richiesta non è un errore: 200 con `cancellati: false`.
- **CORS e registri:** come gli altri percorsi. Il codice sta solo nel corpo e non si scrive nei registri.
- **Limiti:** basta quello per rete, 120 richieste al minuto. Cancellando si azzera anche il conteggio orario dei gettoni: non apre un abuso nuovo, perché chiunque può già presentarsi con un codice diverso.
- **Costo:** circa una riga letta e una scritta per ogni riga cancellata (misura locale: 102 partite, 102 lette e 102 scritte).

### Richieste che arrivano dopo la cancellazione
Interrompere `fetch` non garantisce che la richiesta non arrivi al server.

| Richiesta in ritardo | Che cosa succede |
|---|---|
| `/punteggi` con un vecchio gettone | la riga in `partite` non c'è più: 403, nessuna riga in classifica |
| `/punteggi` insieme a `/cancella` | le transazioni si eseguono una dopo l'altra: in entrambi gli ordini non resta nulla in classifica |
| `/partite` | crea una riga con impronta e ora. Nessuno ne ha ricevuto il gettone, quindi non può diventare un punteggio; la pulizia la elimina entro circa 8 giorni |

**Scelta: nessuna difesa in più per `/partite`.** È il limite già ammesso dal §16.5 e la classifica non ne risente. Un elenco dei codici cancellati lo eviterebbe, ma conserverebbe proprio l'impronta di chi ha chiesto di cancellarla. L'attesa delle richieste in viaggio, lato gioco, rende il caso raro.

### Lato gioco
| Elemento | Compito |
|---|---|
| `page` | `null`, oppure `{view, at}`: vista e istante in cui è comparsa. Viste: `text`, `ask` (conferma), `wait` e gli esiti `done`, `none`, `offline`, `server`, `memory` |
| `showPage(view)` | cambia vista; per 0,7 s (`PAGE_WAIT`) i pulsanti non sono attivi |
| `PRIVACY_TEXT`, `PAGE_MSG`, `ISSUES_URL` | testi e indirizzo delle issue |
| `pageLayout`, `pageText`, `pageButtons`, `drawPage` | misure, testo nel corpo più grande che entra, pulsanti, disegno |
| `privacyBtn`, `drawPrivacyBtn` | pulsante «Privacy», sopra l'Audio |
| `pageAction(e)`, `pressed` | pulsante sotto il dito; quello su cui il dito è sceso |
| `storedId()` | legge il codice, senza crearlo |
| `playerId()` | lo crea se manca: la usa **solo** `startMatch` |
| `wipe()`, `wiping` | cancellazione; blocco delle altre richieste mentre è in corso |
| `forget(id)` | toglie codice, punteggio in attesa e gettone dal browser |
| `storageWorks()` | prova di scrittura con una chiave temporanea |

`page` è separata da `state`: si apre solo con `start` o `over`. In `draw` viene dopo «Ruota il telefono» e copre la schermata sotto.

**Sequenza di `wipe()`**, dopo la conferma:
1. Codice assente: se `storageWorks()` fallisce, esito `memory`; altrimenti toglie un eventuale punteggio in attesa ed esito `none`. Nessuna richiesta. La prova di memoria serve solo qui: se il codice si legge, la memoria c'è.
2. `navigator.onLine` falso: esito `offline`, subito.
3. `wiping = true` e vista `wait`. `sendPending`, `refreshRank` e `retryRank` non iniziano richieste, `keepPending` non scrive.
4. Aspetta insieme `match.ready` e `sending`, poi chiama `/cancella`.
5. Solo con 200 e `cancellati` booleano: `forget(id)`, poi esito `done` o `none`. In ogni altro caso esito `server`: il codice non si tocca.
6. `wiping = false` in ogni caso. Con esito `server`, se `world.cur` c'è ancora, `keepPending(world.cur)` lo mette in attesa: è il punteggio appena concluso, che la cancellazione ha fermato prima dell'invio. Senza questo passo resterebbe solo nella pagina. Se in attesa ce n'è uno più alto, resta quello.
7. A fine partita, se la cancellazione è riuscita, crea un `world` nuovo e ricarica la classifica.

**Attese.** Non c'è un limite in più: valgono quelli delle richieste già partite (5 s il gettone, 10 s l'invio) e i 10 s di `/cancella`. Con il server muto l'esito arriva di solito in circa 17 s, perché l'invio è già iniziato quando si conferma; al massimo in 20 s, se un nuovo tentativo parte proprio prima della conferma.

**Punti da non rompere**
- `wiping` si controlla dopo ogni `await` che precede un'altra richiesta. L'invio già partito può invece completarsi e aggiornare la memoria.
- `startMatch` **non** controlla `wiping`: lo protegge la pagina, che durante l'attesa blocca i tocchi e non ha pulsanti. Se un giorno la partita potesse iniziare in altro modo, il controllo va aggiunto.
- `world` si sostituisce, non si modifica: una vecchia lettura ancora in viaggio scrive nel proprio oggetto e la vecchia riga «Tu» non ricompare.
- `ask` accetta una risposta 200 solo se contiene `gettone`, `righe` o `cancellati`: un percorso nuovo va aggiunto lì.
- `keepPending(world.cur)` va chiamata **dopo** `wiping = false`, altrimenti non scrive, e **solo** con esito `server`: dopo una cancellazione riuscita rimetterebbe in attesa un dato cancellato.
- Se il server ha cancellato ma la risposta si è persa, il punteggio rimesso in attesa riceve 403 e si elimina: in classifica non torna nulla.
- Se il server non conferma, non parte alcun tentativo immediato. Riprendono poi quelli normali (`online`, ritorno in primo piano, partita successiva).
- Se il gioco si chiude durante l'attesa, il codice resta. Se il server aveva già cancellato, il vecchio invio riceve 403 e si elimina.

**Più schede.** La memoria è comune, le variabili no.
- Se durante l'attesa un'altra scheda ha già creato un giocatore nuovo, `forget` conserva il suo codice e il suo punteggio in attesa: toglie solo ciò che appartiene al codice cancellato.
- Una partita del vecchio giocatore aperta altrove finisce con il codice assente, e `sendPending` elimina il punteggio senza inviarlo, oppure con quello nuovo, e il server risponde 403. In entrambi i casi «Punteggio non registrato».

**Tocchi.** `pointerdown` memorizza il pulsante in `pressed` ed esce, senza schermo intero né avvio della partita; l'azione parte sul `click`, solo se il dito si alza sullo stesso pulsante. Così il tocco non passa alla vista appena comparsa e il telefono lascia aprire GitHub (`window.open` con `noopener`). `touchmove` non si blocca quando il dito è sceso su un pulsante della pagina o su «Privacy», perché annullerebbe il `click`; scorrimento e zoom restano esclusi da `touch-action: none`. Dopo «Chiudi» passano 0,7 s prima che un tocco avvii la partita.

### Compatibilità e pubblicazione
| Combinazione | Effetto |
|---|---|
| Gioco 1.0.37 con il server attuale | nessun cambiamento: il percorso è solo aggiunto |
| Gioco 1.0.37 ancora aperto in un'altra scheda | il vecchio punteggio è respinto con 403. A fine partita quella versione crea però un codice nuovo già per leggere la classifica, senza dati sul server finché non si gioca ancora |
| Gioco 1.0.38 con un server precedente, per esempio dopo un `rollback` | `/cancella` dà 400: «Cancellazione non confermata», nulla cambia |

Ordine per ogni modifica: **server di prova**, con verifica di PR.5, PR.7 e PR.10; **server pubblico**, dove si controllano solo `/classifica` e una `/cancella` con un codice casuale mai usato; infine **gioco** e README.

**Ripristino del database.** Time Travel riporterebbe anche i dati cancellati nel frattempo, e non c'è modo di sapere quali: va usato solo in casi gravi. Per un errore su poche righe si reinseriscono quelle. L'avvertenza è anche in `server/README.md`.

### Prove
Prototipo temporaneo di `/cancella`, con gli stessi comandi del server, sul D1 locale, fuori dal repository:
- cancellate insieme la riga in classifica e le partite; dati dell'altro giocatore invariati, totale da 2 a 1;
- richiesta ripetuta: 200 con `cancellati: false`; sole partite: `true`;
- vecchio invio ripetuto e gettone mai usato: 403, nessun ritorno in classifica;
- `/partite` in ritardo: una riga in `partite`, classifica invariata;
- 40 prove con invio e cancellazione insieme: nessuna riga rimasta in classifica;
- errore nel secondo comando: annullato anche il primo;
- codice assente o non valido 400; origine diversa o assente 403.

Codice della classifica estratto da `index.html`, con risposte del server simulate: un punteggio più alto in viaggio, uno più basso appena concluso e la cancellazione avviata nel mezzo.

| Punteggio più alto | Cancellazione | Che cosa resta in attesa |
|---|---|---|
| rifiutato | non confermata | quello appena concluso, poi inviato una volta |
| accettato | non confermata | niente |
| senza risposta | non confermata | il più alto |
| rifiutato o senza risposta | confermata | niente, e nessun invio successivo |

**Da provare sul telefono:** apertura di GitHub da Safari, dal gioco nella schermata Home e da Chrome a schermo intero; trascinamento a partire da un pulsante della pagina, che non deve scorrere, ingrandire o ricaricare.

## Icona del gioco (#26)
**Pubblicata con la 1.0.39, in attesa della prova dell'utente sul telefono.** L'utente ha scelto la proposta C, «la torretta al tramonto». Disegno in `docs/design.md`, criteri in `docs/spec.md` §17.

### Nessun file in più
Le immagini sono incorporate come testo (`data:`) nei due file esistenti.

| Dove | Che cosa | Per chi |
|---|---|---|
| `index.html`, `<link rel="icon">` | un solo SVG semplificato; una media query toglie le fasce colorate sotto i 24 px | scheda del browser |
| `index.html`, `<link rel="apple-touch-icon">` | PNG 180×180 | schermata Home di iPhone |
| `manifest.webmanifest`, `icons` | PNG 192×192, `purpose` `any` | Android e altri |
| `manifest.webmanifest`, `icons` | PNG 512×512, `purpose` `any maskable` | Android: icona adattiva e schermata d'avvio |

| Immagine | Byte | Caratteri come testo |
|---|---|---|
| SVG | 777 | |
| PNG 180 | 6.615 | 8.842 |
| PNG 192 | 7.166 | 9.578 |
| PNG 512 | 42.761 | 57.038 |

`index.html` passa da 155.055 a 165.044 byte, `manifest.webmanifest` da 200 a 66.998. L'avvio non cambia: mediana 62,7 ms prima, 60,3 dopo.

- **Disegno unico per i telefoni.** Quadrato pieno fino ai bordi, senza trasparenze né angoli arrotondati: il ritaglio lo fa il telefono. Ciò che conta sta nel cerchio centrale di raggio 40% del lato, la zona sicura delle icone «maskable». Per questo il 512 serve a entrambi gli usi: di norma `any maskable` è sconsigliato perché aggiunge margine, ma qui il margine è già nel disegno.
- **Fasce colorate a 16 px.** Nella scheda di Chromium restano visibili nonostante la media query. Differenza accettata dall'orchestratore.
- **Colori.** 180 e 192 hanno i colori ridotti. Il 512 è a colori pieni: con 256 colori pesava meno della metà, ma nel sole e nel cielo si vedevano bande.
- **Rischio su Android.** Quando Chrome installa il gioco, l'app creata contiene anche gli indirizzi delle icone, e qui l'indirizzo è l'immagine intera: 57.038 caratteri per il 512. Non risulta un limite documentato. Se l'installazione fallisse o l'icona mancasse, la prima cosa da provare è un 512 più leggero, prima dei file a parte.
- **PNG e non SVG per i telefoni.** L'SVG nel manifest ha funzionato su iPhone nella prova, ma Chrome su Android manda al servizio che crea l'app i dati di un'icona `data:` così come sono: con un SVG l'esito non è verificato.
- **Statica e non da canvas.** Una `apple-touch-icon` creata con canvas ha funzionato nella prova, ma il manifest non può usarla e aggiungerebbe codice all'avvio.
- **Rifare le immagini.** Si ricavano dal disegno di `docs/design.md` con script temporanei, fuori dal repository. Se cambia il disegno si rifanno tutte e quattro.

### Che cosa funziona
| Caso | Esito | Fonte |
|---|---|---|
| iPhone, `apple-touch-icon` `data:` PNG o da canvas | **funziona** | prova su simulatore iOS 26.5 |
| iPhone, `icons` del manifest `data:`, PNG o SVG | **funziona** | prova su simulatore iOS 26.5 |
| iPhone con iOS 18 o precedente | **probabilmente no**: comparirebbe una lettera su sfondo colorato. **Limite accettato dall'utente** | nel codice di WebKit le icone `data:` sono accettate dal febbraio 2025; ci sono nel ramo di Safari 26, non in quello di Safari 18.4-18.6. Non provato |
| Chrome, manifest con PNG `data:` | nessun errore, gioco installabile. Senza `icons`, come fino alla 1.0.38, mancava un'icona adatta | prova su Chrome 159 per computer |
| Chrome Android, installazione | **dovrebbe funzionare**: il codice prevede le icone `data:` | codice di Chromium. Da provare |
| Scheda del browser, SVG `data:` | SVG ammesso da Chrome e da Safari 26 in poi; prima nessuna icona | caniuse; WebKit 27.3 la carica anche come `data:` |

Se ci sono entrambe, su iPhone `apple-touch-icon` ha la precedenza sul manifest (WebKit). iPhone ignora `purpose`.

### Icona già aggiunta e dati salvati
| | iPhone | Android (Chrome) |
|---|---|---|
| L'icona già presente si aggiorna? | **No**: cambiata l'icona nel manifest e riaperto due volte il gioco, è rimasta la vecchia (simulatore 26.5) | **Forse, dopo qualche giorno**, solo se è installato come app: Chrome controlla il manifest circa una volta al giorno, aggiorna con telefono in carica e Wi-Fi e può chiedere conferma. Fino alla 1.0.38 il manifest non aveva icone, quindi può essere un semplice collegamento: in quel caso va riaggiunto |
| Togliere l'icona cancella i dati? | **Sì.** Il telefono avvisa: «Rimuovendo il segnalibro, ne eliminerai anche tutti i dati». Riaggiunto il gioco, `localStorage` era vuoto | **Di norma no**: i dati stanno nel profilo di Chrome, condivisi con il browser. Si perdono cancellando i dati del sito o di Chrome |

**Su iPhone** ogni icona ha una memoria propria, separata da Safari e dalle altre copie. Togliere e riaggiungere il gioco fa quindi perdere punteggi personali, scelta dell'audio e codice della classifica globale: si diventa un giocatore nuovo e la vecchia riga resta in classifica, senza più modo di cancellarla dal gioco.
- **Non consigliare** di rifare l'icona senza dirlo. Chi tiene ai propri dati conserva quella vecchia: il gioco funziona uguale.
- Chi vuole comunque la nuova, e non vuole lasciare la vecchia riga, usa prima «Cancella i miei dati» nella pagina «Privacy».
- Aggiungere una seconda icona senza togliere la prima non cancella nulla, ma la nuova copia parte da zero.

### Se Android non mostrasse l'icona
Prima si prova un 512 sotto i 32.000 caratteri. Se non basta, si propongono file PNG veri, `icona-192.png` e `icona-512.png`, per il manifest. È un'eccezione alla regola del file unico e la decide l'utente. Per iPhone non serve: iOS 26 accetta l'icona incorporata e le versioni precedenti non interessano.

### Da provare sul telefono
1. iPhone con iOS 26 o successivo: icona nell'anteprima di «Aggiungi a Home» e poi sulla schermata. Si può fare **senza togliere** quella esistente.
2. Android: «Installa app», icona con il ritaglio del telefono, schermata d'avvio.
3. In entrambi: avvio a schermo intero e in orizzontale come prima.

Si pubblica con un normale push: il server non c'entra.

## Qualità: stato attuale
- **Nessun test automatico**, nessun `package.json`. La verifica si fa a mano sul telefono.
- La simulazione **non è separata dal disegno**: sta nello stesso file, usa `W` e `H` e genera particelle e suoni.
- La casualità del gioco usa `Math.random` senza seed; `srnd` (con seed) serve solo a scenario e sprite.
- Non c'è un invito per chi apre il gioco da desktop.

La logica si può comunque eseguire in Node senza modificare il gioco (vedi scheda #5). Portare script o test nel repository resta una decisione dell'utente.

## Pubblicazione
GitHub Pages serve la radice di `main` (repository pubblico). Ogni push pubblica tutti i file versionati, `docs/` compresa. Il server della classifica non si pubblica con il push (vedi «Classifica globale»).
