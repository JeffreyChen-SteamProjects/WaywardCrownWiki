---
title: "Editor de mapas y campañas"
description: "¿Cómo creo un mapa jugable?"
---

## ¿Cómo creo un mapa jugable?

Coloca el castillo y deja un camino desde su puerta hasta el objetivo. Guarda el mapa y juégalo. Cuando un héroe pueda ponerse junto al objetivo, añade el paisaje, los cofres y más enemigos.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Mapas y terreno](../systems/maps.md)  ·  [Tutorial del creador](creator-tutorial.md)  ·  [Desarrollo de plugins](plugins.md)

</nav>

1. Elige un pincel y haz clic en una casilla o arrastra por el mapa.

2. Para las decoraciones y los estilos de camino, usa las herramientas de *Embellecer el pueblo*, más abajo.

3. Mantén pulsado el botón derecho del ratón y arrastra para mover el mapa. Gira la rueda para acercar o alejar.

## Editor de mapas

Abre **Creación y Steam Workshop** en el menú principal y haz clic en **Editor de mapas**, arriba. Empieza con un mapa nuevo y funciona sin Steam. Al lado, **Mapas y campañas** muestra tus mapas guardados en la pestaña **Mapas**. Ahí puedes jugarlos, editarlos, importarlos y exportarlos.

Los mapas y los niveles de campaña tienen los mismos objetivos, reglas de derrota y disparadores. Cada uno puede tener hasta tres planes de victoria distintos, con cuatro condiciones por plan como máximo. No puedes guardar un mapa si falta un objetivo que proteger o si hay oleadas que se activan unas a otras en bucle.

### Funciones

- **Pintar terreno**: pinta con un pincel de tamaño 1 – 20 o rellena una zona entera.
- **Edificios y unidades**: coloca edificios, héroes, fortalezas enemigas, monstruos y cofres, mueve el castillo o borra. El editor solo pide terreno libre: el nivel del castillo, la senda y los desbloqueos del nivel no cuentan aquí. El camino es un terreno, no un edificio.
- **El bando de un héroe**: además de la clase, elige Corona, Aliada, Neutral u Hostil.
- **Aleatorizar terreno**: empieza con un mapa al azar.
- **Deshacer / Rehacer**: hasta 30 pasos (Ctrl+Z / Ctrl+Y). Si cambias el tamaño, empieza un mapa en blanco. Deshacer recupera el anterior.
- **Teclas**: E toma el borrador, F activa o desactiva Rellenar, [ y ] hacen el pincel más pequeño o más grande, y Ctrl+S guarda. Las cuatro primeras se cambian en Ajustes > Teclas. Pueden ser las mismas que usas en la partida.
- **Colocar y borrar**: si algo no puede ir ahí, la línea de estado dice por qué. En una casilla cabe un cofre o un monstruo. El borrador es tan ancho como el pincel (tamaño 1 es una casilla).
- **Ajustes del mapa**: tamaño (100 – 1000 casillas por lado), nombre, autor y otros datos, oro inicial y una condición de victoria.
- **Guardar y cargar**: el mapa se guarda con su nombre. Cerrar, Esc y Nuevo preguntan antes por los cambios sin guardar. Si descartas una campaña que nunca guardaste, también se borra su carpeta.
- **Objetos…**: edita clases de héroe, monstruos, edificios, fortalezas y jefes en tu propio paquete de contenido. Elige uno de tus paquetes o **Nuevo paquete de contenido…**. Cuando guardas el paquete, ya puedes colocar lo que define. Un mapa o una campaña solo necesita un paquete si se guarda con algo de él.
- **Probar**: guarda el mapa y lo abre en una partida aparte, solo con los paquetes de contenido que necesita. En una campaña, empieza el nivel que estás editando.
- **Disparadores**: **Elegir en el mapa** oculta el editor de disparadores. Haz clic en una casilla y se rellenan su columna y su fila. Cancelar pregunta antes de perder tus cambios.
- **Dibujar en el mapa**: en el editor de expansión de guaridas, elige una zona en la tabla, pulsa **Trazar la zona en el mapa** y haz clic en dos esquinas. En la pestaña Mapa de una campaña, elige un nodo en la tabla y haz clic en la vista previa para moverlo allí.
- **Paneles**: arrastra un panel al otro lado o fuera de la ventana, o ciérralo. **Paneles** lo recupera.

Los héroes y monstruos que colocas están ahí cuando empieza la partida. Después se siguen reclutando héroes y siguen apareciendo monstruos.

### Tipos de terreno

- Pradera, Bosque, Montaña, Agua, Desierto, Camino, Barro, Pantano, Nieve, Colinas, Tierras baldías, Prado florido

### Lo que guarda un mapa

Un mapa guardado conserva su terreno y sus alturas, la posición del castillo, todo lo que colocaste, los datos del mapa, el oro inicial y la condición de victoria.

## Editor de campañas

En **Mapas y campañas**, usa la pestaña **Campañas** para crear, abrir, importar y exportar campañas. También se abre desde **Campañas propias** → **Gestionar archivos…** en el menú principal. Al abrir una campaña empieza el editor de mapas con un panel de campaña, donde editas el mapa y los ajustes de cada nivel.

### Funciones

- **Orden de los niveles**: sube y baja los niveles con los botones de flecha.
- **Condiciones de victoria**: pon una en cada nivel. *Destruir todos los edificios de un tipo* también necesita un tipo de fortaleza.
- **Historia**: escribe el texto de introducción y el de cierre.
- **Recursos iniciales**: fija el oro inicial de cada nivel.
- **Lo que se hereda**: conserva el oro, los héroes y la investigación del nivel anterior.
- **Límites de edificios**: elige qué edificios puede usar el jugador.
- **Disparadores**: muestra mensajes y desbloquea edificios durante un nivel.
- **Campos de reino**: fija el nivel de castillo inicial, el límite de tiempo, el consejo del informe y hasta dos hallazgos opcionales.
- **Más objetivos y derrotas**: añade más condiciones de victoria, cada una obligatoria u opcional, y más formas de perder: héroes caídos, edificios perdidos o caravanas perdidas.
- **Origen del objetivo**: debajo de un objetivo de victoria, mira si el jefe está en el mapa o lo trae un disparador. Con un tipo de fortaleza, mira si es del juego o de un plugin y cuántas hay en el mapa. En un objetivo adicional, esto sale al pasar el cursor por él.

### Opciones de condiciones de victoria

| Condición de victoria | Descripción |
|------|-------------|
| **Sin objetivo** | Modo libre, no hay nada que ganar |
| **Destruir los edificios enemigos** | Destruye todas las fortalezas enemigas |
| **Sobrevivir un tiempo** | Sobrevive el tiempo fijado |
| **Acumular oro** | Reúne la cantidad de oro fijada |
| **Destruir todos los edificios de un tipo** | Destruye todas las fortalezas de un tipo |
| **Mantener el castillo en pie un tiempo** | Defiende el castillo durante el tiempo fijado |
| **Abrir todos los cofres** | Abre todos los cofres del tesoro |
| **Derrotar a un jefe con nombre** | Derrota a un jefe colocado en el mapa o traído por un disparador |
| **Viajes de caravana y ningún edificio enemigo en pie** | Cobra el número fijado de viajes de caravana de ida y vuelta y destruye todas las fortalezas enemigas |
| **Volver de una mazmorra con botín** | Haz que un grupo vuelva de una mazmorra con botín el número de veces fijado |
| **Completa las tareas obligatorias** | Termina todas las tareas que ponen los disparadores del nivel |

### Lo que guarda una campaña

Una campaña conserva su nombre, su autor, su descripción, los ajustes de los niveles y un mapa por nivel en su propia carpeta. El gestor de mapas exporta e importa la carpeta entera.

## Compartir contenido personalizado

- Usa **Importar** y **Exportar** en **Mapas y campañas**. Los mapas importados están en la pestaña **Mapas**. Las campañas importadas están en la pestaña **Campañas** y en **Campañas propias**, en el menú principal.
- Para subir un mapa o una campaña al Steam Workshop, abre el juego desde Steam y haz clic en **Publicar en el Workshop**, en **Mapas y campañas**.
- Los elementos a los que te suscribes llevan la marca [Workshop]. Steam los mantiene al día, así que no puedes editarlos, renombrarlos ni eliminarlos. **Duplicar** hace una copia tuya.
- Un paquete de contenido se comparte solo: publícalo o envía su ZIP. Quien lo instala tiene sus clases, monstruos, edificios y fortalezas en sus propias partidas, sin necesitar ningún mapa.
- Un mapa o una campaña que usa algo de un paquete necesita ese paquete. Publica primero el paquete. La ventana de publicación propone entonces su elemento del Workshop como elemento necesario.

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embellecer el pueblo

**Herramientas**

Hay 16 decoraciones, a 10, 25 o 50 de oro. El precio no sube. El poste con farol y el palomar de patio cuestan 10; el carro de cosecha y la esfera armilar de latón, 25. Estas cuatro se pueden girar. Los ocho estilos de camino son gratis, y también mover, girar y cambiar el color. Al retirar una recuperas la mitad de lo que costó, redondeado a la baja.

Las decoraciones son solo para mirar. No estorban ni dan ingresos ni fuerza, pero cada una ve un poco a su alrededor. Mover y girar es gratis.

Las fuentes, los jardines y los campanarios están en Embellecer el pueblo → Decoraciones, con icono y precio. Se colocan como cualquier edificio. Su función, precio y desbloqueo no cambian. El camino normal está en Caminos gratuitos.

Elige una decoración y haz clic para colocarla. En los caminos, arrastra y suelta. Mantén el botón derecho y arrastra para mover la vista cuando quieras. Seleccionar → Mover cambia de sitio lo ya colocado. R gira, Esc cancela, Supr elimina la decoración elegida. Ctrl+Z / Ctrl+Y deshacen o rehacen estilos, pero los caminos nuevos se quedan. El editor de mapas tiene las mismas herramientas. Las decoraciones del autor no dan reembolso.

Los estilos de camino son gratis y no cambian la velocidad. Arrastra y suelta para pintar. Si borras un estilo, el camino se queda. Los caminos siguen el terreno.
<!-- town-beautification:end -->

## Sigue leyendo

- [¿Por qué no llegan al objetivo?](../systems/maps.md)
- [¿Cómo pruebo mi primera misión?](creator-tutorial.md)
- [¿Por qué no se ven los cambios?](plugins.md)
- [Wayward Crown](../index.md)
