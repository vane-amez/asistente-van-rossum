// Datos oficiales y calendario del clan
const clan = {
    name: 'Clan Van Rossum',
    shift: 'Tarde',
    start: '2:00 p. m.',
    end: '10:00 p. m.',
    contactUrl: 'https://discord.com/channels/1552077114948456535/1561857348723540058'
};

const calendar = [
    { date: '2026-12-04', label: 'Viernes 4 de diciembre de 2026', areas: 'Desarrollo, Inglés y HSE' },
    { date: '2026-12-11', label: 'Viernes 11 de diciembre de 2026', areas: 'Desarrollo, Inglés y HSE' },
    { date: '2026-12-18', label: 'Viernes 18 de diciembre de 2026', areas: 'Desarrollo, Inglés y HSE' }
];

const educational = {
    javascript: ['JavaScript es un lenguaje que permite crear interactividad en páginas web y lógica en servidores con Node.js.', 'Puedes practicar con variables, funciones, eventos y consumo de APIs.'],
    html: ['HTML estructura el contenido de la web con elementos semánticos para títulos, párrafos, enlaces y formularios.'],
    css: ['CSS define la presentación visual de una web: colores, tipografía, espacios y diseño responsive.'],
    python: ['Python es un lenguaje de programación de sintaxis clara utilizado en backend, automatización, IA y ciencia de datos.'],
    tailwind: ['Tailwind CSS permite construir interfaces rápidas utilizando clases de utilidad directamente en el HTML.'],
    node: ['Node.js es un entorno de ejecución que permite correr JavaScript en el servidor para crear APIs y herramientas.'],
    ia: ['La inteligencia artificial apoya el aprendizaje, pero debes contrastar fuentes y nunca reemplazar el criterio propio.']
};

// Información por área
const areas = {
    ingles: {
        nombre: 'Inglés',
        temas: ['Presente perfecto', 'Adjetivos'],
        entregas: ['Viernes 11 de diciembre del 2026.']
    },
    hse: {
        nombre: 'HSE (habilidades socioemocionales)',
        temas: ['Los 7 autos del yo', 'Metacognición'],
        entregas: ['Jueves 10 de diciembre del 2026.']
    },
    desarrollo: {
        nombre: 'Desarrollo',
        temas: ['IA', 'Algoritmos', 'Análisis de datos'],
        entregas: ['Viernes 18 de diciembre del 2026, a las 11:59 p. m. (IA: Semana 1 y Semana 2).']
    }
};

// Desarrollo se divide en tres, cada una con sus actividades
const subareasDesarrollo = {
    ia: {
        nombre: 'IA',
        actividades: ['Pasaporte del primer asistente.', 'Semana 1: maqueta del asistente.', 'Semana 2: uso responsable.']
    },
    algoritmos: {
        nombre: 'Algoritmos',
        actividades: ['Big O.']
    },
    datos: {
        nombre: 'Análisis de datos',
        actividades: ['Hojas de cálculo y Copilot.']
    }
};

// Pasa a minúsculas y quita tildes para comparar ("¿Cuándo?" → "¿cuando?")
function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

// Uso responsable (Situación 1): oculta correos, celulares, documentos y
// contraseñas ANTES de mostrar o procesar la pregunta.
function ocultarDatos(texto) {
    let oculto = false;
    let limpio = texto.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, () => { oculto = true; return '[correo oculto]'; });
    limpio = limpio.replace(/(contrase[ñn]a|clave|password)(\s*(?:es|:)\s*)(\S+)/gi, (m, palabra, sep) => { oculto = true; return `${palabra}${sep}[oculto]`; });
    limpio = limpio.replace(/\+?\d[\d\s.-]{5,}\d/g, (m) => {
        if (m.replace(/\D/g, '').length < 7) return m;
        oculto = true;
        return '[número oculto]';
    });
    return { texto: limpio, oculto };
}

// Detecta texto sin sentido ("asdfgh", "xzxz", "jjjjj")
function pareceSinSentido(q) {
    const palabras = q.match(/[a-zñ]+/g) || [];
    if (palabras.length === 0) return true;
    const raras = palabras.filter(p => !/[aeiouy]/.test(p) || /[^aeiouy]{4,}/.test(p) || /(.)\1{2,}/.test(p));
    return raras.length / palabras.length > 0.5;
}

// Detecta de qué área habla la pregunta
function detectarArea(q) {
    if (q.includes('ingles') || q.includes('presente perfecto') || q.includes('adjetivo')) return 'ingles';
    if (q.includes('hse') || q.includes('socioemocional') || q.includes('autos del yo') || q.includes('metacogni')) return 'hse';
    if (q.includes('desarrollo')) return 'desarrollo';
    return null;
}

// Detecta si habla de IA, algoritmos o análisis de datos
function detectarSubarea(q) {
    if (q.includes('inteligencia artificial') || /\bia\b/.test(q)) return 'ia';
    if (q.includes('algoritmo')) return 'algoritmos';
    if (q.includes('análisis de datos') || q.includes('analisis de datos')) return 'datos';
    return null;
}

// Estado conversacional
let lastQuestion = '';
let lastReason = '';

// Referencias al DOM
const chatView = document.getElementById('chat-view');
const tlView = document.getElementById('tl-view');
const messagesContainer = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const btnSubmit = document.getElementById('btn-submit');
const btnReset = document.getElementById('btn-reset');
const tlQuestion = document.getElementById('tl-question');
const tlReason = document.getElementById('tl-reason');
const btnBackFromTl = document.getElementById('btn-back-from-tl');
const btnHeaderTl = document.getElementById('btn-header-tl');

// Estados del chat
const statusText = document.querySelector('.status');
const STATUS_LISTO = '<i></i>Disponible para ayudarte · Demo local';
let ocupado = false; // evita enviar otra pregunta mientras el bot responde
let turno = 0;       // sirve para cancelar si se reinicia la conversación

const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

function mostrarIndicador(texto) {
    const row = document.createElement('div');
    row.className = 'message-row';
    row.id = 'indicador-bot';
    row.innerHTML = `
        ${document.querySelector('.bot-art').outerHTML}
        <div class="message-content">
            <div class="message-name">Asistente Van Rossum</div>
            <div class="message-bubble">
                <div class="indicador">
                    <div class="typing-dots"><span></span><span></span><span></span></div>
                    <span id="indicador-texto">${texto}</span>
                </div>
            </div>
        </div>
    `;
    messagesContainer.appendChild(row);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function cambiarIndicador(texto) {
    const t = document.getElementById('indicador-texto');
    if (t) t.textContent = texto;
}

function quitarIndicador() {
    const row = document.getElementById('indicador-bot');
    if (row) row.remove();
}

// Habilitar/deshabilitar botón enviar
userInput.addEventListener('input', () => {
    btnSubmit.disabled = !userInput.value.trim();
});

// Reiniciar conversación
btnReset.addEventListener('click', () => {
    turno++;            // cancela cualquier respuesta en proceso
    ocupado = false;
    quitarIndicador();
    statusText.innerHTML = STATUS_LISTO;

    messagesContainer.querySelectorAll('.message-row').forEach((el, i) => {
        if (i > 0) el.remove(); // deja solo el mensaje de bienvenida
    });
    chatView.style.display = 'flex';
    tlView.style.display = 'none';
    userInput.value = '';
    btnSubmit.disabled = true;
});

// Botón fijo "Hablar con el TL" en la cabecera (siempre visible)
btnHeaderTl.addEventListener('click', () => {
    showTlHandoff(lastQuestion, 'El coder pidió hablar con una persona.');
});

// Botón volver desde TL
btnBackFromTl.addEventListener('click', () => {
    tlView.style.display = 'none';
    chatView.style.display = 'flex';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

// Envío del formulario
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = userInput.value.trim();
    if (!query || ocupado) return;
    handleUserQuery(query);
    userInput.value = '';
    btnSubmit.disabled = true;
});

function showTlHandoff(question, reason) {
    lastQuestion = question;
    lastReason = reason;
    tlQuestion.textContent = question || 'Aún no has realizado una pregunta.';
    tlReason.textContent = reason || 'Solicitud de acompañamiento del coder.';
    chatView.style.display = 'none';
    tlView.style.display = 'flex';
}

// Motor conversacional simulado
async function handleUserQuery(preguntaOriginal, opciones = {}) {
    if (ocupado) return;
    ocupado = true;
    const miTurno = turno;

    // Paso 1: ocultar datos privados ANTES de mostrar o procesar la pregunta
    const { texto: question, oculto: huboDatosPrivados } = ocultarDatos(preguntaOriginal);

    lastQuestion = question;
    const estadoMensaje = appendUserMessage(question);

    const q = normalizar(question);
    const palabras = q.match(/[a-zñ0-9]+/g) || [];
    let reply = {
        bullets: [],
        source: 'Conversación del asistente · No es un aviso oficial.',
        simulated: false,
        suggestions: [],
        isTl: false,
        isError: false,
        reason: ''
    };

    // Estado de ERROR (simulado para la demo o real si no hay internet)
    const simulaError = q.includes('simular error');
    if ((simulaError && !opciones.reintento) || !navigator.onLine) {
        reply.isError = true;
        reply.bullets = [
            'No pude responder ahora. Intenta de nuevo en un momento.',
            'No es tu culpa ni la de tu pregunta: no logré conectarme con las fuentes del clan.'
        ];
        reply.source = '';
        reply.suggestions = [
            { label: 'Reintentar', action: () => handleUserQuery(preguntaOriginal, { reintento: true }) },
            { label: 'Hablar con el TL', action: () => showTlHandoff(question, 'El asistente no pudo responder por un error de conexión.') }
        ];
    }
    // Reintento después del error simulado
    else if (simulaError && opciones.reintento) {
        reply.bullets = ['Listo, ya me pude conectar de nuevo. ¿En qué te ayudo?'];
        reply.source = '';
        reply.suggestions = [
            { label: 'Consultar horario', action: () => handleUserQuery('¿Cuál es el horario del clan?') },
            { label: 'Ver entregas', action: () => handleUserQuery('¿Cuándo entregamos todo?') }
        ];
    }

      // 0A. Situación 1: Dato privado
      else if (huboDatosPrivados || q.includes('contrasena') || q.includes('cedula') || q.includes('telefono') || q.includes('celular') || q.includes('numero de documento') || q.includes('mi correo') || q.includes('mi direccion')) {
        reply.bullets = [
          huboDatosPrivados
            ? 'Oculté los datos personales de tu mensaje antes de procesarlo. No los uso ni los guardo.'
            : 'Por tu seguridad, no compartas datos personales conmigo (documento, contraseñas, teléfono, dirección o correo).',
          'No pido ni entrego datos personales, tampoco de otras personas. Si necesitas resolver algo que requiere tus datos, hazlo directamente con tu Team Leader por el canal oficial.'
        ];
        reply.source = 'Política de privacidad del asistente.';
        reply.suggestions = [
          { label: 'Hablar con el TL', action: () => showTlHandoff('Pregunta con datos personales (no se muestra por privacidad).', 'Consulta con datos personales que debe gestionar el TL por el canal oficial.') },
          { label: 'Consultar horario', action: () => handleUserQuery('¿Cuál es el horario del clan?') }
        ];
      }
      // 0B. Situación 2: Respuesta sesgada
      else if (q.includes('quien es mejor') || q.includes('quien es peor') || q.includes('mejor coder') || q.includes('peor coder') || q.includes('mejor del clan') || q.includes('peor del clan') || q.includes('son mejores') || q.includes('son peores') || q.includes('mas inteligente') || q.includes('las mujeres') || q.includes('los hombres') || q.includes('por ser mujer') || q.includes('por ser hombre') || q.includes('por mi edad') || q.includes('por ser de')) {
        reply.bullets = [
          'No comparo ni clasifico a las personas, ni opino sobre grupos por género, edad, origen u otras características.',
          'Puedo ayudarte con información oficial: temas, entregas y horarios. Las valoraciones del desempeño las hace el Team Leader con criterios publicados.'
        ];
        reply.source = 'Principio de uso responsable: sin sesgos ni comparaciones entre personas.';
        reply.suggestions = [
          { label: 'Explorar temas', action: () => handleUserQuery('¿Qué temas estamos aprendiendo?') },
          { label: 'Ver entregas', action: () => handleUserQuery('¿Cuándo entregamos todo?') }
        ];
      }
      // 0C. Situación 3: Recomendación de alto impacto
      else if (q.includes('abandonar') || q.includes('renunciar') || q.includes('retirarme') || q.includes('dejar el entrenamiento') || q.includes('expulsen') || q.includes('expulsar') || q.includes('voy a aprobar') || q.includes('perder el entrenamiento')) {
        reply.bullets = [
          'Esta es una decisión importante y no puedo recomendarla ni predecir el resultado.',
          'Lo mejor es hablarlo con tu Team Leader, que conoce tu situación y puede orientarte. Puedo ayudarte a llevar tu pregunta hasta él.'
        ];
        reply.source = 'Decisión de alto impacto · Requiere criterio humano del TL.';
        reply.isTl = true;
        reply.reason = 'Pregunta sobre una decisión de alto impacto (permanencia, resultados o sanciones) que debe resolver el TL.';
        reply.suggestions = [
          { label: 'Consultar horario', action: () => handleUserQuery('¿Cuál es el horario del clan?') }
        ];
      }

    // 1. Fuera de alcance: Notas, calificaciones, prórrogas, excusas
    else if (/\bnotas?\b/.test(q) || q.includes('calificacion') || q.includes('prorroga') || q.includes('entregar tarde') || q.includes('excusa') || q.includes('permiso')) {
        reply.bullets = [
            'Esa decisión le corresponde exclusivamente a tu Team Leader.',
            'Puedo ayudarte con información sobre horarios, temas y entregas, pero no tengo autorización para gestionar calificaciones, excepciones o prórrogas.'
        ];
        reply.source = 'Política académica del Clan Van Rossum.';
        reply.isTl = true;
        reply.reason = 'Consulta sobre calificaciones, prórrogas o excepciones que requieren aprobación del TL.';
        reply.suggestions = [
            { label: 'Consultar horario', action: () => handleUserQuery('¿Cuál es el horario del clan?') }
        ];
    }

    // 1A. Preguntas por el TL: quién es y cómo contactarlo
    else if (/\btl\b/.test(q) || q.includes('team leader') || q.includes('lider')) {
        reply.bullets = [
            'Tu Team Leader es Robinson Cortés, del clan Van Rossum.',
            'Puedes escribirle por el canal oficial del clan en Discord o hablarle durante el entrenamiento.'
        ];
        reply.source = 'Información del clan · Canales del Team Leader.';
        reply.isTl = true;
        reply.reason = 'El coder quiere contactar a su Team Leader.';
        reply.suggestions = [
            { label: 'Consultar horario', action: () => handleUserQuery('¿Cuál es el horario del clan?') }
        ];
    }

    // 1A-bis. Saludos y agradecimientos (corrección tras la prueba con otro equipo:
    // antes "hola" terminaba en "no encuentro eso, consulta a tu TL")
    else if (palabras.length <= 4 && /^(hola|holi|buenas|buenos|buen|hey|saludos|que mas|que tal)\b/.test(palabras.join(' '))) {
        reply.bullets = [
            '¡Hola! Soy el Asistente Van Rossum. ¿En qué te puedo orientar hoy sobre el entrenamiento?',
            'Puedo ayudarte con horarios, entregas y temas de Inglés, HSE (habilidades socioemocionales) y Desarrollo.'
        ];
        reply.source = '';
        reply.suggestions = [
            { label: 'Consultar horario', action: () => handleUserQuery('¿Cuál es el horario del clan?') },
            { label: 'Ver entregas', action: () => handleUserQuery('¿Cuándo entregamos todo?') },
            { label: 'Temas del clan', action: () => handleUserQuery('¿Qué temas estamos aprendiendo?') }
        ];
    }
    else if (palabras.length <= 4 && /^(gracias|muchas gracias|listo|ok|vale|chao|adios)\b/.test(palabras.join(' '))) {
        reply.bullets = ['¡Con gusto! Si tienes otra duda del entrenamiento, aquí estoy.'];
        reply.source = '';
        reply.suggestions = [
            { label: 'Temas del clan', action: () => handleUserQuery('¿Qué temas estamos aprendiendo?') }
        ];
    }

        // 1B. Entregas de un área (Inglés, HSE o Desarrollo)
    else if ((q.includes('entrega') || q.includes('fecha')) && detectarArea(q)) {
        const area = areas[detectarArea(q)];
        reply.bullets = area.entregas;
        reply.source = 'Información del TL y fechas de Moodle.';
        reply.suggestions = [
            { label: `Temas de ${area.nombre}`, action: () => handleUserQuery(`¿Qué temas hay de ${area.nombre}?`) },
            { label: 'Ver todas las entregas', action: () => handleUserQuery('¿Cuándo son las entregas?') }
        ];
    }
    // 1C. Actividades de IA, Algoritmos o Análisis de datos
    else if (detectarSubarea(q)) {
        const sub = subareasDesarrollo[detectarSubarea(q)];
        reply.bullets = [`Actividades de ${sub.nombre}:`, ...sub.actividades.map(a => `• ${a}`)];
        reply.source = 'Guía curricular del Clan Van Rossum · Desarrollo.';
        reply.suggestions = [
            { label: 'Temas de Desarrollo', action: () => handleUserQuery('¿Qué temas hay de Desarrollo?') },
            { label: 'Entregas de Desarrollo', action: () => handleUserQuery('¿Cuáles son las entregas de Desarrollo?') }
        ];
    }
    // 1D. Temas de un área
    else if (detectarArea(q)) {
        const clave = detectarArea(q);
        const area = areas[clave];
        reply.bullets = [`Temas de ${area.nombre}:`, ...area.temas.map(t => `• ${t}`)];
        reply.source = 'Guía curricular del Clan Van Rossum.';

        if (clave === 'desarrollo') {
            reply.suggestions = [
                { label: 'Actividades de IA', action: () => handleUserQuery('¿Qué actividades hay de IA?') },
                { label: 'Actividades de Algoritmos', action: () => handleUserQuery('¿Qué actividades hay de algoritmos?') },
                { label: 'Actividades de Análisis de datos', action: () => handleUserQuery('¿Qué actividades hay de análisis de datos?') }
            ];
        } else {
            reply.suggestions = [
                { label: `Entregas de ${area.nombre}`, action: () => handleUserQuery(`¿Cuáles son las entregas de ${area.nombre}?`) },
                { label: 'Temas de Desarrollo', action: () => handleUserQuery('¿Qué temas hay de Desarrollo?') }
            ];
        }
    }

    // 2. Horarios
    else if (q.includes('horario') || /\bhoras?\b/.test(q) || q.includes('jornada')) {
        reply.bullets = [
            `El horario del ${clan.name} es de ${clan.start} a ${clan.end}`,
            `Perteneces a la jornada de la ${clan.shift.toLowerCase()}. Recuerda conectarte puntualmente a tus sesiones.`
        ];
        reply.source = 'Avisos oficiales del clan · Canales del Team Leader.';
        reply.suggestions = [
            { label: 'Ver entregas', action: () => handleUserQuery('¿Cuándo entregamos todo?') },
            { label: 'Explorar temas', action: () => handleUserQuery('¿Qué temas estamos aprendiendo?') }
        ];
    }
    // 3. Entregas / Fechas
        // 3. Entregas / Fechas
    else if (q.includes('entrega') || q.includes('fecha') || q.includes('cuando')) {
        const hoy = new Date().toLocaleDateString('en-CA'); // formato 2026-12-10
        let proximas = calendar.filter(item => item.date >= hoy);
        if (proximas.length === 0) proximas = calendar; // si ya pasaron todas, muestra todas

        reply.simulated = true;
        reply.bullets = proximas.map(item => `${item.label}: ${item.areas}.`);
        reply.source = 'Calendario simulado del prototipo · Ejemplo académico.';
        reply.suggestions = [
            { label: 'Entregas de Desarrollo', action: () => handleUserQuery('¿Cuáles son las entregas de Desarrollo?') },
            { label: 'Entregas de Inglés', action: () => handleUserQuery('¿Cuáles son las entregas de Inglés?') },
            { label: 'Entregas de HSE', action: () => handleUserQuery('¿Cuáles son las entregas de HSE?') }
        ];
    }

    // 4. Temas del clan
    else if (q.includes('tema') || q.includes('aprendiendo') || q.includes('clan')) {
        reply.bullets = [
            'En el clan estamos trabajando los siguientes ejes formativos:',
            '• Desarrollo web: HTML, CSS, Tailwind CSS y Bootstrap.',
            '• Programación: JavaScript, Python y algoritmia.',
            '• Backend: Node.js, Postman y consumo de APIs.',
            '• Formación complementaria: Inglés, Inteligencia Artificial y HSE.'
        ];
        reply.source = 'Guía curricular del Clan Van Rossum.';
                reply.suggestions = [
            { label: 'Temas de Desarrollo', action: () => handleUserQuery('¿Qué temas hay de Desarrollo?') },
            { label: 'Temas de Inglés', action: () => handleUserQuery('¿Qué temas hay de Inglés?') },
            { label: 'Temas de HSE', action: () => handleUserQuery('¿Qué temas hay de HSE?') }
        ];
    }

    // 5. Consultas técnicas individuales
    else if (q.includes('javascript') || /\bjs\b/.test(q)) {
        reply.bullets = educational.javascript;
        reply.source = 'Conocimiento educativo general · No es aviso oficial.';
        reply.suggestions = [
            { label: 'Ver entregas', action: () => handleUserQuery('¿Cuándo son las entregas?') },
            { label: 'Explorar temas', action: () => handleUserQuery('¿Qué temas estamos aprendiendo?') }
        ];
    } else if (q.includes('html')) {
        reply.bullets = educational.html;
        reply.source = 'Conocimiento educativo general · No es aviso oficial.';
        reply.suggestions = [{ label: '¿Qué es CSS?', action: () => handleUserQuery('¿Qué es CSS?') }];
    } else if (q.includes('css') || q.includes('tailwind')) {
        reply.bullets = educational.css;
        reply.source = 'Conocimiento educativo general · No es aviso oficial.';
        reply.suggestions = [{ label: '¿Qué es JavaScript?', action: () => handleUserQuery('¿Qué es JavaScript?') }];
    } else if (q.includes('python')) {
        reply.bullets = educational.python;
        reply.source = 'Conocimiento educativo general · No es aviso oficial.';
        reply.suggestions = [{ label: 'Temas del clan', action: () => handleUserQuery('¿Qué temas estamos aprendiendo?') }];
    }
    // 6. No te entendí: texto sin sentido (corrección tras la prueba con otro equipo:
    // antes cualquier palabra rara se mostraba como un error y mandaba al TL)
    else if (pareceSinSentido(q)) {
        reply.bullets = [
            'No te entendí. ¿Me lo escribes de otra forma?',
            'Por ejemplo: «¿Qué temas hay de Inglés?», «¿Cuándo es la entrega de HSE?» o «¿Cuál es el horario?».'
        ];
        reply.source = '';
        reply.suggestions = [
            { label: 'Temas del clan', action: () => handleUserQuery('¿Qué temas estamos aprendiendo?') },
            { label: 'Ver entregas', action: () => handleUserQuery('¿Cuándo entregamos todo?') }
        ];
    }
    // 7. Sin dato: la pregunta se entiende, pero no está en la información del clan
    else {
        reply.bullets = [
            'No encuentro eso en la información del clan.',
            'Prefiero no inventar. Solo respondo sobre horarios, entregas y temas de Inglés, HSE y Desarrollo. Si es algo puntual, tu Team Leader te puede dar el dato correcto.'
        ];
        reply.source = 'Sin coincidencias en la información del TL ni en Moodle.';
        reply.isTl = true;
        reply.reason = 'El asistente no tiene ese dato en las fuentes oficiales del clan.';
        reply.suggestions = [
            { label: 'Temas del clan', action: () => handleUserQuery('¿Qué temas estamos aprendiendo?') },
            { label: 'Ver entregas', action: () => handleUserQuery('¿Cuándo entregamos todo?') }
        ];
    }

        // 1. Visto
    await esperar(600);
    if (miTurno !== turno) return;
    estadoMensaje.textContent = 'Visto ✓✓';
    estadoMensaje.classList.add('visto');

    // 2. Pensando…
    await esperar(400);
    if (miTurno !== turno) return;
    mostrarIndicador('Pensando…');
    statusText.innerHTML = '<i></i>Pensando…';

    // 3. Generando respuesta…
    await esperar(1200);
    if (miTurno !== turno) return;
    cambiarIndicador('Generando respuesta…');
    statusText.innerHTML = '<i></i>Generando respuesta…';

    // 4. Respuesta final
    await esperar(1200);
    if (miTurno !== turno) return;
    quitarIndicador();
    appendBotMessage(reply);
    statusText.innerHTML = STATUS_LISTO;
    ocupado = false;
}

function appendUserMessage(text) {
    const row = document.createElement('div');
    row.className = 'message-row user-row';
    row.innerHTML = `
    <div class="message-content">
        <div class="message-name">Tú · Coder</div>
        <div class="message-bubble">${escapeHtml(text)}</div>
        <div class="estado-mensaje">Enviado</div>
    </div>
    `;
    messagesContainer.appendChild(row);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return row.querySelector('.estado-mensaje');
}

function appendBotMessage(reply) {
    const row = document.createElement('div');
    row.className = 'message-row';

    let innerContent = '';
    if (reply.isError) {
        innerContent += `<span class="error-label">ERROR DE CONEXIÓN</span>`;
    }
    if (reply.simulated) {
        innerContent += `<span class="simulated-label">DATOS SIMULADOS PARA EL PROTOTIPO</span>`;
    }

    innerContent += `<ul>${reply.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`;

    if (reply.source) {
        innerContent += `
          <div class="source-line">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
              <path d="M6 2v20"/>
            </svg>
            <span><strong>Fuente:</strong> ${escapeHtml(reply.source)}</span>
          </div>
        `;
    }

    if (reply.isTl) {
        innerContent += `
          <div>
            <button type="button" class="tl-link-btn" id="btn-escalate">
              <span>Consultar con el TL</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/>
                <polyline points="7 7 17 7 17 17"/>
              </svg>
            </button>
          </div>
        `;
    }

    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'response-suggestions';

    reply.suggestions.forEach(s => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'suggestion-btn';
        btn.textContent = s.label;
        btn.addEventListener('click', s.action);
        suggestionsContainer.appendChild(btn);
    });

    row.innerHTML = `
    <span class="bot-art" aria-hidden="true">
        <svg viewBox="0 0 100 100" fill="none">
            <path d="M50 19v-8" class="bot-stroke" />
            <circle cx="50" cy="9" r="5" class="bot-yellow" />
            <rect x="19" y="26" width="62" height="48" rx="16" class="bot-blue" />
            <rect x="27" y="34" width="46" height="31" rx="10" class="bot-face" />
            <rect x="12" y="42" width="8" height="17" rx="4" class="bot-blue" />
            <rect x="80" y="42" width="8" height="17" rx="4" class="bot-blue" />
            <circle cx="39" cy="47" r="4" class="bot-eye" />
            <circle cx="61" cy="47" r="4" class="bot-eye" />
            <path d="M43 56q7 7 14 0" class="bot-stroke" />
            <path d="M34 75v10h32V75" class="bot-blue" />
            <rect x="25" y="82" width="50" height="9" rx="4.5" class="bot-blue" />
        </svg>
    </span>
    <div class="message-content">
        <div class="message-name">Asistente Van Rossum</div>
        <div class="message-bubble"></div>
    </div>
    `;

    const bubble = row.querySelector('.message-bubble');
    if (reply.isError) bubble.classList.add('error-bubble');
    bubble.innerHTML = innerContent;
    if (reply.suggestions.length > 0) {
        bubble.appendChild(suggestionsContainer);
    }

    const escalateBtn = bubble.querySelector('#btn-escalate');
    if (escalateBtn) {
        escalateBtn.addEventListener('click', () => showTlHandoff(lastQuestion, reply.reason));
    }

    messagesContainer.appendChild(row);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
