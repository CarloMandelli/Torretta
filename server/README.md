# Server della classifica globale

Un Worker di Cloudflare (`worker.js`) e un database D1 (`schema.sql`), con il piano gratuito e senza librerie. API, limiti e motivi delle scelte sono in `docs/architettura.md`, le regole in `docs/spec.md` §15.

| Ambiente | Indirizzo |
|---|---|
| Pubblico | `https://torretta-classifica.omtoca.workers.dev` |
| Prova | `https://torretta-classifica-prova.omtoca.workers.dev` |

**Indirizzo breve del gioco.** `https://torretta.omtoca.workers.dev` è solo un rimando (302) al gioco su GitHub Pages, creato dall'utente direttamente su Cloudflare: il suo codice non è in questo repository. Non ospita una copia del gioco, perché la classifica accetta solo l'origine `https://carlomandelli.github.io`. Usa le stesse quote giornaliere dell'account.

I comandi si danno in questa cartella. `npx` scarica `wrangler` (4.36 o successivo, Node 22 o successivo) al primo uso; non serve un `package.json`.

**Mai nel repository:** `.dev.vars`, `.env`, `.wrangler/` e la chiave. Sono già esclusi da `.gitignore`.

## Prova in locale
Non serve un account e nulla esce dal computer: il database è un file in `.wrangler/`.

```sh
echo 'CHIAVE_GETTONI=chiave-finta-solo-locale' > .dev.vars
npx wrangler d1 execute torretta-classifica-prova --env prova --local --file=schema.sql
npx wrangler dev --env prova --ip 0.0.0.0
```

In un altro terminale, dalla radice del repository: `python3 -m http.server 8000`, poi aprire `http://<indirizzo-del-computer>:8000/index.html` dal computer o dal telefono sulla stessa rete. Fuori da GitHub Pages il gioco chiama sempre la porta 8787 dello stesso computer, mai il server pubblico.

- Pulizia giornaliera: avviare `dev` con `--test-scheduled` e aprire `http://localhost:8787/__scheduled`.
- Ricominciare da zero: fermare il server e cancellare `.wrangler/`.

## Pubblicazione
Sempre a mano, con l'accordo dell'utente, e **prima** del gioco. Il nome del sottodominio `workers.dev` diventa pubblico: niente dati personali.

1. `npx wrangler login`
2. `npx wrangler d1 create torretta-classifica-prova` e `npx wrangler d1 create torretta-classifica`; copiare i due `database_id` in `wrangler.jsonc` (non sono segreti).
3. Ambiente di prova:
   ```sh
   npx wrangler d1 execute torretta-classifica-prova --env prova --remote --file=schema.sql
   npx wrangler deploy --env prova
   openssl rand -base64 32 | npx wrangler secret put CHIAVE_GETTONI --env prova
   ```
4. Verificare le quattro API di prova, poi ripetere per l'ambiente pubblico:
   ```sh
   npx wrangler d1 execute torretta-classifica --remote --file=schema.sql
   npx wrangler deploy
   openssl rand -base64 32 | npx wrangler secret put CHIAVE_GETTONI
   ```
   Se `wrangler` chiede quale ambiente usare, indicare quello principale con `--env=""`.
5. Controllare quello pubblico senza scrivere dati:
   ```sh
   curl -X POST -H 'Origin: https://carlomandelli.github.io' -d '{}' https://torretta-classifica.omtoca.workers.dev/classifica
   # codice casuale mai usato: deve rispondere {"cancellati":false}
   curl -X POST -H 'Origin: https://carlomandelli.github.io' -d "{\"giocatore\":\"$(openssl rand -hex 16)\"}" https://torretta-classifica.omtoca.workers.dev/cancella
   ```
6. Controllare che `RANK_URL` in `index.html` sia l'indirizzo pubblico, senza barra finale.

Revocare l'accesso di `wrangler` all'account da questo computer: `npx wrangler logout`. I server pubblicati continuano a funzionare; per una nuova pubblicazione serve di nuovo `login`.

Tornare alla versione precedente: `npx wrangler rollback` (con `--env prova` per la prova).

## Chiave
`CHIAVE_GETTONI` firma i gettoni di partita. Il comando qui sopra la genera e la invia senza mostrarla; non serve conservarla. Per cambiarla si ripete il comando: i gettoni già emessi non valgono più, la classifica resta. Finché manca, il server risponde 503.

## Cancellare un punteggio
Dal sito di Cloudflare, console del database `torretta-classifica`. Trovare la riga:

```sql
SELECT giocatore, punti, livello, datetime(quando / 1000, 'unixepoch') AS ricevuto
FROM classifica ORDER BY punti DESC, quando LIMIT 20;
```

Copiare il valore di `giocatore` in entrambi i comandi. Il secondo impedisce a un invio ripetuto di rimettere il punteggio:

```sql
DELETE FROM classifica WHERE giocatore = 'IMPRONTA';
DELETE FROM partite WHERE giocatore = 'IMPRONTA';
```

Il giocatore può tornare in classifica con una nuova partita.

I giocatori possono cancellare da soli i propri dati dalla pagina «Privacy» del gioco (`POST /cancella`): stessi due comandi, in una sola transazione.

**Ripristino.** In caso di errore, Time Travel di D1 riporta l'**intero** database a un momento degli ultimi 7 giorni, compresi i dati che nel frattempo i giocatori hanno cancellato, e non c'è modo di sapere quali. Va usato solo in casi gravi: per un errore su poche righe si reinseriscono quelle.

## Se cambia il gioco
I limiti dei punteggi plausibili sono in `PLAUSIBILE`, in `worker.js`. Se in `index.html` cambiano punti o tempi, si aggiorna e si pubblica prima il server, accettando anche la versione precedente del gioco.

## Altri giochi con lo stesso account
Il sottodominio `omtoca.workers.dev` è uno per account e vale per tutti i Worker: ogni gioco ha il proprio indirizzo, `https://<nome-del-worker>.omtoca.workers.dev`.

- Un Worker e un database per gioco, più quelli di prova: si copia questa cartella e si cambiano in `wrangler.jsonc` nomi, `database_id`, `ORIGINI` e `namespace_id` (diverso per ogni Worker, altrimenti il limite per rete è in comune).
- In `worker.js` si adattano i controlli dei punteggi (`plausibile`) al nuovo gioco. Ogni Worker ha la propria `CHIAVE_GETTONI`.
- Le quote gratuite giornaliere sono **condivise** da tutti i Worker e database dell'account: se un gioco le esaurisce, si fermano anche le classifiche degli altri fino a mezzanotte UTC.
