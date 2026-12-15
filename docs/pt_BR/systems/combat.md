---
title: "Sistema de Combate"
description: "Há uma rota de fuga?"
---

## Há uma rota de fuga?

1. Personalidade, velocidade e rotas de fuga influenciam a fúria. Heróis furiosos não fogem. Proteja os novatos por decreto.

2. Heróis que lutam lado a lado lembram uns dos outros. Confira o painel de um herói para ver seus companheiros e situação; companheiros protegem as costas uns dos outros.

3. Bandeiras de resgate atraem escoltas. Confira as chances e decrete uma caçada.

<nav class="guide-links" data-search="Pesquisa" aria-label="Leia também">

[Aventureiros](../gameplay/adventurers.md)  ·  [Inimigos](../gameplay/enemies.md)  ·  [Sistema de Recompensas](../gameplay/bounties.md)

</nav>

## Cálculo de Dano

### Defesa

Dano sofrido = o dano menos a DEF do alvo, mas sempre pelo menos 1

## Sistema de Projéteis

Cada unidade que luta à distância dispara um projétil próprio, de modo que um disparo é reconhecido pelo que voa. As outras classes lutam corpo a corpo mesmo alcançando 3 tiles:

| Classe | Tipo de Projétil |
|--------|------------------|
| Patrulheiro | Flecha |
| Batedor | Azagaia |
| Guarda das Estradas | Virote de besta |
| Mago | Bola de fogo |
| Adepto | Estilhaço de luz |
| Arqueiro goblin (inimigo) | Flecha tosca |
| Cultista sombrio (inimigo) | Orbe sombrio |
| Dragão (inimigo) | Jato de chamas |

Os projéteis voam em direção ao alvo após serem disparados e causam dano ao impactar. Cada um é desenhado conforme o rumo em que voa: o que sobe pelo mapa é visto por trás, e o que o cruza, de lado.

## Torre de Flechas

A Torre de Flechas é uma construção defensiva automatizada:

| Propriedade | Valor |
|-------------|-------|
| Alcance de ataque | 20 tiles |
| Dano base | 16 + 8 × (Lv − 1) |
| Escala por melhoria | Aumenta com o nível |

As Torres de Flechas atacam automaticamente o inimigo mais próximo dentro de seu alcance.

## Recompensas de Experiência

| Fonte | XP |
|-------|-----|
| Por golpe (gotejamento) | 1/5 da XP de eliminação |
| Eliminar Slime | 10 XP |
| Eliminar Goblin | 25 XP |
| Eliminar Esqueleto | 40 XP |
| Eliminar Zumbi | 60 XP |
| Eliminar Dragão | 150 XP |

:::note[XP por Gotejamento]
Cada vez que um aventureiro acerta um inimigo — seja corpo a corpo ou com projétil — ele recebe 1/5 da XP de eliminação daquele inimigo. Isso garante que os aventureiros ganhem experiência mesmo sem desferir o golpe final.
:::

## IA de Combate

### Prioridade de Alvos do Inimigo

1. Aventureiros em combate (não pacifistas)
2. Construtores (pacifistas)
3. Construções ameaçadoras como Torres de Flechas
4. Castelo
5. Outras construções

O veneno mantém a duração restante, o próximo dano e o crédito da morte ao salvar. O veneno do ladrão é removido pelo altar ou pelos banhos sem retirar escudos. Após a resistência básica do chefe, controles repetidos em uma janela fixa de 10 segundos duram 100%, 50% e 25%; tentativas posteriores não têm efeito até o fim da janela. Uma reaplicação mais curta não encurta o controle existente, e tentativas não adiam a reinicialização. Inimigos comuns não ganham essa imunidade.

Missões permitem até oito etapas ordenadas com objetivos obrigatórios e opcionais. Etapas concluídas e resultados opcionais são salvos; falhar em um extra não impede a vitória básica. Inimigos e fortalezas designados precisam morrer de verdade: remover um alvo vivo não conclui a meta. A proteção acompanha a unidade ou prédio aliado original até o fim, sem aceitar substitutos. Criadores podem usar renome, ondas finitas e listas de alvos; referências ausentes são rejeitadas antes de jogar.

**Alquimista · Guilda de alquimia** — 230 Ouro, HP 750, Lv.2 → 320, Lv.3 → 480. Alcance de 8 casas. Prioriza remover somente veneno dos aliados. Veneno em raio 2, até 8 inimigos por 5s a 4 PV/s. Até 6 frascos, 30 de ouro cada no mercado ou guilda. Veneno em chefes tem limite; sem estoque ainda lança agulhas.

## Leia também

- [Por que o herói saiu do grupo?](../gameplay/adventurers.md)
- [Qual inimigo é mais perigoso?](../gameplay/enemies.md)
- [Por que ninguém aceita a missão?](../gameplay/bounties.md)
- [Wayward Crown](../index.md)
