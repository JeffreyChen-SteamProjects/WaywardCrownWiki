---
title: "Construções"
description: "Por que a obra parou?"
---

## Por que a obra parou?

1. Construções posicionadas começam como canteiros de obras. A equipe da coroa termina uma por vez, com ajuda dos construtores. Selecione uma obra para priorizá-la ou cancelá-la.

2. Há obras na fila. A equipe executa um serviço por vez: abra a aba Reino (K) para definir a prioridade entre novas construções, reparos e melhorias, ou marque qualquer canteiro para construir primeiro.

3. Castelos podem ser melhorados. Cada nível exige uma cidade maior, heróis vivos e impostos trazidos para casa; selecione o castelo para ver o que ainda falta. Níveis mais altos adicionam coletores de impostos, e o Nível 2 desbloqueia o Entreposto comercial, o Caminho do Castelo e o reconhecimento real.

4. Seu castelo já pode escolher um caminho. Selecione-o para comparar cada caminho antes de fazer uma escolha permanente.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Equipamentos e Lojas](equipment.md)  ·  [Pesquisa e Habilidades](../systems/research.md)  ·  [Mapas e Terreno](../systems/maps.md)

</nav>

Câmera: segure o botão direito do mouse e arraste para mover o mapa. Gire a roda do mouse para dar zoom.

Escolha uma decoração para posicioná-la, ou arraste e solte para pintar estradas. Use Selecionar → Mover para reposicionar objetos colocados. R gira, Esc cancela, Delete remove a decoração selecionada e Ctrl+Z / Ctrl+Y desfazem ou refazem estilos de estrada sem apagar estradas novas. O editor de mapas compartilha essas ferramentas; decorações colocadas no editor não têm reembolso.

## Regras de Posicionamento de Construções

- Não podem ser colocadas sobre **água** nem em terreno inexplorado
- Devem deixar pelo menos 3 tiles entre sua borda e qualquer outra construção
- Não podem ser colocadas a menos de 14 tiles do **Castelo**
- Não podem se sobrepor a **baús de tesouro**, aventureiros, inimigos ou Fortalezas Inimigas
- Uma pré-visualização da planta é mostrada ao posicionar (azul = construível, vermelho = não construível)
- Um lugar recusado é riscado com o motivo ao lado; se falta ouro, diz o preço e quanto falta, e enquanto o jogo está ocupado a pré-visualização mostra *Verificando…* em vez de parecer construível. Ao arrastar uma estrada você vê quantas casas ela põe e a primeira em que não pode, com o motivo (inexplorado, água, já é estrada, terreno do castelo); ao arrastar uma muralha, cada trecho que o ouro alcança em ordem, o total e o primeiro que não pode subir
- *Ainda não liberado*, recolhido sob os botões de construção, lista cada construção que você ainda não pode posicionar, com para que serve e o que falta: mais tarde nesta fase, um caminho do castelo ainda possível, o de outro caminho, não nesta fase ou não nesta edição
- Os botões de construção são linhas curtas: a imagem, o nome e o preço de cada construção. Pare o ponteiro em cima de um para ver para que serve e o que faz, ou ligue *Detalhes* ao lado da busca para ver a função embaixo de cada nome; o jogo lembra a escolha

## Melhorias de Construções

Algumas construções podem ser melhoradas até **Nv.3**:

- **Mercado** — Aumenta a renda
- **Ferraria** — Oferece equipamentos de nível superior
- **Biblioteca** — Desbloqueia habilidades de pesquisa mais avançadas
- **Quartel**, **Torre do Mago**, **Abrigo do Patrulheiro**, **Posto de Guarda** (Nível 3), **Guilda dos Construtores** (Nível 2) — Cada nível libera as pesquisas seguintes da guilda
- **Estalagem** — Espaço para 3 / 4 / 5 hóspedes conforme o nível, que se curam ×1 / ×1,2 / ×1,5 mais rápido (o castelo e os edifícios de classe hospedam 3 no ritmo base)
- **Torre de Flechas** — Aumenta o poder de ataque
- **Templo**, **Armazém** — Efeito mais forte; **Guilda dos ladrões** — O Nv.2 desbloqueia a pesquisa Lâminas envenenadas (300g): o golpe de um ladrão envenena por 5 s, 1% do HP máximo por segundo, sem acumular; **Casa da vila** — Não pode ser melhorada; **Muralha** — até Nv.2

Cada nível adiciona 50% do HP base da construção. A melhoria mantém a proporção de vida da construção (com metade do HP antes, com metade depois), então não a repara. Uma construção melhorada também aparece diferente no mapa: cada nível acrescenta mais do que a construção é (o mercado ganha barracas e bandeirolas, a ferraria uma segunda chaminé e armaduras nos suportes, a biblioteca um globo e depois um telescópio), uma muralha melhorada recebe um adarve coberto e o castelo ganha torres e, no último nível, um grande salão.

:::note[Custo de construção]
Cada construção de um tipo que você já possui acrescenta 50% do preço base (a segunda custa 1,5×, a terceira 2×; exceto decorações), e depois os Armazéns aplicam seu desconto.
:::

## Dano e Reparo de Construções

- Construções recebem dano dos inimigos e são destruídas quando o HP chega a 0
- Construções danificadas exibem uma barra de saúde; abaixo de metade da saúde soltam fumaça escura pelo telhado, e abaixo de um quarto pegam fogo
- Os **Construtores** viajarão automaticamente até construções danificadas para repará-las
- Construções não se regeneram sozinhas
- **Obras**: um prédio que você coloca é uma obra até o trabalho terminar. Ele fica de pé desde que é pago e pode ser atacado, defendido e reparado, mas não atende ninguém, não recruta e não atira até ficar pronto. A equipe da coroa termina uma obra por vez (20 de vida por segundo para cada operário no local), a marcada *Construir isto primeiro* antes da mais antiga, e os construtores trabalham nas obras como em qualquer prédio danificado, indo primeiro a uma obra prioritária; ninguém trabalha com monstros por perto, e um construtor volta para casa quando um chega. Cancelar uma obra devolve 75% do preço; uma obra destruída antes de ficar pronta (por monstros ou por um evento) devolve metade do que você pagou. Estradas, decorações e prédios colocados por um mapa ficam prontos na hora, e os preços e a regra de um só entreposto contam as obras. A equipe é vista trabalhando: seus operários com o azul da coroa caminham do castelo até essa obra, martelam na sua frente e voltam para casa quando ela termina; a obra só avança depois que um deles chega, então uma obra distante espera a caminhada. Os operários descansam dentro do castelo enquanto não há trabalho. Um operário corre para casa diante de um monstro e nunca luta; um monstro ao lado dele pode matá-lo, e o castelo contrata outro um minuto depois, até a equipe voltar a estar completa. O painel do castelo tem uma linha para a equipe que diz onde cada operário está. O castelo mantém dois operários e mais um para cada nível seu acima do primeiro, e todos fazem um trabalho por vez, nesta ordem: a obra marcada primeiro; um prédio pronto abaixo de 30% de sua vida; a obra mais antiga; a melhoria em andamento mais antiga; qualquer prédio danificado, o pior primeiro. Uma melhoria também é trabalho: é paga na encomenda, o prédio continua servindo no nível atual e o nível sobe quando a equipe fez um trabalho igual à metade da vida base do prédio. Um operário repara 10 de vida por segundo e anda por uma estrada duas vezes mais rápido. A visão geral do reino define a ordem em que a equipe pega suas obras: novas construções primeiro (o usual), reparos primeiro ou melhorias primeiro; uma obra marcada como prioritária e uma construção muito danificada vêm antes de todo o resto. No mapa, uma obra traz uma barra âmbar que se enche conforme é construída, e uma construção em melhoria uma barra azul que se enche conforme os trabalhos avançam (acima da barra de vida quando também está danificada). Os construtores trabalham numa melhoria como num canteiro: ao lado da equipe, ou sem ela quando a equipe está ocupada em outro lugar. Construções e reparos exigem um trabalhador vivo que tenha chegado ao alcance de trabalho. Quem ainda caminha, foge, está no castelo ou não encontra caminho não gera progresso; uma obra inacessível espera. Construtores comuns reparam o castelo ao chegar ao alcance, e a equipe real também repara edifícios concluídos conforme sua política de obras. Os operários da equipe aparecem nos registros, na equipe (tecla U), depois dos construtores da guilda: clique duas vezes num deles para ver onde está e o que está fazendo.

:::caution[Segurança dos Residentes]
Quando uma construção é destruída, todos os aventureiros descansando em seu interior são imediatamente liberados no mapa. Certifique-se de ter Guardas e Torres de Flechas suficientes para proteger construções importantes.
:::

## Castelo

O Castelo é o núcleo do seu assentamento:

| Propriedade | Valor |
|-------------|-------|
| HP | 3000 |
| Raio de ocupação | 10 tiles |
| Alcance de visão | 30 tiles no início, depois 5 |
| Capacidade de hospedagem | 3 |

**Se o Castelo for destruído, o jogo acaba.**

## Níveis do castelo

O castelo tem nível. Ele define quantos coletores de impostos o castelo mantém e o que ele desbloqueia; não limita nem os heróis (cada guilda recruta até a sua própria capacidade) nem os níveis das construções (qualquer construção pode ser melhorada até o nível máximo do seu tipo):

| Nível | Coletores | Desbloqueia | Para alcançar |
|---|---|---|---|
| 1 Torre de Menagem | 1 | — | Início |
| 2 Castelo | 2 | O entreposto comercial, a escolha do caminho do castelo, o feitiço de reconhecimento | 1200 de ouro; 4 guildas e lojas de pé, 3 heróis vivos, 1500 de ouro em impostos trazidos para casa |
| 3 Palácio Real | 3 | O próximo passo do caminho | 3000 de ouro; 8 guildas e lojas de pé, um herói que tenha chegado ao nível 8, 1 fortaleza arrasada |

Selecione o castelo para ver os requisitos do próximo nível e quanto você já tem de cada um, e amplie-o com o botão quando forem cumpridos. Um nível nunca é perdido se construções caírem depois.

## Feitiços reais

A coroa tem dois feitiços próprios, pagos pelo tesouro, em um painel próprio de Feitiços reais (ele pode ser movido, destacado ou fechado como qualquer outro). Ative um e clique no mapa: um alvo que não serve é recusado com o motivo e não custa nada. Os heróis continuam decidindo por si; um feitiço não dá ordens a ninguém. Com o reconhecimento preparado, o mapa ilumina até onde ele alcança, e Q e W preparam os dois feitiços pelo teclado. Um reino que tomou um caminho do castelo tem também os feitiços próprios desse caminho, cada um liberado por um dos edifícios do caminho (a tabela dos caminhos os lista); E, R e T preparam do terceiro ao quinto do painel. Um feitiço lançado sobre todo o reino não precisa de alvo: seu botão, ou sua tecla, o lança na hora.

| Feitiço | Desbloqueado por | Alvo | Efeito | Custo | Pronto de novo após |
|---|---|---|---|---|---|
| Cura de emergência | Um templo pronto | Um ponto ao alcance: todos os heróis feridos a até 3 casas dele que o castelo consegue ver (não os que descansam em um edifício) | Cada um recupera na hora 60% da vida | 250 de ouro | 3 minutos |
| Reconhecimento | Um castelo de nível 2 | Terreno desconhecido a até 70 tiles do castelo ou 30 de uma torre de arqueiros | O terreno num raio de 8 tiles é revelado | 150 de ouro | 2 minutos |

Estalagens, poções e o templo continuam o jeito mais barato de curar, e uma recompensa de exploração o mais barato de mapear terreno sem pressa. A espera corre com a velocidade do jogo, para na pausa e fica no salvamento. O feitiço lançado aparece no mapa onde cai: uma coroa de luz sobre o herói curado, um farol e anéis de luz que se espalham sobre o terreno explorado. Todo feitiço é lançado sobre um ponto e age na área ao redor dele, que o mapa mostra sob o ponteiro enquanto o feitiço espera. Um feitiço é lançado a até 60 casas do castelo, ou onde a sua própria regra disser, e a até 40 casas de cada Torre Mágica Real concluída, uma construção que qualquer reino pode erguer desde o início (240 de ouro): o mapa ilumina esse alcance, e a área sob o ponteiro fica vermelha fora dele.

## Visão Geral das Construções

### Construções de Recrutamento

| Construção | Custo | HP | Classe Recrutada | Descrição |
|------------|-------|-----|------------------|-----------|
| **Quartel** | 150g | 900 | Guerreiro | Lutadores corpo a corpo na linha de frente — recomendado construir primeiro |
| **Torre do Mago** | 200g | 750 | Mago | Ataques mágicos à distância |
| **Abrigo do Patrulheiro** | 150g | 750 | Patrulheiro | Ataques com arco à distância, alto impulso de exploração |
| **Posto de Guarda** | 120g | 1050 | Guarda | Patrulha e protege construções |
| **Guilda dos Construtores** | 100g | 600 | Construtor | Repara construções danificadas |
| **Guilda dos ladrões** | 140g | 650 | Ladrão | Ladrões gananciosos e evasivos; pode ser melhorada até Nv.3 (220g → 340g) |

:::tip[Mecânicas de Recrutamento]
Cada construção de recrutamento pode abrigar até **3** aventureiros. Construa cópias adicionais da mesma construção para recrutar mais. Um substituto é recrutado cerca de 10 segundos depois que uma vaga é liberada. O painel de uma guilda diz quantos de seus heróis vivem ali e quando chega o próximo, ou que ela está cheia.
:::

### Construções Comerciais

| Construção | Custo | HP | Nível Máx | Custo de Melhoria | Descrição |
|------------|-------|-----|-----------|-------------------|-----------|
| **Mercado** | 300g | 600 | 3 | 400g → 600g | Paga 30g × seu nível a cada 72 segundos de tempo de jogo |
| **Ferraria** | 200g | 900 | 3 | 300g → 500g | Os aventureiros compram armas e armaduras aqui |
| **Biblioteca** | 250g | 750 | 3 | 400g → 600g | Pesquisa habilidades que aprimoram os aventureiros. Um herói cujo atributo principal não é inteligência ganha a mesma quantidade de inteligência a cada estudo |
| **Estalagem** | 120g | 600 | 3 | 200g → 350g | Fornece alojamento adicional |
| **Templo** | 220g | 750 | 3 | 300g → 450g | Cura aventureiros feridos próximos, mais a cada nível. Os heróis vêm fazer uma oferenda: 8o por uma bênção, um escudo de 15% da saúde por 120s |
| **Armazém** | 260g | 700 | 3 | 350g → 500g | Deixa novas construções 5% mais baratas por nível, até 30% |
| **Casa da vila** | 100g | 500 | 1 | — | Abriga aldeões; cada um mantém uma erva crescendo junto à sua casa e semeia outra quando um herói a colhe. O aldeão trabalha a terra com uma enxada para semear; a erva aparece como um broto até crescer, e só a erva crescida é colhida. Os heróis levam consigo as ervas que colhem, até 3, e mastigam uma quando estão feridos: ela recupera 20 PV, metade de uma poção. Uma vez por dia, ao anoitecer ou à noite (pelo relógio do jogo, mesmo quando o dia e a noite não são mostrados), um aldeão sem mais nada para fazer pode ir a uma Estalagem ou um Templo prontos a até 100 casas de onde mora, ficar uns 12 segundos na porta e deixar 3 de ouro no caixa, por uma cerveja na estalagem ou como oferenda no templo; os coletores levam esse ouro ao castelo como o de qualquer outro caixa. Os aldeões também abrem estradas: um de cada vez, ligam cada prédio que nenhuma estrada alcança, o mais perto de casa primeiro, às estradas junto ao castelo, até todo prédio ter a sua. |
| **Entreposto comercial** | 320g | 500 | 1 | — | Quantos quiser, cada um mais caro que o anterior, a pelo menos 45 casas do castelo: sua caravana vai ao castelo e volta, e cada viagem de ida e volta rende 0,6o por casa entre o entreposto e o castelo ao seu caixa. Ele precisa de um castelo de nível 2 |
| **Coletoria** | 280g | 650 | 1 | — | Mantém um coletor próprio: ele mora aqui e traz para cá o que arrecada. Se cair, outro assume o posto após 60s |

### Construções Defensivas

| Construção | Custo | HP | Nível Máx | Custo de Melhoria | Descrição |
|------------|-------|-----|-----------|-------------------|-----------|
| **Torre de Flechas** | 250g | 150 | 3 | 300g → 500g | Ataca automaticamente inimigos em um raio de 20 tiles, 2 a mais para cada nível acima do 1 (dano 16 + 8 × (Nv − 1)) |
| **Muralha** | 90g | 1400 | 2 | 140g | Trecho de muralha: barato e muito resistente. Trechos e portões ficam rentes em fileiras, e cada trecho custa o mesmo |
| **Portão** | 160g | 1000 | 2 | 220g | A passagem por uma muralha: a gente da coroa passa por ela, os monstros não. Um portão fica em um trecho reto de muralha, nunca em um canto. O povo da coroa o encontra de qualquer lugar: sai por ele mesmo que esteja do outro lado da vila, e contorna uma vila murada que esteja no caminho. |
| **Torre Mágica Real** | 240g | 700 | 1 | — | Leva os feitiços reais da coroa: podem ser lançados a até 40 casas dela, como a até 60 casas do castelo |
| **Taverna** | 160g | 600 | 1 | — | Os heróis passam aqui as horas de folga: 12o, e depois batem 25% mais forte por 60s |
| **Casa de banhos** | 140g | 500 | 1 | — | Os heróis passam aqui as horas de folga: 10o por 30% da saúde, e veneno, lentidão e fraqueza são lavados |
| **Arena** | 260g | 900 | 1 | — | Os heróis lutam aqui nas horas de folga: 25o por 30 de experiência e 1 de renome para o reino. Requer o castelo no nível 2 |
| **Instituto de Feitiços** | 320g | 700 | 3 | 480g → 720g | Aqui se pesquisam os feitiços. Um herói de nível 3 ou mais, de qualquer classe, vem aprender cada um para o qual tenha inteligência e ouro. No primeiro nível pesquisam-se dois feitiços, e mais um a cada nível seguinte. Requer o castelo no nível 2 |
| **Torre de geada** | 200g | 600 | 1 | — | Deixa lentos os monstros a até 8 casas por 8s, a cada 6s. Não fere nenhum |
| **Farol de aviso** | 150g | 500 | 1 | — | Enxerga a 30 casas. Uma bandeira de defesa ou de alerta a até 12 casas atrai mais os heróis. Não atira |
| **Altar de purificação** | 180g | 450 | 1 | — | Lava veneno, lentidão e fraqueza dos heróis a até 7 casas, a cada 8s. Não cura saúde |
| **Salão anão** | 320g | 900 | 1 | — | Anões vêm para cá. Sem nada pra fazer, descem numa masmorra que a coroa conhece, cavam um forte junto da escada, mobiliam e erguem forjas; descansar lá os cura. O que forjam é comprado aqui ou de qualquer anão. Requer o castelo no nível 2 |
| **Bosque druida** | 280g | 700 | 1 | — | Druidas vêm para cá. Sem nada pra fazer, plantam mudas, arbustos e flores no terreno aberto em volta do bosque; uma muda cresce até virar um carvalho jovem. Requer o castelo no nível 2 |

**Muralhas e portões**: Os trechos de muralha e os portões ficam rentes uns aos outros, a 9 casas de distância em qualquer dos eixos, de modo que uma fileira não deixa passagem; qualquer outro edifício mantém seu espaço, e cada trecho custa o mesmo por mais que existam. Com um na mão, arraste no mapa para estender uma fileira (um clique coloca um trecho; cada trecho vai para a grade de muralhas do reino, então ficam sempre alinhados e muralhas começadas separadamente se encontram); as silhuetas mostram a fileira unida como ficará, em vermelho além do que o tesouro alcança, com o preço da fileira, e a ferramenta continua na mão. A passagem de um portão, com três casas de largura atravessando sua muralha, é para a gente da coroa: os monstros procuram caminho como se fosse muralha e precisam derrubar um trecho para entrar. Um trecho é desenhado como muralha lisa conforme os lados em que está unido, com um pilar só onde a muralha termina, vira ou encontra outra, e um portão conforme a direção de sua muralha. Um trecho de muralha não atrai guarda; um portão atrai. Um portão pedido sobre um trecho de muralha de pé toma o lugar dele: o trecho é demolido como qualquer construção, com parte do preço de volta, e o portão sobe no mesmo lugar.

### Construções Decorativas

| Construção | Custo | HP | Descrição |
|------------|-------|-----|-----------|
| **Fonte** | 80g | 300 | Decoração |
| **Jardim** | 60g | 300 | Decoração |
| **Campanário** | 70g | 300 | Decoração |
| **Estrada** | 0g | — | Pintada no chão arrastando o mouse; custo de movimento 1, o mesmo da planície |

## Caminhos do castelo

O botão de melhoria do castelo abre o menu do castelo e pausa o jogo: o próximo nível com seu preço e o que traz, cada requisito com uma imagem e se o reino o cumpre, e no nível 2 o caminho (no nível 3 sua especialidade) com uma imagem em cada opção. Escolher uma mostra o que ela faz; **Melhorar** sobe o castelo e toma a opção, **Cancelar** não muda nada, e o jogo segue nos dois casos. O castelo não sobe sem a sua escolha: a melhoria espera até que uma seja escolhida. Com o castelo no nível 2, selecione-o para escolher o caminho do reino. A escolha é para sempre: o primeiro clique em um caminho pergunta de novo, o segundo o escolhe, e um caminho nunca é trocado por outro. Um caminho muda o que os heróis valorizam e quanto as coisas custam, desbloqueia edifícios, heróis, habilidades e pesquisas próprios e dá mais um passo com o castelo no nível 3. Aí o caminho escolhe também uma especialidade, uma das poucas que oferece e para sempre, com os mesmos dois cliques: cada uma dá algo e tem seu preço, e as linhas abaixo dizem as duas coisas. **Comparar caminhos…** no painel do castelo abre uma janela com todos os caminhos lado a lado: o edifício com custo e vida, o que os heróis fazem diferente, o preço, o passo no nível 3 e se pode ser escolhido agora; olhar não custa nada, e escolher um caminho ali são os mesmos dois cliques. A janela continua aberta enquanto o jogo segue, seja o que for selecionado, e pode ser ampliada ou maximizada. Um cartão lista também as habilidades dos heróis do caminho (grátis, com o nível, a espera entre usos e o que cada uma faz), os prédios onde os heróis gastam o próprio ouro, e suas pesquisas e magias reais com o preço para o tesouro e o que cada uma faz.

Os edifícios de um caminho só são construídos nesse caminho, quantos o tesouro pagar: como qualquer outro edifício, cada um custa metade do preço base a mais para cada edifício do mesmo tipo que já está de pé; a lista de construção de uma fase não os esconde. Um guarda invocado não é herói: não ocupa vaga de recrutamento, não abre baús e suas vítimas não pagam ninguém; ele vira pó quando seu tempo acaba, seu Ossuário (ou o Necromante que o ergueu) cai ou o tesouro não pode pagar. O sabujo de um Guardião das Feras é seu companheiro e também não é herói: não custa nada ao tesouro e fica enquanto seu guardião viver, que chama outro algum tempo depois que um cai. Um tesouro que não pode pagar a próxima manutenção dos guardas avisa um pagamento antes, na crônica e na visão geral do reino.

<!-- castle-paths-content:begin (written by tools/path_docs.py from the game's data; do not edit) -->
- **Guardião** — Uma muralha vale mais que bravata. O Bastião vende poções mais baratas e protege defensores próximos. Heróis ficam mais perto da cidade e preferem recompensas de defesa. *Heróis*: Exploram 20% mais perto de casa e valorizam recompensas de defesa 30% a mais. *Preço*: Expedições demoram mais para se reunir, e recompensas distantes exigem mais ouro. *Com o castelo no nível 3*: O castelo e as torres de flechas sofrem 25% menos dano. *Especialidades (uma, com o castelo no nível 3)*: **Misericórdia** — Dá: Cura das estalagens e do templo +30% · Recuperação dos heróis ao descansar +25%. Preço: Preços das lojas +15%. **Linha de defesa** — Dá: Dano sofrido pelo castelo -25% → -40% · Dano sofrido por torres de flechas -25% → -40% · Prioridade em recompensas de defesa +30% → +60%. Preço: Alcance de exploração dos heróis -20% → -35% · Valor das recompensas de caça -20%.
- **Ermos** — Muralhas criam joelhos fracos. Erguido no mato, o Acampamento selvagem vende poções e oferece descanso em campo. Heróis vagam mais longe e preferem recompensas de exploração. *Heróis*: Exploram 25% mais longe e valorizam recompensas de exploração 30% a mais. *Preço*: Estalagens e templos da cidade curam mais devagar, e as lojas custam 10% a mais. *Com o castelo no nível 3*: Heróis vagam 50% mais longe do castelo. *Especialidades (uma, com o castelo no nível 3)*: **Trilhas distantes** — Dá: Alcance de exploração dos heróis +50% → +90% · Prioridade em recompensas de exploração +30% → +60%. Preço: Cura das estalagens e do templo -30% → -45%. **Fogo do acampamento** — Dá: Recuperação dos heróis ao descansar +25% · Preços das lojas +10% → 0%. Preço: Alcance de exploração dos heróis +50% → +25%. **A Matilha** — Dá: Vida do companheiro +40%. Preço: Espera para invocar outro companheiro +50%.
- **Morto-vivo** — Os vivos pechincham; os mortos batem o ponto. O Ossuário mantém até três guardas esqueletos que patrulham e lutam por perto durante um tempo. *Heróis*: Inalterados. Guardas esqueletos não são heróis: sem soldo, sem recompensas, sem vaga em guilda. *Preço*: Cada guarda cobra manutenção do tesouro e vira pó se não for pago; heróis vivos se recuperam mais devagar ao descansar. *Com o castelo no nível 3*: Até 5 guardas, cada um durando 50% mais. *Especialidades (uma, com o castelo no nível 3)*: **A Hoste** — Dá: Guardas por ossuário 5 → 7. Preço: Recuperação dos heróis ao descansar -25% → -40%. **A longa vigília** — Dá: Duração dos guardas invocados +50% → +150%. Preço: Parcela de impostos do tesouro -10%.
- **Ordem** — A virtude é um livro-caixa fechado. A parcela de impostos do tesouro sobe 15%, o Posto de Pedágio cobra taxas das construções vizinhas, e Marechais e Guardas das Estradas mantêm a paz. *Heróis*: Valorizam recompensas de defesa 20% a mais e de exploração 20% a menos. *Preço*: Os heróis dão menos valor a recompensas de exploração. *Com o castelo no nível 3*: A parcela de impostos do tesouro sobe para +25%. *Especialidades (uma, com o castelo no nível 3)*: **O Livro-Razão** — Dá: Parcela de impostos do tesouro +25% → +40%. Preço: Preços das lojas +10%. **A Ronda** — Dá: Prioridade em recompensas de defesa +20% → +50% · Dano sofrido pelo castelo -15% · Dano sofrido por torres de flechas -15%. Preço: Prioridade em recompensas de exploração -20% → -40%.
- **Bravura** — O sangue compra o que nenhuma prece comprou. Heróis preferem recompensas de caça, expedições se reúnem mais rápido, heróis pagam para treinar no Salão de Guerra nas folgas e a Intendência vende poções. *Heróis*: Valorizam recompensas de caça 30% a mais; expedições esperam 25% menos tempo para se reunir. *Preço*: A parcela de impostos do tesouro cai 10%. *Com o castelo no nível 3*: Heróis valorizam recompensas de caça 50% a mais. *Especialidades (uma, com o castelo no nível 3)*: **Glória** — Dá: Valor das recompensas de caça +50% → +80% · Custo de recompensas distantes -20%. Preço: Parcela de impostos do tesouro -10% → -20%. **A Vanguarda** — Dá: Tempo de espera de reunião da expedição -25% → -50% · Recuperação dos heróis ao descansar +20%. Preço: Prioridade em recompensas de defesa -20%.
- **Arcano** — Por que sangrar quando o relâmpago obedece? Feitiços reais recarregam 25% mais rápido, o Pináculo fulmina monstros próximos, e Lâminas Arcanas e Adeptos combatem com luz. *Heróis*: Inalterados. *Preço*: O castelo e as torres de flechas sofrem 15% mais dano. *Com o castelo no nível 3*: Feitiços reais recarregam 40% mais rápido. *Especialidades (uma, com o castelo no nível 3)*: **O Conclave** — Dá: Recarga dos feitiços reais -40% → -55%. Preço: Parcela de impostos do tesouro -10%. **As Proteções** — Dá: Dano sofrido pelo castelo +15% → -5% · Dano sofrido por torres de flechas +15% → -5%. Preço: Recarga dos feitiços reais -40% → -30%.
- **Comércio** — A moeda corre mais depressa que o aço. Caravanas rendem 25% a mais por viagem, lojas custam 10% menos, e Contratos de Frete no Depósito elevam ainda mais o lucro. Escoltas e Caravaneiros seguram as estradas. *Heróis*: Inalterados. *Preço*: Recompensas distantes exigem mais ouro. *Com o castelo no nível 3*: Caravanas pagam 50% a mais por viagem de ida e volta. *Especialidades (uma, com o castelo no nível 3)*: **As Caravanas** — Dá: Rendimento de ida e volta da caravana +50% → +80%. Preço: Preços das lojas -10% → 0%. **O Bazar** — Dá: Preços das lojas -10% → -20% · Parcela de impostos do tesouro +10%. Preço: Rendimento de ida e volta da caravana +50% → +30%.
- **Tirania** — O medo custa menos que o consentimento. A parcela de impostos do tesouro sobe 25%, o Escritório de Tributos saqueia caixas próximos sem coletor, e Inquisidores e Executores mantêm a cidade calada. *Heróis*: Inalterados. *Preço*: Heróis se recuperam 15% mais devagar ao descansar, e as lojas custam 10% a mais. Éditos e caixas confiscados geram rancor: force um herói demais e ele abandona o reino. *Com o castelo no nível 3*: A parcela de impostos do tesouro sobe para +40%. *Especialidades (uma, com o castelo no nível 3)*: **Extorsão** — Dá: Parcela de impostos do tesouro +40% → +60%. Preço: Recuperação dos heróis ao descansar -15% → -30%. **Mão de Ferro** — Dá: Prioridade em recompensas de defesa +30% · Dano sofrido pelo castelo -15% · Dano sofrido por torres de flechas -15%. Preço: Parcela de impostos do tesouro +40% → +30%.

O conteúdo próprio de um caminho: seus edifícios só existem nesse caminho, cada um recruta uma classe de herói própria com uma habilidade ativa, e sua pesquisa é comprada nesses edifícios. Cada herói de um caminho lança sua habilidade desde o nível 1: com metade da força até o nível 3, três quartos a partir do nível 4 e força total a partir do nível 7.

| Caminho | Seus edifícios | Suas habilidades | Sua pesquisa | Feitiços reais |
|---|---|---|---|---|
| **Guardião** | Bastião: 380 de ouro, 1400 PV. Vende poções por 80% do preço padrão. Heróis defendendo a cidade a até 10 casas sofrem apenas 80% de dano. · Recruta Cavaleiro do Escudo (máx 3)<br>Santuário: 320 de ouro, 800 PV. Cura heróis feridos a até 9 casas em 8% da vida a cada 10s · Recruta Hospitalário (máx 3) | Cavaleiro do Escudo — Escudo do Juramento, Juramento do Substituto, Ao Resgate<br>Hospitalário — Prece Curativa | Escudos-torre — Cavaleiro do Escudo: +4 de DEF.<br>Golpe de escudo — Cavaleiro do Escudo: +3 ATQ.<br>Trama protetora — Cavaleiro do Escudo: Escudo do Juramento +20% (limite de 50% dos PV do conjurador); mesma duração, sem acumular.<br>Treino de Baluarte — A aura protetora do Bastião alcança 5 casas a mais.<br>Cirurgia de Campanha — Santuário e Prece Curativa curam 50% a mais.<br>Juramento do curador — Hospitalário: +3 de DEF.<br>Disciplina curativa — Hospitalário: habilidades de cura pessoal +20%; cura coletiva inalterada.<br>Armadura do curador — Hospitalário: +2 DEF. | Mão da Misericórdia (400 de ouro) [Santuário] — Ative e clique em terreno que você já viu: cada herói ferido a até 5 tiles recupera 35% da vida.<br>Guarda Protetora (350 de ouro) [Bastião] — Selecione e clique em terreno explorado: por 30 segundos, heróis a até 5 casas sofrem 40% menos dano. |
| **Ermos** | Acampamento selvagem: 260 de ouro, 600 PV. Vende poções e permite que heróis descansem fora da cidade. · Recruta Batedor (máx 3)<br>Abrigo das Feras: 280 de ouro, 700 PV. Recruta Guardião das Feras (máx 3) | Batedor — Marca do Caçador<br>Guardião das Feras — Ataque do Falcão, Rastreio de Trilha, Companheiro Animal, Cobertura do Companheiro, Socorro Herbal | Voo certeiro — Batedor: +4 de ATQ.<br>Saber das Trilhas — Heróis exploram 15% mais longe do castelo.<br>Remédios de Ervas — Estalagens e o Templo voltam a curar na velocidade normal.<br>Peles de fera — Guardião das Feras: +3 de DEF.<br>Treino da matilha — Cães, ursos e falcões vivos do Guardião das Feras ganham +2 ATQ enquanto seu mestre viver. Sem invocações extras nem mudança de manutenção.<br>Guarda das feras — Guardião das Feras: +3 DEF. | Olho da Floresta (200 de ouro) [Acampamento selvagem] — Selecione e clique a até 100 casas do castelo ou 60 casas de um acampamento selvagem: revela 10 casas e mantém visão clara por 80 segundos, monstros inclusos.<br>Barreira de Espinhos (300 de ouro) [Abrigo das Feras] — Selecione e clique em terreno explorado: por 40 segundos, monstros a até 5 casas se movem pela metade da velocidade. |
| **Morto-vivo** | Ossuário: 350 de ouro, 900 PV. Ergue um guarda esqueleto a cada 60s (máx. 3). Manutenção: 6o por guarda a cada 20s. · Recruta Cavaleiro Sepulcral (máx 3)<br>Cripta: 300 de ouro, 750 PV. Recruta Necromante (máx 3) | Cavaleiro Sepulcral — Armadura de Ossos<br>Necromante — Selo do Definhamento, Guarda de Ossos, Dívida da Alma | Couraça imorredoura — Cavaleiro Sepulcral: +4 de DEF.<br>Pacto Sepulcral — A manutenção de guardas invocados cai pela metade.<br>Vínculo de Medula — Cada Ossuário sustenta 1 guarda adicional.<br>Tomos proibidos — Necromante: +5 de ATQ. | Chamado dos Mortos (300 de ouro) [Ossuário] — Selecione e clique no seu Ossuário: ergue 2 guardas extras acima do limite normal por 120 segundos. A manutenção normal continua valendo. Escolha um ponto: afeta todos a até 3 casas.<br>Véu do Além (300 de ouro) [Cripta] — Selecione e clique em terreno explorado: cada herói e guarda invocado a até 5 casas ganha um escudo de 30% dos seus PV máximos por 24 segundos.<br>Pacto de Morte (150 de ouro) [Cripta] — Selecione e clique em um herói visível: por 120 segundos, um golpe fatal o deixa de pé com 30% de PV, uma vez. Aciona uma cobrança extra de 300 de ouro do tesouro; se a coroa não puder pagar, ele cai. Escolha um ponto: afeta todos a até 3 casas. |
| **Ordem** | Chefatura: 320 de ouro, 950 PV. Recruta Marechal (máx 3)<br>Posto de Pedágio: 260 de ouro, 600 PV. Cobra um pedágio de 3o por cada construção a até 14 casas e deposita no caixa a cada 60s. · Coletores de impostos depositam os tributos recolhidos aqui, sem precisar carregá-los de volta ao castelo. · Recruta Guarda das Estradas (máx 3) | Marechal — Bloqueio, Ordem de Formar, Ronda de Alarme<br>Guarda das Estradas — Guarda do Comboio | Registros Fiscais — Os caixas das construções comportam 50% mais ouro.<br>Patrulhas das Estradas — Coletores de impostos carregam 50% mais ouro por viagem.<br>Ordens permanentes — Marechal: +3 de ATQ.<br>Treino de besta — Guarda das Estradas: +4 de ATQ. | Selo Protetor (300 de ouro) [Chefatura] — Selecione e clique em uma de suas construções: por 40 segundos, ela sofre 60% menos dano de ataques de monstros. Escolha um ponto: afeta todos a até 3 casas.<br>Rede de Vigia (250 de ouro) [Posto de Pedágio] — Selecione e clique a até 80 casas do castelo ou 40 casas de um posto de pedágio: revela e vigia 8 casas por 60 segundos, enquanto monstros a até 5 casas sofrem 25% mais dano. |
| **Bravura** | Salão de Guerra: 340 de ouro, 1000 PV. Heróis podem treinar aqui nas horas de folga: 20o por 40 EXP. · Recruta Juramentado (máx 3)<br>Intendência: 280 de ouro, 700 PV. Vende poções · Vende suprimentos de assalto por 60o: os próximos 20 golpes de um herói no muro de uma fortaleza batem 2 vezes mais forte · Recruta Porta-estandarte (máx 3) | Juramentado — Golpe Fendente, Assalto às Muralhas, Frenesi de Sangue<br>Porta-estandarte — Rugido Inabalável | Treinos de Guerra — Heróis ganham 20% mais EXP por abates.<br>Salão de Troféus — Abates rendem 15% mais ouro.<br>Juramento de sangue — Juramentado: +5 de ATQ.<br>Guarda do estandarte — Porta-estandarte: +3 de DEF.<br>Provisão de cerco — Porta-estandartes abastecidos: +25% de dano contra muralhas de fortalezas; cada golpe ainda consome 1 suprimento de assalto. | Bênção do Senhor da Guerra (350 de ouro) [Salão de Guerra] — Selecione e clique em terreno explorado: por 30 segundos, heróis a até 5 casas causam 30% mais dano.<br>Marca de Cerco (300 de ouro) [Intendência] — Selecione e clique em uma fortaleza inimiga descoberta: por 40 segundos, heróis causam 50% mais dano contra ela. Escolha um ponto: afeta todos a até 3 casas. |
| **Arcano** | Academia: 360 de ouro, 850 PV. Recruta Lâmina Arcana (máx 3)<br>Pináculo: 300 de ouro, 650 PV. Atinge a cada 8s o monstro mais próximo a até 9 casas por 14 · Conduz o Selo do Trovão quando conectado (a até 45 casas do castelo ou de um pináculo conectado). Cada pináculo conectado além do primeiro aumenta o custo do selo em 15%. · Recruta Adepto (máx 3) | Lâmina Arcana — Luz Dilacerante, Passo de Fase, Réplica Rúnica<br>Adepto — Guarda Rúnica | Sintonia Telúrica — Feitiços reais custam 20% menos ouro.<br>Vínculo Rúnico — As habilidades ativas dos heróis ficam prontas 15% mais rápido.<br>Gume rúnico — Lâmina Arcana: +4 de ATQ.<br>Cristal de foco — Adepto: +5 de ATQ. | Carta Estelar (300 de ouro) [Academia] — Selecione e clique em qualquer ponto do mapa, explorado ou não: revela todo o terreno a até 12 casas.<br>Selo do Trovão (350 de ouro) [Pináculo] — Selecione e clique em terreno explorado a até 30 casas de um Pináculo: cada monstro a até 3 casas perde 30% dos PV máximos (10% em chefes nomeados), até o limite de 200. Nunca desfere golpe fatal; o aço termina o serviço.<br>Véu Arcano (200 de ouro) [Academia] — Selecione e clique em um herói visível: concede um escudo equivalente a 50% dos seus PV máximos por 30 segundos. Escolha um ponto: afeta todos a até 3 casas. |
| **Comércio** | Guilda Mercantil: 360 de ouro, 900 PV. Recruta Escolta (máx 3)<br>Depósito: 280 de ouro, 750 PV. Pesquisa Contratos de Frete: aumenta em 20% o rendimento de cada viagem de caravana. · Caravanas descarregam aqui se ficar mais perto do Entreposto comercial delas do que o castelo, pagando neste caixa por casa percorrida. · Vende poções · Recruta Caravaneiro (máx 3) | Escolta — Guarda da Carga, Marcha Forçada, Serviço de Escolta<br>Caravaneiro — Marca de Rota | Cartas de Comércio — Viagens de ida e volta de caravanas pagam 20% mais ouro.<br>Compras em Atacado — Construções custam 10% menos ouro.<br>Aço contratado — Escolta: +3 de DEF.<br>Calejado pela estrada — Caravaneiro: +3 de DEF.<br>Contratos de Frete — Viagens de ida e volta de caravanas pagam mais 20% de ouro. | Pacto Dourado (200 de ouro) [Guilda Mercantil] — Lançamento instantâneo, sem alvo: por 60 segundos, seus coletores de impostos, caravanas e a equipe da coroa sofrem 75% menos dano de ataques de monstros.<br>Transferência Urgente (150 de ouro) [Depósito] — Lançamento instantâneo, sem alvo: cada coletor de impostos na estrada teleporta o ouro carregado direto para o tesouro e retoma a rota. O preço é o mesmo, por mais magra que esteja a bolsa. |
| **Tirania** | Tribunal: 360 de ouro, 1000 PV. Recruta Inquisidor (máx 3)<br>Escritório de Tributos: 300 de ouro, 800 PV. Confisca os caixas de construções a até 12 casas a cada 60s, enviando 85% direto para o tesouro. · Recruta Executor (máx 3) | Inquisidor — Marca do Pavor, Juramento de Ferro<br>Executor — Veredito das Correntes | Tributo de Ferro — O Escritório de Tributos retém 100% de cada moeda confiscada.<br>Reinado do Medo — O castelo e as torres de flechas sofrem 15% menos dano.<br>Édito de zelo — Inquisidor: +4 de ATQ.<br>Cota pesada — Executor: +4 de DEF. | Édito do Tirano (300 de ouro) [Tribunal] — Lançamento instantâneo, sem alvo: por 40 segundos, o castelo e todas as construções sofrem 40% menos dano de monstros. Heróis descansando curam a apenas 50% do ritmo; sob o édito, ninguém descansa.<br>Leva de Guerra (100 de ouro) [Escritório de Tributos] — Lançamento instantâneo, sem alvo: confisca cada moeda dos caixas de suas construções direto para o tesouro. Pelos 120 segundos seguintes, a parcela da coroa nos gastos e saques dos heróis cai para 50% do normal.<br>Marca do Silêncio (250 de ouro) [Tribunal] — Selecione e clique em terreno explorado: por 30 segundos, monstros a até 2 casas causam 50% menos dano e chefes nomeados não podem usar habilidades (chefes se livram da marca mais cedo). |
<!-- castle-paths-content:end -->

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embelezar a cidade

Dezesseis decorações custam 10, 25 ou 50 de ouro cada, a preço fixo. Oito estilos de estrada são gratuitos. Mover, girar e recolorir não custa nada; remover devolve metade do preço pago, arredondado para baixo por item.

Apenas cosmético: sem serviços, colisão, renda ou bônus de combate. Mover e girar é grátis. Mesmo assim, cada decoração enxerga um pouco ao redor, conforme o tamanho (3 casas a pequena, 4 a média, 5 a grande): os monstros ali aparecem no mapa e a névoa some como em volta de um edifício. Na lista, o preço fica ao lado de cada nome.

Fontes, jardins e campanários aparecem com ícone e preço em Embelezamento da cidade → Decorações. Selecioná-los usa a colocação normal de edifícios e preserva efeitos, preço e regras de desbloqueio. A estrada padrão fica em Estradas gratuitas.

Escolha uma decoração para posicioná-la, ou arraste e solte para pintar estradas. Use Selecionar → Mover para reposicionar objetos colocados. R gira, Esc cancela, Delete remove a decoração selecionada e Ctrl+Z / Ctrl+Y desfazem ou refazem estilos de estrada sem apagar estradas novas. O editor de mapas compartilha essas ferramentas; decorações colocadas no editor não têm reembolso.

Estilos gratuitos de estrada mantêm a velocidade padrão. Arraste e solte para pintar; limpar o estilo preserva a estrada. O piso acompanha declives e relevos do terreno.

O losango verde indica uma entrada ligada ao castelo por estrada. O amarelo indica acesso a pé. Um trecho contínuo fica verde se levar ao castelo.

↺ Últimos 6 tipos construídos · ★ 6 tipos mais solicitados nesta partida

| Decorações | Ouro |
| --- | --- |
| Gazebo (2×2) | 25 |
| Pavilhão de observação (3×3) | 50 |
| Monumento (2×2) | 25 |
| Bandeira da guilda (1×1) | 10 |
| Quiosque de avisos (2×2) | 25 |
| Bancos (2×1) | 25 |
| Pérgola (2×2) | 25 |
| Canteiro com sebes (2×2) | 25 |
| Poço ornamental (1×1) | 10 |
| Pequeno santuário (1×1) | 10 |
| Arco festivo (3×1) | 50 |
| Vasos (1×1) | 10 |
| Carroça de colheita (2×1) | 25 |
| Esfera armilar de latão (2×2) | 25 |
| Placa com lampião (1×1) | 10 |
| Pombal do pátio (1×1) | 10 |

Estradas gratuitas: Terra batida, Cascalho, Pedras arredondadas, Lajes, Tijolos vermelhos, Piso claro, Pedras com grama, Passarela de madeira.
<!-- town-beautification:end -->

**Alquimista · Guilda de alquimia** — 230 Ouro, HP 750, Lv.2 → 320, Lv.3 → 480. Alcance de 8 casas. Prioriza remover somente veneno dos aliados. Veneno em raio 2, até 8 inimigos por 5s a 4 PV/s. Até 6 frascos, 30 de ouro cada no mercado ou guilda. Veneno em chefes tem limite; sem estoque ainda lança agulhas.

## Leia também

- [Quando a receita chega ao tesouro?](equipment.md)
- [Onde comprar uma pesquisa?](../systems/research.md)
- [Por que ninguém chega ao destino?](../systems/maps.md)
- [Wayward Crown](../index.md)
