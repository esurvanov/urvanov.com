---
title: Torres de Hanói online: solución del rompecabezas, algoritmo y por qué hacen falta 2ⁿ − 1 movimientos
seoTitle: Torres de Hanói online: solución, algoritmo, 2ⁿ − 1
date: 2026-12-14
updated: 2026-12-15
description: Torres de Hanói online con mapa de todas las posiciones, la solución paso a paso, el algoritmo recursivo y los movimientos mínimos para 3, 4, 5 y 64 anillos.
tags: Torres de Hanói, rompecabezas, matemáticas, recursión, grafos de Cayley
category: research
layout: wide
math: true
mentions: Torres de Hanói, Torres de Hanói online, rompecabezas Torres de Hanói, solución Torres de Hanói, algoritmo Torres de Hanói, Torres de Hanói movimientos mínimos, Édouard Lucas, leyenda de los 64 discos, recursión, 2^n − 1, sistema binario, triángulo de Sierpiński, grafo de estados, diámetro de un grafo, algoritmo de Frame–Stewart, People's Proof
toc: answer=Respuesta | play=Online | solve=Paso a paso | binary=Binario | why=Por qué 2ⁿ − 1 | map=Mapa de posiciones | four=Cuatro varillas | legend=Leyenda | faq=Preguntas | next=Más
---

El rompecabezas de las Torres de Hanói con n anillos se resuelve en al menos 2ⁿ − 1 movimientos: 3 anillos en 7, 4 en 15, 5 en 31, 8 en 255. Para mover el anillo más grande, todos los demás tienen que estar en la tercera varilla, así que cada anillo nuevo duplica el trabajo y añade un movimiento.

<b-post series="kto">
<b-cta href="/peoples-proof/#es" k="Problema abierto · People's Proof" t="Trabaje en un problema sin resolver junto con matemáticos, a través de su propio agente de IA" icon="users">El problema lo plantearon los matemáticos del proyecto CayleyPy, el mismo equipo que enseñó a una red neuronal a resolver cubos de Rubik de 4×4×4 y 5×5×5: ¿cuántos movimientos necesita la disposición más enredada de una fila de 16 cartas, 134 o 135? Nadie lo sabe todavía. Su agente calcula y un programa comprueba cada resultado que trae.</b-cta>
<b-chapter id="answer" icon="help-circle" title="Respuesta: cuántos movimientos necesitan las Torres de Hanói">
  <b-why>El número mínimo de movimientos para una torre de n anillos es 2ⁿ − 1. Con menos no se puede<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “The minimum number of moves required to solve a Tower of Hanoi puzzle is 2^n − 1” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  Las Torres de Hanói son tres varillas y una pila de anillos de distintos tamaños en la izquierda. Hay que llevar los anillos a la varilla derecha con tres reglas:

  <b-steps round>
    <step t="Un anillo por movimiento">Solo se toma el anillo de arriba de una varilla.</step>
    <step t="Menor sobre mayor">Un anillo va a una varilla vacía o sobre un anillo más grande que él.</step>
    <step t="Objetivo">Toda la torre, en el mismo orden, en la varilla derecha.</step>
  </b-steps>

  El número de movimientos $2^n - 1$ crece deprisa: cada anillo nuevo lo duplica. En el gráfico se ve en la longitud de las barras: de 3 a 8 anillos cada barra mide el doble que la anterior y un movimiento más.

  <b-art names="tower-of-hanoi-moves/answer" wide/>
  <b-cap>Movimientos mínimos. Hasta 8 anillos las barras comparten escala; 10 y 64 anillos no caben en ella.</b-cap>

  El rompecabezas lo inventó el matemático francés <a href="https://es.wikipedia.org/wiki/%C3%89douard_Lucas" target="_blank" rel="noopener">Édouard Lucas</a> y lo publicó en 1883. El número 64 del gráfico viene de la leyenda que acompañaba al juego; se cuenta al final del artículo.
</b-chapter>

<b-chapter id="play" icon="play" title="Torres de Hanói online: el modelo y el mapa de todas las posiciones">
  <b-why>La fórmula se entiende mejor con las manos. A la izquierda del modelo está la torre: pulse la varilla de la que quiere tomar un anillo y luego la varilla donde ponerlo. A la derecha está el mapa de todas las posiciones de la torre: el punto naranja es donde está usted, la línea azul es su camino, el círculo azul es el objetivo.</b-why>

  <b-embed-frame src="/hanoi/?lang=es" title="Torres de Hanói online con el mapa de todas las posiciones" ratio="16/10"/>
  <b-cap>El modelo también se abre en su propia página: <a href="/hanoi/?lang=es">Torres de Hanói online con mapa de posiciones</a>. El botón «Sugerir un movimiento» hace un movimiento por el camino más corto desde la posición actual.</b-cap>

  Bajo la torre el modelo muestra tres números: «movimientos hechos», «el mínimo posible» y «hasta la meta sin errores». El primero y el tercero dicen si un movimiento sobró. Mientras no hay errores, su suma es $2^n - 1$: cada movimiento hecho acorta en uno la distancia al objetivo. Un movimiento de sobra hace crecer la suma:

  <b-table>
    <table><thead>
    <tr><th>Qué movimiento se hizo</th><th>Qué pasa con «hasta la meta sin errores»</th><th>Qué pasa con la suma «hechos + hasta la meta»</th></tr>
    </thead><tbody>
    <tr><td>por el camino más corto</td><td>baja en 1</td><td>no cambia</td></tr>
    <tr><td>hacia un lado</td><td>no cambia</td><td>sube en 1</td></tr>
    <tr><td>hacia atrás</td><td>sube en 1</td><td>sube en 2</td></tr>
    </tbody></table>
  </b-table>

  Así, el total de cualquier partida es $2^n - 1$ más los movimientos hacia un lado más el doble de los movimientos hacia atrás. En el mapa de la derecha los movimientos de sobra se ven enseguida: la línea azul se sale del lado del triángulo grande y luego vuelve a él.
</b-chapter>

<b-chapter id="solve" icon="list-check" title="Solución del rompecabezas paso a paso: tres anillos en 7 movimientos">
  <b-why>Si recorre la torre varias veces con el botón «Sugerir un movimiento», aparece una regularidad: el anillo más pequeño se mueve un turno sí y otro no, siempre en el mismo sentido alrededor de las varillas, y entre sus movimientos hay exactamente un movimiento permitido más.</b-why>

  <b-art names="tower-of-hanoi-moves/solve3" wide/>
  <b-cap>Ocho posiciones seguidas: de todos los anillos en la varilla izquierda a todos en la derecha. El anillo que se acaba de mover está en azul.</b-cap>

  Esta regularidad es una forma de resolver el rompecabezas que se aprende en un minuto:

  <b-steps round>
    <step t="Movimientos impares">El anillo más pequeño pasa a la varilla siguiente. Con un número impar de anillos va de izquierda a derecha en círculo (de la izquierda a la derecha, de la derecha a la del medio, de la del medio a la izquierda); con un número par, en el otro sentido.</step>
    <step t="Movimientos pares">Haga el único movimiento que no toca el anillo más pequeño: de los otros dos anillos de arriba, ponga el menor sobre el mayor o en la varilla vacía.</step>
    <step t="Final">Tras 2ⁿ − 1 movimientos la torre está en la varilla derecha.</step>
  </b-steps>

  El error más común está en el primer movimiento: poner el anillo pequeño en la varilla derecha, adonde debe ir toda la torre. Con un número par de anillos eso es un rodeo: con cuatro anillos el primero va a la varilla del medio.

  **Un programa de seis líneas da el mismo orden de movimientos.** Funciona de otra manera que la regla del «anillo pequeño en círculo»: mueve la torre a través del mismo problema con un anillo menos. Esta técnica se llama recursión.

  <b-codebox title="Torres de Hanói en Python" copy>
    def hanoi(n, src, dst, via):
        if n == 0:
            return []
        return (hanoi(n - 1, src, via, dst)
                + [(src, dst)]
                + hanoi(n - 1, via, dst, src))

    moves = hanoi(3, "A", "C", "B")
    print(len(moves), moves)
  </b-codebox>

  En el programa las varillas son letras: A es la izquierda, B la del medio, C la derecha. La llamada `hanoi(3, "A", "C", "B")` significa «llevar tres anillos de la varilla `A` a la `C`, usando `B` como auxiliar». El programa imprime el número de movimientos y los movimientos mismos, los mismos siete de la imagen anterior:

  <b-codebox title="Lo que imprime el programa">
    7 [('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C')]
  </b-codebox>

  Por qué tres líneas dentro de la función dan exactamente estos siete movimientos se ve si cada llamada de la función se dibuja como un marco:

  <b-art names="tower-of-hanoi-moves/nest" wide/>
  <b-cap>El marco grande es toda la torre; los pequeños son la misma tarea para dos anillos y para uno. En naranja, el movimiento del anillo más grande. Abajo, los 7 movimientos en orden.</b-cap>

  Cada marco resuelve la misma tarea que toda la torre: llevar los anillos de arriba a la varilla auxiliar, llevar el de abajo al objetivo y volver a poner encima los de arriba. Dentro del marco de tres anillos hay dos marcos de dos anillos, y dentro de cada uno, dos marcos de un anillo. Un marco de un anillo es un solo movimiento, y ahí se acaba el anidamiento; en el programa lo hace la línea `if n == 0`.
</b-chapter>

<b-chapter id="binary" icon="code" title="Contar en binario: el número del movimiento dice qué anillo mover">
  <b-why>Hay una tercera forma de encontrar el siguiente movimiento, sin programa y sin la regla del anillo pequeño. Escriba el número del movimiento en binario: la cantidad de ceros al final dice qué anillo se mueve, contando desde el más pequeño<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the ordinal of the disk to be moved during move m is the number of times m can be divided by 2” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/binary" wide/>
  <b-cap>Los siete movimientos de la torre de tres anillos. Sin ceros al final se mueve el anillo pequeño; con un cero, el mediano; con dos ceros, el grande.</b-cap>

  La cantidad de ceros al final del número binario es cuántas veces se divide entre 2 el número del movimiento. Los números impares no se dividen entre 2 ni una vez, así que en los movimientos impares siempre se mueve el anillo más pequeño: la misma regla que en la solución paso a paso. El anillo más grande se mueve una sola vez, en el movimiento $2^{n-1}$, justo en la mitad de la solución; en el dibujo de los marcos es la celda naranja del centro.
</b-chapter>

<b-chapter id="why" icon="refresh-cw" title="El algoritmo recursivo: por qué hacen falta exactamente 2ⁿ − 1 movimientos">
  <b-why>Los marcos del programa también dan una demostración de la fórmula. Sea T(n) el mínimo de movimientos para una torre de n anillos. Los pasos 1–4 cuentan los movimientos de la solución por marcos; el paso 5 demuestra que ninguna otra solución es más corta.</b-why>

  **Paso 1. Un anillo.** Una torre de un anillo necesita un movimiento:

  $$T(1) = 1$$

  <b-art names="tower-of-hanoi-moves/fBase" wide/>

  **Paso 2. Una torre de n anillos.** El anillo más grande solo puede moverse cuando todos los demás están en la tercera varilla. Así que la solución mueve n − 1 anillos, luego el más grande y luego otra vez n − 1 anillos:

  $$T(n) = T(n-1) + 1 + T(n-1) = 2\,T(n-1) + 1$$

  <b-art names="tower-of-hanoi-moves/why" wide/>
  <b-cap>El inicio y las tres etapas de la solución: n − 1 anillos a la varilla del medio, el más grande a la derecha, n − 1 anillos encima.</b-cap>

  **Paso 3. Duplicar.** El «+ 1» del paso 2 estorba. Sume 1 a ambos lados y pasa dentro del paréntesis:

  $$T(n) + 1 = 2\,\bigl(T(n-1) + 1\bigr)$$

  Así que el número $T(n) + 1$ se duplica exactamente con cada anillo nuevo. En la imagen son las columnas: la parte azul son los movimientos, la franja naranja de abajo es el uno añadido.

  <b-art names="tower-of-hanoi-moves/fDouble" wide/>

  **Paso 4. La fórmula.** Con un anillo $T(1) + 1 = 2$. Duplicado $n - 1$ veces más, este número se convierte en $2^n$. Reste uno:

  $$T(n) = 2^n - 1$$

  <b-art names="tower-of-hanoi-moves/fClose" wide/>

  **Paso 5. Con menos no se puede.** Los pasos 1–4 contaron los movimientos de una solución, y otra podría ser más corta. No puede serlo: en cualquier solución el anillo más grande se mueve al menos una vez. Antes de su primer movimiento los demás anillos tienen que ir a la tercera varilla, y después de su último movimiento tienen que volver encima de él. Cada uno de esos traslados es el mismo problema para n − 1 anillos, así que:

  $$T(n) \ge T(n-1) + 1 + T(n-1)$$

  <b-art names="tower-of-hanoi-moves/fLower" wide/>

  El lado derecho es la fórmula del paso 2, así que la solución por marcos es la más corta posible.
</b-chapter>

<b-chapter id="map" icon="grid" title="El mapa de todas las posiciones: un triángulo de Sierpiński">
  <b-why>La solución por marcos es un camino del inicio al final. Para ver todos los caminos a la vez hace falta un mapa: cada posición de la torre es un punto, cada movimiento es una línea entre dos puntos. Para la torre de tres anillos el mapa tiene 27 puntos y 39 líneas.</b-why>

  <b-art names="tower-of-hanoi-moves/graph" wide/>
  <b-cap>Las 27 posiciones de la torre de tres anillos. En azul, la solución de 7 movimientos, de todos los anillos a la izquierda a todos a la derecha.</b-cap>

  Hay exactamente 27 puntos porque cada anillo puede estar en cualquiera de las tres varillas, y el orden en una varilla es siempre el mismo, el más grande abajo: $3 \cdot 3 \cdot 3 = 27$, y $3^n$ para n anillos. Las tres esquinas del mapa son las posiciones con todos los anillos en una varilla. Cada triángulo de esquina es el mismo mapa para una torre con un anillo menos: reúne todas las posiciones en las que el anillo más grande se queda en una misma varilla. A medida que se añaden anillos, el dibujo se parece cada vez más al triángulo de Sierpiński, un fractal en el que cada esquina repite el todo<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “As more disks are added, the graph representation of the game will resemble a fractal figure, the Sierpiński triangle” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  Los matemáticos llaman a un mapa así grafo de estados. El más largo de los caminos más cortos entre dos de sus puntos se llama diámetro: el número de movimientos que siempre basta para ir de cualquier posición a cualquier otra. Para la torre de tres varillas el diámetro se conoce, $2^n - 1$, y la solución del rompecabezas es un camino exactamente de esa longitud, por un lado del triángulo grande<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “The diameter of these graphs, and the length of the solution to the standard form of the Tower of Hanoi puzzle … is 2^n − 1” — en.wikipedia.org/wiki/Hanoi_graph"/>.
</b-chapter>

<b-chapter id="four" icon="target" title="Cuatro varillas: una respuesta que tardó 73 años y una pregunta aún abierta">
  <b-why>Con tres varillas las dos preguntas están cerradas: cuántos movimientos hacen falta para mover la torre y cuál es el diámetro del mapa. Añada una cuarta varilla y la segunda pregunta sigue sin respuesta<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “What is the diameter of the graphs H^k_n for k > 3?” — en.wikipedia.org/wiki/Hanoi_graph"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/pegs4" wide/>
  <b-cap>A la izquierda, tres varillas: las dos respuestas se conocen. A la derecha, cuatro varillas: se conoce la forma más rápida de mover la torre, pero no el par de posiciones más alejadas.</b-cap>

  Con cuatro varillas la torre se mueve mucho más rápido: para 15 anillos bastan 129 movimientos en lugar de 32 767<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the optimal solution for the 15-disk and 4-peg case as 129 steps” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>. Los matemáticos <a href="https://mathgenealogy.org/id.php?id=15590" target="_blank" rel="noopener">James Frame</a> y <a href="https://en.wikipedia.org/wiki/Bonnie_Stewart" target="_blank" rel="noopener">Bonnie Stewart</a> <a href="https://doi.org/10.2307/2304268" target="_blank" rel="noopener">propusieron en 1941 el método que da estas cifras</a>, pero <a href="https://www.imo.universite-paris-saclay.fr/~bousch/" target="_blank" rel="noopener">Thierry Bousch</a> no demostró que no existe nada más rápido hasta 2014: <a href="https://doi.org/10.36045/bbms/1420071861" target="_blank" rel="noopener">su artículo «La quatrième tour de Hanoï»</a>, en francés, se puede leer libremente. Para cinco varillas o más, el mismo método solo se supone el mejor; no hay demostración.

  La pregunta del diámetro, el par de posiciones más alejadas, está abierta para cuatro varillas. En una pregunta abierta parecida se puede trabajar ahora mismo: una fila de cartas con tres movimientos permitidos (intercambiar las dos primeras cartas, intercambiar cada par vecino empezando por la primera carta o por la segunda) también tiene un mapa de posiciones, y para 16 cartas su diámetro se desconoce: 134 o 135 movimientos. Si quiere trabajar en un problema así junto con su propio agente de IA, únase al proyecto <a href="/peoples-proof/#es">People's Proof</a>; el mapa de disposiciones está en <a href="/cayley-graph/">el grafo del rompecabezas de la fila de cartas</a>.
</b-chapter>

<b-chapter id="legend" icon="flag" title="La leyenda de los 64 anillos de oro">
  <b-why>El número 64 del gráfico del principio viene de la leyenda que Lucas añadió al juego. En un templo de Benarés, los brahmanes mueven la «Torre sagrada de Brahma» de 64 anillos de oro, y cuando terminen, el mundo se acabará<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “Brahmins at a temple in Benares … the 'Sacred Tower of Brahma', consisting of 64 golden disks” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  Según la fórmula necesitan $2^{64} - 1$ movimientos, más de 18 trillones. Incluso sin errores y a un movimiento por segundo son unos 585 000 millones de años, unas 42 veces la edad actual del universo<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “would be 2^64 − 1 seconds or 585 billion years … roughly 42 times the estimated current age of the universe” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  <b-art names="tower-of-hanoi-moves/legend64" wide/>
  <b-cap>El universo tiene unos 13 800 millones de años. Mover una torre de 64 anillos a un movimiento por segundo lleva 42 veces más.</b-cap>

  La leyenda tiene versiones: un monasterio en lugar de un templo, monjes en lugar de brahmanes, y a veces el monasterio está en Hanói. El nombre del juego remite a la capital del actual Vietnam. Lucas publicó el rompecabezas con otro nombre, como si lo hubiera encontrado «N. Claus de Siam», anagrama de «Lucas d'Amiens», Lucas de Amiens<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “N. Claus (de Siam)” (an anagram of “Lucas d'Amiens”) — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.
</b-chapter>
<b-chapter id="faq" icon="chat" title="Preguntas frecuentes">
  <b-faq-cards>
    <q t="¿Cuál es el número mínimo de movimientos en las Torres de Hanói?">Para n anillos, 2ⁿ − 1: 3 anillos necesitan 7 movimientos, 4 necesitan 15, 5 necesitan 31, 6 necesitan 63, 7 necesitan 127, 8 necesitan 255. Con menos no se puede.</q>
    <q t="¿Cómo se resuelven las Torres de Hanói?">En los movimientos impares, pase el anillo más pequeño a la varilla siguiente en círculo; en los pares, haga el único otro movimiento permitido. Tras 2ⁿ − 1 movimientos la torre está en su sitio.</q>
    <q t="¿Cuál es el algoritmo para resolver las Torres de Hanói?">Recursivo: llevar los n − 1 anillos de arriba a la varilla auxiliar, pasar el anillo más grande a la varilla objetivo y volver a llevar encima los n − 1 anillos. Eso da T(n) = 2·T(n − 1) + 1 = 2ⁿ − 1.</q>
    <q t="¿Dónde jugar a las Torres de Hanói online?">Aquí mismo: <a href="/hanoi/?lang=es">un modelo de las Torres de Hanói</a> con 3–7 anillos, contador de movimientos y un mapa de todas las posiciones que muestra su camino.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Para seguir leyendo">
  <b-links cols="2">
    <item href="/blog/fifteen-puzzle-14-15/" k="Rompecabezas" t="El 15-puzzle: 14 y 15">por qué esta posición no se puede resolver</item>
    <item href="/blog/longest-ring-arrangement/" k="Explicación" t="La disposición más enredada en un anillo">la misma pregunta sobre la posición más lejana</item>
    <item href="/peoples-proof/#es" k="Proyecto" t="People's Proof">encontrar con su agente la disposición más lejana de una fila de cartas</item>
    <item href="https://es.wikipedia.org/wiki/Torres_de_Han%C3%B3i" k="Fuente" t="Torres de Hanói en Wikipedia" ext>historia, soluciones, variantes</item>
  </b-links>
</b-chapter>
<b-footer>La fórmula, el método binario, la leyenda y sus versiones, el seudónimo de Lucas, los 585 000 millones de años y la comparación con la edad del universo, las cuatro varillas y los 129 movimientos para 15 anillos proceden del artículo de Wikipedia «Tower of Hanoi»; el diámetro y la pregunta abierta para cuatro o más varillas, de «Hanoi graph». La solución de tres anillos, el mapa de 27 posiciones y los marcos anidados de las imágenes los calcula un programa. Fecha de comprobación: 14.12.2026.</b-footer>
</b-post>
