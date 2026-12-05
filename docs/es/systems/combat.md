---
title: "Sistema de Combate"
---

El combate es completamente automático. Los aventureros y enemigos se enfrentan cada vez que están dentro del rango de ataque del otro.

---

## Flujo de Combate

1. **Detección** — Un aventurero detecta un enemigo dentro de su visión (mira a su alrededor varias veces por segundo)
2. **Aproximación** — Si el enemigo es visible pero está fuera del rango de ataque, el aventurero lo persigue
3. **Ataque** — Una vez dentro del rango de ataque, ambos lados comienzan a luchar
4. **Resolución** — Los golpes caen una vez por segundo

---

## Cálculo de Daño

### Aventurero Atacando Enemigo

| Tipo | Daño |
|------|-----------------|
| Cuerpo a cuerpo | El doble de su ataque (ATK × 2) |
| A distancia | Su ataque (ATK), que lleva el proyectil |

### Enemigo Atacando Aventurero

Daño = (el ATK del enemigo + de 0 a 2 al azar) × 2

### Defensa

Daño recibido = el daño menos la DEF del objetivo, pero siempre al menos 1

### Evasión

| Fuente | Tasa de Evasión |
|--------|-----------------|
| Evasión base de aventureros | 10% + 1% × AGI (≤ 70%) |
| Evasión base enemiga | 5% |
| Habilidad "Evasión" del Explorador | +15% |
| Ladrón: Evasión | +10% |
| Ladrón: Danza de sombras | +18% |
| Explorador: Ruptura de viento | +25% |
| Aventurero huyendo | al menos 60% (su propia tasa si es mayor) |

---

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

---

## Torre de arqueros

La Torre de arqueros es un edificio defensivo automatizado:

| Propiedad | Valor |
|-----------|-------|
| Rango de ataque | 20 casillas |
| Daño base | 16 + 8 × (Lv − 1) |
| Escalado por mejora | Aumenta con el nivel |

Las Torres de arqueros atacan automáticamente al enemigo más cercano dentro de su rango.

---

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

---

## IA de Combate

### Condiciones de Huida del Aventurero

- Por debajo del 30 % de su salud
- La probabilidad de huida está influenciada por el rasgo de personalidad Seguridad
- Un ladrón que va a robar una fortaleza, o que la está robando, compara cada monstruo que ve (y los que rodean la fortaleza) con su propia fuerza; si cree que no puede ganar, deja el oro y huye
- Un héroe en combate no intenta robar: hasta que termina la pelea no empieza ningún robo ni se lleva oro. El robo que tenía a medias queda en pausa y, acabado el combate, vuelve a pensar si se atreve a seguir

### Uso de Pociones

| Condición | Comportamiento |
|-----------|----------------|
| HP < 30% | Usar poción urgentemente |
| HP < 50% | Usar poción |

### Prioridad de Objetivos del Enemigo

1. Aventureros en combate (no pacifistas)
2. Constructores (pacifistas)
3. Edificios amenazantes como Torres de arqueros
4. Castillo
5. Otros edificios

El veneno conserva su duración restante, el próximo daño y el crédito de la muerte al guardar. El veneno del ladrón se limpia con el altar o los baños sin quitar escudos. Tras la resistencia básica del jefe, los controles repetidos en un intervalo fijo de 10 segundos duran el 100%, 50% y 25%; los siguientes no tienen efecto hasta terminar el intervalo. Una reaplicación más corta no acorta el control existente, y los intentos no retrasan el reinicio. Los enemigos normales no obtienen esta inmunidad.

Las misiones admiten hasta ocho etapas ordenadas con objetivos obligatorios y opcionales. Las etapas y los resultados opcionales se guardan; fallar un extra no impide la victoria básica. Los enemigos y fortalezas designados deben morir realmente: eliminar un objetivo vivo no cumple la meta. La protección aliada sigue a la unidad o edificio original hasta terminar, sin aceptar sustitutos. Los creadores pueden usar renombre, oleadas finitas y listas de objetivos; las referencias ausentes se rechazan antes de jugar.

**Alquimista · Gremio de alquimia** — 230 Oro, HP 750, Lv.2 → 320, Lv.3 → 480. Alcance de 8 casillas. Prioriza quitar solo el veneno de aliados. El veneno cubre radio 2, hasta 8 enemigos durante 5s a 4 PV/s. Lleva hasta 6 frascos, 30 de oro cada uno en mercado o gremio. El veneno de jefes tiene límite; sin frascos usa agujas.
