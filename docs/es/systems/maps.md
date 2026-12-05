---
title: "Mapas y Terreno"
---

El mapa se ve desde arriba y en ángulo, en casillas con forma de rombo, y tiene muchos tipos de terreno.

---

## Especificaciones del Mapa

| Propiedad | Valor |
|-----------|-------|
| Tamaño predeterminado | 1000 x 1000 casillas |
| Rango ajustable | 250 ~ 1000 casillas |

---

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
Los números más bajos significan movimiento más rápido. Camino y Pueblo tienen el menor coste de movimiento (1), mientras que Montaña y Pantano tienen el mayor (3). Hacer buen uso de los caminos puede mejorar enormemente la eficiencia de desplazamiento de los aventureros.
:::

---

## Niebla de Guerra

El mapa tiene tres capas de visibilidad:

| Estado | Aspecto | Descripción |
|--------|--------|-------------|
| **Inexplorado** | Totalmente oscuro | Nunca visto por ningún aventurero o edificio |
| **Explorado** | Atenuado | Visto anteriormente pero no actualmente en línea de visión |
| **Visible** | Totalmente iluminado | Actualmente dentro de la línea de visión de un aventurero o edificio |

**Qué se dibuja y dónde.** Lo tuyo se dibuja siempre: edificios, héroes, aldeanos, recaudadores, caravanas y banderas de recompensa, también en terreno que nadie ve. Una guarida o unas ruinas antiguas se dibujan en cuanto se ha visto cualquier parte de ellas, y se quedan dibujadas. Desde entonces los héroes también conocen la guarida y pueden ir a por ella por su cuenta. Los monstruos solo se dibujan mientras un héroe los ve. Los portales de una grieta dimensional se dibujan como anillos de luz violeta en cuanto se ha visto su terreno.

### Fuentes de Visión

| Fuente | Rango de Visión |
|--------|-----------------|
| Castillo | 30 casillas |
| Aventurero (base) | 8 casillas |
| Mago (a distancia) | 12 casillas |
| Explorador (a distancia) | 11 casillas |
| Edificio defensivo (Torre de arqueros) | 16 casillas |
| Edificio regular | 7 casillas |
| Estructura de fortaleza enemiga | 10 casillas |

:::note[Visión de Aventureros a Distancia]
Los Magos y Exploradores ven exactamente hasta donde alcanzan sus ataques (12 y 11 casillas), para que los jugadores vean los objetivos que están atacando.
:::

---

## Generación de Mapas

Los mapas del modo libre se crean al azar cada vez:

1. Se distribuye el terreno
2. Se dan alturas al terreno: las montañas se elevan desde su base hacia el centro de la cordillera, las colinas suben hacia las montañas que rodean y las laderas se suavizan, así que las tierras altas se ven como pendientes y no como escalones. Un nivel cuyo mapa no trae alturas propias (el tutorial, el reino de la Demo, las expediciones) las obtiene de su terreno de la misma manera. Un edificio levantado en una ladera o en una montaña queda sobre suelo nivelado a la altura media de su planta.
3. El Castillo y su área de Pueblo se colocan en un punto aleatorio de la mitad central del mapa
4. Se dispersan cofres del tesoro por la naturaleza: 250 en un mapa de 1000 × 1000 casillas, menos en un mapa más pequeño en proporción a su superficie, nunca menos de 10
5. Las fortalezas enemigas se colocan lejos del Castillo

---

## Cofres del Tesoro

| Propiedad | Valor |
|-----------|-------|
| Cantidad inicial | 250 en un mapa de 1000 × 1000, en proporción en uno más pequeño, al menos 10 |
| Rango de oro | 20 ~ 55o |
| Ubicación | Áreas transitables fuera de los Pueblos |

Los aventureros recogen automáticamente los cofres del tesoro al pasar sobre ellos. Con la habilidad de investigación "Sentido del tesoro", el oro se incrementa en un +50%. Un cofre abierto se queda donde estaba, con la tapa echada hacia atrás, durante dos minutos de juego y luego desaparece. No impide construir, y el edificio que se coloca encima lo retira.
