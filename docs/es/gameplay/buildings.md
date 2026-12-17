---
title: "Edificios"
description: "¿Por qué se paró la obra?"
---

## ¿Por qué se paró la obra?

1. Los edificios colocados empiezan como obras. La cuadrilla de la corona termina una a la vez, con ayuda de los constructores. Selecciona una obra para darle prioridad o cancelarla.

2. Hay obras en cola. La cuadrilla atiende un trabajo a la vez: abre la pestaña Reino (K) para fijar prioridad entre edificios nuevos, reparaciones y mejoras, o marca cualquier obra para construirla primero.

3. Los castillos pueden mejorarse. Cada nivel exige un pueblo mayor, héroes con vida e impuestos traídos a casa; selecciona el castillo para ver qué falta. Los niveles superiores añaden recaudadores, y el nivel 2 desbloquea el Puesto comercial, la Senda del castillo y la exploración real.

4. Tu castillo ya puede elegir una senda. Selecciónalo para comparar cada senda antes de tomar una decisión definitiva.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Equipamiento y Tiendas](equipment.md)  ·  [Investigación y Habilidades](../systems/research.md)  ·  [Mapas y Terreno](../systems/maps.md)

</nav>

Cámara: mantén pulsado el botón derecho del ratón y arrastra para moverte. Gira la rueda para acercar o alejar.

Elige una decoración para colocarla, o arrastra y suelta para pintar caminos. Usa Seleccionar → Mover para reubicar objetos. R gira, Esc cancela, Supr elimina la decoración elegida, y Ctrl+Z / Ctrl+Y deshacen o rehacen estilos sin borrar caminos nuevos. El editor de mapas comparte estas herramientas; las decoraciones colocadas en él no dan reembolso.

## Reglas de Colocación de Edificios

- No pueden colocarse sobre **agua** ni sobre terreno sin explorar
- Deben dejar al menos 3 casillas entre su borde y cualquier otro edificio
- No pueden colocarse a menos de 14 casillas del **Castillo**
- No pueden superponerse con **cofres del tesoro**, aventureros, enemigos ni Fortalezas Enemigas
- Se muestra una vista previa del plano al colocar (azul = construible, rojo = no construible)
- Un sitio rechazado se tacha con el motivo al lado; si falta oro, dice el precio y cuánto falta, y mientras el juego está ocupado la vista previa dice *Comprobando…* en vez de parecer construible. Al arrastrar un camino ves cuántas casillas pone y la primera que no puede, con el motivo (sin explorar, agua, ya es camino, terreno del castillo); al arrastrar una muralla, cada tramo que el oro alcanza en orden, el total y el primero que no puede alzarse
- *Aún sin desbloquear*, plegado bajo los botones de construcción, muestra cada edificio que aún no puedes colocar con para qué sirve y qué le falta: más adelante en este nivel, una senda del castillo aún posible, la de otra senda, no en este nivel o no en esta edición
- Los botones de construcción son filas cortas: la imagen, el nombre y el precio de cada edificio. Deja el puntero encima de uno para ver para qué sirve y qué hace, o activa *Detalles* junto a la búsqueda para ver su función bajo cada nombre; el juego recuerda tu elección

## Mejoras de Edificios

Algunos edificios pueden mejorarse hasta **Nv.3**:

- **Mercado** — Aumenta los ingresos
- **Herrería** — Ofrece equipamiento de nivel superior
- **Biblioteca** — Desbloquea habilidades de investigación más avanzadas
- **Cuartel**, **Torre del mago**, **Refugio del explorador**, **Puesto de guardia** (Nivel 3), **Gremio de Constructores** (Nivel 2) — Cada nivel desbloquea la investigación posterior del gremio
- **Posada** — Espacio para 3 / 4 / 5 huéspedes según el nivel, que se curan ×1 / ×1,2 / ×1,5 de rápido (el castillo y los edificios de clase alojan 3 al ritmo base)
- **Torre de arqueros** — Aumenta el poder de ataque
- **Templo**, **Almacén** — Efecto más fuerte; **Gremio de ladrones** — El Nv.2 desbloquea la investigación Hojas envenenadas (300g): el golpe de un ladrón envenena 5 s, 1 % de los HP máx. por segundo, sin acumularse; **Casa de aldea** — No se puede mejorar; **Muralla** — hasta Nv.2

Cada nivel añade un 50% del HP base del edificio. Mejorar conserva la proporción de salud del edificio (a medio HP antes, a medio HP después), así que no lo repara. Un edificio mejorado también se nota en el mapa: cada nivel añade más de lo que el edificio es (el mercado gana puestos y banderines, la herrería una segunda chimenea y armaduras en sus soportes, la biblioteca un globo terráqueo y después un telescopio), una muralla mejorada recibe un adarve techado y el castillo suma torres y, en su último nivel, un gran salón.

:::note[Coste de construcción]
Cada edificio de un tipo que ya tienes suma un 50% del precio base (el segundo cuesta 1,5×, el tercero 2×; salvo las decoraciones), y después se aplica el descuento de los Almacenes.
:::

## Daño y Reparación de Edificios

- Los edificios reciben daño de los enemigos y se destruyen cuando el HP llega a 0
- Los edificios dañados muestran una barra de salud; por debajo de la mitad de su salud echan humo oscuro por el tejado, y por debajo de un cuarto arden
- Los **Constructores** viajarán automáticamente a edificios dañados para repararlos
- Los edificios no se regeneran por sí solos
- **Obras**: un edificio que colocas es una obra hasta terminarse. Está en pie desde que se paga y puede ser atacado, defendido y reparado, pero no atiende a nadie, no recluta y no dispara hasta estar terminado. La cuadrilla de la corona termina una obra cada vez (20 de salud por segundo por cada obrero presente), la marcada *Construir esto primero* antes que la más antigua, y los constructores trabajan en las obras como en cualquier edificio dañado, atraídos primero por una obra prioritaria; ninguno trabaja con monstruos cerca, y un constructor vuelve a casa cuando llega uno. Cancelar una obra devuelve el 75 % de su precio; una obra destruida antes de terminarse (por monstruos o por un evento) te devuelve la mitad de lo pagado. Los caminos, las decoraciones y los edificios que coloca un mapa se terminan al instante, y los precios y la regla de un solo puesto comercial cuentan las obras. La cuadrilla se ve trabajar: sus obreros con el azul de la corona caminan del castillo a esa obra, martillean en su fachada y vuelven a casa cuando termina; la obra solo avanza cuando uno de ellos ha llegado, así que una obra lejana espera el camino. Los obreros descansan dentro del castillo mientras no hay trabajo. Un obrero corre a casa ante un monstruo y nunca lucha; un monstruo a su lado puede matarlo, y el castillo contrata a otro un minuto después, hasta que la cuadrilla vuelve a estar completa. El panel del castillo tiene una fila para la cuadrilla que dice dónde está cada obrero. El castillo mantiene dos obreros y uno más por cada nivel suyo por encima del primero, y todos hacen un trabajo cada vez, en este orden: la obra marcada primero; un edificio terminado por debajo del 30 % de su salud; la obra más antigua; la mejora en curso más antigua; cualquier edificio dañado, el peor primero. Una mejora también es trabajo: se paga al encargarla, el edificio sigue sirviendo a su nivel actual y el nivel sube cuando la cuadrilla ha hecho un trabajo igual a la mitad de la salud base del edificio. Un obrero repara 10 de salud por segundo y camina por un camino el doble de rápido. El resumen del reino fija el orden en que la cuadrilla toma sus obras: primero los edificios nuevos (lo habitual), primero las reparaciones o primero las mejoras; una obra marcada como prioritaria y un edificio muy dañado van antes que todo lo demás. En el mapa, una obra lleva una barra ámbar que se llena a medida que se construye, y un edificio en mejora una barra azul que se llena a medida que avanzan los trabajos (encima de su barra de salud si además está dañado). Los constructores trabajan en una mejora igual que en una obra: junto a la cuadrilla, o sin ella cuando la cuadrilla está ocupada en otra parte. La construcción y la reparación requieren un trabajador vivo que haya llegado al alcance de trabajo. Quienes caminan, huyen, están dentro del castillo o no encuentran camino no aportan progreso; una obra inaccesible espera. Los constructores normales reparan el castillo al llegar al alcance, y la cuadrilla real también repara edificios terminados según su política de obras. Los obreros de la cuadrilla aparecen en los registros, en la cuadrilla (tecla U), después de los constructores del gremio: haz doble clic en uno para ver dónde está y qué hace.

:::caution[Seguridad de los Residentes]
Cuando un edificio es destruido, todos los aventureros descansando en su interior son liberados inmediatamente al mapa. Asegúrate de tener suficientes Guardias y Torres de arqueros para proteger los edificios clave.
:::

## Castillo

El Castillo es el núcleo de tu asentamiento:

| Propiedad | Valor |
|-----------|-------|
| HP | 3000 |
| Radio de ocupación | 10 casillas |
| Rango de visión | 30 casillas al principio, luego 5 |
| Capacidad de alojamiento | 3 |

**Si el Castillo es destruido, la partida termina.**

## Niveles del castillo

El castillo tiene nivel. Fija cuántos recaudadores mantiene el castillo y qué desbloquea; no limita ni los héroes (cada gremio recluta hasta su propia capacidad) ni los niveles de edificio (cualquier edificio puede mejorarse hasta el nivel máximo de su tipo):

| Nivel | Recaudadores | Desbloquea | Para alcanzarlo |
|---|---|---|---|
| 1 Torreón | 1 | — | Inicio |
| 2 Castillo | 2 | El puesto comercial, la elección de la senda del castillo, el hechizo de exploración | 1200 de oro; 4 gremios y tiendas en pie, 3 héroes vivos, 1500 de oro en impuestos traídos a casa |
| 3 Palacio real | 3 | El siguiente paso de la senda | 3000 de oro; 8 gremios y tiendas en pie, un héroe que haya llegado al nivel 8, 1 fortaleza arrasada |

Selecciona el castillo para ver los requisitos del siguiente nivel y cuánto llevas de cada uno, y amplíalo con el botón cuando se cumplan. Un nivel nunca se pierde si después caen edificios.

## Hechizos reales

La corona tiene dos hechizos propios, pagados del tesoro, en un panel propio de Hechizos reales (se puede mover, soltar o cerrar como cualquier otro). Activa uno y haz clic en el mapa: un objetivo que no sirve se rechaza con el motivo y no cuesta nada. Los héroes siguen decidiendo por su cuenta; un hechizo no da órdenes a nadie. Con la exploración preparada, el mapa ilumina hasta dónde llega, y Q y W preparan los dos hechizos desde el teclado. Un reino que ha tomado una senda del castillo tiene además los hechizos propios de esa senda, cada uno desbloqueado por uno de sus edificios (la tabla de las sendas los enumera); E, R y T preparan del tercero al quinto del panel. Un hechizo que recae sobre todo el reino no necesita objetivo: su botón, o su tecla, lo lanza al instante.

| Hechizo | Se desbloquea con | Objetivo | Efecto | Coste | Listo de nuevo tras |
|---|---|---|---|---|---|
| Curación de urgencia | Un templo terminado | Un punto al alcance: todos los héroes heridos a 3 casillas de él que el castillo pueda ver (no los que descansan bajo techo) | Cada uno recupera al instante el 60% de su salud | 250 de oro | 3 minutos |
| Exploración | Un castillo de nivel 2 | Terreno desconocido a 70 casillas del castillo o a 30 de una torre de arqueros | Se revela el terreno en 8 casillas | 150 de oro | 2 minutos |

Posadas, pociones y el templo siguen siendo la forma más barata de curar, y una misión de exploración la más barata de cartografiar terreno que no corre prisa. La espera avanza con la velocidad del juego, se detiene en pausa y se guarda. El hechizo lanzado se ve en el mapa allí donde cae: una corona de luz sobre el héroe curado, un faro y anillos de luz que se extienden sobre el terreno explorado. Todo hechizo se lanza sobre un punto y actúa sobre el área que lo rodea, que el mapa muestra bajo el puntero mientras el hechizo espera. Un hechizo se lanza a 60 casillas del castillo, o donde diga su propia regla, y a 40 casillas de cada Torre Mágica Real terminada, un edificio que cualquier reino puede levantar desde el principio (240 de oro): el mapa ilumina ese alcance, y el área bajo el puntero se vuelve roja fuera de él.

## Resumen de Edificios

### Edificios de Reclutamiento

| Edificio | Coste | HP | Clase Reclutada | Descripción |
|----------|-------|-----|-----------------|-------------|
| **Cuartel** | 150g | 900 | Guerrero | Luchadores cuerpo a cuerpo de primera línea — recomendado construir primero |
| **Torre del mago** | 200g | 750 | Mago | Ataques mágicos a distancia |
| **Refugio del explorador** | 150g | 750 | Explorador | Ataques con arco a distancia, alto impulso de exploración |
| **Puesto de guardia** | 120g | 1050 | Guardia | Patrulla y protege edificios |
| **Gremio de Constructores** | 100g | 600 | Constructor | Repara edificios dañados |
| **Gremio de ladrones** | 140g | 650 | Ladrón | Ladrones codiciosos y evasivos; mejorable hasta Nv.3 (220g → 340g) |

:::tip[Mecánicas de Reclutamiento]
Cada edificio de reclutamiento puede alojar hasta **3** aventureros. Construye copias adicionales del mismo edificio para reclutar más. Se recluta un reemplazo unos 10 segundos después de que quede libre una plaza. El panel de un gremio dice cuántos de sus héroes viven allí y cuándo llega el siguiente, o que está lleno.
:::

### Edificios Comerciales

| Edificio | Coste | HP | Nivel Máx | Coste de Mejora | Descripción |
|----------|-------|-----|-----------|-----------------|-------------|
| **Mercado** | 300g | 600 | 3 | 400g → 600g | Paga 30g × su nivel cada 72 segundos de tiempo de juego |
| **Herrería** | 200g | 900 | 3 | 300g → 500g | Los aventureros compran armas y armaduras aquí |
| **Biblioteca** | 250g | 750 | 3 | 400g → 600g | Investiga habilidades que mejoran a los aventureros. Un héroe cuyo atributo principal no es la inteligencia gana otra tanta inteligencia con cada estudio |
| **Posada** | 120g | 600 | 3 | 200g → 350g | Proporciona alojamiento adicional |
| **Templo** | 220g | 750 | 3 | 300g → 450g | Cura a los aventureros heridos cercanos, más por nivel. Los héroes vienen a hacer una ofrenda: 8o por una bendición, un escudo del 15% de su salud durante 120s |
| **Almacén** | 260g | 700 | 3 | 350g → 500g | Abarata los edificios nuevos un 5% por nivel, hasta un 30% |
| **Casa de aldea** | 100g | 500 | 1 | — | Aloja aldeanos; cada uno mantiene una hierba creciendo junto a su casa y siembra otra cuando un héroe la recoge. El aldeano trabaja la tierra con una azada para sembrar; la hierba se ve como un brote hasta que ha crecido, y solo se recoge la hierba crecida. Los héroes llevan encima las hierbas que recogen, hasta 3, y mastican una cuando están heridos: cura 20 PV, la mitad que una poción. Una vez al día, al anochecer o de noche (según el reloj del juego, aunque no se muestren el día y la noche), un aldeano sin otra cosa que hacer puede ir a una Posada o un Templo terminados a 100 casillas de su casa como mucho, quedarse unos 12 segundos en la puerta y dejar 3 de oro en su caja, por una cerveza en la posada o como ofrenda en el templo; los recaudadores llevan ese oro al castillo como el de cualquier otra caja. Los aldeanos también abren caminos: de uno en uno unen cada edificio al que no llega ningún camino, el más cercano a su casa primero, con los caminos junto al castillo, hasta que todos tienen el suyo. |
| **Puesto comercial** | 320g | 500 | 1 | — | Los que se quiera, cada uno más caro que el anterior, al menos a 45 casillas del castillo: su caravana va al castillo y vuelve, y cada viaje de ida y vuelta deja 0,6o por cada casilla entre el puesto y el castillo en su caja. Necesita un castillo de nivel 2 |
| **Oficina de Impuestos** | 280g | 650 | 1 | — | Mantiene un recaudador propio: vive aquí y trae aquí lo que recauda. Si cae, otro ocupa su puesto tras 60s |

### Edificios Defensivos

| Edificio | Coste | HP | Nivel Máx | Coste de Mejora | Descripción |
|----------|-------|-----|-----------|-----------------|-------------|
| **Torre de arqueros** | 250g | 150 | 3 | 300g → 500g | Ataca automáticamente a enemigos en un radio de 20 casillas, 2 más por cada nivel por encima del 1 (daño 16 + 8 × (Nv − 1)) |
| **Muralla** | 90g | 1400 | 2 | 140g | Tramo de muralla: barato y muy resistente. Los tramos y las puertas se pegan en hileras, y cada tramo cuesta lo mismo |
| **Puerta** | 160g | 1000 | 2 | 220g | El paso a través de una muralla: la gente de la corona lo cruza, los monstruos no. Una puerta va en un tramo recto de muralla, nunca en una esquina. La gente de la corona la encuentra desde cualquier parte: sale por ella aunque esté al otro lado del pueblo, y rodea un pueblo amurallado que se interponga en su camino. |
| **Torre Mágica Real** | 240g | 700 | 1 | — | Lleva los hechizos reales de la corona: pueden lanzarse a 40 casillas de ella, igual que a 60 casillas del castillo |
| **Taberna** | 160g | 600 | 1 | — | Los héroes pasan aquí su tiempo libre: 12o, y después golpean un 25% más fuerte durante 60s |
| **Casa de baños** | 140g | 500 | 1 | — | Los héroes pasan aquí su tiempo libre: 10o por un 30% de su salud, y se lavan el veneno, la lentitud y la debilidad |
| **Arena** | 260g | 900 | 1 | — | Los héroes combaten aquí en su tiempo libre: 25o por 30 de experiencia y 1 de renombre para el reino. Requiere el castillo en el nivel 2 |
| **Instituto de Hechizos** | 320g | 700 | 3 | 480g → 720g | Aquí se investigan los hechizos. Un héroe de nivel 3 o más, de cualquier clase, viene a aprender cada uno para el que tenga inteligencia y oro. En su primer nivel se investigan dos hechizos y uno más por cada nivel siguiente. Requiere el castillo en el nivel 2 |
| **Torre de escarcha** | 200g | 600 | 1 | — | Ralentiza a los monstruos a 8 casillas o menos durante 8s, cada 6s. No hiere a ninguno |
| **Almenara** | 150g | 500 | 1 | — | Ve a 30 casillas. Una bandera de defensa o de aviso a 12 casillas o menos atrae más a los héroes. No dispara |
| **Altar de purificación** | 180g | 450 | 1 | — | Lava el veneno, la lentitud y la debilidad de los héroes a 7 casillas o menos, cada 8s. No cura salud |
| **Salón enano** | 320g | 900 | 1 | — | Aquí llegan los enanos. Cuando no tienen nada que hacer bajan a una mazmorra que la corona conoce, cavan un bastión junto a la escalera, lo amueblan y levantan forjas; descansar allí los cura. Lo que forjan se compra aquí o a cualquier enano. Requiere el castillo en el nivel 2 |
| **Arboleda druida** | 280g | 700 | 1 | — | Aquí llegan los druidas. Cuando no tienen nada que hacer plantan retoños, arbustos y flores en el terreno abierto alrededor de la arboleda; un retoño crece hasta ser un roble joven. Requiere el castillo en el nivel 2 |

**Murallas y puertas**: Los tramos de muralla y las puertas se pegan unos a otros, a 9 casillas en cualquiera de los ejes, de modo que una hilera no deja paso; cualquier otro edificio guarda su distancia, y cada tramo cuesta lo mismo por muchos que haya. Con uno en la mano, arrastra en el mapa para tender una hilera (un clic coloca un tramo; cada tramo va a la cuadrícula de murallas del reino, así que siempre quedan alineados y las murallas empezadas por separado se encuentran); las siluetas muestran la hilera unida tal como quedará, en rojo a partir de donde no alcanza el tesoro, con el precio de la hilera, y la herramienta sigue en la mano. El paso de una puerta, de tres casillas de ancho a través de su muralla, es para la gente de la corona: los monstruos buscan camino como si fuera muralla y tienen que derribar un tramo para entrar. Un tramo se dibuja como muralla lisa según los lados por los que está unido, con un poste solo donde la muralla termina, gira o se cruza con otra, y una puerta según la dirección de su muralla. Un tramo de muralla no atrae a ningún guardia; una puerta sí. Una puerta pedida sobre un tramo de muralla en pie ocupa su lugar: el tramo se derriba como cualquier edificio, con parte de su precio de vuelta, y la puerta se levanta en su sitio.

### Edificios Decorativos

| Edificio | Coste | HP | Descripción |
|----------|-------|-----|-------------|
| **Fuente** | 80g | 300 | Decoración |
| **Jardín** | 60g | 300 | Decoración |
| **Campanario** | 70g | 300 | Decoración |
| **Camino** | 0g | — | Se pinta sobre el terreno arrastrando; coste de movimiento 1, igual que la pradera |

## Sendas del castillo

El botón de mejora del castillo abre el menú del castillo y detiene el juego: el nivel siguiente con su precio y lo que trae, cada requisito con una imagen y si el reino lo cumple, y en el nivel 2 la senda (en el nivel 3 su especialidad) con una imagen en cada opción. Elegir una muestra lo que hace; **Mejorar** sube el castillo y toma la opción, **Cancelar** no cambia nada, y el juego sigue en ambos casos. El castillo no sube sin su elección: la mejora espera hasta que se elija una. Con el castillo a nivel 2, selecciónalo para elegir la senda del reino. La elección es para siempre: el primer clic en una senda vuelve a preguntar, el segundo la toma, y nunca se cambia por otra. Una senda cambia lo que valoran los héroes y lo que cuestan las cosas, desbloquea edificios, héroes, habilidades e investigación propios y da un paso más con el castillo a nivel 3. Entonces la senda elige además una especialidad, una de las pocas que ofrece y para siempre, con los mismos dos clics: cada una da algo y tiene su precio, y las líneas de abajo dicen ambas cosas. **Comparar sendas…** en el panel del castillo abre una ventana con todas las sendas lado a lado: su edificio con su coste y su vida, lo que hacen distinto los héroes, su precio, su paso en el nivel 3 y si se puede tomar ya; mirar no cuesta nada, y tomar una senda allí son los mismos dos clics. La ventana sigue abierta mientras el juego continúa, se seleccione lo que se seleccione, y se puede agrandar o maximizar. Cada tarjeta enumera además las habilidades de los héroes de la senda (gratis, con el nivel, la espera entre usos y lo que hace cada una), los edificios donde los héroes gastan su propio oro, y su investigación y hechizos reales con su precio para el tesoro y lo que hace cada uno.

Los edificios de una senda solo se construyen en esa senda, tantos como pague el tesoro: como cualquier otro edificio, cada uno cuesta la mitad de su precio base más por cada uno de su tipo que ya esté en pie; la lista de edificios de un nivel no los oculta. Un guardia invocado no es un héroe: no ocupa plaza de reclutamiento, no abre cofres y sus muertes no pagan a nadie; se deshace cuando se acaba su tiempo, cae su Osario (o el Nigromante que lo alzó) o el tesoro no puede pagar. El sabueso de un Guardián de Bestias es su compañero y tampoco es un héroe: no le cuesta nada al tesoro y se queda mientras viva su guardián, que llama a otro un rato después de que caiga uno. Un tesoro que no puede pagar el próximo mantenimiento de los guardias lo avisa un pago antes, en la crónica y el resumen del reino.

<!-- castle-paths-content:begin (written by tools/path_docs.py from the game's data; do not edit) -->
- **Guardián** — Un muro vale más que una bravata. El Bastión vende pociones más baratas y protege a los defensores cercanos. Los héroes permanecen más cerca del pueblo y prefieren las misiones de defensa. *Héroes*: Exploran un 20% más cerca de casa y prefieren un 30% más las misiones de defensa. *Precio*: Las expediciones tardan más en reunirse y las misiones lejanas exigen más oro. *Con el castillo a nivel 3*: El castillo y las torres de arqueros reciben un 25% menos de daño. *Especialidades (una, con el castillo a nivel 3)*: **Misericordia** — Da: Curación en posadas y templo +30% · Recuperación de los héroes al descansar +25%. Precio: Precios de las tiendas +15%. **Línea de defensa** — Da: Daño que recibe el castillo -25% → -40% · Daño recibido por torres de arqueros -25% → -40% · Prioridad en misiones de defensa +30% → +60%. Precio: Alcance de exploración de los héroes -20% → -35% · Valor de las misiones de caza -20%.
- **Tierras salvajes** — Los muros crían rodillas blandas. Alzado entre la maleza, el Campamento salvaje vende pociones y ofrece descanso sobre el terreno. Los héroes vagan más lejos y prefieren las misiones de exploración. *Héroes*: Exploran un 25% más lejos y prefieren un 30% más las misiones de exploración. *Precio*: Las posadas y los templos del pueblo curan más despacio, y las tiendas cuestan un 10% más. *Con el castillo a nivel 3*: Los héroes se alejan un 50% más del castillo. *Especialidades (una, con el castillo a nivel 3)*: **Senderos lejanos** — Da: Alcance de exploración de los héroes +50% → +90% · Prioridad en misiones de exploración +30% → +60%. Precio: Curación en posadas y templo -30% → -45%. **Fuego del campamento** — Da: Recuperación de los héroes al descansar +25% · Precios de las tiendas +10% → 0%. Precio: Alcance de exploración de los héroes +50% → +25%. **La Manada** — Da: Salud del compañero +40%. Precio: Espera para invocar otro compañero +50%.
- **No muerto** — Los vivos regatean; los muertos cumplen turno. El Osario mantiene hasta tres guardias esqueleto que patrullan y combaten en las cercanías durante un tiempo. *Héroes*: Sin cambios. Los guardias esqueleto no son héroes: sin paga, sin misiones, sin plaza en un gremio. *Precio*: Cada guardia exige mantenimiento del tesoro y se deshace en polvo si queda impagado; los héroes vivos se recuperan más despacio al descansar. *Con el castillo a nivel 3*: Hasta 5 guardias, y cada uno dura un 50% más. *Especialidades (una, con el castillo a nivel 3)*: **La Hueste** — Da: Guardias por osario 5 → 7. Precio: Recuperación de los héroes al descansar -25% → -40%. **La larga vigilia** — Da: Duración de guardias invocados +50% → +150%. Precio: Parte del tesoro en impuestos -10%.
- **Orden** — La virtud es un libro de cuentas cuadrado. La parte del tesoro en los impuestos sube un 15%, el Puesto de Peaje cobra peaje por los edificios cercanos, y Alguaciles y Guardacaminos guardan el orden. *Héroes*: Prefieren un 20% más las misiones de defensa y un 20% menos las de exploración. *Precio*: Los héroes valoran menos las misiones de exploración. *Con el castillo a nivel 3*: La parte del tesoro en los impuestos sube a +25%. *Especialidades (una, con el castillo a nivel 3)*: **El Libro Mayor** — Da: Parte del tesoro en impuestos +25% → +40%. Precio: Precios de las tiendas +10%. **La Guardia** — Da: Prioridad en misiones de defensa +20% → +50% · Daño que recibe el castillo -15% · Daño recibido por torres de arqueros -15%. Precio: Prioridad en misiones de exploración -20% → -40%.
- **Valor** — La sangre compra lo que ninguna plegaria logró jamás. Los héroes prefieren las misiones de caza, las expediciones se reúnen antes, los héroes pagan por instruirse en el Salón de Guerra en sus ratos libres y la Intendencia vende pociones. *Héroes*: Prefieren un 30% más las misiones de caza; las expediciones esperan un 25% menos para reunirse. *Precio*: La parte del tesoro en los impuestos se reduce un 10%. *Con el castillo a nivel 3*: Los héroes prefieren un 50% más las misiones de caza. *Especialidades (una, con el castillo a nivel 3)*: **Gloria** — Da: Valor de las misiones de caza +50% → +80% · Coste de misiones lejanas -20%. Precio: Parte del tesoro en impuestos -10% → -20%. **La Vanguardia** — Da: Espera de reunión de expediciones -25% → -50% · Recuperación de los héroes al descansar +20%. Precio: Prioridad en misiones de defensa -20%.
- **Arcano** — ¿Para qué sangrar cuando el rayo obedece? Los hechizos reales se recargan un 25% más rápido, la Aguja fulmina a los monstruos cercanos, y Espadachines Arcanos y Adeptos combaten con luz. *Héroes*: Sin cambios. *Precio*: El castillo y las torres de arqueros reciben un 15% más de daño. *Con el castillo a nivel 3*: Los hechizos reales se recargan un 40% más rápido. *Especialidades (una, con el castillo a nivel 3)*: **El Cónclave** — Da: Recarga de hechizos reales -40% → -55%. Precio: Parte del tesoro en impuestos -10%. **Las Salvaguardas** — Da: Daño que recibe el castillo +15% → -5% · Daño recibido por torres de arqueros +15% → -5%. Precio: Recarga de hechizos reales -40% → -30%.
- **Comercio** — La moneda corre más deprisa que el acero. Las caravanas pagan un 25% más por viaje de ida y vuelta, las tiendas cuestan un 10% menos y los Contratos de Flete del Depósito elevan aún más el beneficio. Escoltas y Caravaneros guardan los caminos. *Héroes*: Sin cambios. *Precio*: Las misiones lejanas exigen más oro. *Con el castillo a nivel 3*: Las caravanas pagan un 50% más por viaje de ida y vuelta. *Especialidades (una, con el castillo a nivel 3)*: **Las Caravanas** — Da: Ingresos por viaje de caravana +50% → +80%. Precio: Precios de las tiendas -10% → 0%. **El Bazar** — Da: Precios de las tiendas -10% → -20% · Parte del tesoro en impuestos +10%. Precio: Ingresos por viaje de caravana +50% → +30%.
- **Tiranía** — El miedo sale más barato que el consentimiento. La parte del tesoro en los impuestos sube un 25%, la Oficina de Tributos saquea las cajas cercanas sin recaudador, e Inquisidores y Ejecutores mantienen el pueblo en silencio. *Héroes*: Sin cambios. *Precio*: Los héroes se recuperan un 15% más despacio al descansar y las tiendas cuestan un 10% más. Los edictos y las cajas incautadas siembran rencor: exige demasiado a un héroe y abandonará el reino. *Con el castillo a nivel 3*: La parte del tesoro en los impuestos sube a +40%. *Especialidades (una, con el castillo a nivel 3)*: **Extorsión** — Da: Parte del tesoro en impuestos +40% → +60%. Precio: Recuperación de los héroes al descansar -15% → -30%. **Mano de Hierro** — Da: Prioridad en misiones de defensa +30% · Daño que recibe el castillo -15% · Daño recibido por torres de arqueros -15%. Precio: Parte del tesoro en impuestos +40% → +30%.

El contenido propio de una senda: sus edificios solo se levantan en esa senda, cada uno recluta una clase de héroe propia con una habilidad activa, y su investigación se compra en esos edificios. Cada héroe de una senda lanza su habilidad desde el nivel 1: a la mitad de su fuerza hasta el nivel 3, a tres cuartos desde el nivel 4 y con toda su fuerza desde el nivel 7.

| Senda | Sus edificios | Sus habilidades | Su investigación | Hechizos reales |
|---|---|---|---|---|
| **Guardián** | Bastión: 380 de oro, 1400 PV. Vende pociones al 80% del precio habitual. Los héroes que defienden el pueblo a 10 casillas o menos solo reciben el 80% del daño. · Recluta Caballero del Escudo (máx. 3)<br>Santuario: 320 de oro, 800 PV. Cura a los héroes heridos a 9 casillas o menos un 8% de su salud cada 10s · Recluta Hospitalario (máx. 3) | Caballero del Escudo — Escudo del Juramento, Juramento del Sustituto, Al Rescate<br>Hospitalario — Plegaria Sanadora | Escudos torre — Caballero del Escudo: +4 de DEF.<br>Golpe de escudo — Caballero del Escudo: +3 ATQ.<br>Tejido protector — Caballero del Escudo: Escudo de juramento +20% (tope del 50% de PV del lanzador); misma duración, sin acumular.<br>Instrucción de Baluarte — El aura protectora del Bastión alcanza 5 casillas más.<br>Cirugía de Campaña — Santuario y Plegaria Sanadora curan un 50 % más.<br>Juramento del sanador — Hospitalario: +3 de DEF.<br>Disciplina curativa — Hospitalario: habilidades de curación personal +20%; la curación común no cambia.<br>Armadura del sanador — Hospitalario: +2 DEF. | Mano de la Misericordia (400 de oro) [Santuario] — Actívalo y haz clic en terreno que ya hayas visto: cada héroe herido a 5 casillas o menos recupera el 35 % de su salud.<br>Guarda protectora (350 de oro) [Bastión] — Selecciónalo y haz clic en terreno explorado: durante 30 segundos, los héroes a 5 casillas o menos reciben un 40% menos de daño. |
| **Tierras salvajes** | Campamento salvaje: 260 de oro, 600 PV. Vende pociones y permite que los héroes descansen fuera del pueblo. · Recluta Batidor (máx. 3)<br>Refugio de Bestias: 280 de oro, 700 PV. Recluta Guardián de Bestias (máx. 3) | Batidor — Marca del Cazador<br>Guardián de Bestias — Ataque del Halcón, Rastreo de Senda, Compañero Bestia, Cobertura del Compañero, Auxilio Herbal | Vuelo certero — Batidor: +4 de ATQ.<br>Saber de Sendas — Los héroes exploran un 15% más lejos del castillo.<br>Remedios de Hierbas — Las posadas y el templo vuelven a curar a velocidad completa.<br>Pieles de bestia — Guardián de Bestias: +3 de DEF.<br>Adiestramiento de manada — Los sabuesos, osos y halcones vivos del Guardián de Bestias ganan +2 ATQ mientras su amo viva. Sin invocaciones extra ni cambio de mantenimiento.<br>Guardia de bestias — Guardián de Bestias: +3 DEF. | Ojo del bosque (200 de oro) [Campamento salvaje] — Selecciónalo y haz clic a 100 casillas del castillo o a 60 de un campamento salvaje: revela 10 casillas y mantiene visión despejada durante 80 segundos, monstruos incluidos.<br>Barrera de zarzas (300 de oro) [Refugio de Bestias] — Selecciónalo y haz clic en terreno explorado: durante 40 segundos, los monstruos a 5 casillas o menos se mueven a la mitad de velocidad. |
| **No muerto** | Osario: 350 de oro, 900 PV. Alza un guardia esqueleto cada 60s (máx. 3). Mantenimiento: 6o por guardia cada 20s. · Recluta Caballero Sepulcral (máx. 3)<br>Cripta: 300 de oro, 750 PV. Recluta Nigromante (máx. 3) | Caballero Sepulcral — Armadura de Hueso<br>Nigromante — Sello Marchito, Guardia de Huesos, Deuda del Alma | Coraza imperecedera — Caballero Sepulcral: +4 de DEF.<br>Pacto Sepulcral — El mantenimiento de los guardias invocados se reduce a la mitad.<br>Atadura de Médula — Cada Osario mantiene 1 guardia adicional.<br>Tomos prohibidos — Nigromante: +5 de ATQ. | Llamada a los muertos (300 de oro) [Osario] — Selecciónalo y haz clic en tu Osario: alza 2 guardias adicionales por encima de su límite habitual durante 120 segundos. Siguen pagando mantenimiento normal. Elige un punto: afecta a todos los objetivos a 3 casillas o menos.<br>Velo del inframundo (300 de oro) [Cripta] — Selecciónalo y haz clic en terreno explorado: cada héroe y guardia invocado a 5 casillas o menos gana un escudo del 30% de sus PV máx. durante 24 segundos.<br>Pacto de muerte (150 de oro) [Cripta] — Selecciónalo y haz clic en un héroe visible: durante 120 segundos, un golpe mortal lo deja en pie con un 30% de PV una vez. Activa un cobro adicional de 300 de oro al tesoro; si la corona no puede pagarlo, el héroe cae. Elige un punto: afecta a todos los objetivos a 3 casillas o menos. |
| **Orden** | Alguacilazgo: 320 de oro, 950 PV. Recluta Alguacil (máx. 3)<br>Puesto de Peaje: 260 de oro, 600 PV. Cobra un peaje de 3o por cada edificio a 14 casillas o menos y lo deposita en su caja cada 60s. · Los recaudadores entregan aquí los impuestos cobrados en lugar de llevarlos hasta el castillo. · Recluta Guardacaminos (máx. 3) | Alguacil — Cerco, Orden de Formar, Ronda de Alarma<br>Guardacaminos — Escolta de Convoy | Padrón Fiscal — Las cajas de los edificios guardan un 50% más de oro.<br>Patrullas de Caminos — Los recaudadores llevan un 50% más de oro por viaje.<br>Órdenes permanentes — Alguacil: +3 de ATQ.<br>Instrucción de ballesta — Guardacaminos: +4 de ATQ. | Sello Protector (300 de oro) [Alguacilazgo] — Selecciónalo y haz clic en uno de tus edificios: durante 40 segundos recibe un 60% menos de daño de los ataques de monstruos. Elige un punto: afecta a todos los objetivos a 3 casillas o menos.<br>Red de Vigilancia (250 de oro) [Puesto de Peaje] — Selecciónalo y haz clic a 80 casillas del castillo o a 40 de un puesto de peaje: revela y vigila 8 casillas durante 60 segundos, mientras los monstruos a 5 casillas o menos reciben un 25% más de daño. |
| **Valor** | Salón de Guerra: 340 de oro, 1000 PV. Los héroes pueden instruirse aquí en sus ratos libres: 20o por 40 EXP. · Recluta Juramentado (máx. 3)<br>Intendencia: 280 de oro, 700 PV. Vende pociones · Vende pertrechos de asalto por 60o: los próximos 20 golpes de un héroe contra el muro de una fortaleza pegan 2 veces más fuerte · Recluta Abanderado (máx. 3) | Juramentado — Golpe Desgarrador, Asalto a los Muros, Frenesí de Sangre<br>Abanderado — Rugido Indomable | Instrucción de Guerra — Los héroes ganan un 20% más de EXP por cada baja.<br>Sala de Trofeos — Las bajas sueltan un 15% más de oro.<br>Juramento de sangre — Juramentado: +5 de ATQ.<br>Guardia del estandarte — Abanderado: +3 de DEF.<br>Provisión de asedio — Abanderados abastecidos: +25% de daño contra muros de fortalezas; cada golpe sigue consumiendo 1 suministro de asalto. | Bendición del Caudillo (350 de oro) [Salón de Guerra] — Selecciónalo y haz clic en terreno explorado: durante 30 segundos, los héroes a 5 casillas o menos infligen un 30% más de daño.<br>Marca de Asedio (300 de oro) [Intendencia] — Selecciónalo y haz clic en una fortaleza enemiga descubierta: durante 40 segundos, los héroes le infligen un 50% más de daño. Elige un punto: afecta a todos los objetivos a 3 casillas o menos. |
| **Arcano** | Academia: 360 de oro, 850 PV. Recluta Espadachín Arcano (máx. 3)<br>Aguja: 300 de oro, 650 PV. Golpea cada 8s al monstruo más cercano a 9 casillas o menos por 14 · Conduce el Sello del Trueno mientras está enlazada (a 45 casillas o menos del castillo o de una Aguja enlazada). Cada Aguja enlazada tras la primera aumenta el coste del sello en un 15%. · Recluta Adepto (máx. 3) | Espadachín Arcano — Luz Desgarradora, Paso de Fase, Réplica Rúnica<br>Adepto — Guarda Rúnica | Sintonía Telúrica — Los hechizos reales cuestan un 20% menos de oro.<br>Atadura Rúnica — Las habilidades activas de los héroes se recargan un 15% más rápido.<br>Filo rúnico — Espadachín Arcano: +4 de ATQ.<br>Cristal de enfoque — Adepto: +5 de ATQ. | Carta Estelar (300 de oro) [Academia] — Selecciónalo y haz clic en cualquier punto del mapa, explorado o no: revela todo el terreno a 12 casillas o menos.<br>Sello del Trueno (350 de oro) [Aguja] — Selecciónalo y haz clic en terreno explorado a 30 casillas o menos de una Aguja: cada monstruo a 3 casillas o menos pierde un 30% de sus PV máx. (10% en jefes con nombre), hasta un máximo de 200. Nunca da el golpe de gracia; el acero remata la faena.<br>Velo Arcano (200 de oro) [Academia] — Selecciónalo y haz clic en un héroe visible: otorga un escudo del 50% de sus PV máx. durante 30 segundos. Elige un punto: afecta a todos los objetivos a 3 casillas o menos. |
| **Comercio** | Gremio Mercantil: 360 de oro, 900 PV. Recluta Escolta (máx. 3)<br>Depósito: 280 de oro, 750 PV. Investiga Contratos de Flete: aumenta en un 20% los ingresos por viaje de las caravanas. · Las caravanas descargan aquí si queda más cerca de su Puesto comercial que el castillo, ingresando en esta caja el pago por casilla recorrida. · Vende pociones · Recluta Caravanero (máx. 3) | Escolta — Guardia de la Carga, Marcha Forzada, Servicio de Escolta<br>Caravanero — Marca de Ruta | Cartas de Comercio — Los viajes de ida y vuelta de las caravanas pagan un 20% más de oro.<br>Compra al por Mayor — Los edificios cuestan un 10% menos de oro.<br>Acero a sueldo — Escolta: +3 de DEF.<br>Curtido en el camino — Caravanero: +3 de DEF.<br>Contratos de Flete — Los viajes de ida y vuelta de las caravanas pagan un 20% adicional de oro. | Pacto Dorado (200 de oro) [Gremio Mercantil] — Lanzamiento instantáneo, sin objetivo: durante 60 segundos tus recaudadores, caravanas y cuadrilla real reciben un 75% menos de daño de los monstruos.<br>Traslado Urgente (150 de oro) [Depósito] — Lanzamiento instantáneo, sin objetivo: cada recaudador en ruta teletransporta el oro que lleva directo al tesoro y prosigue su ronda. La tarifa es la misma, por flaca que esté la bolsa. |
| **Tiranía** | Tribunal: 360 de oro, 1000 PV. Recluta Inquisidor (máx. 3)<br>Oficina de Tributos: 300 de oro, 800 PV. Incauta las cajas de los edificios a 12 casillas o menos cada 60s y envía el 85% directo al tesoro. · Recluta Ejecutor (máx. 3) | Inquisidor — Marca del Terror, Juramento de Hierro<br>Ejecutor — Veredicto de Cadenas | Tributo de Hierro — La Oficina de Tributos conserva el 100% de cada moneda que incauta.<br>Reinado del Miedo — El castillo y las torres de arqueros reciben un 15% menos de daño.<br>Edicto de celo — Inquisidor: +4 de ATQ.<br>Cota pesada — Ejecutor: +4 de DEF. | Edicto del Tirano (300 de oro) [Tribunal] — Lanzamiento instantáneo, sin objetivo: durante 40 segundos el castillo y todos los edificios reciben un 40% menos de daño de los monstruos. Los héroes que descansan solo curan al 50% de su ritmo; bajo el edicto nadie descansa.<br>Leva de Guerra (100 de oro) [Oficina de Tributos] — Lanzamiento instantáneo, sin objetivo: incauta hasta la última moneda de las cajas de tus edificios y la envía directo al tesoro. Durante los siguientes 120 segundos, la parte de la corona en el gasto y botín de los héroes cae al 50% de lo habitual.<br>Marca del Silencio (250 de oro) [Tribunal] — Selecciónalo y haz clic en terreno explorado: durante 30 segundos, los monstruos a 2 casillas o menos infligen un 50% menos de daño y los jefes con nombre no pueden usar habilidades (los jefes se sacuden la marca antes). |
<!-- castle-paths-content:end -->

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embellecer la ciudad

Dieciséis decoraciones cuestan 10, 25 o 50 de oro cada una a precio fijo. Ocho estilos de camino son gratuitos. Mover, girar y recolorear es gratis; retirar reembolsa la mitad de lo pagado, redondeado a la baja por objeto.

Solo estético: sin servicios, colisión, ingresos ni bonificaciones de combate. Mover y girar es gratis. Aun así, cada decoración ve un poco a su alrededor según su tamaño (3 casillas la pequeña, 4 la mediana, 5 la grande): los monstruos de esa zona aparecen en el mapa y la niebla se disipa como alrededor de un edificio. En la lista, el precio va junto a cada nombre.

Fuentes, jardines y campanarios aparecen con icono y precio en Embellecimiento → Decoraciones. Al seleccionarlos usan la colocación normal de edificios y conservan efectos, precio y reglas de desbloqueo. El camino estándar está en Caminos gratuitos.

Elige una decoración para colocarla, o arrastra y suelta para pintar caminos. Usa Seleccionar → Mover para reubicar objetos. R gira, Esc cancela, Supr elimina la decoración elegida, y Ctrl+Z / Ctrl+Y deshacen o rehacen estilos sin borrar caminos nuevos. El editor de mapas comparte estas herramientas; las decoraciones colocadas en él no dan reembolso.

Los estilos gratuitos mantienen la velocidad estándar del camino. Arrastra y suelta para pintar; borrar un estilo deja intacto el camino. La superficie se adapta a pendientes y desniveles.

El rombo verde indica una entrada conectada al castillo por carretera. El amarillo indica acceso a pie. Un tramo continuo se vuelve verde si conecta con el castillo.

↺ Últimos 6 tipos construidos · ★ 6 tipos más pedidos en esta partida

| Decoraciones | Oro |
| --- | --- |
| Cenador (2×2) | 25 |
| Pabellón mirador (3×3) | 50 |
| Monumento (2×2) | 25 |
| Bandera del gremio (1×1) | 10 |
| Quiosco de avisos (2×2) | 25 |
| Bancos (2×1) | 25 |
| Pérgola (2×2) | 25 |
| Parterre con setos (2×2) | 25 |
| Pozo ornamental (1×1) | 10 |
| Santuario pequeño (1×1) | 10 |
| Arco festivo (3×1) | 50 |
| Macetas (1×1) | 10 |
| Carro de cosecha (2×1) | 25 |
| Esfera armilar de latón (2×2) | 25 |
| Poste con farol (1×1) | 10 |
| Palomar de patio (1×1) | 10 |

Caminos gratuitos: Tierra apisonada, Grava, Adoquines, Losas, Ladrillo rojo, Pavimento claro, Piedras con hierba, Pasarela de madera.
<!-- town-beautification:end -->

**Alquimista · Gremio de alquimia** — 230 Oro, HP 750, Lv.2 → 320, Lv.3 → 480. Alcance de 8 casillas. Prioriza quitar solo el veneno de aliados. El veneno cubre radio 2, hasta 8 enemigos durante 5s a 4 PV/s. Lleva hasta 6 frascos, 30 de oro cada uno en mercado o gremio. El veneno de jefes tiene límite; sin frascos usa agujas.

## Sigue leyendo

- [¿Cuándo llega el dinero al tesoro?](equipment.md)
- [¿Dónde compro una investigación?](../systems/research.md)
- [¿Por qué no llegan al objetivo?](../systems/maps.md)
- [Wayward Crown](../index.md)
