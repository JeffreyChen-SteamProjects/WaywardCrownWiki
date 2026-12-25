---
title: "Equipamentos e lojas"
description: "Quando a receita chega ao tesouro?"
---

## Quando a receita chega ao tesouro?

Os heróis pagam com o próprio ouro, e só a sua parte é sua. Ela fica no caixa da loja até um coletor de impostos levá-la ao castelo. Só então você pode gastá-la.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Construções](buildings.md)  ·  [Pesquisa e habilidades](../systems/research.md)  ·  [Eventos aleatórios](../systems/events.md)

</nav>

1. Selecione uma loja para ver o caixa dela. Passe o mouse sobre o ouro no topo da tela para ver quanto há em todos os caixas e quanto os coletores estão levando.

2. Para esvaziar uma loja primeiro, clique em **Coletar agora** no painel dela.

3. Na página Reino (K), *Ouro parado* lista onde há ouro preso. Clique em uma linha para ir até lá.

## O que os heróis compram

Os heróis compram sozinhos quando param a até 7 casas de um **Mercado** ou de uma **Ferraria**.

Em um Mercado, nesta ordem:

1. Tomam uma poção de cura, se estão feridos
2. Compram um Anel de proteção contra morte (Mercado Nv.3)
3. Completam 3 poções
4. Compram até 2 Poções de velocidade (Mercado Nv.2)

Em uma Ferraria, compram o próximo nível de arma e o próximo de armadura, se puderem pagar. É um nível por visita, até o nível da Ferraria.

O castelo, as guildas comuns e as estalagens não vendem nada.

:::note[Receita de Impostos]
Você recebe **20%** do ouro que os heróis gastam (equipamento, poções, estudo) e do que eles ganham (abates, baús). São 30% durante um Aumento de Impostos, e nada durante um Mercado Negro.
:::

## Sistema de equipamentos

Uma **Ferraria** vende armas e armaduras até o nível dela. Os heróis compram cada nível separadamente.

| Nível | ATQ da Arma | DEF da Armadura | Preço da Arma (ouro) | Preço da Armadura (ouro) |
|-------|------------|-----------------|---------------|-------------------|
| 1 | +3 | +2 | 100 | 100 |
| 2 | +6 | +4 | 200 | 200 |
| 3 | +9 | +6 | 300 | 300 |

## Consumíveis

| Item | Preço | Efeito | Um herói leva | Onde |
|------|-------|--------|---------------|------|
| **Poção de cura** | 100 de ouro | Recupera 40 PV | Até 3 | Mercado |
| **Erva** | Grátis | Recupera 20 PV | Até 3 | Ao lado das Casas da vila |
| **Poção de velocidade** | 200 de ouro | Mais rápido por 12 segundos | Até 2 | Mercado Nv.2 |
| **Anel de proteção contra morte** | 500 de ouro | Bloqueia um golpe letal | 1 | Mercado Nv.3 |

- Abaixo de 50% dos PV, um herói usa primeiro uma erva. Só toma uma poção quando não tem ervas.
- As ervas são plantadas pelos aldeões. Um herói colhe uma erva crescida ao passar por cima dela.
- Um herói sem ervas e sem poções desvia até 60 casas do caminho por uma erva. A caminho de comprar poções, ele colhe uma se ela não estiver mais longe que o mercado.
- Um herói em descanso que não tem poção e não pode pagar uma recebe uma da guilda, no máximo a cada 2 minutos.

## O ouro do reino

### Caixas

- Sua parte vai para o caixa da construção onde o ouro foi gasto. O imposto sobre o saque de um herói vai para o caixa da guilda dele. O Mercado também põe a própria renda no caixa dele.
- Um caixa guarda 600 de ouro. O que passar disso se perde. Se a construção cair, o ouro do caixa também se perde.
- Uma recompensa paga exatamente o que tem nela. O multiplicador de ouro e os traços dos heróis só mudam saques e baús.

### Coletores de impostos

- Um coletor vai até o caixa mais cheio com pelo menos 40 de ouro, pega até 400 e leva para o castelo.
- O castelo tem um coletor no nível 1, dois no nível 2 e três no nível 3. Cada um vai a um caixa diferente. O painel do castelo mostra onde eles estão.
- Os coletores fogem de monstros e nunca lutam. Dentro do castelo estão seguros.
- Se um morrer, o ouro que ele levava fica ali em um baú. Outro sai do castelo um minuto depois.
- Uma **Coletoria** custa 280 de ouro, e cada nova custa mais que a anterior. Ela tem um coletor próprio, que leva o ouro para lá, e o ouro é seu na hora. Um coletor perdido é substituído depois de 60 segundos.
- Os coletores que moram a até 40 casas de um caixa se revezam. Os caixas longe do castelo ficam para a Coletoria mais próxima, então construa uma por lá.

### Ajustes de impostos

- No painel de uma construção, desmarque **Coletar impostos aqui**, e os coletores não passam mais nela. O caixa então enche, e o resto se perde.
- **Coletar agora** manda para lá o próximo coletor livre, mesmo por pouco ouro.
- Na página Reino, defina quanto um caixa precisa ter para um coletor ir: 20, 40 ou 150 de ouro.
- Defina a que distância de um monstro os coletores, as caravanas e a equipe fogem: 9, 6 ou 4 casas. Se fogem cedo, você perde menos deles, mas entra menos ouro.
- A *Política fiscal* ajusta as duas coisas de uma vez. *Seguro*: só caixas cheios, e eles fogem cedo. *Estável*: as rondas normais. *Ávido*: caixas pequenos também, e eles fogem tarde.
- Os coletores deixam para depois um caixa com um monstro por perto.

### Entrepostos comerciais e caravanas

- Você precisa de um castelo de nível 2. Um Entreposto comercial precisa ficar a pelo menos 45 casas do castelo, em terreno a que se chega a pé. Você pode construir quantos quiser, cada um mais caro que o anterior.
- A caravana dele vai a pé até o castelo, descarrega e volta. Cada ida e volta põe no caixa do entreposto 0,6 de ouro por casa de distância. Um entreposto mais longe paga mais, mas a caravana fica mais tempo em perigo.
- As caravanas andam 2,5 casas por segundo, ou 5 em uma estrada.
- Uma caravana que vê um monstro corre para a ponta mais próxima da estrada e espera. Você é avisado de onde ela foi ferida.
- Uma caravana perdida é substituída depois de 80 segundos.

### Lojas

- Um herói vai à loja mais próxima que tenha algo novo para ele. Uma loja com um monstro a até 8 casas conta como 40 casas mais longe.
- Os heróis só pagam no balcão. Se a loja cair, lotar ou entrar em melhoria enquanto estão no caminho, eles não perdem nada.
- Uma Biblioteca ensina um estudo por nível. Cada herói compra cada estudo uma vez.
- O painel de uma loja mostra quanto os heróis gastaram ali, quem está a caminho e os últimos seis clientes. Também mostra o total de visitas, o trajeto médio e os ataques.

## Páginas e camadas do mapa

### Reino (K)

- Mostra o tesouro, a renda e os gastos, o ouro nos caixas e na estrada, as caravanas e as vendas de cada loja. **Ver detalhes** abre todos os números.
- *Requer atenção*: o castelo pode ser melhorado, nenhum coletor está na rua, uma caravana se perdeu, uma loja tem um monstro por perto, um caixa está cheio, ou os heróis querem algo que nenhuma construção vende.
- *Ouro parado*: o caixa mais cheio entre os que você mandou os coletores pularem, os caixas pequenos demais para valer a caminhada e a maior recompensa que ninguém aceitou em dois minutos.
- Clique em um nome para selecioná-lo e ir até lá.

### Registros (L)

- Os Registros listam todos os heróis, a equipe, as guildas, as obras e a renda. Dá para buscar e filtrar: heróis ociosos ou feridos, guildas com vaga, construções danificadas, caixas com ouro.
- Clique em uma linha para mostrá-la no mapa. Clique duas vezes para abrir os detalhes.
- Clique no título de uma coluna para ordenar por ela, de novo para inverter e uma terceira vez para voltar à ordem normal.

### Camadas do mapa (M)

- *Abastecimento* desenha um anel em volta de cada loja, estalagem, templo e biblioteca. Um monstro dentro dele afasta os clientes.
- *Ouro em trânsito* mostra o ouro de cada caixa, o trajeto dos coletores e as estradas das caravanas.
- *Obras* numera os trabalhos da equipe na ordem em que serão feitos.
- *Ameaças conhecidas* marca os covis que você achou. Uma linha até o castelo quer dizer que um ataque está se juntando ali.
- *Alcance dos feitiços* mostra onde você pode lançar feitiços reais.
- Verde está bem, âmbar pede uma olhada, vermelho é problema.

### Crônica (C)

- Ela guarda as instruções da missão: a história, como você vence ou perde e o que pode construir.
- Embaixo fica tudo o que aconteceu, do mais novo ao mais antigo, com a hora e um link para o lugar. Cabem 60 registros. Depois disso, sai o mais antigo dos menos importantes.
- Você pode mostrar um assunto só: ameaças, heróis, ouro, o castelo, conselhos, eventos do reino ou o registro de eventos.
- Nas configurações, você pode tirar dos avisos os conselhos e as notícias menores. Perdas e chefes continuam aparecendo.

### Resultados

- Quando a partida acaba, você vê por que venceu ou perdeu, os objetivos, seus heróis, o ouro, os abates, as construções e o tempo.
- Uma fase vencida pode ganhar três marcas: você cumpriu o objetivo, não perdeu mais de um herói em cada quatro e não perdeu nenhuma construção. O tempo não conta.
- **Salvar página de resumo** salva tudo como uma página da web na pasta `recaps`, ao lado das configurações. Clique no caminho para abri-la.

## Objetivos opcionais

Uma fase pode esconder até dois destes. Você não precisa deles para vencer. As três missões da Demo têm um, um e dois.

- **Comboio de suprimentos encalhado**: uma carroça quebrada cercada de monstros. Ela aguenta seis minutos depois que você a acha. Mate os monstros e leve um herói até lá, e o tesouro recebe 300 de ouro.
- **Esconderijo vigiado**: o guardião é duas vezes mais resistente que os outros do seu tipo. Uma recompensa “Matar” é posta nele por você. O baú de 400 de ouro fica para os heróis.
- **Tesouro sob um covil**: esse covil não manda ataques. Destrua-o, e sobra um baú de 500 de ouro.

Você só fica sabendo deles depois de ver o lugar. A partir daí, eles ficam em *Opcional*, na Crônica.

Nas fases da Demo, só slimes, ratos gigantes, goblins, arqueiros goblins, lobos atrozes, bandidos, brutos orcs e trolls andam pelo mapa. Os eventos aleatórios nunca trazem inimigos a mais nessas fases.

## Ícones e sons

- Um pequeno ícone aparece onde algo acontece: uma compra, uma coleta de impostos, um herói novo, um nível, um reparo, um baú aberto. Se ouro muda de mãos, ele mostra o valor, como `+120`.
- Uma bandeira dourada com um visto verde sobre um herói: ele aceitou a recompensa. Uma bandeira cinza com um xis vermelho: ele recusou.
- Um covil que prepara um ataque tem um anel vermelho e uma trompa no mapa, e uma moldura piscando no minimapa. A trompa, os tambores de guerra e os chefes são ouvidos de qualquer lugar.
- Os outros sons ficam mais baixos com a distância. Você sempre ouve quando alguém da sua gente cai.
- Selecione um herói, e o topo do painel mostra o que ele diz. Assim você sabe se está ferido, lutando, a caminho, descansando, precisando de algo ou livre.

## Chefes e monstros

- Enquanto há um chefe no mapa, a barra de status mostra a vida dele, a fase e quando começa a próxima, o escudo, os efeitos nele e os golpes que está preparando, com os segundos que faltam.
- O mapa mostra onde cada golpe desses vai cair, com os segundos.
- Os detalhes de um chefe listam os golpes de cada fase, a defesa, quanto menos tempo duram nele a lentidão e o silêncio, e quando a armadura quebra.
- Se um chefe chega fora da tela, uma mensagem avisa. Clique nela para ir até lá.
- Passe o mouse sobre a linha dos objetivos para ver cada um, obrigatório ou opcional, e quão perto você está de perder.
- Os detalhes de um monstro dizem se ele atira e a que distância, a velocidade e a visão dele, quanto dano causa a construções, o que os ataques fazem e o que cura os efeitos.
- Quanto melhor o equipamento de um herói hostil, mais forte ele bate em caravanas, coletores de impostos e trabalhadores.

## Preparar uma expedição

- Os detalhes de uma expedição dizem se o grupo está pronto, quantas habilidades de cura e de escudo ele aprendeu, e a quais lojas de poções e lugares de descanso consegue chegar. Clique em um nome para ir até lá.
- Os números se atualizam a cada poucos segundos, e na hora quando alguém entra, se recupera ou parte.

## Leia também

- [Por que a obra parou?](buildings.md)
- [Onde comprar uma pesquisa?](../systems/research.md)
- [Qual decisão pode esperar?](../systems/events.md)
- [Wayward Crown](../index.md)
