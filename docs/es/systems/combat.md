---
title: "Sistema de Combate"
description: "¿Hay una salida segura?"
---

## ¿Hay una salida segura?

1. El carácter, la velocidad y la huida influyen en la furia. Un héroe furioso no huye. Protege a los novatos por decreto.

2. Los héroes que combaten codo con codo se recuerdan. Consulta el panel de un héroe para ver a sus compañeros y su estado; los compañeros se cubren las espaldas.

3. Las banderas de rescate atraen escoltas. Revisa las probabilidades y decreta una cacería.

<nav class="guide-links" data-search="Buscar" aria-label="Sigue leyendo">

[Aventureros](../gameplay/adventurers.md)  ·  [Enemigos](../gameplay/enemies.md)  ·  [Sistema de Recompensas](../gameplay/bounties.md)

</nav>

## Cálculo de Daño

### Defensa

Daño recibido = el daño menos la DEF del objetivo, pero siempre al menos 1

## Sistema de Proyectiles

Cada unidad que combate a distancia dispara un proyectil propio, de modo que un disparo se reconoce por lo que vuela. Las demás clases combaten cuerpo a cuerpo aunque alcancen 3 casillas:

| Clase | Tipo de Proyectil |
|-------|-------------------|
| Explorador | Flecha |
| Batidor | Jabalina |
| Guardacaminos | Virote de ballesta |
| Mago | Bola de fuego |
| Adepto | Esquirla de luz |
| Arquero goblin (enemigo) | Flecha tosca |
| Cultista oscuro (enemigo) | Orbe oscuro |
| Dragón (enemigo) | Llamarada |

Los proyectiles vuelan hacia el objetivo después de ser disparados y causan daño al impactar. Cada uno se dibuja según el rumbo en que vuela: el que sube por el mapa se ve por detrás y el que lo cruza, de lado.

## Torre de arqueros

La Torre de arqueros es un edificio defensivo automatizado:

| Propiedad | Valor |
|-----------|-------|
| Rango de ataque | 20 casillas |
| Daño base | 16 + 8 × (Lv − 1) |
| Escalado por mejora | Aumenta con el nivel |

Las Torres de arqueros atacan automáticamente al enemigo más cercano dentro de su rango.

## Recompensas de Experiencia

| Fuente | XP |
|--------|-----|
| Por golpe (goteo) | 1/5 de la XP de eliminación |
| Eliminar Limo | 10 XP |
| Eliminar Goblin | 25 XP |
| Eliminar Esqueleto | 40 XP |
| Eliminar Zombi | 60 XP |
| Eliminar Dragón | 150 XP |

:::note[XP por Goteo]
Cada vez que un aventurero golpea a un enemigo — ya sea cuerpo a cuerpo o con proyectil — recibe 1/5 de la XP de eliminación de ese enemigo. Esto asegura que los aventureros ganen experiencia incluso sin asestar el golpe final.
:::

## IA de Combate

### Prioridad de Objetivos del Enemigo

1. Aventureros en combate (no pacifistas)
2. Constructores (pacifistas)
3. Edificios amenazantes como Torres de arqueros
4. Castillo
5. Otros edificios

El veneno conserva su duración restante, el próximo daño y el crédito de la muerte al guardar. El veneno del ladrón se limpia con el altar o los baños sin quitar escudos. Tras la resistencia básica del jefe, los controles repetidos en un intervalo fijo de 10 segundos duran el 100%, 50% y 25%; los siguientes no tienen efecto hasta terminar el intervalo. Una reaplicación más corta no acorta el control existente, y los intentos no retrasan el reinicio. Los enemigos normales no obtienen esta inmunidad.

Las misiones admiten hasta ocho etapas ordenadas con objetivos obligatorios y opcionales. Las etapas y los resultados opcionales se guardan; fallar un extra no impide la victoria básica. Los enemigos y fortalezas designados deben morir realmente: eliminar un objetivo vivo no cumple la meta. La protección aliada sigue a la unidad o edificio original hasta terminar, sin aceptar sustitutos. Los creadores pueden usar renombre, oleadas finitas y listas de objetivos; las referencias ausentes se rechazan antes de jugar.

**Alquimista · Gremio de alquimia** — 230 Oro, HP 750, Lv.2 → 320, Lv.3 → 480. Alcance de 8 casillas. Prioriza quitar solo el veneno de aliados. El veneno cubre radio 2, hasta 8 enemigos durante 5s a 4 PV/s. Lleva hasta 6 frascos, 30 de oro cada uno en mercado o gremio. El veneno de jefes tiene límite; sin frascos usa agujas.

## Sigue leyendo

- [¿Por qué se separa un héroe del grupo?](../gameplay/adventurers.md)
- [¿Qué enemigo es más peligroso?](../gameplay/enemies.md)
- [¿Por qué nadie acepta el encargo?](../gameplay/bounties.md)
- [Wayward Crown](../index.md)
