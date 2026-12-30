// Classifica globale di Torretta: API (fetch) e pulizia giornaliera (scheduled).
// Non scrive mai nei registri corpo, codici dei giocatori o indirizzi IP.
const LIMITI = { corpo: 1024, durata: 7 * 86400e3, ora: 3600e3, gettoniOra: 60 };
// Punteggi plausibili (docs/spec.md §15.3): secondi e punti minimi per livello completato, massimo dei punti.
// Se cambiano punti o tempi in CFG, si aggiornano qui prima di pubblicare il gioco.
const PLAUSIBILE = { tempo: 106.5, scarto: 10, minimo: 2000, livello: 26000, crescita: 1500, secondo: 100, secondoLivello: 10 };

class Errore extends Error { constructor(stato, codice) { super(codice); this.stato = stato; } }
const nonValida = () => new Errore(400, 'richiesta_non_valida');

const testo = new TextEncoder();
const esa = byte => Array.from(new Uint8Array(byte), b => b.toString(16).padStart(2, '0')).join('');
const daEsa = s => Uint8Array.from(s.match(/../g), b => parseInt(b, 16));
const impronta = async codice => esa(await crypto.subtle.digest('SHA-256', testo.encode('torretta|' + codice)));
const chiave = env => crypto.subtle.importKey('raw', testo.encode(env.CHIAVE_GETTONI), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
const daFirmare = (id, emesso, giocatore) => testo.encode(`gettone|1|${id}|${emesso}|${giocatore}`);

// secondi: tempo tra l'emissione del gettone e l'arrivo del punteggio
function plausibile(punti, livello, secondi) {
  const p = PLAUSIBILE, fatti = livello - 1;
  return livello >= 1 && punti >= 0 && punti % 10 === 0
    && secondi + p.scarto >= p.tempo * fatti
    && punti >= p.minimo * fatti
    && punti <= p.livello * livello + p.crescita * livello * fatti + (p.secondo + p.secondoLivello * livello) * Math.max(0, secondi - p.tempo * livello);
}

async function leggiCorpo(req) { // si ferma appena supera il limite
  let s = '', byte = 0;
  const dec = new TextDecoder();
  if (req.body) for await (const pezzo of req.body) {
    if ((byte += pezzo.byteLength) > LIMITI.corpo) throw nonValida();
    s += dec.decode(pezzo, { stream: true });
  }
  let dati;
  try { dati = JSON.parse(s); } catch { throw nonValida(); }
  if (!dati || typeof dati !== 'object' || Array.isArray(dati)) throw nonValida();
  return dati;
}

// Primi 10, più il giocatore ?1 con chi lo precede e chi lo segue
const CLASSIFICA = `WITH ordinata AS (
  SELECT giocatore, punti, livello, COUNT(*) OVER () AS totale,
         ROW_NUMBER() OVER (ORDER BY punti DESC, quando, giocatore) AS posizione
  FROM classifica),
mia AS (SELECT posizione FROM ordinata WHERE giocatore = ?1)
SELECT posizione, punti, livello, giocatore = ?1 AS tu, totale FROM ordinata
WHERE posizione <= 10 OR posizione BETWEEN (SELECT posizione FROM mia) - 1 AND (SELECT posizione FROM mia) + 1
ORDER BY posizione`;
const perGioco = righe => ({
  totale: righe.length ? righe[0].totale : 0,
  righe: righe.map(r => ({ posizione: r.posizione, punti: r.punti, livello: r.livello, tu: !!r.tu })),
});

async function nuovaPartita(env, giocatore) {
  const id = esa(crypto.getRandomValues(new Uint8Array(16))), emesso = Date.now();
  // Conteggio e scrittura in un solo comando: due richieste insieme non superano il limite
  const r = await env.DB.prepare(`INSERT INTO partite (id, giocatore, emesso) SELECT ?1, ?2, ?3
    WHERE (SELECT COUNT(*) FROM partite WHERE giocatore = ?2 AND emesso > ?4) < ?5`)
    .bind(id, giocatore, emesso, emesso - LIMITI.ora, LIMITI.gettoniOra).run();
  if (!r.meta.changes) throw new Errore(429, 'troppe_richieste');
  return { gettone: `1.${id}.${emesso}.${esa(await crypto.subtle.sign('HMAC', await chiave(env), daFirmare(id, emesso, giocatore)))}` };
}

async function nuovoPunteggio(env, giocatore, { gettone, punti, livello }) {
  if (typeof gettone !== 'string' || !Number.isSafeInteger(punti) || !Number.isSafeInteger(livello)) throw nonValida();
  const [, id, emesso, firma] = /^1\.([0-9a-f]{32})\.(\d{13})\.([0-9a-f]{64})$/.exec(gettone) || [];
  if (!id || !await crypto.subtle.verify('HMAC', await chiave(env), daEsa(firma), daFirmare(id, emesso, giocatore))) throw new Errore(403, 'gettone_non_valido');
  const ora = Date.now(), passati = ora - emesso;
  if (passati > LIMITI.durata) throw new Errore(410, 'gettone_scaduto');
  const esito = plausibile(punti, livello, passati / 1000) ? 'ok' : 'respinto';
  // Una sola transazione. Solo il primo invio usa il gettone, anche se respinto; gli altri ne leggono l'esito
  const [, , partita, righe] = await env.DB.batch([
    env.DB.prepare('UPDATE partite SET usato = ?3, punti = ?4, livello = ?5, esito = ?6 WHERE id = ?1 AND giocatore = ?2 AND usato IS NULL')
      .bind(id, giocatore, ora, punti, livello, esito),
    env.DB.prepare(`INSERT INTO classifica (giocatore, punti, livello, quando)
      SELECT giocatore, punti, livello, usato FROM partite WHERE id = ?1 AND giocatore = ?2 AND esito = 'ok'
      ON CONFLICT (giocatore) DO UPDATE SET punti = excluded.punti, livello = excluded.livello, quando = excluded.quando
      WHERE excluded.punti > classifica.punti`).bind(id, giocatore),
    env.DB.prepare('SELECT punti, livello, esito FROM partite WHERE id = ?1 AND giocatore = ?2').bind(id, giocatore),
    env.DB.prepare(CLASSIFICA).bind(giocatore),
  ]);
  const p = partita.results[0];
  if (!p) throw new Errore(403, 'gettone_non_valido');
  if (p.punti !== punti || p.livello !== livello) throw new Errore(409, 'gettone_usato');
  if (p.esito !== 'ok') throw new Errore(422, 'punteggio_non_plausibile');
  return perGioco(righe.results);
}

async function cancella(env, giocatore) { // tutti i dati di un giocatore, in una sola transazione; ripeterla non è un errore
  const r = await env.DB.batch(['classifica', 'partite'].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE giocatore = ?1`).bind(giocatore)));
  return { cancellati: r.some(x => x.meta.changes > 0) };
}

async function rispondi(req, env) {
  if (!env.CHIAVE_GETTONI) throw new Errore(503, 'non_disponibile');
  const { success } = await env.LIMITE_RETE.limit({ key: req.headers.get('CF-Connecting-IP') || 'locale' });
  if (!success) throw new Errore(429, 'troppe_richieste');
  const percorso = new URL(req.url).pathname;
  if (req.method !== 'POST' || !['/partite', '/punteggi', '/classifica', '/cancella'].includes(percorso)) throw nonValida();
  const dati = await leggiCorpo(req), solaLettura = percorso === '/classifica' && dati.giocatore === undefined;
  if (!solaLettura && !(typeof dati.giocatore === 'string' && /^[0-9a-f]{32}$/.test(dati.giocatore))) throw nonValida();
  const giocatore = solaLettura ? '' : await impronta(dati.giocatore);
  if (percorso === '/partite') return nuovaPartita(env, giocatore);
  if (percorso === '/punteggi') return nuovoPunteggio(env, giocatore, dati);
  if (percorso === '/cancella') return cancella(env, giocatore);
  return perGioco((await env.DB.prepare(CLASSIFICA).bind(giocatore).all()).results);
}

export default {
  async fetch(req, env) {
    const origine = req.headers.get('Origin'), ammesse = (env.ORIGINI || '').split(',').map(s => s.trim());
    const ok = ammesse.includes('*') || ammesse.includes(origine);
    const testate = { 'Cache-Control': 'no-store', Vary: 'Origin', ...(ok && origine && { 'Access-Control-Allow-Origin': origine }) };
    if (ok && req.method === 'OPTIONS')
      return new Response(null, { status: 204, headers: { ...testate, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    try {
      if (!ok) throw new Errore(403, 'origine_non_ammessa');
      return Response.json(await rispondi(req, env), { headers: testate });
    } catch (e) { // ogni errore non previsto (database, quota) vale «non disponibile»
      const noto = e instanceof Errore;
      return Response.json({ errore: noto ? e.message : 'non_disponibile' }, { status: noto ? e.stato : 503, headers: testate });
    }
  },
  async scheduled(evento, env) {
    await env.DB.prepare('DELETE FROM partite WHERE emesso < ?1').bind(Date.now() - LIMITI.durata).run();
  },
};
