---
title: "Mapas y terreno"
description: "¿Por qué no llegan al objetivo?"
---

## ¿Por qué no llegan al objetivo?

Comprueba el camino desde la puerta del castillo hasta una casilla libre junto al objetivo. Haz que alguien lo explore otra vez antes de encargar obras: el terreno explorado se queda en el mapa, pero los enemigos que había allí pueden haberse movido.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Edificios](../gameplay/buildings.md)  ·  [Fortalezas enemigas](enemy-buildings.md)  ·  [Editor de mapas y campañas](../development/editors.md)

</nav>

1. Mantén pulsado el botón derecho del ratón y arrastra para mover el mapa. Gira la rueda para acercar o alejar.

2. El terreno oscuro está sin explorar. Los héroes lo descubren al andar, y los exploradores son los que llegan más lejos. Solo ves monstruos donde tu reino puede ver ahora mismo.

3. Haz clic en Capas (M) para mostrar en el mapa las amenazas conocidas, los suministros, el oro en camino, las obras de la cuadrilla y hasta dónde llegan los hechizos.

## Obras de terreno

Elige una obra y haz clic en una casilla o arrastra por el mapa. Van a hacerla los trabajadores adecuados. Pagas al marcar una casilla. Si la cancelas antes de que empiecen, lo recuperas todo.

| Nombre | Función |
| --- | --- |
| Camino | Lo hacen los aldeanos en terreno libre sin edificios. |
| Hierba | Los druidas convierten arena, nieve, barro, prado florido o bosque en pradera. |
| Árbol | Los druidas convierten la casilla en bosque. Se pasa más despacio y tapa la vista. |
| Plantas | Los druidas plantan flores y arbustos en terreno libre. |
| Montaña | Los enanos levantan una montaña en terreno libre, y se cruza despacio. Las casillas de montaña juntas crecen más. |
| Excavar | Los enanos cavan la roca que esté junto a un túnel o a otra casilla marcada. Cambia antes al subsuelo. |
| Mina | Una montaña da 20 de oro por estación durante seis estaciones. |
| Túnel | Abre un camino a través de una casilla de montaña. |
| Paso fortificado | Pavimenta un paso entre montañas. Un Puesto de guardia o una Torre de arqueros cercanos frenan al enemigo. Una Almenara llega más lejos y un Bastión frena más. |
| Puente levadizo | Haz clic en una orilla con 1–4 casillas de agua. Súbelo o bájalo en el resumen del reino. Repáralo desde la misma orilla tras cuatro estaciones. |

## Tipos de terreno

| Terreno | Transitable | Coste de movimiento | Relieve | Enemigos que salen |
|---------|----------|---------------|-------------|--------------|
| **Pradera** | Sí | 1 | Llano | Rata gigante, Bandido, Arpía |
| **Bosque** | Sí | 2 | Algo elevado | Limo, Zombi, Lobo huargo, Cultista oscuro, Araña gigante, Zapador, Chamán goblin, Saboteador bandido, Ligador de maleficios |
| **Montaña** | Sí | 3 | Alto | Goblin, Esqueleto, Dragón, Bruto orco, Arquero goblin, Trol, Piquero, Portaescudo, Bestia de asedio, Nigromante enemigo, Cazador espectral, Murciélago vampiro |
| **Agua** | No | — | Bajo | — |
| **Pueblo** | Sí | 1 | Llano | — |
| **Camino** | Sí | 1 | Llano | — |
| **Pantano** | Sí | 3 | Algo hundido | Escupidor de veneno, Limo fisible |
| **Desierto** | Sí | 2 | Algo elevado | Espectro de arena, Escorpión venenoso, Guardián de arenisca |
| **Barro** | Sí | 2 | Algo hundido | — |
| **Nieve** | Sí | 1 | Algo elevado | Los mismos que en Pradera |
| **Colinas** | Sí | 1 | Elevado | Los mismos que en Pradera |
| **Tierras baldías** | Sí | 2 | Algo elevado | Los mismos que en Desierto |
| **Prado florido** | Sí | 1 | Llano | Los mismos que en Pradera |
| **Pastizal** | Sí | 1 | Llano | Los mismos que en Pradera |

:::tip[Coste de Movimiento]
Cuanto más bajo, más rápido. Un camino hace que su casilla cueste 1, así que donde más ayuda es en montañas y pantanos (3).
:::

## Cofres del tesoro

| Propiedad | Valor |
|----------|-------|
| Cantidad inicial | 250 en un mapa de 1000 × 1000, menos en uno más pequeño, al menos 10 |
| Cantidad de oro | 20 ~ 55 de oro |
| Dónde están | Zonas transitables fuera de los pueblos |

Un héroe abre un cofre al pasar por encima. Con la investigación «Sentido del tesoro» se lleva un 50% más de oro. Un cofre abierto desaparece a los dos minutos de juego, y puedes construir encima.

## Especificaciones del mapa

| Propiedad | Valor |
|----------|-------|
| Tamaño normal | 1000 × 1000 casillas |
| Tamaños posibles | 250 ~ 1000 casillas |

## Generación de mapas

Cada mapa del Modo libre es al azar:

- El castillo y su pueblo están en un punto al azar de la mitad central del mapa. Algunas formas del terreno los ponen en otro sitio
- Las fortalezas enemigas están lejos del castillo
- Las montañas son más altas hacia el centro de la sierra, y las colinas suben hacia las montañas que tienen al lado
- Un edificio en una ladera o en una montaña allana el suelo que tiene debajo

<!-- land-shapes:begin (written by tools/opening_docs.py; do not edit) -->
### Forma del terreno

| Forma del terreno | |
| --- | --- |
| Al azar | Al empezar se saca una de las ocho formas del terreno. |
| Tierra abierta | Los enemigos pueden venir de cualquier lado. |
| Isla | El castillo está en una isla. Solo se cruza por tres o cuatro puentes de tierra. |
| Paso de montaña | Una sierra parte el mapa y solo la cruza un paso. Las invasiones vienen solo del otro lado. |
| Gran río | Un río parte el mapa. Solo se cruza por tres vados. |
| Valle | El castillo está entre dos sierras. El valle solo se abre en sus dos extremos. |
| Costa | Detrás del castillo está el mar. No se puede construir en él y de ahí no vienen enemigos. |
| Pantano | Casi todo el mapa es pantano y charcas, y por el pantano se camina despacio. Cinco caminos secos van del castillo a los bordes. |
| Desierto | Arena y roca cubren el mapa, y por la arena se camina despacio. Bosque y hierba solo crecen en los oasis. |
<!-- land-shapes:end -->

## Sigue leyendo

- [¿Por qué se paró la obra?](../gameplay/buildings.md)
- [¿Cómo detengo los asaltos?](enemy-buildings.md)
- [¿Cómo creo un mapa jugable?](../development/editors.md)
- [Wayward Crown](../index.md)
