# Torretta: brief

> Ricostruito a posteriori (2026-12-29) da README, codice e board; confermato dall'utente il 2026-12-30.

## Idea
Minigioco per smartphone in orizzontale. Il giocatore difende una torretta con due mitragliatrici, una per pollice, e abbatte caccia, bombardieri, bombe, proiettili e razzi prima che distruggano entrambe le armi. Ogni livello si chiude con un boss, un dirigibile corazzato.

## Obiettivi
- Partite a punteggio, con livelli sempre più difficili.
- Livello 1 come tutorial; dal 2 la difficoltà cresce in modo lineare.
- Un buon giocatore arriva almeno intorno al livello 10.
- Due pollici indipendenti: mirare, sparare e scegliere quando ricaricare.
- Classifica globale anonima: ogni giocatore vede il proprio risultato rispetto agli altri, senza fornire nome o altri dati (#24, pubblicata nella 1.0.37).

## Vincoli
- Il gioco è un solo file HTML, senza dipendenze né build, e funziona anche senza server.
- Il server serve solo alla classifica globale: Cloudflare Workers e D1, piano gratuito.
- Grafica e suoni generati dal codice, senza file esterni.
- Pubblicato su GitHub Pages: https://carlomandelli.github.io/Torretta/index.html
- Indirizzo breve su Cloudflare: https://torretta.omtoca.workers.dev, che rimanda al gioco su GitHub Pages.
- Testi del gioco in italiano; README in inglese.

## Fuori dal perimetro attuale
- Account, nomi utente e dati personali richiesti al giocatore.
- Servizi a pagamento.
