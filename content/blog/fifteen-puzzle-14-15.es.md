---
title: Por qué en el juego del 15 no se pueden intercambiar el 14 y el 15: la demostración contando inversiones
seoTitle: Juego del 15: por qué no se pueden cambiar el 14 y el 15
date: 2026-12-14
updated: 2026-12-15
description: Por qué en el juego del 15 no se pueden cambiar el 14 y el 15, cómo ver en un minuto si un tablero tiene solución, la última fila y un modelo en línea.
tags: juego del 15, rompecabezas, matemáticas, paridad de una permutación, grafos de Cayley
category: research
layout: wide
math: true
mentions: juego del 15, 15 puzzle, rompecabezas del 15, 14 y 15, juego del 15 sin solución, cómo resolver el juego del 15, última fila del juego del 15, juego del 15 en línea, Sam Loyd, Noyes Chapman, Johnson y Story, paridad de una permutación, inversión, invariante, número de Dios, grafo de estados, People's Proof
toc: answer=Respuesta | play=Modelo | count=Inversiones | moves=Por qué ningún movimiento ayuda | halves=Dos mitades | check=Comprobar un tablero | lastrow=Última fila | history=Historia | farthest=El tablero más lejano | faq=Preguntas | next=Más lecturas
---

En el juego del 15 no se pueden intercambiar las fichas 14 y 15 con movimientos normales. Cuenta los pares de fichas en los que la mayor va antes y suma el número de fila de la casilla vacía: ningún movimiento cambia si esa suma es par o impar. El tablero resuelto tiene suma par, el tablero con el 14 y el 15 intercambiados la tiene impar, así que ninguno se convierte en el otro.

<b-post series="kto">
<b-cta href="/peoples-proof/#es" k="Problema abierto · People's Proof" t="Trabaja en un problema sin resolver junto con matemáticos, con tu propio agente de IA" icon="users">El problema lo plantearon los matemáticos del proyecto CayleyPy, el equipo que enseñó a una red neuronal a resolver los cubos de Rubik 4×4×4 y 5×5×5: ¿cuántos movimientos necesita la disposición más enredada de una fila de 16 cartas, 134 o 135? Nadie lo sabe todavía. Tu agente calcula y un programa comprueba cada resultado que trae.</b-cta>

<b-chapter id="answer" icon="help-circle" title="Respuesta: el tablero con el 14 y el 15 intercambiados no tiene solución">
  <b-why>Un tablero en el que todo está en su sitio salvo el 14 y el 15 pertenece a la mitad de todas las disposiciones desde la que ninguna serie de movimientos lleva al tablero resuelto<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «half of the starting positions for the n puzzle are impossible to resolve, no matter how many moves are made» — en.wikipedia.org/wiki/15_puzzle"/>. Muevas las fichas como las muevas, un par queda invertido o aparece otra inversión en otro sitio.</b-why>

  El juego del 15 es un tablero de 4×4 con fichas del 1 al 15 y una casilla vacía. Solo hay un tipo de movimiento: una ficha vecina de la casilla vacía en su fila o columna se desliza hacia ella. El objetivo es ordenar las fichas con la casilla vacía abajo a la derecha.

  <b-art names="fifteen-puzzle-14-15/swap" wide/>
  <b-cap>A la izquierda, el tablero con el 14 y el 15 intercambiados; a la derecha, el tablero resuelto. Ninguna serie de movimientos los une.</b-cap>

  **¿Qué se puede hacer con un tablero así?** Con movimientos, nada: la señal que distingue las dos mitades no cambia nunca con un movimiento. Quedan tres salidas:

  <b-table>
    <table><thead>
    <tr><th>Acción</th><th>Resultado</th></tr>
    </thead><tbody>
    <tr><td>mover fichas todas las veces que quieras</td><td>no se resuelve: el tablero sigue en la misma mitad</td></tr>
    <tr><td>sacar dos fichas cualesquiera e intercambiarlas</td><td>el tablero pasa a la otra mitad y ya tiene solución</td></tr>
    <tr><td>buscar el objetivo «14 y 15 al revés»</td><td>se resuelve: ese objetivo está en la misma mitad</td></tr>
    </tbody></table>
  </b-table>

  Más abajo: un modelo en el que esa señal se ve después de cada movimiento, por qué no cambia nunca y una comprobación para cualquier tablero que lleva un minuto.
</b-chapter>

<b-chapter id="play" icon="play" title="Modelo: el juego del 15 y un mapa de todas las disposiciones">
  <b-why>Las dos mitades se ven mejor en un tablero pequeño de 2×3: solo tiene 720 disposiciones y todas caben en un mapa. A la izquierda del modelo está el tablero: haz clic en una ficha junto a la casilla vacía y se desliza. A la derecha está el mapa: un punto es una disposición, una línea es un movimiento entre dos disposiciones. El punto blanco marca dónde estás.</b-why>

  <b-embed-frame src="/fifteen/?lang=es" title="Juego del 15 en línea: un tablero de 2×3 y el mapa de todas sus disposiciones" ratio="16/11"/>
  <b-cap>El modelo también se abre por separado: <a href="/fifteen/?lang=es">juego del 15 en línea con el mapa de todas las disposiciones</a>. El botón «Sacar e intercambiar 1 y 2» hace lo que ningún movimiento puede: el punto salta a la otra parte del mapa.</b-cap>

  El mapa del tablero de 2×3 se divide en dos partes de 360 disposiciones, sin una sola línea entre ellas. Son las dos mitades de la respuesta: ningún movimiento lleva de una parte a la otra. El tablero de 4×4 también tiene dos partes, pero cada una tiene más de diez billones de disposiciones y ese mapa no se puede dibujar. Por eso, para 4×4, el modelo tiene una segunda pestaña: el tablero y el recuento de inversiones, que indica la mitad sin mapa.

  Qué probar en el modelo:

  <b-table>
    <table><thead>
    <tr><th>Qué hacer</th><th>Qué se ve</th></tr>
    </thead><tbody>
    <tr><td>deslizar una ficha</td><td>el punto blanco pasa por una línea a un vecino y «movimientos hasta resolver» cambia en 1</td></tr>
    <tr><td>pulsar «Mezclar con movimientos»</td><td>30 movimientos al azar: el punto se aleja del centro pero sigue en la parte azul</td></tr>
    <tr><td>pulsar «Sacar e intercambiar 1 y 2»</td><td>una línea discontinua, y el punto está ahora en la parte naranja marcada «nunca se resuelve»; desde ahí los movimientos solo lo llevan por esa parte</td></tr>
    <tr><td>abrir la pestaña del tablero de 4×4 y el recuento de inversiones</td><td>después de cada movimiento, tres números: inversiones, fila de la casilla vacía y su suma; ningún movimiento cambia la paridad de la suma</td></tr>
    </tbody></table>
  </b-table>

  Por qué ningún movimiento lleva de una parte del mapa a la otra se explica en las dos secciones siguientes: primero qué es una inversión y después qué le hace cada movimiento.
</b-chapter>

<b-chapter id="count" icon="lines" title="Contar inversiones: qué cambia cuando dos fichas están al revés">
  <b-why>El primer número de la pestaña de 4×4 del modelo son las inversiones. Una inversión es un par de fichas en el que la mayor va antes al leer el tablero por filas, de izquierda a derecha y de arriba abajo, saltando la casilla vacía. El tablero resuelto no tiene inversiones; el tablero con el 14 y el 15 intercambiados tiene exactamente una.</b-why>

  <b-art names="fifteen-puzzle-14-15/count" wide/>
  <b-cap>El tablero leído por filas. En la fila de abajo el 15 va antes que el 14: es la única inversión.</b-cap>

  Para contar, mira en cada ficha cuántas fichas menores aparecen después en la lectura y suma esas cantidades. Para el 15 de la fila de abajo es una ficha, el 14; para las demás es cero. Llamemos $I$ al número de inversiones y $r$ a la fila de la casilla vacía contada desde arriba, del 1 al 4. La suma del modelo es entonces

  $$S = I + r$$

  La paridad del número de inversiones se llama paridad de la permutación. El número $I$ salta de un movimiento a otro, pero su paridad cambia de forma previsible: junto con la fila de la casilla vacía.
</b-chapter>

<b-chapter id="moves" icon="refresh-cw" title="Por qué ningún movimiento ayuda">
  <b-why>Ahora se ve qué hace un movimiento con las dos partes de la suma $S = I + r$. Un movimiento lateral no toca ninguna. Un movimiento hacia arriba o hacia abajo cambia cada una en un número impar, y juntas cambian la suma en un número par. Así que después de cualquier movimiento la paridad de $S$ es la misma que antes.</b-why>

  <b-art names="fifteen-puzzle-14-15/moves" wide/>
  <b-cap>A la izquierda, un movimiento lateral: el orden de lectura de las fichas no cambia. A la derecha, un movimiento hacia abajo: la ficha 11 salta por encima del 12, el 13 y el 14.</b-cap>

  <b-steps round>
    <step t="Movimiento lateral">Una ficha se desliza a la casilla vacía de su propia fila. Leído por filas, el orden de las fichas es el mismo, el número de inversiones es el mismo y la casilla vacía sigue en su fila. La suma no cambia.</step>
    <step t="Movimiento arriba o abajo">La ficha pasa a la fila vecina y, en la lectura, queda al otro lado de las tres fichas que hay entre su sitio antiguo y el nuevo. El orden de cada uno de esos tres pares se invierte, así que el número de inversiones cambia en 1 o en 3. La casilla vacía pasa a la fila vecina.</step>
    <step t="Resultado">El tablero resuelto tiene $I = 0$, $r = 4$, suma 4: par. El tablero con el 14 y el 15 intercambiados tiene $I = 1$, $r = 4$, suma 5: impar. Un movimiento nunca cambia la paridad, así que el segundo tablero nunca llega al primero.</step>
  </b-steps>

  Los cambios de un movimiento arriba o abajo, en fórmulas:

  $$\Delta I \in \{-3,\ -1,\ +1,\ +3\}, \qquad \Delta r = \pm 1$$

  $$\Delta S = \Delta I + \Delta r \in \{-4,\ -2,\ 0,\ +2,\ +4\}$$

  Una propiedad que ningún movimiento cambia se llama invariante. Para demostrar que del tablero A no se llega al tablero B basta encontrar un invariante en el que se diferencien. Aquí el invariante es la paridad de la suma $S$.
</b-chapter>

<b-chapter id="halves" icon="layers" title="Dos mitades: todos los tableros se dividen en dos">
  <b-why>El invariante también da el cuadro completo. La paridad de $S$ divide todos los tableros en dos grupos, uno con suma par y otro con suma impar, y un movimiento nunca pasa de uno a otro. Si dibujas cada tablero como un punto y cada movimiento como una línea, salen dos partes separadas del mismo tamaño.</b-why>

  El juego real tiene demasiados tableros para dibujarlos, así que la figura muestra un tablero de 2×2 con tres fichas. Tiene 24 tableros y cada uno tiene exactamente dos movimientos: la casilla vacía se mueve por su fila o por su columna.

  <b-art names="fifteen-puzzle-14-15/halves" wide/>
  <b-cap>Un punto es un tablero de 2×2, una línea es un movimiento: los tres tableros de la izquierda muestran que los puntos vecinos se diferencian en una ficha deslizada. En el anillo derecho el 1 y el 2 están al revés, el tablero resuelto no está ahí y ningún movimiento lleva a él.</b-cap>

  Dentro de cada parte se puede llegar a cualquier tablero: eso también está demostrado, y para cualquier tablero desde 2×2 hay exactamente dos partes<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «there are exactly two equivalency classes of mutually accessible arrangements» — en.wikipedia.org/wiki/15_puzzle"/>. Un tablero de 4×4 tiene

  $$\frac{16!}{2} = 10\,461\,394\,944\,000$$

  tableros en cada mitad, más de diez billones. Una figura así se llama grafo de estados; en los rompecabezas en los que un movimiento reordena fichas es un caso particular del grafo de Cayley.

  <b-art names="fifteen-puzzle-14-15/total" wide/>
  <b-cap>Todos los tableros se dividen exactamente en dos: el tablero resuelto en la mitad izquierda, el tablero con el 14 y el 15 intercambiados en la derecha.</b-cap>
</b-chapter>

<b-chapter id="check" icon="checklist" title="Cómo comprobar en un minuto si un tablero tiene solución">
  <b-why>Como la mitad la indica la paridad de $S$, cualquier tablero se puede comprobar en papel. Cuenta las inversiones y suma la fila de la casilla vacía desde arriba, del 1 al 4. Suma par: el tablero tiene solución; impar: no la tiene. La regla vale para el tablero de 4×4.</b-why>

  <b-steps round>
    <step t="Escribe las fichas">Lee el tablero por filas, de izquierda a derecha y de arriba abajo, saltando la casilla vacía: sale una fila de 15 números.</step>
    <step t="Cuenta las inversiones">Para cada número, cuenta cuántos números menores hay a su derecha. Suma esas cantidades.</step>
    <step t="Suma la fila de la casilla vacía">La fila de la casilla vacía desde arriba: 1, 2, 3 o 4.</step>
    <step t="Mira la paridad">Suma par: tiene solución. Impar: no.</step>
  </b-steps>

  Los mismos cuatro pasos en un tablero donde las inversiones se cuentan a simple vista:

  <b-art names="fifteen-puzzle-14-15/check" wide/>
  <b-cap>Las fichas 13, 14 y 15 van antes que el 12: tres arcos, tres inversiones. La casilla vacía está en la fila 3. La suma 6 es par, así que este tablero tiene solución.</b-cap>

  **La regla en tres tableros:**

  <b-table>
    <table><thead>
    <tr><th>Tablero</th><th>Inversiones</th><th>Fila de la casilla vacía</th><th>Suma</th><th>Resultado</th></tr>
    </thead><tbody>
    <tr><td>resuelto, casilla vacía abajo a la derecha</td><td>0</td><td>4</td><td>4</td><td>tiene solución</td></tr>
    <tr><td>14 y 15 intercambiados</td><td>1</td><td>4</td><td>5</td><td>sin solución</td></tr>
    <tr><td>1–15 en orden, casilla vacía arriba a la izquierda</td><td>0</td><td>1</td><td>1</td><td>sin solución</td></tr>
    </tbody></table>
  </b-table>

  **¿Se le puede preguntar a un agente de IA?** Puedes pedirle que escriba la comprobación: «Escribe una función: la entrada son los 16 números de un tablero de 4×4 por filas, 0 es la casilla vacía; la salida es si el tablero tiene solución. Cuenta las inversiones sin el cero y suma la fila del cero desde arriba, contando desde 1; suma par significa que tiene solución. Pruébala con el tablero resuelto y con el tablero con el 14 y el 15 intercambiados».
</b-chapter>

<b-chapter id="lastrow" icon="grid" title="La última fila: cómo resolverla y cuándo no sale">
  <b-why>Casi todo el mundo se encuentra esta regla en la última fila: todo está resuelto y al final quedan el 15 y el 14. Ese tablero ya está en la otra mitad y no tiene solución. Si la suma es par, la última fila se resuelve con movimientos circulares en un cuadrado de 2×2.</b-why>

  Un movimiento circular son cuatro movimientos seguidos en los que la casilla vacía rodea un cuadrado de 2×2. Las tres fichas de ese cuadrado se desplazan un sitio en círculo y el resto del tablero no cambia.

  <b-art names="fifteen-puzzle-14-15/cycle" wide/>
  <b-cap>La casilla vacía rodea un cuadrado de 2×2 en cuatro movimientos. Las fichas 13, 14 y 15 se desplazan un sitio en círculo.</b-cap>

  Desplazar tres fichas en círculo equivale a dos intercambios seguidos, así que conserva la paridad. Repitiendo movimientos circulares en distintos cuadrados se resuelven las dos últimas filas desde cualquier tablero con suma par. Un único intercambio de dos fichas no se puede formar con movimientos circulares: cambia la paridad, y los movimientos no.

  <b-table>
    <table><thead>
    <tr><th>Última fila</th><th>Suma $S$</th><th>Qué hacer</th></tr>
    </thead><tbody>
    <tr><td>13 14 15, casilla vacía al final</td><td>4, par</td><td>nada: resuelto</td></tr>
    <tr><td>13 15 14, casilla vacía al final</td><td>5, impar</td><td>no se resuelve con movimientos; el tablero se desordenó sacando fichas</td></tr>
    <tr><td>15 13 14, casilla vacía al final</td><td>6, par</td><td>tiene solución: con movimientos circulares en cuadrados de las dos filas de abajo</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="history" icon="clock" title="Historia: el premio de Sam Loyd que nadie podía ganar">
  <b-why>Estas matemáticas tienen su propia historia: la demostración llegó antes que el premio más famoso por un movimiento imposible. El jefe de correos Noyes Chapman, del estado de Nueva York, enseñaba a sus amigos los primeros juegos del 15 en 1874, y en 1880 el rompecabezas era una moda en Estados Unidos. Desde 1891 <a href="https://es.wikipedia.org/wiki/Sam_Loyd" target="_blank" rel="noopener">Sam Loyd</a> se presentaba como su inventor y prometía 1000 dólares a quien volviera a intercambiar el 14 y el 15<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «Loyd had no connection to the invention or initial popularity of the puzzle» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  Loyd podía prometer el premio sin riesgo: doce años antes, en 1879, los matemáticos <a href="https://en.wikipedia.org/wiki/William_Woolsey_Johnson" target="_blank" rel="noopener">William Johnson</a> y <a href="https://en.wikipedia.org/wiki/William_Edward_Story" target="_blank" rel="noopener">William Story</a> publicaron en el American Journal of Mathematics <a href="https://doi.org/10.2307/2369492" target="_blank" rel="noopener">una demostración por paridad</a> de que la mitad de los tableros iniciales no tienen solución. Wikipedia señala aparte que Loyd no tuvo nada que ver con la invención ni con la primera moda.

  En una línea de tiempo, la demostración llega doce años antes que el premio:

  <b-art names="fifteen-puzzle-14-15/timeline" wide/>
  <b-cap>Azul: la demostración de 1879. Naranja: los años en que Loyd ofrecía un premio por un intercambio imposible.</b-cap>
</b-chapter>

<b-chapter id="farthest" icon="target" title="El tablero más lejano: 80 movimientos y un problema parecido sin respuesta">
  <b-why>La mitad con solución plantea otra pregunta: cuántos movimientos necesita el tablero más enredado. Cualquier tablero de 4×4 con solución se resuelve en 80 movimientos de una ficha como máximo, y exactamente 17 tableros necesitan los 80. Este número máximo de movimientos en un camino más corto se llama número de Dios<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «lengths of optimal solutions range from 0 to 80 single-tile moves (there are 17 configurations requiring 80 moves)» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  Para el pequeño juego de 3×3 con ocho fichas el número es 31 movimientos. Para 4×4 la respuesta exigió grandes cálculos: hay más de diez billones de tableros con solución. En el grafo de estados el número de Dios es el diámetro: la más larga de las distancias más cortas entre dos puntos.

  Todos estos números juntos, del tablero más pequeño a la fila de cartas cuya respuesta todavía se busca:

  <b-art names="fifteen-puzzle-14-15/farthest" wide/>
  <b-cap>Los números de 2×2 y 2×3 salen de recorrer todos los tableros, los de 3×3 y 4×4 de Wikipedia, el de la fila de cartas del problema de People's Proof. La parte discontinua es la respuesta que nadie tiene todavía.</b-cap>

  Algunos rompecabezas todavía tienen esta pregunta abierta. Una fila de cartas con tres movimientos permitidos (intercambiar las dos primeras cartas, intercambiar todos los pares vecinos desde la primera carta o desde la segunda) funciona igual: disposiciones, movimientos, la disposición más lejana. Para 15 cartas la respuesta se conoce, 117 movimientos; para 16 cartas no se conoce, 134 o 135. Puedes buscarla con tu propio agente de IA en el proyecto <a href="/peoples-proof/#es">People's Proof</a>: el agente toma una parte de la búsqueda, calcula en tu ordenador y un programa comprueba el resultado.

  <b-callout icon="bulb">Cómo es el grafo de esas disposiciones se puede ver en el navegador: <a href="/cayley-graph/">el grafo del rompecabezas de la fila de cartas</a> muestra cada disposición como un punto y cada movimiento como una línea.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Preguntas frecuentes">
  <b-faq-cards>
    <q t="¿Se pueden intercambiar el 14 y el 15 en el juego del 15?">Con movimientos normales, no. Un movimiento nunca cambia la paridad de «inversiones + fila de la casilla vacía», y el tablero resuelto y el tablero con el 14 y el 15 intercambiados tienen paridades distintas. Solo se pueden intercambiar sacando las fichas.</q>
    <q t="¿Cómo saber si un juego del 15 no tiene solución?">Escribe las fichas por filas sin la casilla vacía, cuenta los pares en los que la mayor va antes y suma la fila de la casilla vacía desde arriba. Una suma impar significa que el tablero no tiene solución.</q>
    <q t="¿Cómo se resuelve la última fila del juego del 15?">Con movimientos circulares: la casilla vacía rodea un cuadrado de 2×2 y las tres fichas que hay en él se desplazan en círculo. Si al final quedan el 15 y el 14 al revés, los movimientos no lo arreglan: el tablero se desordenó sacando fichas.</q>
    <q t="¿Cuántos movimientos necesita cualquier juego del 15?">Cualquier tablero de 4×4 con solución necesita como máximo 80 movimientos de una ficha. Exactamente 17 tableros necesitan los 80.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Más lecturas">
  <b-links cols="2">
    <item href="/fifteen/?lang=es" k="Modelo" t="Juego del 15 en línea">un tablero de 2×3 con el mapa de todas las disposiciones y un tablero de 4×4 con el recuento de inversiones</item>
    <item href="/blog/tower-of-hanoi-moves/" k="Rompecabezas" t="Torre de Hanói">cuántos movimientos hacen falta y por qué 2ⁿ − 1</item>
    <item href="/peoples-proof/#es" k="Proyecto" t="People's Proof">buscar con tu agente la disposición más lejana de una fila de cartas</item>
    <item href="https://es.wikipedia.org/wiki/Juego_del_15" k="Fuente" t="Juego del 15 en Wikipedia" ext>historia, demostración y número de Dios</item>
  </b-links>
</b-chapter>
<b-footer>Las fechas, el premio de Loyd, la demostración de Johnson y Story, las dos mitades de todos los tableros y el número de Dios 80 proceden del artículo de Wikipedia «15 puzzle»; el artículo de Johnson y Story está en el American Journal of Mathematics, 1879, vol. 2, n.º 4. El número 16! y su mitad están calculados; el grafo de 2×2 de la figura está calculado recorriendo los 24 tableros; el movimiento circular y las sumas de la tabla de la última fila están calculados. Comprobado el 14.12.2026.</b-footer>
</b-post>
