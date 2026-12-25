---
title: "Editor de mapas e campanhas"
description: "Como criar um mapa jogável?"
---

## Como criar um mapa jogável?

Coloque o castelo e deixe um caminho do portão dele até o objetivo. Salve o mapa e jogue. Quando um herói conseguir chegar ao lado do objetivo, adicione cenário, baús e mais inimigos.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Mapas e terreno](../systems/maps.md)  ·  [Tutorial do criador](creator-tutorial.md)  ·  [Desenvolvimento de plugins](plugins.md)

</nav>

1. Escolha um pincel e clique em uma casa ou arraste pelo mapa.

2. Para decorações e estilos de estrada, use as ferramentas descritas em *Embelezar a cidade*, mais abaixo.

3. Segure o botão direito do mouse e arraste para mover o mapa. Gire a roda do mouse para o zoom.

## Editor de mapas

Abra **Criação e Oficina Steam** no menu principal e clique em **Editor de Mapas**, no topo. Ele começa com um mapa novo e funciona sem o Steam. **Mapas e Campanhas**, ao lado, lista os mapas salvos na aba **Mapas**. Ali você joga, edita, importa e exporta.

Mapas e fases de campanha têm os mesmos objetivos, regras de derrota e gatilhos. Cada um pode ter até três planos de vitória alternativos, com até quatro condições por plano. Não dá para salvar um mapa em que falta o alvo a proteger ou em que as ondas iniciam umas às outras em círculo.

### Funcionalidades

- **Pintura de Terreno**: pinte um terreno com um pincel de tamanho 1 – 20 ou preencha uma região inteira.
- **Construções e unidades**: coloque construções, heróis, Fortalezas Inimigas, monstros e baús de tesouro, mova o Castelo ou apague. O editor só precisa de terreno livre: nível e caminho do castelo e construções desbloqueadas não importam aqui. Estrada é um terreno, não uma construção.
- **O lado de um herói**: além da classe, escolha Coroa, Aliada, Neutra ou Hostil.
- **Terreno Aleatório**: comece com um mapa aleatório.
- **Desfazer / Refazer**: até 30 passos (Ctrl+Z / Ctrl+Y). Mudar o tamanho do mapa começa um mapa em branco, e Desfazer traz o antigo de volta.
- **Teclas**: E pega a borracha, F liga ou desliga Preencher, [ e ] deixam o pincel menor ou maior, e Ctrl+S salva. Troque as quatro primeiras em Configurações > Teclas. Elas podem ser iguais às teclas usadas na partida.
- **Colocar e apagar**: se algo não pode ficar ali, a linha de status diz por quê. Uma casa comporta um baú ou um monstro. A borracha tem a largura do pincel (tamanho 1 é uma casa).
- **Configurações do Mapa**: tamanho (100 – 1000 casas por lado), nome, autor e outros detalhes, ouro inicial e uma condição de vitória.
- **Salvar/Carregar**: o mapa é salvo com o nome dele. Fechar, Esc e Novo perguntam antes sobre alterações não salvas. Descartar uma campanha que você nunca salvou também apaga a pasta dela.
- **Objetos…**: edite classes de heróis, monstros, construções, fortalezas e chefes em um pacote de conteúdo seu. Escolha um dos seus pacotes ou **Novo pacote de conteúdo…**. Depois de salvar o pacote, você pode colocar o que ele define. Um mapa ou uma campanha só exige um pacote quando é salvo com algo dele.
- **Testar**: salva o mapa e o abre em uma partida separada, só com os pacotes de conteúdo que ele exige. Em uma campanha, começa pela fase que você está editando.
- **Gatilhos**: **Escolher no mapa** esconde o editor de gatilhos. Clique em uma casa, e a coluna e a linha dela são preenchidas. Cancelar pergunta antes de descartar suas alterações.
- **Desenhar no mapa**: no editor de expansão de covis, escolha uma zona na tabela, clique em **Marcar a zona no mapa** e clique em dois cantos. Na aba Mapa de uma campanha, escolha um nó na tabela e clique na prévia para movê-lo até lá.
- **Painéis**: arraste um painel para o outro lado ou para fora da janela, ou feche-o. **Painéis** o traz de volta.

Os heróis e monstros que você coloca já estão lá quando a partida começa. Outros heróis ainda são recrutados, e outros monstros ainda aparecem.

### Tipos de terreno

- Planície, Floresta, Montanha, Água, Deserto, Estrada, Lama, Pântano, Neve, Colinas, Terras áridas, Prado florido

### O que um mapa guarda

Um mapa salvo guarda o terreno e as alturas, a posição do castelo, tudo o que você colocou, os detalhes do mapa, o ouro inicial e a condição de vitória.

## Editor de campanhas

Em **Mapas e Campanhas**, use a aba **Campanhas** para criar, abrir, importar e exportar campanhas. **Campanhas extras** → **Gerenciar arquivos…**, no menu principal, também a abre. Abrir uma campanha inicia o editor de mapas com um painel de campanha, onde você edita o mapa e as configurações de cada fase.

### Funcionalidades

- **Ordem das fases**: mova as fases para cima e para baixo com os botões de seta.
- **Condições de Vitória**: defina uma para cada fase. *Destruir todas as construções de um tipo* também precisa de um tipo de fortaleza.
- **História**: defina os textos de introdução e de conclusão.
- **Recursos iniciais**: defina o ouro inicial de cada fase.
- **O que passa adiante**: mantenha ouro, heróis e pesquisa da fase anterior.
- **Restrição de construções**: escolha quais construções o jogador pode usar.
- **Gatilhos**: mostre mensagens e libere construções durante uma fase.
- **Campos de reino**: defina o nível inicial do castelo, o limite de tempo, o conselho das instruções e até dois achados opcionais.
- **Mais objetivos e derrotas**: adicione condições de vitória, cada uma obrigatória ou opcional, e formas de perder: heróis caídos, construções perdidas ou caravanas perdidas.
- **Origem do alvo**: embaixo de um alvo de vitória, veja se o chefe está no mapa ou é trazido por um gatilho. Em um tipo de fortaleza, veja se ele é do jogo ou de um plugin e quantas há no mapa. Em um objetivo extra, isso aparece na dica do alvo.

### Opções de condições de vitória

| Condição de vitória | Descrição |
|------|-------------|
| **Sem objetivo** | Modo livre, nada para vencer |
| **Destruir todas as construções inimigas** | Destruir todas as fortalezas inimigas |
| **Sobreviver por um tempo** | Sobreviver pelo tempo definido |
| **Acumular ouro** | Juntar a quantia definida de ouro |
| **Destruir todas as construções de um tipo** | Destruir todas as fortalezas de um tipo |
| **Manter o castelo de pé por um tempo** | Defender o castelo pelo tempo definido |
| **Abrir todos os baús** | Abrir todos os baús de tesouro |
| **Derrotar um chefe nomeado** | Derrotar um chefe que está no mapa ou é trazido por um gatilho |
| **Viagens de caravana e nenhuma construção inimiga** | Receber pelo número definido de viagens de caravana, ida e volta, e destruir todas as fortalezas inimigas |
| **Voltar de uma masmorra com saque** | Trazer um grupo de volta de uma masmorra com saque o número definido de vezes |
| **Concluir todas as tarefas obrigatórias** | Cumprir todas as tarefas que os gatilhos da fase passam |

### O que uma campanha guarda

Uma campanha guarda o nome, o autor, a descrição, as configurações das fases e um mapa para cada fase, em uma pasta própria. O gerenciador de mapas exporta e importa a pasta inteira.

## Como compartilhar conteúdo personalizado

- Use **Importar** e **Exportar** em **Mapas e Campanhas**. Os mapas importados ficam na aba **Mapas**. As campanhas importadas ficam na aba **Campanhas** e em **Campanhas extras**, no menu principal.
- Para pôr um mapa ou uma campanha na Oficina Steam, abra o jogo pelo Steam e clique em **Publicar na Oficina** em **Mapas e Campanhas**.
- Os itens em que você se inscreve são marcados com [Oficina]. O Steam os mantém atualizados, então você não pode editá-los, renomeá-los nem excluí-los. **Duplicar** faz uma cópia sua.
- Um pacote de conteúdo é compartilhado sozinho: publique-o ou envie o ZIP dele. Quem o instala tem as classes, os monstros, as construções e as fortalezas dele nas próprias partidas, sem precisar de um mapa.
- Um mapa ou uma campanha que usa algo de um pacote exige esse pacote. Publique o pacote primeiro. A janela de publicação então sugere o item da Oficina dele como item necessário.

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embelezar a cidade

**Ferramentas**

Há 16 decorações com preço fixo de 10, 25 ou 50 de ouro. Poste com lanterna e pombal custam 10; carroça da colheita e esfera armilar de latão, 25. Essas quatro podem virar para quatro lados. Os oito estilos de estrada são grátis, e mover, girar e recolorir também. Remover devolve metade do preço, arredondado para baixo.

Decorações são só enfeite. Não bloqueiam nada nem dão renda ou força, mas cada uma enxerga um pouco ao redor. Mover e girar é grátis.

Fontes, jardins e campanários ficam em Embelezamento da cidade → Decorações, com ícone e preço. Coloque-os como qualquer construção. Funções, preços e desbloqueios são os mesmos. A estrada padrão fica em Estradas gratuitas.

Escolha uma decoração e clique para colocá-la. Para estradas, arraste e solte. Segure o botão direito e arraste para mover a tela a qualquer momento. Selecionar → Mover muda algo de lugar. R gira, Esc cancela, Delete remove a decoração selecionada. Ctrl+Z / Ctrl+Y desfazem ou refazem estilos de estrada, mas as estradas novas ficam. O editor de mapas tem as mesmas ferramentas. Decorações do autor não têm reembolso.

Os estilos de estrada são grátis e não mudam a velocidade. Arraste e solte para pintar. Limpar o estilo mantém a estrada. As estradas acompanham o relevo.
<!-- town-beautification:end -->

## Leia também

- [Por que ninguém chega ao destino?](../systems/maps.md)
- [Como testar a primeira missão?](creator-tutorial.md)
- [Por que as mudanças não aparecem?](plugins.md)
- [Wayward Crown](../index.md)
