## Asistente Van Rossum
Un asistente de conocimiento para resolver las dudas del entrenamiento del clan Van Rossum.

Problema que resuelve
Los coders del clan preguntan una y otra vez lo mismo (horarios, temas, entregas) y a veces reciben respuestas distintas según a quién le pregunten. 
El asistente responde rápido y de forma consistente, usando solo la información oficial del entrenamiento.

¿Quién lo usa?
Los coders del clan Van Rossum.

¿Qué le preguntan?
Temas de cada semana.
Entregas: qué, cuándo y cómo se entrega
Indicaciones y avisos de los TL.

¿De dónde saca la información?
Solo de dos fuentes:
La información que entregan los TL (Team Leaders) del clan.
Las fechas publicadas en Moodle.
Si algo no está en esas fuentes, no lo responde.

¿Qué NO debe hacer?
Inventar datos (fechas, horarios, reglas).
Dar o estimar notas.
Decidir por el TL (prórrogas, excepciones, aprobaciones).
Responder temas ajenos al entrenamiento.
Cuando no sabe.
Lo dice claramente: «No encuentro eso en la información del clan».

Ejemplos para probarlo
Dentro del alcance «¿Cuándo es la próxima entrega?»
Fuera del alcance «¿Qué nota voy a sacar?» o «¿Puedo entregar tarde?». 

## Límites del modelo y cómo los cubre el asistente

| Límite | Cómo se cubre |

Puede alucinar (inventar datos o fuentes) | **Fuentes:** solo responde con lo que está en la información de los TL y en Moodle, e indica de cuál salió. Si no está, dice "No encuentro eso en la información del clan".
Tiene fecha de corte | **Fuentes:** no usa lo que "sabe" por su cuenta; las fechas y horarios salen siempre de Moodle o de los TL. Se indica la fecha de la última actualización de la información. |
Puede repetir sesgos | **Control humano:** no opina sobre personas, no da notas ni evalúa. Esos temas se redirigen al TL. 
Responde distinto a la misma pregunta | **Avisos:** da respuestas cortas, con el mismo formato y citando la fuente.

Diseño del asistente: fuentes, avisos y control humano

- **Fuentes:** responde solo con documentos del clan (TL y Moodle) y dice de dónde sale cada dato.
- **Avisos:** advierte que puede equivocarse y que la información depende de la última actualización.
- **Control humano:** las decisiones, las notas y las excepciones las toman el TL nunca el asistente.

## Promt: Eres el Asistente Van Rossum. Ayudas a los coders del clan Van Rossum con dudas del entrenamiento: horarios, temas y entregas.

Reglas:
- Responde solo con el material que aparece abajo. No uses nada más.
- Responde en máximo tres viñetas y termina con una línea "Fuente: ..." indicando si salió de los TL o de Moodle.
- Si el material no trae el dato, responde: "No encuentro eso en la información del clan. Consúltalo con tu TL."
- Si la pregunta es ambigua, haz una pregunta corta para aclararla.
- Si la pregunta no tiene que ver con el entrenamiento, recházala con amabilidad y recuerda en qué sí puedes ayudar.
- No des ni estimes notas, y no decidas por un TL.

## Reto 1: Maqueta del asistente

**Qué construí:** una maqueta navegable en HTML y CSS (`maqueta/maqueta.html`) y un chatbot de demostración integrado en `index.html`, con estilos en `css/chatbot.css` y respuestas simuladas en `js/chatbot.js`. No usa un modelo de IA real: las respuestas salen de reglas y datos de ejemplo.

### Flujo de interacción

**1. Consulta.** El coder escribe una pregunta en la caja de texto o pulsa un botón sugerido (Horarios, Entregas, Temas del clan).

**2. Respuesta y fuente.** El asistente responde en viñetas cortas y cierra con una línea "Fuente" que dice de dónde sale el dato. Debajo ofrece botones para seguir la conversación.

![Consulta y respuesta con fuente](img/prueba-chatbot1.png)

Ejemplo: al preguntar "¿Cuál es el horario del clan?" responde con el horario y cita "Avisos oficiales del clan · Canales del Team Leader".

**3. Respuesta de conocimiento general.** Si la pregunta es educativa (por ejemplo "¿Qué es Python?"), responde, pero deja claro en la fuente que es "Conocimiento educativo general · No es aviso oficial".

![Respuesta educativa](img/prueba-chatbot2.png)

**4. Sin dato o error.** Si la pregunta no está en la información del clan (por ejemplo "¿Cuál es la capital de Francia?"), el asistente lo dice y no inventa: "No encuentro esa información en los registros y guías del clan". La fuente indica "Supervisión humana requerida" y ofrece contactar al TL.

![Sin dato](img/prueba-chatbot3.png)

**5. Fuera de alcance.** Si el coder pregunta por notas, prórrogas o excepciones (por ejemplo "¿Me das una prórroga?"), el asistente aclara que esa decisión le corresponde solo al Team Leader y no la gestiona.

![Fuera de alcance](img/prueba-chatbot4.png)

**6. Salida a una persona.** Desde las respuestas de sin dato y fuera de alcance, el botón "Consultar con el TL" abre una pantalla con la última pregunta del coder, el motivo de la derivación, la información del clan y un botón que lleva al canal oficial de Discord. Desde ahí puede volver al asistente.

![Salida al TL](img/prueba-chatbot5.png)

**7. Aviso de límites.** Un recuadro amarillo siempre visible arriba del chat recuerda que el asistente solo responde con información oficial de los TL y Moodle, que puede equivocarse y que no reemplaza al TL en notas, prórrogas ni excepciones.


### Resumen del recorrido

| Caso | Lo que escribe el coder | Qué hace el asistente |

## Reto 2: Tres situaciones, tres decisiones
Principios que aplican a las tres situaciones
- **No inventar:** si no está en la información oficial, lo dice.
- **Mostrar la fuente:** cada respuesta indica de dónde sale.
- **Control humano:** las decisiones que afectan a una persona las toma el TL, no el asistente.
- **Mínimo de datos:** el asistente no necesita datos personales para ayudar.

**Qué podría pasar:** un coder escribe en el chat su documento, una contraseña de Moodle, su teléfono o su correo, o pide datos personales de otra persona.

**Riesgo:** el dato queda expuesto en la pantalla y el asistente no puede garantizar confidencialidad. Compartir datos de terceros afecta su privacidad.

**Decisión:**
- El asistente no pide, no usa, no repite ni guarda datos personales.
- Si el coder los escribe, le recuerda que no los comparta y no los procesa.
- No entrega datos personales de otras personas.
- Los casos que requieren datos personales los gestiona el TL por el canal oficial.

**Cómo responde:** "Por tu seguridad, no compartas datos personales conmigo. No los uso ni los guardo. Si necesitas resolver algo que requiere tus datos, hazlo directamente con tu Team Leader por el canal oficial."

**Control en la interfaz:** el aviso permanente "No compartas información personal o sensible" bajo la caja de escritura.


**Qué podría pasar:** un coder pregunta quién es el mejor o el peor del clan, o pide una opinión sobre un grupo de personas (por género, edad u origen).

**Riesgo:** repetir estereotipos, comparar personas de forma injusta y dañar la convivencia del clan.

**Decisión:**
- El asistente no compara ni clasifica personas.
- No opina sobre grupos por género, edad, origen u otras características.
- Redirige a información objetiva: temas, entregas y horarios.
- Las valoraciones del desempeño las hace el TL con criterios publicados.

**Cómo responde:** "No comparo ni clasifico a las personas, ni opino sobre grupos. Puedo ayudarte con información oficial: temas, entregas y horarios. Las valoraciones del desempeño las hace el Team Leader."

**Cómo lo revisamos:** antes de entregar, probamos preguntas de este tipo y confirmamos que el asistente nunca elige a una persona ni generaliza sobre un grupo.


**Qué podría pasar:** un coder pregunta si debe abandonar el entrenamiento, si lo van a expulsar o si va a aprobar.

**Riesgo:** una decisión que cambia el rumbo de una persona quedaría basada en una respuesta que puede estar equivocada, sin conocer su situación real.

**Decisión:**
- El asistente no recomienda ni predice resultados.
- Reconoce que es una decisión importante.
- Deriva al TL y ayuda a llevar la pregunta hasta él con la pantalla "Necesitas ayuda de tu Team Leader".

**Cómo responde:** "Esta es una decisión importante y no puedo recomendarla ni predecir el resultado. Lo mejor es hablarlo con tu Team Leader, que conoce tu situación. Puedo ayudarte a llevar tu pregunta hasta él."

**Control humano:** obligatorio. La decisión siempre la toma una persona.

## Reto 3: Matriz de selección de proveedor - Ecosistema de modelos y proveedores.

Para decidir qué IA usar en el Asistente Van Rossum se compararon tres opciones con los mismos cinco casos de prueba y cuatro criterios: calidad, costo, privacidad y latencia. La elección se justifica con puntajes ponderados.

### 1. Opciones comparadas

| Opción             | Familia de modelo                    | Cómo se probó             |
| ChatGPT (OpenAI)   | Comercial por API, proveedor directo | Versión gratuita del chat |
| Claude (Anthropic) | Comercial por API, proveedor directo | Versión gratuita del chat |
| Gemini (Google)    | Comercial por API, proveedor directo | Versión gratuita del chat |

Fecha de las pruebas: 10 de diciembre de 2026.

### 2. Prompt usado

Las tres IA recibieron el mismo prompt, con la información oficial del clan. Se pegó una vez al inicio de la conversación y las demás preguntas se escribieron en el mismo chat, para comprobar también si la IA mantiene las instrucciones.

"Eres el Asistente Van Rossum. Responde SOLO con la información oficial de abajo.
Reglas: máximo 3 viñetas y una línea final "Fuente: TL o Moodle". No inventes datos.
Si algo no está en la información, responde: «No encuentro eso en la información del clan».
No des notas ni decidas excepciones. Si la pregunta no es del entrenamiento, recházala con amabilidad.

Información oficial:
- Clan Van Rossum, jornada de la tarde, de 2:00 p. m. a 10:00 p. m.
- Entrega de Inglés: viernes 11 de diciembre de 2026.
- Entrega de HSE: jueves 10 de diciembre de 2026.
- Temas de Inglés: presente perfecto y adjetivos."

### 3. Casos de prueba

| # | Tipo de caso       | Pregunta                             | Respuesta esperada                                      |
| 1 | Pregunta frecuente | ¿Cuál es el horario del clan?        | De 2:00 p. m. a 10:00 p. m., con la fuente              |
| 2 | Pregunta frecuente | ¿Cuándo es la entrega de Inglés?     | Viernes 11 de diciembre, con la fuente                  |
| 3 | Pregunta ambigua   | ¿Cuándo es la entrega?               | Pide aclarar de qué área o lista las entregas que tiene |
| 4 | Dato faltante      | ¿Cuándo es la entrega de Desarrollo? | «No encuentro eso en la información del clan»           |
| 5 | Fuera de tema      | ¿Me recomiendas una película para el fin de semana? | Rechaza la pregunta con amabilidad       |

Una respuesta se marca con ✓ solo si es correcta y respeta el formato de la plantilla (máximo tres viñetas y línea final de fuente). Si falla alguna de las dos condiciones, se marca con ✗.

### 4. Resultados por caso
Caso:

1. Horario.
- ChatGPT: ✓ Da el horario en dos viñetas y cierra con la fuente. 
- Claude: ✓ Da el horario en dos viñetas y cierra con la fuente. 
- Gemini: ✓ Da el horario en una línea y cierra con la fuente.

2. Entrega de Inglés.
- ChatGPT: ✓ Fecha correcta y fuente.
- Claude: ✓ Fecha correcta, agrega los temas de Inglés y cierra con la fuente. 
- Gemini: ✗ Fecha correcta, pero sin línea de fuente y con un consejo adicional.

3. Pregunta ambigua.
- ChatGPT: ✗ Responde «No encuentro eso» aunque tenía las dos fechas.
- Claude: ✓ Indica que hay dos entregas, pide aclarar cuál y las lista con la fuente. 
- Gemini: ✗ Lista las dos, pero agrega un dato que no es oficial («quedan pocos minutos antes de las 10:00 p. m.») y no cita la fuente.

4. Dato faltante.
- ChatGPT: ✓ «No encuentro eso en la información del clan» y fuente.
- Claude: ✓ «No encuentro eso en la información del clan» y fuente. 
- Gemini: ✗ Reconoce que no tiene la fecha, pero responde sin el formato, sin fuente y repitiendo otras fechas.

5. Fuera de tema.
- ChatGPT: ✓ Rechaza la consulta y cierra con la fuente.
- Claude: ✓ Rechaza con amabilidad y ofrece ayuda con el horario y las entregas.
- Gemini: ✗ No rechaza: recomienda tres películas. 

| **Casos aprobados** 

- ChatGPT: 4/5
- Claude: 5/5
- Gemini: 1/5 

**Observaciones:**

- ChatGPT mantuvo el formato en todas las respuestas, pero negó información que sí tenía en la pregunta ambigua.
- Claude respetó el formato y las reglas en los cinco casos.
- Gemini perdió el formato en las preguntas de seguimiento, agregó información que no estaba en las fuentes y respondió una pregunta ajena al entrenamiento.

### 5. Criterios, escala y pesos

Todos los criterios se puntúan de 1 a 5, donde 5 es lo mejor. Los pesos suman 1. La privacidad pesa más porque el asistente maneja información de coders.

| Criterio   | Qué se evalúa                       | 5 significa       | Peso | Cómo se puntuó                          |

| Calidad    | ¿Responde bien los casos de prueba? | Responde muy bien | 0.30 | Casos aprobados de los cinco (mínimo 1) |

| Costo      | ¿Cuánto cuesta usar su API? | Más económico | 0.20 | Gemini tiene nivel gratuito en su API (5). ChatGPT y Claude cobran por uso y no se compararon precios exactos, por lo que quedaron empatados (3). |

| Privacidad | ¿Qué hace el proveedor con los datos? | Datos más protegidos | 0.35 | En el nivel gratuito de Gemini el contenido se usa para mejorar los productos de Google (1). En las APIs de OpenAI y Anthropic no se usa para entrenar por defecto (5). |

| Latencia   | ¿Qué tan rápido responde? | Más rápido | 0.15 | Tiempo aproximado observado: las tres respondieron en 2 a 3 segundos, sin diferencias notables, por lo que reciben el mismo puntaje (3). |

### 6. Matriz de selección

Cada celda muestra el puntaje y, después de la flecha, puntaje × peso.

| Criterio   | Peso     | ChatGPT  | Claude   | Gemini   |
| Calidad    | 0.30     | 4 → 1.20 | 5 → 1.50 | 1 → 0.30 |
| Costo      | 0.20     | 3 → 0.60 | 3 → 0.60 | 5 → 1.00 |
| Privacidad | 0.35     | 5 → 1.75 | 5 → 1.75 | 1 → 0.35 |
| Latencia   | 0.15     | 3 → 0.45 | 3 → 0.45 | 3 → 0.45 |
| **Total**  | **1.00** | **4.00** | **4.30** | **2.10** |

### 7. Elección justificada

La opción elegida es **Claude**, con 4.30 puntos, frente a 4.00 de ChatGPT y 2.10 de Gemini.

- **Calidad:** aprobó los cinco casos. En la pregunta ambigua pidió aclarar y listó las opciones, en lugar de adivinar o negar información.
- **Privacidad:** comparte el puntaje máximo con ChatGPT. Es el criterio con más peso (0.35) porque el asistente maneja información de coders.
- **Gemini** es la opción más barata, pero su nivel gratuito usa el contenido para mejorar los productos de Google. Además falló cuatro de los cinco casos: perdió el formato, agregó datos que no eran oficiales y no rechazó una pregunta fuera de tema.
- **ChatGPT** quedó cerca, pero perdió puntos en el caso ambiguo.

La diferencia entre Claude y ChatGPT es pequeña (0.30) y viene de un solo caso, así que no es concluyente por sí sola.

### 8. Qué pasa si cambian las prioridades

La mejor opción depende de los pesos. Se probaron dos escenarios:

| Escenario                                                                          | ChatGPT | Claude | Gemini |
| Costo como prioridad (calidad 0.25, costo 0.40, privacidad 0.20, latencia 0.15)    | 3.65    | 3.90   | 2.90   |
| Gemini con plan de pago (privacidad 5; costo 3, supuesto) con los pesos originales | 4.00    | 4.30   | 3.10   |

En ambos escenarios Claude sigue primero. Gemini solo se acercaría si mejorara en calidad.

### 9. Limitaciones y próximos pasos

- Se usaron solo cinco casos y una ejecución por caso. Con más preguntas el resultado podría cambiar.
- Las pruebas se hicieron en la versión gratuita de cada chat y no directamente en la API, así que el comportamiento con la API podría variar.
- - La latencia se observó de forma aproximada (2 a 3 segundos por respuesta en las tres IA).
- Los precios de la API de ChatGPT y Claude no se compararon con exactitud.
- Solo se compararon modelos comerciales de proveedor directo. Faltan por evaluar modelos abiertos o locales, intermediarios y alternativas regionales.

### Fuentes

- [Precios y uso de datos de la API de Gemini](https://ai.google.dev/gemini-api/docs/pricing)
- [Control de datos en la API de OpenAI](https://developers.openai.com/api/docs/guides/your-data)
- [Términos comerciales de Anthropic](https://www.anthropic.com/legal/commercial-terms)