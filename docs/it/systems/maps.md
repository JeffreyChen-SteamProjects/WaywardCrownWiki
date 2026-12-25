---
title: "Mappe e terreno"
description: "Perché la meta è irraggiungibile?"
---

## Perché la meta è irraggiungibile?

1. Visuale: tieni premuto il tasto destro del mouse e trascina per spostarti. Scorri la rotella per lo zoom.

2. Il terreno scuro è inesplorato. Gli eroi dissipano la nebbia camminando, e i ranger arrivano più lontano. Il terreno rivelato resta visibile sulla mappa, ma i mostri compaiono solo dove un eroe li vede in quel momento.

3. Il tuo regno ha individuato una tana. Clicca Livelli (M) per attivare le sovrapposizioni della mappa: minacce note, rifornimenti, oro in transito, lavori della squadra e portata degli incantesimi.

<nav class="guide-links" data-search="Cerca" aria-label="Continua a leggere">

[Edifici](../gameplay/buildings.md)  ·  [Roccaforti nemiche](enemy-buildings.md)  ·  [Editor di mappe e campagne](../development/editors.md)

</nav>

## lavori sul terreno

Segna le caselle sulla mappa e al resto penseranno gli operai adatti. L'oro si paga al momento del segno e viene rimborsato per intero se annulli prima dell'inizio dei lavori.

Scegli un lavoro, poi clicca una casella o trascina sulla mappa.

| Nome | Funzione |
| --- | --- |
| Strada | Gli abitanti posano strade di pietra su terreno libero e non edificato. |
| Erba | I druidi riportano sabbia, neve, fango, prato o foresta a prateria aperta. |
| Albero | I druidi fanno crescere alberi, trasformando la casella in foresta che rallenta il passo e blocca la visuale. |
| Piante | I druidi seminano fiori selvatici e arbusti sul terreno aperto. |
| Montagna | I nani innalzano terreno aperto in montagne lente da attraversare. Le caselle di montagna adiacenti salgono più in alto insieme. |
| Scavare | I nani scavano la roccia adiacente a una galleria o a un'altra casella segnata. Passa al sottosuolo per segnare. |
| Miniera | Ricava 20 monete a stagione per sei stagioni da una montagna. |
| Galleria | Apri una strada attraverso una casella montuosa. |
| Valico fortificato | Lastrica un valico. Torri e avamposti rallentano i nemici. I fari estendono la portata, i bastioni aumentano l’effetto. |
| Ponte levatoio | Seleziona la riva per superare 1–4 caselle. Gestisci il ponte dal riepilogo e riparalo qui dopo quattro stagioni. |

## Tipi di terreno

| Terreno | Percorribile | Costo di movimento | Rilievo | Generazione nemici |
|---------|--------------|--------------------|--------------|--------------------|
| **Prateria** | Sì | 1 | In piano | Ratto gigante, Bandito, Arpia |
| **Foresta** | Sì | 2 | Un po' rialzato | Slime, Zombie, Lupo crudele, Ragno gigante, Cultista oscuro |
| **Montagna** | Sì | 3 | Alto | Goblin, Scheletro, Drago, Bruto orchesco, Arciere goblin, Troll |
| **Acqua** | No | — | Basso | — |
| **Città** | Sì | 1 | In piano | — |
| **Strada** | Sì | 1 | In piano | — |
| **Palude** | Sì | 3 | Un po' infossato | — |
| **Deserto** | Sì | 2 | Un po' rialzato | Spettro delle sabbie |
| **Fango** | Sì | 2 | Un po' infossato | — |
| **Neve** | Sì | 1 | Un po' rialzato | Ratto gigante, Bandito, Arpia |
| **Colline** | Sì | 1 | Rialzato | Ratto gigante, Bandito, Arpia |
| **Calanchi** | Sì | 2 | Un po' rialzato | Spettro delle sabbie |
| **Prato fiorito** | Sì | 1 | In piano | Ratto gigante, Bandito, Arpia |
| **Steppa erbosa** | Sì | 1 | In piano | Ratto gigante, Bandito, Arpia |

:::tip[Costo di movimento]
Numeri più bassi significano movimento più rapido. Strada e Città hanno il costo di movimento più basso (1), mentre Montagna e Palude hanno il più alto (3). Sfruttare bene le strade può migliorare notevolmente l'efficienza degli spostamenti degli eroi.
:::

## Forzieri del tesoro

| Proprietà | Valore |
|-----------|--------|
| Quantità iniziale | 250 su una mappa 1000 × 1000, in proporzione su una più piccola, almeno 10 |
| Intervallo d'oro | 20 ~ 55o |
| Posizione | Aree percorribili al di fuori delle Città |

Gli eroi raccolgono automaticamente i forzieri del tesoro quando ci camminano sopra. Con l'abilità di ricerca "Senso del tesoro", l'oro è aumentato del +50%. Un forziere aperto resta dov'era, col coperchio rovesciato, per due minuti di gioco, poi scompare. Non impedisce di costruire, e l'edificio che vi viene posto sopra lo toglie.

## Specifiche della mappa

| Proprietà | Valore |
|-----------|--------|
| Dimensione predefinita | 1000 × 1000 caselle |
| Intervallo regolabile | 250 ~ 1000 caselle |

## Generazione della mappa

Le mappe della modalità sandbox vengono create a caso ogni volta:

1. Viene disposto il terreno
2. Il terreno riceve le sue altezze: le montagne salgono dai piedi verso il centro della catena, le colline si alzano verso le montagne che circondano e i pendii vengono ammorbiditi, così le alture sembrano pendii e non gradini. Un livello la cui mappa non ha altezze proprie (il tutorial, il regno della demo, le spedizioni) le ricava dal terreno allo stesso modo. Un edificio costruito su un pendio o su una montagna poggia su un terreno livellato all'altezza media della sua area.
3. Il Castello e la sua area Città vengono posti in un punto casuale della metà centrale della mappa (le altre forme del territorio lo collocano secondo la propria regola)
4. I forzieri vengono sparsi per la natura selvaggia: 250 su una mappa di 1000 × 1000 caselle, meno su una mappa più piccola in proporzione alla sua area, mai meno di 10
5. Le roccaforti nemiche vengono poste lontano dal Castello

<!-- land-shapes:begin (written by tools/opening_docs.py; do not edit) -->
### Forma del territorio

| Forma del territorio | |
| --- | --- |
| A caso | All'inizio si estrae una delle otto forme del territorio. |
| Terra aperta | I nemici possono arrivare da ogni lato. |
| Isola | Il castello sta su un'isola. Si passa solo da tre o quattro ponti di terra. |
| Passo montano | I monti dividono la mappa e un solo passo li attraversa. Le invasioni arrivano solo dall'altra parte. |
| Grande fiume | Un fiume divide la mappa. Si attraversa solo in tre guadi. |
| Valle | Il castello sta fra due catene di monti. La valle è aperta solo alle due estremità. |
| Costa | Dietro il castello c'è il mare. Non ci si costruisce e da lì non arriva nessun nemico. |
| Palude | Quasi tutta la mappa è palude e stagni, e nella palude si cammina piano. Cinque strade asciutte vanno dal castello ai bordi. |
| Deserto | Sabbia e roccia coprono la mappa, e sulla sabbia si cammina piano. Boschi ed erba crescono solo nelle oasi. |
<!-- land-shapes:end -->

## Continua a leggere

- [Perché il cantiere è fermo?](../gameplay/buildings.md)
- [Come fermo le incursioni?](enemy-buildings.md)
- [Come creo una mappa giocabile?](../development/editors.md)
- [Wayward Crown](../index.md)
