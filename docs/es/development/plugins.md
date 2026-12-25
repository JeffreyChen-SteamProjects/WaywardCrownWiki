---
title: "Desarrollo de plugins"
description: "¿Por qué no se ven los cambios?"
---

## ¿Por qué no se ven los cambios?

Los cambios en tu contenido empiezan en la próxima partida. La partida en curso conserva lo que cargó. Valida el proyecto y sus dependencias y empieza una partida nueva.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Tutorial del creador](creator-tutorial.md)  ·  [Localización](i18n.md)  ·  [Editor de mapas y campañas](editors.md)

</nav>

**Proyectos locales** → **Validar contenido** → **Probar**

## Crear y probar

Abre **Creación y Steam Workshop** desde el menú principal, el gestor de mapas o el gestor de plugins. El [Tutorial del creador](creator-tutorial.md) explica cada plantilla. Puedes crear, comprobar, probar, importar y exportar tus propios proyectos sin Steam.

### Proyectos

- **Proyectos locales** muestra la última comprobación de cada proyecto y si este juego puede cargarlo. Selecciona uno para ver su licencia, las versiones del juego, lo que necesita y su carpeta.
- **Importar contenido** admite un ZIP, un archivo de mapa o una carpeta de proyecto. También puedes soltarlo en el espacio de trabajo.
- **Exportar…** guarda un ZIP o una carpeta. **Abrir carpeta** muestra los archivos de un proyecto.
- Si un nombre ya se usa en la carpeta que eliges, el nuevo pasa a ser nombre-2, nombre-3, etc. No puedes elegir la carpeta donde Steam descarga contenido.
- Pulsa Intro sobre un proyecto local para abrir su editor.
- Guarda antes en el editor. La validación, la exportación, las pruebas y la publicación esperan mientras haya cambios sin guardar.

### Validación y pruebas

- Un mapa puede tener hasta 64 fortalezas, 256 cofres y 32 jefes colocados.
- Si los héroes no pueden ir andando desde el castillo hasta una fortaleza, un cofre o un jefe colocado, recibes un aviso. Es un error si la victoria lo necesita.
- También se comprueban las rutas de archivo, los límites de archivos, las listas y los bucles de disparadores.
- Haz doble clic en un problema para abrir la casilla del mapa o la definición donde está.
- Una prueba empieza con la lista de plugins en orden de carga, qué añadió o sustituyó cada uno, cuáles se omitieron y por qué.
- Mientras la prueba está abierta, su informe califica el tiempo de tick, la memoria y el atlas de sprites como bien, a vigilar o demasiado alto, y dice qué ayuda.

### El editor de plugins

- **Duplicar** copia una definición con un ID nuevo.
- No puedes borrar una definición mientras otra la use.
- Las clases, los enemigos, los edificios, las fortalezas y las investigaciones tienen un formulario de propiedades para los rangos y el crecimiento de los atributos, el oro que sueltan, los precios, la clase que recluta un edificio, a quién envía una fortaleza y a qué se aplica una investigación. Un ID desconocido se marca al momento.
- Las fases de un jefe son una tabla: la salud con la que empieza cada una y sus habilidades. La cantidad, el límite y el tiempo de aviso de una habilidad tienen sus propios campos.
- El trabajo sin guardar se conserva como borrador. Si el juego se cierra por un error, abre otra vez el proyecto para recuperarlo.

En la pestaña **Recursos**:

- Suelta archivos para importarlos. La zona visible de cada imagen se muestra junto a los límites de tamaño y memoria, y puedes verla como terreno o como icono.
- Cada archivo tiene una línea de origen y créditos y una lista de las definiciones que lo usan. Puedes cambiar esa lista.
- Al renombrar un archivo se actualiza todo lo que lo usa. Un archivo en uso no se puede quitar.
- Si un campo nombra un archivo que falta, puedes indicarle otro.

### Copias

- Una carpeta o un ZIP importados, o una copia hecha con **Crear copia editable local**, reciben su propio ID de proyecto. Conservan el autor, el origen y la licencia, y no reciben actualizaciones del elemento original del Workshop.
- El original de Steam sigue siendo de solo lectura.
- Una licencia vacía significa que no tienes permiso para compartirlo.
- Cuando publicas una copia, la revisión muestra el proyecto, la versión, el autor, la página y las condiciones del original. Para enviarla, confirma que mantienes la atribución y sigues las condiciones. Si no hay licencia, confirma que tienes permiso del autor.
- Los detalles de una copia avisan cuando se ha actualizado un original al que estás suscrito.

### Publicar

Para publicar hacen falta Steam y una edición del juego con Workshop.

1. Publica antes los plugins necesarios.
2. En el paso de la página, escribe el título y el texto. Puedes escribir una página por idioma. Quien use otro idioma ve la página predeterminada.
3. Añade una imagen de vista previa de menos de 1 MiB. Puedes generar una desde el proyecto o recortar una en cuadrado.
4. Si quieres, añade hasta ocho capturas más. Puedes cambiar su orden y ponerles un texto al pie.
5. Elige etiquetas además del tipo de proyecto: Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. En el paso de las dependencias, confirma los ID de los elementos de los plugins necesarios. Deben ser de la misma aplicación.
7. En el paso de la revisión, mira los archivos añadidos, modificados y eliminados desde la última publicación.
8. Haz clic en **Enviar publicación**. Se envía exactamente lo que revisaste.
9. Suscríbete a tu elemento y comprueba que se carga. Publicar no lo prueba.

- Atrás y Siguiente (Alt+Izquierda, Alt+Derecha) cambian de paso. Un problema te lleva a su paso y resalta el campo.
- La subida sigue si cierras la ventana. Solo puedes cancelarla mientras se prepara.
- Una subida se abandona tras cinco minutos sin avanzar.
- Una tarea fallida dice qué salió mal y qué hacer después, con un código como WS-PERM-R15. Si el contenido o tu cuota son demasiado grandes, muestra los límites de Steam.
- Si no se sabe el resultado, haz clic en **Comprobar en Steam** antes de reintentar.

Para actualizar un elemento:

- Selecciónalo en **Mis publicaciones**. Verás qué campos de la página, archivos y elementos necesarios cambiaría una actualización.
- Puedes actualizar solo la página, las vistas previas y las dependencias, sin volver a enviar el contenido.
- **Importar página desde Steam…** compara la página de Steam con tu borrador. Marca los campos que quieras tomar.

### Elementos a los que estás suscrito

- Selecciona un elemento en **Explorar el Workshop** para ver su descripción y los elementos que necesita. Cuando está instalado, también ves si este juego puede usarlo y qué puede cambiar.
- Un elemento se usa cuando Steam lo ha instalado y pasa una comprobación. Este juego tiene que poder leerlo, y todos los proyectos que necesita deben estar instalados en una versión aceptada, sin bucles.
- Si dos elementos tienen el mismo proyecto, se usa primero tu propio plugin y luego el elemento más antiguo.
- Mientras Steam actualiza un elemento, se sigue usando la versión instalada.
- **Suscripciones** muestra el estado de cada elemento: esperando a Steam, descargando, esperando la comprobación, disponible, con algo que falta o con error y por qué.
- Si falla una descarga, por ejemplo por un disco lleno, arregla la causa y pulsa **Reintentar descarga**.
- **Abrir la página del elemento** muestra un elemento que no se puede usar.
- Sin Steam, los elementos a los que estás suscrito no se cargan.
- La demo y el juego completo son aplicaciones distintas. Cada una tiene sus elementos, borradores y perfiles de contenido, y cada cuenta de Steam también.

### Partidas guardadas y contenido cambiado

- Antes de cargar una partida, el juego comprueba el contenido con el que se hizo. Muestra los proyectos que se actualizaron, se desactivaron, perdieron la suscripción o no se pueden usar, y cualquier otro contenido activado ahora. Si aceptas, la partida se carga con la copia conservada.
- Si no se puede cargar, el juego dice por qué: no hay copia que sirva, se actualizó el juego, es otra cuenta o aplicación de Steam, o Steam no está abierto. El archivo guardado y la partida en curso no cambian.
- **Contenido conservado…**, en **Suscripciones**, muestra las copias y las partidas que las necesitan. Quita ahí las que no necesites. Si una partida necesita la copia, se pregunta antes. No puedes quitar la copia que usa la partida en curso.

## Ejemplos

El editor de plugins escribe los archivos por ti. **Avanzado** muestra cada definición como texto. Este es un limo con más salud, basado en el del juego:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

Esta habilidad golpea todo lo que hay a 5 casillas o menos:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

Este jefe con nombre usa ese limo y empieza a lanzar la habilidad a la mitad de su salud:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Para usar el jefe en un mapa, colócalo como encuentro con nombre y pon como victoria *Derrotar a un jefe con nombre*. En **Dependencias**, añade el ID de proyecto del plugin y un rango de versiones como `>=1.0.0, <2.0.0`.

## Definiciones y dependencias

- Un plugin puede añadir clases, enemigos, edificios, fortalezas, habilidades, investigaciones, eventos, jefes con nombre, recursos e idiomas.
- Una definición nueva tiene su propio ID, `namespace:name`, y se basa en una de las plantillas de comportamiento del juego.
- Una definición que conserva un ID del juego sustituye a la del juego. Los archivos del juego nunca cambian.
- Un aspecto cambia cómo se ve una unidad, un edificio o un terreno, y ninguno de sus números.

Para cambiar solo algunos números de una clase de héroe, un monstruo o un jefe con nombre del juego o de un plugin necesario, conserva su ID y añade `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- Puedes cambiar los atributos y sus rangos, las inclinaciones, las recompensas y las resistencias. El nombre, la imagen, las habilidades y los números que no pongas se quedan igual.
- Los ajustes de varios plugins se aplican en orden de carga.
- El proyecto debe declarar la capacidad overrides.

El contenido se carga en el orden que piden sus dependencias. Si una dependencia falta, choca con otra o forma un bucle, el contenido no se carga. Los proyectos antiguos conservan su formato y su orden.

**Perfiles de contenido** fija lo que carga la próxima partida:

- Muestra los plugins elegidos en orden de carga, con la versión instalada, la que se usa ahora y la elegida para la próxima.
- **Subir** y **Bajar** cambian el orden donde las dependencias lo permiten. El orden se guarda para la misma cuenta y aplicación de Steam.
- Antes de aplicar, muestra qué se activa o se desactiva y qué mapas, campañas, plugins y partidas guardadas usan un plugin que vas a desactivar.
- Haz doble clic en un problema para encontrar su plugin. Un mapa o una campaña puede proponer los plugins que necesita.
- Si un elemento al que estás suscrito no se ofrece, dice por qué. Por ejemplo, porque es una copia de un plugin tuyo.

## Recursos y límites

| Qué | Recursos y límites |
|---|---|
| Habilidades | ataque, curación, escudo, estado, invocación |
| El árbol de habilidades de una clase | todas las habilidades pasivas que quieras, varias en el mismo nivel si te conviene |
| Las habilidades activas de una clase | una primera y hasta 12 más en el mismo árbol |
| Las habilidades propias de un monstruo | hasta 4 que lanza, y una habilidad de estado que sus golpes dejan en un héroe |
| El efecto de un edificio | una habilidad de ataque, curación, escudo o estado, lanzada cada 2 segundos a 12 minutos desde el nivel 1–3 del edificio |
| Investigación | cambia un atributo |
| Sendas del castillo | edificios, efectos, lo que añade con el castillo a nivel 3, y ninguna especialidad o dos o más |
| Eventos | oro, oleada de monstruos, mejora de atributo |
| Jefes | 1–8 fases; salud, ataque y defensa propios opcionales; el nombre puede ser una clave de idioma |
| Aspectos | terreno, clases de héroe, monstruos, edificios, fortalezas enemigas; solo cambia cómo se ven |
| Imagen y sonido por tipo | mira la lista de abajo |
| Imágenes y sonidos de plugins | 256 MiB de imágenes decodificadas entre todos los paquetes activados; 64 MiB de sonidos en memoria |
| Un paquete solo de imágenes e idiomas | solo aspectos e idiomas; otras definiciones se rechazan |
| Hoja de animación | PNG: 24 columnas × 5 filas |
| Sprite, icono, efecto de habilidad | PNG; 8192 px por lado, 16 millones de píxeles |
| Sonido | WAV; mono o estéreo, 30 segundos como máximo |
| Ancla | 0–1 en horizontal, 0–1 en vertical |
| Fotogramas de un efecto | 1–64 |
| Vista previa | menos de 1 MiB |
| Proyecto portátil | 2048 archivos como máximo, 64 MiB en total, 16 MiB por archivo |
| Mapa | 2048 casillas por lado como máximo |
| Campaña | 127 mapas de nivel como máximo |
| La oleada de un disparador | 1–32 enemigos, que van hacia el castillo o el camino |
| El terreno que muestra un disparador | un radio de 1–40 casillas |
| La misión de un disparador | una recompensa de 1–99999 de oro, un plazo de 0–6000 ticks (20 minutos) |
| El alcance de exploración de una clase | 10–400 casillas |
| El punto de retirada de una clase | 15%–50% de su salud |
| Las inclinaciones de una clase (explorar, cazar, robar, apoyar, cada tipo de bandera y de encargo) | 0–3 |

Habilidades:

- Un héroe aprende una habilidad en su nivel, cuando ya tiene las que esta necesita. Deben ser habilidades de la misma clase y no pueden formar un bucle.
- Una habilidad activa es una de las habilidades del plugin, pero nunca una invocación. Puede necesitar hasta 8 habilidades de la clase, pasivas o activas. La primera no puede necesitar ninguna. Cada una tiene su propia recarga.
- Una clase sin primera habilidad activa conserva la de su clase base.
- Las habilidades que lanza un monstruo pueden ser de ataque, curación, escudo, estado o invocación, cada una con su propia recarga. Salvo las curaciones, solo las lanza con un héroe a la vista. Una habilidad con aviso marca antes el suelo. Los jefes con nombre las lanzan según la fase.
- El efecto de un edificio se lanza sobre los enemigos o héroes a su alcance. Los estados no se acumulan.

Sendas del castillo:

- Una senda puede usar los edificios del juego o los del plugin. Los efectos tienen los nombres que usan las sendas del juego.
- Una senda con el ID de una senda del juego la sustituye entera. Un ID nuevo añade una senda después de las del juego.
- Escribe sus textos en el editor de plugins, en cada idioma del plugin.
- Si la senda de un reino ya no está cargada, juega como si no tuviera ninguna. La partida guardada conserva la elección.

Imagen y sonido por tipo:

- Clases de héroe y monstruos: una hoja de animación o un sprite, y un sonido.
- Edificios: un sprite y un icono.
- Fortalezas enemigas: un sprite.
- Habilidades: un efecto.
- Aspectos de terreno: un sprite, que se dibuja opaco.
- El aspecto de una unidad o un edificio: lo mismo que lo que cambia.
- Lo demás no se usa y da un aviso. Si el juego no puede usar una imagen o un sonido, usa el suyo.
- Una imagen cuenta como ancho × alto × 4 para los 256 MiB, una vez por archivo. Si se pasa el límite, se usan las imágenes del juego.

## Compatibilidad con la versión del juego

**Versiones del juego compatibles** fija qué versiones publicadas del juego aceptan el proyecto. Por ahora usa `*`, que acepta cualquiera. El juego aún no declara una versión publicada, así que un proyecto con un rango no se puede comprobar, cargar ni publicar. La versión del propio proyecto y los nombres de las ramas de Steam no cuentan como versión del juego.

## Sigue leyendo

- [¿Cómo pruebo mi primera misión?](creator-tutorial.md)
- [¿Cómo cambio el idioma?](i18n.md)
- [¿Cómo creo un mapa jugable?](editors.md)
- [Wayward Crown](../index.md)
