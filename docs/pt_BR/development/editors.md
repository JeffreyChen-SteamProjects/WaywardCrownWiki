---
title: "Editores de Mapas e Campanhas"
description: "Como criar um mapa jogável?"
---

## Como criar um mapa jogável?

1. Escolha uma obra e clique numa casa ou arraste pelo mapa.

2. Escolha uma decoração para posicioná-la, ou arraste e solte para pintar estradas. Use Selecionar → Mover para reposicionar objetos colocados. R gira, Esc cancela, Delete remove a decoração selecionada e Ctrl+Z / Ctrl+Y desfazem ou refazem estilos de estrada sem apagar estradas novas. O editor de mapas compartilha essas ferramentas; decorações colocadas no editor não têm reembolso.

3. Câmera: segure o botão direito do mouse e arraste para mover o mapa. Gire a roda do mouse para dar zoom.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Mapas e Terreno](../systems/maps.md)  ·  [Tutorial do criador](creator-tutorial.md)  ·  [Desenvolvimento de Plugins](plugins.md)

</nav>

## Editor de Mapas

O botão **Editor de Mapas**, no topo de **Criador e Workshop Steam** (menu principal), abre o editor em um mapa novo; os botões ao lado abrem "Mapas e Campanhas" e o "Gerenciador de Plugins", e o espaço de trabalho funciona sem a Steam. Os mapas salvos são listados, jogados, editados, importados e exportados na aba **Mapas** do gerenciador de mapas, que o botão **Campanhas** do menu principal abre.


Mapas independentes e campanhas compartilham objetivos, derrotas, gatilhos e até três planos de vitória com quatro condições cada. Salvar e reabrir preserva as regras; desfazer mantém os IDs protegidos. Alvos ausentes e dependências cíclicas de ondas impedem a sobrescrita.

### Funcionalidades

- **Pintura de Terreno** — Selecione um tipo de terreno e pinte-o no mapa com um pincel (tamanho 1 – 20), ou preencha uma região inteira
- **Construções e unidades** — Posicione construções do jogador, heróis da coroa, Fortalezas Inimigas, monstros e baús de tesouro, mova o Castelo ou apague. O editor só pede terreno livre: o que um reino precisaria antes de um nível de castelo, de um caminho do castelo ou da liberação de uma fase é colocado livremente. A estrada é um dos terrenos, não uma construção
- **Aleatorizar** — Gere um mapa aleatório como ponto de partida
- **Desfazer / Refazer** — Até 30 passos (Ctrl+Z / Ctrl+Y); os botões ficam cinza quando não há nada para desfazer ou refazer, e escolher outro tamanho de mapa começa um mapa em branco, com o antigo a um Desfazer de distância
- **Teclas e avisos** — E escolhe Apagar, F liga ou desliga Preencher, [ e ] diminuem e aumentam o pincel, e Ctrl+S salva; a dica de cada botão de pincel diz o que ele faz. Elas podem ser trocadas em Configurações > Teclas, num grupo próprio; as teclas do jogo são verificadas à parte, então uma tecla pode ser um feitiço na partida e um pincel no editor. Uma colocação recusada diz o motivo na linha de status, um baú ou um monstro vai um por casa, por mais longo que seja o arrasto, e Apagar alcança até onde o pincel pinta (tamanho 1 é uma casa). Salvar avisa na linha de status, e **Testar** salva o mapa antes.
- **Configurações do Mapa** — Tamanho (100 – 1000 tiles por lado), nome, autor e outros detalhes, ouro inicial e uma condição de vitória
- **Salvar/Carregar** — Salve o mapa com o nome dele; Fechar, Esc e Novo perguntam antes de descartar alterações não salvas (Salvar / Descartar / Cancelar), e descartar uma campanha nunca salva remove a pasta dela
- **Objetos…** — Edite classes de herói, monstros, construções, fortalezas e chefes em um pacote de conteúdo seu, no editor de objetos. O botão lista seus pacotes e **Novo pacote de conteúdo…**, e não precisa de um mapa salvo. Um pacote é um plugin independente; salvá-lo recarrega o conteúdo, então o que ele define já pode ser colocado. Um mapa ou uma campanha só passa a exigir um pacote quando é salvo com algo desse pacote colocado
- **Testar** — Inicia o mapa salvo, ou a campanha na fase que está sendo editada, em um jogo próprio, com os pacotes de conteúdo que ele exige e nada mais seu
- **Gatilhos** — O editor de gatilhos dá nome às condições, às ações e aos campos delas no idioma do jogo. **Escolher no mapa** o esconde até você clicar em uma casa, cuja coluna e linha ele preenche, e Cancelar pergunta antes de descartar suas alterações.
- **Desenhar no mapa** — No editor de expansão de covis, **Marcar a zona no mapa** o esconde até você clicar em dois cantos no mapa, e a zona escolhida na tabela dele passa a ser esse retângulo. Na aba Mapa de uma campanha, um clique na prévia leva o nó escolhido na tabela para onde você clicou, e a prévia é desenhada de novo.
- **Painéis** — Os pincéis e as regras do mapa (ou a campanha) são painéis com abas ao lado do mapa: arraste um para o outro lado ou para fora da janela, feche-o e traga-o de volta com **Painéis**. Terrenos, construções, fortalezas e chefes são escolhidos pela imagem, e o editor e as janelas que ele abre (o editor de objetos, o editor de gatilhos, os detalhes do mapa) podem ser maximizados

Um mapa guarda os heróis e os monstros que você coloca: eles estão lá quando o jogo começa. Durante o jogo, mais heróis são recrutados e mais monstros surgem.

### Tipos de Terreno

- Planície, Floresta, Montanha, Água, Deserto, Estrada, Lama, Pântano, Neve, Colinas, Terras áridas, Prado florido

### O que um Mapa Guarda

Um mapa salvo guarda:

- O terreno
- As elevações
- Construções, Fortalezas Inimigas, baús de tesouro e os heróis e monstros colocados
- Posição do Castelo
- Detalhes do mapa, ouro inicial e condição de vitória

## Editor de Campanhas

As campanhas são criadas, abertas, importadas e exportadas na aba **Campanhas** do gerenciador de mapas (o botão **Campanhas** do menu principal). Abrir uma campanha inicia o editor de mapas com um painel de campanha, para que você edite o mapa de cada nível e suas configurações em um só lugar.

### Funcionalidades

- **Ordenação de Níveis** — Mova os níveis para cima e para baixo com os botões de seta
- **Condições de Vitória** — Defina condições de vitória para cada nível, incluindo o tipo de fortaleza para *Destruir todas as estruturas de um tipo*
- **Texto da História** — Defina textos de introdução e conclusão
- **Recursos Iniciais** — Defina o ouro inicial para cada nível
- **Transferência** — Mantenha ouro, heróis e pesquisas do nível anterior
- **Restrições de Construções** — Restrinja quais tipos de construções o jogador pode usar
- **Gatilhos** — Mensagens por script e desbloqueios de construções para um nível
- **Campos de reino** — O nível inicial do castelo da fase, o limite de tempo, o conselho das instruções e até dois achados opcionais
- **Objetivos adicionais e derrotas** — Mais condições de vitória, obrigatórias ou opcionais, e mais formas de perder (heróis caídos, edifícios ou caravanas perdidos), em duas tabelas com Adicionar e Remover
- **Origem do alvo** — Abaixo de um alvo de vitória: se o chefe está posicionado no mapa ou é iniciado por um gatilho, e se o tipo de fortaleza é do jogo ou de um plugin e quantas há no mapa; o alvo de um objetivo adicional diz o mesmo na dica

### Opções de Condições de Vitória

Os editores as listam pelo nome, no seu idioma.

| Condição de vitória | Descrição |
|------|-----------|
| **Sem objetivo** | Modo livre, sem condição de vitória |
| **Destruir todas as estruturas inimigas** | Destruir todas as fortalezas inimigas |
| **Sobreviver por um tempo** | Sobreviver por uma duração especificada |
| **Acumular ouro** | Acumular uma quantidade especificada de ouro |
| **Destruir todas as estruturas de um tipo** | Destruir um tipo específico de fortaleza |
| **Manter o castelo vivo por um tempo** | Defender o Castelo por uma duração especificada |
| **Abrir todos os baús** | Coletar todos os baús de tesouro |
| **Derrotar um chefe nomeado** | Derrotar um chefe nomeado, colocado no mapa ou iniciado por um gatilho |
| **Viagens de caravana e nenhuma estrutura inimiga restante** | Concluir um número de viagens de caravana e destruir todas as fortalezas inimigas |
| **Voltar de uma masmorra com espólio** | Trazer um grupo de volta de uma masmorra com o espólio um número de vezes |
| **Conclua todas as tarefas obrigatórias** | Vence quando cada tarefa que os gatilhos do nível dão estiver feita |

### O que uma Campanha Guarda

Uma campanha guarda o nome, o autor e a descrição, as configurações de cada nível e um mapa para cada nível, tudo junto numa pasta própria; o gerenciador de mapas a exporta e importa inteira.

## Compartilhando Conteúdo Personalizado

- Mapas e campanhas são compartilhados com a exportação e importação do gerenciador de mapas
- Um mapa importado aparece na aba Mapas, pronto para jogar pelo menu principal
- Uma campanha importada aparece na aba Campanhas e nas campanhas do menu principal
- Com o jogo rodando pelo Steam, **Publicar na Oficina** no gerenciador de mapas envia um mapa ou campanha seu para a Oficina Steam, e os que você assina aparecem nas listas marcados com [Oficina]. O Steam os mantém atualizados, então não podem ser editados, renomeados nem excluídos; **Duplicar** cria um mapa seu
- Um pacote de conteúdo é instalado por si só: publique-o ou compartilhe o ZIP dele separadamente, e quem o instalar terá suas classes, monstros, construções e fortalezas nos próprios jogos, sem precisar de mapa nenhum. Um mapa ou uma campanha que coloca algo de um pacote exige esse plugin: publique o pacote primeiro (a janela de publicação então sugere o item da Oficina do pacote como item necessário)

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embelezar a cidade

**Ferramentas**

Dezesseis decorações custam 10, 25 ou 50 de ouro cada, a preço fixo. Oito estilos de estrada são gratuitos. Mover, girar e recolorir não custa nada; remover devolve metade do preço pago, arredondado para baixo por item.

Decoração: sem serviços, colisão, renda ou bônus de combate, mas cada peça enxerga um pouco ao redor. Mover e girar é grátis.

Fontes, jardins e campanários aparecem com ícone e preço em Embelezamento da cidade → Decorações. Selecioná-los usa a colocação normal de edifícios e preserva efeitos, preço e regras de desbloqueio. A estrada padrão fica em Estradas gratuitas.

Escolha uma decoração para posicioná-la, ou arraste e solte para pintar estradas. Use Selecionar → Mover para reposicionar objetos colocados. R gira, Esc cancela, Delete remove a decoração selecionada e Ctrl+Z / Ctrl+Y desfazem ou refazem estilos de estrada sem apagar estradas novas. O editor de mapas compartilha essas ferramentas; decorações colocadas no editor não têm reembolso.

Estilos gratuitos de estrada mantêm a velocidade padrão. Arraste e solte para pintar; limpar o estilo preserva a estrada. O piso acompanha declives e relevos do terreno.
<!-- town-beautification:end -->

O pincel de heróis permite escolher Coroa, Amigável, Neutra ou Hostil separadamente da classe; salvar, desfazer e refazer preservam essa identidade.

## Leia também

- [Por que ninguém chega ao destino?](../systems/maps.md)
- [Como testar a primeira missão?](creator-tutorial.md)
- [Por que as mudanças não aparecem?](plugins.md)
- [Wayward Crown](../index.md)
