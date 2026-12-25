---
title: "Tutorial del creador"
description: "¿Cómo pruebo mi primera misión?"
---

## ¿Cómo pruebo mi primera misión?

Copia un ejemplo y deja una sola condición de victoria. Haz algo que no debería ganar y luego cumple el objetivo. Si solo ganas con lo segundo, añade otra oleada.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Editor de mapas y campañas](editors.md)  ·  [Desarrollo de plugins](plugins.md)  ·  [Localización](i18n.md)

</nav>

**Ejemplo Frostfang (paquete de contenido + mapa)** → **Validar contenido** → **Probar**

Empieza en **Creación y Steam Workshop** (menú principal, gestor de mapas o gestor de plugins). Solo hace falta Steam para publicar.

## Los pasos comunes

1. **Nuevo proyecto**: elige una plantilla, un nombre y una carpeta. La ventana muestra dónde irá el proyecto.
2. **Editar proyecto**: cámbialo y guarda. La validación, las pruebas y la publicación usan los archivos guardados.
   - Un plugin se abre en el editor de plugins.
   - Un mapa o una campaña se abre con **Abrir editor de mapas / campañas**, en su propia ventana y solo con el contenido que necesita el proyecto.
3. **Validar contenido**: cada problema dice dónde está. Haz doble clic en uno para abrir el editor allí.
4. **Probar**: una partida aparte solo con este proyecto y lo que necesita. El informe dice qué se cargó. Mientras el juego está abierto, también califica el tiempo de tick, la memoria y el atlas de sprites, de bien a demasiado alto.
5. **Exportar…**: guarda un ZIP o una carpeta para conservarlo o compartirlo. El ID del proyecto no cambia.
6. **Publicar en el Workshop**: abre Steam primero.
   - Elige **Privado** para la primera prueba.
   - Haz clic en **Comprobar y revisar** y luego en **Enviar publicación**. Antes de eso no se envía nada a Steam.
   - Publicar no prueba si el elemento se carga. Búscalo en **Explorar el Workshop**, haz clic en **Suscribirse** y espera a que **Suscripciones** lo muestre como disponible.

## Ejemplo Frostfang (un paquete de contenido terminado y su mapa)

- El paquete tiene una clase de héroe (el Guardián de la Escarcha), un monstruo (el Yeti de Escarcha), el edificio que recluta la clase, la guarida de la que sale el monstruo, dos habilidades, una investigación y un jefe con nombre. Cada uno tiene su imagen y su sonido.
- El mapa necesita el paquete. Se gana derrotando al jefe.
- **Nuevo proyecto** tiene ejemplos terminados de otras categorías del Workshop, llamados **Ejemplo:** y la categoría. Cada uno se copia como un proyecto tuyo.

1. Abre el mapa en el editor de terreno y pulsa **Objetos…** para ver en qué definición del juego se basa cada una. Cambia un número o un nombre, guarda y coloca el resultado en el mapa.
2. Pulsa **Probar**. Guarda el mapa y lo juega con el paquete y sin nada más de lo tuyo.
3. Publica primero el paquete y luego el mapa. La ventana de publicación propone el elemento del paquete en el Workshop como elemento necesario.

## Mapa

Un mapa de 32×32 con un castillo, un cofre de 100 de oro dos casillas al este y 500 de oro inicial. Se gana recogiendo los cofres.

1. En el editor de terreno, pinta terreno y coloca edificios, fortalezas y cofres. Guarda.
2. **Validar contenido** avisa si los héroes no pueden llegar desde el castillo a una fortaleza, un cofre o un jefe.
3. Sube la **Versión del proyecto** cada vez que publiques un cambio. Las partidas guardadas con la versión anterior conservan una copia de ella.

## Campaña

Dos niveles, cada uno con su mapa. Los dos mapas tienen el mismo castillo y el mismo cofre. El archivo de la campaña fija el orden y el título, la historia y el oro inicial de cada nivel.

1. Abre el panel de campaña en el editor de terreno. Fija el orden de los niveles, las victorias, la historia, lo que se hereda y los disparadores.
2. **Probar** puede empezar en cualquier nivel.
3. Si un nivel usa las unidades de un plugin, añade el proyecto de ese plugin en **Dependencias** con un rango de versiones como `>=1.0.0, <2.0.0`.

## Misión de reino (un nivel: informe, misiones, oleadas, jefe)

Un nivel de reino con un informe, un pueblo, una guarida, banderas «Explorar», «Matar» y «Defender» de la corona, dos oleadas anunciadas, un jefe con nombre y un hallazgo opcional. Ábrelo en el panel de campaña y sigue los pasos comunes.

## Plugin

La plantilla tiene una clase de héroe, un enemigo, un edificio que recluta la clase, una fortaleza que envía al enemigo, una habilidad, una investigación, un evento, un jefe con nombre, un aspecto de casilla y un archivo de idioma en inglés. Todos usan el espacio de nombres del proyecto.

1. Edita en la pestaña **Objetos**.
   - Elige un tipo en la barra. Las definiciones salen con el nombre y la imagen que les da el juego, y la seleccionada se ve en la vista previa.
   - **Nuevo…** añade una definición: elige en qué se basa y ponle nombre.
   - Elige o importa la imagen y el sonido en las filas de la propia definición.
   - En el formulario de propiedades, los valores en gris vienen de la definición base. Un valor fuera de los límites del juego se marca al momento.
   - Cada idioma del plugin tiene una fila debajo del nombre. **Añadir idioma** añade uno al plugin.
   - Una senda del castillo tiene tablas para sus efectos y especialidades, y filas para sus demás textos.
   - **Avanzado** muestra la fila para añadir por ID y el JSON de la definición.
2. Suelta archivos de imagen en la pestaña **Recursos**. Cada uno se muestra junto a los límites de tamaño y memoria. El aspecto de casilla de la plantilla usa `preview.png` como sprite de ejemplo; cámbialo aquí.
3. Sustituye contenido del juego si lo necesitas.
   - **Copiar del juego…** añade una copia completa de un personaje o edificio del juego con su ID original. Tu copia sustituye al original donde se use.
   - Una definición con un ID del juego (por ejemplo `SLIME` con base `SLIME`) cambia el limo del juego mientras el plugin esté activado.
   - **Perfiles de contenido** muestra qué plugin gana cuando varios sustituyen lo mismo.
4. Fija las versiones. **Versión del proyecto** es la del propio proyecto. **Versiones del juego compatibles** es el rango de versiones del juego que acepta (`*` para cualquiera).

## Tutorial de jefes (plugin + campaña de dos niveles)

Una carpeta con un plugin y una campaña de dos niveles que lo necesita. El segundo nivel se gana derrotando al jefe con nombre del plugin.

1. Las **Dependencias** de la campaña nombran el proyecto y la versión del plugin, así que en una prueba también se carga el plugin.
2. Publica primero el plugin y luego la campaña. La ventana de publicación propone el elemento del plugin en el Workshop como elemento necesario.
3. Sube la **Versión del proyecto** del plugin con cada cambio. Deja el rango de versiones de la campaña lo bastante amplio para aceptarla.

## Datos opcionales de ruinas

Un mapa o un nivel de campaña puede tener hasta dos ruinas. Se ponen en el editor de ruinas (**Opciones de ruinas**).

- Una ruina es una almenara antigua, una tumba sellada o un puesto perdido, y va sobre un edificio que ya está en el mapa.
- Ofrece dos decisiones como máximo, de entre sus opciones fijas. Cualquier otra cosa se rechaza.
- Encontrar una ruina no cuesta nada ni pone plazo.

## Logística goblin opcional

Un mapa o un nivel de campaña puede dejar que hasta cuatro de sus Campamentos Goblin construyan puestos avanzados. Los campamentos que no incluyas atacan como siempre.

Qué hacen los goblins:

- Un transportista de suministros y sus escoltas van andando al lugar. La obra empieza cuando llega el transportista, y hace falta un obrero vivo.
- Los convoyes, las escoltas, los defensores y los ataques comparten un presupuesto de unidades: cuatro ciclos y 64 unidades nuevas por origen como máximo.
- Los jugadores pueden poner una misión «Matar» sobre un transportista que hayan visto. Si lo matan, se pierde esa carga y se retrasa la producción. Sus escoltas siguen luchando.
- Un puesto avanzado se puede atacar mientras lo construyen. No tiene defensores nuevos hasta que está terminado.
- Destruir un puesto avanzado retrasa y debilita los ataques que aún no han salido. Vuelven a reunirse en la guarida principal.
- Destruir la guarida principal para la producción. Las unidades vivas y los puestos avanzados se quedan.
- Los puestos avanzados y sus restos no cuentan para la victoria.

Se configura en el formulario **Expansión de guaridas**, en el editor de mapas o en el de campañas:

- Elige hasta cuatro Campamentos Goblin que ya estén en el mapa.
- Fija los tiempos de protección, preparación, entrega, construcción, reunión y espera, en segundos de juego y en pasos de 0,2.
- Fija los ciclos, el presupuesto compartido de unidades y las escoltas.
- Marca hasta ocho rectángulos prohibidos por origen.
- Fija el límite de puestos avanzados del mapa, de uno a cuatro. Un convoy ocupa una plaza antes de salir, y el puesto avanzado la conserva hasta que lo destruyen. Si no hay plazas libres, los demás orígenes esperan y no envían unidades.
- Vacía todos los orígenes de un mapa para desactivar la expansión.
- Un nivel de campaña puede desactivar la expansión aunque su mapa la tenga activada. Si no la desactiva y su lista está vacía, usa los ajustes del mapa.
- Los orígenes repetidos o que faltan, y los rectángulos fuera del mapa, se rechazan antes de guardar.

Una habilidad con aviso de un monstruo o un jefe puede tener un alcance de lanzamiento (1–32 casillas) para elegir su objetivo. El radio sigue siendo la zona que golpea. Si muere quien la lanza, el aviso se cancela.

La capa del mapa **Suministros enemigos** muestra las guaridas, los puestos avanzados, los convoyes y las rutas como el reino los vio por última vez, con dieciséis puntos por ruta como máximo. Si exploras otra vez, se actualiza.

En el Modo libre, **Los goblins levantan puestos avanzados** está activado por defecto. Las campañas usan sus propios ajustes.

## Lo que una plantilla nunca tiene

Una plantilla no tiene ningún ID real de elemento del Workshop, ninguna cuenta de Steam ni ninguna ruta absoluta. El ID del proyecto lo crea tu ordenador, y los nombres de archivo son relativos al proyecto.

## Sigue leyendo

- [¿Cómo creo un mapa jugable?](editors.md)
- [¿Por qué no se ven los cambios?](plugins.md)
- [¿Cómo cambio el idioma?](i18n.md)
- [Wayward Crown](../index.md)
