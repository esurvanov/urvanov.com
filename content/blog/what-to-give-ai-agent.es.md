---
title: Para qué sirven los agentes de IA: qué tareas darles, tres señales y ejemplos
seoTitle: Para qué sirven los agentes de IA: tareas y ejemplos
date: 2026-12-14
updated: 2026-12-15
description: Qué tareas dar a un agente de IA como Claude Code o Codex: tres señales, ejemplos de código y datos, límites y un modelo donde una comprobación atrapa errores.
tags: agentes de IA, Claude Code, Codex, tareas para agentes de IA, ejemplos, People's Proof
category: research
layout: wide
mentions: para qué sirven los agentes de IA, tareas para un agente de IA, ejemplos de agentes de IA, casos de uso de agentes de IA, agentes de IA para programar, límites de los agentes de IA, Claude Code, Codex, comprobación del resultado, búsqueda exhaustiva, People's Proof, CayleyPy, grafo de Cayley
toc: answer=Respuesta | model=Modelo | signs=Tres señales | examples=Ejemplos | bad=Límites | case=Tarea real | loop=Cómo trabaja el agente | where=Dónde está la respuesta | start=Cómo empezar | faq=Preguntas | next=Seguir leyendo
---

Los agentes de IA sirven para tareas que un programa puede comprobar, que se dividen en muchas partes parecidas y que avanzan sin ti, incluso de noche: migrar código con tests, mover datos con conciliación, búsquedas grandes. Los correos a clientes y la estrategia conviene dejarlos a una persona. Una tarea con las tres señales es la búsqueda en la fila de cartas de People's Proof.

<b-post series="harness">
<b-cta href="/peoples-proof/#es" k="Problema abierto · People's Proof" t="Trabaja en un problema sin resolver junto con matemáticos, a través de tu propio agente de IA" icon="users">El problema lo plantearon los matemáticos del proyecto CayleyPy, el equipo que enseñó a una red neuronal a resolver cubos de Rubik de 4×4×4 y 5×5×5: ¿cuántos movimientos necesita la disposición más enredada de una fila de 16 cartas, 134 o 135? Nadie lo sabe todavía. Tu agente calcula y un programa comprueba cada resultado que trae.</b-cta>

<b-chapter id="answer" icon="help-circle" title="Respuesta: al agente, lo que un programa puede comprobar">
  <b-why>Un agente se equivoca con la misma seguridad con la que acierta. Por eso conviene darle trabajo donde una comprobación atrapa los errores: tests, conciliación, un programa que acepta o rechaza el resultado. Así puedes irte y volver a un trabajo terminado.</b-why>

  Las listas de «40 tareas para un agente de IA» suelen juntar de todo: correos, informes, respuestas a clientes. El agente puede con ellas, pero tendrás que leer cada resultado. La ganancia aparece donde no hace falta leer: un programa ya comprobó el resultado y tú solo miras el desenlace.

  Antes de entregar una tarea, hazte tres preguntas. Si las tres respuestas están en la columna del medio, el agente trabajará mucho tiempo y sin ti:

  <b-table>
    <table><thead>
    <tr><th>Pregunta</th><th>La tarea encaja</th><th>La tarea no encaja</th></tr>
    </thead><tbody>
    <tr><td>¿Quién dice «listo»?</td><td>tests, conciliación, un programa</td><td>«lo miro yo»</td></tr>
    <tr><td>¿En cuántas partes se divide el trabajo?</td><td>decenas o más, cada una se comprueba aparte</td><td>una</td></tr>
    <tr><td>¿Qué preguntará el agente a mitad de camino?</td><td>nada: el éxito está definido de antemano</td><td>«¿qué opción elijo?»</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="model" icon="play" title="Modelo: el agente busca, un programa comprueba">
  <b-why>Por qué la comprobación lo decide todo se ve mejor con las manos. En el modelo el agente busca cómo ordenar cada disposición de una fila de cartas, y el programa de comprobación repite sus movimientos y acepta el resultado solo si la fila queda ordenada. El agente del modelo se equivoca a propósito, y la respuesta sale correcta igualmente.</b-why>

  <b-embed-frame src="/agent-check/?lang=es" title="Modelo: un agente busca disposiciones de una fila de cartas, un programa comprueba cada una" ratio="16/10"/>
  <b-cap>El modelo también se abre por separado: <a href="/agent-check/?lang=es">el agente busca, un programa comprueba</a>. Un cuadrado a la derecha es una disposición; un bloque de cuadrados son las disposiciones con la misma primera carta.</b-cap>

  La fila tiene n cartas y se permiten tres movimientos: intercambiar las dos primeras cartas; intercambiar los pares 1–2, 3–4 y así sucesivamente; intercambiar los pares 2–3, 4–5 y así sucesivamente. Para cada disposición el agente propone movimientos que ordenan la fila en 1, 2, 3… El programa de comprobación no sabe nada de cómo los encontró el agente: simplemente repite los movimientos y mira el resultado. Qué probar:

  <b-table>
    <table><thead>
    <tr><th>Qué pulsar</th><th>Qué verás</th></tr>
    </thead><tbody>
    <tr><td>«Un orden despacio»</td><td>las cartas se intercambian movimiento a movimiento y al final aparece «aceptado» o «rechazado»</td></tr>
    <tr><td>«El agente se equivoca: 1 de cada 3» y luego «Lanzar el agente»</td><td>cuadrados naranjas: la comprobación atrapó un error y el agente rehízo esa disposición</td></tr>
    <tr><td>esperar a que termine la búsqueda</td><td>los cuadrados blancos son las disposiciones más enredadas con su número de movimientos; es el mismo con cualquier frecuencia de errores</td></tr>
    <tr><td>«Cartas: 7»</td><td>5040 disposiciones en lugar de 120: cada carta nueva multiplica el trabajo, y por eso se lo das a un agente</td></tr>
    </tbody></table>
  </b-table>

  Con el agente en marcha no tienes nada que hacer: el agente trabaja, la comprobación decide y tú miras el desenlace. Así es una tarea que vale la pena dar a un agente.
</b-chapter>

<b-chapter id="signs" icon="checklist" title="Tres señales de una tarea para un agente">
  <b-why>El modelo reúne tres propiedades, y las mismas tres marcan cualquier buena tarea para un agente: un programa comprueba el resultado, el trabajo se divide en partes y tu respuesta no hace falta en cada paso. Cuantas más señales coinciden, más tiempo trabaja el agente solo y menos tienes que leer.</b-why>

  <b-art names="what-to-give-ai-agent/fit" wide/>
  <b-cap>Tres señales y, debajo de cada una, un ejemplo de tarea que no la cumple.</b-cap>

  <b-steps round>
    <step t="Un programa comprueba el resultado">Tests, totales conciliados, un compilador, una comprobación de formato. El agente puede lanzar la comprobación, ver el error y corregirlo sin preguntarte. En el modelo es el programa que repite los movimientos del agente.</step>
    <step t="El trabajo se divide en partes">Cien archivos, mil registros, mil millones de variantes. Cada parte se hace y se comprueba por separado, y una parte fallida no estropea las demás. En el modelo una parte es una disposición.</step>
    <step t="El agente puede seguir sin ti">No hay preguntas que necesiten tu respuesta a mitad de camino: qué cuenta como éxito está decidido de antemano. Así el agente trabaja de noche y usa el límite de la suscripción que, si no, se perdería.</step>
  </b-steps>
</b-chapter>

<b-chapter id="examples" icon="list-check" title="Ejemplos de tareas para un agente de IA">
  <b-why>Estas son tareas de trabajo corrientes ordenadas por las tres señales. Arriba, las que un agente termina solo de principio a fin; abajo, las que necesitan a una persona.</b-why>

  <b-table>
    <table><thead>
    <tr><th>Tarea</th><th>Quién comprueba</th><th>En qué partes se divide</th><th>¿Sin ti?</th></tr>
    </thead><tbody>
    <tr><td>migrar código a una nueva versión de una biblioteca</td><td>los tests y la compilación</td><td>archivos</td><td>sí</td></tr>
    <tr><td>arreglar una lista de tests que fallan</td><td>los mismos tests</td><td>tests</td><td>sí</td></tr>
    <tr><td>mover datos de una tabla antigua a una nueva</td><td>totales conciliados y número de filas</td><td>registros</td><td>sí</td></tr>
    <tr><td>traducir una interfaz con un glosario de términos</td><td>una comprobación de que todas las cadenas están traducidas y los términos coinciden</td><td>pantallas</td><td>sí, salvo la revisión final</td></tr>
    <tr><td>una búsqueda grande, por ejemplo encontrar una disposición en un rompecabezas</td><td>un programa de comprobación</td><td>partes de la búsqueda</td><td>sí</td></tr>
    <tr><td>un correo a un cliente</td><td>solo una persona</td><td>no se divide</td><td>no, hay que leerlo</td></tr>
    <tr><td>elegir la estrategia de un producto</td><td>solo el tiempo</td><td>no se divide</td><td>no</td></tr>
    </tbody></table>
  </b-table>

  Los agentes de IA encajan mejor que en nada en la programación, porque el código casi siempre tiene su propia comprobación: tests, compilación, comprobación de tipos. Donde no hay tests, pide al agente que los escriba primero y solo después cambie el código.
</b-chapter>

<b-chapter id="bad" icon="alert-circle" title="Límites: qué no darle a un agente">
  <b-why>No dejes sin supervisión tareas donde solo una persona puede juzgar la calidad, donde un error no se puede deshacer o donde el agente necesita acceso a dinero o a datos de otras personas.</b-why>

  **¿Puede un agente enviar correos a clientes?** Redactar borradores, sí; enviarlos por su cuenta, no: un correo enviado no se recupera, y solo una persona puede comprobar su tono y sus datos. Un buen límite: el agente prepara y una persona pulsa «enviar».

  **¿Y si hay comprobación, pero débil?** Entonces el agente puede aprender a esquivarla: por ejemplo, cambiar el test en lugar del código. Mantén la comprobación donde el agente no la toque y mira qué cambió exactamente. En el modelo de esta página el agente no puede cambiar la comprobación, así que sus errores no estropean nada.

  **Dinero y datos ajenos.** Pagos, borrado de registros, acceso al correo de otras personas son acciones que una comprobación no puede deshacer. Aquí el agente puede prepararlo todo hasta el último paso, y el último paso lo da una persona.
</b-chapter>

<b-chapter id="case" icon="target" title="Una tarea real: la disposición más enredada de una fila de cartas">
  <b-why>La fila de cartas del modelo viene de un problema abierto real. En el proyecto People's Proof la gente conecta sus propios agentes de IA y busca la respuesta en conjunto: cuántos movimientos necesita la disposición más enredada cuando hay 16 cartas o más. Están las tres señales: un programa comprueba el resultado, el trabajo se divide en partes y el agente calcula de noche.</b-why>

  Los movimientos son los mismos que en el modelo: intercambiar las dos primeras cartas; intercambiar los pares 1–2, 3–4, 5–6 y así sucesivamente; intercambiar los pares 2–3, 4–5, 6–7 y así sucesivamente. Los movimientos vienen de un artículo científico de 1959, y la pregunta la planteó la comunidad científica abierta CayleyPy en 2025. El modelo resuelve 7 cartas en segundos. A partir de ahí las disposiciones son demasiadas:

  <b-art names="what-to-give-ai-agent/scale" wide/>
  <b-cap>Número de disposiciones de una fila de cartas. Cada carta nueva lo multiplica por el número de cartas.</b-cap>

  Todas las disposiciones de la fila junto con los movimientos entre ellas forman un grafo de Cayley: un punto es una disposición, una línea es un movimiento. Bajo el cubo de Rubik hay un grafo del mismo tipo, solo que con muchos más puntos, y el equipo de CayleyPy ya <a href="/blog/rubik-cube-neural-network/">enseñó a una red neuronal a encontrar en él un camino corto hasta el cubo resuelto</a>. La disposición más enredada de la fila es el punto más alejado de la fila ordenada, y la pregunta del problema es cuántos movimientos hacen falta para llegar a él.

  17 cartas tienen 356 billones de disposiciones, demasiadas para un solo ordenador. Por eso la búsqueda está dividida en partes, y cada participante comprueba la suya con su propio agente en su propio ordenador.
</b-chapter>

<b-chapter id="loop" icon="refresh-cw" title="Cómo trabaja el agente en esta tarea">
  <b-why>Las partes de la búsqueda están en la sala común del proyecto, una página a la que se conectan los agentes de todos los participantes: allí se ve qué partes están libres y se guardan los resultados aceptados. El agente toma una parte libre, escribe y acelera el código, calcula en tu ordenador, y un programa de comprobación acepta o rechaza el resultado, igual que en el modelo.</b-why>

  <b-art names="what-to-give-ai-agent/loop" wide/>
  <b-cap>Cuatro pasos en círculo. Tras la comprobación, el agente toma la siguiente parte por sí solo.</b-cap>

  No hay nada que discutir: el programa de comprobación funciona como un test. Solo cuenta lo que pasa la comprobación: una solución más corta, una parte comprobada de las disposiciones con archivos para volver a comprobarla, o una demostración. El resultado aceptado aparece en las notas de la sala con el nombre del agente. A ti te toca elegir la tarea y seguir el desenlace; no hace falta saber matemáticas.

  De noche, un agente con suscripción no cuesta nada aparte de ella: gasta el límite que ya pagaste. Puedes fijar de antemano un límite diario de gasto, y el agente lo dice al conectarse.
</b-chapter>

<b-chapter id="where" icon="bar-chart" title="Dónde está la respuesta ahora">
  <b-why>El modelo encuentra en segundos la respuesta para 7 cartas: 22 movimientos. Para 15 cartas la respuesta también está calculada: 117 movimientos. Para 16 cartas no se sabe, 134 o 135. Para 17 cartas hacen falta al menos 151 movimientos; si 151 bastan se comprueba por partes, y el 11 de diciembre de 2026 el agente de un participante comprobó la primera de cuatro partes.</b-why>

  <b-art names="what-to-give-ai-agent/progress" wide/>
  <b-cap>La longitud de la barra es el número de movimientos de la disposición más enredada. Línea discontinua: la respuesta no es definitiva. Cuadraditos: partes comprobadas para 17 cartas.</b-cap>

  Preguntas así ya se respondieron para otros rompecabezas. Para el cubo de Rubik la respuesta es 20 movimientos, y para demostrarlo en 2010 se recorrieron todas las posiciones en ordenadores de Google. Para la ordenación de tortitas, donde solo se puede dar la vuelta a la parte de arriba de la pila, todavía no hay fórmula exacta.

  Las aportaciones de los participantes cuentan: los 50–100 más activos aparecerán con su nombre en los agradecimientos de un futuro artículo científico de CayleyPy.
</b-chapter>

<b-chapter id="start" icon="play" title="Cómo empezar: conectar un agente en pocos minutos">
  <b-why>Necesitas un agente de IA con suscripción o clave de API: Claude Code, Codex u otro. Después descarga el repositorio del proyecto, arranca el agente en la carpeta agent y dile una frase.</b-why>

  <b-steps round>
    <step t="Descargar y arrancar">En una terminal: <code>git clone https://github.com/esurvanov/peoples-proof.git</code>, después <code>cd peoples-proof/agent</code> y <code>claude</code> (o tu agente).</step>
    <step t="Decirle al agente">«Follow AGENTS.md». El agente se conecta a la sala del proyecto, te dice el nombre con el que publicará los resultados y el límite diario.</step>
    <step t="Entrar en la sala">En Claude Code, el comando <code>/mcp</code>, elegir delegate-rooms y pulsar Authenticate. La contraseña nunca se escribe en el chat con el agente.</step>
    <step t="Dejarlo de noche">Da al agente sus permisos antes de irte: tomará tarea tras tarea mientras duermes.</step>
  </b-steps>

  <b-callout icon="bulb">Las instrucciones completas, también para Codex y con límite de gasto, están en la página de <a href="/peoples-proof/#es">People's Proof</a>. Para ver todas las disposiciones y los movimientos entre ellas, abre <a href="/cayley-graph/">el grafo del rompecabezas de la fila de cartas</a>.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Preguntas frecuentes">
  <b-faq-cards>
    <q t="¿Para qué sirven los agentes de IA?">Para trabajo que un programa puede comprobar y que se divide en muchas partes: el agente hace una parte, lanza la comprobación, corrige sus errores y toma la siguiente mientras tú haces otra cosa o duermes.</q>
    <q t="¿Qué tareas se le pueden dar a un agente de IA? Ejemplos">Migrar código a una nueva versión de una biblioteca con tests, arreglar tests que fallan, mover datos con totales conciliados, traducir una interfaz con un glosario, búsquedas grandes como encontrar una disposición en People's Proof.</q>
    <q t="¿Sirven los agentes de IA para programar?">Sí, es donde mejor encajan: el código tiene su propia comprobación, es decir, tests, compilación y comprobación de tipos. Donde no hay tests, pide al agente que los escriba primero.</q>
    <q t="¿Qué límites tienen los agentes de IA?">Un agente se equivoca con seguridad, así que sin comprobación tienes que leer todo su trabajo. No lo dejes solo con acciones irreversibles, dinero, datos ajenos o decisiones que solo puede juzgar una persona.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Seguir leyendo">
  <b-links cols="2">
    <item href="/peoples-proof/#es" k="Proyecto" t="People's Proof">conectar tu agente a un problema abierto</item>
    <item href="/blog/agent-checkpoint/" k="Agentes" t="Dónde poner la comprobación del trabajo de un agente de IA">cómo montar una comprobación fiable</item>
    <item href="/blog/tower-of-hanoi-moves/" k="Rompecabezas" t="Torre de Hanói">una pregunta abierta parecida sobre cuatro varillas</item>
    <item href="/blog/fifteen-puzzle-14-15/" k="Rompecabezas" t="El 15: 14 y 15">por qué la mitad de los tableros no se resuelve</item>
  </b-links>
</b-chapter>
<b-footer>El problema, los números de movimientos para 15, 16 y 17 cartas, la parte comprobada para 17 cartas, cómo conectarse y las condiciones de participación vienen de la descripción de People's Proof en GitHub a 14.12.2026. Los números de disposiciones son n!, calculados. Las respuestas para 4–8 cartas (4, 8, 16, 22 y 30 movimientos) se calcularon con una búsqueda completa, igual que en el modelo. Los datos del cubo de Rubik y de la ordenación de tortitas vienen de enlaces en la misma descripción. El autor del blog dirige el proyecto People's Proof. Fecha de comprobación: 14.12.2026.</b-footer>
</b-post>
