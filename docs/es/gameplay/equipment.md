---
title: "Equipamiento y tiendas"
description: "¿Cuándo llega el dinero al tesoro?"
---

## ¿Cuándo llega el dinero al tesoro?

Los héroes pagan con su propio oro y solo una parte es tuya. Esa parte espera en la caja de la tienda hasta que un recaudador la lleva al castillo. Entonces ya puedes gastarla.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Edificios](buildings.md)  ·  [Investigación y habilidades](../systems/research.md)  ·  [Eventos aleatorios](../systems/events.md)

</nav>

1. Selecciona una tienda para ver su caja. Pasa el cursor sobre el oro, arriba, para ver cuánto hay en todas las cajas y cuánto llevan los recaudadores.

2. Para que vacíen primero una tienda, haz clic en **Recaudar ya** en su panel.

3. En la página Reino (K), *Oro retenido* muestra dónde está parado el oro. Haz clic en una línea para ir allí.

## Qué compran los héroes

Los héroes compran por su cuenta cuando se paran a 7 casillas o menos de un **Mercado** o una **Herrería**.

En un Mercado, en este orden:

1. Beben una poción de curación si están heridos
2. Compran un anillo contra la muerte (Mercado Nv. 3)
3. Compran pociones hasta llevar 3
4. Compran hasta 2 pociones de velocidad (Mercado Nv. 2)

En una Herrería compran el siguiente nivel de arma y el siguiente de armadura, si pueden pagarlos. Es un nivel por visita, hasta el nivel de la Herrería.

El castillo, los gremios normales y las posadas no venden nada.

:::note[Ingresos por Impuestos]
Te llevas el **20%** del oro que gastan los héroes (equipo, pociones, estudios) y del que ganan (monstruos muertos, cofres). Es el 30% durante una Subida de impuestos y nada durante un Mercado negro.
:::

## Sistema de equipamiento

Una **Herrería** vende armas y armaduras hasta su propio nivel. Los héroes compran cada nivel por separado.

| Nivel | ATQ del Arma | DEF de la Armadura | Precio del Arma | Precio de la Armadura |
|-------|-------------|-------------------|-----------------|----------------------|
| 1 | +3 | +2 | 100 de oro | 100 de oro |
| 2 | +6 | +4 | 200 de oro | 200 de oro |
| 3 | +9 | +6 | 300 de oro | 300 de oro |

## Consumibles

| Objeto | Precio | Efecto | Lleva cada héroe | Dónde |
|--------|--------|--------|------------------|-------|
| **Poción de curación** | 100 de oro | Recupera 40 PV | Hasta 3 | Mercado |
| **Hierba** | Gratis | Recupera 20 PV | Hasta 3 | Junto a las Casas de aldea |
| **Poción de velocidad** | 200 de oro | Más rápido durante 12 segundos | Hasta 2 | Mercado Nv. 2 |
| **Anillo contra la muerte** | 500 de oro | Bloquea un golpe letal | 1 | Mercado Nv. 3 |

- Por debajo del 50% de PV, un héroe usa primero una hierba, y una poción solo si no tiene hierbas.
- Las hierbas las cultivan los aldeanos. Un héroe recoge una ya crecida al pasar por encima.
- Un héroe sin hierbas ni pociones se desvía hasta 60 casillas para buscar una hierba. Si va a comprar pociones, recoge una por el camino si no está más lejos que el mercado.
- Un héroe que descansa, no tiene pociones y no puede pagar una recibe una de su gremio, como mucho cada 2 minutos.

## El oro del reino

### Cajas

- Tu parte va a la caja del edificio donde se gastó el oro. El impuesto del botín de un héroe va a la caja de su gremio. Un Mercado guarda también en su caja lo que gana por sí solo.
- En una caja caben 600 de oro. Lo que sobra se pierde. Si destruyen el edificio, también se pierde el oro de su caja.
- Una misión paga exactamente lo que contiene. El multiplicador de oro y los rasgos de los héroes solo cambian el botín y los cofres.

### Recaudadores

- Un recaudador va a la caja más llena que tenga al menos 40 de oro, toma hasta 400 y lo lleva al castillo.
- El castillo tiene un recaudador en el nivel 1, dos en el nivel 2 y tres en el nivel 3. Cada uno va a una caja distinta. El panel del castillo muestra dónde están.
- Los recaudadores huyen de los monstruos y nunca luchan. Dentro del castillo están a salvo.
- Si matan a uno, el oro que llevaba se queda allí en un cofre. Un minuto después sale otro del castillo.
- Una **Oficina de Impuestos** cuesta 280 de oro, y cada una cuesta más que la anterior. Tiene su propio recaudador, que lleva allí el oro, y entonces ya es tuyo. Si lo matan, llega otro a los 60 segundos.
- Los recaudadores que viven a 40 casillas o menos de una caja se turnan. Las cajas lejos del castillo quedan para la Oficina de Impuestos más cercana, así que construye una allí.

### Ajustes de impuestos

- Si desmarcas **Recaudar aquí** en el panel de un edificio, los recaudadores no pasan. Su caja se llena y lo que sobra se pierde.
- **Recaudar ya** envía allí primero al próximo recaudador libre, aunque haya poco oro.
- En la página Reino eliges cuánto debe tener una caja para que vaya un recaudador: 20, 40 o 150 de oro.
- También eliges a qué distancia de un monstruo huyen los recaudadores, las caravanas y la cuadrilla: 9, 6 o 4 casillas. Si huyen pronto pierdes menos, pero entra menos oro.
- *Política fiscal* cambia las dos cosas a la vez. *Segura*: solo cajas llenas, y huyen pronto. *Constante*: las rondas de siempre. *Codiciosa*: también cajas pequeñas, y huyen tarde.
- Si hay un monstruo cerca de una caja, los recaudadores la dejan para después.

### Puestos comerciales y caravanas

- Necesitas un castillo de nivel 2. Un Puesto comercial debe estar al menos a 45 casillas del castillo, en un sitio al que se llegue a pie. Puedes construir los que quieras, cada uno más caro que el anterior.
- Su caravana va hasta el castillo, descarga y vuelve. Cada viaje de ida y vuelta deja en la caja del puesto 0.6 de oro por casilla de distancia. Un puesto más lejano paga más, pero su caravana pasa más tiempo en peligro.
- Las caravanas avanzan 2.5 casillas por segundo, y 5 por un camino.
- Una caravana que ve a un monstruo huye al extremo más cercano de su camino y espera. Si la hieren, te avisan de dónde.
- Una caravana perdida se repone a los 80 segundos.

### Tiendas

- Un héroe va a la tienda más cercana que tenga algo nuevo para él. Si hay un monstruo a 8 casillas o menos de una tienda, cuenta como si estuviera 40 casillas más lejos.
- Los héroes solo pagan en el mostrador. Si la tienda cae, se llena o está en mejora mientras van de camino, no pierden nada.
- Una Biblioteca enseña un estudio por nivel. Cada héroe compra un estudio una sola vez.
- El panel de una tienda muestra cuánto gastaron allí los héroes, quién va de camino y los seis últimos clientes. También muestra las visitas en total, el viaje medio y los ataques.

## Páginas y capas del mapa

### Reino (K)

- Muestra el tesoro, los ingresos y los gastos, el oro en las cajas y en camino, las caravanas y las ventas de cada tienda. **Ver detalles** abre todas las cifras.
- *Requiere atención*: el castillo se puede mejorar, no hay ningún recaudador fuera, se ha perdido una caravana, hay un monstruo cerca de una tienda, una caja está llena o los héroes quieren algo que ningún edificio vende.
- *Oro retenido*: la caja más llena de las que has mandado omitir, las cajas con tan poco oro que nadie va a por él y la mayor recompensa que nadie ha aceptado en dos minutos.
- Haz clic en un nombre para seleccionarlo e ir allí.

### Registros (L)

- Los registros muestran a todos los héroes, la cuadrilla, los gremios, las obras y los ingresos. Puedes buscar y filtrar: héroes inactivos o heridos, gremios con sitio, edificios dañados, cajas con oro.
- Haz clic en una fila para verla en el mapa y doble clic para abrir sus detalles.
- Haz clic en el título de una columna para ordenar por ella, otra vez para invertir el orden y una tercera para volver al orden normal.

### Capas del mapa (M)

- *Suministros* dibuja un círculo alrededor de cada tienda, posada, templo y biblioteca. Un monstruo dentro del círculo espanta a los clientes.
- *Oro en tránsito* muestra el oro de cada caja, las rutas de los recaudadores y los caminos de las caravanas.
- *Obras* numera los trabajos de la cuadrilla en el orden en que los hará.
- *Amenazas conocidas* marca las guaridas que has encontrado. Una línea hasta el castillo significa que allí se está preparando un ataque.
- *Alcance de hechizos* muestra dónde puedes lanzar los hechizos reales.
- Verde está bien, ámbar pide un vistazo y rojo es un problema.

### Crónica (C)

- Guarda la información de la misión: la historia, cómo se gana o se pierde y qué puedes construir.
- Debajo está todo lo que ha pasado, lo más reciente primero, con la hora y un enlace al lugar. Caben 60 entradas. Después se borra la más antigua de las menos importantes.
- Puedes ver un solo tema: amenazas, héroes, oro, el castillo, consejos, eventos del reino o el registro de eventos.
- En Ajustes puedes quitar de los avisos los consejos y las noticias menores. Las pérdidas y los jefes siguen saliendo.

### Resultados

- Cuando termina una partida ves por qué ganaste o perdiste, los objetivos, tus héroes, el oro, los monstruos muertos, los edificios y el tiempo.
- Un nivel ganado puede tener tres marcas: cumpliste el objetivo, no murió más de uno de cada cuatro héroes y no perdiste ningún edificio. El tiempo no cuenta.
- **Guardar página de resumen** lo guarda como página web en la carpeta `recaps`, junto a los ajustes. Haz clic en la ruta para abrirla.

## Hallazgos opcionales

Un nivel puede esconder hasta dos. No hacen falta para ganar. Las tres misiones de la demo tienen uno, uno y dos.

- **Convoy de suministros**: un carro roto rodeado de monstruos. Aguanta seis minutos desde que lo encuentras. Mata a los monstruos y haz que llegue un héroe, y el tesoro gana 300 de oro.
- **Alijo vigilado**: su guardián aguanta el doble que los de su tipo. La corona pone por ti una misión de caza contra él. El cofre de 400 de oro es para los héroes.
- **Tesoro bajo una guarida**: está debajo de una guarida que no envía ataques. Destruye la guarida y queda un cofre de 500 de oro.

Solo te avisan cuando ya has visto el lugar. Después aparecen en *Opcional*, en la crónica.

En los niveles de la demo solo hay limos, ratas gigantes, goblins, arqueros goblin, lobos huargos, bandidos, brutos orcos y trols por el mapa. Allí los eventos aleatorios nunca traen más enemigos.

## Iconos y sonidos

- Donde pasa algo sale un icono pequeño: una compra, un cobro de impuestos, un héroe nuevo, un nivel, una reparación, un cofre abierto. Si el oro cambia de manos, muestra la cantidad, como `+120`.
- Una bandera dorada con una marca verde sobre un héroe: ha aceptado la misión. Una bandera gris con una cruz roja: la ha rechazado.
- Una guarida que prepara un ataque tiene un anillo rojo y un cuerno en el mapa, y un marco que parpadea en el minimapa. El cuerno, los tambores de guerra y los jefes se oyen desde cualquier sitio.
- Los demás sonidos se oyen menos cuanto más lejos están. Siempre se oye cuando cae uno de los tuyos.
- Selecciona a un héroe y arriba en su panel verás lo que dice. Así sabes si está herido, luchando, de camino, descansando, si le falta algo o si está libre.

## Jefes y monstruos

- Mientras hay un jefe en el mapa, la barra de estado muestra su salud, su fase y cuándo empieza la siguiente, su escudo, los efectos que tiene y los ataques que prepara, con los segundos que faltan.
- El mapa muestra dónde caerá cada uno de esos ataques, con los segundos.
- Los detalles de un jefe muestran los ataques de cada fase, su defensa, cuánto menos le duran las ralentizaciones y los silencios y cuándo se rompe su armadura.
- Si un jefe aparece fuera de la vista, te avisa un mensaje. Haz clic en él para ir allí.
- Pasa el cursor sobre la línea de objetivos para ver cada objetivo, obligatorio u opcional, y lo cerca que estás de perder.
- Los detalles de un monstruo dicen si dispara y desde qué distancia, su velocidad y su vista, cuánto daño hace a los edificios, qué efectos tienen sus ataques y qué los cura.
- Cuanto mejor es el equipo de un héroe hostil, más daño hace a las caravanas, los recaudadores y los obreros.

## Preparar una expedición

- Los detalles de una expedición dicen si el grupo está listo, cuántas habilidades de curación y de escudo ha aprendido y a qué tiendas de pociones y lugares de descanso puede llegar. Haz clic en un nombre para ir allí.
- Los datos se actualizan cada pocos segundos, y al momento cuando alguien se une, se recupera o sale.

## Sigue leyendo

- [¿Por qué se paró la obra?](buildings.md)
- [¿Dónde compro una investigación?](../systems/research.md)
- [¿Qué decisión puede esperar?](../systems/events.md)
- [Wayward Crown](../index.md)
