---
title: "Sviluppo plugin"
description: "Perché non vedo le modifiche?"
---

## Perché non vedo le modifiche?

**Progetti locali** → **Convalida contenuto** → **Prova di gioco**

<nav class="guide-links" data-search="Cerca" aria-label="Continua a leggere">

[Tutorial del creatore](creator-tutorial.md)  ·  [Internazionalizzazione](i18n.md)  ·  [Editor di mappe e campagne](editors.md)

</nav>

Le modifiche avranno effetto dalla prossima partita. La sessione in corso mantiene i contenuti già caricati.

Le nuove definizioni utilizzano un ID dello spazio dei nomi e un modello di comportamento integrato. Le sostituzioni mantengono l'ID integrato e influiscono sul contenuto esistente.

## Creare e provare

Apri Creator / Workshop dal menu principale o dai gestori di mappe e plugin. Crea una mappa, una campagna a due livelli, un plugin o il tutorial del boss con il plugin associato; modifica, salva, convalida e prova offline. Gestisci progetti locali, abbonamenti, pubblicazioni, ricerca e attività. Il modello «Missione di regno» crea una campagna kingdom di un livello con briefing, taglie, ondate e un boss con un nome. Importa uno ZIP, un file di mappa o una cartella di progetto con «Importare contenuto» o trascinandolo sull'area di lavoro; «Esporta…» scrive uno ZIP o una cartella e «Apri cartella» mostra i file di un progetto. Entrambi chiedono una cartella (viene riproposta l'ultima), un nome già usato diventa nome-2, nome-3… e non si scrive mai nei contenuti scaricati da Steam. Ogni progetto compare con anteprima, tipo, versione, autore, se questo gioco può caricarlo e com'è andata l'ultima verifica; ogni elenco ha una ricerca e un filtro per tipo e dice perché è vuoto, e i dettagli del progetto selezionato riportano licenza, versioni del gioco, requisiti e cartella. «Nuovo progetto» elenca i modelli con ciò che crea ciascuno e mostra dove andrà il progetto prima di scrivere qualsiasi cosa. La convalida avvisa di roccaforti, forzieri e boss piazzati che gli eroi non possono raggiungere dal castello (un errore quando la vittoria ne ha bisogno) e limita una mappa a 64 roccaforti, 256 forzieri e 32 boss piazzati; un doppio clic su un problema in una casella apre lì l'editor. L'editor di mappe e campagne si apre in una finestra a sé che carica solo le dipendenze del progetto, così i contenuti installati dal giocatore non compaiono né interferiscono; salva direttamente nel progetto. Verifica, esportazione, prova e pubblicazione attendono finché il progetto ha modifiche non salvate in un editor aperto dall'area di lavoro: usano i file salvati. Nell'editor dei plugin le fasi di un boss sono una tabella (la salute a cui inizia ciascuna, le sue abilità), e numero, limite e preavviso di un'abilità hanno campi propri. L'editor dei plugin conserva una bozza del lavoro non salvato poco dopo ogni modifica, accanto alle impostazioni e fuori dal progetto; riaprendo il progetto dopo un crash la ripropone. Nell'editor dei plugin «Duplica» copia una definizione con un nuovo ID, una definizione citata da un'altra non si può eliminare finché quell'uso esiste, e «Copia dal gioco…» aggiunge una copia completa di un attore del gioco con il suo stesso ID, che sostituisce l'originale dove è usato senza toccare i file del gioco. Classi, nemici, edifici, roccaforti e ricerche hanno un modulo delle proprietà (intervalli e crescita delle statistiche, oro lasciato, prezzi, la classe che un edificio recluta, chi invia una roccaforte, a cosa si applica una ricerca) che mostra in grigio i valori presi dalla definizione di base e segnala subito un valore fuori dai limiti del gioco o un ID sconosciuto; le dipendenze si modificano in una tabella. La scheda Risorse accetta i file trascinati, mostra l'area visibile di ogni immagine rispetto ai limiti di dimensione e memoria del gioco, la mostra come terreno o icona, conserva una riga di fonte e crediti, elenca e imposta le definizioni che la usano, rinomina un file con tutti i suoi usi, rifiuta di rimuoverne uno ancora usato e reindirizza i campi che citano un file mancante. Una prova si apre con l'elenco di ciò che ha caricato (ogni plugin in ordine di caricamento con le definizioni aggiunte o sostituite, e i plugin saltati con il motivo); l'area di lavoro mostra lo stesso elenco e mette una definizione saltata del plugin in prova nell'elenco dei problemi, dove aprire un problema di una tabella di definizioni porta a quella definizione nell'editor dei plugin.

Importare una cartella o uno ZIP, e creare una copia modificabile, dà alla copia un ID di progetto proprio, rinomina di conseguenza i suoi riferimenti, mantiene autore, origine e licenza e non riceve aggiornamenti dall'elemento del Workshop dell'originale. Gli originali Steam sono in sola lettura. Si verificano percorsi dei file, limiti dei file, elenchi e cicli di trigger. Una licenza vuota non autorizza la redistribuzione. Pubblicando una copia, la revisione mostra la sua provenienza (progetto, versione, autore e pagina dell'originale) e le condizioni dell'autore originale, e viene inviata solo dopo che confermi di mantenere l'attribuzione e rispettare le condizioni o, se l'originale non indica una licenza, di avere il permesso del suo autore; una licenza non indicata vale sempre come nessun permesso di condividere. Una copia indica il suo originale nei dettagli e avvisa quando l'originale in abbonamento è cambiato, e i suggerimenti di Creare una copia modificabile locale, Esporta… e Annulla l'iscrizione dicono che cosa fa ciascuno.

Pubblicare richiede Steam: prepara pagina e anteprima, controlla un'istantanea fissa dei file e conferma l'invio. Le attività continuano a finestra chiusa; la preparazione si può annullare. Risultati inviati o sconosciuti richiedono controllo o risincronizzazione prima di riprovare. Una pubblicazione appartiene a un solo account, app e progetto di Steam. Anteprima inferiore a 1 MiB. Pubblica prima i plugin richiesti e conferma gli ID della stessa app nella revisione di mappa/campagna. La procedura salva testi per lingua e i dati dell'elemento, ritaglia l’anteprima principale in un quadrato e ordina/elimina fino a otto immagini aggiuntive. Le pubblicazioni esistenti possono aggiornare solo pagina e dipendenze senza reinviare contenuti; le immagini sono incluse nell’istantanea verificata. La procedura può creare l'anteprima principale dal progetto stesso (il terreno di una mappa con castello, roccaforti e forzieri, i primi livelli di una campagna, le immagini proprie di un plugin, ognuno con il titolo), mostra l'anteprima come verrà caricata con la sua dimensione, disegna una didascalia facoltativa in fondo a ogni screenshot e segnala quali immagini citate da una bozza mancano. I suoi tre passi (pagina, dipendenze e versioni, verifica) si percorrono con Indietro e Avanti (Alt+Sinistra, Alt+Destra); un problema porta al suo passo e contorna il campo finché non viene modificato, e la verifica conta i file aggiunti, modificati e rimossi dall'ultima pubblicazione. Un'attività fallita dice che tipo di problema ha incontrato (permesso, accordo del Workshop, spazio, Steam occupato, tempo scaduto, Steam offline, controlli, esito sconosciuto, interruzione), cosa fare dopo e un codice come WS-PERM-R15 che non nomina account, elementi o file. Selezionando uno dei tuoi elementi in Le mie pubblicazioni si vedono visibilità, versione, date di creazione e aggiornamento, dimensione, il progetto locale collegato e un elenco di ciò che un aggiornamento da quel progetto cambierebbe: campi della pagina, file ed elementi richiesti. Selezionando un elemento nel browser si vedono la sua descrizione (o che Steam non ne ha fornita nessuna) e due parti separate: ciò che dice Steam (tipo, elementi richiesti, i rami del gioco consentiti dall'autore, la versione registrata dalla pubblicazione, data di aggiornamento, dimensione, voti) e, una volta installato da Steam, ciò che dicono i dati del suo progetto (progetto e versione, se questa build può eseguire le versioni del gioco richieste, i progetti necessari, ciò che può modificare). Ciò che Steam non fornisce non viene inventato. Un elemento in abbonamento viene usato solo dopo che Steam lo ha installato e supera un controllo: i dati del suo progetto sono leggibili da questo gioco e ogni progetto richiesto è installato in una versione accettata, senza cicli (se due elementi forniscono lo stesso progetto vale il tuo plugin, altrimenti l'elemento più vecchio). Un elemento che Steam sta aggiornando resta in uso nella versione installata. La scheda Abbonamenti mostra a che punto è ogni elemento in abbonamento (in attesa di Steam, in download con i byte, in attesa di controllo, disponibile, manca ciò che richiede, oppure non riuscito e perché), e il browser dice lo stesso per l'elemento selezionato; un download che Steam non ha potuto completare, ad esempio con il disco pieno, non viene richiesto di nuovo finché non premi Riprova il download. Prima di caricare un salvataggio, il gioco controlla i contenuti con cui è stato fatto: se un progetto usato è stato aggiornato, disattivato, tolto dagli abbonamenti o non è utilizzabile, o se sono attivi altri contenuti, li nomina uno per uno e, dopo aver chiesto, carica il salvataggio dalla sua copia conservata, oppure dice perché non può caricarlo (nessuna copia utilizzabile, un aggiornamento del gioco, un altro account o app di Steam, Steam non avviato) e come rimediare; il file del salvataggio e la partita in corso restano come erano. «Contenuti conservati…» nella scheda Abbonamenti elenca queste copie con i salvataggi che ne dipendono, le controlla e rimuove quelle inutilizzate; una copia da cui dipende un salvataggio va via solo dopo una conferma che nomina i salvataggi, quella della partita in corso mai. I dettagli di elementi e progetti indicano anche la versione di questo gioco e il suo ramo Steam, e Apri la pagina dell'oggetto nella scheda Abbonamenti mostra un elemento non utilizzabile; se Steam passa il gioco a un altro ramo mentre è in corso, un avviso lo dice e niente si riavvia da solo. I tag di una pagina sono il suo tipo più uno qualsiasi tra Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art; il passo della pagina elenca le lingue con una pagina scritta (ogni altra lingua di Steam mostra la pagina predefinita), e per un elemento già pubblicato «Importa la pagina da Steam…» confronta campo per campo la pagina su Steam con la bozza e prende solo i campi spuntati. Senza Steam gli elementi in abbonamento non si caricano e le copie conservate non si usano, perché appartengono a un account e a un'app di Steam (la demo e il gioco completo sono app separate, ciascuna con elementi, bozze e profili di contenuto propri); un salvataggio che ne ha bisogno lo dice, e creare, controllare, provare, esportare e importare i tuoi progetti funziona offline. Mentre una prova è in corso misura il tempo di tick, la memoria e l'atlante degli sprite, e l'area di lavoro li aggiunge al rapporto della prova valutati ok, da tenere d'occhio o troppo pesante, con ciò che aiuta; se un caricamento fallisce per i contenuti o la quota, la spiegazione cita i limiti di Steam, e uno completato ricorda di abbonarsi e controllare che si carichi, perché la pubblicazione non lo verifica. Un caricamento viene abbandonato solo dopo cinque minuti senza progressi, e le attività concluse o annullate escono dall'elenco una settimana dopo; le sessioni di prova che nessun gioco in corso usa vengono rimosse quando ne iniziano altre, Invio su un progetto locale apre il suo editor e queste finestre stanno su uno schermo 1280 × 720 in ogni lingua.

## Esempi

L'editor dei plugin scrive per te i file di un plugin. La sua vista **Avanzate** mostra ogni definizione come testo, per esempio uno slime tuo con più salute, basato su quello del gioco:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

un'abilità che colpisce tutto entro 5 caselle:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

e un boss con nome su quello slime, che comincia a lanciare l'abilità a metà della sua salute:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Una mappa piazza quel boss come incontro con nome e si vince con *Sconfiggere un boss con nome*; in **Dipendenze** richiede il plugin con il suo ID di progetto e un intervallo di versioni come `>=1.0.0, <2.0.0`.

## Definizioni e dipendenze

I plugin con versione aggiungono classi, nemici, edifici e roccaforti indipendenti tramite modelli integrati, oltre ad abilità, ricerca, eventi, boss nominati, risorse e lingue. I nuovi ID hanno la forma `namespace:name`; mantenere un ID integrato sostituisce il contenuto del gioco stesso. I file del gioco non vengono mai modificati. Gli aspetti sostituiscono immagini di attori o terreno senza cambiare i valori di gioco. Un edificio del giocatore può avere un effetto: un'abilità di attacco, cura, scudo o stato che lancia a intervalli fissi su nemici o eroi a portata da un certo livello. Un pacchetto le cui capacità sono solo risorse e lingue può contenere solo aspetti e lingue, e un'immagine o un suono che il gioco non può usare lascia al suo posto quello integrato.

Per cambiare solo alcuni numeri di una classe di eroi, di un mostro o di un boss con nome che il gioco o un plugin richiesto ha già, mantieni il suo ID e segna la voce con `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`. Cambiano solo i numeri indicati (statistiche e loro intervalli, inclinazioni, ricompense e resistenze); nome, grafica e abilità restano come sono. Le regolazioni di più plugin si applicano nell'ordine di caricamento, e il progetto dichiara la capacità overrides.

Ogni progetto registra il suo ID di progetto, autore, versione, versioni di gioco supportate, risorse e dipendenze. I contenuti si caricano in un ordine fisso che segue le loro dipendenze; una dipendenza mancante o in conflitto, o un ciclo di dipendenze, ne blocca il caricamento. I progetti più vecchi mantengono il loro formato e il loro ordine. I profili mostrano le sovrascritture e si applicano alla prossima partita. I profili di contenuto elencano i plugin scelti in ordine di caricamento, ciascuno con la provenienza e la versione installata, quella usata dalla partita in corso e quella scelta per la prossima volta; Su e Giù cambiano l'ordine solo dove le dipendenze lo consentono, e l'ordine vale per il prossimo caricamento nello stesso account e app di Steam. Prima di qualsiasi modifica il profilo elenca cosa attiverebbe o disattiverebbe l'applicazione, con mappe, campagne, plugin e salvataggi che usano un plugin disattivato; un doppio clic su un problema trova il suo plugin, una mappa o campagna può suggerire i plugin che le servono e un elemento in abbonamento non offerto, come la copia di un tuo plugin, dice perché.

## Risorse e limiti

| Cosa | Risorse e limiti |
|---|---|
| Abilità | attacco, cura, scudo, stato, evocazione |
| L'albero delle abilità di una classe | abilità passive, quante se ne vogliono e più d'una per livello; ciascuna si apprende al suo livello quando l'eroe ha le abilità che richiede (della stessa classe, mai in un cerchio) |
| Le abilità attive di una classe | nodi dello stesso albero: una prima (una radice) e fino a 12 che crescono dall'albero. Ciascuna è un'abilità del plugin (mai un'evocazione), appresa al suo livello quando l'eroe ha tutte quelle che richiede (fino a 8 abilità della classe, passive o attive; nessuna per la prima), e ciascuna attende il proprio tempo di ricarica. Senza una prima abilità attiva la classe mantiene quella della sua classe base |
| Le abilità proprie di un mostro | fino a 4 abilità che lancia un mostro comune (attacco, cura, scudo, stato o evocazione; ciascuna con il proprio tempo di ricarica, solo con un eroe in vista, tranne la cura; una annunciata viene prima segnata sul terreno), e un'abilità di stato che i suoi colpi e i suoi tiri lasciano sull'eroe che colpiscono. Un boss con nome lancia invece secondo le sue fasi |
| L'effetto di un edificio | un'abilità di attacco, cura, scudo o stato (mai evocazione), lanciata ogni 2 secondi fino a 12 minuti dal livello 1–3 dell'edificio; gli stati non si sommano |
| Ricerca | cambia una statistica |
| Vie del castello | gli edifici di una via (del gioco o del plugin stesso), i suoi effetti e ciò che aggiunge con il castello di livello 3, con i nomi usati dalle vie del gioco, e nessuna oppure due o più specializzazioni. Una via con l'ID di una via integrata la sostituisce per intero; un ID nuovo aggiunge una via, elencata dopo quelle del gioco e offerta ovunque ci siano vie. I suoi testi si scrivono nell'editor dei plugin in ogni lingua del plugin. Un regno la cui via non è più caricata gioca come uno che non ne ha presa alcuna, e il salvataggio conserva la scelta |
| Eventi | oro, ondata nemica, potenziamento delle statistiche |
| Boss | 1–8 fasi; statistiche proprie facoltative (salute, attacco, difesa); il nome può essere una chiave di lingua |
| Aspetti | terreno, classi di eroe, mostri, edifici, roccaforti nemiche; solo aspetto |
| Grafica e suono per tipo | classi di eroe e mostri: un foglio di animazione o uno sprite, e un suono; edifici: uno sprite e un'icona; roccaforti nemiche: uno sprite; abilità: un effetto; aspetti del terreno: uno sprite (disegnato opaco); l'aspetto di un'unità o di un edificio: come ciò che riveste; il resto non viene usato ed è segnalato |
| Grafica e suoni dei plugin | 256 MiB di immagini decodificate (larghezza × altezza × 4) per tutti i pacchetti attivi, un file contato una volta, oltre resta la grafica integrata; 64 MiB di suoni dei plugin in memoria |
| Un pacchetto di sola grafica e lingue | solo aspetti e lingue; le altre definizioni sono rifiutate |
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

## Compatibilità con la versione del gioco

**Versioni di gioco supportate** limita le versioni pubblicate del gioco che un progetto accetta. `*` le accetta tutte, anche per i progetti più vecchi. Un intervallo preciso è accettato solo da una versione pubblicata del gioco che dichiari la propria versione e lo soddisfi; altrimenti vengono rifiutati controllo, caricamento e pubblicazione. Per ora usa `*`: il gioco non dichiara ancora una versione pubblicata con cui un intervallo possa coincidere. La versione del progetto stesso e i nomi dei rami Steam non sono la versione del gioco.

## Continua a leggere

- [Come provo la prima missione?](creator-tutorial.md)
- [Come cambio lingua?](i18n.md)
- [Come creo una mappa giocabile?](editors.md)
- [Wayward Crown](../index.md)
