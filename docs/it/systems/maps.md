---
title: "Mappe e terreno"
---

La mappa si vede dall'alto e di sbieco, a caselle a forma di rombo, e ha molti tipi di terreno.

---

## Specifiche della mappa

| Proprietà | Valore |
|-----------|--------|
| Dimensione predefinita | 1000 × 1000 caselle |
| Intervallo regolabile | 250 ~ 1000 caselle |

---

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
Numeri più bassi significano movimento più rapido. Strada e Città hanno il costo di movimento più basso (1), mentre Montagna e Palude hanno il più alto (3). Sfruttare bene le strade può migliorare notevolmente l'efficienza degli spostamenti degli avventurieri.
:::

---

## Nebbia di guerra

La mappa ha tre livelli di visibilità:

| Stato | Aspetto | Descrizione |
|-------|------------|-------------|
| **Inesplorato** | Completamente scuro | Mai visto da nessun avventuriero o edificio |
| **Esplorato** | Attenuato | Visto in precedenza ma non attualmente nel campo visivo |
| **Visibile** | Completamente illuminato | Attualmente nel campo visivo di un avventuriero o edificio |

**Che cosa viene disegnato, e dove.** Ciò che è tuo viene sempre disegnato: edifici, eroi, abitanti, esattori, carovane e bandiere delle taglie, anche su terreno che nessuno vede. Una tana o delle rovine antiche vengono disegnate non appena se ne è vista una parte, e restano disegnate. Da quel momento anche gli eroi conoscono la tana e possono attaccarla di loro iniziativa. I mostri vengono disegnati solo finché un eroe li vede. I portali di uno squarcio dimensionale vengono disegnati come anelli di luce viola non appena il loro terreno è stato visto.

### Fonti di visione

| Fonte | Raggio visivo |
|-------|---------------|
| Castello | 30 caselle |
| Avventuriero (base) | 8 caselle |
| Mago (a distanza) | 12 caselle |
| Ranger (a distanza) | 11 caselle |
| Edificio difensivo (Torre di frecce) | 16 caselle |
| Edificio normale | 7 caselle |
| Struttura roccaforte nemica | 10 caselle |

:::note[Visione degli avventurieri a distanza]
I Maghi e i Ranger vedono esattamente fin dove arriva il loro attacco (12 e 11 caselle), così i giocatori vedono i bersagli che stanno attaccando.
:::

---

## Generazione della mappa

Le mappe della modalità sandbox vengono create a caso ogni volta:

1. Viene disposto il terreno
2. Il terreno riceve le sue altezze: le montagne salgono dai piedi verso il centro della catena, le colline si alzano verso le montagne che circondano e i pendii vengono ammorbiditi, così le alture sembrano pendii e non gradini. Un livello la cui mappa non ha altezze proprie (il tutorial, il regno della demo, le spedizioni) le ricava dal terreno allo stesso modo. Un edificio costruito su un pendio o su una montagna poggia su un terreno livellato all'altezza media della sua area.
3. Il Castello e la sua area Città vengono posti in un punto casuale della metà centrale della mappa
4. I forzieri vengono sparsi per la natura selvaggia: 250 su una mappa di 1000 × 1000 caselle, meno su una mappa più piccola in proporzione alla sua area, mai meno di 10
5. Le roccaforti nemiche vengono poste lontano dal Castello

---

## Forzieri del tesoro

| Proprietà | Valore |
|-----------|--------|
| Quantità iniziale | 250 su una mappa 1000 × 1000, in proporzione su una più piccola, almeno 10 |
| Intervallo d'oro | 20 ~ 55o |
| Posizione | Aree percorribili al di fuori delle Città |

Gli avventurieri raccolgono automaticamente i forzieri del tesoro quando ci camminano sopra. Con l'abilità di ricerca "Senso del tesoro", l'oro è aumentato del +50%. Un forziere aperto resta dov'era, col coperchio rovesciato, per due minuti di gioco, poi scompare. Non impedisce di costruire, e l'edificio che vi viene posto sopra lo toglie.
