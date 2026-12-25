---
title: "Tutorial do criador"
description: "Como testar a primeira missão?"
---

## Como testar a primeira missão?

Copie um exemplo e deixe só uma condição de vitória. Faça algo que não deveria vencer e depois cumpra o objetivo. Se só o segundo vencer, adicione outra onda.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Editor de mapas e campanhas](editors.md)  ·  [Desenvolvimento de plugins](plugins.md)  ·  [Localização](i18n.md)

</nav>

**Exemplo Frostfang (pacote de conteúdo + mapa)** → **Validar conteúdo** → **Testar**

Comece em **Criação e Oficina Steam** (menu principal, gerenciador de mapas ou gerenciador de plugins). Só publicar precisa do Steam.

## Os passos comuns

1. **Novo projeto**: escolha um modelo, um nome e uma pasta. A janela mostra onde o projeto vai ficar.
2. **Editar projeto**: mude o que quiser e salve. Verificações, testes e publicação usam os arquivos salvos.
   - Um plugin abre no editor de plugins.
   - Um mapa ou uma campanha abre com **Abrir editor de mapas / campanhas**, em outra janela, só com o conteúdo de que o projeto precisa.
3. **Validar conteúdo**: cada problema diz onde está. Clique duas vezes em um para abrir o editor ali.
4. **Testar**: uma partida separada, só com este projeto e o que ele exige. O relatório lista o que carregou. Enquanto a partida roda, ele também avalia o tempo de tick, a memória e o atlas de sprites, de “ok” a “pesado demais”.
5. **Exportar…**: salva um ZIP ou uma pasta para guardar ou compartilhar. O ID do projeto continua o mesmo.
6. **Publicar na Oficina**: abra o Steam antes.
   - Escolha **Privado** para um primeiro teste.
   - Clique em **Verificar e revisar** e depois em **Enviar publicação**. Nada vai para o Steam antes disso.
   - Publicar não testa se o item carrega. Ache-o em **Navegar pela Oficina**, clique em **Inscrever-se** e espere **Inscrições** mostrar que ele está disponível.

## Exemplo Frostfang (um pacote de conteúdo pronto e seu mapa)

- O pacote tem uma classe de herói (o Guardião da Geada), um monstro (o Yeti da Geada), o salão que recruta a classe, o covil de onde o monstro vem, duas habilidades, uma pesquisa e um chefe nomeado. Cada um tem imagem e som próprios.
- O mapa exige o pacote. Você vence ao derrotar o chefe.
- **Novo projeto** também tem exemplos prontos de outras categorias da Oficina, chamados **Exemplo:** e o nome da categoria. Cada um é copiado como um projeto seu.

1. Abra o mapa no editor de terreno e clique em **Objetos…** para ver em que definição do jogo cada definição do pacote se baseia. Mude um número ou um nome, salve e coloque o resultado no mapa.
2. Clique em **Testar**. Isso salva o mapa e depois o joga com o pacote e nada mais seu.
3. Publique primeiro o pacote e depois o mapa. A janela de publicação sugere o item da Oficina do pacote como item necessário.

## Mapa

Um mapa de 32×32 com um castelo, um baú de 100 de ouro duas casas a leste dele e 500 de ouro inicial. Você vence ao coletar os baús.

1. No editor de terreno, pinte o terreno e coloque construções, fortalezas e baús. Salve.
2. **Validar conteúdo** avisa se os heróis não conseguem chegar do castelo a uma fortaleza, um baú ou um chefe.
3. Aumente a **Versão do projeto** sempre que publicar uma mudança. Saves feitos com a versão antiga guardam uma cópia dela.

## Campanha

Duas fases, cada uma com o próprio mapa. Os dois mapas têm o mesmo castelo e o mesmo baú. O arquivo da campanha define a ordem e o título, a história e o ouro inicial de cada fase.

1. Abra o painel da campanha no editor de terreno. Defina a ordem das fases, as vitórias, a história, o que passa de uma fase para outra e os gatilhos.
2. **Testar** pode começar em qualquer fase.
3. Se uma fase usa unidades de um plugin, adicione o projeto desse plugin em **Dependências**, com uma faixa de versões como `>=1.0.0, <2.0.0`.

## Missão de reino (fase única: instruções, recompensas, ondas, chefe)

Uma fase de reino com instruções, uma cidade, um covil, as bandeiras “Explorar”, “Matar” e “Defender” da coroa, duas ondas anunciadas, um chefe nomeado e um achado opcional. Abra-a no painel da campanha e siga os passos comuns.

## Plugin

O modelo tem uma classe de herói, um inimigo, uma construção que recruta a classe, uma fortaleza que envia o inimigo, uma habilidade, uma pesquisa, um evento, um chefe nomeado, uma aparência de terreno e um arquivo de idioma em inglês. Tudo usa o namespace do próprio projeto.

1. Edite na aba **Objetos**.
   - Escolha um tipo na barra. As definições aparecem com o nome e a imagem que o jogo dá a elas, e a selecionada tem uma prévia.
   - **Novo…** adiciona uma definição: escolha em que ela se baseia e dê um nome.
   - Escolha ou importe a arte e o som nas linhas da própria definição.
   - No formulário de propriedades, os valores em cinza vêm da definição base. Um valor fora dos limites do jogo é marcado na hora.
   - Cada idioma do plugin tem uma linha embaixo do nome. **Adicionar idioma** adiciona um idioma ao plugin.
   - Um caminho do castelo tem tabelas para os efeitos e as especialidades, e linhas para os outros textos.
   - **Avançado** mostra a linha para adicionar por ID e o JSON da definição.
2. Solte arquivos de imagem na aba **Recursos**. Cada um é comparado com os limites de tamanho e memória. A aparência de terreno do modelo usa `preview.png` como sprite de exemplo. Troque-a ali.
3. Substitua o conteúdo do próprio jogo, se precisar.
   - **Copiar do jogo…** adiciona uma cópia completa de um personagem do jogo com o ID original. Sua cópia toma o lugar do original onde ele for usado.
   - Uma definição com um ID do jogo (por exemplo, `SLIME` com base `SLIME`) muda o slime do próprio jogo enquanto o plugin está ligado.
   - **Perfis de conteúdo** mostra a substituição de qual plugin vale.
4. Defina as versões. **Versão do projeto** é a do próprio projeto. **Versões do jogo compatíveis** é a faixa de versões do jogo que ele aceita (`*` para qualquer uma).

## Tutorial de chefes (plugin + campanha de duas fases)

Uma pasta com um plugin e uma campanha de duas fases que o exige. Você vence a segunda fase ao derrotar o chefe nomeado do plugin.

1. As **Dependências** da campanha indicam o projeto e a versão do plugin, então um teste também o carrega.
2. Publique primeiro o plugin e depois a campanha. A janela de publicação sugere o item da Oficina do plugin como item necessário.
3. Aumente a **Versão do projeto** do plugin a cada mudança. A faixa de versões da campanha precisa ser larga o bastante para aceitá-la.

## Dados opcionais de ruínas

Um mapa ou uma fase de campanha pode ter até duas ruínas. Defina-as no editor de ruínas (**Opções das ruínas**).

- Uma ruína é um farol antigo, uma tumba selada ou uma estação perdida, posta em uma construção que já está no mapa.
- Cada ruína oferece no máximo duas decisões, tiradas das opções fixas dela. Qualquer outra coisa é recusada.
- Achar uma ruína não custa nada e não inicia prazo.

## Logística goblin opcional

Um mapa ou uma fase de campanha pode deixar até quatro dos seus Acampamentos Goblin construírem postos avançados. Um acampamento que você deixa de fora ataca como sempre.

O que os goblins fazem:

- Um transportador de suprimentos e a escolta dele andam até o local. A obra começa quando o transportador chega e precisa de um trabalhador vivo.
- Comboios, escoltas, defensores e ataques dividem um só limite: no máximo quatro ciclos e 64 unidades novas por origem.
- O jogador pode pôr uma recompensa “Matar” em um transportador que já avistou. Matá-lo cancela essa carga e atrasa a produção. A escolta continua lutando.
- Um posto pode ser atacado durante a obra. Ele não tem defensores novos até ficar pronto.
- Destruir um posto atrasa e enfraquece os ataques que ainda não partiram. Eles voltam a se reunir no covil principal.
- Destruir o covil principal para a produção. As unidades vivas e os postos ficam.
- Os postos e os destroços deles não contam para a vitória.

Configure isso no formulário **Expansão de covis**, no editor de mapas ou de campanhas:

- Escolha até quatro Acampamentos Goblin que já estão no mapa.
- Defina os tempos de proteção, preparação, entrega, construção, reunião e espera, em segundos de jogo e passos de 0,2.
- Defina os ciclos, o limite compartilhado de unidades e as escoltas.
- Marque até oito retângulos proibidos por origem.
- Defina o limite de postos do mapa, de um a quatro. Um comboio ocupa uma vaga antes de partir, e o posto fica com ela até ser destruído. Sem vaga livre, as outras origens esperam e não enviam unidades.
- Limpe todas as origens de um mapa para desligar a expansão.
- Uma fase de campanha pode desligar a expansão mesmo que o mapa dela a use. Se não desligar e a lista dela estiver vazia, valem os ajustes do mapa.
- Origens repetidas ou ausentes e retângulos fora do mapa são recusados antes de salvar.

Uma habilidade com aviso, de um monstro ou chefe, pode ter um alcance (1–32 casas) para escolher o alvo. O raio continua sendo a área atingida. Se o conjurador morre, o aviso é cancelado.

A camada do mapa **Informações de suprimentos inimigos** mostra os covis, postos, comboios e rotas como o reino os viu pela última vez, com no máximo dezesseis pontos por rota. Explorar de novo atualiza tudo.

No Modo Sandbox, **Goblins erguem postos avançados** vem ligado. As campanhas usam os próprios ajustes.

## O que um modelo nunca tem

Um modelo não tem ID real de item da Oficina, conta do Steam nem caminho absoluto. O seu computador cria o ID do projeto, e os nomes dos arquivos são relativos ao projeto.

## Leia também

- [Como criar um mapa jogável?](editors.md)
- [Por que as mudanças não aparecem?](plugins.md)
- [Como mudar o idioma?](i18n.md)
- [Wayward Crown](../index.md)
