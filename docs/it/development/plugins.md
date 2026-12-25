---
title: "Sviluppo plugin"
description: "Perché non vedo le modifiche?"
---

## Perché non vedo le modifiche?

Le modifiche ai contenuti valgono dalla prossima partita. Quella in corso tiene ciò che ha già caricato. Convalida il progetto e le sue dipendenze, poi inizia una nuova partita.

<nav class="guide-links" data-search="Cerca" aria-label="Continua a leggere">

[Tutorial del creatore](creator-tutorial.md)  ·  [Localizzazione](i18n.md)  ·  [Editor di mappe e campagne](editors.md)

</nav>

**Progetti locali** → **Convalida contenuto** → **Prova di gioco**

## Creare e provare

Apri **Creazione e Steam Workshop** dal menu principale, da «Mappe e campagne» o da «Gestore plugin». Il [Tutorial del creatore](creator-tutorial.md) spiega ogni modello. Puoi creare, controllare, provare, importare ed esportare i tuoi progetti senza Steam.

### Progetti

- **Progetti locali** mostra l'ultima verifica di ogni progetto e se questo gioco può caricarlo. Selezionane uno per vedere licenza, versioni di gioco, requisiti e cartella.
- **Importa contenuto** accetta uno ZIP, un file di mappa o una cartella di progetto. Puoi anche trascinarne uno nella finestra.
- **Esporta…** salva uno ZIP o una cartella. **Apri cartella** mostra i file di un progetto.
- Se nella cartella che scegli c'è già quel nome, il nuovo diventa nome-2, nome-3 e così via. Non puoi scegliere la cartella in cui Steam scarica i contenuti.
- Premi Invio su un progetto locale per aprire il suo editor.
- Prima salva nell'editor. Finché ci sono modifiche non salvate, convalida, esportazione, prova e pubblicazione aspettano.

### Convalida e prova di gioco

- Una mappa può avere fino a 64 roccaforti, 256 forzieri e 32 boss piazzati.
- Se gli eroi non possono andare a piedi dal castello a una roccaforte, un forziere o un boss piazzato, ricevi un avviso. Se serve per vincere, è un errore.
- Vengono controllati anche i percorsi dei file, i limiti dei file, gli elenchi e i cicli di trigger.
- Fai doppio clic su un problema per aprire la casella della mappa o la definizione che riguarda.
- Una prova comincia con l'elenco dei plugin in ordine di caricamento: cosa ha aggiunto o sostituito ciascuno, quali sono stati saltati e perché.
- Mentre la prova gira, il rapporto valuta tempo di tick, memoria e atlante degli sprite con «ok», «da tenere d'occhio» o «troppo pesante», e dice cosa aiuta.

### L'editor dei plugin

- **Duplica** copia una definizione con un nuovo ID.
- Non puoi eliminare una definizione finché un'altra la usa.
- Classi, nemici, edifici, roccaforti e ricerche hanno un modulo delle proprietà. Lì imposti intervalli e crescita delle statistiche, oro lasciato, prezzi, la classe che un edificio recluta, chi manda una roccaforte e a cosa si applica una ricerca. Un ID sconosciuto viene segnalato subito.
- Le fasi di un boss sono una tabella: la salute a cui comincia ognuna e le sue abilità. Numero, limite e preavviso di un'abilità hanno campi propri.
- Il lavoro non salvato viene tenuto come bozza. Dopo un crash, riapri il progetto per ripristinarlo.

Nella scheda **Risorse**:

- Trascina i file per importarli. Di ogni immagine vedi l'area visibile, confrontata con i limiti di dimensione e memoria. Puoi vederla in anteprima come terreno o icona.
- Ogni file ha una riga per fonte e crediti e l'elenco delle definizioni che lo usano. Puoi cambiare quell'elenco.
- Se rinomini un file, si aggiorna tutto quello che lo usa. Un file in uso non si può rimuovere.
- Se un campo indica un file che manca, puoi collegarlo a un altro.

### Copie

- Una cartella o uno ZIP importati, o una copia fatta con **Crea copia locale modificabile**, ricevono un ID di progetto proprio. Restano autore, origine e licenza. La copia non riceve gli aggiornamenti dell'elemento Workshop originale.
- L'originale di Steam resta in sola lettura.
- Una licenza vuota vuol dire che non hai il permesso di condividere il progetto.
- Quando pubblichi una copia, la revisione mostra progetto, versione, autore, pagina e condizioni dell'originale. Per inviarla, conferma che tieni i crediti e rispetti le condizioni. Se non c'è una licenza, conferma che hai il permesso dell'autore.
- I dettagli di una copia dicono se un originale a cui sei iscritto è stato aggiornato.

### Pubblicare

Per pubblicare servono Steam e un'edizione del gioco con il Workshop.

1. Pubblica prima i plugin richiesti.
2. Nel passo della pagina, scrivi il titolo e il testo. Puoi scrivere una pagina per ogni lingua. Chi usa un'altra lingua vede la pagina predefinita.
3. Aggiungi un'immagine di anteprima sotto 1 MiB. Puoi generarne una dal progetto o ritagliarne una quadrata.
4. Se vuoi, aggiungi fino a otto screenshot. Puoi riordinarli e mettere una didascalia in fondo.
5. Oltre al tipo del progetto, scegli dei tag: Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. Nel passo delle dipendenze, conferma gli ID degli elementi dei plugin richiesti. Devono appartenere alla stessa app.
7. Nel passo della revisione, controlla i file aggiunti, modificati e rimossi dall'ultima pubblicazione.
8. Clicca **Invia la pubblicazione**. Viene inviato esattamente quello che hai controllato.
9. Iscriviti al tuo elemento e controlla che si carichi. La pubblicazione non lo prova.

- Indietro e Avanti (Alt+Sinistra, Alt+Destra) passano da un passo all'altro. Un problema ti porta al suo passo ed evidenzia il campo.
- Se chiudi la finestra, il caricamento continua. Puoi annullarlo solo durante la preparazione.
- Un caricamento viene interrotto dopo cinque minuti senza progressi.
- Un'attività fallita dice cosa è andato storto e cosa fare, con un codice come WS-PERM-R15. Se il contenuto o la tua quota sono troppo grandi, elenca i limiti di Steam.
- Se il risultato è sconosciuto, clicca **Controlla su Steam** prima di riprovare.

Per aggiornare un elemento:

- Selezionalo in **Le mie pubblicazioni**. Vedi quali campi della pagina, file ed elementi richiesti cambierebbe un aggiornamento.
- Puoi aggiornare solo la pagina, le anteprime e le dipendenze, senza inviare di nuovo il contenuto.
- **Importa la pagina da Steam…** confronta la pagina su Steam con la tua bozza. Spunta i campi che vuoi prendere.

### Elementi a cui sei iscritto

- Seleziona un elemento in **Sfoglia Workshop** per vedere la descrizione e gli elementi richiesti. Quando è installato, vedi anche se questo gioco può usarlo e cosa può cambiare.
- Un elemento viene usato quando Steam l'ha installato e supera un controllo. Questo gioco deve riuscire a leggerlo. Ogni progetto che richiede deve essere installato in una versione accettata, senza cicli.
- Se due elementi hanno lo stesso progetto, si usa prima il tuo plugin, poi l'elemento più vecchio.
- Mentre Steam aggiorna un elemento, resta in uso la versione installata.
- **Iscrizioni** mostra lo stato di ogni elemento: in attesa di Steam, in download, in attesa di controllo, disponibile, senza qualcosa che richiede, oppure non riuscito e perché.
- Se un download non riesce, per esempio perché il disco è pieno, risolvi la causa e premi **Riprova il download**.
- **Apri la pagina dell'elemento** mostra un elemento che non si può usare.
- Senza Steam, gli elementi a cui sei iscritto non vengono caricati.
- La Demo e il gioco completo sono app separate. Ognuna ha i suoi elementi, le sue bozze e i suoi profili di contenuto. Lo stesso vale per ogni account Steam.

### Salvataggi e contenuti cambiati

- Prima di caricare un salvataggio, il gioco controlla i contenuti con cui è stato fatto. Elenca ogni progetto aggiornato, disattivato, senza più iscrizione o inutilizzabile, e ogni altro contenuto ora attivo. Se accetti, il salvataggio si carica dalla copia conservata.
- Se non si può caricare, il gioco dice perché: nessuna copia utilizzabile, un aggiornamento del gioco, un altro account o un'altra app di Steam, oppure Steam non è avviato. Il file del salvataggio e la partita in corso non cambiano.
- **Contenuti conservati…** in **Iscrizioni** elenca le copie e i salvataggi che ne hanno bisogno. Rimuovi lì quelle che non ti servono. Se una serve a un salvataggio, prima ti viene chiesta conferma. Non puoi rimuovere la copia usata dalla partita in corso.

## Esempi

L'editor dei plugin scrive per te i file di un plugin. **Avanzate** mostra ogni definizione come testo. Questo è uno slime con più salute, basato su quello del gioco:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

Questa abilità colpisce tutto entro 5 caselle:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

Questo boss con nome usa quello slime e comincia a lanciare l'abilità quando è a metà salute:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Per usare il boss su una mappa, piazzalo come incontro con nome e imposta la vittoria su *Sconfiggere un boss con nome*. In **Dipendenze**, aggiungi l'ID di progetto del plugin e un intervallo di versioni come `>=1.0.0, <2.0.0`.

## Definizioni e dipendenze

- Un plugin può aggiungere classi, nemici, edifici, roccaforti, abilità, ricerche, eventi, boss con nome, risorse e lingue.
- Una nuova definizione ha un ID proprio, `namespace:name`, e si basa su uno dei modelli di comportamento del gioco.
- Una definizione che tiene un ID integrato sostituisce quella del gioco. I file del gioco non cambiano mai.
- Un aspetto cambia solo come si presenta un personaggio o un terreno, e nessuno dei suoi numeri.

Per cambiare solo alcuni numeri di una classe di eroe, di un mostro o di un boss con nome del gioco o di un plugin richiesto, tieni il suo ID e aggiungi `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- Puoi cambiare le statistiche e i loro intervalli, le inclinazioni, le ricompense e le resistenze. Nome, grafica, abilità e i numeri che non scrivi restano uguali.
- Le modifiche di più plugin si applicano in ordine di caricamento.
- Il progetto deve dichiarare la capacità overrides.

I contenuti si caricano nell'ordine richiesto dalle loro dipendenze. Se una dipendenza manca, è in conflitto o forma un ciclo, il contenuto non si carica. I progetti più vecchi tengono il loro formato e il loro ordine.

**Profili di contenuto** stabilisce cosa carica la prossima partita:

- Elenca i plugin scelti in ordine di caricamento, con la versione installata, quella in uso ora e quella scelta per la prossima volta.
- **Su** e **Giù** cambiano l'ordine dove le dipendenze lo permettono. L'ordine vale per lo stesso account Steam e la stessa app.
- Prima di applicare, vedi cosa si attiva o si disattiva, e quali mappe, campagne, plugin e salvataggi usano un plugin che stai disattivando.
- Fai doppio clic su un problema per trovare il suo plugin. Una mappa o una campagna può suggerire i plugin che le servono.
- Se un elemento a cui sei iscritto non viene proposto, dice perché. Per esempio, è una copia di un tuo plugin.

## Risorse e limiti

| Cosa | Risorse e limiti |
|---|---|
| Abilità | attacco, cura, scudo, stato, evocazione |
| L'albero delle abilità di una classe | quante abilità passive vuoi, anche più di una allo stesso livello |
| Le abilità attive di una classe | una prima, e fino ad altre 12 nello stesso albero |
| Le abilità proprie di un mostro | fino a 4 che lancia, e un'abilità di stato che i suoi colpi lasciano su un eroe |
| L'effetto di un edificio | un'abilità di attacco, cura, scudo o stato, lanciata a intervalli da 2 secondi a 12 minuti, dal livello 1–3 dell'edificio |
| Ricerca | cambia una statistica |
| Vie del castello | edifici, effetti, quello che aggiunge con il castello di livello 3, e nessuna specializzazione oppure due o più |
| Eventi | oro, ondata nemica, bonus a una statistica |
| Boss | 1–8 fasi; salute, attacco e difesa propri, facoltativi; il nome può essere una chiave di lingua |
| Aspetti | terreno, classi di eroe, mostri, edifici, roccaforti nemiche; cambia solo l'aspetto |
| Grafica e suono per tipo | vedi l'elenco qui sotto |
| Grafica e suoni dei plugin | 256 MiB di immagini decodificate per tutti i pacchetti attivi; 64 MiB di suoni tenuti in memoria |
| Un pacchetto di sola grafica e lingue | solo aspetti e lingue; le altre definizioni vengono rifiutate |
| Foglio di animazione | PNG: 24 colonne × 5 righe |
| Sprite, icona, effetto di abilità | PNG; 8192 px per lato, 16 milioni di pixel |
| Suono | WAV; mono o stereo, al massimo 30 secondi |
| Ancoraggio | 0–1 in orizzontale, 0–1 in verticale |
| Fotogrammi dell'effetto | 1–64 |
| Anteprima | meno di 1 MiB |
| Progetto portabile | al massimo 2048 file, 64 MiB in tutto, 16 MiB per file |
| Mappa | al massimo 2048 caselle per lato |
| Campagna | al massimo 127 mappe di livello |
| L'ondata di un trigger | 1–32 nemici, in marcia sul castello o sulla strada |
| Il terreno rivelato da un trigger | un raggio di 1–40 caselle |
| La taglia di un trigger | una ricompensa di 1–99999 oro, una scadenza di 0–6000 tick (20 minuti) |
| Il raggio di esplorazione di una classe | 10–400 caselle |
| Il punto di ritirata di una classe | 15%–50% della sua salute |
| Le inclinazioni di una classe (esplorare, cacciare, rubare, sostenere, ogni tipo di bandiera e di commissione) | 0–3 |

Abilità:

- Ogni abilità si impara a un certo livello, quando l'eroe ha già quelle che richiede. Devono essere abilità della stessa classe e non possono formare un ciclo.
- Un'abilità attiva è una delle abilità del plugin, ma mai un'evocazione. Può richiedere fino a 8 abilità della classe, passive o attive. La prima non può richiederne. Ognuna ha il suo tempo di ricarica.
- Una classe senza una prima abilità attiva tiene quella della sua classe di base.
- Le abilità che un mostro lancia possono essere di attacco, cura, scudo, stato o evocazione, ognuna con il suo tempo di ricarica. A parte le cure, le lancia solo se vede un eroe. Un'abilità con preavviso segna prima il terreno. I boss con nome invece le lanciano secondo la fase.
- L'effetto di un edificio colpisce i nemici o aiuta gli eroi a portata. Gli stati non si sommano.

Vie del castello:

- Una via può usare gli edifici del gioco o quelli del plugin. Gli effetti hanno i nomi usati dalle vie del gioco.
- Una via con l'ID di una via integrata la sostituisce per intero. Un ID nuovo aggiunge una via dopo quelle del gioco.
- Scrivi i suoi testi nell'editor dei plugin, in ogni lingua del plugin.
- Se la via di un regno non è più caricata, il regno gioca come se non avesse una via. Il salvataggio conserva la scelta.

Grafica e suono per tipo:

- Classi di eroe e mostri: un foglio di animazione o uno sprite, e un suono.
- Edifici: uno sprite e un'icona.
- Roccaforti nemiche: uno sprite.
- Abilità: un effetto.
- Aspetti del terreno: uno sprite, disegnato opaco.
- L'aspetto di un'unità o di un edificio: come per l'unità o l'edificio che cambia.
- Tutto il resto non viene usato e dà un avviso. Se il gioco non può usare un'immagine o un suono, usa quello integrato.
- Un'immagine conta larghezza × altezza × 4 nei 256 MiB, una volta per file. Oltre il limite si usa la grafica integrata.

## Compatibilità con la versione del gioco

**Versioni di gioco supportate** stabilisce quali versioni pubblicate del gioco accettano il progetto. Per ora usa `*`, che le accetta tutte. Il gioco non dichiara ancora una versione pubblicata, quindi un progetto con un intervallo non si può controllare, caricare o pubblicare. La versione del progetto e i nomi dei rami Steam non contano come versione del gioco.

## Continua a leggere

- [Come provo la prima missione?](creator-tutorial.md)
- [Come cambio lingua?](i18n.md)
- [Come creo una mappa giocabile?](editors.md)
- [Wayward Crown](../index.md)
