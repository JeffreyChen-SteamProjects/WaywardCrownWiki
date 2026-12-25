---
title: "Tutorial del creatore"
description: "Come provo la prima missione?"
---

## Come provo la prima missione?

Copia un esempio e tieni una sola condizione di vittoria. Prova prima qualcosa che non dovrebbe far vincere, poi raggiungi l'obiettivo. Se vinci solo la seconda volta, aggiungi un'altra ondata.

<nav class="guide-links" data-search="Cerca" aria-label="Continua a leggere">

[Editor di mappe e campagne](editors.md)  ·  [Sviluppo plugin](plugins.md)  ·  [Localizzazione](i18n.md)

</nav>

**Esempio Frostfang (pacchetto di contenuti + mappa)** → **Convalida contenuto** → **Prova di gioco**

Comincia da **Creazione e Steam Workshop** (menu principale, «Mappe e campagne» o «Gestore plugin»). Steam serve solo per pubblicare.

## I passi comuni

1. **Nuovo progetto**: scegli un modello, un nome e una cartella. La finestra mostra dove andrà il progetto.
2. **Modifica progetto**: cambialo, poi salva. Controlli, prove e pubblicazione usano i file salvati.
   - Un plugin si apre nell'editor dei plugin.
   - Una mappa o una campagna si apre con **Apri Editor Mappe / Campagne**, in una finestra a parte, solo con i contenuti richiesti dal progetto.
3. **Convalida contenuto**: ogni problema dice dove si trova. Fai doppio clic su uno per aprire l'editor in quel punto.
4. **Prova di gioco**: una partita a parte, solo con questo progetto e quello che richiede. Il rapporto elenca cosa è stato caricato. Mentre il gioco gira, dà anche un voto a tempo di tick, memoria e atlante degli sprite, da «ok» a «troppo pesante».
5. **Esporta…**: salva uno ZIP o una cartella da conservare o condividere. L'ID del progetto resta lo stesso.
6. **Pubblica nel Workshop**: prima avvia Steam.
   - Per una prima prova scegli **Privato**.
   - Clicca **Controlla e rivedi**, poi **Invia la pubblicazione**. Prima di questo a Steam non arriva niente.
   - La pubblicazione non prova se l'elemento si carica. Cercalo in **Sfoglia Workshop**, clicca **Iscriviti** e aspetta che in **Iscrizioni** risulti disponibile.

## Esempio Frostfang (un pacchetto di contenuti finito e la sua mappa)

- Il pacchetto ha una classe di eroe (il Guardiano del gelo), un mostro (lo Yeti di brina), la sala che recluta la classe, la tana da cui viene il mostro, due abilità, una ricerca e un boss con nome. Ognuno ha immagine e suono propri.
- La mappa richiede il pacchetto. Si vince sconfiggendo il boss.
- **Nuovo progetto** ha esempi finiti anche per altre categorie del Workshop, chiamati **Esempio:** e il nome della categoria. Ognuno viene copiato come tuo progetto.

1. Apri la mappa nell'editor del terreno e premi **Oggetti…** per vedere su quale definizione del gioco si basa ciascuno. Cambia un numero o un nome, salva e piazza il risultato sulla mappa.
2. Premi **Prova**. Salva la mappa, poi la gioca con il pacchetto e nient'altro di tuo.
3. Pubblica prima il pacchetto, poi la mappa. La finestra di pubblicazione propone l'elemento Workshop del pacchetto come elemento richiesto.

## Mappa

Una mappa 32×32 con un castello, un forziere da 100 oro due caselle a est e 500 oro iniziali. Si vince raccogliendo i forzieri.

1. Nell'editor del terreno dipingi il terreno e piazza edifici, roccaforti e forzieri. Salva.
2. **Convalida contenuto** avvisa se gli eroi non possono raggiungere dal castello una roccaforte, un forziere o un boss.
3. Alza **Versione del progetto** ogni volta che pubblichi una modifica. I salvataggi fatti con la versione vecchia ne tengono una copia.

## Campagna

Due livelli, ognuno con la sua mappa. Le due mappe hanno lo stesso castello e lo stesso forziere. Il file della campagna stabilisce l'ordine e, per ogni livello, il titolo, i testi della storia e l'oro iniziale.

1. Apri il pannello della campagna nell'editor del terreno. Imposta l'ordine dei livelli, le vittorie, i testi della storia, quello che si riporta e i trigger.
2. **Prova di gioco** può partire da qualsiasi livello.
3. Se un livello usa le unità di un plugin, aggiungi il progetto di quel plugin in **Dipendenze**, con un intervallo di versioni come `>=1.0.0, <2.0.0`.

## Missione di regno (livello singolo: briefing, taglie, ondate, boss)

Un livello di regno con un briefing, una città, una tana, le bandiere «Esplora», «Uccidi» e «Difendi» della corona, due ondate annunciate, un boss con nome e un ritrovamento facoltativo. Aprilo nel pannello della campagna, poi segui i passi comuni.

## Plugin

Il modello ha una classe di eroe, un nemico, un edificio che recluta la classe, una roccaforte che manda il nemico, un'abilità, una ricerca, un evento, un boss con nome, un aspetto di casella e un file di lingua inglese. Tutti usano lo spazio dei nomi del progetto.

1. Modifica nella scheda **Oggetti**.
   - Scegli un tipo nella barra. Le definizioni sono elencate con il nome e l'immagine che dà loro il gioco, e di quella selezionata vedi l'anteprima.
   - **Nuovo…** aggiunge una definizione: scegli su cosa si basa e dalle un nome.
   - Immagini e suoni si scelgono o si importano nelle righe della definizione.
   - Nel modulo delle proprietà, i valori grigi vengono dalla definizione di base. Un valore fuori dai limiti del gioco viene segnalato subito.
   - Ogni lingua del plugin ha una riga sotto il nome. **Aggiungi lingua** aggiunge una lingua al plugin.
   - Una via del castello ha tabelle per gli effetti e le specializzazioni, e righe per gli altri testi.
   - **Avanzate** mostra la riga per aggiungere tramite ID e il JSON della definizione.
2. Trascina i file delle immagini sulla scheda **Risorse**. Ognuno è confrontato con i limiti di dimensione e di memoria. L'aspetto di casella del modello usa `preview.png` come sprite di esempio: sostituiscilo qui.
3. Se serve, sostituisci i contenuti del gioco.
   - **Copia dal gioco…** aggiunge una copia completa di un personaggio del gioco con il suo ID originale. La tua copia sostituisce l'originale ovunque sia usato.
   - Una definizione con un ID del gioco (per esempio `SLIME` con base `SLIME`) cambia lo slime del gioco finché il plugin è attivo.
   - **Profili di contenuto** mostra quale plugin prevale quando più di uno sostituisce la stessa cosa.
4. Imposta le versioni. **Versione del progetto** è quella del progetto. **Versioni di gioco supportate** è l'intervallo di versioni del gioco che accetta (`*` per tutte).

## Tutorial dei boss (plugin + campagna con due livelli)

Una cartella con un plugin e una campagna di due livelli che lo richiede. Il secondo livello si vince sconfiggendo il boss con nome del plugin.

1. Le **Dipendenze** della campagna indicano il progetto e la versione del plugin, quindi una prova carica anche il plugin.
2. Pubblica prima il plugin, poi la campagna. La finestra di pubblicazione propone l'elemento Workshop del plugin come elemento richiesto.
3. Alza la **Versione del progetto** del plugin a ogni modifica. Tieni l'intervallo di versioni della campagna abbastanza ampio da accettarla.

## Dati facoltativi delle rovine

Una mappa o un livello di campagna può avere fino a due rovine. Impostale nell'editor delle rovine (**Scelte delle rovine**).

- Una rovina è un faro antico, una tomba sigillata o una stazione perduta, messa su un edificio che è già sulla mappa.
- Una rovina offre al massimo due scelte, tra le sue opzioni fisse. Tutto il resto viene rifiutato.
- Trovare una rovina non costa niente e non fa partire scadenze.

## Logistica goblin facoltativa

Una mappa o un livello di campagna può permettere fino a quattro dei suoi Accampamenti goblin di costruire avamposti. Un accampamento che lasci fuori fa le solite incursioni.

Cosa fanno i goblin:

- Un corriere con i rifornimenti e la sua scorta vanno a piedi sul posto. I lavori iniziano quando arriva il corriere, e serve un operaio vivo.
- Convogli, scorte, difensori e incursioni hanno un unico limite di unità: al massimo quattro cicli e 64 nuove unità per origine.
- I giocatori possono mettere una taglia «Uccidi» su un corriere che hanno avvistato. Se lo uccidono, quel carico è annullato e la produzione ritarda. La sua scorta continua a combattere.
- Un avamposto si può attaccare mentre lo costruiscono. Non ha nuovi difensori finché non è finito.
- Se un avamposto viene distrutto, le incursioni non ancora partite ritardano e sono più deboli. Si radunano di nuovo alla tana principale.
- Se la tana principale viene distrutta, la produzione si ferma. Le unità vive e gli avamposti restano.
- Gli avamposti e le loro macerie non contano per la vittoria.

Si imposta nel modulo **Espansione delle tane**, nell'editor di mappe o di campagne:

- Scegli fino a quattro Accampamenti goblin già sulla mappa.
- Imposta i tempi di protezione, preparazione, consegna, costruzione, raduno e attesa, in secondi di gioco e a passi di 0,2.
- Imposta i cicli, il limite comune di unità e le scorte.
- Segna fino a otto rettangoli vietati per origine.
- Imposta il limite di avamposti della mappa, da uno a quattro. Un convoglio occupa un posto prima di partire, e l'avamposto lo tiene finché non viene distrutto. Se non ci sono posti liberi, le altre origini aspettano e non mandano unità.
- Per disattivare l'espansione, svuota tutte le origini della mappa.
- Un livello di campagna può disattivare l'espansione anche se la sua mappa ce l'ha. Se non lo fa e il suo elenco è vuoto, usa le impostazioni della mappa.
- Origini doppie o mancanti e rettangoli fuori dalla mappa vengono rifiutati prima del salvataggio.

Un'abilità di un mostro o di un boss preceduta da un avviso può avere una gittata (1–32 caselle) per scegliere il bersaglio. Il raggio resta l'area che colpisce. Se chi la lancia muore, l'avviso è annullato.

Lo strato della mappa **Informazioni sui rifornimenti nemici** mostra tane, avamposti, convogli e percorsi come il regno li ha visti l'ultima volta, con sedici punti al massimo per percorso. Se esplori di nuovo, si aggiorna.

In Modalità Sandbox, **I goblin costruiscono avamposti** è attivo se non lo cambi. Le campagne usano invece le loro impostazioni.

## Cosa un modello non contiene mai

Un modello non ha un vero ID di elemento del Workshop, un account Steam o un percorso assoluto. L'ID del progetto lo crea il tuo computer, e i nomi dei file sono relativi al progetto.

## Continua a leggere

- [Come creo una mappa giocabile?](editors.md)
- [Perché non vedo le modifiche?](plugins.md)
- [Come cambio lingua?](i18n.md)
- [Wayward Crown](../index.md)
