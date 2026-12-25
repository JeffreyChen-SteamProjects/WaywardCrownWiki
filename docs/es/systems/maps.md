---
title: "Mapas y Terreno"
description: "¿Por qué no llegan al objetivo?"
---

## ¿Por qué no llegan al objetivo?

1. Cámara: mantén pulsado el botón derecho del ratón y arrastra para moverte. Gira la rueda para acercar o alejar.

2. El terreno oscuro está sin explorar. Los héroes despejan la niebla al caminar, y los exploradores llegan más lejos. El terreno descubierto permanece en el mapa, pero los monstruos solo aparecen donde un héroe puede verlos ahora.

3. Tu reino ha avistado una guarida. Pulsa Capas (M) para alternar vistas sobre el mapa: amenazas conocidas, abastecimiento, oro en tránsito, obras de la cuadrilla y alcance de hechizos.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Edificios](../gameplay/buildings.md)  ·  [Fortalezas Enemigas](enemy-buildings.md)  ·  [Editores de Mapas y Campañas](../development/editors.md)

</nav>

## obras de terreno

Marca casillas en el mapa y los trabajadores adecuados se encargarán del resto. El oro se cobra al marcar y se reembolsa íntegro si anulas la orden antes de que empiecen.

Elige una obra y haz clic en una casilla o arrastra por el mapa.

| Nombre | Función |
| --- | --- |
| Camino | Los aldeanos tienden camino de piedra sobre terreno libre sin edificar. |
| Hierba | Los druidas convierten arena, nieve, barro, prado florido o bosque en pradera abierta. |
| Árbol | Los druidas alzan árboles, convirtiendo la casilla en bosque que frena el paso y bloquea la vista. |
| Plantas | Los druidas siembran flores silvestres y maleza en terreno libre. |
| Montaña | Los enanos alzan terreno libre en montañas que se cruzan despacio. Las casillas de montaña adyacentes se elevan más juntas. |
| Excavar | Los enanos excavan roca junto a un túnel u otra casilla marcada. Cambia al subsuelo para marcar. |
| Mina | Extrae 20 de oro por estación durante seis estaciones. |
| Túnel | Abre un camino por una casilla de montaña. |
| Paso fortificado | Pavimenta un paso. Puestos y torres frenan al enemigo. Las almenaras amplían el alcance y los bastiones el efecto. |
| Puente levadizo | Elige la orilla para salvar 1–4 casillas. Maneja el puente en el resumen y repáralo allí tras cuatro estaciones. |

## Tipos de Terreno

| Terreno | Transitable | Coste de Movimiento | Relieve | Generación de Enemigos |
|---------|-------------|---------------------|-------------|------------------------|
| **Pradera** | Sí | 1 | A nivel | Rata gigante, Bandido, Arpía |
| **Bosque** | Sí | 2 | Algo elevado | Limo, Zombi, Lobo huargo, Araña gigante, Cultista oscuro |
| **Montaña** | Sí | 3 | Alto | Goblin, Esqueleto, Dragón, Bruto orco, Arquero goblin, Trol |
| **Agua** | No | -- | Bajo | -- |
| **Pueblo** | Sí | 1 | A nivel | -- |
| **Camino** | Sí | 1 | A nivel | -- |
| **Pantano** | Sí | 3 | Algo hundido | -- |
| **Desierto** | Sí | 2 | Algo elevado | Espectro de arena |
| **Barro** | Sí | 2 | Algo hundido | -- |
| **Nieve** | Sí | 1 | Algo elevado | Rata gigante, Bandido, Arpía |
| **Colinas** | Sí | 1 | Elevado | Rata gigante, Bandido, Arpía |
| **Tierras baldías** | Sí | 2 | Algo elevado | Espectro de arena |
| **Prado florido** | Sí | 1 | A nivel | Rata gigante, Bandido, Arpía |
| **Pastizal** | Sí | 1 | A nivel | Rata gigante, Bandido, Arpía |

:::tip[Coste de Movimiento]
Los números más bajos significan movimiento más rápido. Camino y Pueblo tienen el menor coste de movimiento (1), mientras que Montaña y Pantano tienen el mayor (3). Hacer buen uso de los caminos puede mejorar enormemente la eficiencia de desplazamiento de los héroes.
:::

## Cofres del Tesoro

| Propiedad | Valor |
|-----------|-------|
| Cantidad inicial | 250 en un mapa de 1000 × 1000, en proporción en uno más pequeño, al menos 10 |
| Rango de oro | 20 ~ 55o |
| Ubicación | Áreas transitables fuera de los Pueblos |

Los héroes recogen automáticamente los cofres del tesoro al pasar sobre ellos. Con la habilidad de investigación "Sentido del tesoro", el oro se incrementa en un +50%. Un cofre abierto se queda donde estaba, con la tapa echada hacia atrás, durante dos minutos de juego y luego desaparece. No impide construir, y el edificio que se coloca encima lo retira.

## Especificaciones del Mapa

| Propiedad | Valor |
|-----------|-------|
| Tamaño predeterminado | 1000 x 1000 casillas |
| Rango ajustable | 250 ~ 1000 casillas |

## Generación de Mapas

Los mapas del modo libre se crean al azar cada vez:

1. Se distribuye el terreno
2. Se dan alturas al terreno: las montañas se elevan desde su base hacia el centro de la cordillera, las colinas suben hacia las montañas que rodean y las laderas se suavizan, así que las tierras altas se ven como pendientes y no como escalones. Un nivel cuyo mapa no trae alturas propias (el tutorial, el reino de la Demo, las expediciones) las obtiene de su terreno de la misma manera. Un edificio levantado en una ladera o en una montaña queda sobre suelo nivelado a la altura media de su planta.
3. El Castillo y su área de Pueblo se colocan en un punto aleatorio de la mitad central del mapa (las demás formas del terreno lo colocan según su propia regla)
4. Se dispersan cofres del tesoro por la naturaleza: 250 en un mapa de 1000 × 1000 casillas, menos en un mapa más pequeño en proporción a su superficie, nunca menos de 10
5. Las fortalezas enemigas se colocan lejos del Castillo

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
| Costa | El mar queda detrás del castillo. No se puede construir en él y de él no viene ningún enemigo. |
| Pantano | Casi todo el mapa es pantano y charcas, y por el pantano se camina despacio. Cinco caminos secos van del castillo a los bordes. |
| Desierto | Arena y roca cubren el mapa, y por la arena se camina despacio. Bosque y hierba solo crecen en los oasis. |
<!-- land-shapes:end -->

## Sigue leyendo

- [¿Por qué se paró la obra?](../gameplay/buildings.md)
- [¿Cómo detengo los asaltos?](enemy-buildings.md)
- [¿Cómo creo un mapa jugable?](../development/editors.md)
- [Wayward Crown](../index.md)
