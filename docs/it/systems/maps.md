---
title: "Mappe e terreno"
description: "Perché la meta è irraggiungibile?"
---

## Perché la meta è irraggiungibile?

Controlla la strada dalla porta del castello a una casella libera accanto al bersaglio. Prima di ordinare lavori sul terreno, manda di nuovo qualcuno a esplorare: il terreno esplorato resta sulla mappa, ma i nemici possono essersi spostati.

<nav class="guide-links" data-search="Cerca" aria-label="Continua a leggere">

[Edifici](../gameplay/buildings.md)  ·  [Roccaforti nemiche](enemy-buildings.md)  ·  [Editor di mappe e campagne](../development/editors.md)

</nav>

1. Tieni premuto il tasto destro del mouse e trascina per spostare la vista. Usa la rotella per lo zoom.

2. Il terreno scuro è inesplorato. Gli eroi lo scoprono camminando, e i ranger vanno più lontano di tutti. Vedi i mostri solo dove il tuo regno vede in quel momento.

3. Clicca Strati (M) per vedere sulla mappa minacce note, rifornimenti, oro in viaggio, lavori della squadra e portata degli incantesimi.

## Lavori sul terreno

Scegli un lavoro, poi clicca una casella o trascina sulla mappa. Gli operai adatti arrivano e lo fanno. Paghi quando segni una casella. Se annulli prima dell'inizio dei lavori, riavrai tutto.

| Nome | Funzione |
| --- | --- |
| Strada | La posano gli abitanti, su terreno libero senza edifici. |
| Erba | I druidi trasformano in prateria sabbia, neve, fango, prato fiorito o foresta. |
| Albero | I druidi trasformano la casella in foresta. Rallenta il passo e blocca la vista. |
| Piante | I druidi piantano fiori e cespugli su terreno libero. |
| Montagna | I nani alzano il terreno libero in una montagna, lenta da attraversare. Più caselle di montagna vicine diventano più alte. |
| Scavo | I nani scavano la roccia accanto a una galleria o a un'altra casella segnata. Prima passa al sottosuolo. |
| Miniera | Una montagna rende 20 oro a stagione per sei stagioni. |
| Galleria | Apre una strada attraverso una casella di montagna. |
| Valico fortificato | Pavimenta un varco tra le montagne. Un Posto di guardia o una Torre di frecce lì vicino rallenta i nemici. Un Faro arriva più lontano, un Bastione li rallenta di più. |
| Ponte levatoio | Clicca una riva con 1–4 caselle d'acqua accanto. Alzalo o abbassalo dalla panoramica del regno. Dopo quattro stagioni riparalo dalla stessa riva. |

## Tipi di terreno

| Terreno | Percorribile | Costo di movimento | Altezza | Nemici che compaiono |
|---------|--------------|--------------------|--------------|--------------------|
| **Prateria** | Sì | 1 | In piano | Ratto gigante, Bandito, Arpia |
| **Foresta** | Sì | 2 | Un po' rialzata | Slime, Zombie, Lupo crudele, Cultista oscuro, Ragno gigante, Guastatore, Sciamano goblin, Sabotatore bandito, Vincolatore di malefici |
| **Montagna** | Sì | 3 | Alta | Goblin, Scheletro, Drago, Bruto orchesco, Arciere goblin, Troll, Picchiere, Portascudo, Bestia d'assedio, Necromante nemico, Cacciatore spettrale, Pipistrello vampiro |
| **Acqua** | No | — | Bassa | — |
| **Città** | Sì | 1 | In piano | — |
| **Strada** | Sì | 1 | In piano | — |
| **Palude** | Sì | 3 | Un po' infossata | Sputatore di veleno, Melma fissile |
| **Deserto** | Sì | 2 | Un po' rialzato | Spettro delle sabbie, Scorpione velenoso, Guardiano di arenaria |
| **Fango** | Sì | 2 | Un po' infossato | — |
| **Neve** | Sì | 1 | Un po' rialzata | Come la Prateria |
| **Colline** | Sì | 1 | Rialzate | Come la Prateria |
| **Calanchi** | Sì | 2 | Un po' rialzati | Come il Deserto |
| **Prato fiorito** | Sì | 1 | In piano | Come la Prateria |
| **Steppa erbosa** | Sì | 1 | In piano | Come la Prateria |

:::tip[Costo di movimento]
Più è basso, più si va veloci. Una strada porta a 1 il costo della sua casella, quindi aiuta di più in montagne e paludi (3).
:::

## Forzieri del tesoro

| Proprietà | Valore |
|-----------|--------|
| Quantità iniziale | 250 su una mappa 1000 × 1000, meno su una più piccola, almeno 10 |
| Oro in ogni forziere | 20 ~ 55 oro |
| Posizione | Terreno percorribile fuori dalle città |

Gli eroi aprono un forziere quando ci passano sopra. Con la ricerca "Senso del tesoro" ne ricavano il 50% di oro in più. Un forziere aperto sparisce dopo due minuti di tempo di gioco, e ci puoi costruire sopra.

## Specifiche della mappa

| Proprietà | Valore |
|-----------|--------|
| Dimensione normale | 1000 × 1000 caselle |
| Dimensioni possibili | 250 ~ 1000 caselle |

## Generazione della mappa

Ogni mappa della Modalità Sandbox è casuale:

- Il castello e la sua città stanno in un punto a caso della metà centrale della mappa. Alcune forme del territorio li mettono altrove
- Le roccaforti nemiche sono lontane dal castello
- Le montagne sono più alte verso il centro della catena, e le colline salgono verso le montagne vicine
- Un edificio su un pendio o su una montagna spiana il terreno sotto di sé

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
| Costa | Dietro il castello c'è il mare. Lì non si costruisce, e da lì non arrivano nemici. |
| Palude | Quasi tutta la mappa è palude e stagni, e nella palude si cammina piano. Cinque strade asciutte vanno dal castello ai bordi. |
| Deserto | Sabbia e roccia coprono la mappa, e sulla sabbia si cammina piano. Boschi ed erba crescono solo nelle oasi. |
<!-- land-shapes:end -->

## Continua a leggere

- [Perché il cantiere è fermo?](../gameplay/buildings.md)
- [Come fermo le incursioni?](enemy-buildings.md)
- [Come creo una mappa giocabile?](../development/editors.md)
- [Wayward Crown](../index.md)
