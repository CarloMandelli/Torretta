# Decisioni

Ricostruite da board, commit e note di lavoro. Le date sono quelle del commit o della conferma.

| Data | Domanda | Scelta | Motivo |
|---|---|---|---|
| 2026-12-24 | Come si identifica la versione? | Numero sotto il titolo, incrementato a ogni commit da un hook | Capire sul telefono se la pagina è aggiornata |
| 2026-12-25 | Come si usa la board? | New, Todo (approva l'utente), In Progress, Done; schede in bozza, non issue | Scelta dell'utente; le issue del repository pubblico sono disattivate |
| 2026-12-25 | Quando si creano tag? | Solo su richiesta | Le tag segnano le milestone |
| 2026-12-25 | Quando si fa commit e push? | A fine modifica su `main`, salvo dubbi o test falliti | Il push pubblica su Pages, da cui si prova |
| 2026-12-25 | Da dove vengono i suoni? | Generati dal codice, senza file; pulsante audio con scelta ricordata | Non registrato |
| 2026-12-26 | I suoni come si isolano? | Flag in `SOUND_FLAGS`, conservate; selettori di prova rimossi | L'utente li giudica a orecchio dal telefono |
| 2026-12-26 | Quando un suono è concluso? | Dopo l'approvazione all'ascolto | Preferenza per suoni morbidi |
| 2026-12-26 | Ci sono munizioni infinite? | No: un caricatore per arma, ricarica a pollice alzato | Obbliga a decidere quando sparare e alternare le armi |
| 2026-12-26 | Dove si mostrano i colpi? | Nel cerchio del mirino | Dinamica approvata dalla prova |
| 2026-12-26 | Quando arrivano le promozioni? | A metà ondate e dopo il boss, non più a punteggio | Erano troppo frequenti e il giocatore diventava invincibile |
| 2026-12-26 | Quanto si accumulano i potenziamenti? | Massimo 3 livelli; emergenza una volta sola | Come sopra; evitare il fuoco quasi infinito |
| 2026-12-26 | Quanto deve essere difficile? | Livello 1 tutorial, crescita lineare dal 2, buon giocatore al livello 10 | Le prime tarature erano troppo dure |
| 2026-12-26 | Come rendere raggiungibile il secondo boss? | Caricatore da 72 a 96 colpi, tolleranza da 14 a 20 px | Alla prova non si raggiungeva |
| 2026-12-26 | E la crescita oltre il secondo livello? | Danno armi +30%, difficoltà regolare, scorta graduale | Vedi sopra |
| 2026-12-26 | Che cosa aggiunge il boss? | Razzi dal livello 2, caccia di scorta dal 3 | Il boss usava sempre gli stessi attacchi |
| 2026-12-26 | Le armi mostrano i progressi? | Tre aspetti per potenziamento, solo estetica | Rendere visibili i progressi |
| 2026-12-29 | Le schede restano bozze? | No: issue di `Torretta`, gestite dal pianificatore e da `crea-gioco`, senza una skill dedicata (sostituisce la scelta del 25/12) | Poterle gestire con le skill, come nell'altro progetto |
| 2026-12-29 | Quali idee si realizzano ora? | **Utente:** #21, #22, poi #5 | Ordine scelto dall'utente |
| 2026-12-29 | #21: come si mostrano i livelli dei potenziamenti in basso? | **Utente:** icone con il livello accanto, non testo | Scelta dell'utente |
| 2026-12-29 | #22: come si mostrano i bonus a tempo ai lati del punteggio? | **Utente:** icone con un anello del tempo rimasto | Scelta dell'utente |
| 2026-12-29 | #21: come convive il gruppo con la barra del boss? | **Product owner:** posto fisso appena sopra, anche senza boss; la barra non si sposta | Nessun salto a inizio scontro |
| 2026-12-29 | #21: come si dispongono sei icone nello spazio stretto? | **Product owner:** ordine fisso, al massimo tre per riga | A 568×320 una riga da sei toccherebbe le armi |
| 2026-12-29 | #21: e se un'arma o un mirino passa sul gruppo? | **Product owner:** il gruppo sta sopra l'arma e sotto il mirino | Le armi seguono la mira, il contatto non è evitabile; il mirino serve per giocare |
| 2026-12-29 | #21: come si mostra l'Emergenza? | **Product owner:** icona senza numero se pronta, nulla se usata | Si prende una volta sola; come oggi |
| 2026-12-29 | #22: che posto prende ogni bonus? | **Product owner:** il primo libero di cinque posti fissi, tenuto fino alla scadenza | Nessuna icona si sposta quando un'altra finisce |
| 2026-12-29 | #22: come si evita il contatto con il punteggio? | **Product owner:** spazio riservato a sei cifre; diametro secondo lo schermo, minimo 20 px a 568×320 | Tre icone per lato devono stare tra punteggio e barra della vita |
| 2026-12-29 | #1: che aspetto ha la Riparazione d'emergenza? | **Utente:** versione A: tondo rosso con fulmine quando è pronta, manicotto chiaro con ghiere d'ottone quando è usata | Le toppe non gli piacevano |
| 2026-12-29 | #5: chi decide i valori dei nuovi nemici? | **Utente:** li proponiamo noi e li simuliamo, anche con un giocatore debole | Indicazione dell'utente |
| 2026-12-29 | #5: i nuovi nemici si aggiungono agli aerei attuali? | **Product owner:** no, ne sostituiscono una quota; il gruppo scortato occupa tre intervalli | Varietà senza un salto di difficoltà |
| 2026-12-29 | #5: come attacca il caccia in picchiata? | **Product owner:** avviso di 1,2 s, una raffica di 2 proiettili normali, poi risale; non si schianta | Il giocatore ha il tempo di reagire; il danno massimo (14) è sotto quello di un caccia ignorato |
| 2026-12-29 | #5: come si comporta la scorta del bombardiere? | **Product owner:** in formazione finché il bombardiere è vivo, poi caccia normali | Dà una scelta: prima il bombardiere o prima i caccia |
| 2026-12-29 | #5: quanti punti valgono? | **Product owner:** 150 la picchiata; gruppo 300 + 100 + 100, senza premio | La picchiata è più difficile da colpire; punteggi confrontabili con quelli salvati |
| 2026-12-29 | #5: compaiono anche con il boss? | **Product owner:** no, solo nelle ondate | Lo scontro ha già razzi e scorta |
| 2026-12-29 | #5: servono suoni nuovi? | **Product owner:** no, si usano quelli degli aerei | Il riconoscimento è visivo |
| 2026-12-29 | #5: quando la difficoltà è accettabile? | **Product owner:** confronto con la 1.0.32 su tre giocatori simulati, 1.000 partite ciascuno: livello medio ±0,5, danni per livello ±15% | Conservare la taratura attuale; l'ultima parola resta alla prova dell'utente |
| 2026-12-29 | #5: come si misurano i danni di medio e buono, oggi quasi nulli? | **Product owner:** per loro (5.19) il maggiore tra 15% e 10 punti, non i 25 proposti; crescita lineare (5.21) solo sul debole, che conserva tutti i limiti in percentuale | Con 25 punti chi oggi ne perde 0-5 potrebbe perderne cinque volte tanti; 10 è meno di una picchiata non contrastata (14) |
| 2026-12-29 | #5: da quali valori parte la taratura? | **Product owner:** `diverShare` 0,12, `diverShareUp` 0,01, `diverShareMax` 0,25, `convoyGap` 2,2 (sostituisce i tre intervalli); il resto invariato | Con i valori precedenti il debole subiva dal 25% al 40% di danni in meno dal livello 3; con questi tra −13% e +2% nel prototipo |
| 2026-12-29 | #5: quando inizia l'uscita della picchiata (5.5)? | **Product owner:** quando in risalita il centro supera verso l'alto il 5% dell'altezza | Il mirino non arriva oltre; prima di allora il nemico resta sempre colpibile |
| 2026-12-29 | #1 e #22: vanno bene dopo la prova della 1.0.32? | **Utente:** approvate, compresa la nuova Riparazione d'emergenza | Prova sul telefono |
| 2026-12-29 | #21: va bene il gruppo di icone della 1.0.32? | **Utente:** no, va rifatto | Le icone «non sono allineate a nulla, sembrano fluttuare» |
| 2026-12-29 | #21: quale delle tre proposte? | **Utente:** la 2, plancia della torretta, ma con un'altezza inferiore | Scelta dell'utente; sostituisce posizione, righe e Emergenza decise prima per la #21 |
| 2026-12-29 | #21: quanto deve essere alta la plancia? | **Product owner:** al massimo 24 px a 568×320, 28 a 667×375, 34 a 844×390 e 932×430 (erano 31,5, 49,5 e 50,5) | Circa un terzo in meno; a 568×320 solo un quarto, per tenere icone da 18 px |
| 2026-12-29 | #21: e la targa del boss? | **Product owner:** da 28 a 22 px, barra da 8 ad almeno 6 | Abbassare solo il pannello lascerebbe alto l'insieme |
| 2026-12-29 | #21: come si concilia con la linea bianca degli iPhone? | **Product owner:** spazio ridotto, solo sugli schermi allungati (`W / H` ≥ 2); la linea può sfiorare il fondo delle icone, mai i numeri; icone da 22 a 20 px | L'altezza ridotta è la richiesta dell'utente; gli iPhone con tasto Home non hanno la linea |
| 2026-12-29 | #21: che cosa succede se un'arma punta oltre il centro? | **Product owner:** passa tra la base, dietro, e un frontale di metallo con gli alloggiamenti, davanti | Livelli e vita del boss sempre leggibili; gli alloggiamenti restano fissati al metallo e non sembrano fluttuare sull'arma |
| 2026-12-29 | #21: la plancia segue le scosse dello schermo? | **Product owner:** sì, tutta insieme alle armi, targa compresa | Se le icone restassero ferme si staccherebbero dal pannello |
| 2026-12-29 | #21: che cosa mostra l'Emergenza dopo l'uso? | **Product owner:** il coperchio chiuso, come i potenziamenti mancanti | Non è più disponibile; il manicotto sull'arma ricorda già che è stata usata |
| 2026-12-29 | #21: che cosa si vede a inizio partita? | **Product owner:** la plancia completa con sei coperchi | Fa parte della torretta e non deve apparire a metà partita |
| 2026-12-30 | #21: va bene l'altezza della plancia? | **Utente:** sì | Prova della 1.0.33 sul telefono |
| 2026-12-30 | #21: che cosa sta davanti quando un'arma ruota verso il centro? | **Utente:** le armi non vanno nascoste. **Di conseguenza:** niente frontale; le armi possono coprire per un momento icone, nome e barra del boss (sostituisce la scelta del 29/12) | Nella 1.0.33 le mitragliatrici «vengono nascoste in parte»: per l'utente è un errore |
| 2026-12-30 | #5: vanno bene i valori finali della taratura? | **Product owner:** sì, salvo conferma del tester e del nuovo 5.21: `diverShareUp` 0, `convoyGap` 2,3, `convoyFire` 3; il resto come in partenza | Sono negli intervalli; più picchiate toglievano caccia più pericolosi e rendevano più facili i livelli alti |
| 2026-12-30 | #5: è accettabile che il debole subisca sempre un po' meno danni (da −5,8% a −11,6%)? | **Product owner:** sì, senza altra taratura; lo si dice all'utente quando prova | Il livello raggiunto quasi non cambia (debole 2,37 → 2,40, medio 5,68 → 5,66, buono 8,53 → 8,42, mediane uguali); `convoyFire` è già al minimo dell'intervallo e altri ritocchi rischiano di indurire i livelli 2 e 3 |
| 2026-12-30 | #5: come si misura la crescita lineare (5.21)? | **Product owner:** scarto massimo dalla retta in percentuale del danno medio dei livelli 2-10, non del valore della retta; limite ancora +5 punti, ma deve starci tutto l'intervallo di confidenza al 95% | Al livello 2 la retta vale circa −72 e la percentuale perde senso. Il vecchio criterio risultava rispettato (182,4% → 185,3%) ma con un'incertezza maggiore della soglia. Formula e limite fissati prima di vedere il nuovo risultato |
| 2026-12-30 | #5: il 5.21 resta non concluso a 12.000 ondate (ΔS +3,02, intervallo da +1,18 a +5,05, limite +5): si accetta? | **Product owner:** sì, in deroga, senza nuova taratura né altre prove. Il criterio non risulta rispettato e non cambia; la deroga vale solo per questi valori | La crescita del debole è un po' meno lineare, ma la stima è sotto il limite e l'estremo lo supera di 0,05. Lo scarto massimo è al livello 10, dove il debole non arriva quasi mai (media 2,40), e in punti di vita scende (da 179,6 a 174,8). Continuare a provare fino a rientrare falserebbe il criterio; `convoyFire` è già al minimo e una nuova taratura rischia di indurire i livelli 2 e 3 |
| 2026-12-30 | #23: si realizza, e che cosa mostra la carta alla prima scelta? | **Utente:** sì, con «Nuovo» (scartato «Livello 0 → 1»); poi «Livello 1 → 2» e «Livello 2 → 3» | Scelta dell'utente; «Livello 3 di 3» poteva sembrare il livello già posseduto |
