---
title: "Mapas e Terreno"
---

O mapa é visto de cima, em ângulo, em casas em forma de losango, e tem muitos tipos de terreno.

---

## Especificações do Mapa

| Propriedade | Valor |
|-------------|-------|
| Tamanho padrão | 1000 x 1000 tiles |
| Faixa ajustável | 250 ~ 1000 tiles |

---

## Tipos de Terreno

| Terreno | Transitável | Custo de Movimento | Relevo | Geração de Inimigos |
|---------|-------------|-------------------|-------------|---------------------|
| **Planície** | Sim | 1 | Plano | Rato gigante, Bandido, Harpia |
| **Floresta** | Sim | 2 | Um pouco elevado | Slime, Zumbi, Lobo atroz, Aranha gigante, Cultista sombrio |
| **Montanha** | Sim | 3 | Alto | Goblin, Esqueleto, Dragão, Bruto orc, Arqueiro goblin, Troll |
| **Água** | Não | -- | Baixo | -- |
| **Cidade** | Sim | 1 | Plano | -- |
| **Estrada** | Sim | 1 | Plano | -- |
| **Pântano** | Sim | 3 | Um pouco afundado | -- |
| **Deserto** | Sim | 2 | Um pouco elevado | Espectro da areia |
| **Lama** | Sim | 2 | Um pouco afundado | -- |
| **Neve** | Sim | 1 | Um pouco elevado | Rato gigante, Bandido, Harpia |
| **Colinas** | Sim | 1 | Elevado | Rato gigante, Bandido, Harpia |
| **Terras áridas** | Sim | 2 | Um pouco elevado | Espectro da areia |
| **Prado florido** | Sim | 1 | Plano | Rato gigante, Bandido, Harpia |
| **Pradaria** | Sim | 1 | Plano | Rato gigante, Bandido, Harpia |

:::tip[Custo de Movimento]
Números menores significam movimento mais rápido. Estrada e Cidade têm o menor custo de movimento (1), enquanto Montanha e Pântano têm o maior (3). Fazer bom uso das estradas pode melhorar significativamente a eficiência de deslocamento dos aventureiros.
:::

---

## Névoa de Guerra

O mapa possui três camadas de visibilidade:

| Estado | Aparência | Descrição |
|--------|--------|-----------|
| **Inexplorado** | Totalmente escuro | Nunca visto por nenhum aventureiro ou construção |
| **Explorado** | Escurecido | Visto anteriormente, mas não está atualmente na linha de visão |
| **Visível** | Totalmente iluminado | Atualmente dentro da linha de visão de um aventureiro ou construção |

**O que é desenhado, e onde.** O que é seu é sempre desenhado: construções, heróis, aldeões, coletores, caravanas e bandeiras de recompensa, também em terreno que ninguém vê. Um covil ou uma ruína antiga é desenhado assim que qualquer parte dele foi vista, e continua desenhado. A partir daí os heróis também conhecem o covil e podem atacá-lo por conta própria. Monstros só são desenhados enquanto um herói os vê. Os portais de uma fenda dimensional são desenhados como anéis de luz violeta assim que seu terreno foi visto.

### Fontes de Visão

| Fonte | Alcance de Visão |
|-------|-----------------|
| Castelo | 30 tiles |
| Aventureiro (base) | 8 tiles |
| Mago (à distância) | 12 tiles |
| Patrulheiro (à distância) | 11 tiles |
| Construção defensiva (Torre de Flechas) | 16 tiles |
| Construção regular | 7 tiles |
| Fortaleza Inimiga | 10 tiles |

:::note[Visão de Aventureiros à Distância]
Magos e Patrulheiros enxergam exatamente até onde alcançam seus ataques (12 e 11 tiles), para que os jogadores vejam os alvos que estão atacando.
:::

---

## Geração de Mapas

Os mapas do modo sandbox são feitos ao acaso a cada vez:

1. O terreno é distribuído
2. A terra recebe suas alturas: as montanhas sobem do sopé para o meio da cordilheira, as colinas sobem em direção às montanhas que cercam e as encostas são suavizadas, então as terras altas aparecem como encostas e não como degraus. Uma fase cujo mapa não traz alturas próprias (o tutorial, o reino da Demo, as expedições) as recebe do terreno do mesmo jeito. Um prédio erguido numa encosta ou numa montanha fica sobre chão nivelado na altura média da sua área.
3. O Castelo e a sua área de Cidade são postos em um ponto aleatório da metade central do mapa
4. Baús de tesouro são espalhados pela região selvagem: 250 num mapa de 1000 × 1000 tiles, menos num mapa menor, na proporção da sua área, nunca menos de 10
5. As Fortalezas Inimigas são postas longe do Castelo

---

## Baús de Tesouro

| Propriedade | Valor |
|-------------|-------|
| Quantidade inicial | 250 num mapa de 1000 × 1000, proporcionalmente num menor, no mínimo 10 |
| Faixa de ouro | 20 ~ 55g |
| Localização | Áreas transitáveis fora das Cidades |

Os aventureiros coletam automaticamente os baús de tesouro ao passar por eles. Com a habilidade de pesquisa "Sentido para Tesouros", o ouro é aumentado em +50%. Um baú aberto fica onde estava, com a tampa jogada para trás, por dois minutos de jogo e depois some. Ele não impede a construção, e o edifício colocado sobre ele o remove.
