---
title: "Mapas e terreno"
description: "Por que ninguém chega ao destino?"
---

## Por que ninguém chega ao destino?

Confira o caminho do portão do castelo até uma casa livre ao lado do alvo. Mande alguém explorar o lugar de novo antes de encomendar obras de terreno: o terreno explorado continua no mapa, mas os inimigos de lá podem ter saído do lugar.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Construções](../gameplay/buildings.md)  ·  [Fortalezas inimigas](enemy-buildings.md)  ·  [Editor de mapas e campanhas](../development/editors.md)

</nav>

1. Segure o botão direito do mouse e arraste para mover o mapa. Gire a roda do mouse para o zoom.

2. Terreno escuro ainda não foi explorado. Os heróis o revelam enquanto andam, e os patrulheiros vão mais longe. Você só vê monstros onde o seu reino enxerga agora.

3. Clique em Camadas (M) para mostrar no mapa as ameaças conhecidas, o abastecimento, o ouro em trânsito, as obras da equipe e o alcance dos feitiços.

## Obras de terreno

Escolha uma obra e clique em uma casa ou arraste pelo mapa. Os trabalhadores certos vêm fazê-la. Você paga ao marcar a casa. Se cancelar antes de a obra começar, recebe tudo de volta.

| Nome | Função |
| --- | --- |
| Estrada | Aldeões a fazem em terreno aberto, sem construções. |
| Grama | Druidas transformam areia, neve, lama, prado florido ou floresta em planície. |
| Árvore | Druidas transformam a casa em floresta. Ela atrasa quem passa e bloqueia a visão. |
| Plantas | Druidas plantam flores e arbustos em terreno aberto. |
| Montanha | Anões erguem uma montanha em terreno aberto. Atravessá-la é lento. Casas de montanha vizinhas ficam mais altas. |
| Escavar | Anões cavam a rocha ao lado de um túnel ou de outra casa marcada. Antes, mude para o subterrâneo. |
| Mina | Uma montanha rende 20 de ouro por estação, durante seis estações. |
| Túnel | Abre uma estrada através de uma casa de montanha. |
| Passo fortificado | Pavimenta uma passagem entre montanhas. Um Posto de Guarda ou uma Torre de Flechas por perto atrasa os inimigos. Um Farol de aviso alcança mais longe, e um Bastião atrasa mais. |
| Ponte levadiça | Clique em uma margem ao lado de 1–4 casas de água. Levante ou baixe a ponte na Visão geral do reino. Depois de quatro estações, conserte-a a partir da mesma margem. |

## Tipos de terreno

| Terreno | Dá para passar | Custo de Movimento | Relevo | Inimigos que aparecem |
|---------|----------|---------------|-------------|--------------|
| **Planície** | Sim | 1 | Plano | Rato gigante, Bandido, Harpia |
| **Floresta** | Sim | 2 | Um pouco elevado | Slime, Zumbi, Lobo atroz, Cultista sombrio, Aranha gigante, Sapador, Xamã goblin, Sabotador bandido, Vinculador de maldições |
| **Montanha** | Sim | 3 | Alto | Goblin, Esqueleto, Dragão, Bruto orc, Arqueiro goblin, Troll, Piqueiro, Porta-escudo, Besta de cerco, Necromante inimigo, Caçador espectral, Morcego vampiro |
| **Água** | Não | -- | Baixo | -- |
| **Cidade** | Sim | 1 | Plano | -- |
| **Estrada** | Sim | 1 | Plano | -- |
| **Pântano** | Sim | 3 | Um pouco afundado | Cuspidor de veneno, Limo físsil |
| **Deserto** | Sim | 2 | Um pouco elevado | Espectro da areia, Escorpião venenoso, Guardião de arenito |
| **Lama** | Sim | 2 | Um pouco afundado | -- |
| **Neve** | Sim | 1 | Um pouco elevado | Os mesmos da Planície |
| **Colinas** | Sim | 1 | Elevado | Os mesmos da Planície |
| **Terras áridas** | Sim | 2 | Um pouco elevado | Os mesmos do Deserto |
| **Prado florido** | Sim | 1 | Plano | Os mesmos da Planície |
| **Pradaria** | Sim | 1 | Plano | Os mesmos da Planície |

:::tip[Custo de Movimento]
Quanto menor, mais rápido. Uma estrada faz a casa custar 1, então ajuda mais em montanhas e pântanos (3).
:::

## Baús de tesouro

| Propriedade | Valor |
|----------|-------|
| Quantidade inicial | 250 em um mapa de 1000 × 1000, menos em um menor, no mínimo 10 |
| Ouro | 20 ~ 55 de ouro |
| Local | Áreas por onde dá para passar, fora das cidades |

Os heróis abrem um baú ao passar por cima dele. Com a pesquisa “Sentido para Tesouros”, recebem 50% mais ouro. Um baú aberto some depois de dois minutos de jogo, e você pode construir em cima dele.

## Especificações do mapa

| Propriedade | Valor |
|----------|-------|
| Tamanho padrão | 1000 × 1000 casas |
| Faixa ajustável | 250 ~ 1000 casas |

## Geração de mapas

Todo mapa do Modo Sandbox é aleatório:

- O castelo e a cidade dele ficam em um ponto aleatório da metade central do mapa. Algumas formas do terreno os põem em outro lugar
- As fortalezas inimigas ficam longe do castelo
- As montanhas são mais altas no meio da serra, e as colinas sobem na direção das montanhas ao lado
- Uma construção em uma encosta ou montanha nivela o chão embaixo dela

<!-- land-shapes:begin (written by tools/opening_docs.py; do not edit) -->
### Forma do terreno

| Forma do terreno | |
| --- | --- |
| Aleatório | Uma das oito formas do terreno é sorteada ao começar. |
| Terra aberta | Os inimigos podem vir de qualquer lado. |
| Ilha | O castelo fica numa ilha. Só se passa por três ou quatro pontes de terra. |
| Passo na montanha | Montanhas dividem o mapa e só um passo as atravessa. As invasões vêm só do outro lado. |
| Grande rio | Um rio divide o mapa. Só se atravessa em três vaus. |
| Vale | O castelo fica entre duas serras. O vale só é aberto nas duas pontas. |
| Costa | O mar fica atrás do castelo. Não dá para construir nele, e nenhum inimigo vem de lá. |
| Pântano | Quase todo o mapa é pântano e poças, e no pântano se anda devagar. Cinco estradas secas vão do castelo às bordas. |
| Deserto | Areia e rocha cobrem o mapa, e na areia se anda devagar. Floresta e grama só crescem nos oásis. |
<!-- land-shapes:end -->

## Leia também

- [Por que a obra parou?](../gameplay/buildings.md)
- [Como impedir novos ataques?](enemy-buildings.md)
- [Como criar um mapa jogável?](../development/editors.md)
- [Wayward Crown](../index.md)
