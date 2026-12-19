---
title: "Desarrollo de Plugins"
description: "¿Por qué no se ven los cambios?"
---

## ¿Por qué no se ven los cambios?

**Proyectos locales** → **Validar contenido** → **Prueba de juego**

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Tutorial del creador](creator-tutorial.md)  ·  [Internacionalización](i18n.md)  ·  [Editores de Mapas y Campañas](editors.md)

</nav>

Los cambios surten efecto en tu próxima partida. La sesión actual mantiene su contenido cargado.

Las nuevas definiciones utilizan un ID de espacio de nombres y una plantilla de comportamiento incorporada. Las anulaciones mantienen la identificación integrada y afectan el contenido existente.

## Crear y probar

Abre Creator / Workshop desde el menú principal o los administradores de mapas y plugins. Crea un mapa, una campaña de dos niveles, un plugin o el tutorial de jefe con su plugin asociado; edita, guarda, valida y prueba sin conexión. Gestiona proyectos locales, suscripciones, publicaciones, búsqueda y tareas. La plantilla «Misión de reino» crea una campaña kingdom de un nivel con informe, misiones, oleadas y un jefe con nombre. Importa un ZIP, un archivo de mapa o una carpeta de proyecto con «Importar contenido» o soltándolo en el espacio de trabajo; «Exportar…» escribe un ZIP o una carpeta, y «Abrir carpeta» muestra los archivos de un proyecto. Ambos piden una carpeta (se vuelve a ofrecer la última), un nombre ya usado allí pasa a ser nombre-2, nombre-3…, y nunca se escribe en el contenido que descarga Steam. Cada proyecto aparece con su vista previa, tipo, versión, autor, si este juego puede cargarlo y cómo fue su última validación; cada lista tiene búsqueda y filtro de tipo y dice por qué está vacía, y los detalles del proyecto seleccionado dan su licencia, versiones del juego, dependencias y carpeta. «Nuevo proyecto» lista las plantillas con lo que crea cada una y muestra dónde irá el proyecto antes de escribir nada. La validación avisa de fortalezas, cofres y jefes colocados a los que los héroes no pueden llegar desde el castillo (un error cuando la victoria los necesita) y limita un mapa a 64 fortalezas, 256 cofres y 32 jefes colocados; un doble clic en un problema de una casilla abre el editor allí. El editor de mapas y campañas se abre en una ventana propia que solo carga las dependencias del proyecto, así que el contenido que el jugador instaló ni aparece ni estorba; guarda directamente en el proyecto. La validación, la exportación, la prueba y la publicación esperan mientras el proyecto tenga cambios sin guardar en un editor abierto desde el espacio de trabajo: usan los archivos guardados. En el editor de plugins, las fases de un jefe son una tabla (la salud con que empieza cada una, sus habilidades), y la cantidad, el límite y el aviso de una habilidad tienen campos propios. El editor de plugins guarda un borrador del trabajo sin guardar poco después de cada cambio, junto a los ajustes y fuera del proyecto; al volver a abrir el proyecto tras un fallo lo ofrece de nuevo. En el editor de plugins, «Duplicar» copia una definición con un ID nuevo, una definición que otra nombra no puede borrarse hasta quitar ese uso, y «Copiar del juego…» añade una copia completa de un actor del juego con su propio ID, que sustituye al original donde se use sin tocar los archivos del juego. Clases, enemigos, edificios, fortalezas e investigaciones tienen un formulario de propiedades (rangos y crecimiento de atributos, oro que sueltan, precios, la clase que recluta un edificio, a quién envía una fortaleza, a qué se aplica una investigación) que muestra en gris los valores tomados de la definición base y marca al instante un valor fuera de los límites del juego o un ID desconocido; las dependencias se editan en una tabla. La pestaña Recursos acepta archivos soltados, muestra el área visible de cada imagen frente a los límites de tamaño y memoria del juego, la previsualiza como terreno o icono, guarda una línea de fuente y créditos, lista y fija qué definiciones la usan, renombra un archivo con todos sus usos, no quita uno que siga en uso y redirige los campos que nombran un archivo ausente. Una prueba se abre con la lista de lo que cargó (cada plugin en orden de carga con las definiciones que añade o sustituye, y los plugins omitidos con el motivo); el espacio de trabajo muestra la misma lista y pone una definición omitida del plugin probado en su lista de problemas, donde abrir un problema de una tabla de definiciones lleva a esa definición en el editor de plugins.

Importar una carpeta o un ZIP, o crear una copia editable, da a la copia un ID de proyecto propio, renombra sus propias referencias para que coincidan, conserva el autor, el origen y la licencia, y no recibe actualizaciones del elemento del Workshop del original. Los originales de Steam son de solo lectura. Se comprueban las rutas de archivo, los límites de archivos, las listas y los bucles de disparadores. Una licencia vacía no autoriza redistribuir. Al publicar una copia, la revisión muestra su procedencia (proyecto, versión, autor y página del original) y las condiciones del autor original, y solo se envía cuando confirmas que mantienes esa atribución y sigues esas condiciones o, si el original no da licencia, que tienes el permiso de su autor; una licencia no indicada siempre se muestra como sin permiso para compartir. Una copia nombra su original en sus detalles y avisa cuando el original suscrito ha cambiado, y las descripciones emergentes de Crear copia editable local, Exportar… y Cancelar suscripción dicen qué hace cada una.

Publicar requiere Steam: prepara página e imagen, revisa una instantánea fija de los archivos y confirma el envío. Las tareas continúan al cerrar la ventana; la preparación puede cancelarse. Un envío o resultado desconocido exige consultar el estado o resincronizar antes de reintentar. Una publicación pertenece a una sola cuenta, app y proyecto de Steam. La imagen debe ser menor de 1 MiB. Publica primero los plugins requeridos y confirma los ID de la misma app al revisar el mapa/campaña. El asistente guarda textos por idioma y los datos del elemento, recorta la imagen principal a un cuadrado y ordena/elimina hasta ocho capturas adicionales. Las publicaciones existentes pueden actualizar solo la página y las dependencias sin reenviar contenido; las imágenes se incluyen en la instantánea revisada. El asistente puede crear la vista previa principal a partir del propio proyecto (el terreno de un mapa con su castillo, fortalezas y cofres, los primeros niveles de una campaña, las imágenes propias de un plugin, cada uno con el título), muestra la vista previa tal como se subirá con su tamaño, dibuja un pie opcional en la parte inferior de cada captura e indica qué imágenes nombradas por un borrador faltan. Sus tres pasos (página, dependencias y versiones, revisión) se recorren con Atrás y Siguiente (Alt+Izquierda, Alt+Derecha); un problema lleva a su paso y remarca el campo hasta que se edita, y la revisión cuenta los archivos añadidos, cambiados y quitados desde la última publicación. Una tarea fallida indica qué tipo de problema tuvo (permiso, acuerdo del Workshop, espacio, Steam ocupado, tiempo agotado, Steam sin conexión, comprobaciones, resultado desconocido, interrupción), qué hacer después y un código como WS-PERM-R15 que no nombra cuenta, elemento ni archivo. Al elegir uno de tus elementos en Mis publicaciones se muestran su visibilidad, versión, fechas de creación y actualización, tamaño, el proyecto local vinculado y una lista de lo que cambiaría una actualización desde ese proyecto: campos de la página, archivos y elementos necesarios. Al elegir un elemento en el explorador se muestra su descripción (o que Steam no dio ninguna) y dos partes separadas: lo que dice Steam (tipo, elementos necesarios, las ramas del juego que permite el autor, la versión que registró su publicación, fecha de actualización, tamaño, votos) y, cuando Steam ya lo instaló, lo que dicen los datos de su propio proyecto (proyecto y versión, si esta compilación puede ejecutar las versiones del juego que pide, los proyectos que requiere y lo que puede cambiar). Lo que Steam no da no se rellena. Un elemento suscrito solo se usa cuando Steam lo ha instalado y pasa una comprobación: los datos de su proyecto se pueden leer en este juego y cada proyecto que requiere está instalado en una versión aceptada, sin ciclos (si dos elementos dan el mismo proyecto, se queda tu propio plugin; si no, el elemento más antiguo). Un elemento que Steam está actualizando sigue en uso con la versión instalada. La pestaña Suscripciones muestra en qué punto está cada elemento suscrito (esperando a Steam, descargando con sus bytes, esperando la comprobación, disponible, falta lo que requiere, o con error y por qué), y el explorador dice lo mismo del elemento elegido; una descarga que Steam no pudo terminar, por ejemplo con el disco lleno, no se vuelve a pedir hasta que pulses Reintentar descarga. Antes de cargar una partida, el juego revisa el contenido con que se hizo: si un proyecto que usó se actualizó, se desactivó, se dejó de seguir o no se puede usar, o hay otro contenido activado, nombra cada uno y, tras preguntar, carga la partida desde su copia conservada, o dice por qué no puede cargarla (sin copia utilizable, una actualización del juego, otra cuenta o app de Steam, Steam cerrado) y cómo arreglarlo; el archivo de la partida y la partida en curso quedan como estaban. «Contenido conservado…» en la pestaña Suscripciones lista esas copias con las partidas que dependen de ellas, las comprueba y quita las no usadas; una copia de la que depende una partida solo se quita tras una confirmación que nombra las partidas, y la que usa la partida en curso nunca. Los detalles de artículos y proyectos también indican la versión de este juego y su rama de Steam, y Abrir la página del elemento en la pestaña Suscripciones muestra un artículo que no se puede usar; si Steam cambia el juego a otra rama mientras se juega, un aviso lo dice y nada se reinicia solo. Las etiquetas de una página son su tipo más cualquiera de Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art; el paso de página lista los idiomas con página escrita (cualquier otro idioma de Steam muestra la predeterminada), y para un elemento ya publicado, «Importar página desde Steam…» compara la página de Steam con tu borrador campo por campo y toma solo los campos que marques. Sin Steam no se cargan los elementos suscritos ni se usan las copias conservadas, porque ambos pertenecen a una cuenta y una app de Steam (la demo y el juego completo son apps distintas, cada una con sus elementos, borradores y perfiles de contenido); una partida que los necesita lo dice, y crear, comprobar, probar, exportar e importar tus propios proyectos funciona sin conexión. Mientras se ejecuta una prueba mide el tiempo de tick, la memoria y el atlas de sprites, y el espacio de trabajo los añade al informe de la prueba calificados como bien, a vigilar o demasiado alto, con lo que ayuda; si una subida falla por el contenido o la cuota, la explicación nombra los límites de Steam, y al terminar recuerda suscribirte y comprobar que carga, porque publicar no lo prueba. Una subida solo se abandona tras cinco minutos sin avanzar, y las tareas terminadas o canceladas salen de la lista una semana después; las sesiones de prueba que ningún juego en marcha usa se eliminan al empezar otras, Intro sobre un proyecto local abre su editor y estas ventanas caben en una pantalla de 1280 × 720 en todos los idiomas.

## Ejemplos

El editor de plugins escribe por ti los archivos de un plugin. Su vista **Avanzado** muestra cada definición como texto, por ejemplo un limo propio con más salud, basado en el del juego:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

una habilidad que golpea todo lo que hay a 5 casillas:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

y un jefe con nombre sobre ese limo, que empieza a lanzar la habilidad a la mitad de su salud:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Un mapa coloca ese jefe como encuentro con nombre y se gana con *Derrotar a un jefe con nombre*; en **Dependencias** pide el plugin por su ID de proyecto y un rango de versiones como `>=1.0.0, <2.0.0`.

## Definiciones y dependencias

Los plugins versionados añaden clases, enemigos, edificios y fortalezas independientes mediante plantillas integradas, además de habilidades, investigación, eventos, jefes con nombre, recursos e idiomas. Los nuevos ID tienen la forma `namespace:name`; conservar un ID integrado sustituye el contenido propio del juego. Los archivos del propio juego nunca se modifican. Las apariencias sustituyen gráficos de actores o terreno sin cambiar sus valores de juego. Un edificio del jugador puede llevar un efecto: una habilidad de ataque, curación, escudo o estado que lanza a intervalos fijos sobre los enemigos o héroes a su alcance desde un nivel dado. Un paquete cuyas capacidades son solo recursos e idiomas solo puede contener apariencias e idiomas, y una imagen o un sonido que el juego no puede usar deja el integrado en su lugar.

Para cambiar solo algunos números de una clase de héroe, un monstruo o un jefe con nombre que ya tienen el juego o un plugin requerido, conserva su ID y marca la entrada con `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`. Solo cambian los números indicados (atributos y sus rangos, inclinaciones, recompensas y resistencias); su nombre, su arte y sus habilidades quedan igual. Los ajustes de varios plugins se aplican en orden de carga, y el proyecto declara la capacidad overrides.

Cada proyecto registra su ID de proyecto, autor, versión, versiones del juego compatibles, recursos y dependencias. El contenido se carga en un orden fijo que sigue sus dependencias; una dependencia ausente o incompatible, o un bucle de ellas, impide cargarlo. Los proyectos antiguos conservan su formato y su orden. Los perfiles muestran las sobrescrituras y se aplican a la próxima partida. Los perfiles de contenido listan los plugins elegidos en orden de carga, cada uno con su procedencia y la versión instalada, la que usa la partida en curso y la elegida para después; Subir y Bajar cambian el orden solo donde las dependencias lo permiten, y el orden se aplica a la próxima carga en la misma cuenta y app de Steam. Antes de cambiar nada, el perfil lista lo que aplicar activaría o desactivaría, con los mapas, campañas, plugins y partidas guardadas que usan un plugin que se desactiva; un doble clic en un problema encuentra su plugin, un mapa o campaña puede sugerir los plugins que necesita y un elemento suscrito que no se ofrece, como la copia de un plugin propio, dice por qué.

## Recursos y límites

| Qué | Recursos y límites |
|---|---|
| Habilidades | ataque, curación, escudo, estado, invocación |
| El árbol de habilidades de una clase | habilidades pasivas, tantas como se quiera y varias por nivel; cada una se aprende en su nivel cuando el héroe tiene las habilidades que requiere (de la misma clase, nunca en círculo) |
| Las habilidades activas de una clase | nodos del mismo árbol: una primera (una raíz) y hasta 12 que crecen del árbol. Cada una es una habilidad del plugin (nunca una invocación), aprendida en su nivel cuando el héroe tiene todas las que requiere (hasta 8 habilidades de la clase, pasivas o activas; ninguna para la primera), y cada una espera su propio tiempo de recarga. Sin una primera habilidad activa la clase conserva la de su clase base |
| Las habilidades propias de un monstruo | hasta 4 habilidades que lanza un monstruo corriente (ataque, curación, escudo, estado o invocación; cada una con su propio tiempo de recarga, solo con un héroe a la vista, salvo la curación; una con aviso se marca antes en el suelo), y una habilidad de estado que sus golpes y sus disparos dejan en el héroe al que alcanzan. Un jefe con nombre lanza según sus fases |
| El efecto de un edificio | una habilidad de ataque, curación, escudo o estado (nunca invocación), lanzada cada 2 segundos a 12 minutos desde el nivel 1–3 del edificio; los estados no se acumulan |
| Investigación | cambia un atributo |
| Sendas del castillo | los edificios de una senda (del juego o del propio plugin), sus efectos y lo que añade con el castillo de nivel 3, con los nombres que usan las sendas del juego, y ninguna o dos o más especialidades. Una senda con el ID de una senda incorporada la sustituye entera; un ID nuevo añade una senda, listada tras las del juego y ofrecida donde haya sendas. Sus textos se escriben en el editor de plugins en cada idioma del plugin. Un reino cuya senda ya no está cargada juega como uno que no ha tomado ninguna, y su partida guardada conserva la elección |
| Eventos | oro, oleada enemiga, mejora de atributos |
| Jefes | 1–8 fases; atributos propios opcionales (salud, ataque, defensa); el nombre puede ser una clave de idioma |
| Apariencias | terreno, clases de héroe, monstruos, edificios, fortalezas enemigas; solo apariencia |
| Imagen y sonido por tipo | clases de héroe y monstruos: una hoja de animación o un sprite, y un sonido; edificios: un sprite y un icono; fortalezas enemigas: un sprite; habilidades: un efecto; apariencias de terreno: un sprite (dibujado opaco); la apariencia de una unidad o un edificio: como lo que viste; lo demás no se usa y se avisa |
| Imágenes y sonidos de plugins | 256 MiB de imágenes decodificadas (ancho × alto × 4) para todos los paquetes activos, cada archivo cuenta una vez, por encima queda el arte integrado; 64 MiB de sonidos de plugins en memoria |
| Un paquete solo de imágenes e idiomas | solo apariencias e idiomas; otras definiciones se rechazan |
| Hoja de animación | PNG: 24 columnas × 5 filas |
| Sprite, icono, efecto de habilidad | PNG; 8192 px por lado, 16 millones de píxeles |
| Sonido | WAV; mono o estéreo, 30 segundos como máximo |
| Ancla | 0–1 en horizontal, 0–1 en vertical |
| Fotogramas de efecto | 1–64 |
| Vista previa | menos de 1 MiB |
| Proyecto portátil | 2048 archivos como máximo, 64 MiB en total, 16 MiB por archivo |
| Mapa | 2048 casillas por lado como máximo |
| Campaña | 127 mapas de nivel como máximo |
| La oleada de un disparador | 1–32 enemigos, que marchan sobre el castillo o el camino |
| El terreno que revela un disparador | un radio de 1–40 casillas |
| La recompensa que publica un disparador | un pago de 1–99999 de oro, un plazo de 0–6000 ticks (20 minutos) |
| El alcance de exploración de una clase | 10–400 casillas |
| El punto de retirada de una clase | 15 %–50 % de su salud |
| Las inclinaciones de una clase (explorar, cazar, robar, apoyar, cada tipo de bandera y de encargo) | 0–3 |

## Compatibilidad con la versión del juego

**Versiones de juegos compatibles** limita las versiones publicadas del juego que acepta un proyecto. `*` acepta cualquiera, también para proyectos antiguos. Un rango concreto solo lo acepta una versión publicada del juego que declare su versión y lo cumpla; de lo contrario, se rechazan la comprobación, la carga y la publicación. Por ahora usa `*`: el juego aún no declara una versión publicada con la que un rango pueda coincidir. La versión propia de un proyecto y los nombres de ramas de Steam no son la versión del juego.

## Sigue leyendo

- [¿Cómo pruebo mi primera misión?](creator-tutorial.md)
- [¿Cómo cambio el idioma?](i18n.md)
- [¿Cómo creo un mapa jugable?](editors.md)
- [Wayward Crown](../index.md)
