---
title: "Sistema di combattimento"
---

Il combattimento è completamente automatico. Avventurieri e nemici si scontrano ogni volta che si trovano nel raggio d'attacco reciproco.

---

## Flusso del combattimento

1. **Rilevamento** — Un avventuriero avvista un nemico nel suo campo visivo (si guarda intorno alcune volte al secondo)
2. **Avvicinamento** — Se il nemico è visibile ma fuori dal raggio d'attacco, l'avventuriero lo insegue
3. **Attacco** — Una volta nel raggio d'attacco, entrambe le parti iniziano a combattere
4. **Risoluzione** — I colpi arrivano una volta al secondo

---

## Calcolo dei danni

### Avventuriero che attacca il nemico

| Tipo | Danno |
|------|-------------------|
| Mischia | Il doppio del suo attacco (ATK × 2) |
| A distanza | Il suo attacco (ATK), portato dal proiettile |

### Nemico che attacca l'avventuriero

Danno = (l'ATK del nemico + da 0 a 2 a caso) × 2

### Difesa

Danno subito = il danno meno la DEF del bersaglio, ma sempre almeno 1

### Evasione

| Fonte | Tasso di evasione |
|-------|-------------------|
| Schivata base degli avventurieri | 10% + 1% × AGI (≤ 70%) |
| Evasione base dei nemici | 5% |
| Abilità "Evasione" del Ranger | +15% |
| Ladro: Evasione | +10% |
| Ladro: Danza delle ombre | +18% |
| Ranger: Rompivento | +25% |
| Avventuriero in fuga | almeno 60% (il proprio tasso se più alto) |

---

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

---

## Torre di frecce

La Torre di frecce è un edificio difensivo automatizzato:

| Proprietà | Valore |
|-----------|--------|
| Raggio d'attacco | 20 caselle |
| Danno base | 16 + 8 × (Lv − 1) |
| Scalatura del potenziamento | Aumenta con il livello |

Le Torri di frecce attaccano automaticamente il nemico più vicino nel raggio d'azione.

---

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

---

## IA di combattimento

### Condizioni di fuga dell'avventuriero

- Sotto il 30% della sua salute
- La probabilità di fuga è influenzata dal tratto di personalità Sicurezza
- Un ladro diretto a derubare una roccaforte, o che la sta derubando, confronta ogni mostro che vede (e quelli attorno alla roccaforte) con la propria forza; se giudica di non poter vincere, lascia l'oro e fugge
- Un eroe che sta combattendo non prova a rubare: finché lo scontro non finisce non comincia nessun furto e non prende oro. Il furto già iniziato resta in sospeso e, finito il combattimento, l'eroe valuta di nuovo se ha il coraggio di continuare

### Uso delle pozioni

| Condizione | Comportamento |
|-----------|---------------|
| HP < 30% | Usa la pozione urgentemente |
| HP < 50% | Usa la pozione |

### Priorità dei bersagli nemici

1. Avventurieri in combattimento (non pacifisti)
2. Costruttori (pacifisti)
3. Edifici minacciosi come le Torri di frecce
4. Castello
5. Altri edifici

Il veleno conserva durata residua, prossimo danno e attribuzione della morte nei salvataggi. Il veleno del ladro si purifica con altare o bagni senza rimuovere scudi. Dopo la resistenza base del boss, i controlli ripetuti in una finestra fissa di 10 secondi durano il 100%, 50% e 25%; i tentativi successivi sono inefficaci fino alla fine. Una riapplicazione più breve non abbrevia il controllo esistente e i tentativi non rimandano il ripristino. I nemici ordinari non ottengono questa immunità.

Le missioni consentono fino a otto fasi ordinate con obiettivi obbligatori e facoltativi. Fasi completate e risultati facoltativi si salvano; fallire un extra non impedisce la vittoria di base. Nemici e fortezze designati devono morire davvero: rimuovere un bersaglio vivo non completa nulla. La protezione segue l’unità o edificio alleato originale fino alla fine, senza sostituti. Gli autori possono usare fama, ondate finite e liste di bersagli; riferimenti mancanti sono rifiutati prima di giocare.

**Alchimista · Gilda degli alchimisti** — 230 Oro, HP 750, Lv.2 → 320, Lv.3 → 480. Gittata 8 caselle. Prima rimuove solo il veleno dagli alleati. Veleno in raggio 2, fino a 8 nemici per 5s a 4 PV/s. Massimo 6 fiale, 30 monete ciascuna al mercato o in gilda. Veleno sui boss limitato; senza scorte usa aghi.
