---
title: "Sistema di combattimento"
description: "C’è una via di fuga?"
---

## C’è una via di fuga?

1. Temperamento, velocità e vie di fuga influenzano la furia. Gli eroi furiosi non fuggono. Proteggi i novizi per decreto.

2. Gli eroi che combattono fianco a fianco si ricordano l'uno dell'altro. Controlla il pannello di un eroe per vederne i compagni e lo stato; i compagni si guardano le spalle.

3. Le bandiere di soccorso attirano scorte. Controlla le probabilità e decreta la caccia.

<nav class="guide-links" data-search="Cerca" aria-label="Continua a leggere">

[Avventurieri](../gameplay/adventurers.md)  ·  [Nemici](../gameplay/enemies.md)  ·  [Sistema di taglie](../gameplay/bounties.md)

</nav>

## Calcolo dei danni

### Difesa

Danno subito = il danno meno la DEF del bersaglio, ma sempre almeno 1

## Sistema di proiettili

Ogni unità che combatte a distanza scaglia un proiettile tutto suo, così un colpo si riconosce da ciò che vola. Le altre classi combattono in mischia anche se arrivano a 3 caselle:

| Classe | Tipo di proiettile |
|--------|-------------------|
| Ranger | Freccia |
| Battistrada | Giavellotto |
| Guardia delle Strade | Dardo di balestra |
| Mago | Palla di fuoco |
| Adepto | Scheggia di luce |
| Arciere goblin (nemico) | Freccia rozza |
| Cultista oscuro (nemico) | Globo oscuro |
| Drago (nemico) | Vampata di fuoco |

I proiettili volano verso il bersaglio dopo essere stati lanciati e infliggono danni all'impatto. Ognuno è disegnato secondo la direzione in cui vola: quello che risale la mappa si vede da dietro, quello che la attraversa si vede di lato.

## Torre di frecce

La Torre di frecce è un edificio difensivo automatizzato:

| Proprietà | Valore |
|-----------|--------|
| Raggio d'attacco | 20 caselle |
| Danno base | 16 + 8 × (Lv − 1) |
| Scalatura del potenziamento | Aumenta con il livello |

Le Torri di frecce attaccano automaticamente il nemico più vicino nel raggio d'azione.

## Ricompense in esperienza

| Fonte | XP |
|-------|-----|
| Per colpo (a goccia) | 1/5 degli XP per uccisione |
| Uccisione Slime | 10 XP |
| Uccisione Goblin | 25 XP |
| Uccisione Scheletro | 40 XP |
| Uccisione Zombie | 60 XP |
| Uccisione Drago | 150 XP |

:::note[XP a goccia]
Ogni volta che un avventuriero colpisce un nemico — sia in mischia che con un proiettile — riceve 1/5 degli XP per uccisione di quel nemico. Questo garantisce che gli avventurieri guadagnino esperienza anche senza sferrare il colpo finale.
:::

## IA di combattimento

### Priorità dei bersagli nemici

1. Avventurieri in combattimento (non pacifisti)
2. Costruttori (pacifisti)
3. Edifici minacciosi come le Torri di frecce
4. Castello
5. Altri edifici

Il veleno conserva durata residua, prossimo danno e attribuzione della morte nei salvataggi. Il veleno del ladro si purifica con altare o bagni senza rimuovere scudi. Dopo la resistenza base del boss, i controlli ripetuti in una finestra fissa di 10 secondi durano il 100%, 50% e 25%; i tentativi successivi sono inefficaci fino alla fine. Una riapplicazione più breve non abbrevia il controllo esistente e i tentativi non rimandano il ripristino. I nemici ordinari non ottengono questa immunità.

Le missioni consentono fino a otto fasi ordinate con obiettivi obbligatori e facoltativi. Fasi completate e risultati facoltativi si salvano; fallire un extra non impedisce la vittoria di base. Nemici e fortezze designati devono morire davvero: rimuovere un bersaglio vivo non completa nulla. La protezione segue l’unità o edificio alleato originale fino alla fine, senza sostituti. Gli autori possono usare fama, ondate finite e liste di bersagli; riferimenti mancanti sono rifiutati prima di giocare.

**Alchimista · Gilda degli alchimisti** — 230 Oro, HP 750, Lv.2 → 320, Lv.3 → 480. Gittata 8 caselle. Prima rimuove solo il veleno dagli alleati. Veleno in raggio 2, fino a 8 nemici per 5s a 4 PV/s. Massimo 6 fiale, 30 monete ciascuna al mercato o in gilda. Veleno sui boss limitato; senza scorte usa aghi.

## Continua a leggere

- [Perché un eroe lascia il gruppo?](../gameplay/adventurers.md)
- [Quale nemico è più pericoloso?](../gameplay/enemies.md)
- [Perché nessuno accetta la taglia?](../gameplay/bounties.md)
- [Wayward Crown](../index.md)
