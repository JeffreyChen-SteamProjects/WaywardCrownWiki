---
title: "Desenvolvimento de plugins"
description: "Por que as mudanças não aparecem?"
---

## Por que as mudanças não aparecem?

As mudanças no seu conteúdo valem a partir da próxima partida. A partida atual continua com o que já carregou. Valide o projeto e as dependências dele e depois comece uma partida nova.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Tutorial do criador](creator-tutorial.md)  ·  [Localização](i18n.md)  ·  [Editor de mapas e campanhas](editors.md)

</nav>

**Projetos locais** → **Validar conteúdo** → **Testar**

## Criar e testar

Abra **Criação e Oficina Steam** no menu principal, no gerenciador de mapas ou no gerenciador de plugins. O [Tutorial do criador](creator-tutorial.md) explica cada modelo. Você pode criar, verificar, testar, importar e exportar seus próprios projetos sem o Steam.

### Projetos

- **Projetos locais** mostra a última verificação de cada projeto e se este jogo consegue carregá-lo. Selecione um para ver a licença, as versões do jogo, o que ele exige e a pasta.
- **Importar conteúdo** aceita um ZIP, um arquivo de mapa ou uma pasta de projeto. Você também pode soltar um na área de trabalho.
- **Exportar…** salva um ZIP ou uma pasta. **Abrir pasta** mostra os arquivos de um projeto.
- Se já houver algo com o mesmo nome na pasta escolhida, o novo vira nome-2, nome-3 e assim por diante. Você não pode escolher a pasta em que o Steam baixa conteúdo.
- Pressione Enter em um projeto local para abrir o editor dele.
- Salve no editor antes. Validação, exportação, teste e publicação esperam enquanto houver alterações não salvas.

### Validação e teste

- Um mapa pode ter até 64 fortalezas, 256 baús e 32 chefes colocados.
- Se os heróis não conseguem andar do castelo até uma fortaleza, um baú ou um chefe colocado, você recebe um aviso. É um erro se a vitória depender disso.
- Caminhos de arquivos, limites de arquivos, listas e gatilhos em círculo também são verificados.
- Clique duas vezes em um problema para abrir a casa do mapa ou a definição de que ele trata.
- Um teste começa com a lista dos plugins na ordem de carga, o que cada um adicionou ou substituiu, quais foram pulados e por quê.
- Enquanto o teste roda, o relatório avalia o tempo de tick, a memória e o atlas de sprites como “ok”, “vale observar” ou “pesado demais”, e diz o que ajuda.

### O editor de plugins

- **Duplicar** copia uma definição com um ID novo.
- Você não pode excluir uma definição enquanto outra a usar.
- Classes, inimigos, construções, fortalezas e pesquisas têm um formulário de propriedades: faixas e crescimento dos atributos, ouro deixado, preços, a classe que uma construção recruta, quem uma fortaleza envia e a que uma pesquisa se aplica. Um ID desconhecido é marcado na hora.
- As fases de um chefe são uma tabela: a vida em que cada uma começa e as habilidades dela. A quantidade, o limite e o tempo de aviso de uma habilidade têm campos próprios.
- O trabalho não salvo fica em um rascunho. Depois de uma falha, abra o projeto de novo para recuperá-lo.

Na aba **Recursos**:

- Solte arquivos para importá-los. A área visível de cada imagem é comparada com os limites de tamanho e memória, e você pode ver a imagem como terreno ou ícone.
- Cada arquivo tem uma linha de fonte e créditos e uma lista das definições que o usam. Você pode mudar essa lista.
- Renomear um arquivo atualiza tudo o que o usa. Um arquivo em uso não pode ser removido.
- Se um campo indica um arquivo que falta, você pode apontar para outro.

### Cópias

- Uma pasta ou um ZIP importado, ou uma cópia feita com **Criar cópia local editável**, recebe um ID de projeto próprio. Mantém o autor, a origem e a licença, e não recebe atualizações do item original da Oficina.
- O original do Steam continua só para leitura.
- Licença vazia quer dizer que você não tem permissão para compartilhar.
- Quando você publica uma cópia, a revisão mostra o projeto, a versão, o autor, a página e os termos do original. Para enviar, confirme que mantém os créditos e segue os termos. Se não houver licença, confirme que tem a permissão do autor.
- Os detalhes de uma cópia dizem quando um original em que você se inscreveu foi atualizado.

### Publicar

Publicar precisa do Steam e de uma edição do jogo com a Oficina.

1. Publique primeiro os plugins necessários.
2. Na etapa da página, escreva o título e o texto. Você pode escrever uma página para cada idioma. Quem joga em qualquer outro idioma vê a página padrão.
3. Adicione uma imagem de prévia com menos de 1 MiB. Você pode gerar uma a partir do projeto ou recortar uma em quadrado.
4. Se quiser, adicione até oito capturas a mais. Você pode mudar a ordem e pôr uma legenda na parte de baixo.
5. Escolha tags além do tipo do projeto: Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. Na etapa das dependências, confirme os IDs dos itens dos plugins necessários. Eles precisam ser do mesmo aplicativo.
7. Na etapa da revisão, confira os arquivos adicionados, alterados e removidos desde a última publicação.
8. Clique em **Enviar publicação**. Vai exatamente o que você revisou.
9. Inscreva-se no seu item e veja se ele carrega. Publicar não testa isso.

- Voltar e Próximo (Alt+Esquerda, Alt+Direita) mudam de etapa. Um problema leva você à etapa dele e destaca o campo.
- O envio continua se você fechar a janela. Você só pode cancelar durante a preparação.
- Um envio é abandonado depois de cinco minutos sem progresso.
- Uma tarefa que falhou diz o que deu errado e o que fazer agora, com um código como WS-PERM-R15. Se o conteúdo ou a sua cota for grande demais, ela lista os limites do Steam.
- Se o resultado for desconhecido, clique em **Verificar na Steam** antes de tentar de novo.

Para atualizar um item:

- Selecione-o em **Minhas publicações**. Você vê quais campos da página, arquivos e itens necessários uma atualização mudaria.
- Você pode atualizar só a página, as prévias e as dependências, sem enviar o conteúdo de novo.
- **Importar página do Steam…** compara a página do Steam com o seu rascunho. Marque os campos que quer trazer.

### Itens inscritos

- Selecione um item em **Navegar pela Oficina** para ver a descrição e os itens necessários. Depois de instalado, você também vê se este jogo consegue usá-lo e o que ele pode mudar.
- Um item é usado depois que o Steam o instala e ele passa em uma verificação. Este jogo precisa conseguir lê-lo, e todos os projetos que ele exige precisam estar instalados em uma versão aceita, sem dependências em círculo.
- Se dois itens têm o mesmo projeto, vale primeiro o seu próprio plugin, depois o item mais antigo.
- Enquanto o Steam atualiza um item, a versão instalada continua em uso.
- **Inscrições** mostra o estado de cada item: aguardando o Steam, baixando, aguardando verificação, disponível, falta algo que ele exige, ou falhou e por quê.
- Se um download falhar, por exemplo com o disco cheio, resolva a causa e clique em **Tentar baixar de novo**.
- **Abrir a página do item** mostra um item que não pode ser usado.
- Sem o Steam, os itens inscritos não são carregados.
- A Demo e o jogo completo são aplicativos separados. Cada um tem seus próprios itens, rascunhos e perfis de conteúdo, e cada conta do Steam também.

### Saves e conteúdo que mudou

- Antes de carregar um save, o jogo verifica o conteúdo com que ele foi feito. Ele lista cada projeto que foi atualizado ou desativado, que saiu das suas inscrições ou que não pode ser usado, e qualquer outro conteúdo ativado agora. Se você concordar, o save carrega com a cópia guardada.
- Se não puder carregar, o jogo diz por quê: nenhuma cópia utilizável, uma atualização do jogo, outra conta ou aplicativo do Steam, ou o Steam não está aberto. O arquivo do save e a partida em andamento não mudam.
- **Conteúdo guardado…**, em **Inscrições**, lista as cópias e os saves que precisam delas. Remova ali as que não precisa. Remover uma de que um save precisa pede confirmação. Você não pode remover a cópia que a partida atual usa.

## Exemplos

O editor de plugins escreve os arquivos de um plugin para você. **Avançado** mostra cada definição como texto. Este é um slime com mais vida, feito a partir do slime do jogo:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

Esta habilidade atinge tudo a até 5 casas:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

Este chefe nomeado usa aquele slime e começa a lançar a habilidade com metade da vida:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Para usar o chefe em um mapa, coloque-o como um encontro com chefe nomeado e defina a vitória como *Derrotar um chefe nomeado*. Em **Dependências**, adicione o ID do projeto do plugin e uma faixa de versões como `>=1.0.0, <2.0.0`.

## Definições e dependências

- Um plugin pode adicionar classes, inimigos, construções, fortalezas, habilidades, pesquisas, eventos, chefes nomeados, recursos e idiomas.
- Uma definição nova tem um ID próprio, `namespace:name`, e se baseia em um dos modelos de comportamento do jogo.
- Uma definição que mantém um ID do jogo substitui a original. Os arquivos do jogo nunca mudam.
- Uma aparência muda o visual de um personagem ou terreno, e nenhum número dele.

Para mudar só alguns números de uma classe de herói, um monstro ou um chefe nomeado, do jogo ou de um plugin necessário, mantenha o ID e adicione `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- Você pode mudar atributos e as faixas deles, inclinações, recompensas e resistências. Nome, arte, habilidades e os números que você deixar de fora continuam iguais.
- Os ajustes de vários plugins valem na ordem de carga.
- O projeto precisa declarar a capacidade overrides.

O conteúdo carrega na ordem que as dependências pedem. Se uma dependência falta, entra em conflito ou fecha um círculo, o conteúdo não carrega. Projetos antigos mantêm o formato e a ordem.

**Perfis de conteúdo** define o que a próxima partida carrega:

- Ele lista os plugins selecionados na ordem de carga, com a versão instalada, a que está em uso agora e a escolhida para a próxima vez.
- **Subir** e **Descer** mudam a ordem onde as dependências permitem. A ordem fica guardada para a mesma conta e o mesmo aplicativo do Steam.
- Antes de aplicar, ele lista o que será ativado ou desativado e quais mapas, campanhas, plugins e saves usam um plugin que você está desativando.
- Clique duas vezes em um problema para achar o plugin dele. Um mapa ou uma campanha pode sugerir os plugins de que precisa.
- Se um item inscrito não é oferecido, ele diz por quê. Por exemplo, é uma cópia de um dos seus próprios plugins.

## Recursos e limites

| O quê | Recursos e limites |
|---|---|
| Habilidades | ataque, cura, escudo, estado, invocação |
| A árvore de habilidades de uma classe | quantas habilidades passivas quiser, várias no mesmo nível se preferir |
| As habilidades ativas de uma classe | uma primeira e até mais 12 na mesma árvore |
| As habilidades próprias de um monstro | até 4 que ele lança e uma de estado que os golpes dele deixam em um herói |
| O efeito de uma construção | uma habilidade de ataque, cura, escudo ou estado, lançada a cada 2 segundos a 12 minutos a partir do nível 1–3 da construção |
| Pesquisas | mudam um atributo |
| Caminhos do castelo | construções, efeitos, o que ele acrescenta no nível 3 do castelo e nenhuma especialidade ou duas ou mais |
| Eventos | ouro, onda inimiga, reforço de atributo |
| Chefes | 1–8 fases; vida, ataque e defesa próprios, se quiser; o nome pode ser uma chave de idioma |
| Aparências | terreno, classes de heróis, monstros, construções, fortalezas inimigas; só o visual |
| Arte e som por tipo | veja a lista abaixo |
| Arte e sons de plugins | 256 MiB de imagens decodificadas para todos os pacotes ativados; 64 MiB de sons guardados na memória |
| Um pacote só de arte e idiomas | só aparências e idiomas; outras definições são recusadas |
| Folha de animação | PNG: 24 colunas × 5 linhas |
| Sprite, ícone, efeito de habilidade | PNG; 8192 px por lado, 16 milhões de pixels |
| Som | WAV; mono ou estéreo, no máximo 30 segundos |
| Âncora | 0–1 na horizontal, 0–1 na vertical |
| Quadros de efeito | 1–64 |
| Prévia | menos de 1 MiB |
| Projeto portátil | no máximo 2048 arquivos, 64 MiB no total, 16 MiB por arquivo |
| Mapa | no máximo 2048 casas por lado |
| Campanha | no máximo 127 mapas de fase |
| A onda de um gatilho | 1–32 inimigos, marchando contra o castelo ou a estrada |
| O terreno revelado por um gatilho | um raio de 1–40 casas |
| A recompensa de um gatilho | 1–99999 de ouro, com prazo de 0–6000 ticks (20 minutos) |
| O alcance de exploração de uma classe | 10–400 casas |
| O ponto de recuo de uma classe | 15%–50% da vida |
| As inclinações de uma classe (explorar, caçar, roubar, apoiar, cada tipo de bandeira e de tarefa) | 0–3 |

Habilidades:

- Um herói aprende uma habilidade no nível dela, se já tiver as habilidades que ela exige. Elas precisam ser da mesma classe e não podem formar um círculo.
- Uma habilidade ativa é uma das habilidades do plugin, mas nunca uma invocação. Ela pode exigir até 8 habilidades da classe, passivas ou ativas. A primeira não pode exigir nenhuma. Cada uma tem a própria recarga.
- Uma classe sem primeira habilidade ativa mantém a da classe base.
- As habilidades que um monstro lança podem ser ataque, cura, escudo, estado ou invocação, cada uma com a própria recarga. Tirando a cura, ele só lança com um herói à vista. Uma habilidade com aviso marca o chão antes. Chefes nomeados lançam por fase.
- O efeito de uma construção é lançado nos inimigos ou heróis ao alcance. Estados não se acumulam.

Caminhos do castelo:

- Um caminho pode usar as construções do jogo ou as do próprio plugin. Os efeitos têm os nomes que os caminhos do jogo usam.
- Um caminho com o ID de um caminho do jogo substitui esse caminho inteiro. Um ID novo adiciona um caminho depois dos do jogo.
- Escreva os textos dele no editor de plugins, em cada idioma do plugin.
- Se o caminho de um reino não é mais carregado, ele joga como se não tivesse caminho. O save guarda a escolha.

Arte e som por tipo:

- Classes de heróis e monstros: uma folha de animação ou um sprite, e um som.
- Construções: um sprite e um ícone.
- Fortalezas inimigas: um sprite.
- Habilidades: um efeito.
- Aparências de terreno: um sprite, desenhado opaco.
- A aparência de uma unidade ou construção: o mesmo que aquilo que ela veste.
- Qualquer outra coisa não é usada e gera um aviso. Se o jogo não consegue usar uma imagem ou um som, ele usa o original.
- Uma imagem conta como largura × altura × 4 nos 256 MiB, uma vez por arquivo. Acima do limite, vale a arte original.

## Compatibilidade com a versão do jogo

**Versões do jogo compatíveis** define quais versões do jogo aceitam o projeto. Por enquanto, use `*`, que aceita qualquer uma. O jogo ainda não informa uma versão de lançamento, então um projeto com uma faixa não pode ser verificado, carregado nem publicado. A versão do próprio projeto e os nomes dos ramos do Steam não contam como a versão do jogo.

## Leia também

- [Como testar a primeira missão?](creator-tutorial.md)
- [Como mudar o idioma?](i18n.md)
- [Como criar um mapa jogável?](editors.md)
- [Wayward Crown](../index.md)
