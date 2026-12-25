---
title: "Mapas e Terreno"
description: "Por que ninguém chega ao destino?"
---

## Por que ninguém chega ao destino?

1. Câmera: segure o botão direito do mouse e arraste para mover o mapa. Gire a roda do mouse para dar zoom.

2. Terreno escuro é inexplorado. Heróis afastam a névoa conforme caminham, e patrulheiros alcançam mais longe. Terrenos revelados permanecem no mapa, mas monstros só aparecem onde um herói consegue vê-los no momento.

3. Seu reino avistou um covil. Clique em Camadas (M) para alternar sobreposições no mapa: ameaças conhecidas, abastecimento, ouro em trânsito, obras da equipe e alcance de feitiços.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Construções](../gameplay/buildings.md)  ·  [Fortalezas Inimigas](enemy-buildings.md)  ·  [Editores de Mapas e Campanhas](../development/editors.md)

</nav>

## obras de terreno

Marque casas no mapa e os trabalhadores certos cuidam do resto. O ouro é cobrado ao marcar e devolvido integralmente se você cancelar antes de a obra começar.

Escolha uma obra e clique numa casa ou arraste pelo mapa.

| Nome | Função |
| --- | --- |
| Estrada | Aldeões pavimentam estrada de pedra em terreno aberto e sem construções. |
| Grama | Druidas convertem areia, neve, lama, prado florido ou floresta de volta em planície aberta. |
| Árvore | Druidas erguem árvores, transformando a casa em floresta que reduz o movimento e bloqueia a visão. |
| Plantas | Druidas semeiam flores silvestres e arbustos em terreno aberto. |
| Montanha | Anões erguem terreno aberto em montanhas lentas de atravessar. Casas de montanha adjacentes sobem mais alto juntas. |
| Escavar | Anões escavam rocha adjacente a um túnel ou a outra casa marcada. Alterne para o subterrâneo para marcar. |
| Mina | Extraia 20 de ouro por estação durante seis estações. |
| Túnel | Abra uma estrada por uma casa de montanha. |
| Passo fortificado | Pavimente a passagem. Postos e torres atrasam inimigos. Faróis ampliam o alcance e bastiões reforçam o efeito. |
| Ponte levadiça | Escolha a margem para cruzar 1–4 casas. Controle na visão geral e conserte na mesma margem após quatro estações. |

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
Números menores significam movimento mais rápido. Estrada e Cidade têm o menor custo de movimento (1), enquanto Montanha e Pântano têm o maior (3). Fazer bom uso das estradas pode melhorar significativamente a eficiência de deslocamento dos heróis.
:::

## Baús de Tesouro

| Propriedade | Valor |
|-------------|-------|
| Quantidade inicial | 250 num mapa de 1000 × 1000, proporcionalmente num menor, no mínimo 10 |
| Faixa de ouro | 20 ~ 55g |
| Localização | Áreas transitáveis fora das Cidades |

Os heróis coletam automaticamente os baús de tesouro ao passar por eles. Com a habilidade de pesquisa "Sentido para Tesouros", o ouro é aumentado em +50%. Um baú aberto fica onde estava, com a tampa jogada para trás, por dois minutos de jogo e depois some. Ele não impede a construção, e o edifício colocado sobre ele o remove.

## Especificações do Mapa

| Propriedade | Valor |
|-------------|-------|
| Tamanho padrão | 1000 x 1000 tiles |
| Faixa ajustável | 250 ~ 1000 tiles |

## Geração de Mapas

Os mapas do modo sandbox são feitos ao acaso a cada vez:

1. O terreno é distribuído
2. A terra recebe suas alturas: as montanhas sobem do sopé para o meio da cordilheira, as colinas sobem em direção às montanhas que cercam e as encostas são suavizadas, então as terras altas aparecem como encostas e não como degraus. Uma fase cujo mapa não traz alturas próprias (o tutorial, o reino da Demo, as expedições) as recebe do terreno do mesmo jeito. Um prédio erguido numa encosta ou numa montanha fica sobre chão nivelado na altura média da sua área.
3. O Castelo e a sua área de Cidade são postos em um ponto aleatório da metade central do mapa (as outras formas do terreno o colocam pela regra própria)
4. Baús de tesouro são espalhados pela região selvagem: 250 num mapa de 1000 × 1000 tiles, menos num mapa menor, na proporção da sua área, nunca menos de 10
5. As Fortalezas Inimigas são postas longe do Castelo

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
| Costa | O mar fica atrás do castelo. Nada se constrói nele e nenhum inimigo vem de lá. |
| Pântano | Quase todo o mapa é pântano e poças, e no pântano se anda devagar. Cinco estradas secas vão do castelo às bordas. |
| Deserto | Areia e rocha cobrem o mapa, e na areia se anda devagar. Floresta e grama só crescem nos oásis. |
<!-- land-shapes:end -->

## Leia também

- [Por que a obra parou?](../gameplay/buildings.md)
- [Como impedir novos ataques?](enemy-buildings.md)
- [Como criar um mapa jogável?](../development/editors.md)
- [Wayward Crown](../index.md)
