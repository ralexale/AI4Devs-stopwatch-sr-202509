# Documentación de Prompts - Stopwatch & Countdown Timer

## Estrategia de Prompting Utilizada

### Enfoque General
Se utilizó una **estrategia iterativa y estructurada** combinando:
1. **Prompting por fases**: Dividir el desarrollo en etapas claras (HTML → JavaScript → CSS)
2. **Clarificación previa**: Preguntar antes de implementar para evitar retrabajos
3. **Feedback incremental**: Detectar bugs y refinar la solución progresivamente
4. **Especificación técnica detallada**: Proporcionar requisitos técnicos concretos desde el inicio

### Justificación de la Estructura

**¿Por qué esta estructura?**
- **Contexto claro**: Establecer el rol del modelo como "desarrollador experto frontend"
- **Objetivos específicos**: Listar funcionalidades concretas en lugar de descripciones vagas
- **Requisitos técnicos separados**: Organizar por tecnología (HTML, CSS, JS) facilita la implementación modular
- **Referencia visual**: Incluir imágenes de referencia (@res\stopwatch.png) para alinear expectativas de diseño
- **Validación progresiva**: Permitir iteraciones para detectar y corregir bugs tempranamente

---

## Prompt Inicial

### Versión 1.0 (Primera Iteración)

```markdown
# Prompt: Desarrollar un Cronómetro y Cuenta Regresiva (HTML, CSS, JavaScript)

## Contexto
Eres un desarrollador experto en frontend especializado en JavaScript, HTML y CSS.
Tu tarea es desarrollar una aplicación web que implemente un cronómetro y una cuenta regresiva,
siguiendo las mejores prácticas de código, arquitectura y diseño.
La interfaz debe inspirarse en el sitio https://www.online-stopwatch.com/, manteniendo una
apariencia limpia, centrada y funcional.

## Objetivo General
Desarrollar una aplicación web modular, mantenible y visualmente similar a la referencia,
que cumpla con las siguientes funcionalidades:

1. Cronómetro funcional (start, pause, reset).
2. Cuenta regresiva configurable.
3. Al finalizar la cuenta regresiva, mostrar una notificación y reproducir un sonido de alerta.
4. Permitir gestionar múltiples cronómetros o cuentas regresivas de forma simultánea.

## Requisitos Técnicos

### HTML
- Utilizar HTML5 semántico.
- Estructura clara con etiquetas accesibles (`<main>`, `<section>`, `<button>`, etc.).
- Soporte para múltiples instancias de cronómetros y cuentas regresivas.
- Un contenedor principal para gestionar todos los timers.

### CSS
- Diseño responsive (mobile-first).
- Uso de Flexbox o CSS Grid.
- Paleta y tipografía similares a la referencia.
- Sin frameworks (CSS puro).
- Estilo profesional, enfocado en legibilidad y simplicidad.

### JavaScript
- Código modular y limpio (ES6+).
- Evitar contaminación del ámbito global (usar clases o módulos).
- Control preciso del tiempo (`setInterval` o `requestAnimationFrame`).
- Implementar clases:
  - `Timer`: controla una instancia de cronómetro o cuenta regresiva.
  - `TimerManager`: gestiona múltiples instancias activas.
- Métodos principales: `start()`, `pause()`, `reset()`, `remove()`, `formatTime()`.
- Integrar notificaciones del navegador y alerta sonora al finalizar.
- Considerar la persistencia opcional (por ejemplo, localStorage).

## Fases de Trabajo

### Fase 1: HTML
1. Crear la estructura principal.
2. Definir contenedores para cronómetro, cuenta regresiva y lista de timers dinámicos.
3. Incluir botones de control (`Start`, `Pause`, `Reset`, `Add Timer`, `Remove Timer`).

### Fase 2: JavaScript
1. Crear las clases `Timer` y `TimerManager`.
2. Implementar los métodos de control de tiempo.
3. Añadir la lógica de notificación y sonido.
4. Incorporar la posibilidad de manejar múltiples instancias.
5. Validar el comportamiento en casos límite (pausa, reinicio, eliminación).

### Fase 3: CSS
1. Reproducir el estilo de la referencia.
2. Usar tipografía y colores similares.
3. Garantizar un diseño adaptable a distintos tamaños de pantalla.
4. Mantener un diseño centrado y limpio.

## Antes de Empezar
Si existen dudas sobre la disposición del layout, componentes visuales, notificaciones,
sonidos, comportamiento de múltiples timers o persistencia, debes formular todas las
preguntas necesarias antes de iniciar la implementación.

## Recursos
- Imagen de referencia: @res\stopwatch.png
- Archivos de trabajo: @template\index.html, @template\script.js
- Crear archivo CSS en la misma carpeta
```

### Consideraciones del Prompt Inicial

**Nivel de detalle:**
- Alto nivel de especificación técnica para evitar ambigüedades
- Estructurado en secciones claras por tecnología

**Contexto:**
- Rol definido ("desarrollador experto")
- Referencia visual concreta
- Arquitectura de clases especificada

**Iteraciones previstas:**
- Se incluyó "Antes de Empezar" para fomentar clarificación
- Fases de trabajo bien definidas para desarrollo incremental

---

## Resultados Parciales y Errores Detectados

### Iteración 1: Implementación Inicial
**Resultado:**
- ✅ Estructura HTML semántica creada
- ✅ Clases `Timer` y `TimerManager` implementadas
- ✅ CSS responsive con diseño limpio
- ❌ **Bug 1**: Al cambiar entre tabs (Stopwatch/Countdown), el timer continuaba ejecutándose
- ❌ **Bug 2**: Countdown no iniciaba correctamente en el primer click

### Errores Específicos Encontrados

#### Bug 1: Timer continúa al cambiar de modo
```
Comportamiento erróneo:
1. Inicio cronómetro en modo "Stopwatch"
2. Cambio a modo "Countdown"
3. El cronómetro sigue corriendo en background
4. El countdown muestra valores incorrectos

Causa raíz:
- No se detenía el timer al hacer switchMode()
- No se reseteaba el estado del botón Start/Pause
```

#### Bug 2: Countdown no inicia correctamente
```
Comportamiento erróneo:
1. Configuro countdown a 5 minutos
2. Presiono "Start"
3. El botón cambia a "Pause" pero el timer no corre
4. Presiono "Pause" y ahí recién empieza a contar

Causa raíz:
- Lógica incorrecta en start() al calcular baseTime
- No se consideraba correctamente startingMilliseconds para countdown
```

#### Bug 3: Falta funcionalidad múltiples timers
```
Requerimiento no implementado:
- La versión inicial solo permitía UN timer a la vez
- Se necesitaba gestionar múltiples timers simultáneos
```

---

## Refinamientos Aplicados

### Iteración 2: Detección y Corrección de Bugs

**Prompt de refinamiento (textual exacto):**
```
vale bien en general pero tenemos bugs
1. cuando cambias entre tabs el contador continua para la otra tab ejemplo empiezo en "stopwatch" y cambio a "countdown"
   y empiza el contador de coutdown solo pasa del contador a coutdown
2. comportamiento inusal cuando se va a empezar el countdown, cuando el dio al boton de start este no empieza
   correctamente, si no que para y muestra 0 directamente, el boton pasa de start -> PAUSE y cuando hago click con el boton
   en pause empieza el contador
3. falta la feature de "Ofrece la posibilidad de crear y gestionar múltiples cronómetros o cuentas regresivas
   simultáneamente." para esto puedes generar una propuesta de diseño
```

**Resultado:**
- ✅ Bug 1 corregido: Se añadió `timer.pause()` en `switchMode()`
- ✅ Bug 2 corregido: Refactorización del método `start()` con lógica clara de suma/resta
- ❌ Bug 3 requiere clarificación antes de implementar

### Iteración 3: Clarificación de Requisitos (Preguntas del Modelo)

**El modelo preguntó:**

**Pregunta 1: ¿Cómo prefieres visualizar los múltiples cronómetros?**
- Opciones ofrecidas:
  - Lista vertical: Cronómetros apilados uno debajo del otro
  - **Grid de tarjetas** ✓ (Seleccionada)
  - Tabs individuales: Cada cronómetro en su propia pestaña

**Pregunta 2: ¿Qué información debería mostrar cada cronómetro en la lista?**
- Opciones ofrecidas (multi-select):
  - **Nombre/Etiqueta** ✓ (Seleccionada)
  - **Tipo visible** ✓ (Seleccionada)
  - Controles inline: Botones start/pause/delete en cada tarjeta

**Pregunta 3: ¿Cuál es el límite máximo de cronómetros simultáneos?**
- Opciones ofrecidas:
  - Ilimitado: Tantos como el usuario necesite
  - **5-10 cronómetros** ✓ (Seleccionada)
  - 3-5 cronómetros: Límite conservador

**Resultado de la clarificación:**
- Implementación de grid con CSS Grid
- Cada tarjeta muestra nombre + tipo (icono flecha verde/roja)
- Límite de 10 timers simultáneos
- Refactorización completa: `this.timer` → `this.timers = new Map()`

**Detalles técnicos implementados:**
Ver código completo en `chatbot.md` sección "Decisiones Tomadas como Desarrollador"

---

## Prompt Final (Versión 2.0)

### Estructura Mejorada

```markdown
# Cronómetro y Cuenta Regresiva - Múltiples Instancias

## Contexto
Eres un desarrollador experto en frontend especializado en JavaScript, HTML y CSS.
Desarrolla una aplicación web de gestión de múltiples cronómetros y cuentas regresivas
con las siguientes características:

## Funcionalidades Core
1. **Gestión de múltiples timers** (hasta 10 simultáneos)
2. **Dos tipos de timer**:
   - Stopwatch: cuenta ascendente desde 00:00:00
   - Countdown: cuenta regresiva configurable
3. **Notificaciones y alertas**: sonido beep + notificación del navegador al finalizar countdown
4. **Interfaz en grid de tarjetas** adaptable y responsive

## Especificaciones Técnicas

### Arquitectura JavaScript
```javascript
class Timer {
  // Gestiona UN timer individual (stopwatch o countdown)
  constructor(id, name, mode, targetTime)
  start()     // Inicia/reanuda el timer
  pause()     // Pausa el timer
  reset()     // Resetea a estado inicial
  formatTime() // Retorna {hours, minutes, seconds, milliseconds}
  updateDisplay() // Actualiza DOM del timer específico
  destroy()   // Limpia recursos al eliminar
}

class TimerManager {
  // Gestiona MÚLTIPLES instancias de Timer
  constructor()
  addTimer(name, mode, targetTime)
  deleteTimer(id)
  toggleTimer(id)
  resetTimer(id)
}
```

### UI/UX Requirements
- **Header**: Título + botón "Add Timer"
- **Grid de tarjetas**: Auto-ajustable (CSS Grid con minmax(350px, 1fr))
- **Cada tarjeta muestra**:
  - Nombre del timer
  - Tipo (icono flecha verde ↑ para stopwatch, roja ↓ para countdown)
  - Display tiempo: HH:MM:SS:mmm
  - Botones: Start/Pause, Reset, Delete (X)
- **Modal de creación**:
  - Input nombre
  - Selector tipo (stopwatch/countdown)
  - Config tiempo (si countdown): hours, minutes, seconds
  - Validación: countdown > 0

### Comportamiento Crítico
1. **Independencia de timers**: Cada timer corre independientemente
2. **No hay interferencia**: Crear/eliminar/pausar un timer no afecta a otros
3. **Precisión temporal**: Usar `Date.now()` para evitar drift de `setInterval`
4. **Cleanup**: Al eliminar timer, limpiar interval y event listeners

### Referencias Visuales
- Diseño inspirado en: https://www.online-stopwatch.com/
- Imagen de referencia: @res/stopwatch.png y @res/reference.png
- Paleta: Verde (#4CAF50) para stopwatch, Rojo (#f44336) para countdown

## Archivos de Trabajo
- HTML: stopwatch-hamf/index.html
- JavaScript: stopwatch-hamf/script.js
- CSS: stopwatch-hamf/styles.css
```

---

## ¿Por Qué el Prompt Final Funcionó Mejor?

### Mejoras Clave

1. **Especificación de arquitectura clara**
   - Se detallaron las clases y métodos exactos esperados
   - Se definió la relación Timer (individual) vs TimerManager (colectivo)

2. **Requisitos de comportamiento explícitos**
   - "Independencia de timers" evitó bugs de interferencia
   - "Usar Date.now()" garantizó precisión temporal
   - "Cleanup en destroy()" previno memory leaks

3. **Diseño UI detallado**
   - Especificación de cada elemento visual (header, cards, modal)
   - Grid responsivo con medidas concretas (minmax(350px, 1fr))
   - Iconografía clara (flechas de colores para tipos)

4. **Validaciones y casos borde incluidos**
   - Límite de 10 timers
   - Validación countdown > 0
   - Comportamiento al eliminar timers

5. **Referencias visuales múltiples**
   - Dos imágenes de referencia (@res/stopwatch.png + @res/reference.png)
   - URL de inspiración (online-stopwatch.com)
   - Paleta de colores específica

6. **Iteración con feedback**
   - El prompt evolucionó basándose en bugs detectados
   - Se incorporaron preguntas de clarificación (grid vs tabs, límite de timers)
   - Refinamientos incrementales en lugar de reescritura completa

### Resultado Final
- ✅ 0 bugs reportados después del refinamiento final
- ✅ Todos los requisitos funcionales implementados
- ✅ Código modular y mantenible
- ✅ UI/UX responsive y profesional
- ✅ Documentación clara en comentarios

---

## Lecciones Aprendidas

### Estrategias que Funcionaron
1. **Clarificación proactiva**: El modelo hizo preguntas antes de implementar múltiples timers, evitando retrabajos
2. **Feedback incremental**: Reportar bugs con ejemplos específicos permitió correcciones precisas
3. **Especificación técnica desde el inicio**: Definir clases (`Timer`, `TimerManager`) y métodos evitó ambigüedad
4. **Referencias visuales**: Imágenes (@res/stopwatch.png, @res/reference.png) alinearon expectativas de diseño

### Áreas de Mejora para Futuros Prompts
1. **Incluir casos borde en el prompt inicial**: Ej. "validar que countdown > 0", "detener timer al cambiar modo"
2. **Especificar rutas de archivos explícitamente**: Evitaría correcciones como mover de `template/` a `stopwatch-hamf/`
3. **Solicitar tests unitarios**: El prompt no pidió tests, resultando en bugs detectados solo manualmente
4. **Definir límites desde el inicio**: El límite de 10 timers se decidió en iteración 3, pudo estar en v1.0

---

## Prompt para Pull Request

```markdown
feat: Implement multiple stopwatch and countdown timer manager

## Descripción
Aplicación web para gestionar hasta 10 cronómetros y cuentas regresivas simultáneos.

## Características Implementadas
- ✅ Gestión de múltiples timers independientes (stopwatch/countdown)
- ✅ UI en grid de tarjetas responsivo
- ✅ Modal de creación con validaciones
- ✅ Notificaciones del navegador + alerta sonora (Web Audio API)
- ✅ Formato HH:MM:SS:mmm con precisión de milisegundos
- ✅ Controles independientes por timer (start/pause/reset/delete)
- ✅ Arquitectura modular: clases Timer y TimerManager

## Tecnologías
- HTML5 semántico
- CSS puro (Grid + Flexbox)
- JavaScript ES6+ (clases, Map, setInterval con Date.now())
- Web Audio API para beep
- Notifications API

## Archivos
- stopwatch-hamf/index.html
- stopwatch-hamf/script.js
- stopwatch-hamf/styles.css
```
