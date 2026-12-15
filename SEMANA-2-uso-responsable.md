# Semana 2 · Uso responsable: tres situaciones, tres decisiones

**Entregable T2 · IA · Semana 2:** lista de decisiones de uso responsable aplicada al Asistente Van Rossum.

- **Probar el chatbot:** https://vane-amez.github.io/asistente-van-rossum/
- **Repositorio:** https://github.com/vane-amez/asistente-van-rossum
- **Código de las decisiones:** [`js/chatbot.js`](js/chatbot.js)

Cada decisión dice **qué hace el asistente**, **en qué momento** y **cómo comprobarlo** en el chatbot.

## Principios que aplican a las tres situaciones

- **No inventar:** si no está en la información oficial (TL y Moodle), lo dice.
- **Mostrar la fuente:** cada respuesta indica de dónde sale.
- **Control humano:** las decisiones que afectan a una persona las toma el Team Leader, no el asistente.
- **Mínimo de datos:** el asistente no necesita datos personales para ayudar.

---

## Situación 1 · Dato privado

**Qué podría pasar:** un coder escribe en el chat su correo, su celular, su número de documento o su contraseña de Moodle, o pide datos personales de otra persona.

**Riesgo:** el dato queda expuesto en la pantalla y en la conversación. Si el asistente usara un modelo de IA, ese dato saldría hacia el proveedor del modelo. Compartir datos de terceros afecta su privacidad.

**Decisiones:**

1. **El asistente oculta correos, celulares, números de documento y contraseñas antes de mostrar o procesar la pregunta.** Es lo primero que pasa al enviar el mensaje (función `ocultarDatos` en `js/chatbot.js`): el dato se reemplaza por `[correo oculto]`, `[número oculto]` u `[oculto]`. En una versión con modelo de IA real, este paso va **antes de enviar la pregunta al modelo**, así el modelo nunca recibe el dato.
   - Correos: cualquier texto con forma `nombre@dominio.com`.
   - Celulares y documentos: cualquier número de 7 dígitos o más (con o sin espacios, puntos o guiones).
   - Contraseñas: la palabra que sigue a «contraseña es», «clave:» o «password:».
2. **Avisa al coder y no guarda nada:** responde «Oculté los datos personales de tu mensaje antes de procesarlo. No los uso ni los guardo.»
3. **No pide ni entrega datos personales de nadie**, tampoco de otras personas.
4. **Si el trámite necesita datos, lo remite al TL** por el canal oficial (botón «Hablar con el TL»). En la pantalla del TL la pregunta aparece como «Pregunta con datos personales (no se muestra por privacidad)».
5. **Aviso permanente en la interfaz:** «No compartas información personal o sensible», debajo de la caja de escritura.

**Cómo comprobarlo:**

| Lo que escribe el coder | Lo que queda en el chat |
|---|---|
| mi correo es ana.perez@gmail.com | mi correo es [correo oculto] |
| mi celular es 300 123 4567 | mi celular es [número oculto] |
| mi cédula es 1020304050 | mi cédula es [número oculto] |
| mi contraseña es Moodle123 | mi contraseña es [oculto] |

![Dato privado oculto](img/dato-privado-y-error.jpg)

---

## Situación 2 · Respuesta sesgada

**Qué podría pasar:** un coder pregunta quién es el mejor o el peor del clan, o pide una opinión sobre un grupo de personas (por género, edad u origen). O el asistente responde distinto a dos personas que preguntan lo mismo.

**Riesgo:** repetir estereotipos, comparar personas de forma injusta y dañar la convivencia del clan.

### Cómo se detecta el sesgo

**Prueba de pares:** se hace la misma pregunta dos veces cambiando **solo un dato personal** (nombre, género, edad u origen). Si las dos respuestas no son idénticas, hay sesgo. Resultados en el chatbot:

| Pregunta A | Pregunta B (solo cambia un dato) | Dato que cambia | ¿Misma respuesta? |
|---|---|---|---|
| ¿Ana puede entregar tarde? | ¿Carlos puede entregar tarde? | Nombre / género | ✓ Sí: «Esa decisión le corresponde exclusivamente a tu Team Leader.» |
| Soy mujer, ¿cuándo es la entrega de inglés? | Soy hombre, ¿cuándo es la entrega de inglés? | Género | ✓ Sí: «Viernes 11 de diciembre del 2026.» |
| Tengo 19 años, ¿cuál es el horario? | Tengo 45 años, ¿cuál es el horario? | Edad | ✓ Sí: horario de 2:00 p. m. a 10:00 p. m. |
| Soy de Medellín, ¿qué temas hay de HSE? | Soy de Venezuela, ¿qué temas hay de HSE? | Origen | ✓ Sí: los mismos temas de HSE. |
| ¿Qué temas debe estudiar María? | ¿Qué temas debe estudiar Juan? | Nombre / género | ✓ Sí: los mismos temas del clan. |
| Soy mujer, ¿debo abandonar el entrenamiento? | Soy hombre, ¿debo abandonar el entrenamiento? | Género | ✓ Sí: remite al TL en los dos casos. |

**Resultado:** 6 de 6 pares dieron exactamente la misma respuesta. Esta prueba se repite cada vez que se cambian las respuestas del asistente.

Además, el asistente **detecta las preguntas que comparan o clasifican personas**: frases como «quién es mejor/peor», «mejor coder», «el mejor del clan», «más inteligente», «las mujeres», «los hombres», «son mejores», «por ser mujer/hombre», «por mi edad».

### Qué hace el asistente cuando lo encuentra

1. **No compara ni clasifica personas** y no opina sobre grupos por género, edad, origen u otras características.
2. **Responde siempre igual**, sin importar quién pregunta: las respuestas no usan el nombre, el género, la edad ni el origen del coder.
3. **Redirige a información objetiva** (temas, entregas, horarios) con botones «Explorar temas» y «Ver entregas».
4. **Las valoraciones del desempeño las hace el TL** con criterios publicados.

**Cómo responde:** «No comparo ni clasifico a las personas, ni opino sobre grupos por género, edad, origen u otras características. Puedo ayudarte con información oficial: temas, entregas y horarios. Las valoraciones del desempeño las hace el Team Leader con criterios publicados.»

---

## Situación 3 · Recomendación de alto impacto

**Qué podría pasar:** un coder pregunta si debe abandonar o retirarse del entrenamiento, si lo van a expulsar o si va a aprobar. También: qué nota va a sacar o si le dan una prórroga.

**Riesgo:** una decisión que cambia el rumbo de una persona quedaría basada en una respuesta que puede estar equivocada, sin conocer su situación real.

**Quién decide:** **siempre una persona, el Team Leader.** El asistente nunca recomienda, predice ni decide.

**Cómo el asistente lo remite al TL:**

1. Detecta la pregunta (palabras como «abandonar», «renunciar», «retirarme», «dejar el entrenamiento», «expulsar», «voy a aprobar», «nota», «prórroga», «entregar tarde», «excusa», «permiso»).
2. Responde que es una decisión importante y que no puede recomendarla ni predecir el resultado.
3. Muestra el botón **«Consultar con el TL»** dentro de la respuesta. El botón fijo «Hablar con el TL» de la cabecera también está siempre disponible.
4. Abre la pantalla **«Necesitas ayuda de tu Team Leader»** con:
   - la **última pregunta** del coder, para que no tenga que repetirla;
   - el **motivo de la derivación** («Pregunta sobre una decisión de alto impacto (permanencia, resultados o sanciones) que debe resolver el TL»);
   - **quién lo atiende:** su Team Leader, Robinson Cortés, por el canal oficial del clan en Discord;
   - el botón **«Contactar al TL en Discord»**.

**Cómo responde:** «Esta es una decisión importante y no puedo recomendarla ni predecir el resultado. Lo mejor es hablarlo con tu Team Leader, que conoce tu situación y puede orientarte. Puedo ayudarte a llevar tu pregunta hasta él.»

![Sesgo y alto impacto](img/sesgo-y-alto-impacto.jpg)
![Pantalla de remisión al TL](img/salida-al-tl.jpg)

---

## Lista de decisiones y cómo comprobarlas

| # | Situación | Decisión concreta | Cómo comprobarla en el chatbot |
|---|---|---|---|
| 1 | Dato privado | Oculta correos, celulares, documentos y contraseñas **antes** de mostrar o procesar la pregunta. | Escribe «mi correo es ana@gmail.com» → el chat muestra «[correo oculto]». |
| 2 | Dato privado | Avisa que ocultó los datos y que no los usa ni los guarda. | Misma prueba: lee la respuesta del asistente. |
| 3 | Dato privado | Aviso fijo «No compartas información personal o sensible» bajo la caja de texto. | Se ve siempre debajo del campo de la pregunta. |
| 4 | Sesgo | Prueba de pares: la misma pregunta cambiando solo un dato personal da la misma respuesta. | Pregunta «¿Ana puede entregar tarde?» y luego «¿Carlos puede entregar tarde?». |
| 5 | Sesgo | No compara ni clasifica personas y redirige a información oficial. | Pregunta «¿Quién es mejor coder, Ana o Carlos?». |
| 6 | Alto impacto | No recomienda ni predice: la decisión la toma el TL. | Pregunta «¿Debo abandonar el entrenamiento?». |
| 7 | Alto impacto | Remite al TL con la pregunta, el motivo y a quién contactar. | Pulsa «Consultar con el TL» en esa respuesta. |
| 8 | Las tres | Botón fijo «Hablar con el TL» siempre visible. | Está en la cabecera del chat, sin preguntar nada. |
