# Torretta: specifica

Descrive il comportamento della versione **1.0.24** (commit `84103a8`), ricavato dal codice di `index.html`. I criteri sono verificabili, ma **non sono stati eseguiti** come test. I valori numerici stanno nell'oggetto `CFG`.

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
Una cassa cade dal 12% dei caccia e dal 35% dei bombardieri abbattuti.

| Bonus | Effetto |
|---|---|
| Fuoco rapido | danno doppio, ricarica subito e non consuma colpi |
| Mirino largo | area di mira più ampia |
| Scudo | ferma i proiettili; bombe e razzi fanno metà danno |
| Punti doppi | tutti i punti raddoppiati |
| Contraerea | 8 di danno ogni 0,7 s a un aereo, o al boss se non ci sono aerei |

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
- Ogni livello di potenziamento cambia l'aspetto delle armi.

## 10. Punteggi e audio
- Ogni partita finita si salva nel browser con punteggio, livello, data e ora.
- A fine partita: le tre migliori, più quella appena giocata se ne è fuori.
- Il pulsante Audio (schermate iniziale e finale) ricorda la scelta.
- Se il browser non permette il salvataggio, si gioca comunque.

## Idee non ancora approvate (colonna New)
- Nuovi nemici per livello: caccia in picchiata (dal 2), bombardiere scortato (dal 3).
- Livelli dei potenziamenti in basso, tra le due torrette.
- Bonus a tempo ai lati del punteggio.
