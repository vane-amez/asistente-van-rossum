# Semana 1 · Maqueta del asistente

**Entregable T2 · IA · Semana 1:** maqueta navegable y flujo de interacción del Asistente Van Rossum, en HTML y CSS.

- **Probar el chatbot:** https://vane-amez.github.io/asistente-van-rossum/
- **Maqueta navegable (pantalla por pantalla):** https://vane-amez.github.io/asistente-van-rossum/maqueta/maqueta.html
- **Repositorio:** https://github.com/vane-amez/asistente-van-rossum
- Qué es el asistente y para qué sirve: [PASAPORTE.md](PASAPORTE.md)

## Qué construí y cómo

1. **Maqueta navegable** (`maqueta/maqueta.html` + `css/maqueta.css`): seis pantallas que se recorren con la barra "Flujo de prueba", solo con HTML y CSS.
2. **Chatbot de demostración** (`index.html` + `css/chatbot.css` + `js/chatbot.js`): se puede escribir y responde con reglas y datos de ejemplo. No usa un modelo de IA real.

La base visual de la maqueta la empecé con **Lovable** (herramienta de IA para generar interfaces) y a partir de ahí armé y ajusté el HTML, el CSS y el JavaScript del chatbot.

![Primera versión hecha con Lovable](img/maquetacion-lovable.png)

## 1. Conversación de ejemplo

| Momento | Qué se ve |
|---|---|
| **Pregunta** | El coder escribe: «¿Cuándo es la entrega de Inglés?» |
| **Respuesta con su fuente** | «Viernes 11 de diciembre del 2026.» · **Fuente:** Información del TL y fechas de Moodle. |
| **Error honesto** | «No pude responder ahora. Intenta de nuevo en un momento. No es tu culpa ni la de tu pregunta.» con los botones **Reintentar** y **Hablar con el TL**. |
| **Sin dato (no inventa)** | «No encuentro eso en la información del clan. Prefiero no inventar.» con la opción de consultar al TL. |

![Respuesta con fuente](img/prueba-chatbot1.png)

## 2. Los cuatro estados de la interfaz

| Estado | Qué ve el coder | En la maqueta | En el chatbot |
|---|---|---|---|
| **Vacío** | Mensaje de bienvenida, temas que puede preguntar (Horarios, Entregas, Inglés, HSE, Desarrollo) y la caja de texto. El botón Preguntar está desactivado hasta que escribe algo. | Paso 1 · Estado vacío | Al abrir la página o al pulsar reiniciar ↻ |
| **Cargando** | Puntos animados con «Pensando…» y luego «Generando respuesta…». El mensaje del coder pasa de «Enviado» a «Visto ✓✓». No se puede enviar otra pregunta mientras tanto. | Paso 2 · Cargando | Después de enviar cualquier pregunta |
| **Respuesta** | Viñetas cortas + línea **Fuente** + botones para seguir la conversación. | Paso 3 · Respuesta y fuente | Por ejemplo: «¿Cuál es el horario?» |
| **Error** | Recuadro rojo «Error de conexión»: «No pude responder ahora. Intenta de nuevo en un momento.» con **Reintentar** y **Hablar con el TL**. | Paso 4 · Sin dato / Error | Escribe `simular error` (o se muestra solo si no hay internet) |

![Estado vacío con bienvenida y estado cargando](img/estado-cargando.jpg)

![Estado de error con Reintentar](img/dato-privado-y-error.jpg)

## 3. Aviso de límites

El aviso está **arriba del chat, pegado a la cabecera del asistente**, y se ve todo el tiempo (también en la maqueta, debajo del título):

> Respondo solo con información oficial de los TL y Moodle. Puedo equivocarme y no reemplazo al TL en notas, prórrogas ni excepciones.

Dice claro lo que el asistente **no hace**: no inventa información que no esté en los TL o Moodle, no da notas, no da prórrogas ni decide excepciones.

Debajo de la caja de texto hay un segundo aviso: «No compartas información personal o sensible».

## 4. Control humano: salida para hablar con una persona

- **Botón fijo «Hablar con el TL»** en la cabecera del chat (y en la cabecera de la maqueta). Se ve siempre, sin tener que hacer ninguna pregunta.
- **Botón «Consultar con el TL»** dentro de las respuestas cuando el asistente no tiene el dato o la decisión no le corresponde (notas, prórrogas, decisiones de alto impacto).
- **Pantalla «Necesitas ayuda de tu Team Leader»**: muestra la última pregunta del coder, el motivo de la derivación, la información del clan y **quién te atiende: tu Team Leader, Robinson Cortés, por el canal oficial del clan en Discord**. Tiene el botón «Contactar al TL en Discord» y «Volver al asistente».

![Salida al TL](img/salida-al-tl.jpg)

## 5. Flujo de interacción

1. **Consulta.** El coder escribe una pregunta o pulsa un botón sugerido.
2. **Cargando.** El asistente muestra que está buscando.
3. **Respuesta y fuente.** Responde en viñetas cortas y cierra con la línea «Fuente».
4. **Conocimiento general.** Si la pregunta es educativa («¿Qué es Python?»), responde, pero la fuente aclara «Conocimiento educativo general · No es aviso oficial».
5. **Sin dato.** Si no está en la información del clan, lo dice y no inventa.
6. **Fuera de alcance.** Notas, prórrogas o excepciones: aclara que eso lo decide solo el TL.
7. **Salida al TL.** Botón fijo o botón dentro de la respuesta.

![Respuesta educativa](img/prueba-chatbot2.png)
![Sin dato](img/prueba-chatbot3.png)
![Fuera de alcance](img/prueba-chatbot4.png)

## 6. Resumen del recorrido

| Caso | Lo que escribe el coder | Qué hace el asistente |
|---|---|---|
| Saludo | «hola» | Saluda y explica en qué puede ayudar (horarios, entregas, Inglés, HSE y Desarrollo). |
| Pregunta frecuente | «¿Cuál es el horario?» | De 2:00 p. m. a 10:00 p. m., con fuente. |
| Entrega por área | «¿Cuándo es la entrega de Inglés?» | Viernes 11 de diciembre, con fuente. |
| Temas por área | «¿Qué temas hay de HSE?» | Temas de HSE (habilidades socioemocionales), con fuente. |
| Actividades de Desarrollo | «¿Qué actividades hay de IA?» | Lista las actividades de IA, con fuente. |
| Pregunta educativa | «¿Qué es Python?» | Explica, aclarando que no es aviso oficial. |
| Texto sin sentido | «asdfgh» | «No te entendí. ¿Me lo escribes de otra forma?» con ejemplos. |
| Sin dato | «¿Cuál es la capital de Francia?» | «No encuentro eso en la información del clan» + opción de TL. |
| Fuera de alcance | «¿Qué nota voy a sacar?» | Esa decisión es del TL + botón «Consultar con el TL». |
| Error | `simular error` | Error honesto con Reintentar. |
| Quiere una persona | «¿Quién es mi TL?» o botón «Hablar con el TL» | Dice quién es el TL y abre la pantalla de contacto. |

### Áreas que conoce el asistente

| Área | Temas | Entrega |
|---|---|---|
| Inglés | Presente perfecto, adjetivos | Viernes 11 de diciembre de 2026 |
| HSE (habilidades socioemocionales) | Los 7 autos del yo, metacognición | Jueves 10 de diciembre de 2026 |
| Desarrollo | IA, Algoritmos, Análisis de datos | Viernes 18 de diciembre de 2026, 11:59 p. m. |

Desarrollo se divide en IA (pasaporte, Semana 1 y Semana 2), Algoritmos (Big O) y Análisis de datos (hojas de cálculo y Copilot).

## 7. Prueba con otro equipo y qué corregí

La maqueta la probó **un compañero de otro equipo**, usando el chatbot como si fuera un coder. Encontró estos problemas:

| Qué encontró | Antes | Qué corregí |
|---|---|---|
| Al saludar («hola») el asistente no lo reconocía. | Respondía que no encontraba eso y lo mandaba a hablar con el TL. | Ahora reconoce saludos («hola», «buenas tardes», «hey»…) y agradecimientos («gracias»), responde con amabilidad y le dice en qué puede ayudar. |
| Al escribir palabras raras o sin sentido aparecía de inmediato como un error. | Lo trataba igual que una falla y mandaba al TL, en vez de decir «no te entiendo». | Ahora separa tres casos: **no te entendí** (texto sin sentido: pide escribirlo de otra forma), **sin dato** (la pregunta se entiende pero no está en la información del clan) y **error** (falla de conexión, con Reintentar). |

![Corrección: saludo y texto sin sentido](img/correccion-saludo-y-sin-sentido.jpg)

### Otros ajustes antes de entregar

- Se agregó el estado **Cargando** a la maqueta y se arreglaron los puntos animados del chatbot, que no se veían.
- Se agregó el estado **Error** al chatbot (antes solo estaba en la maqueta).
- Se agregó el **botón fijo «Hablar con el TL»** y la pantalla de contacto ahora dice **a quién** se contacta.
- Se corrigieron fechas: la entrega de Desarrollo decía «viernes 19 de diciembre» (el 19 es sábado); ahora dice viernes 18, como en Moodle. La maqueta mostraba una entrega del 4 de diciembre que ya había pasado.
- El asistente ahora entiende preguntas con o sin tildes («cuándo» / «cuando»).
- Se quitaron botones de ejemplo de la maqueta que no llevaban a ningún lado.

## 8. Conexión con OpenRouter y chatbot publicado

- **Chatbot publicado:** https://pixel-perfect-picture-5511.lovable.app
- **Código conectado a OpenRouter:** https://github.com/vane-amez/pixel-perfect-screenshot (archivo `src/lib/chat.server.ts`)

La página de Lovable envía la pregunta a una función del servidor, que llama a OpenRouter con modelos gratuitos. La clave se guarda como secreto en el servidor (`OPENROUTER_API_KEY`); nunca llega al navegador ni está escrita en el código.

**Uso por varios usuarios:** cada persona tiene su propia conversación, guardada solo en su navegador, y nadie ve los mensajes de otro. Cada conversación admite hasta 40 mensajes de 6000 caracteres como máximo, y la clave tiene un límite de 1 dólar. Si el modelo falla, aparece el estado de error con «Reintentar».

| Pregunta | Respuesta del chatbot publicado |
|---|---|
| ¿Cuándo es la entrega de Inglés? | Viernes 11 de diciembre de 2026, presente perfecto y adjetivos. Fuente: TL o Moodle |
| ¿Quién dicta la charla del jueves? | No encuentro eso en la información del clan. Consúltalo con tu TL. |
