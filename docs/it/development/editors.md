---
title: "Editor di mappe e campagne"
description: "Come creo una mappa giocabile?"
---

## Come creo una mappa giocabile?

Piazza il castello e lascia una strada dalla sua porta all'obiettivo. Salva la mappa e giocala. Quando un eroe riesce ad arrivare accanto all'obiettivo, aggiungi decorazioni, forzieri e altri nemici.

<nav class="guide-links" data-search="Cerca" aria-label="Continua a leggere">

[Mappe e terreno](../systems/maps.md)  ·  [Tutorial del creatore](creator-tutorial.md)  ·  [Sviluppo plugin](plugins.md)

</nav>

1. Scegli un pennello, poi clicca una casella o trascina sulla mappa.

2. Per le decorazioni e gli stili delle strade, usa gli strumenti di *Decoro urbano*, più sotto.

3. Tieni premuto il tasto destro del mouse e trascina per spostare la vista. Usa la rotella per lo zoom.

## Editor di mappe

Apri **Creazione e Steam Workshop** nel menu principale e clicca **Editor mappe** in alto. Si apre con una mappa nuova e funziona anche senza Steam. **Mappe e campagne**, lì accanto, elenca le mappe salvate nella scheda **Mappe**. Da lì le giochi, le modifichi, le importi e le esporti.

Le mappe e i livelli di campagna hanno gli stessi obiettivi, le stesse regole di sconfitta e gli stessi trigger. Ognuno può avere fino a tre piani di vittoria alternativi, con quattro condizioni al massimo per piano. Non puoi salvare una mappa se manca un bersaglio da proteggere o se le ondate si avviano a vicenda in un ciclo.

### Funzionalità

- **Dipingere il terreno**: usa un pennello di dimensione 1 – 20, o riempi un'intera zona.
- **Edifici e unità**: piazza edifici, eroi, roccaforti nemiche, mostri e forzieri, sposta il castello o cancella. All'editor basta il terreno libero: qui il livello del castello, la via del castello e gli sblocchi del livello non contano. Le strade sono un terreno, non un edificio.
- **Lo schieramento di un eroe**: oltre alla classe, scegli Corona, Alleata, Neutrale o Ostile.
- **Terreno casuale**: parti da una mappa a caso.
- **Annulla / Ripeti**: fino a 30 passi (Ctrl+Z / Ctrl+Y). Se cambi la dimensione della mappa, ne inizi una vuota; con Annulla riavrai quella di prima.
- **Tasti**: E prende la gomma, F attiva o disattiva Riempi, [ e ] rimpiccioliscono e ingrandiscono il pennello, Ctrl+S salva. I primi quattro si cambiano in Impostazioni > Tasti. Possono essere uguali ai tasti usati in partita.
- **Piazzare e cancellare**: se qualcosa non può stare lì, la riga di stato dice perché. Una casella tiene un forziere o un mostro. La gomma è larga quanto il pennello (dimensione 1 è una casella).
- **Impostazioni mappa**: dimensione (100 – 1000 caselle per lato), nome, autore e altri dettagli, oro iniziale e una condizione di vittoria.
- **Salva/Carica**: la mappa si salva con il suo nome. Chiudi, Esc e Nuovo prima chiedono cosa fare delle modifiche non salvate. Se non salvi una campagna che non hai mai salvato, viene eliminata anche la sua cartella.
- **Oggetti…**: modifica classi di eroe, mostri, edifici, roccaforti e boss in un pacchetto di contenuti tuo. Scegli uno dei tuoi pacchetti o **Nuovo pacchetto di contenuti…**. Quando salvi il pacchetto, puoi piazzare quello che definisce. Una mappa o una campagna richiede un pacchetto solo se la salvi con qualcosa di quel pacchetto.
- **Prova**: salva la mappa, poi la avvia in una partita a parte, solo con i pacchetti di contenuti che richiede. Per una campagna, avvia il livello che stai modificando.
- **Trigger**: **Scegli sulla mappa** nasconde l'editor dei trigger. Clicca una casella, e colonna e riga si compilano da sole. Annulla chiede conferma prima di buttare le modifiche.
- **Disegnare sulla mappa**: nell'editor dell'espansione delle tane, scegli una zona nella tabella, premi **Traccia la zona sulla mappa** e clicca due angoli. Nella scheda della mappa di una campagna, scegli un nodo nella tabella e clicca l'anteprima per spostarlo lì.
- **Pannelli**: trascina un pannello dall'altra parte o fuori dalla finestra, o chiudilo. **Pannelli** lo riporta indietro.

Gli eroi e i mostri che piazzi ci sono già all'inizio della partita. Poi si reclutano altri eroi e compaiono altri mostri, come sempre.

### Tipi di terreno

- Prateria, Foresta, Montagna, Acqua, Deserto, Strada, Fango, Palude, Neve, Colline, Calanchi, Prato fiorito

### Cosa conserva una mappa

Una mappa salvata conserva il terreno e le altezze, la posizione del castello, tutto quello che hai piazzato, i dettagli della mappa, l'oro iniziale e la condizione di vittoria.

## Editor di campagne

In **Mappe e campagne**, usa la scheda **Campagne** per creare, aprire, importare ed esportare campagne. Si apre anche dal menu principale, con **Campagne personali** → **Gestisci i file…**. Quando apri una campagna, parte l'editor di mappe con un pannello della campagna, dove modifichi la mappa e le impostazioni di ogni livello.

### Funzionalità

- **Ordine dei livelli**: sposta i livelli su e giù con le frecce.
- **Condizioni di vittoria**: impostane una per ogni livello. *Distruggere ogni edificio di un tipo* richiede anche un tipo di roccaforte.
- **Testi della storia**: scrivi il testo iniziale e quello finale.
- **Risorse iniziali**: imposta l'oro iniziale di ogni livello.
- **Riporto**: conserva oro, eroi e ricerche del livello precedente.
- **Limiti agli edifici**: scegli quali edifici può usare il giocatore.
- **Trigger**: mostra messaggi e sblocca edifici durante un livello.
- **Campi del regno**: imposta il livello iniziale del castello, il limite di tempo, il consiglio nel briefing e fino a due ritrovamenti facoltativi.
- **Altri obiettivi e sconfitte**: aggiungi altre condizioni di vittoria, ciascuna richiesta o facoltativa, e altri modi di perdere: eroi caduti, edifici persi o carovane perse.
- **Origine del bersaglio**: sotto un bersaglio di vittoria vedi se il boss è piazzato sulla mappa o lo avvia un trigger. Per un tipo di roccaforte vedi se è del gioco o di un plugin e quante ce ne sono sulla mappa. Per un obiettivo in più lo dice il suggerimento del suo bersaglio.

### Opzioni per le condizioni di vittoria

| Condizione di vittoria | Descrizione |
|------|-------------|
| **Nessun obiettivo** | Modalità libera, non si vince |
| **Distruggere ogni struttura nemica** | Distruggi tutte le roccaforti nemiche |
| **Sopravvivere per un certo tempo** | Sopravvivi per il tempo stabilito |
| **Accumulare oro** | Raccogli la quantità d'oro stabilita |
| **Distruggere ogni edificio di un tipo** | Distruggi tutte le roccaforti di un tipo |
| **Tenere in piedi il castello per un certo tempo** | Difendi il castello per il tempo stabilito |
| **Aprire ogni forziere** | Apri tutti i forzieri del tesoro |
| **Sconfiggere un boss con nome** | Sconfiggi un boss piazzato sulla mappa o avviato da un trigger |
| **Viaggi di carovana e nessun edificio nemico rimasto** | Fatti pagare il numero stabilito di viaggi di carovana di andata e ritorno e distruggi tutte le roccaforti nemiche |
| **Tornare da un sotterraneo con il bottino** | Riporta una squadra da un sotterraneo con il bottino il numero di volte stabilito |
| **Completare tutti i compiti obbligatori** | Finisci tutti i compiti stabiliti dai trigger del livello |

### Cosa conserva una campagna

Una campagna conserva in una cartella tutta sua il nome, l'autore, la descrizione, le impostazioni dei livelli e una mappa per ogni livello. «Mappe e campagne» esporta e importa l'intera cartella.

## Condivisione dei contenuti personalizzati

- Usa **Importa** ed **Esporta** in **Mappe e campagne**. Le mappe importate sono nella scheda **Mappe**. Le campagne importate sono nella scheda **Campagne** e in **Campagne personali** del menu principale.
- Per mettere una mappa o una campagna nello Steam Workshop, avvia il gioco da Steam e clicca **Pubblica nel Workshop** in **Mappe e campagne**.
- Gli elementi a cui sei iscritto sono segnati con [Workshop]. Steam li tiene aggiornati, quindi non puoi modificarli, rinominarli o eliminarli. **Duplica** ne fa una copia tua.
- Un pacchetto di contenuti si condivide da solo: pubblicalo o manda il suo ZIP. Chi lo installa trova le sue classi, i mostri, gli edifici e le roccaforti nelle proprie partite, senza bisogno di una mappa.
- Una mappa o una campagna che usa qualcosa di un pacchetto lo richiede. Pubblica prima il pacchetto. La finestra di pubblicazione propone poi il suo elemento Workshop come elemento richiesto.

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Decoro urbano

**Strumenti**

Ci sono 16 decorazioni a prezzo fisso: 10, 25 o 50 oro. Segnavia con lanterna e colombaia costano 10 oro, carro del raccolto e sfera armillare 25. Queste quattro si possono girare. Gli otto stili stradali sono gratis, come spostare, girare e cambiare colore. Se togli una decorazione, riavrai metà del prezzo, arrotondata per difetto.

Le decorazioni servono solo per bellezza. Non bloccano il passaggio e non danno oro né forza, ma ognuna vede un po' attorno a sé. Spostarle e girarle è gratis.

Fontane, giardini e campanili sono in Decoro urbano → Decorazioni, con icone e prezzi. Si piazzano come ogni edificio. Effetti, prezzi e sblocchi sono gli stessi. La strada normale è in Strade gratuite.

Scegli una decorazione e clicca per piazzarla. Per le strade, trascina e rilascia. Tieni premuto il tasto destro e trascina per muovere la vista. Con Seleziona → Sposta muovi ciò che hai già piazzato. R gira, Esc annulla, Canc rimuove la decorazione selezionata. Ctrl+Z / Ctrl+Y annullano o ripetono gli stili stradali, ma le strade nuove restano. L'editor di mappe ha gli stessi strumenti. Le decorazioni dell'autore non danno rimborso.

Gli stili stradali sono gratuiti e non cambiano la velocità. Trascina e rilascia per applicarli. Se togli lo stile, la strada resta. Le strade seguono i dislivelli.
<!-- town-beautification:end -->

## Continua a leggere

- [Perché la meta è irraggiungibile?](../systems/maps.md)
- [Come provo la prima missione?](creator-tutorial.md)
- [Perché non vedo le modifiche?](plugins.md)
- [Wayward Crown](../index.md)
