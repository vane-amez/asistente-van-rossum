# Semana 3 · Matriz de selección de proveedor

**Ecosistema de modelos y proveedores** aplicado al Asistente Van Rossum.

- **Probar el chatbot:** https://vane-amez.github.io/asistente-van-rossum/
- **Repositorio:** https://github.com/vane-amez/asistente-van-rossum

Para decidir qué IA usar en el Asistente Van Rossum se compararon tres opciones con los mismos cinco casos de prueba y cuatro criterios: calidad, costo, privacidad y latencia. La elección se justifica con puntajes ponderados.

### 1. Opciones comparadas

| Opción             | Familia de modelo                    | Cómo se probó             |
|---|---|---|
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
|---|---|---|---|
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

**Casos aprobados:**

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
|---|---|---|---|---|
| Calidad    | ¿Responde bien los casos de prueba? | Responde muy bien | 0.30 | Casos aprobados de los cinco (mínimo 1) |
| Costo      | ¿Cuánto cuesta usar su API? | Más económico | 0.20 | Gemini tiene nivel gratuito en su API (5). ChatGPT y Claude cobran por uso y no se compararon precios exactos, por lo que quedaron empatados (3). |
| Privacidad | ¿Qué hace el proveedor con los datos? | Datos más protegidos | 0.35 | En el nivel gratuito de Gemini el contenido se usa para mejorar los productos de Google (1). En las APIs de OpenAI y Anthropic no se usa para entrenar por defecto (5). |
| Latencia   | ¿Qué tan rápido responde? | Más rápido | 0.15 | Tiempo aproximado observado: las tres respondieron en 2 a 3 segundos, sin diferencias notables, por lo que reciben el mismo puntaje (3). |

### 6. Matriz de selección

Cada celda muestra el puntaje y, después de la flecha, puntaje × peso.

| Criterio   | Peso     | ChatGPT  | Claude   | Gemini   |
|---|---|---|---|---|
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
|---|---|---|---|
| Costo como prioridad (calidad 0.25, costo 0.40, privacidad 0.20, latencia 0.15)    | 3.65    | 3.90   | 2.90   |
| Gemini con plan de pago (privacidad 5; costo 3, supuesto) con los pesos originales | 4.00    | 4.30   | 3.10   |

En ambos escenarios Claude sigue primero. Gemini solo se acercaría si mejorara en calidad.

### 9. Limitaciones y próximos pasos

- Se usaron solo cinco casos y una ejecución por caso. Con más preguntas el resultado podría cambiar.
- Las pruebas se hicieron en la versión gratuita de cada chat y no directamente en la API, así que el comportamiento con la API podría variar.
- La latencia se observó de forma aproximada (2 a 3 segundos por respuesta en las tres IA).
- Los precios de la API de ChatGPT y Claude no se compararon con exactitud.
- Solo se compararon modelos comerciales de proveedor directo. Faltan por evaluar modelos abiertos o locales, intermediarios y alternativas regionales.

### Fuentes

- [Precios y uso de datos de la API de Gemini](https://ai.google.dev/gemini-api/docs/pricing)
- [Control de datos en la API de OpenAI](https://developers.openai.com/api/docs/guides/your-data)
- [Términos comerciales de Anthropic](https://www.anthropic.com/legal/commercial-terms)