---
title: "Aventureros"
---

Los aventureros son el corazón del juego. Tienen voluntad propia y toman decisiones basadas en su personalidad, necesidades y estado actual.

---

## Resumen de Clases

| Clase | Stat Principal | Ataque Escala Con | Rango de Ataque | Edificio de Reclutamiento | Rasgos |
|-------|---------------|-------------------|-----------------|---------------------------|--------|
| **Guerrero** | STR | Fuerza | 3 | Cuartel | Alto HP, alto ataque, lucha de cerca |
| **Mago** | INT | Inteligencia | 12 | Torre del mago | Ataques mágicos a distancia, bajo HP |
| **Explorador** | AGI | Agilidad | 11 | Refugio del explorador | Ataques con arco a distancia, alta curiosidad |
| **Guardia** | STR | Fuerza | 3 | Puesto de guardia | Patrulla los edificios de la ciudad, nunca sale de ella |
| **Constructor** | AGI | — | 3 | Gremio de Constructores | Repara edificios; solo lucha contra el monstruo que lo ataca |
| **Ladrón** | AGI | Agilidad | 3 | Gremio de ladrones | Codicioso y evasivo, bajo HP |

:::note[Rango de ataque]
El Explorador (flechas), el Mago (bolas de fuego), el Batidor (jabalinas), el Guardacaminos (virotes de ballesta) y el Adepto (esquirlas de luz) atacan con proyectiles, cada uno con el suyo. Las demás clases que luchan combaten cuerpo a cuerpo: golpean desde hasta 3 casillas de distancia y hacen el doble de daño.
:::

<!-- hero-classes:begin (written by tools/hero_docs.py from the game's data; do not edit) -->
Todas las clases de héroe del juego, escritas a partir de sus datos: las seis que recluta cualquier reino y las que reclutan los edificios propios de una senda del castillo.

| Clase | Senda del castillo | Se recluta en | Salud | Ataque | Alcance de ataque | Habilidades |
|---|---|---|---|---|---|---|
| **Guerrero** | — | Cuartel | 70–150 | FUE | 3 | Golpe poderoso, Muro de escudos, Berserker, Señor de la guerra, Grito de guerra |
| **Mago** | — | Torre del mago | 25–65 | INT | 12 | Dardo de fuego, Escudo de maná, Rayo encadenado, Archimago, Tornado de fuego |
| **Explorador** | — | Refugio del explorador | 45–100 | AGI | 11 | Disparo preciso, Evasión, Disparo múltiple, Ojo de águila, Ruptura de viento |
| **Guardia** | — | Puesto de guardia | 50–120 | FUE | 3 | Vigilancia, Fortificar, Provocar, Bastión, Guardia cercana |
| **Constructor** | — | Gremio de Constructores | 30–70 | — | 3 | Reparación rápida, Reforzar, Maestría artesana, Arquitecto, Reparación de urgencia |
| **Ladrón** | — | Gremio de ladrones | 35–80 | AGI | 3 | Puñalada trapera, Evasión, Carterista, Danza de sombras, Escabullirse |
| **Caballero del Escudo** | Guardián | Bastión | 90–170 | FUE | 3 | Vigilancia, Muro de escudos, Provocar, Bastión, Escudo del Juramento, Juramento del Sustituto, Al Rescate |
| **Hospitalario** | Guardián | Santuario | 50–100 | INT | 3 | Vigilancia, Escudo de maná, Fortificar, Bastión, Plegaria Sanadora |
| **Batidor** | Tierras salvajes | Campamento salvaje | 50–105 | AGI | 11 | Disparo preciso, Evasión, Disparo múltiple, Ojo de águila, Marca del Cazador |
| **Guardián de Bestias** | Tierras salvajes | Refugio de Bestias | 65–135 | FUE | 3 | Golpe poderoso, Evasión, Berserker, Ojo de águila, Ataque del Halcón, Rastreo de Senda, Compañero Bestia, Cobertura del Compañero, Auxilio Herbal |
| **Caballero Sepulcral** | No muerto | Osario | 95–175 | FUE | 3 | Golpe poderoso, Muro de escudos, Berserker, Señor de la guerra, Armadura de Hueso |
| **Nigromante** | No muerto | Cripta | 40–90 | INT | 3 | Dardo de fuego, Escudo de maná, Rayo encadenado, Archimago, Sello Marchito, Guardia de Huesos, Deuda del Alma |
| **Alguacil** | Orden | Alguacilazgo | 80–155 | FUE | 3 | Vigilancia, Muro de escudos, Provocar, Señor de la guerra, Cerco, Orden de Formar, Ronda de Alarma |
| **Guardacaminos** | Orden | Puesto de Peaje | 55–115 | AGI | 10 | Disparo preciso, Evasión, Disparo múltiple, Ojo de águila, Escolta de Convoy |
| **Juramentado** | Valor | Salón de Guerra | 85–165 | FUE | 3 | Golpe poderoso, Evasión, Berserker, Señor de la guerra, Golpe Desgarrador, Asalto a los Muros, Frenesí de Sangre |
| **Abanderado** | Valor | Intendencia | 70–140 | FUE | 3 | Golpe poderoso, Muro de escudos, Provocar, Señor de la guerra, Rugido Indomable |
| **Espadachín Arcano** | Arcano | Academia | 60–125 | INT | 3 | Dardo de fuego, Evasión, Rayo encadenado, Archimago, Luz Desgarradora, Paso de Fase, Réplica Rúnica |
| **Adepto** | Arcano | Aguja | 40–88 | INT | 11 | Dardo de fuego, Escudo de maná, Rayo encadenado, Archimago, Guarda Rúnica |
| **Escolta** | Comercio | Gremio Mercantil | 80–150 | FUE | 3 | Vigilancia, Muro de escudos, Provocar, Bastión, Guardia de la Carga, Marcha Forzada, Servicio de Escolta |
| **Caravanero** | Comercio | Depósito | 55–115 | AGI | 3 | Disparo preciso, Evasión, Disparo múltiple, Ojo de águila, Marca de Ruta |
| **Inquisidor** | Tiranía | Tribunal | 65–130 | INT | 3 | Dardo de fuego, Escudo de maná, Provocar, Archimago, Marca del Terror, Juramento de Hierro |
| **Ejecutor** | Tiranía | Oficina de Tributos | 90–170 | FUE | 3 | Golpe poderoso, Muro de escudos, Berserker, Señor de la guerra, Veredicto de Cadenas |
| **Alquimista** | — | Gremio de alquimia | 45–85 | INT | 8 | Dardos certeros, Delantal de campo, Mezcla precisa, Maestro destilador, Alquimia de campo |
| **Enano** | — | Salón enano | 90–150 | FUE | 3 | Nacido de la piedra, Barba de hierro, Ritmo de martillo, Corazón de la montaña, Quiebratierra, Piel de piedra |
| **Druida** | — | Arboleda druida | 55–95 | INT | 8 | Piel de corteza, Vigor salvaje, Tormenta de hojas, Corazón del bosque, Raíces enredadoras, Rejuvenecer, Estallido de espinas |
<!-- hero-classes:end -->

---

## Estadísticas Detalladas

### Guerrero

| Stat | Rango |
|------|-------|
| HP | 70 – 150 |
| STR | 8 – 22 |
| AGI | 3 – 12 |
| INT | 1 – 8 |
| LCK | 1 – 10 |

**Tendencias de Personalidad**: Alta Gloria (0.5–1.0), Codicia moderada (0.2–0.8), baja Curiosidad (0.0–0.2)

**Árbol de Habilidades**:

| Nivel | Habilidad | Efecto |
|-------|-----------|--------|
| 3 | Golpe poderoso | Ataque ×1.15 |
| 6 | Muro de escudos | Defensa +5 |
| 10 | Berserker | Ataque ×1.3, HP ×0.9 |
| 15 | Señor de la guerra | Ataque ×1.5, Defensa +8 |

### Mago

| Stat | Rango |
|------|-------|
| HP | 25 – 65 |
| STR | 1 – 3 |
| AGI | 1 – 8 |
| INT | 12 – 28 |
| LCK | 3 – 14 |

**Tendencias de Personalidad**: Alta Seguridad (0.3–0.9), Curiosidad moderada (0.1–0.3)

**Árbol de Habilidades**:

| Nivel | Habilidad | Efecto |
|-------|-----------|--------|
| 3 | Dardo de fuego | Ataque +5 |
| 6 | Escudo de Maná | Defensa +4 |
| 10 | Rayo encadenado | Ataque ×1.4 |
| 15 | Archimago | Ataque ×1.6, Ataque +8 |

### Explorador

| Stat | Rango |
|------|-------|
| HP | 45 – 100 |
| STR | 4 – 14 |
| AGI | 8 – 20 |
| INT | 3 – 12 |
| LCK | 3 – 14 |

**Tendencias de Personalidad**: Curiosidad muy alta (0.7–1.0), baja Seguridad (0.0–0.4)

**Árbol de Habilidades**:

| Nivel | Habilidad | Efecto |
|-------|-----------|--------|
| 3 | Disparo preciso | Ataque +4 |
| 6 | Evasión | Tasa de esquiva +15% |
| 10 | Disparo múltiple | Ataque ×1.35 |
| 15 | Ojo de águila | Ataque ×1.5, Tasa de crítico +20% |

### Guardia

| Stat | Rango |
|------|-------|
| HP | 50 – 120 |
| STR | 3 – 10 |
| AGI | 2 – 8 |
| INT | 1 – 5 |
| LCK | 1 – 6 |

**Tendencias de Personalidad**: Seguridad muy alta (0.5–1.0), sin Curiosidad

**Comportamiento Especial**: Asignado automáticamente a patrullar edificios; no abandonará su puesto para perseguir enemigos lejanos.

**Árbol de Habilidades**:

| Nivel | Habilidad | Efecto |
|-------|-----------|--------|
| 3 | Vigilancia | Defensa +3 |
| 6 | Fortificar | HP ×1.2 |
| 10 | Provocar | Defensa +6, Ataque +3 |
| 15 | Bastión | HP ×1.4, Defensa +10 |

### Constructor

| Stat | Rango |
|------|-------|
| HP | 30 – 70 |
| STR | 1 – 6 |
| AGI | 4 – 14 |
| INT | 2 – 8 |
| LCK | 2 – 10 |

**Tendencias de Personalidad**: Seguridad muy alta (0.8–1.0), sin Curiosidad, sin Gloria

**Comportamiento Especial**: Nunca lucha por iniciativa propia, solo contra el monstruo que lo ataca. Viaja automáticamente a edificios dañados para repararlos.

**Árbol de Habilidades**:

| Nivel | Habilidad | Efecto |
|-------|-----------|--------|
| 3 | Reparación rápida | Velocidad de reparación ×1.3 |
| 6 | Reforzar | Velocidad de reparación ×1.5 |
| 10 | Maestría artesana | Velocidad de reparación ×2.0 |
| 15 | Arquitecto | Velocidad de reparación ×2.5, HP ×1.3 |

### Ladrón

| Stat | Rango |
|------|-------|
| HP | 35 – 80 |
| STR | 4 – 12 |
| AGI | 12 – 30 |
| INT | 3 – 12 |
| LCK | 6 – 18 |

**Tendencias de Personalidad**: Codicia muy alta (0.75–1.0), alta Seguridad (0.5–1.0), Curiosidad moderada (0.3–0.7), baja Gloria (0.0–0.3)

**Comportamiento Especial**: Su defensa es la esquiva (10% + 1% por AGI) más que el HP, y su codicia lo empuja hacia las recompensas mejor pagadas.

**Árbol de Habilidades**:

| Nivel | Habilidad | Efecto |
|-------|-----------|--------|
| 3 | Puñalada trapera | Tasa de crítico +12% |
| 6 | Evasión | Tasa de esquiva +10% |
| 10 | Carterista | Tasa de crítico +20%, Ataque ×1.15 |
| 15 | Danza de sombras | Tasa de esquiva +18%, Ataque ×1.35 |

---

## Sistema de Estados

Los detalles de un héroe dicen qué está haciendo. Desde **Inactivo** sale **Yendo a la misión**, **Explorando**, **Patrullando** o **Reparando** (solo el Constructor), o empieza a estar **En combate**; tras un combate va **Regresando** a casa, luego **Descansando** y después vuelve a estar **Inactivo**.

---

## Sistema de Alojamiento

- Los aventureros van a descansar y curarse con poca vida al lugar más cercano con sitio: su propio gremio (el que los reclutó o al que se mudaron), una posada o un campamento salvaje. El castillo solo acoge a un héroe sin gremio; el que tiene el gremio lleno espera allí una cama. Entre lugares casi igual de cerca, su propio gremio va primero (cuenta 8 casillas más cerca); el que huye para salvar la vida toma el más cercano
- Los aventureros alojados aparecen como **Descansando**: desaparecen del mapa y se vuelven invulnerables
- Cada edificio puede alojar hasta **3** huéspedes
- Si un edificio es destruido, todos los huéspedes en su interior son liberados inmediatamente
- Los aventureros abandonan el alojamiento automáticamente una vez que su HP se restaura por completo

---

## Sistema de Nivelación

| Elemento | Descripción |
|----------|-------------|
| Nivel máximo | 20 |
| XP base | 40 XP (para alcanzar Nv. 2) |
| XP para el siguiente nivel | 40, multiplicado por 1,6 por cada nivel después del primero (40 en el nivel 1, 64 en el nivel 2, unos 102 en el nivel 3) |
| XP por eliminación | Varía según el tipo de enemigo (10 – 160 XP) |
| XP por golpe | Cada golpe otorga 1/5 de la XP de eliminación |
| Baja compartida | El oro y la XP de una baja se reparten sin añadir nada: el héroe que dio el último golpe se queda con el 60 % cuando otros participan, y el resto va a partes iguales a un máximo de 3 héroes que luchan en 6 casillas o que, en 10 casillas, atendieron a otro héroe en los últimos 30 segundos |
| XP de recompensa | Exploración 15 XP, Defensa 25 XP, Eliminación 30 XP |

Al subir de nivel, las estadísticas primarias y secundarias aumentan junto con el HP.

**Árbol de habilidades**: las habilidades de una clase son un árbol, no un número fijo de huecos: cada habilidad tiene el nivel en que se aprende y puede requerir otras antes, y un árbol es tan grande como habilidades tenga su clase. Un héroe aprende toda habilidad que su nivel y lo ya aprendido permitan. Su panel muestra el árbol: en negrita lo que tiene, en gris lo que está por venir con el nivel en que llega, cada una bajo la habilidad que requiere. Una habilidad marcada (activa) la lanza el héroe por sí mismo; las demás cambian sus números para siempre. Un héroe de una ruta del castillo (las dieciséis clases que reclutan los edificios de las rutas) puede lanzar su primera habilidad activa desde el nivel 1, pero más débil: a la mitad de su fuerza hasta el nivel 3, a tres cuartos desde el nivel 4 y con toda su fuerza desde el nivel 7; su panel muestra cuán fuerte es ahora. Una arenga o una ralentización crecen en duración; cualquier otra habilidad, en su efecto.

---

## Sistema de Personalidad

Cada aventurero tiene cuatro valores de personalidad (0.0 – 1.0) que influyen en si aceptan recompensas:

| Rasgo | Efecto |
|-------|--------|
| **Codicia** | Valores más altos significan que el aventurero se preocupa más por la recompensa |
| **Seguridad** | Valores más altos significan que el aventurero evita el peligro |
| **Gloria** | Valores más altos significan que el aventurero prefiere misiones de combate |
| **Curiosidad** | Valores más altos significan que el aventurero prefiere la exploración |

Los detalles de un héroe muestran cada valor con una palabra: **baja** por debajo de 0,35, **moderada** hasta 0,7 y **alta** desde 0,7.

**Cómo valora un héroe una recompensa**:

- El pago cuenta según la codicia del héroe, una centésima por cada moneda de oro, y cuenta menos cuanto más alto es su nivel (desde el nivel 2 el héroe lo divide por su nivel × 0,6)
- La fama de la recompensa cuenta según su gloria, y el peligro en su contra según su prudencia
- Una recompensa de Exploración gana algo más con un héroe curioso (0,3 × curiosidad), y el renombre suma un poco
- La distancia resta, de nuevo menos cuanto más alto es el nivel, y un héroe por debajo del 40 % de su salud cuenta el peligro dos veces más

- Un marcador de **Advertencia** nunca se acepta
- Una recompensa inferior a **nivel × 20** de oro se rechaza de entrada
- Los Guardias nunca aceptan recompensas: patrullan la ciudad en su lugar
- Los héroes por debajo del nivel 8 rechazan las recompensas dentro de una zona de advertencia
- Un aventurero acepta la recompensa con mayor puntuación, si esta supera 0.1

---

## La vida propia de los héroes

Un héroe sin nada que hacer compara todo lo que tiene a su alcance y elige lo mejor: una misión, un recado en la ciudad o explorar.

- **Recados**: comprar mejor equipo en la herrería, reponer pociones en el mercado, estudiar en la biblioteca, pasar una velada en la posada (15 de oro; una fuente o un jardín es gratis) o volver a casa cuando está herido o cansado. Cada uno requiere el edificio, el oro y una necesidad real, y el héroe camina hasta ese edificio para hacerlo. Mientras haya un monstruo a la vista o una guarida conocida en pie, un héroe sano no se toma la tarde libre: va por el más cercano que se atreva a enfrentar (una guarida a cualquier nivel, también el 1, si su gusto por la gloria supera su cautela) o explora. Donde se vio un monstruo hace poco se sigue cazando tres minutos, hasta que la corona ve el sitio vacío; el héroe que no marcha sobre una guarida conocida caza a su alrededor, fuera de su propio alcance del muro.
- **Compromiso**: un héroe termina el viaje que empezó. Solo abandona una exploración, pasados 30 segundos, por algo claramente mejor. El peligro sigue siendo lo primero: un héroe malherido va al lugar de descanso más cercano.
- **Fortalezas**: a cualquier nivel, también el 1, los héroes audaces marchan por su cuenta contra las fortalezas enemigas conocidas cuando se atreven con una a solas; cualquier héroe puede saquearlas, el ladrón el que más.
- **Apoyo**: un héroe cuya clase atiende a otros (cura, protege, anima o los cubre) y que no tiene trabajo propio camina con un grupo: el héroe más cercano en 30 casillas que va hacia el trabajo de una recompensa o una marcha, o que está en combate, y cuyo trabajo se atreve a afrontar con ese grupo. Lo sigue cuando se mueve y lo deja cuando el grupo muere, se detiene o vuelve a casa, cuando él mismo está herido o tras 2 minutos.
- **Memoria**: un héroe guarda algunas cosas que le pasaron, cada una durante unos minutos. Aquel cuyo gremio fue atacado valora un 30 % más las recompensas de defensa; aquel a quien otro héroe ayudó estando malherido, o que cobró una recompensa junto a otro, valora más una recompensa que tenga ese héroe; aquel que volvió a casa malherido, o vio caer a un héroe así, quiere mejores probabilidades a 12 casillas del lugar. El panel del héroe muestra lo que recuerda.
- **Un gremio perdido**: un héroe cuyo gremio es destruido o demolido no se pierde. Se muda por sí mismo al edificio más cercano que reclute su clase y tenga sitio, incluido un gremio reconstruido. Hasta entonces el castillo lo cobija: 3 héroes por cada nivel del castillo durante 5 minutos, los demás durante 100 segundos. Si se le acaba el tiempo, deja el reino con lo que lleva; el registro y la crónica lo avisan antes, y su panel cuenta los segundos.
- **Lo que muestra un héroe**: un héroe se encoge cuando lo golpean, levanta una mano cuando se activa su habilidad, celebra cuando sube de nivel y se desploma donde cae antes de que el polvo se lo lleve. Con «reducir el movimiento» (Ajustes) no hace nada de esto.
- **Inclinaciones de clase**: cada clase tiene sus costumbres. Los guerreros luchan hasta quedar malheridos y les gusta asaltar fortalezas; los magos se quedan cerca de la ciudad, se retiran pronto y les gusta estudiar; los exploradores viajan lejos y prefieren las misiones de exploración; los ladrones van a por la misión mejor pagada y roban en fortalezas; los guardias y los constructores se quedan en la ciudad. La cautela y la curiosidad de cada héroe lo matizan un poco, y su panel muestra sus inclinaciones. El radio de cada héroe también es propio: cuanto más audaz y curioso es, más se aleja del castillo, de modo que dos héroes de la misma clase no se quedan en el mismo terreno. El héroe busca primero la tierra desconocida dentro de su radio; cuando no queda ninguna, se aleja un poco más y cruza hasta el otro lado de su radio en lugar de dar vueltas alrededor del pueblo.
- **Devolver el golpe**: si un monstruo ha atacado a un héroe en los últimos dos segundos más o menos (un mordisco, un golpe, una flecha o una habilidad; también cuenta un golpe esquivado), el héroe responde: va primero a por ese mismo monstruo, antes que cualquier otra cosa (su viaje, un robo, un recado), esté donde esté; si le dispara desde fuera de su vista, camina hasta él, y lo combate en cuanto lo tiene al alcance. Lo hacen todas las clases, también el Constructor, que si no nunca lucha y solo pelea contra el monstruo que lo golpeó. La respuesta dura mientras ese monstruo viva y se le pueda encontrar: a la vista del héroe, o aún visible en el mapa por haber atacado a un héroe. Termina cuando el monstruo cae o se pierde de vista, o cuando al héroe le falla el valor y decide huir; entonces el héroe deja la persecución y vuelve a decidir. Un héroe que va camino de casa o a descansar no responde. El monstruo que atacó a un héroe se ve en el mapa durante 10 segundos, esté donde esté, para que el atacante se vea enseguida.
- **Huir de un combate**: por debajo de la mitad de sus HP, un héroe en combate se plantea huir al 50%, 40%, 30%, 20% y 10% de sus HP, una vez en cada escalón, y cuanto más bajo ha caído, más probable es que huya. Cada vez sopesa su miedo frente a su valor. Su miedo es la suma del miedo del monstruo más feroz que tiene cerca (cada tipo de monstruo tiene el suyo: rata gigante 1, goblin 3, esqueleto 6, trol 14, dragón 18, y uno de élite, más), de lo honda que es su herida y de lo dispuesta a huir que está su clase (su punto de retirada, del 15% al 50% de los HP, que el propio afán de seguridad del héroe mueve un poco; las clases que luchan hasta la muerte, Caballero Sepulcral, Juramentado, Ejecutor y Caballero del Escudo, no suman nada). Su valor es su nivel, lo que añade un rasgo audaz (Valiente y Fanático 4, Estoico y Elegido 3, Robusto 2) y la entereza que le da lo que lleva puesto. Cuanto más supera su miedo a su valor, más probable es que huya. Un héroe de nivel 1 frente a un monstruo de miedo 5 ya ha huido cuando un combate lo deja al 10% en torno al 83% de las veces si es Mago, el 64% si es Explorador, el 55% si es Guerrero y el 32% si es Juramentado; a nivel 20 es el 62%, el 27%, el 12% y casi nunca, y contra un trol a nivel 1, el 89%, el 76%, el 69% y el 51%. Un héroe al que le devuelve el golpe el monstruo que atacó decide igual. Cuando ya no queda ningún monstruo cerca, un héroe por debajo del punto de retirada de su clase se va a curar.
- **Leer a un héroe**: el panel de un héroe dice qué hace y por qué, adónde va, qué necesita y cuál es su postura ante cada misión abierta: en camino, ocupado o el motivo por el que la rechazó, con la recompensa que le haría cambiar de idea. El panel de una misión agrupa a los héroes por esos motivos, los más fáciles de convencer primero. El panel termina con el historial del héroe, sus ocho últimos hechos con la hora de juego de cada uno: el equipo que compró y lo que estudió, las misiones que aceptó y lo que lo decidió (la paga, otros que ya estaban en ella o lo que recuerda), lo que cobró y junto a quién, quién acudió en su ayuda cuando estaba malherido y cuándo volvió a casa.

## Aventureros y facciones

Los rebeldes, traidores y espías humanos usan las mismas clases, habilidades aprendidas, equipo y pociones que los aventureros reclutados. Combaten y ayudan según las relaciones entre facciones, gastan el dinero y los suministros limitados de su propio gremio y se recuperan en un campamento que siga en pie. Los traidores conservan su nombre e historia; la facción de un espía no descubierto se muestra como desconocida. Los héroes externos no comparten las investigaciones ni los cupos de reclutamiento de la Corona. El pincel de héroes del editor permite colocar aventureros de la Corona, aliados, neutrales u hostiles.

**Oso pardo · Halcón cazador** — Llama a un sabueso. Desde nivel 8 elige un halcón ágil ante enemigos a distancia, un oso resistente ante armadura pesada o grupos de tres, y un sabueso en otros casos. Comparten el límite de 12 invocaciones del mapa, siguen al dueño por terreno transitable, no cuestan mantenimiento ni dan botín y no pasan a otra misión.

### Compañeros duraderos

Las contribuciones reales a un combate compartido peligroso crean camaradería mutua. La curación efectiva, los escudos que absorben daño o el daño recibido por un héroe en estado crítico pueden dejar una deuda de rescate en quien fue ayudado; el trabajo complementario repetido puede formar una asociación mutua. Cada héroe conserva hasta tres compañeros importantes al guardar y en los niveles de campaña que trasladan héroes. Los vínculos débiles se atenúan sin contacto y se eliminan al morir o marcharse definitivamente. Compartir botín sin contribuir, estar cerca, la ayuda ineficaz y cancelar banderas no fortalecen relaciones. El trabajo compartido completado queda en la historia del héroe; las relaciones no dan bonificaciones permanentes de ataque o armadura.

### Invitaciones a compañeros

Un héroe que se ofrece para una recompensa contra una fortaleza puede invitar hasta tres compañeros cercanos desocupados. Cada uno decide según su salud actual, suministros, peligro, distancia y parte prevista del premio, y puede elegir otro trabajo. Las ofertas pendientes reservan plazas limitadas de reunión y dejan espacio para otros voluntarios. Tienen vencimiento y espera entre invitaciones, no reinician la reunión ni interrumpen descanso, rescates, combate u otras tareas. Aceptar o rechazar no cambia la fuerza del vínculo. La partida guarda las ofertas actuales; el siguiente mapa de campaña borra invitaciones y esperas, pero conserva las identidades.

### Compañeros de viaje

Los héroes conservan sus rutas y decisiones de retirada. En una marcha segura contra una fortaleza pueden esperar una vez a un compañero cercano rezagado, como máximo ocho segundos. Los apoyos prefieren compañeros a los que puedan llegar con seguridad; dejan de seguirlos si cambia el trabajo o se vuelve peligroso y nunca superan su alcance normal. Una pérdida deja cautela local breve y limitada y un registro histórico, sin aumentar el descontento. Guardar conserva el plazo original; el siguiente mapa borra la espera.

### Entender a los compañeros

Los detalles del héroe muestran hasta tres compañeros, el origen del vínculo y si trabajan juntos, están en otra parte del reino o en reserva. La recompensa muestra respuestas, motivos de rechazo y el tiempo original restante. Los nombres de compañeros vivos permiten localizarlos. Rescates, cooperación y pérdidas importantes aparecen en la crónica y las historias finales; las noticias repetidas se combinan y muerte y partida definitiva se distinguen.

<!-- BEGIN COMBAT PAIRINGS -->
### Combinaciones de combate

Cada prueba independiente empieza con ocho héroes de Nv. 8 y 7000 de oro de capital total que cubren edificios, mejoras necesarias, investigación, una poción por héroe, reactivos o suministros de asedio finitos y 200o por héroe (el resto queda en el tesoro). Los héroes se mueven y lanzan habilidades por su cuenta; guíalos con edificios y misiones. Cada enemigo es veterano o superior y marcha sin ser visto desde lejos; cada prueba dura hasta 20 minutos.

#### Resistencia con escudos

Escudos y curación siguen necesitando atacantes para abrir armaduras pesadas.

| # | Héroes | Edificios | Investigación | Capital | Tiempo (s) | Vivos | Daño/s | Curación / escudos absorbidos |
|---|---|---|---|---|---|---|---|---|
| 1 | Caballero del Escudo ×2, Hospitalario ×2, Explorador ×2, Mago ×2 | Bastión, Santuario, Torre del mago | Tejido protector, Disciplina curativa | 7000 | 143.6–319 | 8 | 12.9–26.28 | 0 / 3, 222 / 140 |
| 2 | Guerrero ×2, Mago ×2, Explorador ×4 | Cuartel, Torre del mago, Refugio del explorador | Tácticas de combate, Afinidad arcana | 7000 | 124.6–198.6 | 8 | 19.5–28.37 | 0 / 0, 0 / 0 |

#### Control con veneno

El veneno gasta frascos pagados y pierde fuerza ante purificación o enemigos dispersos.

| # | Héroes | Edificios | Investigación | Capital | Tiempo (s) | Vivos | Daño/s | Curación / escudos absorbidos |
|---|---|---|---|---|---|---|---|---|
| 1 | Alquimista ×2, Caballero del Escudo ×2, Hospitalario ×2, Explorador ×2 | Gremio de alquimia, Bastión, Santuario, Altar de purificación | Reactivos cáusticos, Tejido protector, Alcance purificador | 7000 | 118.6–140.6 | 8 | 19.76–21.5 | 201 / 0, 30 / 0 |
| 2 | Mago ×3, Explorador ×3, Guerrero ×2 | Torre del mago, Refugio del explorador, Altar de purificación | Afinidad arcana, Ojos agudos, Alcance purificador | 7000 | 91.6–106.6 | 8 | 25.98–27.67 | 0 / 0, 0 / 0 |

#### Torres a distancia

Las torres defienden terreno fijo; cazadores y zapadores castigan una retaguardia expuesta.

| # | Héroes | Edificios | Investigación | Capital | Tiempo (s) | Vivos | Daño/s | Curación / escudos absorbidos |
|---|---|---|---|---|---|---|---|---|
| 1 | Guardia ×2, Explorador ×4, Guardacaminos ×2 | Puesto de guardia, Refugio del explorador, Puesto de Peaje, Torre de arqueros, Torre de arqueros, Torre de escarcha, Almenara | Red de escarcha, Lentes de almenara, Ojos agudos | 7000 | 35.6–104.6 | 8 | 12.88–35.51 | 0 / 0, 0 / 0 |
| 2 | Guerrero ×3, Mago ×2, Explorador ×3 | Cuartel, Torre del mago, Torre de arqueros, Torre de escarcha | Tácticas de combate, Red de escarcha | 7000 | 57.6–83.6 | 7 | 14.63–22.29 | 0 / 0, 0 / 0 |

#### Expedición con animales

Los compañeros dependen de guardianes vivos; una primera línea sólida frena su embestida.

| # | Héroes | Edificios | Investigación | Capital | Tiempo (s) | Vivos | Daño/s | Curación / escudos absorbidos |
|---|---|---|---|---|---|---|---|---|
| 1 | Guardián de Bestias ×3, Batidor ×3, Explorador ×2 | Refugio de Bestias, Campamento salvaje, Refugio del explorador | Adiestramiento de manada, Guardia de bestias, Vuelo certero | 7000 | 33.4–226.6 | 8 | 15.63–51.77 | 0 / 0, 0 / 0 |
| 2 | Guerrero ×2, Explorador ×3, Mago ×3 | Cuartel, Refugio del explorador, Torre del mago | Ojos agudos, Tácticas de combate | 7000 | 74.6–142.6 | 8 | 18.79–24.92 | 0 / 0, 0 / 0 |

#### Asalto cuerpo a cuerpo

Una carga rápida cuerpo a cuerpo es vulnerable a nubes de veneno y fuego cruzado.

| # | Héroes | Edificios | Investigación | Capital | Tiempo (s) | Vivos | Daño/s | Curación / escudos absorbidos |
|---|---|---|---|---|---|---|---|---|
| 1 | Juramentado ×4, Abanderado ×2, Explorador ×2 | Salón de Guerra, Intendencia, Refugio del explorador | Juramento de sangre, Guardia del estandarte | 7000 | 60.6–63.6 | 7 | 20.28–25.3 | 0 / 0, 0 / 0 |
| 2 | Guerrero ×4, Mago ×2, Explorador ×2 | Cuartel, Torre del mago, Refugio del explorador | Tácticas de combate, Piel de hierro | 7000 | 43.6–108.6 | 8 | 18.49–24.38 | 0 / 0, 0 / 0 |

#### Brecha de asedio

Los suministros de asedio son finitos; protege la ruta de abasto y arrasa la guarida antes de que lleguen refuerzos.

| # | Héroes | Edificios | Investigación | Capital | Tiempo (s) | Vivos | Daño/s | Curación / escudos absorbidos |
|---|---|---|---|---|---|---|---|---|
| 1 | Abanderado ×2, Juramentado ×2, Explorador ×4 | Intendencia, Salón de Guerra, Refugio del explorador | Provisión de asedio, Juramento de sangre | 7000 | 51.6–102 | 8 | 42.12–81.96 | 0 / 0, 0 / 0 |
| 2 | Explorador ×4, Guerrero ×2, Mago ×2 | Refugio del explorador, Cuartel, Torre del mago | Ojos agudos, Tácticas de combate | 7000 | 58.6–171 | 8 | 27.89–71.19 | 0 / 0, 0 / 0 |

<!-- END COMBAT PAIRINGS -->
