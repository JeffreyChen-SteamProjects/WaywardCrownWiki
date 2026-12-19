---
title: "Desenvolvimento de Plugins"
description: "Por que as mudanças não aparecem?"
---

## Por que as mudanças não aparecem?

**Projetos locais** → **Validar conteúdo** → **Teste de jogo**

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Tutorial do criador](creator-tutorial.md)  ·  [Internacionalização](i18n.md)  ·  [Editores de Mapas e Campanhas](editors.md)

</nav>

As alterações entram em vigor na próxima partida. A sessão atual mantém o conteúdo já carregado.

Novas definições usam um ID com namespace e um modelo de comportamento integrado. As substituições mantêm o ID integrado e afetam o conteúdo existente.

## Criar e testar

Abra Creator / Workshop no menu principal ou nos gerenciadores de mapas e plugins. Crie um mapa, campanha de duas fases, plugin ou tutorial de chefe com seu plugin associado; edite, salve, valide e teste offline. Gerencie projetos locais, inscrições, publicações, pesquisa e tarefas. O modelo «Missão de reino» cria uma campanha de reino de uma fase com instruções, recompensas, ondas e um chefe com nome. Importe um ZIP, um arquivo de mapa ou uma pasta de projeto com «Importar conteúdo» ou soltando-o na área de trabalho; «Exportar…» grava um ZIP ou uma pasta, e «Abrir pasta» mostra os arquivos de um projeto. Ambos pedem uma pasta (a última é oferecida de novo), um nome já usado ali vira nome-2, nome-3…, e nada é gravado no conteúdo que o Steam baixa. Cada projeto aparece com prévia, tipo, versão, autor, se este jogo consegue carregá-lo e como foi a última validação; toda lista tem busca e filtro de tipo e diz por que está vazia, e os detalhes do projeto selecionado trazem licença, versões do jogo, dependências e pasta. «Novo projeto» lista os modelos com o que cada um cria e mostra onde o projeto ficará antes de gravar qualquer coisa. A validação avisa sobre fortalezas, baús e chefes posicionados que os heróis não alcançam a partir do castelo (um erro quando a vitória precisa deles) e limita um mapa a 64 fortalezas, 256 baús e 32 chefes posicionados; um clique duplo num problema em uma casa abre o editor ali. O editor de mapas e campanhas abre numa janela própria que carrega só as dependências do projeto, então o conteúdo que o jogador instalou nem aparece nem atrapalha; ele salva direto no projeto. Validação, exportação, teste e publicação esperam enquanto o projeto tiver mudanças não salvas num editor aberto pela área de trabalho: eles usam os arquivos salvos. No editor de plugins, as fases de um chefe são uma tabela (a vida em que cada uma começa, suas habilidades), e a quantidade, o limite e o aviso de uma habilidade têm campos próprios. O editor de plugins guarda um rascunho do trabalho não salvo logo após cada edição, ao lado das configurações e fora do projeto; reabrir o projeto após uma falha o oferece de volta. No editor de plugins, «Duplicar» copia uma definição com um ID novo, uma definição citada por outra não pode ser excluída até esse uso sair, e «Copiar do jogo…» adiciona uma cópia completa de um ator do jogo com o próprio ID, que substitui o original onde é usado sem mexer nos arquivos do jogo. Classes, inimigos, edifícios, fortalezas e pesquisas têm um formulário de propriedades (faixas e crescimento de atributos, ouro deixado, preços, a classe que um edifício recruta, quem uma fortaleza envia, a que uma pesquisa se aplica) que mostra em cinza os valores herdados da definição base e marca na hora um valor fora dos limites do jogo ou um ID desconhecido; as dependências são editadas em uma tabela. A aba Recursos aceita arquivos soltados, mostra a área visível de cada imagem diante dos limites de tamanho e memória do jogo, a visualiza como terreno ou ícone, guarda uma linha de fonte e créditos, lista e define quais definições a usam, renomeia um arquivo com todos os seus usos, recusa remover um ainda em uso e redireciona campos que citam um arquivo ausente. Um teste abre com a lista do que carregou (cada plugin na ordem de carga com as definições que adiciona ou substitui, e os plugins ignorados com o motivo); a área de trabalho mostra a mesma lista e põe uma definição ignorada do plugin testado na lista de problemas, onde abrir um problema de uma tabela de definições leva a essa definição no editor de plugins.

Importar uma pasta ou um ZIP, ou criar uma cópia editável, dá à cópia um ID de projeto próprio, renomeia as próprias referências para combinar, mantém autor, origem e licença e não recebe atualizações do item da Oficina original. Originais Steam são somente leitura. Caminhos de arquivo, limites de arquivos, listas e laços de gatilhos são verificados. Licença vazia não autoriza redistribuição. Ao publicar uma cópia, a revisão mostra a origem (projeto, versão, autor e página do original) e os termos do autor original, e ela só é enviada depois que você confirma que mantém essa atribuição e segue esses termos ou, quando o original não dá licença, que tem a permissão do autor; uma licença não informada sempre aparece como sem permissão para compartilhar. A cópia mostra o original nos detalhes e avisa quando o original assinado mudou, e as dicas de Criar cópia local editável, Exportar… e Cancelar inscrição dizem o que cada uma faz.

Publicar exige Steam: prepare página e imagem, revise um retrato fixo dos arquivos e confirme o envio. Tarefas continuam com a janela fechada; a preparação pode ser cancelada. Envios/resultados desconhecidos exigem consultar ou sincronizar antes de tentar novamente. Uma publicação pertence a uma única conta, app e projeto da Steam. Imagem menor que 1 MiB. Publique primeiro os plugins necessários e confirme seus IDs da mesma app na revisão do mapa/campanha. O assistente salva textos por idioma e os detalhes do item, recorta a imagem principal em quadrado e ordena/remove até oito capturas adicionais. Publicações existentes podem atualizar apenas a página e as dependências sem reenviar conteúdo; as imagens fazem parte do retrato revisado. O assistente pode criar a prévia principal a partir do próprio projeto (o terreno de um mapa com castelo, fortalezas e baús, os primeiros níveis de uma campanha, as imagens próprias de um plugin, cada um com o título), mostra a prévia como será enviada com seu tamanho, desenha uma legenda opcional na parte de baixo de cada captura e avisa quais imagens citadas por um rascunho sumiram. Suas três etapas (página, dependências e versões, revisão) são percorridas com Voltar e Próximo (Alt+Esquerda, Alt+Direita); um problema leva à sua etapa e destaca o campo até ser editado, e a revisão conta os arquivos adicionados, alterados e removidos desde a última publicação. Uma tarefa que falhou diz que tipo de problema encontrou (permissão, acordo da Oficina, espaço, Steam ocupada, tempo esgotado, Steam offline, verificações, resultado desconhecido, interrupção), o que fazer a seguir e um código como WS-PERM-R15 que não cita conta, item nem arquivo. Ao escolher um dos seus itens em Minhas publicações, aparecem a visibilidade, a versão, as datas de criação e atualização, o tamanho, o projeto local vinculado e uma lista do que uma atualização a partir desse projeto mudaria: campos da página, arquivos e itens necessários. Ao escolher um item no navegador, aparecem a descrição (ou o aviso de que a Steam não informou nenhuma) e duas partes separadas: o que a Steam informa (tipo, itens necessários, os ramos do jogo que o autor permite, a versão registrada na publicação, data de atualização, tamanho, votos) e, depois que a Steam o instala, o que os próprios detalhes do projeto dizem (projeto e versão, se esta versão do jogo consegue rodar as versões pedidas, os projetos que exige e o que pode alterar). O que a Steam não informa não é preenchido. Um item assinado só é usado depois que a Steam o instala e ele passa por uma verificação: os detalhes do projeto podem ser lidos por este jogo e cada projeto exigido está instalado numa versão aceita, sem ciclo (se dois itens fornecem o mesmo projeto, vale o seu próprio plugin; senão, o item mais antigo). Um item que a Steam está atualizando continua em uso na versão instalada. A aba Assinaturas mostra em que ponto está cada item assinado (aguardando a Steam, baixando com os bytes, aguardando verificação, disponível, falta o que ele exige, ou falhou e por quê), e o navegador diz o mesmo do item escolhido; um download que a Steam não conseguiu terminar, como com o disco cheio, só é pedido de novo quando você clica em Tentar baixar de novo. Antes de carregar um save, o jogo confere o conteúdo com que ele foi feito: se um projeto usado foi atualizado, desligado, deixou de ser assinado ou não pode ser usado, ou se outro conteúdo está ligado, ele cita cada um e, depois de perguntar, carrega o save a partir da cópia guardada, ou diz por que não pode carregar (sem cópia utilizável, uma atualização do jogo, outra conta ou app da Steam, Steam fechada) e como resolver; o arquivo do save e a partida em andamento ficam como estavam. “Conteúdo guardado…” na aba Assinaturas lista essas cópias com os saves que dependem delas, verifica-as e remove as não usadas; uma cópia da qual um save depende só sai após uma confirmação que cita os saves, e a usada pela partida em andamento nunca. Os detalhes de itens e projetos também mostram a versão deste jogo e o ramo da Steam, e Abrir a página do item na aba Assinaturas mostra um item que não pode ser usado; se a Steam muda o jogo para outro ramo durante a partida, um aviso diz isso e nada reinicia sozinho. As tags de uma página são o tipo dela mais qualquer uma de Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art; a etapa da página lista os idiomas com página escrita (qualquer outro idioma da Steam mostra a página padrão), e para um item já publicado, “Importar página da Steam…” compara a página da Steam com o seu rascunho campo a campo e traz só os campos marcados. Sem a Steam, itens assinados não são carregados e cópias guardadas não são usadas, pois ambos pertencem a uma conta e um app da Steam (a demo e o jogo completo são apps separados, cada um com seus itens, rascunhos e perfis de conteúdo); um save que precisa deles diz isso, e criar, verificar, testar, exportar e importar seus próprios projetos funciona offline. Enquanto um teste roda, ele mede o tempo de tick, a memória e o atlas de sprites, e o espaço de trabalho os junta ao relatório do teste classificados como ok, vale observar ou pesado demais, com o que ajuda; se um envio falha por conteúdo ou cota, a explicação cita os limites da Steam, e um envio concluído lembra de assinar e conferir se carrega, pois publicar não testa isso. Um envio só é abandonado após cinco minutos sem progresso, e tarefas concluídas ou canceladas saem da lista uma semana depois; sessões de teste que nenhum jogo em execução usa são removidas quando outras começam, Enter em um projeto local abre seu editor, e essas janelas cabem em uma tela de 1280 × 720 em todos os idiomas.

## Exemplos

O editor de plugins grava os arquivos de um plugin por você. A visão **Avançado** mostra cada definição como texto, por exemplo um slime seu com mais vida, baseado no do jogo:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

uma habilidade que atinge tudo num raio de 5 casas:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

e um chefe com nome sobre esse slime, que começa a lançar a habilidade com metade da vida:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Um mapa coloca esse chefe como um encontro nomeado e é vencido com *Derrotar um chefe nomeado*; em **Dependências** ele pede o plugin pelo ID do projeto e por uma faixa de versões como `>=1.0.0, <2.0.0`.

## Definições e dependências

Plugins versionados adicionam classes, inimigos, construções e fortalezas independentes usando modelos integrados, além de habilidades, pesquisas, eventos, chefes nomeados, recursos e idiomas. Novos IDs têm a forma `namespace:name`; manter um ID integrado sobrescreve o conteúdo do próprio jogo. Os arquivos do jogo nunca são alterados. As aparências substituem imagens de atores ou terreno sem alterar valores de jogo. Uma construção do jogador pode ter um efeito: uma habilidade de ataque, cura, escudo ou estado que ela lança em intervalos fixos nos inimigos ou heróis ao alcance a partir de um nível definido. Um pacote cujas capacidades são só recursos e idiomas pode conter apenas aparências e idiomas, e uma imagem ou um som que o jogo não consegue usar mantém o original no lugar.

Para mudar só alguns números de uma classe de herói, um monstro ou um chefe nomeado que o jogo ou um plugin exigido já tem, mantenha o ID e marque a entrada com `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`. Só os números informados mudam (atributos e suas faixas, inclinações, recompensas e resistências); nome, arte e habilidades ficam como estão. Ajustes de vários plugins valem na ordem de carregamento, e o projeto declara a capacidade overrides.

Todo projeto registra o ID do projeto, autor, versão, versões do jogo suportadas, recursos e dependências. O conteúdo carrega numa ordem fixa que segue as dependências; uma dependência ausente ou incompatível, ou um laço delas, impede o carregamento. Projetos antigos mantêm formato e ordem. Perfis mostram sobrescritas e se aplicam à próxima partida. Os perfis de conteúdo listam os plugins escolhidos na ordem de carregamento, cada um com a origem e a versão instalada, a usada pelo jogo em andamento e a escolhida para a próxima vez; Subir e Descer mudam a ordem só onde as dependências permitem, e a ordem vale para o próximo carregamento na mesma conta e app da Steam. Antes de qualquer mudança, o perfil lista o que aplicar ativaria ou desativaria, com os mapas, campanhas, plugins e saves que usam um plugin desativado; clicar duas vezes num problema encontra o plugin, um mapa ou campanha pode sugerir os plugins de que precisa e um item assinado que não é oferecido, como a cópia de um plugin seu, diz por quê.

## Recursos e limites

| O quê | Recursos e limites |
|---|---|
| Habilidades | ataque, cura, escudo, estado, invocação |
| A árvore de habilidades de uma classe | habilidades passivas, quantas quiser e várias por nível; cada uma é aprendida no seu nível quando o herói tem as habilidades que ela exige (habilidades da mesma classe, nunca em ciclo) |
| As habilidades ativas de uma classe | nós da mesma árvore: uma primeira (uma raiz) e até 12 que crescem da árvore. Cada uma é uma habilidade do plugin (nunca uma invocação), aprendida no seu nível quando o herói tem todas as habilidades que ela exige (até 8 habilidades da classe, passivas ou ativas; nenhuma para a primeira), e cada uma espera a própria recarga. Sem uma primeira habilidade ativa, a classe mantém a da classe base |
| As habilidades próprias de um monstro | até 4 habilidades que um monstro comum lança (ataque, cura, escudo, estado ou invocação; cada uma com a própria recarga, só com um herói à vista, exceto a cura; uma anunciada é marcada no chão antes), e uma habilidade de estado que os golpes e os disparos dele deixam no herói que atingem. Um chefe com nome lança pelas suas fases |
| O efeito de uma construção | uma habilidade de ataque, cura, escudo ou estado (nunca invocação), lançada a cada 2 segundos a 12 minutos a partir do nível 1–3 da construção; estados não se acumulam |
| Pesquisas | mudam um atributo |
| Caminhos do castelo | as construções de um caminho (do jogo ou do próprio plugin), seus efeitos e o que ele acrescenta no nível 3 do castelo, pelos nomes que os caminhos do jogo usam, e nenhuma ou duas ou mais especialidades. Um caminho com o ID de um caminho embutido o substitui por inteiro; um ID novo acrescenta um caminho, listado depois dos do jogo e oferecido onde houver caminhos. Seus textos são escritos no editor de plugins, em cada idioma do plugin. Um reino cujo caminho não está mais carregado joga como um que não escolheu nenhum, e o save guarda a escolha |
| Eventos | ouro, onda inimiga, reforço de atributo |
| Chefes | 1–8 fases; atributos próprios opcionais (vida, ataque, defesa); o nome pode ser uma chave de idioma |
| Aparências | terreno, classes de herói, monstros, construções, fortalezas inimigas; somente aparência |
| Arte e som por tipo | classes de herói e monstros: uma folha de animação ou um sprite, e um som; construções: um sprite e um ícone; fortalezas inimigas: um sprite; habilidades: um efeito; aparências de terreno: um sprite (desenhado opaco); a aparência de uma unidade ou construção: como aquilo que ela veste; o resto não é usado e gera aviso |
| Arte e sons de plugins | 256 MiB de imagens decodificadas (largura × altura × 4) para todos os pacotes ativos, cada arquivo conta uma vez, acima disso fica a arte original; 64 MiB de sons de plugins em memória |
| Um pacote só de arte e idiomas | apenas aparências e idiomas; outras definições são recusadas |
| Folha de animação | PNG: 24 colunas × 5 linhas |
| Sprite, ícone, efeito de habilidade | PNG; 8192 px por lado, 16 milhões de pixels |
| Som | WAV; mono ou estéreo, no máximo 30 segundos |
| Âncora | 0–1 na horizontal, 0–1 na vertical |
| Quadros de efeito | 1–64 |
| Prévia | menos de 1 MiB |
| Projeto portátil | no máximo 2048 arquivos, 64 MiB no total, 16 MiB por arquivo |
| Mapa | no máximo 2048 casas por lado |
| Campanha | no máximo 127 mapas de fase |
| A onda de um gatilho | 1–32 inimigos, marchando sobre o castelo ou a estrada |
| O terreno revelado por um gatilho | um raio de 1–40 casas |
| A recompensa de um gatilho | uma recompensa de 1–99999 de ouro, um prazo de 0–6000 ticks (20 minutos) |
| O alcance de exploração de uma classe | 10–400 casas |
| O ponto de recuo de uma classe | 15%–50% da vida |
| As inclinações de uma classe (explorar, caçar, roubar, apoiar, cada tipo de bandeira e de tarefa) | 0–3 |

## Compatibilidade com a versão do jogo

**Versões de jogos suportadas** limita as versões lançadas do jogo que um projeto aceita. `*` aceita qualquer uma, inclusive para projetos antigos. Uma faixa específica só é aceita por uma versão lançada do jogo que declare a sua versão e a atenda; caso contrário, verificação, carregamento e publicação são recusados. Por enquanto, use `*`: o jogo ainda não declara uma versão de lançamento que uma faixa possa atender. A versão do próprio projeto e os nomes dos ramos da Steam não são a versão do jogo.

## Leia também

- [Como testar a primeira missão?](creator-tutorial.md)
- [Como mudar o idioma?](i18n.md)
- [Como criar um mapa jogável?](editors.md)
- [Wayward Crown](../index.md)
