---
title: "Editor di mappe e campagne"
description: "Come creo una mappa giocabile?"
---

## Come creo una mappa giocabile?

1. Scegli un lavoro, poi clicca una casella o trascina sulla mappa.

2. Scegli una decorazione per piazzarla, oppure trascina e rilascia per applicare stili alle strade. Usa Seleziona → Sposta per riposizionare gli oggetti. R ruota, Esc annulla, Canc rimuove la decorazione selezionata e Ctrl+Z / Ctrl+Y annullano o ripetono gli stili stradali senza eliminare le nuove strade. L'editor di mappe condivide questi strumenti; le decorazioni piazzate nell'editor non danno rimborso.

3. Visuale: tieni premuto il tasto destro del mouse e trascina per spostarti. Scorri la rotella per lo zoom.

<nav class="guide-links" data-search="Cerca" aria-label="Continua a leggere">

[Mappe e terreno](../systems/maps.md)  ·  [Tutorial del creatore](creator-tutorial.md)  ·  [Sviluppo plugin](plugins.md)

</nav>

## Editor di mappe

Il pulsante **Editor mappe**, in alto in **Creatore e workshop su Steam** (menu principale), apre l'editor su una nuova mappa; i pulsanti accanto aprono «Mappe e campagne» e il «Gestore plugin», e lo spazio di lavoro funziona anche senza Steam. Le mappe salvate si elencano, giocano, modificano, importano ed esportano nella scheda Mappe del gestore mappe, che si apre con il pulsante **Campagne** del menu principale.


Mappe indipendenti e campagne condividono obiettivi, sconfitte, attivatori e fino a tre piani di vittoria con quattro condizioni ciascuno. Salvataggio e riapertura conservano le regole; annullare mantiene gli ID protetti. Bersagli mancanti e dipendenze cicliche delle ondate impediscono la sovrascrittura.

### Funzionalità

- **Pittura del terreno** — Seleziona un tipo di terreno e dipingilo sulla mappa con un pennello (dimensione 1 – 20), oppure riempi un'area
- **Edifici e unità** — Posiziona edifici del giocatore, eroi della corona, Roccaforti nemiche, mostri e forzieri del tesoro, sposta il Castello o cancella. L'editor chiede solo terreno libero: ciò per cui a un regno servirebbe prima un livello del castello, una via del castello o il permesso di un livello si piazza liberamente. La strada è uno dei terreni, non un edificio
- **Casualizza** — Genera una mappa casuale da cui partire
- **Annulla / Ripeti** — Fino a 30 passi (Ctrl+Z / Ctrl+Y); i pulsanti sono in grigio quando non c'è nulla da annullare o ripetere, e scegliere un'altra dimensione della mappa avvia una mappa vuota, con la precedente a un Annulla di distanza
- **Tasti e riscontri** — E seleziona Cancella, F attiva o disattiva Riempi, [ e ] rimpiccioliscono e ingrandiscono il pennello, e Ctrl+S salva; il suggerimento di ogni pulsante del pennello dice cosa fa. Si possono cambiare in Impostazioni > Tasti, in un gruppo a parte; i tasti del gioco vengono controllati separatamente, quindi un tasto può essere un incantesimo in partita e un pennello nell'editor. Un piazzamento rifiutato ne spiega il motivo nella riga di stato, uno scrigno o un mostro va uno per casella per quanto lungo sia il trascinamento, e Cancella arriva fin dove dipinge il pennello (dimensione 1 è una casella). Il salvataggio viene segnalato nella riga di stato, e **Prova** salva prima la mappa.
- **Impostazioni mappa** — Dimensione (100 – 1000 caselle per lato), nome, autore e altri dettagli, oro iniziale e una condizione di vittoria
- **Salva/Carica** — Salva la mappa con il suo nome; Chiudi, Esc e Nuovo chiedono prima di scartare le modifiche non salvate (Salva / Scarta / Annulla), e scartare una campagna mai salvata ne rimuove la cartella
- **Oggetti…** — Modifica nell'editor di oggetti classi di eroe, mostri, edifici, roccaforti e boss in un tuo pacchetto di contenuti. Il pulsante elenca i tuoi pacchetti e **Nuovo pacchetto di contenuti…**, e non serve una mappa salvata. Un pacchetto è un plugin a sé; salvandolo i contenuti vengono ricaricati, così ciò che definisce si può piazzare subito. Una mappa o una campagna richiede un pacchetto solo quando viene salvata con qualcosa di quel pacchetto sopra
- **Prova** — Avvia la mappa salvata, o la campagna al livello che stai modificando, in una partita a sé, con i pacchetti di contenuti che richiede e nient'altro di tuo
- **Trigger** — L'editor dei trigger nomina condizioni, azioni e i loro campi nella lingua del gioco. **Scegli sulla mappa** lo nasconde finché non clicchi una casella, di cui compila colonna e riga, e il suo pulsante Annulla chiede conferma prima di scartare le tue modifiche.
- **Disegnare sulla mappa** — Nell'editor dell'espansione delle tane, **Traccia la zona sulla mappa** lo nasconde finché non clicchi due angoli sulla mappa, e la zona scelta nella sua tabella prende quel riquadro. Nella scheda Mappa di una campagna, un clic sull'anteprima porta il nodo scelto nella tabella dove hai cliccato, e l'anteprima viene ridisegnata.
- **Pannelli** — I pennelli e le regole della mappa (o la campagna) sono pannelli a schede accanto alla mappa: trascinane uno dall'altra parte o fuori dalla finestra, chiudilo e richiamalo con **Pannelli**. Terreni, edifici, roccaforti e boss si scelgono dalla loro immagine, e l'editor e le finestre che apre (l'editor di oggetti, l'editor dei trigger, i dettagli della mappa) si possono ingrandire a tutto schermo

Una mappa conserva gli eroi e i mostri che piazzi: sono lì quando la partita comincia. Durante la partita vengono reclutati altri eroi e appaiono altri mostri.

### Tipi di terreno

- Prateria, Foresta, Montagna, Acqua, Deserto, Strada, Fango, Palude, Neve, Colline, Calanchi, Prato fiorito

### Cosa conserva una mappa

Una mappa salvata conserva:

- Il suo terreno
- Le sue altitudini
- Edifici, Roccaforti nemiche, forzieri del tesoro e gli eroi e i mostri piazzati
- Posizione del Castello
- Dettagli della mappa, oro iniziale e condizione di vittoria

## Editor di campagne

Le campagne si creano, aprono, importano ed esportano nella scheda Campagne del gestore mappe (il pulsante **Campagne** del menu principale). Aprire una campagna avvia l'editor di mappe con un pannello della campagna, così modifichi la mappa di ogni livello e le sue impostazioni in un unico posto.

### Funzionalità

- **Ordine dei livelli** — Sposta i livelli su e giù con i pulsanti freccia
- **Condizioni di vittoria** — Imposta le condizioni di vittoria per ogni livello, incluso il tipo di roccaforte per *Distruggere ogni struttura di un tipo*
- **Testo narrativo** — Imposta il testo introduttivo e di completamento
- **Risorse iniziali** — Imposta l'oro iniziale per ogni livello
- **Continuità** — Mantieni oro, eroi e ricerche del livello precedente
- **Restrizioni sugli edifici** — Limita i tipi di edifici utilizzabili dal giocatore
- **Trigger** — Messaggi scriptati e sblocchi di edifici per un livello
- **Campi del regno** — Il livello iniziale del castello, il limite di tempo, il consiglio del briefing e fino a due scoperte facoltative
- **Obiettivi aggiuntivi e sconfitte** — Altre condizioni di vittoria, richieste o facoltative, e altri modi di perdere (eroi caduti, edifici o carovane perduti), in due tabelle con Aggiungi e Rimuovi
- **Origine del bersaglio** — Sotto un bersaglio di vittoria: se il boss è piazzato sulla mappa o avviato da un trigger, e se il tipo di roccaforte è del gioco o di un plugin e quante ne stanno sulla mappa; il bersaglio di un obiettivo aggiuntivo dice lo stesso nel suggerimento

### Opzioni per le condizioni di vittoria

Gli editor le elencano per nome, nella tua lingua.

| Condizione di vittoria | Descrizione |
|------|-------------|
| **Nessun obiettivo** | Modalità libera, nessuna condizione di vittoria |
| **Distruggere ogni struttura nemica** | Distruggi tutte le roccaforti nemiche |
| **Sopravvivere per un certo tempo** | Sopravvivi per una durata specificata |
| **Accumulare oro** | Accumula una quantità specificata di oro |
| **Distruggere ogni struttura di un tipo** | Distruggi un tipo specifico di roccaforte |
| **Mantenere in vita il castello per un certo tempo** | Difendi il Castello per una durata specificata |
| **Aprire ogni forziere** | Raccogli tutti i forzieri del tesoro |
| **Sconfiggere un boss con nome** | Sconfiggi un boss con nome, piazzato sulla mappa o avviato da un trigger |
| **Giri di carovana e nessuna struttura nemica rimasta** | Porta a termine un numero di giri di carovana e distruggi tutte le roccaforti nemiche |
| **Tornare da un sotterraneo con il bottino** | Riporta una squadra da un sotterraneo con il suo bottino un certo numero di volte |
| **Completa tutti i compiti obbligatori** | Si vince quando ogni compito posto dai trigger del livello è fatto |

### Cosa conserva una campagna

Una campagna conserva il suo nome, l'autore e la descrizione, le impostazioni di ogni livello e una mappa per ogni livello, tutto insieme in una cartella sua; il gestore mappe la esporta e la importa per intero.

## Condivisione dei contenuti personalizzati

- Mappe e campagne si condividono con le funzioni di esportazione e importazione del gestore mappe
- Una mappa che importi compare nella scheda Mappe, pronta da giocare dal menu principale
- Una campagna che importi compare nella scheda Campagne e tra le campagne del menu principale
- Se il gioco è avviato da Steam, **Pubblica nel Workshop** del gestore mappe mette una tua mappa o campagna nello Steam Workshop, e quelle a cui sei iscritto compaiono nei suoi elenchi contrassegnate con [Workshop]. Steam le mantiene aggiornate, quindi non si possono modificare, rinominare né eliminare; **Duplica** crea una mappa tua
- Un pacchetto di contenuti si installa da solo: pubblicalo o condividi il suo ZIP a parte, e chi lo installa trova le sue classi, i suoi mostri, edifici e roccaforti nelle proprie partite, senza bisogno di alcuna mappa. Una mappa o una campagna che colloca qualcosa di un pacchetto richiede quel plugin: pubblica prima il pacchetto (la finestra di pubblicazione propone poi l'elemento Workshop del pacchetto come elemento richiesto)

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Abbellire la città

**Strumenti**

Sedici decorazioni costano 10, 25 o 50 oro a prezzo fisso. Otto stili stradali sono gratuiti. Spostare, ruotare e cambiare colore è gratuito; la rimozione rimborsa metà del prezzo pagato, arrotondata per difetto per oggetto.

Decorazione: nessun servizio, collisione, reddito o bonus in battaglia, ma ogni pezzo vede un po' attorno a sé. Spostamento e rotazione gratuiti.

Fontane, giardini e campanili compaiono con icone e prezzi in Abbellimento città → Decorazioni. Selezionarli usa il posizionamento standard degli edifici e ne mantiene effetti, prezzi e regole di sblocco. La strada standard si trova in Strade gratuite.

Scegli una decorazione per piazzarla, oppure trascina e rilascia per applicare stili alle strade. Usa Seleziona → Sposta per riposizionare gli oggetti. R ruota, Esc annulla, Canc rimuove la decorazione selezionata e Ctrl+Z / Ctrl+Y annullano o ripetono gli stili stradali senza eliminare le nuove strade. L'editor di mappe condivide questi strumenti; le decorazioni piazzate nell'editor non danno rimborso.

Gli stili stradali gratuiti mantengono la velocità standard. Trascina e rilascia per applicare; rimuovere uno stile lascia intatta la strada. Le superfici seguono pendenze e dislivelli del terreno.
<!-- town-beautification:end -->

Il pennello degli eroi permette di scegliere Corona, Amica, Neutrale o Ostile separatamente dalla classe; salvataggio, annullamento e ripristino conservano questa identità.

## Continua a leggere

- [Perché la meta è irraggiungibile?](../systems/maps.md)
- [Come provo la prima missione?](creator-tutorial.md)
- [Perché non vedo le modifiche?](plugins.md)
- [Wayward Crown](../index.md)
