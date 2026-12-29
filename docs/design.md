# Design

Descrive l'interfaccia della versione 1.0.24.

## Schermate
| Schermata | Contenuto |
|---|---|
| Iniziale | titolo, versione, istruzioni dei pollici, «Tocca per iniziare», pulsante Audio |
| Gioco | scenario, nemici, armi, mirini, HUD |
| Promozione | fino a tre carte con icona, nome, effetto e livello |
| Fine partita | «Torretta distrutta», migliori punteggi, «Tocca per rigiocare», pulsante Audio |
| Verticale | «Ruota il telefono» |

## Gesti
- Trascinare: muove il mirino in modo relativo, senza coprirlo con il dito.
- Tenere premuto: spara. Alzare: ricarica.
- Toccare: avvia, sceglie una carta, rigioca.
- Contro i tocchi involontari: 0,7 s sulle carte, 0,8 s a fine partita.

## HUD
- In alto ai lati: barre della vita «Sinistra» e «Destra», rosse dal 35%; «Fuori uso» se distrutta.
- In alto al centro: livello, punteggio, bonus a tempo con barra residua, livelli dei potenziamenti.
- In basso al centro, col boss: nome e barra della vita; barrette sulle parti vulnerabili.
- Mirino: arancio a sinistra, turchese a destra; l'anello mostra i colpi, rosso sotto il 25%, «Ricarica» a vuoto.

## Feedback
- Scosse dello schermo, lampi, fumo, detriti, rinculo, traccianti e bossoli.
- Vibrazione quando un'arma è colpita (dove il browser la supporta).
- Avvisi testuali: «Attenzione!», «Nucleo scoperto!», «Razzi in arrivo!», «Caccia di scorta!».
- Armi: toppe dopo la riparazione, annerite se distrutte, fumo quando danneggiate.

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
