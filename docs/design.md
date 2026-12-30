# Design

Descrive l'interfaccia della versione 1.0.39. Quella della 1.0.38 è approvata dall'utente dopo la prova (#21, #5, #23, #24 e #25 comprese). **L'icona del gioco (#26), pubblicata nella 1.0.39, è in attesa della prova dell'utente.**

## Schermate
| Schermata | Contenuto |
|---|---|
| Iniziale | titolo, versione, istruzioni dei pollici, «Tocca per iniziare», suggerimento per iPhone, nota sulla privacy (#24), pulsanti «Privacy» (#25) e Audio |
| Gioco | scenario, nemici, armi, mirini, HUD; all'inizio, se serve, l'avviso che il punteggio non entrerà nella classifica globale (#24) |
| Promozione | fino a tre carte con icona, nome, effetto e scritta del livello (vedi «Carte delle promozioni») |
| Fine partita (#24) | a sinistra «Torretta distrutta», versione, «I tuoi punteggi», «Tocca per rigiocare» e suggerimento per iPhone; a destra «Classifica globale»; pulsanti «Privacy» (#25) e Audio |
| Privacy (#25) | testo sui dati, «Cancella i miei dati», «Scrivi su GitHub», «Chiudi»; poi conferma, attesa ed esito della cancellazione |
| Verticale | «Ruota il telefono» |

### Carte delle promozioni
Dall'alto: icona, nome, effetto e, in basso, la scritta del livello (#23), che dice che cosa succede scegliendo la carta e non si confonde con il livello già posseduto.

| Potenziamento | Scritta |
|---|---|
| Non ancora posseduto | «Nuovo» |
| Al livello 1 | «Livello 1 → 2» |
| Al livello 2 | «Livello 2 → 3» |
| Riparazione d'emergenza | «Una volta sola», mai «Nuovo» |

- Al livello 3 la carta non viene più offerta.
- Aspetto: centrata, base a `13 × f` dal fondo della carta, corpo `12 × f`, peso 600, `#9ccc65`; `f` è la riduzione dei testi sugli schermi piccoli (`drawPick`). Contrasto sulla carta circa 7:1.
- Spazio misurato con tre carte: la scritta sta nella carta e dista dalla descrizione almeno 27 px a 568×320 e 62 px a 844×390, dal fondo della carta 11 e 12 px. Il caso più stretto è «Una volta sola».
- La resa della freccia «→» dipende dal carattere di sistema.
- Il significato è nel testo, non nel colore. Le carte hanno un fondo proprio: scenari e livree non incidono. Nessun suono nuovo.

## Gesti
- Trascinare: muove il mirino in modo relativo, senza coprirlo con il dito.
- Tenere premuto: spara. Alzare: ricarica.
- Toccare: avvia, sceglie una carta, rigioca.
- Contro i tocchi involontari: 0,7 s sulle carte, 0,8 s a fine partita.

## HUD
- In alto ai lati: barre della vita «Sinistra» e «Destra», rosse dal 35%; «Fuori uso» se distrutta.
- In alto al centro: livello e punteggio, con i bonus a tempo ai lati (icone con anello).
- In basso: plancia della torretta, con sei alloggiamenti per i potenziamenti; col boss, sopra, targa con nome e barra della vita. Barrette sulle parti vulnerabili.
- Mirino: arancio a sinistra, turchese a destra; l'anello mostra i colpi, rosso sotto il 25%, «Ricarica» a vuoto.

## Bonus a tempo e plancia: schede #22 e #21
Disposizione in `docs/architettura.md`.

### Bonus a tempo ai lati del punteggio (#22)
Approvati dall'utente. Criteri in `docs/spec.md` §11.2.

Dal basso verso l'alto, con `d` = diametro totale e `col` = colore del bonus in `TIMED`:
1. Disco `#101c2bb8`, raggio `d / 2`.
2. Anello vuoto `#0006` e, sopra, anello pieno `col`: spessore `0,11 × d` (2,2 px a 568×320), raggio `d / 2` meno mezzo spessore, estremità `butt`. La parte piena va dall'alto in senso orario per la frazione di tempo rimasta, come nel mirino.
3. Icona `col`, riquadro 64×64 ridotto a `0,7 × d` (14 px a 568×320), senza contorno, alone od ombra.

Nessun lampeggio alla scadenza. Il tempo si legge dalla lunghezza dell'anello e il tipo dalla sagoma, non solo dal colore.

| Bonus | Sagoma piena (coordinate nel riquadro 64×64, y verso il basso) |
|---|---|
| Fuoco (`rapid`) | Fiamma a due punte. Da (4,−30), curve di Bézier: (8,−16) (22,−10) (22,8); (22,21) (12,29) (0,29); (−12,29) (−22,21) (−22,8); (−22,−3) (−15,−8) (−12,−16); (−9,−12) (−7,−9) (−5,−7); (−2,−14) (3,−20) (4,−30) |
| Mirino (`wide`) | Disco centrale di raggio 6 e quattro tacche larghe 8, da 14 a 30 dal centro. Niente cerchio: si confonderebbe con l'anello |
| Scudo (`shield`) | Cupola sopra una torretta, come l'effetto in gioco: semicerchio in alto, centro (0,9), raggio 21, tratto 8; base da (−25,9), 50×8, angoli 2; semidisco pieno, centro (0,9), raggio 9 |
| x2 (`double`) | Testo «x2», peso 800, corpo 42, centrato, base a y = 15, larghezza massima 52 |
| Flak (`flak`) | Scoppio: stella a 8 punte, raggi 30 e 14 alternati, prima punta in alto |

- Scudo e Corazza: cupola larga azzurra contro scudo araldico d'acciaio con croce.
- Fuoco e Canne migliorate: fiamma verticale piena contro due canne grigie oblique.

### Plancia della torretta (#21)
Scelta dall'utente (proposta 2, con altezza inferiore). Approvata dopo la prova della 1.0.36, armi sempre davanti comprese. Criteri in `docs/spec.md` §13.

**Idea.** Un pannello blindato, del verde delle armi, sale dal bordo inferiore e unisce le due mitragliatrici: le icone sono incassate nel metallo, quindi allineate a qualcosa. È visibile per tutta la partita.

| Misura, px | 568×320 | 667×375 | 844×390 e 932×430 |
|---|---|---|---|
| Altezza del pannello | 24 | 28 | 34 |
| Larghezza della fila | 184 | 212 | 248 |
| Alloggiamento | 29 × 19,5 | 34 × 21,5 | 38 × 21,5 |
| Spazio tra alloggiamenti | 1,5 | 1,5 | 4 |
| Icona | 18 | 20 | 20 |

I 34 px degli schermi allungati lasciano posto alla linea bianca degli iPhone: può sfiorare il fondo delle icone, mai i numeri.

**Pannello.**
- Sfumatura verticale `#7d8768`, `#5f6a4e`, `#353d2c`; contorno `#0b0e10` di 1 px; spigolo superiore in luce `#d3d8bd90`; un bullone per lato, accanto alla fila.
- Bordo superiore piatto al centro, smussato ai lati, poi in discesa fino a un quarto dell'altezza ai bordi dello schermo. Prosegue 20 px fuori schermo: con le scosse non si scopre lo sfondo.
- Ordine di disegno, dal fondo: plancia con gli alloggiamenti, targa del boss, particelle (fumo, fuoco, scintille), armi, cupola dello Scudo; poi vignettatura e grana; sopra, mirini e «Ricarica».
- Le armi stanno sempre davanti: plancia e targa non ne nascondono mai una parte. A riposo icone, numeri e targa sono liberi; un'arma puntata verso il centro può coprirli finché resta lì.
- Si muove con le armi durante le scosse.

**Alloggiamenti.** Sei, uguali, su una riga: Canne, Corazza, Meccanico, Caricatore, Ricarica, Emergenza. Angoli di raggio 3,5, contorno `#14181b`, labbro inferiore in luce `#c9cfb04d`, che dà l'effetto incassato.

| Stato | Aspetto |
|---|---|
| Mancante, o Emergenza usata | Coperchio verde, da `#363e2c` a `#4a543c`, con una vite al centro |
| Posseduto | Fondo scuro, da `#0b1118` a `#1b2733`, icona e livello a destra |
| Emergenza pronta | Fondo scuro, icona centrata senza numero |

- Numero: 12 px, peso 700, `#fff4d6`, con l'ombra di `text`, 2 px dopo l'icona, base a metà icona + 5 px.
- Icone: stesso disegno di `PERM_ICONS` e stesso contorno della carta, senza l'alone caldo, che sporcherebbe il fondo vicino al numero. Alcune escono di poco dal riquadro 64×64: la copia pre-calcolata è di 72×72 unità.

**Targa del boss.** Solo con il dirigibile in primo piano: acciaio (`#4f5a61`, `#39424a`, `#262d32`), alta 22 px, larga quanto la fila, angoli superiori smussati e due bulloni. Poggia sul pannello, che non si sposta. Contiene «Dirigibile corazzato» (12 px) e, sotto, la barra della vita alta 6 px, `#e4572e` su fondo scuro.

**Limiti noti delle icone a 18 px** (1 px = 3,6 unità); si cambiano solo con l'ok dell'utente, insieme alla carta:
- Meccanico, rischio più alto: denti di 1,5 px e chiave che copre il centro dell'ingranaggio.
- Caricatore: le tre cartucce distano 0,5 px e si fondono; resta la sagoma.
- Canne: spariscono i fori; il tamburo verde scuro stacca poco dallo sfondo.
- Corazza, Ricarica, Emergenza: perdono solo dettagli secondari.

### Controlli
- Schermi piccoli: a 568×320 ogni parte delle icone dei bonus è spessa almeno 1,7 px, salvo le punte e il testo «x2» (circa 9 px di corpo).
- Cielo e pollici: i bonus restano nella fascia alta già occupata dal punteggio; la plancia, targa compresa, occupa al massimo 56 px dal fondo (46 a 568×320), sotto il cielo di arrivo, e non intercetta i tocchi.
- Scenari e livree: i bonus hanno un disco scuro proprio; plancia e targa sono opache, quindi non dipendono da cielo e nemici.
- Contrasti calcolati sui colori, prima di vignettatura e grana: numeri sul fondo almeno 13:1, nome del boss sulla targa almeno 6:1, parte piena e vuota della barra circa 5:1.
- Alloggiamenti aperti e chiusi si distinguono anche senza colore: icona su fondo scuro contro vite su coperchio più chiaro.
- Audio: nessun suono nuovo; la raccolta mantiene suono e scritta.

## Nuovi nemici (#5)
Pubblicati dalla versione 1.0.35 e approvati dall'utente dopo la prova della 1.0.36. Criteri in `docs/spec.md`, scheda #5. Misure e contrasti sono calcolati. Coordinate in raggi dell'aereo (`r = radius(p)`), y verso il basso; `s` = ±1 per i due lati.

### Caccia in picchiata
**Idea.** Il caccia normale è di fronte: ali larghe e piatte, niente fusoliera. Quello in picchiata è visto **dall'alto, col muso verso l'arma**: una croce con fusoliera lunga e piani di coda. La forma si legge già a 10 px di raggio (avviso a 568×320).

**Sagoma.** Muso verso +y. Ogni y si moltiplica per `q`, l'accorciamento prospettico; il cofano resta tondo. Ordine di disegno:

| Parte | Coordinate | Colore |
|---|---|---|
| Piani di coda | (s·0,04; −0,82) (s·0,52; −0,98) (s·0,54; −1,12) (s·0,04; −1,16) | `C('#a3ab97')` |
| Ali | (s·0,12; 0,52) (s·0,55; 0,50) (s·1,38; 0,18) (s·1,42; 0,02) (s·1,30; −0,08) (s·0,55; 0) (s·0,12; −0,06) | sfumatura dal bordo d'attacco (y 0,52) a quello d'uscita (y −0,08): `C('#b6bea9')`, `C('#a3ab97')`, `C('#6b725f')` |
| Fasce, solo se c'è `mark` | (s·1,02; 0,319) (s·1,20; 0,249) (s·1,20; −0,067) (s·1,02; −0,05) | `mark` |
| Fusoliera | (±0,10; 1,02) (±0,17; 0,72) (±0,16; 0,10) (±0,06; −1,18) | sfumatura orizzontale da x −0,17 a 0,17: `C('#5d6553')`, `C('#b6bea9')`, `C('#5d6553')` |
| Cofano | disco (0; 0,85), raggio 0,20 | `C('#596150')` |
| Dall'alto (`q` ≥ 0) | tettuccio: ellisse (0; 0,22), semiassi 0,09 × 0,26·abs(q); deriva: linea (0; −0,72)-(0; −1,22), spessore 0,05 | vetro `#e6f3f7`-`#56788a`; `C('#272c23')` |
| Dal basso (`q` < 0) | due carrelli carenati: ellissi (s·0,50; 0,30), semiassi 0,08 × 0,20·abs(q) | `C('#3a4135')` |
| Elica | ellisse (0; 1,05), semiassi 0,42 × 0,42·√(1−q²), minimo 0,05; ogiva: disco di raggio 0,08 | `rgba(225,228,226,.22)`; `#d8a53c` |

- Contorno `#141712`, spessore `max(1 px, 0,05 r)`, su piani di coda, ali, fusoliera e cofano: tinta chiara e bordo scuro insieme staccano sia dai cieli scuri sia da quelli chiari.
- Foschia ridotta: fattore 0,35 invece di 0,7.

**Assetto.** `φ = atan2(−(tx − x)·W, (0,82 − y)·H)`, con `tx` 0,2 o 0,8: è la rotazione che punta il muso sull'arma, al massimo circa 40° dalla verticale. Si calcola alla comparsa e non cambia più, nemmeno se l'arma viene distrutta. L'inclinazione legata a `vx` dei caccia normali non si applica.

| Fase | Rotazione | `q` | Movimento e scala |
|---|---|---|---|
| Avviso, 1,2 s | da `φ ∓ 70°` (dal lato che riduce l'angolo) a `φ` in 0,8 s, rallentando; poi 0,4 s in mira | 0,9 | fermo sul posto, `z` 0,85; un riflesso alla comparsa: particella `flash`, raggio 1,5 r, 0,3 s |
| Picchiata, 2,4 s | `φ` | 0,9 | sulla retta verso (`tx`; 0,82), accelerando, fino a y 0,475 (`diverLow`); `z` da 0,85 a 0,25 |
| Risalita, 1 s | da `φ` a 0 in 0,5 s | `0,9·cos(π·min(1, t/0,5))`: da 0,9 a −0,9 | richiamata senza scatti: scende ancora fino a y 0,505 al massimo, poi sale accelerando fino a y −0,12, mentre lo spostamento laterale si smorza; `z` da 0,25 a 0,12. Si vede il ventre, muso in alto |

**Scie.** Solo in picchiata, da ogni estremità alare (s·1,38; 0,10·q, ruotata di `φ`): circa 45 particelle al secondo per ala, `kind: 'smoke'`, `tint: '#f4f1e8'`, raggio `max(1,6 px; 0,1 r)`, `a` 0,9, vita 0,5 s, ferme. Sono circa 45 particelle per aereo, 90 con due, sul limite comune di 500.

**Abbattuto.** Il relitto conserva sagoma, `q` e rotazione del momento, poi gira come gli altri.

### Bombardiere scortato
- **Vista di fianco per la scorta**, con il muso nel verso di volo. Quella frontale sembrerebbe scivolare di lato e, a 2,6 raggi, le ali toccherebbero la coda del bombardiere. Così fianco = in formazione, fronte = libero.
- Bombardiere e caccia in fila, alla stessa altezza e alla stessa `z`. Tra le sagome restano circa 6 px a 390 di altezza, 5 px a 320.
- Il gruppo entra ed esce tutto da fuori schermo: nessun caccia appare o sparisce in vista.
- **Rottura.** I superstiti virano in 0,5 s: `k` da 0 a 1, larghezza scalata di `max(0,3; abs(cos(π·k)))`, vista di fianco fino a `k` = 0,5 e poi frontale. Centro e raggio non fanno salti; intanto il caccia comincia ad avvicinarsi come quelli normali.

Caccia di fianco (muso verso +x, specchiato come `drawBomber`), in ordine di disegno:

| Parte | Coordinate | Colore |
|---|---|---|
| Deriva | (−0,82; −0,10) (−1,08; −0,46) (−1,28; −0,46) (−1,22; −0,04) | `C('#424a3c')` |
| Fascia sulla deriva | (−0,964; −0,30) (−1,022; −0,38) (−1,269; −0,38) (−1,257; −0,30) | `mark`, se c'è |
| Tettuccio | mezza ellisse superiore, centro (0,08; −0,18), semiassi 0,26 × 0,17 | vetro, come `drawFighter` |
| Fusoliera | da (1,12; −0,02), Bézier (1,08; −0,20) (0,80; −0,24) (0,50; −0,22); linee (−0,90; −0,10) (−1,20; −0,08) (−1,20; 0,02); quadratica (−0,50; 0,20) (0,30; 0,22); Bézier (0,80; 0,24) (1,10; 0,16) (1,12; −0,02) | sfumatura verticale da −0,24 a 0,24: `C('#a3ab97')`, `C('#5d6553')`, `C('#272c23')` |
| Fascia in fusoliera | (−0,78; −0,11) (−0,64; −0,122) (−0,64; 0,09) (−0,78; 0,075) | `mark`, se c'è |
| Stabilizzatore | ellisse (−1,08; −0,06), semiassi 0,22 × 0,035 | `C('#3a4135')` |
| Ala vicina | (0,42; 0,06) (0,02; 0,30) (−0,28; 0,30) (−0,12; 0,08) | sfumatura verticale da 0,06 a 0,30: `C('#7d8571')`, `C('#3c4236')` |
| Elica e ogiva | ellisse (1,18; −0,02), semiassi 0,03 × 0,42; disco (1,16; −0,02), raggio 0,07 | `rgba(225,228,226,.22)`; `#8a6a1c` |

### Scritte
«Caccia in picchiata!» all'inizio dell'avviso; «Bombardiere scortato!» quando il primo aereo del gruppo entra nello schermo. Ognuna compare solo la prima volta in ogni partita. Entrambe come «Caccia di scorta!»: `#ff8a5c`, x 0,5, y 0,62, corpo 18, 1,6 s.

### Controlli
- Schermi piccoli: a 568×320 il caccia in picchiata nell'avviso ha apertura alare di circa 29 px e lunghezza di circa 21 px.
- Cielo e pollici: nessun elemento fisso nuovo; le scritte stanno al centro, sopra la plancia; quella della picchiata svanisce 0,4 s dopo l'inizio della discesa.
- Livree e scenari: a inizio, metà e fine discesa, almeno uno tra tinta chiara e contorno ha un contrasto di circa 2,5:1 o più con il cielo, in tutte le 15 combinazioni. Il calcolo esclude nuvole, bagliore del sole e vignettatura: serve la verifica su immagini.
- Le scie sul cielo chiaro dell'alba si vedono meno: sono un aiuto, non il segno principale.
- Audio: nessun suono nuovo; ogni avviso di questi nemici è visivo.

## Classifica globale (#24)
**Pubblicata nella 1.0.37 e approvata dall'utente dopo la prova.** Aspetto approvato prima sulle immagini, il 2026-12-30, con una sua modifica: i due riquadri si adattano in altezza al contenuto. Criteri in `docs/spec.md` §15. Misure in pixel CSS; `H` e `W` come nel codice. Le larghezze dei testi sono misurate a 568×320 e 844×390, con il carattere di sistema del computer di prova.

### Pagina di fine partita
**Idea.** Due colonne; la destra può usare tutta l'altezza. A sinistra titolo, versione, classifica personale, «Tocca per rigiocare» e suggerimento per iPhone; a destra solo la classifica globale, che così ha posto per 13 righe. Il pulsante Audio resta dov'è: la colonna destra finisce prima della sua area di tocco.

Sotto il velo `#101c2bd9` in questa schermata non si disegnano barre della vita, mirini, punteggio e bonus: trasparirebbero dietro il titolo. Il punteggio della partita è nella riga evidenziata a sinistra.

**Formule**

| Nome | Valore | 568×320 | 844×390 |
|---|---|---|---|
| `x0` bordo sinistro | `0,07 × W` | 39,8 | 59,1 |
| `xR` bordo destro | `0,93 × W − 60` | 468,2 | 724,9 |
| `lw` larghezza sinistra | `0,44 × (xR − x0 − 12)` | 183,3 | 287,7 |
| `rx` inizio colonna destra | `x0 + lw + 12` | 235,0 | 358,8 |
| `rw` larghezza destra | `xR − rx` | 233,2 | 366,2 |
| `top` | 8 | 8 | 8 |
| `pb` margine in basso | 21 se `W / H` ≥ 2, altrimenti 8 | 8 | 21 |
| `ph` altezza massima del riquadro destro | `H − top − pb` | 304 | 361 |
| `rh` riga globale | `floor((ph − 91) / 13)`, tra 13 e 22 | 16 | 20 |
| `fs` corpo delle righe | `floor(0,75 × rh)`, tra 11 e 14 | 12 | 14 |
| `lrh` riga personale | `round(1,4 × rh)` | 22 | 28 |

A 667×375 `rh` vale 20, a 932×430 vale 22. I 91 px sono tutto ciò che nel caso più pieno non è riga: intestazione, separatore, totale, tre righe di messaggio, margine. Il calcolo di `rh` li considera sempre, anche se il riquadro è più basso: così le righe non cambiano altezza da uno stato all'altro. In ogni riga la base del testo sta a `inizio riga + rh / 2 + 0,36 × fs` (`lrh` a sinistra).

**Altezza dei riquadri.** Il bordo superiore è fisso (`top + ts + 28` a sinistra, `top` a destra): cambia solo quello inferiore. `n` = righe mostrate, `s` = 1 con il separatore, altrimenti 0, `k` = righe di messaggio.

| Riquadro | Altezza |
|---|---|
| «I tuoi punteggi» | `22 + n × lrh + 6` |
| «Classifica globale», con righe | `min(ph, 42 + n × rh + 8 × s + m)`, con `m` = 0 senza messaggio, altrimenti `2 + 13 × k` |
| «Classifica globale», senza righe | 50 senza messaggio, altrimenti `57 + 13 × k` |

Il margine inferiore è costante: 6 px dopo l'ultima riga a sinistra, 8 px dopo la base dell'ultimo testo a destra.

| Fine del riquadro, y | 568×320 | 844×390 |
|---|---|---|
| Personale con 1, 2, 3, 4 righe | 104, 126, 148, 170 | 118, 146, 174, 202 |
| Globale, «Caricamento…» o «Classifica non disponibile» da sola | 58 | 58 |
| Globale, «Classifica non disponibile» con 1, 2, 3 righe di messaggio | 78, 91, 104 | 78, 91, 104 |
| Globale, 1 giocatore | 66 | 70 |
| Globale, 4 giocatori | 114 | 130 |
| Globale, nei primi 10 | 210 | 250 |
| Globale, 11º | 242 | 290 |
| Globale, ultimo | 250 | 298 |
| Globale, 13 righe, separatore e 3 righe di messaggio | 307 | 359 |

**Dal caricamento alle righe.** «Caricamento…» sta subito sotto l'intestazione (base `top + 42`). All'arrivo della risposta il riquadro si allunga verso il basso in un solo fotogramma, senza animazione; se arriva un errore, «Classifica non disponibile» prende lo stesso posto. Intestazione, titolo, riquadro personale, «Tocca per rigiocare», suggerimento per iPhone e Audio hanno posizioni proprie e non si spostano mai.

**Colonna sinistra** (testi centrati in `x0 + lw / 2`)

| Elemento | Posizione e corpo | 568×320 | 844×390 |
|---|---|---|---|
| «Torretta distrutta» | corpo `ts = min(26, round(0,098 × lw))`, base `top + ts + 2` | 18, base 28 | 26, base 36 |
| Versione | corpo 11, 14 px più in basso | base 42 | base 50 |
| Riquadro personale, con 4 righe | da 12 px sotto la versione | y 54-170 | y 62-202 |
| «I tuoi punteggi» | corpo 13, `#ffd166`, 15 px sotto l'inizio del riquadro | base 69 | base 77 |
| Righe, fino a 4 | da 22 px sotto l'inizio del riquadro | da y 76 | da y 84 |
| «Tocca per rigiocare» | corpo `min(20, round(0,087 × lw))`, base `0,76 × H` | 16, base 243 | 20, base 296 |
| Suggerimento per iPhone | corpo 11, due righe: «Schermo intero: Condividi →» e «Aggiungi alla schermata Home», 26 e 40 px sotto | basi 269 e 283 | basi 322 e 336 |

Riga personale: posizione («1.») a sinistra in `x0 + 8`; punteggio a destra in `x0 + 0,48 × lw`; «Liv. N» centrato in `x0 + 0,62 × lw`; data `gg/mm` a destra in `x0 + lw − 8`. A 568×320: 47,8; 127,7; 153,4; 215,1. A 844×390: 67,1; 197,2; 237,5; 338,8.

**Colonna destra** (riquadro da `rx`, `top`, largo `rw`; coordinate del caso con 13 righe)

| Elemento | Posizione e corpo | 568×320 | 844×390 |
|---|---|---|---|
| «Classifica globale» | corpo 13, `#ffd166`, centrato, base `top + 15` | base 23 | base 23 |
| Righe 1-10 | da `top + 22` | y 30-190 | y 30-230 |
| Separatore, se previsto | alto 8: tre punti di raggio 1,5, distanti 6 px, `#a89f8c` | y 190-198 | y 230-238 |
| Precedente, Tu, successivo | subito dopo | y 198-246 | y 238-298 |
| Totale | corpo 11, `#d9cfb8`, centrato, base 12 px sotto l'ultima riga | base 258 | base 310 |
| Messaggio, fino a 3 righe | corpo 11, peso 600, interlinea 13, largo al massimo `rw − 16`, prima base 15 px sotto quella del totale | basi 273, 286, 299 | basi 325, 338, 351 |
| Fine del riquadro, con 3 righe di messaggio | 8 px dopo l'ultima base | y 307 | y 359 |

Riga globale: posizione («1234.») a destra in `rx + 0,17 × rw`; «Tu» a sinistra in `rx + 0,20 × rw`; punteggio a destra in `rx + 0,62 × rw`; «Liv. N» a destra in `rx + rw − 10`. A 568×320: 274,7; 281,7; 379,6; 458,2. A 844×390: 421,0; 432,0; 585,8; 714,9. Con meno righe, totale, messaggio e bordo inferiore risalgono.

**A capo bilanciato** per i messaggi, l'avviso a inizio partita e la riga sulla privacy: si trova il numero minimo di righe che sta nella larghezza massima, poi si stringe la larghezza a passi di 4 px finché le righe non aumentano. Le righe vengono di lunghezza simile, senza una parola sola in fondo.

**Spazi misurati**

| Misura, px | 568×320 | 844×390 |
|---|---|---|
| «Torretta distrutta», larghezza su `lw` | 146,7 su 183,3 | 203,8 su 287,7 |
| Distanza minima di un testo dal bordo della colonna sinistra | 7,0 (suggerimento per iPhone) | 8,8 (data) |
| Distanza minima di un testo dal bordo del riquadro globale | 7,3 («1234.») | 10,6 (livello) |
| Tra «1234.» e «Tu» | 8,6 | 12,7 |
| Tra punteggio e livello, parte personale | 11,7 | 24,3 |
| Fondo dei testi nel caso più pieno | y 301,1 (messaggio su 3 righe) | y 340,1 (su 2 righe) |

**Colori.** Riquadri opachi `#1e3048`, bordo 1 px `#3a5070`, angoli 8. Righe `#d9cfb8`; punteggi in peso 700, il resto in 600. Riga propria, nelle due parti: fondo `#d8a53c40`, bordo 1 px `#ffd166`, angoli 5, testo `#ffd166`; l'evidenziazione rientra di 4 px dai bordi laterali del riquadro e di 0,5 px sopra e sotto. A destra c'è anche «Tu», quindi non conta solo il colore. Contrasti stimati: righe oltre 8:1, riga propria quasi 6:1.

**Margini di sicurezza.** Il 7% laterale è già il margine dell'HUD e copre la tacca degli iPhone più diffusi; dove il margine di sistema è di poco maggiore vi entra solo il bordo del riquadro, non il testo. I 21 px in basso lasciano libera la linea bianca. L'area di tocco dell'Audio comincia 4 px dopo la colonna destra.

**Finestre più basse di 320 px**, per esempio nel browser con le barre visibili: se `ph` < 260 il calcolo di `rh` conta solo le righe di messaggio presenti (`52 + 13 × k` al posto di 91), quindi `rh` può variare tra uno stato e l'altro, mai sotto 13. Il caso di 13 righe senza messaggio richiede `ph` ≥ 219, cioè 235 px di altezza (248 se `W / H` ≥ 2); con tre righe di messaggio `ph` ≥ 260, cioè 276 px (289). Sotto, non è garantito.

### Stati della parte destra
La parte personale compare sempre subito. Un solo messaggio per volta; precedenza: memoria non disponibile, partita senza gettone, punteggio respinto, punteggio in attesa, migliore precedente.

| Stato | Righe e totale | Messaggio |
|---|---|---|
| Caricamento | «Caricamento…», corpo 13, centrato, base `top + 42` | nessuno |
| Nei primi 10 | fino a 10 righe, la propria evidenziata; «N giocatori in classifica» | nessuno |
| 11º | 10 righe, poi 11º (Tu) e 12º, senza separatore | nessuno |
| 12º | 10 righe, poi 11º, 12º (Tu) e 13º, senza separatore | nessuno |
| Dal 13º | 10 righe, separatore, precedente, Tu, successivo | nessuno |
| Ultimo | come sopra, senza successivo | nessuno |
| Meno di 10 giocatori | solo le righe esistenti; con uno «1 giocatore in classifica» | nessuno |
| Punteggio sotto il proprio migliore | riga propria invariata | «Il tuo migliore resta N» |
| Iniziata senza connessione | classifica, se il server risponde; altrimenti «Classifica non disponibile» | «Senza connessione: il punteggio non entrerà nella classifica globale» |
| Server in errore all'avvio | come sopra | «Classifica non raggiungibile: il punteggio non entrerà nella classifica globale» |
| Errore, o nessuna risposta entro 10 s | «Classifica non disponibile», stesso corpo e posto di «Caricamento…» | quello che spetta alla partita, se c'è |
| Punteggio in attesa di invio | «Classifica non disponibile»; la pagina si aggiorna da sola al ritorno della rete | «Il punteggio verrà inviato appena possibile» |
| Punteggio respinto | classifica, o «Classifica non disponibile» | «Punteggio non registrato» |
| Memoria del browser non disponibile | classifica senza riga propria, o «Classifica non disponibile» | «Questo browser non salva i dati: il punteggio non entrerà nella classifica globale» |

- Messaggi: `#ff8a5c` se il punteggio non entra in classifica, `#d9cfb8` negli altri casi. Senza righe, la prima base del messaggio sta 20 px sotto quella della scritta.
- Nessuna animazione di caricamento e nessun suono: ogni stato è un testo.
- Rigiocare è sempre possibile dopo gli 0,8 s attuali, anche durante il caricamento.

### Avviso a inizio partita
Riquadro sopra la plancia, al centro tra le due armi, nel posto che più avanti occupa la targa del boss (mai insieme: la targa arriva dopo oltre 90 s).

| Misura | 568×320 | 844×390 |
|---|---|---|
| Larghezza: `max(216, fila della plancia)` | 216, x 176-392 | 248, x 298-546 |
| Corpo: 11 se il riquadro è largo meno di 240, altrimenti 12; interlinea 14 | 11 | 12 |
| Riga più larga, misurata, su `larghezza − 12` | 188,6 su 204 | 203,3 su 236 |
| Fondo: 4 px sopra la plancia | y 292 | y 352 |
| Altezza: `14 × righe + 8` | 36 con due righe, 50 con tre | 36 o 50 |

- Testi: «Senza connessione: il punteggio non entrerà nella classifica globale» (due righe). Stessa forma, su tre righe al massimo, per «Classifica non raggiungibile: …» e «Questo browser non salva i dati: …», con i testi interi della tabella degli stati.
- Aspetto: fondo `#101c2bcc`, bordo 1 px `#ff8a5c`, angoli 6, testo `#fff4d6` peso 600 centrato. Contrasto stimato di almeno 7:1 anche sul cielo dell'alba.
- Durata: comparsa 0,2 s, pieno 5 s, scomparsa 0,4 s. Il tempo scorre solo mentre si gioca (non con il telefono in verticale). Compare una volta per partita e una nuova partita lo azzera.
- Sta tutto sotto il 75% dell'altezza, limite più basso del mirino: non copre bersagli da mirare, barre della vita, punteggio, bonus a tempo o scritte dei nemici (62% dell'altezza, in salita).
- È al centro, lontano dai pollici, e non intercetta i tocchi. Si disegna sopra le armi e sotto mirini e «Ricarica». Ad armi a riposo le volate distano dal riquadro, in orizzontale, 18 px a 568×320 e 65 a 844×390.
- **Limite accettato:** con le armi puntate al centro l'avviso copre parte delle canne finché dura.
- Nessun suono, vibrazione o pausa.

### Riga sulla privacy nella schermata iniziale
- Testo, approvato dall'utente il 2026-12-30: «Classifica globale: inviamo punteggio, livello e un codice casuale. Niente nome né email.»
- Posizione: centrata in `W / 2`, corpo 11, peso 500, `#d9cfb8`, al massimo due righe, basi `0,85 × H + 18` e `+ 31`: 290 e 303 a 568×320, 349,5 e 362,5 a 844×390. Sta sotto il suggerimento per iPhone, che non si sposta. Il testo va su due righe, con a capo bilanciato, in tutte e quattro le misure di riferimento.
- Suggerimento per iPhone in questa schermata: corpo 12 se `W` < 600, altrimenti 13. A 568×320, con corpo 13, entrerebbe di 3 px nell'area di tocco dell'Audio; con 12 va da x 106 a 462 e ne resta a 10 px.
- Larghezza massima: `min(420, 2 × (xR − W / 2))`, cioè 368 px a 568×320 e 420 a 844×390, per non toccare il pulsante Audio. Spazio per circa 110 caratteri in tutto.

### Controlli
- Verifica del tester a 568×320, 667×375, 844×390 e 932×430, in Chromium e WebKit: nessun testo fuori posto o sovrapposto; margine inferiore dei riquadri di 8 px a destra e 6 a sinistra; sfondi di tramonto, notte e alba.
- Non risultano prove specifiche su telefono per il carattere di Android (può essere più largo di quello misurato), la tacca e la linea bianca degli iPhone.
- Schermi piccoli: a 568×320 testi di almeno 11 px, righe di 12; nel caso di 13 righe con tre righe di messaggio i testi finiscono a y 301 e il riquadro a 307, su un massimo di 312.
- Cielo e pollici: durante il gioco l'unico elemento nuovo è l'avviso, temporaneo, sotto l'area di mira.
- Scenari e livree: riquadri opachi a fine partita, fondo scuro proprio per l'avviso; non dipendono da cielo e nemici.
- Audio: nessun suono nuovo, quindi nessun avviso solo sonoro.

### Immagini approvate
Approvate dall'utente il 2026-12-30, con riquadri ancora ad altezza fissa. Ognuna a 568×320 e a 844×390, con dati inventati; casi 1 e 7 anche con lo sfondo di notte.
1. Caso più pieno: 1234º, 13 righe, separatore, punteggi a sei cifre, livelli a due, suggerimento per iPhone, messaggio su tre righe.
2. Nei primi 10 (3º).
3. 11º, senza separatore.
4. Ultimo, fuori dai 10.
5. Pochi giocatori: 4, e uno solo.
6. Caricamento.
7. Partita iniziata senza connessione, con classifica e con «Classifica non disponibile».
8. Errore con punteggio in attesa di invio.
9. Memoria del browser non disponibile.
10. Punteggio sotto il proprio migliore.
11. Avviso a inizio partita al tramonto (la partita comincia sempre così), con due e tre righe, armi a riposo e puntate verso il centro.
12. Schermata iniziale con nota sulla privacy (nell'immagine un testo provvisorio, più corto) e suggerimento per iPhone.

## Pagina Privacy (#25)
**Pubblicata nella 1.0.38 e approvata dall'utente dopo la prova.** Immagini approvate prima, il 2026-12-30, con il nuovo primo paragrafo. Criteri e testi esatti in `docs/spec.md` §16: qui non si ripetono per intero. Misure in pixel CSS; `pb` = 21 se `W / H` ≥ 2, altrimenti 8, come nella #24. Le larghezze sono misurate con il carattere di sistema del computer di prova e con lo stesso allargato del 10%.

### Pulsante «Privacy»
Stesso posto nella schermata iniziale e a fine partita: sopra il pulsante Audio, nella fascia a destra della classifica globale, prima vuota. Gli altri elementi delle due schermate sono rimasti dov'erano; è cambiato solo il corpo di una riga nella schermata iniziale.

**«Un pollice per lato: trascina per mirare e sparare»:** corpo 14 se `W` < 600, altrimenti 16. A 568×320, con corpo 16, finiva a meno di 3 px dall'area di tocco di «Privacy» e con il carattere allargato del 10% ci entrava. Con 14 restano 23 px, circa 6 con il carattere allargato.

| Misura | Formula | 568×320 | 667×375 | 844×390 | 932×430 |
|---|---|---|---|---|---|
| Riquadro 44 × 44, x | `0,93 × W − 44`, come Audio | 484,2 | 576,3 | 740,9 | 822,8 |
| Riquadro, y | `H − 138` | 182 | 237 | 252 | 292 |
| Area di tocco, x | da 12 px prima a 12 dopo | 472,2-540,2 | 564,3-632,3 | 728,9-796,9 | 810,8-878,8 |
| Area di tocco, y | da 20 px sopra a 12 sotto | 162-238 | 217-293 | 232-308 | 272-348 |

- L'area di tocco è 68 × 76, come quella dell'Audio. Finisce 4 px sopra quella dell'Audio e comincia 4 px dopo la colonna della classifica. «Tocca per rigiocare» è nell'altra metà dello schermo.
- Aspetto: angoli 10, fondo `#1e3048`, bordo 1,5 px `#6b6f78`; scritta «Privacy» 6 px sopra, corpo 11, peso 600, `#d9cfb8`. Meno in vista dell'Audio, che ha il bordo dorato.
- Icona: lucchetto `#d9cfb8`, con centro del riquadro in (0; 0): corpo da (−9; −2), 18 × 13, angoli 2,5; arco superiore con centro (0; −2), raggio 5,5, tratto 2,5; foro `#1e3048` in (0; 4), raggio 1,8. Non uno scudo: si confonderebbe con il bonus.
- Il tocco apre la pagina, al rilascio, e non avvia la partita. A fine partita vale l'attesa di 0,8 s già usata.

### Pagina
Copre tutto lo schermo con un fondo opaco `#101c2b`: sotto non traspare nulla, quindi scenari e livree non incidono. Audio e «Privacy» non si vedono.

| Elemento | Formula | 568×320 | 667×375 | 844×390 | 932×430 |
|---|---|---|---|---|---|
| Titolo «Privacy», `#ffd166`, corpo 17, centrato | base 26 | 26 | 26 | 26 | 26 |
| Larghezza del testo `tw` | `min(0,86 × W, 640)` | 488,5 | 573,6 | 640 | 640 |
| Inizio del testo, x | `(W − tw) / 2` | 39,8 | 46,7 | 102 | 146 |
| Pulsanti, y | da `by = H − pb − 44`, alti 44 | 268-312 | 323-367 | 325-369 | 365-409 |
| Spazio per il testo, y | da 36 a `by − 10` | 36-258 | 36-313 | 36-315 | 36-355 |
| Altezza disponibile | `by − 46` | 222 | 277 | 279 | 319 |
| Corpo, anche con il carattere +10% | vedi sotto | 12 | 14 | 14 | 14 |
| Righe (carattere +10%) | | 12 (12) | 12 (12) | 11 (12) | 11 (12) |
| Fondo del testo misurato, y (carattere +10%) | | 244 (244) | 280 (280) | 261 (280) | 261 (280) |

- **Testo:** quattro paragrafi a sinistra, peso 500, `#d9cfb8`, a capo semplice sulla larghezza piena (non bilanciato: i margini destri dei paragrafi sarebbero diversi). Prima base a `36 + corpo`, 6 px in più tra i paragrafi.
- **Corpo:** il più grande tra 14, 13, 12 e 11 con cui il testo entra; interlinea 19, 18, 16 e 15. Se il carattere del telefono è più largo si riduce da solo.
- **Entra intero** nei quattro schermi, senza scorrere e senza tagli, anche con il carattere +10%. Il caso più stretto è 568×320: 14 px liberi sotto il testo.
- **Finestre basse:** con corpo 11 e 12 righe servono 295 px di altezza (308 se `W / H` ≥ 2). Sotto, il corpo può scendere a 10 e a 9, con interlinea 13 e 12: meglio piccolo che tagliato.

**Pulsanti.** Tre, larghi `(tw − 24) / 3`, distanti 12, corpo 13, peso 600, angoli 10. L'area di tocco coincide con il pulsante. La scritta più lunga, «Cancella i miei dati», è larga 117 px (129 con il carattere +10%) su almeno 155.

| Pulsante | Aspetto | 568×320, x | 667×375, x | 844×390, x | 932×430, x |
|---|---|---|---|---|---|
| «Cancella i miei dati» | senza fondo, bordo 1 px `#6b6f78`, testo `#ff8a5c` | 39,8-194,6 | 46,7-229,9 | 102-307,3 | 146-351,3 |
| «Scrivi su GitHub» | fondo `#1e3048`, bordo 1 px `#3a5070`, testo `#d9cfb8` | 206,6-361,4 | 241,9-425,1 | 319,3-524,7 | 363,3-568,7 |
| «Chiudi» | fondo `#1e3048`, bordo 1,5 px `#d8a53c`, testo `#fff4d6` | 373,4-528,2 | 437,1-620,3 | 536,7-742 | 580,7-786 |

La cancellazione si distingue per il colore del testo, il posto a sinistra e la mancanza di fondo; il pulsante più in vista è «Chiudi».

### Tocchi
- Un pulsante della pagina agisce al rilascio, se il dito è stato premuto e rilasciato nello stesso pulsante. Serve anche a GitHub: alcuni browser aprono una nuova scheda solo al rilascio.
- A ogni cambio di vista (apertura, conferma, ritorno, esito) i tocchi sono ignorati per 0,7 s. Un doppio tocco non cancella e non chiude un esito prima che si legga.
- Dopo «Chiudi» i tocchi sono ignorati per 0,7 s anche nella schermata di partenza: un doppio tocco non avvia la partita e non cambia l'audio.
- Fuori dai pulsanti i tocchi non fanno nulla.

### Conferma, attesa ed esiti
Titolo e fondo restano; il messaggio prende il posto dei quattro paragrafi. Corpo 15, peso 600, interlinea 21, centrato, largo al massimo 440, a capo bilanciato, centrato in altezza nello spazio del testo: con `n` righe, prima base a `(36 + by − 10) / 2 − 10,5 × (n − 1) + 5`. Con tre righe: 131, 152 e 173 a 568×320.

Righe misurate, uguali nei quattro schermi e con il carattere +10%: conferma 3; Riuscita, Nessun dato, Senza rete e Memoria non disponibile 2; attesa e Server senza risposta 1. La riga più larga è 345 px (379 con +10%) su 440; a 568×320 il testo finisce al più tardi a y 175,7 su 258.

| Vista | Colore del testo | Pulsanti |
|---|---|---|
| Conferma | `#fff4d6` | «Annulla» a sinistra (aspetto di «Chiudi»), «Cancella» a destra (fondo `#5a2a22`, bordo 1,5 px `#ff8a5c`, testo `#fff4d6`) |
| «Cancellazione in corso…» | `#fff4d6`, opacità tra 0,6 e 1 ogni 1,6 s, perché l'attesa può durare 20 s | nessuno: non si può chiudere |
| Riuscita, Nessun dato | `#fff4d6` | «Chiudi», al centro |
| Senza rete, Server senza risposta, Memoria non disponibile | `#ff8a5c` | «Chiudi», al centro |

- I pulsanti hanno le stesse misure e posizioni dei tre della pagina. «Annulla» sta dove era «Cancella i miei dati»: il dito rimasto lì non trova la cancellazione.
- Nei primi 0,7 s i pulsanti hanno opacità 0,5, come segno che non sono ancora attivi.
- «Annulla» torna alla pagina. «Chiudi» torna alla schermata di partenza; per riprovare si riapre la pagina.
- Con il telefono in verticale resta «Ruota il telefono»; la vista è ancora lì al ritorno.

### Controlli
- Schermi piccoli: testo e pulsanti nei quattro schermi di riferimento, corpo minimo 11, aree di tocco di almeno 44 px.
- Cielo e pollici: durante il gioco non c'è nulla di nuovo.
- Contrasti stimati sul fondo `#101c2b`: testo oltre 10:1, `#ff8a5c` oltre 7:1. Gli esiti si capiscono dal testo, non dal colore.
- Audio: nessun suono; ogni stato è visivo.
- Tacca e linea bianca: stessi margini della #24.

### Immagini approvate
Approvate dall'utente il 2026-12-30.
1. Schermata iniziale con il pulsante «Privacy» e il suggerimento per iPhone.
2. Fine partita nel caso più pieno, con il pulsante «Privacy».
3. Pagina «Privacy».
4. Conferma, con i pulsanti attivi.
5. Conferma nei primi 0,7 s.
6. Cancellazione in corso.
7. Riuscita.
8. Nessun dato.
9. Senza rete.
10. Server senza risposta.
11. Memoria non disponibile.
12. Aree di tocco evidenziate, solo per la verifica: le due schermate e la pagina.

## Icona del gioco (#26): la torretta al tramonto
**Pubblicata nella 1.0.39, in attesa della prova dell'utente.** Disegno scelto dall'utente sulle immagini il 2026-12-30, senza modifiche. La torretta di fronte, con due armi alzate a V contro un grande sole. Come l'icona viene fornita al telefono (formati, file) lo definisce l'architetto.

### Regole comuni
- Griglia 512 × 512, origine in alto a sinistra, y verso il basso. I rettangoli sono scritti (x; y; larghezza; altezza). Gli elementi si disegnano nell'ordine elencato.
- Niente testo, ombre sfumate o filtri. Fondo pieno fino ai bordi, senza trasparenza e senza angoli arrotondati: li taglia il telefono.
- **Zona sicura:** cerchio con centro (256; 256) e raggio 204,8. Tutto ciò che serve a riconoscere l'icona sta dentro; fuori restano solo fondo e decorazioni che si possono perdere. La stessa immagine vale quindi per iPhone, Android e ritaglio «maskable».
- **Versioni semplificate** per 32 e 16 px: stessa griglia, colori piatti, nessun contorno. Non si usano con il ritaglio «maskable».
- **Acciaio:** sfumatura lineare da sinistra a destra del pezzo, nelle sue coordinate locali: `#4a565e` 0, `#e3eaed` 0,35, `#84929a` 0,65, `#39444b` 1. È più chiaro che nel gioco, per staccare dal cielo.
- **Verde:** sfumatura verticale sul pezzo: `#98a184` 0, `#5f6a4e` 0,5, `#2b3124` 1.
- **Tramonto:** sfumatura verticale da y 0 a 512, come il cielo del gioco: `#0f1b31` 0, `#2c4670` 0,3, `#8d7f92` 0,58, `#dc9f78` 0,78, `#f7d29c` 1.
- **Colori delle armi:** nel gioco le due mitragliatrici sono uguali, d'acciaio; a distinguerle è il mirino, arancio `#ffb04a` a sinistra e turchese `#7fe0d4` a destra. L'icona riprende questi due colori nelle fasce delle armi.

### Versione intera
1. Fondo: tramonto.
2. Sole: disco (256; 248), raggio 196, sfumatura radiale dal centro: `#fff8e4` 0, `#fbd9a0` 0,7, `#f2b87e` 1.
3. Colline lontane, `#6c6676`: (0; 372) (90; 344) (180; 368) (270; 338) (370; 366) (450; 340) (512; 360) (512; 512) (0; 512).
4. Cupola: mezza ellisse superiore, centro (256; 356), semiassi 124 × 134, verde, contorno `#14181b` tratto 9, giunti tondi.
5. Riflesso: arco di ellisse, semiassi 112 × 122, da (222; 240) a (290; 240) passando in alto, tratto 7, `#d3d8bd` con opacità 0,6, estremità tonde.
6. Arma sinistra: `translate(204 316) rotate(-19)`, fascia `#ffb04a`. Arma destra: `translate(308 316) rotate(19)`, fascia `#7fe0d4`.
7. Base: rettangolo (118; 348; 276; 80), angoli 8, sfumatura verticale `#7d8768`-`#353d2c`, contorno `#14181b` tratto 9, giunti tondi.
8. Fascia d'ottone: rettangolo (123; 353; 266; 13), `#d8a53c`.
9. Bulloni: dischi a y 386, x 156, 206, 256, 306 e 356, raggio 7, `#b4bfc5`.
10. Terreno, `#222824`, copre il fondo della base: (0; 424) (120; 404) (256; 416) (400; 402) (512; 422) (512; 512) (0; 512).

Arma, in coordinate locali con la volata verso −y, nell'ordine; contorno `#14181b`, tratto 7, giunti tondi:

| Pezzo | Forma | Colore |
|---|---|---|
| Feritoia, senza contorno | rettangolo (−37; −36; 74; 62), angoli 16 | `#0b0e10` |
| Canna | rettangolo (−12; −190; 24; 90) | acciaio |
| Volata | rettangolo (−20; −208; 40; 38), angoli 6 | acciaio |
| Manicotto | poligono (−20; −116) (20; −116) (25; 12) (−25; 12) | acciaio |
| Fori, senza contorno | dischi (0; −96) e (0; −73), raggio 6,5 | `#0a0c0e` |
| Fascia | rettangolo (−27; −50; 54; 26), angoli 5 | arancio o turchese |

**Scelte volute**, nate disegnando la prima proposta:
- Nessuna feritoia al centro della cupola: con le due armi sembrava la faccia di un robot.
- Le armi escono da due feritoie davanti alla cupola, non da dietro; sono più grosse e più chiare.
- Cupola più alta e base più larga.
- Terreno scuro anche nelle versioni piccole.

### Versioni a 32 e 16 px
Nell'ordine:
1. Fondo `#2c4670`.
2. Sole: disco (256; 240), raggio 216, `#f7d29c`.
3. In `#14181b`: terreno, rettangolo (0; 416; 512; 96); cupola, mezza ellisse superiore con centro (256; 368) e semiassi 104 × 88; base, rettangolo (96; 352; 320; 80).
4. Armi: `translate(206 324) rotate(-21)` e `translate(306 324) rotate(21)`, rettangolo locale (−29; −226; 58; 240), `#14181b`.
5. Solo a 32 px, su ogni arma la fascia: rettangolo locale (−29; −120; 58; 44), `#ffb04a` a sinistra e `#7fe0d4` a destra. A 16 px non c'è.

Un solo SVG contiene le due versioni piccole. **Differenza accettata:** nella scheda di Chromium, a 16 px, le fasce colorate restano visibili, perché il browser rimpicciolisce l'immagine più grande. L'icona resta leggibile.

### Proposte scartate
- **A, stemma con le armi incrociate:** in piccolo diventava una X, simile a un pulsante di chiusura.
- **B, mirino con il caccia:** segno comune a molti giochi; in piccolo l'aereo si riduceva a una barra con un punto.

### Controlli
- Zona sicura, per calcolo: le volate arrivano a circa 194 dal centro su 204,8. Solo gli spigoli bassi della base toccano il limite (circa 206 a sinistra, contorno compreso): un ritaglio a cerchio può sfiorarli senza conseguenze.
- In piccolo: a 16 px ogni arma è larga 1,8 px.
- Il significato non dipende solo dal colore: conta la sagoma scura contro il sole.
- L'icona non compare durante il gioco: scenari, livree, pollici e suoni non sono interessati.

## Feedback
- Scosse dello schermo, lampi, fumo, detriti, rinculo, traccianti e bossoli.
- Vibrazione quando un'arma è colpita (dove il browser la supporta).
- Avvisi testuali: «Attenzione!», «Nucleo scoperto!», «Razzi in arrivo!», «Caccia di scorta!», «Caccia in picchiata!», «Bombardiere scortato!»; a inizio partita, l'avviso della classifica globale.
- Armi: annerite se distrutte, fumo quando danneggiate.
- Riparazione d'emergenza (#1, approvata dall'utente): pronta, tondo rosso con fulmine su ogni arma; usata, il tondo sparisce e l'arma riparata ha un manicotto chiaro con ghiere d'ottone. Nessuna toppa.

## Stile
- Grafica realistica a tema aereo d'epoca, con grana e vignettatura.
- Tre scenari (tramonto, notte, alba) e cinque livree dei nemici, leggibili in tutti gli scenari.

## Audio
- Suoni morbidi, mai aspri, generati dal codice.
- Stereo: ogni arma dal proprio lato.
- Avvisi sonori: fischio delle bombe, allarme dell'arma, sirena del boss.

## Accessibilità al tocco
- Ogni metà dello schermo è l'area di comando: non serve precisione nel punto di contatto.
- Le informazioni sonore hanno un corrispondente visivo, così si gioca anche in silenzio.
