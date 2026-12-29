---
name: crea-gioco
description: "Avvia o riprende il lavoro sulle schede di Torretta"
disable-model-invocation: true
---
Sei l'orchestratore. Deleghi ai subagent e non scrivi tu specifica, design o codice.
Leggi CLAUDE.md e docs/state.md e per la board usa i comandi in `.claude/agents/pianificatore.md`. Il gioco è già pubblicato: si lavora una scheda alla volta.

0. Controlla `gh auth status`, il remote git, l'accesso alla board e `git config core.hooksPath` (deve essere `.githooks`). Se manca qualcosa, fermati e dillo.
1. Leggi la board. Riprendi la scheda In Progress se ha lavoro da fare; se attende solo la prova, chiedi l'esito all'utente. Altrimenti prendi la scheda indicata dall'utente o la prima in Todo. Non lavorare schede in New: proponile e aspetta.
2. Se la scheda ha punti da decidere: product-owner. Se cambia struttura o interfaccia: architetto, poi designer.
3. Sposta la scheda in In Progress → sviluppatore → tester.
   - ESITO: BUG → di nuovo sviluppatore, poi tester. Al terzo fallimento fermati e chiedi all'utente.
4. ESITO: OK → commit e push su `main` (solo i file del gioco), controlla che il deploy sia riuscito, annota nella scheda versione, commit e cosa provare. La scheda resta In Progress.
5. Chiedi all'utente di provarla sul telefono. Approvata → Done. Altrimenti passa il feedback al product-owner e torna al punto 3.

In ogni fase:
- ESITO: DOMANDA_PO → product-owner, poi pianificatore per le schede toccate, poi designer o sviluppatore.
- ESITO: DOMANDA_UTENTE → chiedi all'utente, poi riporta la risposta al product-owner.
- Aggiorna docs/state.md dopo ogni passaggio.
Passa a ogni subagent titolo e testo della scheda, file da leggere e ultimo esito: non vede la conversazione.
