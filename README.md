# Asistente Van Rossum

Asistente de conocimiento para las dudas del entrenamiento del clan Van Rossum (horarios, entregas y temas de Inglés, HSE y Desarrollo). Módulo IA · Trayecto 2.

- **Probar el chatbot:** https://vane-amez.github.io/asistente-van-rossum/
- **Maqueta navegable:** https://vane-amez.github.io/asistente-van-rossum/maqueta/maqueta.html

## Entregas

| Semana | Documento |
|---|---|
| Pasaporte del asistente | [PASAPORTE.md](PASAPORTE.md) |
| Semana 1 · Maqueta del asistente | [SEMANA-1-maqueta.md](SEMANA-1-maqueta.md) |
| Semana 2 · Uso responsable | [SEMANA-2-uso-responsable.md](SEMANA-2-uso-responsable.md) |
| Semana 3 · Matriz de selección de proveedor | [SEMANA-3-matriz-proveedores.md](SEMANA-3-matriz-proveedores.md) |

## Estructura

```
index.html            Página del pasaporte + chatbot de demostración
maqueta/maqueta.html  Maqueta navegable (solo HTML y CSS)
css/                  Estilos (styles.css, chatbot.css, maqueta.css)
js/chatbot.js         Respuestas simuladas y decisiones de uso responsable
img/                  Capturas de las pruebas
```

## Cómo probarlo

Abre el chatbot y escribe, por ejemplo:

- «hola» · «¿Cuándo es la entrega de Inglés?» · «¿Qué temas hay de HSE?»
- «asdfgh» (no te entiende) · «¿Cuál es la capital de Francia?» (sin dato)
- «¿Qué nota voy a sacar?» (lo decide el TL) · `simular error` (estado de error)
- «mi correo es ana@gmail.com» (oculta el dato privado)
