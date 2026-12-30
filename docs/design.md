# Design

Descrive l'interfaccia attuale. In attesa della prova dell'utente: la plancia della torretta (#21), i nuovi nemici (#5, dalla versione 1.0.35) e la scritta del livello sulle carte (#23, dalla versione 1.0.36).

## Schermate
| Schermata | Contenuto |
|---|---|
| Iniziale | titolo, versione, istruzioni dei pollici, «Tocca per iniziare», pulsante Audio |
| Gioco | scenario, nemici, armi, mirini, HUD |
| Promozione | fino a tre carte con icona, nome, effetto e scritta del livello (vedi «Carte delle promozioni») |
| Fine partita | «Torretta distrutta», migliori punteggi, «Tocca per rigiocare», pulsante Audio |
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
- Da provare sul telefono: la resa della freccia «→», che dipende dal carattere di sistema.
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
Scelta dall'utente (proposta 2, con altezza inferiore). Altezza approvata dopo la prova; le armi sempre davanti, chieste nella stessa prova, sono da riprovare sul telefono. Criteri in `docs/spec.md` §13.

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

**Icone a rischio a 18 px** (1 px = 3,6 unità), da giudicare sul telefono; si cambiano solo con l'ok dell'utente, insieme alla carta:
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
Pubblicati dalla versione 1.0.35, in attesa della prova dell'utente. Criteri in `docs/spec.md`, scheda #5. Misure e contrasti sono calcolati: la leggibilità si giudica sul telefono. Coordinate in raggi dell'aereo (`r = radius(p)`), y verso il basso; `s` = ±1 per i due lati.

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

## Feedback
- Scosse dello schermo, lampi, fumo, detriti, rinculo, traccianti e bossoli.
- Vibrazione quando un'arma è colpita (dove il browser la supporta).
- Avvisi testuali: «Attenzione!», «Nucleo scoperto!», «Razzi in arrivo!», «Caccia di scorta!», «Caccia in picchiata!», «Bombardiere scortato!».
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
