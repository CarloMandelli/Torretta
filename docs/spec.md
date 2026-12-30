# Torretta: specifica

Descrive il comportamento della versione **1.0.39**, ricavato dal codice di `index.html`. I criteri sono verificabili, ma questo documento non ne attesta l'esecuzione. I valori numerici stanno nell'oggetto `CFG`. I §11, §13 e §14 contengono le indicazioni a schermo pubblicate, il §12 i nuovi nemici pubblicati: tutti approvati dall'utente. Anche il §15, classifica globale, è pubblicato e approvato. Anche il §16, pagina «Privacy» e cancellazione dei propri dati, è pubblicato e approvato. **Il §17, icona del gioco, è pubblicato e in attesa della prova dell'utente.** Nessuna funzione descritta qui è approvata ma non ancora pubblicata.

## 1. Partita e schermo
- Un tocco sulla schermata iniziale avvia la partita.
- In verticale compare «Ruota il telefono» e il gioco si ferma.
- Su Android il tocco di avvio chiede schermo intero e orientamento orizzontale; su iPhone compare il suggerimento «Aggiungi alla schermata Home».
- La partita finisce quando entrambe le armi sono distrutte.

## 2. Controlli
- La metà sinistra comanda l'arma sinistra, la destra quella destra.
- La mira è relativa: il mirino si sposta di 1,8 volte la frazione di schermo percorsa dal dito.
- Il mirino resta tra il 2% e il 98% in orizzontale, tra il 5% e il 75% in verticale.
- L'arma spara finché il pollice resta sullo schermo.

## 3. Caricatore
- 96 colpi per arma, 12 colpi al secondo (8 secondi di fuoco continuo).
- A pollice alzato, dopo 0,25 s, i colpi tornano un po' alla volta; si può riprendere a sparare subito.
- A caricatore vuoto l'arma non spara fino alla ricarica completa (2 s), ma si può mirare.
- Il cerchio del mirino mostra i colpi rimasti.

## 4. Bersagli e danni
- Danno delle armi: 13 al secondo. Tolleranza di mira: 20 px (36 con Mirino largo).
- Priorità sotto il mirino: colpi in arrivo, poi casse, poi aerei, poi parti del boss.
- Vita di ogni arma: 100.

| Bersaglio | Vita | Danno che infligge | Arrivo | Punti |
|---|---|---|---|---|
| Caccia | 7 (+5% a livello) | spara proiettili | si avvicina | 100 |
| Bombardiere | 22 (+5% a livello) | sgancia bombe | attraversa il cielo | 300 |
| Caccia in picchiata (dal livello 2, §12) | 4 (+5% a livello) | una raffica di 2 proiettili | scende verso un'arma e risale | 150 |
| Bombardiere scortato (dal livello 3, §12) | un bombardiere e due caccia | bombe e proiettili | attraversa il cielo in formazione | 300 + 100 + 100 |
| Proiettile | 1,2 | 7 | 2,6 s | 20 |
| Bomba | 3 | 22 | 4,5 s | 20 |
| Razzo (dal livello 2) | 1,6 | 10 | 4 s | 40 |
| Cassa | 1,2 | nessuno | scende col paracadute | 50 |
| Boss | vedi §6 | | | 2.000 |

## 5. Ondate
- Durano 90 s; poi si abbattono gli ultimi aerei, seguono 5 s di tregua e il boss.
- Pressione = secondi nel livello + 10 × (livello − 1).
- Intervallo tra gli aerei: il massimo tra 0,9 s, `1,6 − 0,05 × livello` e `3,5 − pressione / 40`.
- Probabilità che sia un bombardiere: `0,15 + pressione / 300`, al massimo 0,4.
- Dal livello 2 una quota dei caccia è in picchiata, dal 3 una quota dei bombardieri è scortata (§12). Dopo un gruppo scortato l'intervallo vale 2,3 volte.

## 6. Boss: dirigibile corazzato
- Arriva in 8 s; finché non è in primo piano non subisce né infligge danni.

| Parte | Vita | Attacco | Note |
|---|---|---|---|
| Due torrette | 70 | raffiche di 3 proiettili ogni 3,4 s, verso l'arma del proprio lato | distrutte lasciano una cassa |
| Stiva | 60 | una bomba ogni 5 s (3,2 s a nucleo scoperto) | facoltativa |
| Nucleo | 180 | un proiettile al secondo, solo se scoperto | protetto finché c'è una torretta; distruggerlo vince |

- Per livello: vita delle parti +25%, frequenza di fuoco +6%.
- Dal livello 2: ogni 9 s un razzo per ogni arma in funzione.
- Dal livello 3: caccia di scorta (1; 2 dal livello 5; 3 dal 7), solo a cielo libero. Cadono insieme al boss.
- La corazza respinge i colpi.

## 7. Passaggio di livello
- Le armi in funzione recuperano il 30% della vita massima.
- Cambiano l'ora del giorno (tramonto, notte, alba) e la livrea dei nemici (cinque, poi si ripetono).
- Punteggio e potenziamenti restano.

## 8. Bonus a tempo (casse, 10 s)
Una cassa cade dal 12% dei caccia, in picchiata e di scorta compresi, e dal 35% dei bombardieri abbattuti.

| Bonus | Effetto |
|---|---|
| Fuoco rapido | danno doppio, ricarica subito e non consuma colpi |
| Mirino largo | area di mira più ampia |
| Scudo | ferma i proiettili; bombe e razzi fanno metà danno |
| Punti doppi | tutti i punti raddoppiati |
| Contraerea | 8 di danno ogni 0,7 s a un aereo, o al boss se non ci sono aerei |

I bonus attivi si vedono ai lati del punteggio, come icone con l'anello del tempo rimasto (§11.2).

## 9. Potenziamenti permanenti
- Offerti due volte per livello: a 45 s di ondate e dopo il boss.
- Fino a tre carte a caso; i tocchi nei primi 0,7 s sono ignorati.
- Massimo tre livelli ciascuno.

| Potenziamento | Effetto per livello |
|---|---|
| Canne migliorate | +15% danno |
| Corazza | +20 vita massima (e attuale) |
| Meccanico | +0,5 vita al secondo dopo 5 s senza danni |
| Caricatore capiente | +25% colpi |
| Ricarica rapida | −15% tempo di ricarica |
| Riparazione d'emergenza (una sola volta) | rimette un'arma distrutta al 50% |

- A potenziamenti esauriti, dopo il boss: +30% di vita a entrambe le armi, anche a quella distrutta.
- Un potenziamento al livello massimo non viene più offerto. La carta mostra «Nuovo» se il potenziamento non è mai stato scelto, altrimenti il passaggio di livello: «Livello 1 → 2» o «Livello 2 → 3». Riparazione d'emergenza mostra «Una volta sola» (§14.1).
- I livelli posseduti si vedono in basso al centro, nella plancia della torretta, come icone con il numero accanto (§13).
- Ogni livello di potenziamento cambia l'aspetto delle armi.
- Riparazione d'emergenza: pronta, un tondo rosso con un fulmine su ogni arma; usata, il tondo sparisce e l'arma riparata ha un manicotto chiaro con ghiere d'ottone. Nessuna toppa.

## 10. Punteggi e audio
- Ogni partita finita si salva nel browser con punteggio, livello, data e ora.
- A fine partita, a sinistra, «I tuoi punteggi»: le tre partite migliori, più quella appena giocata se ne è fuori, con punteggio, livello e data corta `gg/mm`. A destra la classifica globale (§15).
- Il pulsante Audio (schermate iniziale e finale) ricorda la scelta.
- Se il browser non permette il salvataggio, si gioca comunque.
- L'elenco delle proprie partite resta solo nel browser. Al server della classifica globale vanno punteggio e livello delle partite iniziate con la connessione, con un codice casuale (§15).

## 11. Indicazioni a schermo pubblicate
**Approvate dall'utente** dopo la prova della 1.0.32: #22 (bonus a tempo) e #1, compreso il nuovo aspetto della Riparazione d'emergenza (§9). **Approvate dopo la prova della 1.0.36 (2026-12-30):** #21, plancia della torretta (§13), #5, nuovi nemici (§12), e #23, livello sulle carte delle promozioni (§14). **Approvata dopo la prova della 1.0.37 (2026-12-30):** #24, classifica globale (§15). **Approvata dopo la prova della 1.0.38:** #25, pagina «Privacy» e cancellazione dei propri dati (§16). **In attesa della prova dell'utente:** #26, icona del gioco (§17), nella 1.0.39.

Misure in pixel CSS (`W` × `H`), da verificare a 568×320, 667×375, 844×390 e 932×430. «Riposo» = mirini nella posizione di inizio partita (32% e 68% in orizzontale, 42% in verticale).

### 11.1 Scheda #21: potenziamenti in basso
Il riquadro scuro della 1.0.32, non approvato dall'utente, è stato sostituito dalla plancia della torretta. Descrizione e criteri nel §13.

### 11.2 Scheda #22: bonus a tempo ai lati del punteggio (approvata)
Sostituisce le etichette in una riga sotto il punteggio.

Icone rotonde ai lati del punteggio, alla sua altezza, ciascuna con un anello che si svuota col tempo.

- **22.1 Contenuto.** Ogni bonus attivo mostra un'icona propria (Fuoco, Mirino, Scudo, x2, Flak) nel colore attuale del bonus, senza etichetta. Il nome compare comunque alla raccolta, come oggi.
- **22.2 Anello.** Pieno a 10 s, si svuota in proporzione al tempo rimasto (metà a 5 s, tolleranza 5%) partendo dall'alto, come il cerchio del mirino. A tempo scaduto l'icona sparisce.
- **22.3 Posti.** Cinque posti fissi, dal più vicino al punteggio: 1 sinistra, 2 destra, 3 sinistra, 4 destra, 5 sinistra. Un bonus nuovo prende il primo posto libero in quest'ordine.
- **22.4 Stabilità.** Un bonus tiene il suo posto finché scade, anche se altri finiscono o arrivano. Raccolto di nuovo mentre è attivo, resta dov'è e l'anello torna pieno. A inizio partita i posti sono tutti liberi.
- **22.5 Punteggio.** I posti lasciano sempre lo spazio di sei cifre: non si muovono quando il punteggio si allarga. Con `999999` restano almeno 4 px tra punteggio e icone.
- **22.6 Barre della vita.** Con cinque bonus restano almeno 4 px tra le icone (anello compreso) e le barre delle armi, e almeno 2 px tra icone vicine. Nessuna sovrapposizione con «Sinistra», «Destra», «Fuori uso» e «Livello N», anche con livello a due cifre.
- **22.7 Dimensioni.** Diametro, anello compreso, di almeno 20 px a 568×320, 26 px a 667×375, 28 px a 844×390 e 932×430; uguale per tutte le icone e indipendente da quanti bonus sono attivi.
- **22.8 Altezza.** Tutte le icone hanno il centro alla stessa altezza, a non più di 4 px dal centro delle cifre del punteggio, e sono intere dentro lo schermo.
- **22.9 Leggibilità.** Sfondo scuro semitrasparente; parte piena e parte vuota dell'anello distinguibili a tramonto, notte e alba.
- **22.10 Pulizia.** Sotto il punteggio non resta alcuna etichetta dei bonus. Durata ed effetti non cambiano.

## 12. Nuovi nemici pubblicati

### 12.1 Scheda #5: nuovi nemici per livello
**Pubblicata nella 1.0.35 (commit `d2e0dfc`) e approvata dall'utente dopo la prova della 1.0.36 (2026-12-30).** Bilanciamento accettato dal product owner, con una deroga al criterio 5.21, che resta **non concluso** (esito sotto il criterio). Il confronto è con la 1.0.32: 1.0.33 e 1.0.34 cambiano solo la grafica. In questo paragrafo «come prima» significa come nelle versioni fino alla 1.0.34.

Due nemici: il **caccia in picchiata** dal livello 2 e il **bombardiere scortato** dal livello 3. Prendono il posto di una parte degli altri aerei, non si aggiungono. Compaiono solo durante le ondate. Livello 1, boss, scorta del boss, caccia e bombardieri normali sono come prima.

**Caccia in picchiata**
- *Comparsa.* Quando deve arrivare un caccia, una quota è in picchiata. Al massimo due in volo; oltre, arriva un caccia normale. In ogni livello dal 2, il primo caccia dopo i 10 s è in picchiata.
- *Traiettoria.* Sceglie a caso un'arma in funzione. Avviso (1,2 s): appare in alto (altezza 10-16%), entro il 25% della larghezza dalla verticale dell'arma e tra il 10% e il 90% dello schermo, quasi fermo, e si inclina verso di lei. Picchiata (2,4 s): scende accelerando fino a circa metà dell'altezza (47,5% a fine discesa, al massimo 50,5% all'inizio della risalita), ingrandendosi (`z` da 0,85 a 0,25). Risalita (1 s): torna verso l'alto ed esce sopra il giocatore. In tutto 4,6 s, contro circa 8,4 s di un caccia normale.
- *Attacco.* Una sola raffica di 2 proiettili normali, a 0,22 s l'uno dall'altro, al 45% della picchiata (circa 2,3 s dopo la comparsa). Ogni proiettile fa 7 danni, vola 2,6 s, si può abbattere ed è fermato dallo Scudo. Non si schianta sull'arma.
- *Come si riconosce.* Sagoma e assetto diversi dal caccia normale, scie sottili dalle ali in picchiata. Si reagisce abbattendolo durante l'avviso o la discesa (bastano circa 0,3 s di fuoco a segno) oppure abbattendo i proiettili.
- *Se non viene abbattuto.* Se ne va, senza altri danni né penalità; al massimo ha inflitto 14 danni.
- *Se viene abbattuto.* 150 punti, cassa con la probabilità dei caccia (12%). I proiettili non ancora sparati non partono.

**Bombardiere scortato**
- *Comparsa.* Quando deve arrivare un bombardiere, una quota ha la scorta. Un solo gruppo in volo, almeno 15 s tra una comparsa e l'altra, mai nei primi 10 s né negli ultimi 10 s delle ondate; altrimenti arriva un bombardiere normale. In ogni livello dal 3, il primo bombardiere dopo i 10 s è scortato.
- *Compensazione.* Il gruppo occupa più intervalli: l'aereo successivo arriva dopo `convoyGap` intervalli (2,3) invece di uno.
- *Traiettoria.* Il bombardiere attraversa il cielo come prima (`z` 0,55). Due caccia normali volano in formazione, uno davanti e uno dietro, a 2,6 raggi del bombardiere dal suo centro.
- *Attacco.* Il bombardiere sgancia bombe come prima. In formazione ogni caccia spara un proiettile normale ogni 3-4 s, il primo dopo 2,5-3,5 s.
- *Come si riconosce.* Dalla formazione, che entra insieme da un lato. Il giocatore sceglie: prima il bombardiere, che ferma le bombe ma libera la scorta, o prima i caccia.
- *Se cade il bombardiere.* I caccia superstiti rompono la formazione e diventano caccia normali: si avvicinano, primo colpo dopo 1-2 s, via dopo circa 4 s.
- *Se cadono i caccia.* Il bombardiere prosegue da solo.
- *Se non viene abbattuto.* Il gruppo esce dal lato opposto, senza penalità.
- *Punti e casse.* Come prima: 300 e 35% per il bombardiere, 100 e 12% per ogni caccia. Nessun premio aggiuntivo.

**Regole comuni**
- Fine ondate: come prima, la tregua inizia quando il cielo è vuoto, nuovi nemici compresi.
- Promozione di metà ondate: ferma tutto; alla ripresa picchiate e formazioni continuano da dove erano.
- Boss: nessun nemico nuovo durante lo scontro.
- Contraerea: li colpisce come gli altri aerei. Una salva abbatte un caccia in picchiata; nel gruppo sceglie a caso.
- Scritte «Caccia in picchiata!» e «Bombardiere scortato!» alla prima comparsa di ogni partita, nello stile di «Caccia di scorta!».
- Audio: nessun suono nuovo; esplosioni e colpi sono quelli dei caccia e dei bombardieri.
- Vita: +5% a livello, come gli altri aerei.

**Valori pubblicati in `CFG`.** Tre sono cambiati con la taratura: `diverShareUp` (era 0,01), `convoyGap` (era 2,2) e `convoyFire` (era 3,4). Con `diverShareUp` 0 la quota di picchiate resta al 12% a ogni livello e `diverShareMax` non interviene.

| Valore | Pubblicato | Intervallo per la taratura |
|---|---|---|
| `newWait` secondi iniziali del livello prima di garantire un nemico nuovo; per i gruppi anche attesa iniziale e finale | 10 | fisso |
| `diverFrom` primo livello con le picchiate | 2 | fisso |
| `diverShare` quota dei caccia al primo livello | 0,12 | 0,10-0,30 |
| `diverShareUp` aumento a livello | 0 | 0-0,05 |
| `diverShareMax` quota massima | 0,25 | 0,25-0,40 |
| `divers` massimo in volo | 2 | 1-2 |
| `diverHp` vita | 4 | 3-5 |
| `diverWarn` avviso, secondi | 1,2 | 1,0-1,5 |
| `diverDive` picchiata, secondi | 2,4 | 2,0-3,0 |
| `diverClimb` risalita, secondi | 1 | 0,8-1,2 |
| `diverLow` altezza a fine discesa, frazione dello schermo | 0,475 | fisso |
| `diverFireAt` punto della discesa in cui parte la raffica | 0,45 | fisso |
| `diverBurst` proiettili | 2 | 2-3 |
| `diverBurstGap` secondi tra i due proiettili | 0,22 | fisso |
| `diverPoints` punti | 150 | fisso |
| `convoyFrom` primo livello con la scorta | 3 | fisso |
| `convoyShare` quota dei bombardieri al primo livello | 0,20 | 0,10-0,30 |
| `convoyShareUp` aumento a livello | 0,04 | 0-0,06 |
| `convoyShareMax` quota massima | 0,45 | 0,30-0,50 |
| `convoyEvery` secondi minimi tra due gruppi | 15 | 12-20 |
| `convoyGap` intervalli occupati dal gruppo | 2,3 | 2-3 |
| `convoyFire` secondi minimi tra i colpi di un caccia in formazione (più 0-1 a caso) | 3 | 3,0-4,5 |
| `convoyDist` distanza dei caccia dal bombardiere, in suoi raggi | 2,6 | fisso |

In un'eventuale nuova taratura si cambiano prima le quote, poi `convoyGap` e `convoyFire`, per ultimi vita e tempi. Gli altri valori di `CFG` non si toccano.

**Criteri: comportamento**
- **5.1 Livello 1.** A parità di sequenza casuale e di comandi, il livello 1 è identico alla versione 1.0.32: stessi aerei, istanti, colpi e punti.
- **5.2 Livelli di comparsa.** In 200 livelli simulati per ciascun livello da 1 a 12: nessuna picchiata al livello 1, nessun gruppo ai livelli 1 e 2; almeno una picchiata in ogni livello dal 2 e almeno un gruppo in ogni livello dal 3, se la partita non finisce prima.
- **5.3 Frequenza.** Con i valori scelti, in media 4-8 picchiate al livello 2 e 2-4 gruppi al livello 3. Il totale degli aerei per livello, contando ogni membro del gruppo, resta entro ±5% della 1.0.32.
- **5.4 Limiti.** Mai più di `divers` picchiate né più di un gruppo in volo; distanza minima e finestre di comparsa dei gruppi sempre rispettate.
- **5.5 Picchiata.** Durate di avviso, discesa e risalita entro 0,1 s da `CFG`. Fino all'uscita il centro resta nell'area raggiungibile dal mirino (2-98% e 5-75%); l'uscita inizia quando, durante la risalita, il centro supera verso l'alto il 5% dell'altezza. Nessun colpo prima della picchiata.
- **5.6 Danno della picchiata.** Non contrastata toglie esattamente `diverBurst` × 7 di vita, 0 con lo Scudo attivo. Abbattuta prima della raffica: 0.
- **5.7 Arma distrutta.** Nessuna picchiata nuova mira a un'arma fuori uso. Se l'arma è distrutta durante la discesa, i colpi vanno all'altra.
- **5.8 Formazione.** Finché il bombardiere è vivo i caccia mantengono posizione e velocità, non rimbalzano ai bordi e non spariscono prima di lui. A 568×320, 667×375, 844×390 e 932×430 mirando al centro di un membro si colpisce quello, anche con Mirino largo.
- **5.9 Rottura.** Abbattuto il bombardiere, i superstiti diventano caccia normali senza salti di posizione o dimensione.
- **5.10 Punti e casse.** Punti 150, 300 e 100, raddoppiati con Punti doppi. Su 10.000 abbattimenti per tipo, casse al 12% e al 35% con tolleranza di 1,5 punti percentuali.
- **5.11 Fasi.** La tregua parte solo a cielo vuoto e la durata media della fase «ultimi aerei» non supera di oltre 1 s quella della 1.0.32. Durante il boss nessuna picchiata e nessun gruppo.
- **5.12 Promozione e Contraerea.** Una promozione durante una picchiata o con un gruppo in volo non cambia posizioni, tempi o colpi. La Contraerea colpisce tutti i nuovi nemici; con `diverHp` 4 una salva abbatte una picchiata almeno fino al livello 12.
- **5.13 Riconoscibilità.** Nelle 15 combinazioni di livrea e scenario la picchiata si distingue dal caccia normale per sagoma e assetto, non solo per il colore, già durante l'avviso. Verifica su immagini, poi prova dell'utente.
- **5.14 Scritte.** Ciascuna compare una sola volta per partita.
- **5.15 Audio e codice.** `SOUND_FLAGS` e `VOL` invariati. Nessuna dipendenza o file nuovo; tutti i valori nuovi in `CFG`. README aggiornato.

**Criteri: simulazione**
Script Node fuori dal repository, che esegue la logica vera di `index.html` nella 1.0.32 e nella versione nuova, a 844×390 e con casualità ripetibile. I tre giocatori si tarano **sulla 1.0.32** e poi non si cambiano più; reagiscono ai nemici nuovi con le stesse regole usate per gli altri.

| Giocatore | Reazione | Errore di mira | Comportamento | Livello mediano sulla 1.0.32 |
|---|---|---|---|---|
| Debole | circa 0,7 s | ampio | un'arma per volta, ricarica solo a vuoto, bersaglio più vicino | 2-4 |
| Medio | circa 0,45 s | medio | due armi, ricarica quando il cielo è libero | 5-7 |
| Buono | circa 0,25 s | piccolo | due armi, prima bombe e razzi, ricarica nelle pause | 9-11 |

- **5.16 Partite.** Almeno 1.000 partite intere per giocatore e versione (6.000 in tutto). Per la taratura intermedia ne bastano 200.
- **5.17 Prova per livello.** Almeno 200 ondate per ogni livello da 1 a 12, giocatore e versione, con armi che registrano i danni senza rompersi e la stessa dotazione di potenziamenti nelle due versioni. Serve a confrontare i livelli senza l'effetto di chi è già stato eliminato.
- **5.18 Livello raggiunto.** Per ogni giocatore la media cambia al massimo di 0,5 livelli e la mediana al massimo di 1, in più o in meno. Il buono resta con mediana 9-11.
- **5.19 Danni per livello.** Nella prova 5.17 si confrontano i danni medi delle ondate con la 1.0.32, a ogni livello dal 2 al 12. *Debole:* entro ±15%, e ai livelli 2 e 3 l'aumento non supera il 10%; nessuna tolleranza assoluta. *Medio e buono:* la differenza non supera il maggiore tra il 15% e 10 punti di vita (somma delle due armi), meno di una picchiata non contrastata (14).
- **5.20 Giocatore debole.** La quota di partite del debole finite al livello 2 o al 3 non aumenta di oltre 5 punti percentuali, per ciascuno dei due livelli.
- **5.21 Crescita lineare.** Solo per il debole, nella prova 5.17. Per ogni versione si calcola la retta di regressione (minimi quadrati, livelli con lo stesso peso) dei danni medi ai livelli 2-10; lo scarto S è la massima distanza assoluta dalla retta, in percentuale della media dei nove danni medi di quella versione. La differenza ΔS (nuova meno 1.0.32) si riporta con l'intervallo di confidenza al 95%. *Rispettato* se l'estremo superiore non supera +5 punti percentuali; *non rispettato* se l'estremo inferiore li supera; altrimenti *non concluso*: si raddoppiano le ondate, fino a 12.000 per livello e versione, e se resta tale decide il product owner. S misura solo la forma della crescita; l'entità dei danni la controlla il 5.19. Medio e buono subiscono danni quasi nulli, su cui la retta non è significativa: per loro valgono 5.18, 5.19 e 5.22.
  - *Esito (2026-12-30, 12.000 ondate per livello e versione):* **non concluso, accettato in deroga.** S da 39,59% a 42,60%; ΔS +3,02, intervallo da +1,18 a +5,05, cioè 0,05 oltre il limite. La deroga vale solo per questi valori di `CFG`; formula e limite restano invariati. Motivi in `docs/decisioni.md`.
- **5.22 Punteggio.** Punti medi per livello, nella prova 5.17, entro ±15% della 1.0.32.
- **5.23 Resoconto.** Tabella con valori scelti, parametri dei giocatori, risultati delle due versioni e criteri non rispettati. Se nessuna combinazione negli intervalli li rispetta, non si pubblica: la domanda torna al product owner.

**Conclusione.** Scheda conclusa: l'utente l'ha approvata dopo la prova sul telefono. Il criterio 5.21 resta non concluso, accettato in deroga.

## 13. Plancia della torretta (scheda #21)
**Corretta nella 1.0.34 (commit `db81bd4`) e approvata dall'utente dopo la prova della 1.0.36 (2026-12-30).** L'altezza era già approvata (prova della 1.0.33). Nella 1.0.33 un frontale di metallo e la targa del boss nascondevano in parte le armi che ruotavano verso il centro; ora le armi stanno sempre davanti (21.10).

Soluzione scelta dall'utente (proposta 2), **con altezza inferiore** a quella dell'immagine. Sostituisce il riquadro scuro della 1.0.32. Cambia solo la grafica: `CFG`, controlli e suoni restano uguali. Misure e «riposo» come nel §11.

Un pannello blindato verde, dello stesso metallo delle armi, sale dal bordo inferiore e unisce le due mitragliatrici. È un pezzo solo, sempre dietro le armi, e porta sei alloggiamenti in fila.

Durante il boss una **targa** d'acciaio con nome e barra della vita poggia sul pannello, anch'essa dietro le armi.

Ordine, dal fondo: pannello, alloggiamenti con icone e numeri, targa; poi le armi; sopra tutto i mirini.

| Misura massima o minima, px | 568×320 | 667×375 | 844×390 | 932×430 |
|---|---|---|---|---|
| Altezza del pannello nell'immagine | 31,5 | 49,5 | 50,5 | 50,5 |
| **Altezza massima del pannello** | **24** | **28** | **34** | **34** |
| Altezza massima della targa (era 28) | 22 | 22 | 22 | 22 |
| Altezza massima di pannello e targa (era 59,5 / 77,5 / 78,5 / 78,5) | 46 | 50 | 56 | 56 |
| Larghezza massima della fila | 188 | 212 | 248 | 248 |
| Lato minimo delle icone | 18 | 20 | 20 | 20 |

Le altezze si misurano dal bordo inferiore dello schermo al punto più alto del pannello, contorno compreso, senza scosse.

- **21.1 Altezza.** Pannello, targa e loro somma non superano i valori della tabella. Sugli altri schermi il pannello è alto al massimo 34 px se `W / H` ≥ 2; altrimenti 28 px, o 24 px se `H` < 350.
- **21.2 Alloggiamenti.** Sei, uguali, su una sola riga centrata su `W / 2`, sempre nell'ordine Canne, Corazza, Meccanico, Caricatore, Ricarica, Emergenza. Ognuno ha un posto fisso, che non cambia con i potenziamenti posseduti, la fase o il livello. La fila rispetta la larghezza massima; tra due alloggiamenti c'è almeno 1 px.
- **21.3 Contenuto.** Potenziamento posseduto: fondo scuro, stessa icona della carta e livello (1, 2 o 3) a destra. Mancante: coperchio verde con una vite, senza icona né numero. Icona e numero stanno interi nel proprio alloggiamento e non si toccano.
- **21.4 Inizio partita.** Senza potenziamenti si vede il pannello completo con sei coperchi. Il pannello c'è dal primo istante e in tutte le fasi, anche con un'arma distrutta. Una nuova partita richiude tutti gli alloggiamenti.
- **21.5 Emergenza.** Pronta: icona centrata, senza numero. Usata: l'alloggiamento si richiude subito con lo stesso coperchio dei mancanti. Scelta con un'arma già distrutta: resta chiuso, perché è usata all'istante.
- **21.6 Dimensioni.** Icone non inferiori alla tabella; numeri di almeno 12 px. Sugli altri schermi con `H` ≥ 320 icone di almeno 18 px.
- **21.7 Linea bianca degli iPhone.** Con `W / H` ≥ 2 il bordo inferiore dei numeri sta ad almeno 14 px dal fondo dello schermo e quello delle icone ad almeno 11 px. La linea può passare sul metallo, sul bordo degli alloggiamenti e sugli ultimi 2 px circa delle icone, mai sui numeri. Con `W / H` < 2 non si riserva spazio.
- **21.8 Boss.** La targa compare quando il dirigibile è in primo piano e sparisce a fine scontro. È larga quanto la fila (±2 px), centrata, e poggia sul pannello senza spazio in mezzo. Contiene per intero nome (almeno 12 px) e barra (alta almeno 6 px), che non si toccano; solo un'arma puntata verso il centro può coprirli (21.10). Il pannello non si sposta né cambia altezza. Tra la targa e le barrette delle parti del boss restano almeno 20 px. Nome e barra non compaiono più nella posizione di prima.
- **21.9 Armi a riposo.** Tra alloggiamenti e armi restano almeno 2 px, e le armi non coprono nome e barra del boss, anche con tutti i potenziamenti al massimo. Tra pannello e armi non si vede lo sfondo: il pannello arriva dietro entrambe. Fanno eccezione rinculo e braccio del Meccanico in movimento, che possono passare davanti agli alloggiamenti.
- **21.10 Armi sempre davanti.** In qualunque posizione, fase e livello di potenziamento, nessuna parte delle armi è nascosta da pannello, alloggiamenti, icone, numeri o targa del boss. Un'arma puntata verso il centro o oltre può coprire icone, numeri, nome e barra finché resta lì; quando torna a riposo sono di nuovo interi. Da verificare, con e senza boss, con i mirini al 50%, 62% e 98% per l'arma sinistra (50%, 38% e 2% per la destra), in alto (5%), al 42% e in basso (75%).
- **21.11 Mirini.** Mirino e scritta «Ricarica» stanno sopra armi, pannello, icone e targa.
- **21.12 Scosse.** In ogni fotogramma pannello, alloggiamenti, icone, numeri e targa (nome e barra compresi) hanno lo stesso spostamento delle armi: le distanze tra loro non cambiano. Con la scossa massima (16 px) sotto il pannello non si vede lo sfondo.
- **21.13 Leggibilità.** A tramonto, notte e alba, con vignettatura e grana: contrasto di almeno 4,5:1 tra numeri e fondo dell'alloggiamento e tra nome del boss e targa. Alloggiamenti pieni e chiusi si distinguono anche in scala di grigi; parte piena e vuota della barra hanno un contrasto di almeno 3:1.
- **21.14 Tocco.** Pannello e targa non intercettano i tocchi: mira e fuoco funzionano anche partendo da lì.
- **21.15 Pulizia.** Non resta il riquadro scuro della 1.0.32 né testo dei potenziamenti sotto il punteggio. Le scritte temporanee (per esempio «Corazza!») restano come oggi.
- **21.16 Caso limite.** Su ogni schermo di riferimento: punteggio `999999`, cinque bonus, cinque potenziamenti al livello 3 ed Emergenza pronta, boss in primo piano. Ad armi a riposo valgono insieme i criteri sopra e quelli della #22; con le armi puntate verso il centro vale il 21.10.

**Conclusione.** Scheda conclusa: l'utente l'ha approvata dopo la prova sul telefono. L'altezza non va cambiata.

## 14. Carte delle promozioni

### 14.1 Scheda #23: livello più chiaro sulle carte delle promozioni
**Pubblicata nella 1.0.36 e approvata dall'utente dopo la prova (2026-12-30).** Sostituisce «Livello N di 3», che indicava il livello da raggiungere ma poteva sembrare quello già posseduto.

| Potenziamento sulla carta | Scritta |
|---|---|
| Mai scelto (livello 0) | «Nuovo» |
| Al livello 1 | «Livello 1 → 2» |
| Al livello 2 | «Livello 2 → 3» |
| Riparazione d'emergenza | «Una volta sola», come prima |

- **23.1 Testo.** Per ciascuno dei cinque potenziamenti a livelli, ai livelli 0, 1 e 2, la carta mostra esattamente la scritta della tabella. «Livello N di 3» e «Livello 0 → 1» non compaiono mai.
- **23.2 Emergenza.** La carta mostra «Una volta sola», mai «Nuovo».
- **23.3 Livello massimo.** Un potenziamento al livello 3 non compare tra le carte, e nemmeno l'Emergenza già scelta.
- **23.4 Corrispondenza.** Il primo numero è il livello posseduto prima della scelta; dopo la scelta la plancia mostra il secondo, oppure 1 se la carta diceva «Nuovo».
- **23.5 Spazio.** A 568×320 e 844×390, con tre carte e per tutti e sei i potenziamenti, la scritta sta per intero dentro la carta, su una riga, e non si sovrappone alla descrizione. Distanza minima misurata dal tester: 27 px a 568×320, 62 px a 844×390.
- **23.6 Nessun altro effetto.** `CFG` e logica delle promozioni invariati: momenti, numero e scelta delle carte, effetti e attesa di 0,7 s.

**Conclusione.** Scheda conclusa: l'utente l'ha approvata dopo la prova sul telefono.

## 15. Classifica globale di tutti i giocatori (scheda #24)
**Pubblicata nella 1.0.37 e approvata dall'utente dopo la prova (2026-12-30).** Il server è su Cloudflare. Prima della pubblicazione, il 2026-12-30, l'utente ha approvato le immagini (pagina divisa in due e avviso, con i riquadri delle classifiche che si adattano al numero di righe) e la frase sulla privacy della schermata iniziale. Provenienza delle regole: **[U]** decisione dell'utente; **[O]** proposta dell'orchestratore a cui l'utente non ha obiettato; **[PO]** scelta minore del product owner.

### 15.1 Regole
**Giocatore**
- [U] Non si chiede alcun nome o dato. Il gioco genera un identificativo univoco casuale, mai mostrato a nessuno.
- [PO] L'identificativo sta nel `localStorage`, si crea alla prima partita e viaggia solo verso il server. Le risposte del server non contengono identificativi, nemmeno il proprio: la riga del giocatore è solo contrassegnata.
- [U] Ogni giocatore compare una volta sola.
- [O] Conta il suo punteggio migliore. A parità sta davanti chi l'ha fatto prima. [PO] Fa fede l'ora di ricezione del server; un punteggio uguale al proprio migliore non lo sostituisce.
- [O] Si parte da zero: i punteggi già salvati nel browser restano nella parte personale e non si importano.

**Che cosa si vede a fine partita**
- [U] La pagina è divisa in due parti: personale e globale. Personale a sinistra, globale a destra.
- [U] Il riquadro di ciascuna classifica si adatta al numero di righe: con poche righe è più basso, senza spazio vuoto in fondo.
- [O] Parte personale: le righe del §10, con la data corta giorno/mese. Fino alla 1.0.36 mostravano data e ora.
- [O] Riga globale: posizione, punteggio, livello e «Tu» sulla propria. [PO] Livello e punteggio sono quelli della partita migliore; la propria riga è evidenziata.
- [U] Si vedono i primi 10 e il numero totale di giocatori in classifica. Chi è fuori dai 10 vede anche la propria riga, quella del giocatore precedente e quella del successivo.
- [PO] Il totale conta solo chi ha almeno un punteggio registrato. Un separatore compare solo se tra due righe consecutive manca almeno una posizione.

**Partita e invio**
- [O] A ogni avvio, anche con «Tocca per rigiocare», il gioco chiede al server un **gettone di partita** firmato, monouso e legato al giocatore. La partita parte subito, senza aspettarlo.
- [U] Se la partita inizia senza connessione, un avviso dice che il punteggio non verrà registrato. [O] Non blocca il gioco e si ripete a fine partita.
- [PO] Il testo dipende da ciò che dichiara il dispositivo quando l'avviso compare, e a fine partita è lo stesso:
  - senza rete: «Senza connessione: il punteggio non entrerà nella classifica globale»;
  - in rete, ma il server non risponde o dà errore: «Classifica non raggiungibile: il punteggio non entrerà nella classifica globale».
- [PO] L'avviso è immediato se il dispositivo si dichiara senza rete o se la richiesta fallisce subito; altrimenti si aspetta il server per 5 s. Un gettone arrivato dopo si scarta: l'avviso resta vero.
- [O] Una partita iniziata senza gettone non si invia mai, anche se la connessione torna.
- [O] Se la connessione manca solo alla fine, il punteggio si invia appena possibile. [PO] Resta in attesa nel `localStorage` con il suo gettone; si riprova al ritorno della rete, alla riapertura del gioco e alla fine di ogni partita. Se le partite in attesa sono più d'una, si tiene solo la migliore.
- [PO] Il gettone vale 7 giorni. Lo stesso invio ripetuto, per esempio perché la risposta si è persa, dà lo stesso esito senza registrare due volte.
- [O] Il server controlla che il punteggio sia plausibile per il tempo trascorso (§15.3) e limita gli invii. [PO] Al massimo 60 gettoni l'ora per giocatore; un eventuale limite per rete lo definisce l'architetto, abbastanza largo per più persone sulla stessa connessione.

**Tecnologia e privacy**
- [U] Cloudflare, Workers e D1, con il piano gratuito.
- [PO] Nessun costo possibile: esaurite le quote gratuite la classifica non risponde, il gioco continua. Le quote le verifica l'architetto sulla documentazione aggiornata.
- [PO] `index.html` resta un solo file senza librerie. Il codice del server sta a parte nel repository; la chiave di firma è un segreto di Cloudflare, mai nel repository. Le prove usano un database separato.
- [U] Nota sulla privacy nella schermata iniziale, con questo testo esatto: «Classifica globale: inviamo punteggio, livello e un codice casuale. Niente nome né email.»
- La pagina «Privacy» e la cancellazione dei propri dati sono nella #25 (§16).
- [PO] Il README riporta in breve questi fatti, che anche la pagina «Privacy» deve rispettare:
  - si conservano un'impronta del codice casuale, il punteggio migliore, il livello e la data;
  - i dati di ogni partita (gettone, punteggio, livello, ore) restano nel database fino a **8 giorni**: il gettone scade dopo 7 e la pulizia è giornaliera. Le copie di ripristino di Cloudflare possono conservarli per altri 7 giorni;
  - Cloudflare tratta l'indirizzo IP per far funzionare il servizio e limitare gli abusi; il gioco non lo salva nel database.

### 15.2 Casi limite
| Caso | Comportamento |
|---|---|
| Nei primi 10, anche 10º | 10 righe al massimo, la propria evidenziata; nessuna riga in più |
| 11º | Primi 10, poi 11º (Tu) e 12º. Il precedente è già il 10º: non si ripete, nessun separatore |
| 12º | Primi 10, poi 11º, 12º (Tu) e 13º, senza separatore |
| Dal 13º in poi | Primi 10, separatore, precedente, Tu, successivo |
| Ultimo | Nessuna riga dopo la propria |
| Meno di 10 giocatori | Solo le righe esistenti, nessuna riga vuota; con uno solo «1 giocatore in classifica» |
| Caricamento | La parte personale compare subito; a destra «Caricamento…» |
| Errore, o nessuna risposta entro 10 s | A destra «Classifica non disponibile». Se il punteggio è in attesa: «Il punteggio verrà inviato appena possibile» |
| Partita senza gettone | Avviso ripetuto; se il server risponde si vede comunque la classifica, con la propria riga se si è già registrati |
| Punteggio inferiore al proprio migliore | La propria riga non cambia; sotto, «Il tuo migliore resta N» |
| Punteggio respinto | «Punteggio non registrato»; il migliore precedente resta |
| `localStorage` non disponibile | Si gioca, ma non si invia nulla: un codice nuovo a ogni visita farebbe comparire lo stesso giocatore più volte. Avviso all'inizio e alla fine: «Questo browser non salva i dati: il punteggio non entrerà nella classifica globale». La classifica si vede senza la propria riga |
| Si rigioca prima della risposta | L'invio prosegue; la risposta non copre la nuova partita |
| Gioco chiuso a metà partita | Nessun punteggio; il gettone scade inutilizzato |

### 15.3 Controllo di plausibilità
`T` = secondi tra l'emissione del gettone e l'arrivo del punteggio, sull'orologio del server; `L` = livello raggiunto; `P` = punteggio.

**Limiti ricavati con certezza dal codice**
- Il tempo di gioco non supera mai quello reale: ogni fotogramma avanza al massimo del tempo trascorso; pause e carte lo allungano soltanto.
- Un livello completato dura almeno **106,5 s**: ondate 90, tregua 5, arrivo del boss 8, caduta 3,5. Si aggiungono gli ultimi aerei e lo scontro, non contati.
- Ogni livello completato dà almeno i 2.000 punti del boss.
- Tutti i punti sono multipli di 10, anche raddoppiati.

| Controllo | Regola |
|---|---|
| Formato | `L` intero ≥ 1; `P` intero ≥ 0 e multiplo di 10 |
| Tempo minimo | `T + 10 ≥ 106,5 × (L − 1)`. I 10 s coprono il gettone emesso fino a 5 s dopo l'avvio |
| Punti minimi | `P ≥ 2.000 × (L − 1)` |
| Punti massimi | `P ≤ 26.000 × L + 1.500 × L × (L − 1) + (100 + 10 × L) × max(0, T − 106,5 × L)` |

**Il massimo è misurato, non dimostrato.** Dipende dal caso (tipo di aerei, casse, Punti doppi) e dalla durata dello scontro: il boss non ha limite di tempo e i suoi colpi abbattuti danno punti, sempre più in fretta con il livello. Da qui il termine legato a `T`.

L'architetto lo ha misurato con la logica della 1.0.36, controllando il punteggio ogni 5 s nel caso di tempo peggiore. Quota = punteggio in percentuale del massimo; il limite di CG.17 è 70%.

| Giocatore simulato (844×390) | Partite | Quota massima, formula provvisoria | Quota massima, formula attuale |
|---|---|---|---|
| Buono | 1.000 | 71,7% | 64,7% |
| Quasi perfetto | 1.000 | 65,7% | 59,8% |
| Quasi perfetto, boss prolungato | 200 | 53,6% | 43,9% |
| Buono, boss prolungato | 200 | 55,7% | 49,3% |

- La formula provvisoria (23.000 per livello, 150 al secondo) superava il 70% con il giocatore buono ed è stata sostituita. Nessuna partita respinta con nessuna delle due.
- **Limite della misura:** le partite con il boss prolungato si fermano a 2 ore simulate; 91 su 200 (quasi perfetto) e 25 su 200 (buono) non erano finite. Oltre le 2 ore non c'è una misura. I giocatori simulati non coprono ogni strategia umana: il margine del 30% serve a questo.
- Dati completi in `docs/architettura.md`.

Per abbassare i coefficienti serve ripetere la prova. Se cambiano i punti o i tempi in `CFG`, i limiti del server si aggiornano prima di pubblicare il gioco e accettano anche la versione precedente, che può essere ancora aperta su qualche telefono.

### 15.4 Criteri di accettazione
Misure a 568×320, 667×375, 844×390 e 932×430.

**Classifica**
- **CG.1 Una volta sola.** Dopo 5 partite dello stesso giocatore, con punteggi diversi, il database ha una sola riga per lui, con il migliore e il livello di quella partita; il totale cresce di 1.
- **CG.2 Ordine.** Punteggio decrescente; a parità, prima quello registrato prima. Ripetere il proprio migliore non cambia la posizione.
- **CG.3 Righe.** Con 1, 9, 10, 11, 12, 13 e 50 giocatori, e il giocatore in ogni posizione possibile, le righe sono quelle del §15.2: nessuna ripetuta, posizioni e totale esatti.
- **CG.4 Riservatezza.** L'identificativo non compare a schermo, negli indirizzi delle richieste o nelle risposte del server. Ha almeno 122 bit casuali, da un generatore crittografico.
- **CG.5 Da zero.** Con vecchi punteggi nel browser, al primo avvio non ne parte nessuno.

**Pagina di fine partita**
- **CG.6 Spazio.** Con il caso più pieno (13 righe, separatore, totale, posizioni a quattro cifre, punteggi a sei cifre, livello a due) tutto è visibile senza scorrere, senza sovrapposizioni tra le due parti, il pulsante Audio e «Tocca per rigiocare». Testi di almeno 11 px.
- **CG.19 Riquadri adattati alle righe.** Con 1, 2, 3 e 4 righe personali e con 1, 4, 10, 12 e 13 righe globali, con e senza separatore e messaggio, e negli stati senza righe: ogni riquadro finisce al massimo 12 px sotto il suo ultimo testo o riga, con lo stesso margine (±2 px) in tutti i casi, e nulla ne esce. Il bordo superiore e l'altezza delle righe non cambiano con il numero di righe, nemmeno quando la classifica arriva dopo «Caricamento…». «Tocca per rigiocare» e il pulsante Audio non si spostano.
- **CG.7 Parte personale.** Stesse partite, nello stesso ordine, della 1.0.36, con data `gg/mm`; compare subito, anche senza rete.
- **CG.8 Stati.** Ogni caso del §15.2 mostra il testo indicato. Nessun errore blocca il gioco o impedisce di rigiocare.

**Connessione**
- **CG.9 Avvio.** La partita parte al tocco con la stessa prontezza della 1.0.36, con server veloce, lento o assente.
- **CG.10 Avviso.** Dispositivo che si dichiara senza rete: «Senza connessione: …» entro 1 s dall'avvio. Dispositivo in rete: «Classifica non raggiungibile: …», entro 1 s dal fallimento se la richiesta fallisce prima dei 5 s (server spento o risposta di errore), tra 5 e 6 s dall'avvio se nessuno risponde. I testi sono quelli interi del §15.1. L'avviso resta almeno 4 s, non ferma il gioco, non intercetta i tocchi, non copre punteggio e barre della vita, e si ripete a fine partita. Con il gettone ricevuto in tempo non compare.
- **CG.11 Senza gettone.** Partita iniziata senza rete e finita con la rete: nessun invio, né allora né dopo.
- **CG.12 Rete persa alla fine.** Partita iniziata con gettone e finita senza rete: il punteggio si registra una sola volta al ritorno della rete, anche dopo aver chiuso e riaperto il gioco, entro 7 giorni.

**Server**
- **CG.13 Gettone.** Respinti: firma alterata, gettone scaduto, di un altro giocatore o già usato con un punteggio diverso. Lo stesso invio ripetuto dà lo stesso esito. Due invii contemporanei con lo stesso gettone producono una sola registrazione.
- **CG.14 Plausibilità.** Per ogni regola del §15.3 un caso appena dentro è accettato e uno appena fuori è respinto.
- **CG.15 Limite.** Il 61º gettone in un'ora per lo stesso giocatore è rifiutato; il gioco si comporta come con un errore del server.
- **CG.16 Costi e segreti.** Piano gratuito, senza metodo di pagamento richiesto dal progetto. Nessun segreto nel repository e nella sua storia. Le prove non scrivono nel database pubblico.
- **CG.17 Nessun buon giocatore scartato.** Simulazione con la logica vera di `index.html`: almeno 1.000 partite del giocatore buono del §12, 1.000 di uno quasi perfetto e 200 di uno che prolunga apposta gli scontri con il boss per almeno 5 minuti. Zero partite respinte, e punteggio mai oltre il 70% del massimo. Se non basta, si alzano i coefficienti. Le partite con il boss prolungato si possono fermare a 2 ore simulate, dichiarando quante non sono finite. *Esito:* rispettato nella misura dell'architetto sulla 1.0.36, l'unica con i volumi interi e con il limite descritto nel §15.3. Il tester ne ha verificato solo un campione. Si ripete se cambiano punti o tempi.

**Gioco invariato**
- **CG.18** `CFG`, controlli, suoni e punteggio invariati; nessuna libreria nel gioco. Nella schermata iniziale la nota sulla privacy ha esattamente il testo del §15.1, è visibile per intero sui quattro schermi e non resta alcun segnaposto. Il README riporta i fatti del §15.1.

**Conclusione.** Scheda conclusa: l'utente l'ha approvata dopo la prova sul telefono.

### 15.5 Limiti noti
- Cambiare dispositivo o browser, o cancellare i dati, fa nascere un giocatore nuovo; la vecchia riga resta in classifica.
- Su iPhone il gioco aperto dalla schermata Home e quello aperto in Safari possono avere memorie separate, quindi contare come due giocatori. Safari può inoltre cancellare i dati dei siti non visitati da tempo.
- Il codice del gioco è pubblico: nessuna chiave può dimostrare che un punteggio arrivi davvero dal gioco. Gettone e controlli fermano i falsi grossolani; un punteggio falso ma credibile può passare.
- Un punteggio può andare perso se la partita finisce senza rete mentre è già in attesa un punteggio più alto: si conserva solo quello più alto. Se poi il server lo rifiuta, quello più basso si recupera solo se la pagina di fine partita è ancora aperta; se nel frattempo il gioco è stato chiuso o si è rigiocato, non entra in classifica globale. Resta comunque tra i punteggi personali.

### 15.6 Fuori da questa scheda
Nomi o soprannomi, account, recupero su un altro dispositivo, classifiche per periodo, classifica visibile dalla schermata iniziale.

## 16. Pagina «Privacy» e cancellazione dei propri dati (scheda #25)
**Pubblicata nella 1.0.38 e approvata dall'utente dopo la prova sul telefono.** Prima della pubblicazione, il 2026-12-30, l'utente ha approvato la forma, poi le immagini con il testo del §16.2. Marcature **[U]**, **[O]** e **[PO]** come nel §15.

### 16.1 Regole
**Pagina**
- [U] Pagina breve, con un pulsante per cancellare i propri dati e il contatto tramite le issue di GitHub: `https://github.com/CarloMandelli/Torretta/issues`.
- [U] Nessun interruttore per non partecipare alla classifica.
- [U] Il responsabile è indicato come «l'autore del gioco», senza nome.
- [U] Nella schermata iniziale, sotto i 600 px di larghezza, la riga «Un pollice per lato: trascina per mirare e sparare» passa da corpo 16 a corpo 14.
- [PO] Sta dentro `index.html`. Si apre con «Privacy» dalla schermata iniziale e da quella di fine partita, perché dopo una partita non si torna alla schermata iniziale senza ricaricare. Mai durante una partita o una promozione. La posizione è quella delle immagini approvate (`docs/design.md`).
- [PO] «Chiudi» riporta alla schermata di partenza. Nessun tocco nella pagina avvia una partita. La frase già approvata nella schermata iniziale resta.
- [PO] Aprire la pagina non invia nulla. Il collegamento a GitHub si apre solo al tocco, in una nuova scheda.

**Cancellazione**
- [PO] Serve una conferma. Nei primi 0,7 s i tocchi sulla conferma sono ignorati, così un doppio tocco non cancella.
- [PO] Sul server si cancellano insieme la riga in classifica e tutti i dati delle partite di quel codice, gettoni compresi. Ripetere la richiesta non è un errore.
- [PO] Solo dopo la risposta positiva del server si eliminano dal browser il codice casuale, il punteggio in attesa e ogni gettone ancora in memoria. Se il server non conferma, il codice resta: senza, non si potrebbe più riprovare.
- [PO] Se il server non conferma, il punteggio appena concluso, che la cancellazione aveva fermato, torna in attesa di invio: altrimenti si perderebbe.
- [PO] I punteggi personali e la scelta dell'audio restano: sono solo nel browser. La pagina lo dice.
- [PO] Il gioco non crea un codice nuovo finché non inizia un'altra partita. Quella partita è di un giocatore nuovo, senza legami con il precedente.
- [PO] Prima di cancellare si aspetta la fine di una richiesta già partita (al massimo 10 s) e intanto non ne partono altre; poi si aspetta il server per al massimo 10 s. In questo tempo non si può chiudere la pagina né iniziare una partita.

### 16.2 Testi esatti
Titolo: «Privacy». Testo, approvato dall'utente:

> Per la classifica globale salviamo un codice casuale cifrato in modo irreversibile, il tuo punteggio migliore, il livello, la data e l'ora, finché non li cancelli. Per evitare punteggi falsi registriamo anche ogni partita (inizio, fine, punteggio e livello) e la eliminiamo dopo circa 8 giorni.
>
> Non chiediamo nome, email o posizione e non usiamo pubblicità o tracciamento. Il gioco è su GitHub e il server su Cloudflare: ricevono l'indirizzo IP per funzionare e limitare gli abusi. Noi non lo salviamo.
>
> Puoi cancellare i tuoi dati con il pulsante qui sotto, solo da questo browser. Le copie di ripristino possono conservarli fino a 7 giorni in più. I tuoi punteggi personali restano: sono solo in questo browser.
>
> Responsabile: l'autore del gioco. Per domande c'è la pagina delle issue su GitHub: è pubblica, non scriverci dati personali.

| Elemento | Testo |
|---|---|
| Pulsanti della pagina | «Cancella i miei dati», «Scrivi su GitHub», «Chiudi» |
| Conferma | «Cancellare i tuoi dati dalla classifica globale? Si elimina anche un eventuale punteggio in attesa di invio. Non si può annullare.» |
| Pulsanti della conferma | «Cancella», «Annulla» |
| Attesa | «Cancellazione in corso…» |
| Riuscita | «Dati cancellati dalla classifica globale. I tuoi punteggi personali restano in questo browser.» |
| Nessun dato | «Nessun dato da cancellare: nella classifica globale non c'è nulla di questo browser.» |
| Senza rete | «Senza connessione: i dati non sono stati cancellati. Riprova quando torna la rete.» |
| Server senza risposta o in errore | «Cancellazione non confermata. Riprova più tardi.» |
| Memoria non disponibile | «Questo browser non salva i dati: qui non c'è un codice con cui trovare i tuoi.» |

Il testo è stato confrontato con `server/worker.js` e `index.html` della 1.0.38, cancellazione compresa. Nella sostanza è vero; il primo paragrafo semplifica in tre punti, che il README precisa:
- «cifrato in modo irreversibile»: tecnicamente è un'impronta (SHA-256), non una cifratura. Dall'impronta non si risale al codice;
- «ogni partita»: solo quelle per cui il server ha emesso un gettone. Fine, punteggio e livello ci sono solo se il punteggio è arrivato al server;
- «inizio» e «fine»: sono le ore in cui il server emette il gettone e riceve il punteggio. Se l'invio è rimandato, la «fine» è più tarda di quella vera. Per ogni partita si salvano anche l'impronta del codice, l'identificativo del gettone e l'esito del controllo.

**Se cambiano i dati salvati, si aggiornano insieme pagina e README.**

### 16.3 Casi limite
| Caso | Comportamento |
|---|---|
| Nessun codice nel browser | «Nessun dato», senza chiamare il server e senza creare un codice |
| Codice presente, server senza dati | «Nessun dato»; si eliminano comunque codice e punteggio in attesa |
| Dispositivo che si dichiara senza rete | «Senza rete», subito; nel browser non cambia nulla. La cancellazione non resta in coda |
| Risposta del server persa | «Cancellazione non confermata»; il codice resta. Riprovando, l'esito è «Nessun dato» se era già riuscita. Il punteggio in attesa può cambiare (PR.6) |
| Memoria non disponibile | Testo dedicato, nessuna richiesta |
| Invio in corso | Si aspetta la fine, poi si cancella |
| Punteggio in attesa | Dopo una cancellazione confermata non si invia più. Se il gioco si chiude durante la cancellazione, il suo gettone non esiste più sul server e l'invio è respinto |
| Aperta da fine partita | Dopo la cancellazione la parte globale si ricarica senza la propria riga e senza messaggi sul punteggio; la parte personale non cambia |
| Partita aperta in un'altra scheda del browser | A fine partita il punteggio è respinto: il gettone non esiste più |
| Telefono in verticale | «Ruota il telefono»; tornando in orizzontale la pagina è ancora lì |

### 16.4 Criteri di accettazione
Misure a 568×320, 667×375, 844×390 e 932×430.

- **PR.1 Testi.** Pagina, pulsanti ed esiti riportano esattamente i testi del §16.2. Nessun nome dell'autore, salvo quello già presente nell'indirizzo di GitHub.
- **PR.2 Spazio.** Tutto il testo è visibile senza scorrere, corpo di almeno 11 px, senza sovrapposizioni. Il gioco sceglie il corpo più grande che entra, al massimo 14: a 568×320 è 12. Solo in finestre più basse degli schermi di riferimento può scendere a 10 o 9. Ogni pulsante ha un'area di tocco di almeno 44×44 px, compreso «Privacy» nelle due schermate, che non si sovrappone a quella dell'Audio.
- **PR.3 Apertura.** «Privacy» funziona nelle due schermate e non avvia una partita. Durante partita e promozioni non c'è. Aprire e chiudere la pagina non genera richieste di rete né scritture nel browser.
- **PR.4 Conferma.** Senza conferma non parte alcuna richiesta. «Annulla» torna alla pagina. Un doppio tocco entro 0,7 s non cancella.
- **PR.5 Server.** Dopo la cancellazione, nessuna riga di quel giocatore in `classifica` e in `partite`; quelle degli altri sono invariate e il totale cala di 1 se era in classifica. Le due cancellazioni riescono o falliscono insieme.
- **PR.6 Browser.** Dopo «Riuscita» o «Nessun dato» non restano `torretta.giocatore` e `torretta.sospeso`; `torretta.punteggi` e `torretta.audio` sono identici a prima. Dopo «Senza rete» e «Memoria non disponibile» nulla è cambiato. Dopo «Cancellazione non confermata» codice, punteggi personali e audio sono identici a prima; `torretta.sospeso` può cambiare in due soli modi: esce un punteggio a cui il server ha già risposto, per esempio rifiutandolo, ed entra quello valido appena concluso che la cancellazione aveva fermato. Quest'ultimo non deve andare perso.
- **PR.7 Nulla ricompare.** Con un punteggio in attesa, con un invio in corso (risposta lenta fino a 10 s), con un gettone appena richiesto e con la pagina di fine partita aperta: dopo la cancellazione, il ritorno della rete, la riapertura del gioco e la ripetizione a mano del vecchio invio, il vecchio giocatore non torna in classifica.
- **PR.8 Giocatore nuovo.** Dopo la cancellazione nessun codice nuovo fino alla partita successiva; quella partita ha un codice diverso e compare con il proprio punteggio, anche se più basso del vecchio migliore.
- **PR.9 Esiti.** Ogni caso del §16.3 dà l'esito indicato, al massimo circa 20 s dopo la conferma (tolleranza 1 s): 10 s per una richiesta già partita e 10 s per la cancellazione. Con il server muto l'esito arriva di solito entro 17-18,5 s, perché la richiesta precedente è partita prima della conferma. La pagina si può poi chiudere e si può giocare.
- **PR.10 Protezione.** Si cancellano solo i dati del codice inviato. Il codice viaggia nel corpo della richiesta, mai nell'indirizzo; una richiesta senza codice valido è respinta. Vale il limite per rete.
- **PR.11 Collegamento.** «Scrivi su GitHub» apre l'indirizzo del §16.1 in una nuova scheda, anche dal gioco aperto dalla schermata Home.
- **PR.12 Gioco invariato.** `CFG`, controlli, suoni e regole della classifica non cambiano; nessuna libreria. Il README descrive cancellazione, conservazione e contatto in modo coerente con la pagina, con le precisazioni del §16.2.
- **PR.13 Schermata iniziale.** La riga «Un pollice per lato…» ha corpo 14 se la larghezza è minore di 600 px, 16 altrimenti. Sta su una riga sola, senza toccare altri elementi. Sotto i 600 px anche il suggerimento per iPhone si riduce, da corpo 13 a 12, per non entrare nell'area di tocco dell'Audio.

**Conclusione.** Scheda conclusa: l'utente l'ha approvata dopo la prova sul telefono.

### 16.5 Limiti noti
- Si cancella solo dal browser che ha il codice. Chi ha cambiato telefono o svuotato i dati del browser non può dimostrare qual è la sua riga.
- Se la rete cade mentre si chiede un gettone, la richiesta può arrivare al server dopo la cancellazione. Resterebbero un'impronta e un'ora, eliminate entro circa 8 giorni; in classifica non compare nulla.
- Per scrivere nelle issue serve un account GitHub.

## 17. Icona del gioco (scheda #26)
**Pubblicata nella 1.0.39, in attesa della prova dell'utente sul telefono.** Fino alla 1.0.38 il gioco non aveva icone. Marcature **[U]** e **[PO]** come nel §15.

### 17.1 Regole
- [U] L'icona è la proposta C, «la torretta al tramonto», senza modifiche. Disegno e misure in `docs/design.md`.
- [PO] Si vede nella scheda del browser, nella schermata Home di iPhone e nell'app installata su Android.
- [PO] A 32 e 16 px si usa la versione semplificata della stessa proposta.
- [PO] Il fondo è pieno fino ai bordi, senza trasparenza e senza angoli arrotondati: li taglia il telefono.
- [U] Gli iPhone con iOS 18 o precedente non interessano. L'icona vale quindi da **iOS 26**, e non servono file PNG a parte.
- Scelta dell'architetto: le icone sono incorporate come `data:` in `index.html` e `manifest.webmanifest`. Dettagli in `docs/architettura.md`.

**Icona già aggiunta e dati salvati**

| | iPhone | Android (Chrome) |
|---|---|---|
| L'icona già presente si aggiorna? | No | Forse, dopo qualche giorno, solo se il gioco è installato come app |
| Togliere il gioco dalla Home cancella i dati? | **Sì:** punteggi personali, scelta dell'audio e codice della classifica | Di norma no: i dati stanno in Chrome. Si perdono cancellando i dati del sito o del browser |
| Aggiungere una seconda copia | Non tocca la prima, ma la nuova parte da zero | Non verificato |

Per iPhone è l'esito di una prova su simulatore iOS 26.5, per Android una verifica su documentazione e codice, non su un telefono. Chi su iPhone toglie e riaggiunge il gioco diventa un giocatore nuovo; la vecchia riga resta in classifica e dal gioco non si può più cancellare. Per non lasciarla si usa prima «Cancella i miei dati» in «Privacy». Chi tiene ai propri dati conserva l'icona vecchia: il gioco funziona uguale.

### 17.2 Criteri di accettazione
- **IC.1 Disegno.** A 512 px l'icona corrisponde alla proposta C di `docs/design.md`: stessi elementi, posizioni e colori.
- **IC.2 Scheda del browser.** In Chrome e in Safari 26 o successivo, su computer, compare l'icona, non quella generica. A 32 e 16 px è la versione semplificata e si riconoscono cupola, due canne e sole.
- **IC.3 iPhone.** Da iOS 26, «Aggiungi alla schermata Home» mostra l'icona, nitida, da un'immagine di almeno 180×180 px, e non una miniatura della pagina o una lettera. Nome «Torretta».
- **IC.4 Android.** L'app installata da Chrome mostra l'icona, con immagini di 192×192 e 512×512 px. Con il ritaglio rotondo e con quello ad angoli arrotondati, torretta e canne restano intere e non compaiono bordi bianchi o vuoti.
- **IC.5 Fondo.** Ogni punto delle immagini è opaco, angoli compresi.
- **IC.6 Nessun 404.** Aprendo il gioco, aggiungendolo alla Home e installandolo, nessuna richiesta di icone o del manifest fatta dalla pagina o dal manifest, cioè dentro `/Torretta/`, dà errore 404. Sono escluse le richieste che il sistema fa da solo alla radice del dominio (§17.3), purché l'icona compaia comunque.
- **IC.7 Dati salvati.** Il README avvisa che su iPhone togliere il gioco dalla Home cancella punteggi personali, scelta dell'audio e codice della classifica, che la vecchia riga resta salvo cancellarla prima da «Privacy», e che l'icona già presente non si aggiorna. L'utente riceve lo stesso avviso prima della prova, con il suggerimento di provare su una seconda copia senza togliere la prima.
- **IC.8 Gioco invariato.** `CFG`, controlli, grafica di gioco, suoni, punteggi, classifica e server non cambiano. Aggiornare la pagina senza toccare la Home conserva punteggi, codice e scelta dell'audio. Il gioco aperto dalla Home resta a schermo intero e in orizzontale come nella 1.0.38.
- **IC.9 File.** Nessun file nuovo, nessuna libreria, nessuna immagine caricata da altri siti: tutte le icone sono `data:` in `index.html` e `manifest.webmanifest`.

**Conclusione.** La scheda è conclusa solo dopo la prova dell'utente sul telefono. Se su Android l'icona non compare, i file PNG a parte tornano una domanda per l'utente.

### 17.3 Limiti noti
- Su iPhone con iOS 18 o precedente può comparire una lettera al posto dell'icona. Limite accettato dall'utente.
- Nelle versioni di Safari precedenti alla 26 la scheda del browser può restare senza icona.
- L'icona definitiva è verificata su simulatore iOS 26.5, non ancora su un iPhone vero. L'installazione su un telefono Android non è ancora stata provata.
- Aprendo «Condividi», iOS chiede da solo `/apple-touch-icon-precomposed.png`, `/apple-touch-icon.png` e `/favicon.ico` alla radice del dominio, fuori da `/Torretta/`, e riceve 404. Succedeva già con la 1.0.38, non si può evitare da questo repository e non impedisce all'icona di comparire.

## Idee non ancora approvate (colonna New)
L'elenco aggiornato è sulla board.
