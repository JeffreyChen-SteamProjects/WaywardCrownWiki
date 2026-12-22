---
title: "Editores de Mapas y Campañas"
description: "¿Cómo creo un mapa jugable?"
---

## ¿Cómo creo un mapa jugable?

1. Elige una obra y haz clic en una casilla o arrastra por el mapa.

2. Elige una decoración para colocarla, o arrastra y suelta para pintar caminos. Usa Seleccionar → Mover para reubicar objetos. R gira, Esc cancela, Supr elimina la decoración elegida, y Ctrl+Z / Ctrl+Y deshacen o rehacen estilos sin borrar caminos nuevos. El editor de mapas comparte estas herramientas; las decoraciones colocadas en él no dan reembolso.

3. Cámara: mantén pulsado el botón derecho del ratón y arrastra para moverte. Gira la rueda para acercar o alejar.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Mapas y Terreno](../systems/maps.md)  ·  [Tutorial del creador](creator-tutorial.md)  ·  [Desarrollo de Plugins](plugins.md)

</nav>

## Editor de Mapas

El botón **Editor de mapas**, arriba en **Creador y Taller de Steam** (menú principal), abre el editor con un mapa nuevo; los botones de al lado abren «Mapas y campañas» y el «Gestor de plugins», y el espacio de trabajo funciona sin Steam. Los mapas guardados se listan, juegan, editan, importan y exportan en la pestaña **Mapas** del gestor de mapas, que se abre con el botón **Campañas** del menú principal.


Los mapas independientes y las campañas comparten objetivos, derrotas, disparadores y hasta tres planes de victoria con cuatro condiciones cada uno. Guardar y reabrir conserva las reglas; deshacer conserva los ID de protección. Los objetivos ausentes y las dependencias cíclicas impiden sobrescribir.

### Funciones

- **Pintura de Terreno** — Selecciona un tipo de terreno y píntalo sobre el mapa con un pincel (tamaño 1 – 20), o rellena una región
- **Edificios y unidades** — Coloca edificios del jugador, héroes de la corona, Fortalezas Enemigas, monstruos y cofres del tesoro, mueve el Castillo o borra. El editor solo pide terreno libre: lo que un reino necesitaría antes un nivel de castillo, una senda del castillo o el permiso de un nivel se coloca libremente. El camino es uno de los terrenos, no un edificio
- **Aleatorizar** — Genera un mapa aleatorio como punto de partida
- **Deshacer / Rehacer** — Hasta 30 pasos (Ctrl+Z / Ctrl+Y); los botones se atenúan cuando no hay nada que deshacer o rehacer, y elegir otro tamaño de mapa empieza un mapa en blanco con el anterior a un Deshacer de distancia
- **Teclas y avisos** — E elige Borrar, F activa o desactiva Rellenar, [ y ] hacen el pincel más pequeño y más grande, y Ctrl+S guarda; la descripción emergente de cada botón de pincel dice lo que hace. Se pueden cambiar en Ajustes > Teclas, en un grupo propio; las teclas de la partida se comprueban aparte, así que una tecla puede ser un hechizo al jugar y un pincel en el editor. Una colocación rechazada explica el motivo en la línea de estado, un cofre o un monstruo va uno por casilla por largo que sea el arrastre, y Borrar llega tan lejos como pinta el pincel (tamaño 1 es una casilla). Al guardar lo dice la línea de estado, y **Probar** guarda el mapa primero.
- **Ajustes del Mapa** — Tamaño (100 – 1000 casillas por lado), nombre, autor y otros detalles, oro inicial y una condición de victoria
- **Guardar/Cargar** — Guarda el mapa con su nombre; Cerrar, Esc y Nuevo preguntan antes de descartar cambios sin guardar (Guardar / Descartar / Cancelar), y descartar una campaña nunca guardada elimina de nuevo su carpeta
- **Objetos…** — Edita clases de héroe, monstruos, edificios, fortalezas y jefes en un paquete de contenido tuyo, en el editor de objetos. El botón lista tus paquetes y **Nuevo paquete de contenido…**, y no necesita un mapa guardado. Un paquete es un plugin independiente; al guardarlo se vuelve a cargar el contenido, así que lo que define se puede colocar enseguida. Un mapa o una campaña solo pasa a requerir un paquete cuando se guarda con algo de ese paquete colocado
- **Probar** — Inicia el mapa guardado, o la campaña en el nivel que se está editando, en una partida propia, con los paquetes de contenido que requiere y nada más de lo tuyo
- **Disparadores** — El editor de disparadores nombra las condiciones, las acciones y sus campos en el idioma del juego. **Elegir en el mapa** lo oculta hasta que haces clic en una casilla, cuya columna y fila rellena, y Cancelar pregunta antes de descartar tus cambios.
- **Dibujar en el mapa** — En el editor de expansión de guaridas, **Trazar la zona en el mapa** lo oculta hasta que haces clic en dos esquinas del mapa, y la zona elegida en su tabla toma ese recuadro. En la pestaña Mapa de una campaña, un clic en la vista previa lleva el nodo elegido en la tabla al lugar donde hiciste clic, y la vista previa se vuelve a dibujar.
- **Paneles** — Los pinceles y las reglas del mapa (o la campaña) son paneles con pestañas junto al mapa: arrastra uno al otro lado o fuera de la ventana, ciérralo y recupéralo con **Paneles**. Los terrenos, edificios, fortalezas y jefes se eligen por su imagen, y el editor y las ventanas que abre (el editor de objetos, el editor de disparadores, los datos del mapa) se pueden maximizar

Un mapa guarda los héroes y los monstruos que colocas: están ahí cuando empieza la partida. Mientras transcurre se reclutan más héroes y aparecen más monstruos.

### Tipos de Terreno

- Pradera, Bosque, Montaña, Agua, Desierto, Camino, Barro, Pantano, Nieve, Colinas, Tierras baldías, Prado florido

### Lo que Guarda un Mapa

Un mapa guardado conserva:

- Su terreno
- Sus alturas
- Edificios, Fortalezas Enemigas, cofres del tesoro y los héroes y monstruos colocados
- Posición del Castillo
- Detalles del mapa, oro inicial y condición de victoria

## Editor de Campañas

Las campañas se crean, abren, importan y exportan en la pestaña **Campañas** del gestor de mapas (el botón **Campañas** del menú principal). Al abrir una campaña se inicia el editor de mapas con un panel de campaña, de modo que editas el mapa de cada nivel y sus ajustes en un solo lugar.

### Funciones

- **Orden de Niveles** — Sube y baja los niveles con los botones de flecha
- **Condiciones de Victoria** — Establece condiciones de victoria para cada nivel, incluido el tipo de fortaleza para *Destruir toda estructura de un tipo*
- **Texto Narrativo** — Establece texto de introducción y finalización
- **Recursos Iniciales** — Establece el oro inicial para cada nivel
- **Arrastre** — Conserva el oro, los héroes y la investigación del nivel anterior
- **Restricciones de Edificios** — Restringe qué tipos de edificios puede usar el jugador
- **Disparadores** — Mensajes de script y desbloqueos de edificios para un nivel
- **Campos de reino** — El nivel de castillo con el que empieza el nivel, el límite de tiempo, el consejo del informe y hasta dos hallazgos opcionales
- **Objetivos adicionales y derrotas** — Más condiciones de victoria, requeridas u opcionales, y más formas de perder (héroes caídos, edificios o caravanas perdidos), en dos tablas con Añadir y Quitar
- **Origen del objetivo** — Bajo un objetivo de victoria: si el jefe está colocado en el mapa o lo inicia un disparador, y si el tipo de fortaleza es del juego o de un plugin y cuántas hay en el mapa; el objetivo de un objetivo adicional dice lo mismo en su descripción emergente

### Opciones de Condiciones de Victoria

Los editores las listan por su nombre, en tu idioma.

| Condición de victoria | Descripción |
|------|-------------|
| **Sin objetivo** | Modo libre, sin condición de victoria |
| **Destruir toda estructura enemiga** | Destruir todas las fortalezas enemigas |
| **Sobrevivir un tiempo** | Sobrevivir durante un tiempo determinado |
| **Acumular oro** | Acumular una cantidad específica de oro |
| **Destruir toda estructura de un tipo** | Destruir un tipo específico de fortaleza |
| **Mantener el castillo en pie un tiempo** | Defender el Castillo durante un tiempo determinado |
| **Abrir todos los cofres** | Recoger todos los cofres del tesoro |
| **Derrotar a un jefe con nombre** | Derrotar a un jefe con nombre, colocado en el mapa o iniciado por un disparador |
| **Viajes de caravana y ninguna estructura enemiga en pie** | Conseguir un número de viajes de caravana completos y destruir todas las fortalezas enemigas |
| **Volver de una mazmorra con botín** | Hacer que un grupo vuelva de una mazmorra con su botín un número de veces |
| **Completa las tareas obligatorias** | Se gana cuando está hecha cada tarea que ponen los disparadores del nivel |

### Lo que Guarda una Campaña

Una campaña guarda su nombre, su autor y su descripción, los ajustes de cada nivel y un mapa para cada nivel, todo junto en una carpeta propia; el gestor de mapas la exporta y la importa entera.

## Compartir Contenido Personalizado

- Los mapas y las campañas se comparten con la exportación e importación del gestor de mapas
- Un mapa que importas aparece en la pestaña **Mapas**, listo para jugarlo desde el menú principal
- Una campaña que importas aparece en la pestaña **Campañas** y entre las campañas del menú principal
- Si el juego se ejecuta desde Steam, **Publicar en Workshop** del gestor de mapas sube uno de tus mapas o campañas a Steam Workshop, y los que suscribas aparecen en sus listas marcados con [Workshop]. Steam los mantiene actualizados, así que no se pueden editar, renombrar ni eliminar; **Duplicar** crea un mapa propio
- Un paquete de contenido se instala por sí solo: publícalo o comparte su ZIP aparte, y quien lo instale tendrá sus clases, monstruos, edificios y fortalezas en sus propias partidas, sin necesidad de ningún mapa. Un mapa o una campaña que coloca algo de un paquete requiere ese plugin: publica primero el paquete (la ventana de publicación sugiere entonces el elemento de Workshop del paquete como elemento requerido)

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embellecer la ciudad

**Herramientas**

Dieciséis decoraciones cuestan 10, 25 o 50 de oro cada una a precio fijo. Ocho estilos de camino son gratuitos. Mover, girar y recolorear es gratis; retirar reembolsa la mitad de lo pagado, redondeado a la baja por objeto.

Decoración: sin servicios, colisión, ingresos ni bonificaciones de combate, pero cada pieza ve un poco a su alrededor. Mover y girar es gratis.

Fuentes, jardines y campanarios aparecen con icono y precio en Embellecimiento → Decoraciones. Al seleccionarlos usan la colocación normal de edificios y conservan efectos, precio y reglas de desbloqueo. El camino estándar está en Caminos gratuitos.

Elige una decoración para colocarla, o arrastra y suelta para pintar caminos. Usa Seleccionar → Mover para reubicar objetos. R gira, Esc cancela, Supr elimina la decoración elegida, y Ctrl+Z / Ctrl+Y deshacen o rehacen estilos sin borrar caminos nuevos. El editor de mapas comparte estas herramientas; las decoraciones colocadas en él no dan reembolso.

Los estilos gratuitos mantienen la velocidad estándar del camino. Arrastra y suelta para pintar; borrar un estilo deja intacto el camino. La superficie se adapta a pendientes y desniveles.
<!-- town-beautification:end -->

El pincel de héroes permite elegir Corona, Amistosa, Neutral u Hostil además de la clase; guardar, deshacer y rehacer conservan esta identidad.

## Sigue leyendo

- [¿Por qué no llegan al objetivo?](../systems/maps.md)
- [¿Cómo pruebo mi primera misión?](creator-tutorial.md)
- [¿Por qué no se ven los cambios?](plugins.md)
- [Wayward Crown](../index.md)
