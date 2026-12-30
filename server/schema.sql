-- Una riga per giocatore: l'impronta del suo codice casuale e la partita migliore
CREATE TABLE IF NOT EXISTS classifica (
  giocatore TEXT PRIMARY KEY,            -- SHA-256 di «torretta|» + codice
  punti INTEGER NOT NULL,
  livello INTEGER NOT NULL,
  quando INTEGER NOT NULL                -- ricezione sul server, millisecondi
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS classifica_ordine ON classifica (punti DESC, quando, giocatore, livello);

-- Una riga per gettone di partita: serve per monouso, invii ripetuti e limite orario; si cancella dopo 7 giorni
CREATE TABLE IF NOT EXISTS partite (
  id TEXT PRIMARY KEY,
  giocatore TEXT NOT NULL,
  emesso INTEGER NOT NULL,               -- millisecondi
  usato INTEGER, punti INTEGER, livello INTEGER,
  esito TEXT                             -- 'ok' o 'respinto'
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS partite_giocatore ON partite (giocatore, emesso);
