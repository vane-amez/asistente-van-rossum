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