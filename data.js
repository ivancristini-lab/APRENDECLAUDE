// ============================================
// DATA — 10 SESIONES COMPLETAS
// Plan 20h: Claude.ai + Claude Code
// ============================================

const SESSIONS = [
  {
    id: 1,
    phase: { num: 1, label: "FASE 1 · CLAUDE.AI", sessions: "Sesiones 1–4" },
    title: "Anatomía de Claude.ai y los modelos",
    sub: "Haiku vs Sonnet vs Opus, navegación completa, primer prompt real",
    badge: "ai",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a entender exactamente qué modelo usar para cada tarea y por qué, y vas a saber estructurar un prompt que realmente funcione en lugar de adivinar.",
    topics: [
      {
        title: "Los tres modelos explicados sin jerga técnica",
        body: `<strong>Haiku 4.5:</strong> el más veloz y económico. Ideal para respuestas rápidas, preguntas simples, tareas que no requieren análisis profundo. Su fortaleza es la velocidad.<br><br>
<strong>Sonnet 4.6:</strong> el caballo de batalla. Equilibrio perfecto entre capacidad y velocidad. Usalo el 90% del tiempo — maneja escritura, análisis, código, estrategia y casi todo el trabajo profesional cotidiano.<br><br>
<strong>Opus 4.6:</strong> el experto más lento y preciso. Para razonamiento muy complejo, código difícil con múltiples dependencias, decisiones estratégicas con muchas variables, y análisis donde la profundidad importa más que la velocidad. Cuesta más y es más lento — reservalo para ese 10% crítico.<br><br>
<strong>Regla práctica:</strong> Sonnet para el 90% de todo. Opus cuando Sonnet no llegue.`
      },
      {
        title: "Qué pasa si cambio de modelo en un chat que ya empecé",
        body: `El historial de la conversación se mantiene intacto y completo. El modelo nuevo lee toda la conversación desde el principio y responde desde sus propias capacidades.<br><br>
Es exactamente como pasarle una conversación escrita a otra persona: ve todo lo que se dijo, pero responde desde su propio nivel de habilidad.<br><br>
<strong>Casos de uso reales:</strong> empezar un brainstorming rápido con Sonnet, y cuando llegás al análisis profundo cambiar a Opus para esa respuesta puntual. Luego volver a Sonnet para las tareas de implementación. Ningún dato se pierde en el cambio.`
      },
      {
        title: "Anatomía de la interfaz: cada elemento que importa",
        body: `<strong>Sidebar izquierda:</strong> historial de todos tus chats. Podés buscarlos, renombrarlos, fijarlos arriba, organizarlos en proyectos.<br><br>
<strong>"New chat":</strong> abre conversación completamente limpia. Claude no lleva nada del chat anterior.<br><br>
<strong>Selector de modelo:</strong> desplegable visible arriba del cuadro de texto. Cambiable en cualquier momento.<br><br>
<strong>Proyectos:</strong> carpetas que agrupan chats relacionados y dan instrucciones permanentes a Claude (ver Sesión 4).<br><br>
<strong>Memoria:</strong> notas sobre vos que Claude guarda y aplica en todos los chats. Editable en Configuración.<br><br>
<strong>Íconos de herramientas:</strong> búsqueda web, subir archivos, activar Deep Research. Están en la barra del cuadro de texto.`
      },
      {
        title: "La anatomía de un buen prompt: el framework RCTF",
        body: `<strong>R — Rol:</strong> "Actuás como un director de comunicaciones con 15 años en ONGs de América Latina..."<br><br>
<strong>C — Contexto:</strong> "Estoy trabajando en una fundación educativa en Buenos Aires, nuestro público objetivo son donantes corporativos..."<br><br>
<strong>T — Tarea:</strong> "Necesito que redactes un email de renovación de patrocinio anual..."<br><br>
<strong>F — Formato:</strong> "Respondé en tono cálido pero profesional, máximo 180 palabras, con un llamado a la acción claro al final."<br><br>
<strong>Sin estos cuatro elementos, Claude adivina lo que querés.</strong> Con ellos, Claude produce exactamente lo que necesitás desde el primer intento. La diferencia de calidad entre un prompt sin framework y uno con RCTF es consistentemente del 200-300%.`
      },
      {
        title: "Plan gratuito vs Pro: los límites concretos",
        body: `<strong>Plan Gratuito:</strong> acceso a Sonnet con límite de mensajes diarios (no hay un número fijo, varía según demanda del servidor y tus interacciones previas). Solo Claude.ai. Sin Claude Code ni Cowork.<br><br>
<strong>Plan Pro ($20/mes):</strong> mensajes con Sonnet y Haiku sin límite práctico en uso normal. Acceso a Opus (con límite diario). Claude Code. Cowork. Deep Research avanzado. Prioridad en cola.<br><br>
<strong>Para fundaciones:</strong> el programa <a href="https://claude.ai/solutions/nonprofits" target="_blank">Claude for Nonprofits</a> ofrece hasta 75% de descuento via Goodstack. El plan Pro quedaría en ~$5/mes.`
      }
    ],
    resources: [
      {
        category: "Documentación oficial",
        items: [
          { icon: "📘", name: "Modelos disponibles — Docs oficial", desc: "Tabla comparativa de todos los modelos con tokens, precios y capacidades", url: "https://docs.anthropic.com/en/docs/about-claude/models/overview", time: "20 min" },
          { icon: "✍️", name: "Guía de Prompt Engineering — Anthropic", desc: "Técnicas oficiales con ejemplos concretos. El mejor punto de partida.", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", time: "25 min" },
          { icon: "🆘", name: "Soporte Claude.ai", desc: "Preguntas frecuentes, límites de planes, troubleshooting", url: "https://support.claude.com", time: "10 min" }
        ]
      },
      {
        category: "Para empezar",
        items: [
          { icon: "🎓", name: "Anthropic Academy — AI Fluency for Nonprofits", desc: "Curso gratuito oficial. Sin experiencia técnica requerida.", url: "https://academy.anthropic.com", time: "30 min" },
          { icon: "🌐", name: "Claude.ai — Interfaz principal", desc: "Explorá todos los elementos mientras estudiás. Abrilo en paralelo.", url: "https://claude.ai", time: "continuo" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Práctica central:</strong> comparar 3 versiones del mismo prompt y medir la diferencia de calidad. Esta actividad toca todos los conceptos de la sesión.",
      steps: [
        "Abrí Claude.ai y seleccioná Sonnet como modelo. No configures nada más por ahora.",
        "Escribí el prompt más básico posible para una tarea real de tu fundación: solo la tarea, sin contexto. Ejemplo: <code>escribí un email para donantes</code>. Guardá la respuesta.",
        "Reescribí el mismo pedido aplicando el framework RCTF completo: Rol + Contexto + Tarea + Formato. Guardá la respuesta.",
        "En el mismo chat, cambiá el modelo a Opus usando el selector. Repedí la tarea con el mismo prompt RCTF. Observá si la profundidad cambia.",
        "Finalmente, iterá la última respuesta en el mismo chat: <code>eso estuvo bien pero hacelo 30% más corto y terminá con un llamado a la acción más directo</code>. Observá cómo Claude ajusta sin perder el contexto."
      ]
    },
    tip: "<strong>El error más común del usuario nuevo:</strong> tratar a Claude como un buscador de Google escribiendo palabras sueltas. Claude responde mejor a pedidos completos con contexto, exactamente como un colaborador humano. Cuanto más contexto le das, mejor trabaja. No tengas miedo de escribir 3-4 oraciones de contexto antes del pedido.",
    reviewContext: "Sesión 1 sobre Claude.ai. Temas: modelos Haiku 4.5, Sonnet 4.6 y Opus 4.6 — diferencias y cuándo usar cada uno. Qué pasa al cambiar modelos en un chat activo. Anatomía de la interfaz de Claude.ai. Framework RCTF para prompts (Rol, Contexto, Tarea, Formato). Diferencias entre plan gratuito y Pro. Nonprofit discount de Anthropic."
  },

  {
    id: 2,
    phase: null,
    title: "Prompting de alto impacto",
    sub: "Chain of thought, roles, prompts negativos, plantillas reutilizables",
    badge: "ai",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a poder extraer respuestas 3x más útiles de Claude usando técnicas de prompting probadas, y vas a tener un set de plantillas listas para las tareas más frecuentes.",
    topics: [
      {
        title: "Técnica de rol: convertir a Claude en un experto específico",
        body: `El rol define desde qué perspectiva y con qué profundidad Claude procesa el pedido. Cuanto más específico el rol, mejor el resultado.<br><br>
<strong>Débil:</strong> <code>ayudame con mi estrategia de comunicación</code><br>
<strong>Fuerte:</strong> <code>Sos una directora de comunicaciones estratégicas con 15 años en ONGs de América Latina, especializada en conseguir financiamiento de organismos multilaterales como BID y PNUD. Tu estilo es directo, basado en datos y adaptado al lenguaje corporativo.</code><br><br>
Claude adopta ese rol y filtra toda la respuesta desde esa perspectiva. No es magia: es que el rol activa el patrón de conocimiento correcto en el modelo. La diferencia en pertinencia y profundidad es consistentemente significativa.`
      },
      {
        title: "Chain of Thought: pedirle que piense antes de responder",
        body: `Chain of Thought (razonamiento paso a paso) hace que Claude externalice su proceso antes de dar la respuesta. Esto mejora significativamente la calidad en tareas que requieren razonamiento, análisis o planificación.<br><br>
<strong>Cómo activarlo:</strong><br>
• <code>Pensá paso a paso antes de responder</code><br>
• <code>Antes de responder, listá los 3-4 factores más relevantes a considerar</code><br>
• <code>Razoná en voz alta y luego dame tu conclusión</code><br><br>
<strong>Cuándo usarlo:</strong> análisis de situaciones complejas, planificación de proyectos, resolución de problemas con múltiples variables. No agrega valor para preguntas simples de hecho o redacciones donde el formato importa más que el razonamiento.`
      },
      {
        title: "Prompts negativos: decirle explícitamente qué NO hacer",
        body: `Tan importante como decirle qué querés es decirle qué no querés. Los prompts negativos eliminan los patrones de respuesta que Claude usa por defecto y que con frecuencia no son lo que necesitás.<br><br>
<strong>Ejemplos de alto impacto:</strong><br>
• <code>no uses lenguaje corporativo ni frases hechas</code><br>
• <code>no incluyas introducción ni conclusión, solo el cuerpo</code><br>
• <code>no me des 3 opciones, dame UNA recomendación concreta</code><br>
• <code>no uses bullets, escribí en prosa corrida</code><br>
• <code>no empieces la respuesta con "¡Claro!" ni frases afirmativas</code><br><br>
Agregá 2-3 prompts negativos específicos para tu contexto y vas a eliminar el 80% de las respuestas que no te sirven antes de que aparezcan.`
      },
      {
        title: "Iteración en el mismo chat: el poder del contexto acumulado",
        body: `Nunca empieces un chat nuevo porque la primera respuesta fue imperfecta. El chat acumula contexto y cada corrección enseña a Claude exactamente lo que necesitás.<br><br>
<strong>Frases de iteración que funcionan:</strong><br>
• <code>bien, pero hacelo 40% más corto</code><br>
• <code>el tono está demasiado formal, usá segunda persona y tuteo</code><br>
• <code>faltó mencionar el impacto en comunidades rurales, reincorporalo</code><br>
• <code>rehacé el tercer párrafo, es el más débil</code><br>
• <code>perfecto estructura, pero reemplazá todos los ejemplos por casos argentinos</code><br><br>
Después de 2-3 iteraciones en el mismo chat, Claude entiende tu estilo y tus restricciones y las aplica automáticamente en los mensajes siguientes.`
      },
      {
        title: "Plantillas reutilizables: tu arsenal personal de prompts",
        body: `Las plantillas son prompts probados que funcionan para tus tareas recurrentes. Invertís tiempo una vez y luego las reutilizás indefinidamente.<br><br>
<strong>Estructura sugerida para una plantilla:</strong><br>
<code>[ROL ESPECÍFICO]</code><br>
<code>[CONTEXTO FIJO DE TU FUNDACIÓN]</code><br>
<code>[TAREA: ________ ]</code> ← el único campo variable<br>
<code>[FORMATO: tono, longitud, estructura]</code><br>
<code>[PROMPTS NEGATIVOS]</code><br><br>
<strong>Guardá tus plantillas</strong> en Notas, Notion, o un doc de texto. Con 10 plantillas bien diseñadas para tus tareas más frecuentes, ahorrás el 70% del tiempo de redacción de prompts y obtenés outputs consistentemente mejores.`
      }
    ],
    resources: [
      {
        category: "Técnicas de prompting",
        items: [
          { icon: "✍️", name: "Prompt Engineering Overview — Anthropic", desc: "Guía oficial con todas las técnicas: chain of thought, few-shot, system prompts y más", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", time: "30 min" },
          { icon: "🎯", name: "Be Clear and Direct — Docs", desc: "La técnica más importante: claridad y especificidad", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/be-clear-and-direct", time: "15 min" },
          { icon: "💡", name: "Use Examples (Few-Shot) — Docs", desc: "Cómo darle ejemplos a Claude para calibrar el output exacto", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/use-examples", time: "15 min" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Ejercicio central:</strong> construir un prompt de alto impacto para una tarea real, capturando la mejora de cada técnica acumulada.",
      steps: [
        "Elegí una tarea real y recurrente de tu fundación: redactar una propuesta, analizar un presupuesto, responder una consulta formal, diseñar una campaña.",
        "Escribí el prompt más básico posible: solo la tarea, nada más. Guardá la respuesta como <em>versión 0</em>.",
        "Añadí un Rol específico al prompt. Envialo y guardá como <em>versión 1</em>. Anotá qué mejoró.",
        "Añadí Contexto + Chain of Thought al prompt anterior. Envialo y guardá como <em>versión 2</em>.",
        "Añadí 2 prompts negativos específicos para lo que no querés ver. Envialo y guardá como <em>versión 3</em>.",
        "Iterá la versión 3 con al menos 2 correcciones en el mismo chat. Observá cómo el contexto acumulado mejora cada iteración.",
        "Guardá la versión final como plantilla reutilizable para esta tarea."
      ]
    },
    tip: "<strong>El secreto que separa a los usuarios avanzados:</strong> iteran siempre en el mismo chat. Cada corrección que hacés entrena a Claude en tus preferencias para esa sesión. Después de 3-4 correcciones bien hechas, Claude escribe casi exactamente a tu estilo sin que tengas que explicar nada nuevo.",
    reviewContext: "Sesión 2 sobre prompting avanzado en Claude.ai. Temas: técnica de rol para activar perspectivas de experto específicas; chain of thought para mejorar razonamiento en tareas complejas; prompts negativos para eliminar comportamientos no deseados; iteración en el mismo chat aprovechando el contexto acumulado; creación y estructura de plantillas reutilizables."
  },

  {
    id: 3,
    phase: null,
    title: "Archivos, Artifacts y búsqueda web",
    sub: "Analizar PDFs, generar documentos, búsqueda en tiempo real, Deep Research",
    badge: "ai",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a poder analizar documentos reales de tu fundación, generar archivos listos para usar, y buscar información actualizada en internet desde el chat.",
    topics: [
      {
        title: "Subir archivos: qué soporta Claude y cómo usarlo",
        body: `<strong>Formatos soportados:</strong> PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx), imágenes (JPG, PNG, GIF, WebP), código (Python, JS, etc.), texto plano (.txt, .csv, .md).<br><br>
<strong>Límites:</strong> hasta 10 archivos por mensaje. PDFs de hasta ~32MB. Imágenes de hasta 20MB cada una.<br><br>
<strong>Casos de uso de alto impacto para fundaciones:</strong><br>
• Resumir informes anuales de 50+ páginas en 5 puntos clave<br>
• Extraer datos específicos de planillas de donantes o presupuestos<br>
• Analizar contratos o convenios y señalar cláusulas problemáticas<br>
• Comparar dos versiones de un documento y listar diferencias<br>
• Revisar propuestas de donantes y sugerir mejoras<br><br>
<strong>Tip crítico:</strong> para PDFs largos, pedile primero que identifique las secciones más relevantes antes de analizar el contenido completo.`
      },
      {
        title: "Qué son los Artifacts y cuándo aparecen",
        body: `Los Artifacts son un panel separado que aparece a la derecha del chat cuando Claude genera un output que tiene vida propia más allá de la conversación.<br><br>
<strong>Qué abre un Artifact automáticamente:</strong> código ejecutable, documentos largos (informes, artículos), páginas web en HTML, visualizaciones interactivas, tablas complejas.<br><br>
<strong>Por qué importan:</strong> podés editar el Artifact directamente sin rehacer el prompt, copiar el contenido limpio sin el formato del chat, y pedirle a Claude que modifique solo partes específicas.<br><br>
<strong>Ejemplo de flujo:</strong> <code>Generame un informe ejecutivo de 2 páginas sobre los resultados del programa del año pasado</code> → Claude abre un Artifact con el documento → vos pedís <code>modificá solo la sección de métricas, el resto está bien</code> → Claude edita solo esa parte.`
      },
      {
        title: "Búsqueda web integrada: información en tiempo real",
        body: `Claude puede buscar en internet directamente desde el chat. El ícono de búsqueda en la barra de herramientas del cuadro de texto activa esta función.<br><br>
<strong>Casos de uso de alto valor:</strong><br>
• Convocatorias abiertas de financiamiento para ONGs<br>
• Normativa vigente sobre fundaciones en Argentina<br>
• Estadísticas recientes sobre tu área de impacto<br>
• Precios actualizados para planificación presupuestaria<br>
• Investigar potenciales donantes corporativos<br><br>
<strong>Limitación importante:</strong> Claude te indica cuándo está usando búsqueda web vs. su conocimiento entrenado. Para información crítica, siempre verificá la fuente original que Claude cita.`
      },
      {
        title: "Deep Research: cuándo usarlo y qué esperar",
        body: `Deep Research es un modo especial donde Claude realiza múltiples búsquedas secuenciales, lee muchas fuentes, y produce un informe exhaustivo. Puede tardar 5-15 minutos.<br><br>
<strong>Cuándo usarlo:</strong><br>
• Investigación de financiadores potenciales (filantropía, cooperación internacional)<br>
• Análisis comprehensivo del sector o del problema social que trabajás<br>
• Due diligence antes de una alianza importante<br>
• Contexto completo de políticas públicas relevantes<br><br>
<strong>Cuándo NO usarlo:</strong> preguntas simples de hecho, redacciones donde ya tenés la información, tareas que no requieren síntesis de múltiples fuentes. El chat normal con búsqueda activada es más rápido y suficiente para el 80% de los casos.`
      },
      {
        title: "El flujo integrado más poderoso: Archivo + Búsqueda + Artifact",
        body: `La combinación más potente que existe en Claude.ai:<br><br>
1. <strong>Subís un PDF</strong> de tu fundación (informe, propuesta, presupuesto)<br>
2. <strong>Activás búsqueda web</strong><br>
3. <strong>Pedís análisis comparativo</strong>: "Analizá nuestro informe 2024 (adjunto) y comparalo con los estándares internacionales de reportes de impacto para fundaciones. Buscá los benchmarks actuales. Producí un documento con gaps y recomendaciones concretas."<br>
4. Claude genera un <strong>Artifact</strong> con el documento final<br><br>
Este flujo tarda ~15 minutos y produce algo que normalmente requeriría un consultor externo y una semana de trabajo.`
      }
    ],
    resources: [
      {
        category: "Capacidades de archivos",
        items: [
          { icon: "📎", name: "Files en Claude.ai — Soporte oficial", desc: "Tipos de archivos, límites y casos de uso con ejemplos", url: "https://support.claude.com", time: "15 min" },
          { icon: "👁️", name: "Capacidades de visión — Docs Anthropic", desc: "Cómo Claude analiza imágenes y PDFs escaneados vs. digitales", url: "https://docs.anthropic.com/en/docs/build-with-claude/vision", time: "15 min" }
        ]
      },
      {
        category: "Búsqueda y research",
        items: [
          { icon: "🌐", name: "Claude.ai — Activar búsqueda web", desc: "El ícono de herramientas en la barra del cuadro de texto", url: "https://claude.ai", time: "5 min" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Práctica central:</strong> flujo completo documento → análisis → búsqueda → Artifact para un caso real de tu fundación.",
      steps: [
        "Buscá cualquier PDF de tu fundación: informe anual, propuesta, convenio, presupuesto. Lo que tengas disponible.",
        "En Claude.ai, subí el PDF y pedile que lo resuma en 5 puntos clave usando el framework RCTF del rol de experto.",
        "Pedile que identifique 3 áreas de mejora concretas con acciones específicas recomendadas.",
        "Activá la búsqueda web y preguntale sobre convocatorias abiertas de financiamiento para ONGs en Argentina en 2026. Observá cómo cita fuentes.",
        "Finalmente, pedile que genere un Artifact con un informe ejecutivo de 1 página que combine el análisis del documento y las oportunidades de financiamiento encontradas.",
        "Edita el Artifact directamente: cambiá el título, pedile que modifique solo una sección."
      ]
    },
    tip: "<strong>Para PDFs de muchas páginas:</strong> en lugar de pedir análisis general, decile exactamente qué buscás. <code>En el PDF adjunto, enfocate solo en las páginas sobre resultados de impacto. Ignorá la sección financiera.</code> Esto da respuestas mucho más precisas y evita que Claude se pierda en información irrelevante.",
    reviewContext: "Sesión 3 sobre archivos, Artifacts y búsqueda web en Claude.ai. Temas: formatos de archivo soportados y límites; cómo analizar PDFs de manera efectiva; qué son los Artifacts y cuándo aparecen; búsqueda web integrada — cómo activarla y casos de uso; Deep Research vs. chat normal; flujo integrado PDF + búsqueda + Artifact para producir documentos finales."
  },

  {
    id: 4,
    phase: null,
    title: "Proyectos, Memoria y Cowork",
    sub: "Contexto persistente, instrucciones permanentes, primer vistazo a Cowork",
    badge: "ai",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a tener un Proyecto configurado para tu fundación con instrucciones permanentes, y vas a entender qué es Cowork y para qué sirve.",
    topics: [
      {
        title: "Proyectos: carpetas con contexto e instrucciones permanentes",
        body: `Un Proyecto en Claude.ai es una carpeta que agrupa chats relacionados Y le da a Claude instrucciones que aplica automáticamente en cada conversación dentro de ese proyecto.<br><br>
<strong>La diferencia clave:</strong> sin Proyectos, tenés que explicarle a Claude quién sos y qué hacés en cada nuevo chat. Con Proyectos, Claude ya lo sabe antes de que escribas la primera palabra.<br><br>
<strong>Ejemplos de Proyectos útiles:</strong><br>
• "Fundación X — Comunicaciones": instrucciones de tono, público, estilo<br>
• "Fundación X — Administración": contexto presupuestario, convenciones<br>
• "Desarrollo personal": instrucciones de coaching, contexto personal<br>
• "Proyecto Lanzamiento": brief completo del proyecto en curso`
      },
      {
        title: "Cómo escribir instrucciones de proyecto que realmente funcionan",
        body: `Las instrucciones de proyecto son como el brief que le darías a un asistente nuevo en su primer día. Deben ser completas pero concisas.<br><br>
<strong>Qué incluir:</strong><br>
• Quién sos y qué hace tu organización (2-3 oraciones)<br>
• El tono de comunicación (formal/informal, argentino/neutro, con/sin tecnicismos)<br>
• El público objetivo de los documentos que vas a producir<br>
• 2-3 restricciones importantes (no usar ciertos términos, no dar recomendaciones financieras, etc.)<br>
• El contexto habitual de las tareas<br><br>
<strong>Qué NO incluir:</strong> documentación técnica larga, histórico de decisiones, información que Claude puede deducir del contexto. Límite ideal: 300-500 palabras. Más largo no es más útil.`
      },
      {
        title: "Memoria: qué recuerda Claude entre conversaciones",
        body: `La Memoria es un conjunto de notas que Claude genera sobre vos a partir de las conversaciones y aplica en todos los chats futuros — no solo dentro de proyectos.<br><br>
<strong>Qué puede recordar Claude:</strong> tu nombre, la organización donde trabajás, preferencias de formato, temas que ya discutieron, contexto personal relevante, restricciones recurrentes.<br><br>
<strong>Cómo editarla:</strong> Configuración → Memoria. Podés ver todas las entradas, borrar las incorrectas, y agregar información manualmente.<br><br>
<strong>Un control importante:</strong> podés desactivar la Memoria completamente si preferís privacidad total, o activar el modo "No recordar" para conversaciones específicas.`
      },
      {
        title: "Introducción a Cowork: qué lo diferencia del chat",
        body: `Cowork es el modo agente autónomo de Claude. La diferencia fundamental:<br><br>
<strong>Chat normal:</strong> conversación. Vos escribís, Claude responde. Claude no puede tocar tu computadora.<br><br>
<strong>Cowork:</strong> Claude accede a archivos de tu computadora en tiempo real, puede editarlos, crear documentos nuevos, ejecutar código, y trabajar de forma autónoma en tareas largas sin que estés presente.<br><br>
<strong>Requiere:</strong> app de escritorio de Claude (descarga en claude.com/download) y plan de pago.<br><br>
<strong>Casos de uso típicos:</strong> generar reportes automáticos de Excel, reorganizar carpetas de archivos, crear presentaciones desde datos, procesar múltiples documentos en batch.`
      },
      {
        title: "Tu stack personal: la configuración óptima",
        body: `Al terminar este plan, tu configuración de Claude.ai debería verse así:<br><br>
<strong>1-2 Proyectos activos</strong> con instrucciones bien escritas para cada área de trabajo recurrente.<br><br>
<strong>Memoria actualizada</strong> con tu contexto esencial (nombre, organización, preferencias de formato).<br><br>
<strong>Plantillas guardadas</strong> (en Notas o doc de texto) para las 5-8 tareas más frecuentes.<br><br>
<strong>Hábito de iteración:</strong> refinar en el mismo chat antes de empezar uno nuevo.<br><br>
Con esta configuración, cada nuevo chat arranca con todo el contexto necesario y Claude produce outputs útiles desde el primer mensaje.`
      }
    ],
    resources: [
      {
        category: "Proyectos y Memoria",
        items: [
          { icon: "🗂️", name: "Proyectos en Claude.ai — Soporte oficial", desc: "Cómo crear proyectos, agregar instrucciones y organizar chats", url: "https://support.claude.com", time: "20 min" },
          { icon: "🧠", name: "Memoria en Claude.ai — Docs", desc: "Cómo funciona la memoria, qué almacena y cómo editarla", url: "https://support.claude.com", time: "10 min" }
        ]
      },
      {
        category: "Cowork",
        items: [
          { icon: "🤝", name: "Claude Cowork — Intro oficial", desc: "Qué puede hacer Cowork y cómo activarlo desde la app de escritorio", url: "https://claude.ai", time: "20 min" },
          { icon: "💻", name: "Descargar Claude Desktop", desc: "App de escritorio necesaria para Cowork y Claude Code local", url: "https://claude.com/download", time: "5 min" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Práctica central:</strong> crear y probar tu Proyecto de fundación con instrucciones reales.",
      steps: [
        "Abrí Claude.ai, hacé clic en el ícono de Proyectos en la sidebar y creá un nuevo Proyecto. Nombrálo con el nombre de tu fundación.",
        "Escribí las instrucciones del proyecto: quién sos, misión de la fundación, tono de comunicación, público objetivo, y 2 restricciones importantes.",
        "Iniciá un nuevo chat dentro del proyecto y pedile algo sin dar ningún contexto extra. Observá si aplica las instrucciones automáticamente.",
        "Iniciá un segundo chat en el mismo proyecto con una tarea completamente diferente. Verificá que el contexto persiste.",
        "Entrá a Configuración → Memoria. Revisá qué sabe Claude sobre vos. Editá lo que esté mal o agregá información importante.",
        "Opcional: descargá la app de escritorio de Claude y explorá la interfaz de Cowork."
      ]
    },
    tip: "<strong>Las instrucciones de proyecto son inversión, no costo:</strong> escribir buenas instrucciones tarda 15-20 minutos. Pero cada chat dentro de ese proyecto ahorra 3-5 minutos de contexto inicial. Con 100 chats en ese proyecto, el retorno es 300-500 minutos ahorrados. Más importante: la consistencia de las respuestas mejora drásticamente.",
    reviewContext: "Sesión 4 sobre Proyectos, Memoria y Cowork en Claude.ai. Temas: qué son los Proyectos y cómo configurar instrucciones permanentes; cómo escribir instrucciones de proyecto efectivas (qué incluir y qué no); cómo funciona la Memoria y cómo editarla; diferencia fundamental entre Cowork y el chat normal; configuración óptima del stack personal de Claude.ai."
  },

  {
    id: 5,
    phase: { num: 2, label: "FASE 2 · CLAUDE CODE", sessions: "Sesiones 5–9" },
    title: "Instalación y primer día con Claude Code",
    sub: "Setup completo, comandos esenciales, primera sesión real en un proyecto",
    badge: "code",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión tenés Claude Code instalado, funcionando, y habrás completado tu primera tarea real con lenguaje natural dentro de un proyecto.",
    topics: [
      {
        title: "Qué es Claude Code y en qué se diferencia del chat",
        body: `Claude Code es un agente de terminal que tiene acceso directo a los archivos de tu proyecto. Puede leer código, editar archivos, ejecutar comandos, hacer commits a Git, instalar dependencias y navegar por tu repositorio completo.<br><br>
<strong>La diferencia fundamental:</strong> en el chat, Claude te <em>dice</em> cómo hacer algo. En Claude Code, Claude <em>lo hace</em> directamente. No hay copiar y pegar.<br><br>
<strong>Analogía:</strong> es como la diferencia entre llamarle a un desarrollador por teléfono (chat) y tenerlo sentado al lado tuyo trabajando en tu computadora (Claude Code).<br><br>
<strong>Casos de uso donde Claude Code brilla:</strong> refactoring de código existente, implementación de features completas, debugging, escritura de tests, documentación de código, migración de bases de datos.`
      },
      {
        title: "Requisitos: qué necesitás antes de instalar",
        body: `<strong>Obligatorios:</strong><br>
• Node.js versión 18 o superior — descargá desde <a href="https://nodejs.org" target="_blank">nodejs.org</a><br>
• Git instalado y configurado (nombre y email)<br>
• Plan Pro ($20/mes) o superior — Claude Code no funciona con plan gratuito<br><br>
<strong>Verificar que tenés todo:</strong><br>
• <code>node --version</code> → debe mostrar v18.x.x o superior<br>
• <code>git --version</code> → debe mostrar alguna versión<br><br>
<strong>Recomendados:</strong><br>
• Una cuenta de GitHub para trabajar con repositorios remotos<br>
• Un editor de código (VS Code recomendado) para ver los cambios que hace Claude`
      },
      {
        title: "Instalación: un comando, menos de 2 minutos",
        body: `<strong>Paso 1:</strong> abrir Terminal (macOS/Linux) o PowerShell (Windows)<br><br>
<strong>Paso 2:</strong> instalar Claude Code:<br>
<code>npm install -g @anthropic-ai/claude-code</code><br><br>
<strong>Paso 3:</strong> lanzar Claude Code:<br>
<code>claude</code><br><br>
La primera vez pedirá que inicies sesión con tu cuenta de Anthropic. Después de autenticarte, Claude Code está listo.<br><br>
<strong>Verificar instalación:</strong> <code>claude --version</code><br>
<strong>Diagnosticar problemas:</strong> <code>claude doctor</code> dentro de una sesión`
      },
      {
        title: "Comandos esenciales — los que usás todos los días",
        body: `<strong>/help</strong> — ver todos los comandos disponibles<br>
<strong>/clear</strong> — limpiar el contexto, empezar sesión fresca (vital — ver Sesión 7)<br>
<strong>/model</strong> — ver modelo actual<br>
<strong>/model sonnet</strong> o <strong>/model opus</strong> — cambiar modelo<br>
<strong>/doctor</strong> — diagnosticar problemas de instalación o auth<br>
<strong>/init</strong> — analizar tu proyecto y generar CLAUDE.md (Sesión 6)<br>
<strong>Shift+Tab</strong> — activar Plan Mode: Claude planifica antes de actuar<br>
<strong>Escape</strong> — interrumpir una acción en curso<br>
<strong>/exit</strong> — salir de Claude Code<br><br>
<strong>Nota importante:</strong> todos los comandos que empiezan con <code>/</code> son instrucciones internas de Claude Code. El resto es lenguaje natural.`
      },
      {
        title: "El flujo de aprobación: Claude siempre pide permiso",
        body: `Por defecto, Claude Code muestra exactamente qué va a hacer y pide tu aprobación antes de ejecutar cualquier acción.<br><br>
<strong>Qué verás:</strong> una pantalla que lista los archivos que va a crear/editar, los comandos que va a correr, y en qué orden. Con un resumen del impacto esperado.<br><br>
<strong>Opciones de respuesta:</strong><br>
• <code>y</code> o Enter — aprobar y ejecutar<br>
• <code>n</code> — rechazar completamente<br>
• Describir cambios al plan — Claude ajusta antes de ejecutar<br><br>
Este comportamiento se puede configurar para que sea más o menos agresivo pidiendo permiso, según tu nivel de confianza en la tarea.`
      }
    ],
    resources: [
      {
        category: "Instalación oficial",
        items: [
          { icon: "🚀", name: "Getting Started — Claude Code Docs", desc: "Instalación paso a paso, requisitos, primer lanzamiento y comandos básicos", url: "https://docs.anthropic.com/en/docs/claude-code/overview", time: "20 min" },
          { icon: "🌐", name: "Node.js — Descarga oficial", desc: "Instalá Node.js 18+ antes de instalar Claude Code", url: "https://nodejs.org", time: "5 min" }
        ]
      },
      {
        category: "Tutoriales",
        items: [
          { icon: "📺", name: "Tutorial para principiantes 2026 — Dev.to", desc: "De instalación a primer proyecto real. Sin jerga técnica.", url: "https://dev.to/ayyazzafar/claude-code-tutorial-for-beginners-2026-from-installation-to-building-your-first-project-1lma", time: "40 min" },
          { icon: "📋", name: "Guía completa — Builder.io", desc: "Cómo usar Claude Code: workflows, primeros pasos, ejemplos reales", url: "https://www.builder.io/blog/how-to-use-claude-code", time: "30 min" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Práctica central:</strong> instalación completa y primera tarea real con lenguaje natural.",
      steps: [
        "Verificá que tenés Node.js 18+: abrí tu terminal y ejecutá <code>node --version</code>. Si no lo tenés, descargalo de nodejs.org.",
        "Instalá Claude Code: <code>npm install -g @anthropic-ai/claude-code</code>. Esperá que termine (tarda ~1 minuto).",
        "Creá una carpeta de proyecto: <code>mkdir mi-proyecto && cd mi-proyecto</code>",
        "Lanzá Claude Code: <code>claude</code>. Iniciá sesión cuando te lo pida.",
        "En lenguaje natural, escribí: <code>Creame un archivo README.md para un sistema de gestión de donantes de una fundación educativa. Incluí descripción, features principales y cómo usar el sistema.</code>",
        "Revisá el plan que propone Claude antes de aprobar. Aprobá. Verificá el archivo creado.",
        "Usá <code>/help</code> y anotá los 5 comandos que te parecen más útiles para tu trabajo."
      ]
    },
    tip: "<strong>Claude Code lee todo tu proyecto al iniciarse:</strong> cuando lanzás <code>claude</code> en una carpeta, el agente indexa automáticamente los archivos existentes. Si ya tenés código, Claude Code lo entiende y trabaja en contexto, no en el vacío. Cuanto más ordenado esté tu proyecto, mejor contexto tiene Claude para trabajar.",
    reviewContext: "Sesión 5 sobre instalación y primer día con Claude Code. Temas: qué es Claude Code y diferencia fundamental con el chat (dice vs hace); requisitos previos (Node.js 18+, Git, plan Pro); proceso de instalación con npm install -g; comandos esenciales del día 1 (/help, /clear, /model, /doctor, /init, Plan Mode con Shift+Tab); el flujo de aprobación de cambios."
  },

  {
    id: 6,
    phase: null,
    title: "CLAUDE.md y Plan Mode",
    sub: "El cerebro persistente de tu proyecto y cómo Claude planifica antes de actuar",
    badge: "code",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a tener un CLAUDE.md bien configurado en tu proyecto y vas a dominar Plan Mode para revisar cada paso antes de que Claude lo ejecute.",
    topics: [
      {
        title: "CLAUDE.md: el archivo que Claude lee en cada sesión automáticamente",
        body: `CLAUDE.md es un archivo Markdown que Claude Code lee al inicio de cada sesión en tu proyecto. Es el equivalente del brief del Proyecto en Claude.ai, pero para Claude Code.<br><br>
<strong>Por qué importa:</strong> sin CLAUDE.md, Claude Code no sabe nada de tu proyecto hasta que se lo explicás. Con CLAUDE.md bien escrito, Claude sabe exactamente cómo trabajar en tu proyecto desde el primer mensaje, en cada sesión, sin que repitas nada.<br><br>
<strong>Ubicación:</strong> en la raíz de tu proyecto (<code>./CLAUDE.md</code>). Si no existe, Claude simplemente no tiene contexto del proyecto.`
      },
      {
        title: "Qué incluir en CLAUDE.md (y qué definitivamente no)",
        body: `<strong>SÍ incluir:</strong><br>
• Stack tecnológico: lenguajes, frameworks, versiones exactas<br>
• Comandos de desarrollo: cómo correr tests (<code>npm test</code>), build (<code>npm run build</code>), dev server (<code>npm start</code>)<br>
• Convenciones del proyecto: nombres de variables, estructura de carpetas, estilos de código<br>
• Restricciones importantes: "no modificar archivos en /legacy", "siempre usar TypeScript estricto"<br>
• Contexto de negocio mínimo: para qué sirve el proyecto<br><br>
<strong>NO incluir:</strong><br>
• Credenciales o tokens de API (nunca en control de versiones)<br>
• Documentación que ya está en otros archivos del proyecto<br>
• Histórico de decisiones o comentarios sobre el pasado<br>
• Información que Claude puede deducir leyendo el código<br><br>
<strong>Límite ideal:</strong> 150-200 líneas. Más largo no es más útil.`
      },
      {
        title: "Correr /init: generación automática del CLAUDE.md",
        body: `El comando <code>/init</code> analiza todos los archivos de tu proyecto y genera automáticamente un CLAUDE.md con la estructura detectada. Es el mejor punto de partida porque captura lo que Claude observa del proyecto real.<br><br>
<strong>Proceso recomendado después de /init:</strong><br>
1. Leé el CLAUDE.md generado completo<br>
2. Eliminá todo lo que es obvio o redundante (Claude puede deducirlo del código)<br>
3. Clarificá lo ambiguo con lenguaje preciso<br>
4. Agregá las convenciones específicas de tu equipo que Claude no pudo detectar<br>
5. Verificá que los comandos de desarrollo son correctos<br><br>
El objetivo es quedarte con un archivo de 150-200 líneas que contenga <em>solo</em> lo que Claude no puede deducir por sí solo.`
      },
      {
        title: "Plan Mode (Shift+Tab): Claude planifica y vos aprobás",
        body: `Plan Mode hace que Claude presente un plan detallado de lo que va a hacer <em>antes</em> de ejecutar cualquier acción. Ves exactamente:<br><br>
• Qué archivos va a crear, editar o borrar<br>
• Qué comandos va a ejecutar y en qué orden<br>
• Por qué cada paso es necesario<br>
• Cuánto tiempo estima que llevará<br><br>
<strong>Podés:</strong> aprobar el plan completo, rechazarlo, o pedir modificaciones antes de que empiece.<br><br>
<strong>Cuándo activarlo:</strong> cualquier tarea que toque múltiples archivos, que pueda tener consecuencias difíciles de revertir, o donde querés entender el impacto antes de comprometerte. Para tareas simples de un solo archivo, el modo normal es más eficiente.`
      },
      {
        title: "El flujo ideal: Plan → Review → Implement → Test → Commit",
        body: `Para cualquier tarea que no sea trivial, este flujo previene el 90% de los errores comunes:<br><br>
<strong>1. Plan:</strong> activá Plan Mode (Shift+Tab), describí la tarea con contexto<br>
<strong>2. Review:</strong> revisá el plan propuesto. ¿Claude entendió lo que pedís? ¿El alcance es correcto?<br>
<strong>3. Implement:</strong> aprobá la implementación. Claude ejecuta los cambios.<br>
<strong>4. Test:</strong> corrés los tests si los tenés. Revisás los cambios con <code>git diff</code><br>
<strong>5. Commit:</strong> <code>git add . && git commit -m "descripción clara"</code><br><br>
Este flujo parece más lento que simplemente pedir y aprobar todo. En la práctica, es más rápido porque previene tener que deshacer cambios que fueron en la dirección equivocada.`
      }
    ],
    resources: [
      {
        category: "Best Practices",
        items: [
          { icon: "📘", name: "CLAUDE.md best practices — Builder.io", desc: "Qué incluir, qué evitar, cómo estructurarlo para máxima efectividad", url: "https://www.builder.io/blog/how-to-use-claude-code", time: "25 min" },
          { icon: "⭐", name: "claude-code-best-practice — GitHub", desc: "Repositorio colaborativo con ejemplos reales de CLAUDE.md de proyectos reales", url: "https://github.com/shanraisshan/claude-code-best-practice", time: "30 min" },
          { icon: "⚡", name: "50 Tips Claude Code — Builder.io", desc: "Sección específica sobre CLAUDE.md y Plan Mode con ejemplos concretos", url: "https://www.builder.io/blog/claude-code-tips-best-practices", time: "20 min" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Práctica central:</strong> generar, editar y probar CLAUDE.md + practicar Plan Mode en una tarea real.",
      steps: [
        "Dentro de tu proyecto, escribí <code>/init</code> en Claude Code. Esperá que analice y genere el CLAUDE.md.",
        "Leé el CLAUDE.md generado completo. Identificá qué cosas son obviamente deducibles del código y podés eliminar.",
        "Editá el CLAUDE.md: eliminá la redundancia, clarificá las ambigüedades, y agregá las convenciones que Claude no detectó.",
        "Verificá que el archivo quede en menos de 200 líneas con información densa y útil.",
        "Activá Plan Mode con Shift+Tab y pedile a Claude que diseñe un sistema de registro de contactos para una fundación. Revisá el plan propuesto en detalle.",
        "Modificá el plan: pedile que agregue validación de emails y que separe contactos en categorías (donantes, voluntarios, socios). Aprobá la versión final."
      ]
    },
    tip: "<strong>La regla de oro del CLAUDE.md:</strong> si para explicar algo en CLAUDE.md necesitás más de 2 oraciones, probablemente ese conocimiento debería estar en el código mismo (comentarios, docstrings, tests) en lugar de en CLAUDE.md. CLAUDE.md es para el contexto de trabajo, no para documentación técnica.",
    reviewContext: "Sesión 6 sobre CLAUDE.md y Plan Mode en Claude Code. Temas: qué es CLAUDE.md y por qué es fundamental (el brief del proyecto); qué incluir y qué no (límite de 200 líneas); cómo usar /init para generación automática y cómo editarlo; Plan Mode con Shift+Tab — qué muestra y cuándo activarlo; flujo completo Plan→Review→Implement→Test→Commit y por qué previene errores."
  },

  {
    id: 7,
    phase: null,
    title: "Contexto, modelos y gestión de sesiones",
    sub: "200k tokens, Sonnet 80% / Opus 20%, /clear estratégico",
    badge: "code",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a gestionar el contexto como un profesional: cuándo limpiar la sesión, cuándo cambiar modelos, y cómo evitar la degradación de sesiones largas.",
    topics: [
      {
        title: "La ventana de contexto: qué es y por qué importa",
        body: `Claude Code puede "recordar" hasta 200,000 tokens por sesión. Para que tengas una referencia: eso equivale a aproximadamente 150,000 palabras, o el contenido de un libro completo de 500 páginas.<br><br>
<strong>Qué consume el contexto:</strong> toda la conversación de la sesión, el código que Claude leyó, los archivos que analizó, y las respuestas que dio.<br><br>
<strong>Qué pasa cuando se llena:</strong> Claude empieza a "olvidar" las partes más antiguas de la sesión. Esto causa respuestas inconsistentes: Claude puede ignorar instrucciones que diste al principio o repetir trabajo ya hecho.<br><br>
<strong>Señal de alerta:</strong> si Claude empieza a hacer cosas que ya corregiste o parece no recordar decisiones previas de la sesión, es momento de usar <code>/compact</code> o <code>/clear</code>.`
      },
      {
        title: "Regla práctica: Sonnet para el 80%, Opus para el 20%",
        body: `<strong>Sonnet maneja perfectamente (usa Sonnet):</strong><br>
• Refactoring de funciones individuales<br>
• Debugging de errores con causa obvia<br>
• Escritura de tests unitarios<br>
• Documentación de código<br>
• Tareas de un solo archivo<br>
• Cambios menores y ajustes<br><br>
<strong>Vale el costo extra de Opus:</strong><br>
• Diseño de arquitectura de sistema completa<br>
• Refactoring de múltiples archivos con dependencias complejas<br>
• Debugging de bugs difíciles sin causa obvia<br>
• Decisiones de diseño con muchas variables y trade-offs<br>
• Implementaciones que tocan el core del sistema<br><br>
<strong>Si dudás:</strong> empezá con Sonnet. Si la respuesta no llega a la profundidad que necesitás, cambiá a Opus con <code>/model opus</code>.`
      },
      {
        title: "/clear: cuándo y por qué usar sesión limpia",
        body: `<code>/clear</code> borra todo el historial de la sesión actual. Claude arranca sin ningún contexto previo de la conversación (pero sí lee el CLAUDE.md del proyecto).<br><br>
<strong>Cuándo usar /clear:</strong><br>
• Al terminar una tarea y empezar una completamente diferente<br>
• Al volver al proyecto después de un día o más<br>
• Cuando las respuestas se vuelven inconsistentes<br>
• Cuando notás que Claude está siendo influenciado por contexto irrelevante de antes en la sesión<br><br>
<strong>La regla de oro:</strong> <em>una tarea, una sesión limpia</em>. Mucha gente piensa que el contexto acumulado es una ventaja. En realidad, después de cierto punto interfiere. Disciplínate con /clear.`
      },
      {
        title: "/compact: comprimir sin perder el hilo",
        body: `<code>/compact</code> hace que Claude resuma el historial de la sesión a sus puntos esenciales, liberando espacio de contexto sin perder el progreso de la tarea en curso.<br><br>
<strong>Diferencia con /clear:</strong><br>
• <code>/clear</code>: borra todo. Sesión completamente limpia. Para cambio de tarea.<br>
• <code>/compact</code>: resume y preserva lo importante. Para continuar la misma tarea sin perder contexto.<br><br>
<strong>Cuándo usar /compact:</strong> lleváis tiempo en la misma tarea, la sesión lleva 1+ hora activa, o notás que el contexto se está llenando pero no querés perder el hilo de lo que estaban construyendo.<br><br>
Claude decide qué comprimir y qué preservar basándose en la relevancia para la tarea actual.`
      },
      {
        title: "/model: cambiar modelos en cualquier punto de la sesión",
        body: `Podés cambiar de modelo en cualquier momento durante una sesión con <code>/model sonnet</code> o <code>/model opus</code>.<br><br>
<strong>El historial se mantiene:</strong> el nuevo modelo lee toda la conversación previa y responde desde sus propias capacidades. No se pierde nada.<br><br>
<strong>Estrategia de modelo switching:</strong><br>
1. Iniciá con Sonnet para explorar y planificar (más rápido)<br>
2. Cambiá a Opus para la implementación más compleja o decisión crítica<br>
3. Volvé a Sonnet para las tareas de ajuste, documentación y cleanup<br><br>
Esta estrategia combina lo mejor de ambos modelos: velocidad de exploración con profundidad cuando importa.`
      }
    ],
    resources: [
      {
        category: "Gestión avanzada",
        items: [
          { icon: "💡", name: "50 Tips — Sesiones y contexto — Builder.io", desc: "Las mejores prácticas para /clear, /compact y gestión de contexto de expertos", url: "https://www.builder.io/blog/claude-code-tips-best-practices", time: "35 min" },
          { icon: "🔧", name: "Guía completa para principiantes — NxCode", desc: "Sección detallada sobre gestión de contexto y estrategia de modelos", url: "https://www.nxcode.io/resources/news/claude-code-tutorial-beginners-guide-2026", time: "25 min" },
          { icon: "📊", name: "Models overview — Anthropic Docs", desc: "Comparativa técnica detallada de capacidades Sonnet vs Opus", url: "https://docs.anthropic.com/en/docs/about-claude/models/overview", time: "10 min" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Práctica central:</strong> experimentar con /clear, /compact y model switching para internalizar cuándo usar cada uno.",
      steps: [
        "Iniciá Claude Code con Sonnet. Hacé 3 tareas simples seguidas (documentar una función, escribir un test, refactorear un método). Observá la velocidad.",
        "Usá <code>/model opus</code> y pedile que diseñe la arquitectura completa de un sistema pequeño (puede ser ficticio). Observá la diferencia en profundidad y detalle.",
        "Volvé a Sonnet con <code>/model sonnet</code> y pedile que implemente uno de los módulos del diseño de Opus. La sesión sigue sin perder el contexto.",
        "Usá <code>/clear</code>. Verificá que el contexto quedó completamente limpio escribiendo algo que referencie la sesión anterior — Claude no debería saber de qué hablás.",
        "Hacé una sesión activa de 20+ mensajes sobre un tema, luego usá <code>/compact</code>. Leé el resumen que generó y verificá que preservó los puntos importantes."
      ]
    },
    tip: "<strong>La mayor pérdida de tiempo con Claude Code:</strong> sesiones interminables que degradan la calidad de las respuestas. Después de ~2 horas en la misma sesión o ~30+ mensajes sobre tareas distintas, la calidad baja notablemente. El /clear no es rendirse — es reiniciar con ventaja porque CLAUDE.md mantiene el contexto del proyecto.",
    reviewContext: "Sesión 7 sobre gestión de contexto y modelos en Claude Code. Temas: ventana de contexto de 200k tokens y qué la consume; regla Sonnet 80% / Opus 20% con casos concretos de cuándo usar cada uno; /clear — cuándo usarlo y la regla 'una tarea, una sesión'; /compact para comprimir sin perder el hilo; /model para cambiar modelos mid-session y estrategia de model switching."
  },

  {
    id: 8,
    phase: null,
    title: "MCP Servers: conectar Claude al mundo real",
    sub: "GitHub, bases de datos, Playwright, Slack — el estándar abierto que lo cambia todo",
    badge: "code",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a entender qué es MCP, por qué es un cambio de paradigma, y vas a tener al menos un servidor MCP configurado y funcionando.",
    topics: [
      {
        title: "Qué es MCP y por qué es el cambio de paradigma de 2025",
        body: `Model Context Protocol (MCP) es el estándar abierto de Anthropic que permite a Claude Code conectarse con cualquier herramienta o servicio externo.<br><br>
<strong>Sin MCP:</strong> Claude Code solo puede trabajar con los archivos de tu proyecto local. Su mundo termina en los límites de tu carpeta.<br><br>
<strong>Con MCP:</strong> Claude puede consultar tu base de datos en tiempo real, leer y crear issues en GitHub, enviar mensajes por Slack, controlar un navegador web, consultar cualquier API externa, leer emails, y conectarse con prácticamente cualquier herramienta que tenga un MCP server.<br><br>
<strong>Por qué importa:</strong> MCP es lo que convierte a Claude Code de un asistente de código a un automatizador real que puede trabajar en tu ecosistema completo de herramientas.`
      },
      {
        title: "Los MCP servers más importantes en 2026",
        body: `<strong>GitHub MCP:</strong> leer y crear issues, revisar PRs, ver commits, gestionar branches — todo desde Claude.<br><br>
<strong>PostgreSQL / SQLite MCP:</strong> consultar y modificar bases de datos con lenguaje natural. "Dame los donantes que no renovaron en 2025" ejecuta el SQL sin que lo escribas vos.<br><br>
<strong>Playwright MCP:</strong> controla un navegador. Testing end-to-end automatizado, web scraping, capturar screenshots de producción cuando hay un bug.<br><br>
<strong>Slack MCP:</strong> enviar mensajes, leer canales, crear recordatorios directamente desde Claude.<br><br>
<strong>Filesystem MCP:</strong> acceso avanzado al sistema de archivos local (ya incluido en Claude Code).<br><br>
<strong>Memory MCP:</strong> persistencia de datos entre sesiones sin depender de CLAUDE.md.`
      },
      {
        title: "Cómo instalar un MCP server: paso a paso",
        body: `Los MCP servers se configuran en el archivo de configuración de Claude Code.<br><br>
<strong>Ubicación del archivo:</strong><br>
• macOS/Linux: <code>~/.claude/settings.json</code><br>
• Windows: <code>%APPDATA%\\Claude\\settings.json</code><br><br>
<strong>Estructura básica:</strong><br>
<code>{ "mcpServers": { "filesystem": { "command": "npx", "args": ["-y", "@modelcontextprotocol/server-filesystem", "/tu/ruta"] } } }</code><br><br>
<strong>Proceso:</strong> editás el JSON, agregás la entrada del servidor, guardás, reiniciás Claude Code. El servidor queda disponible como herramienta en todas las sesiones.<br><br>
Referencia completa: <a href="https://docs.anthropic.com/en/docs/claude-code/mcp" target="_blank">docs.anthropic.com/en/docs/claude-code/mcp</a>`
      },
      {
        title: "/install-github-app: code review automático de PRs",
        body: `Claude Code incluye integración nativa con GitHub para code review automático. Con <code>/install-github-app</code>:<br><br>
1. Claude instala una GitHub App en tu repositorio<br>
2. Cada vez que alguien abre un Pull Request, Claude lo revisa automáticamente<br>
3. Los comentarios aparecen en el PR como si fueran un reviewer humano<br>
4. Podés configurar exactamente qué analiza y qué reporta<br><br>
<strong>Por qué es valioso:</strong> revisión consistente, 24/7, sin que ningún desarrollador del equipo tenga que hacer el primer pass. Claude detecta bugs, vulnerabilidades y problemas de lógica antes de que lleguen a revisión humana.`
      },
      {
        title: "Personalizar el review con claude-code-review.yml",
        body: `El comportamiento de los reviews automáticos se controla con el archivo <code>.claude/claude-code-review.yml</code> en tu repositorio.<br><br>
<strong>Qué podés configurar:</strong><br>
• Qué tipos de problemas reportar: bugs, seguridad, performance, complejidad<br>
• Qué archivos o carpetas ignorar (/tests, /docs, /legacy)<br>
• El tono de los comentarios (formal, directo, con sugerencias)<br>
• Si debe bloquear el merge cuando encuentra issues críticos<br>
• Umbral de severidad mínimo para comentar<br><br>
<strong>Configuración recomendada para empezar:</strong> solo bugs potenciales y vulnerabilidades de seguridad, sin comentarios de estilo. Menos ruido = más foco en lo que realmente importa.`
      }
    ],
    resources: [
      {
        category: "MCP — Documentación oficial",
        items: [
          { icon: "🔌", name: "MCP Servers — Documentación oficial", desc: "Lista completa de servidores MCP, instalación y configuración detallada", url: "https://docs.anthropic.com/en/docs/claude-code/mcp", time: "30 min" },
          { icon: "🐙", name: "GitHub Actions Integration — Docs", desc: "/install-github-app y configuración de reviews automáticos", url: "https://docs.anthropic.com/en/docs/claude-code/github-actions", time: "20 min" }
        ]
      },
      {
        category: "Comunidad",
        items: [
          { icon: "⭐", name: "50 Tips — Sección MCP — Builder.io", desc: "Los MCP más útiles y cómo configurarlos correctamente", url: "https://www.builder.io/blog/claude-code-tips-best-practices", time: "20 min" },
          { icon: "🗂️", name: "MCP Registry — GitHub", desc: "Directorio de todos los MCP servers disponibles en la comunidad", url: "https://github.com/modelcontextprotocol/servers", time: "15 min" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Práctica central:</strong> configurar el primer MCP server y explorar su uso desde Claude Code.",
      steps: [
        "Leé la documentación de MCP en docs.anthropic.com para entender la estructura del archivo de configuración.",
        "Encontrá tu archivo <code>settings.json</code> (usa <code>/doctor</code> en Claude Code para ver la ubicación exacta).",
        "Agregá el servidor Filesystem MCP con una ruta a tu carpeta de documentos o proyecto. Guardá y reiniciá Claude Code.",
        "Verificá que el MCP está activo: pedile a Claude que liste los archivos en la carpeta que configuraste.",
        "Si tenés cuenta de GitHub: corré <code>/install-github-app</code> y seguí los pasos para conectar tu repositorio.",
        "Creá el archivo <code>.claude/claude-code-review.yml</code> con configuración básica: solo bugs y vulnerabilidades de seguridad."
      ]
    },
    tip: "<strong>MCP es exponencial, no lineal:</strong> cada servidor MCP que conectás no suma posibilidades, las multiplica, porque Claude puede combinarlos. GitHub MCP + PostgreSQL MCP = Claude puede leer un issue, consultar datos relacionados en la BD, y proponer código de fix en un solo flujo. Empezá con uno, dominalo, después sumá más.",
    reviewContext: "Sesión 8 sobre MCP Servers en Claude Code. Temas: qué es Model Context Protocol y por qué es un cambio de paradigma; los MCP más importantes en 2026 (GitHub, PostgreSQL, Playwright, Slack, Filesystem, Memory); cómo instalar y configurar un MCP server en settings.json; /install-github-app para code review automático de pull requests; personalización con claude-code-review.yml."
  },

  {
    id: 9,
    phase: null,
    title: "Subagentes, Hooks y Slash Commands propios",
    sub: "Automatización avanzada, paralelismo y flujos sin intervención",
    badge: "code",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a poder crear tus propios comandos slash, configurar hooks para automatizar tareas repetitivas, y entender cómo Claude usa subagentes para paralelismo.",
    topics: [
      {
        title: "Subagentes: cómo Claude divide trabajo complejo en paralelo",
        body: `Para tareas grandes, Claude Code puede lanzar subagentes — instancias paralelas e independientes de Claude que trabajan en partes aisladas del problema simultáneamente.<br><br>
<strong>Cómo funciona:</strong> el agente principal divide la tarea, asigna cada parte a un subagente con su propio contexto limpio, los subagentes trabajan en paralelo, y el agente principal integra los resultados.<br><br>
<strong>Ejemplo práctico:</strong> "analiza los tres módulos de este sistema y dame un informe de problemas de cada uno" puede lanzar 3 subagentes en paralelo — resultado 3x más rápido.<br><br>
<strong>Esto sucede automáticamente</strong> cuando Claude determina que es eficiente. No necesitás configurarlo manualmente para la mayoría de los casos.`
      },
      {
        title: "Hooks: automatizar acciones antes y después de cada cambio",
        body: `Los hooks son comandos que Claude Code ejecuta automáticamente antes o después de ciertas acciones, sin que vos intervengas.<br><br>
<strong>Pre-tool hooks:</strong> se ejecutan antes de que Claude edite un archivo. Usos: crear backup automático, verificar que no hay cambios sin commitear.<br><br>
<strong>Post-tool hooks:</strong> se ejecutan después de un cambio. Usos: correr el linter, ejecutar tests, formatear código, enviar notificación.<br><br>
<strong>Se configuran en <code>settings.json</code>.</strong><br><br>
<strong>El momento de magia:</strong> Claude edita un archivo → el hook corre los tests automáticamente → Claude ve si los tests pasan → si fallan, Claude los corrige → ciclo de "build-test-fix" completamente autónomo.`
      },
      {
        title: "Slash Commands propios: crear /review, /check, /migrate",
        body: `Podés crear comandos slash personalizados que combinan instrucciones de prompt con acciones específicas de tu proyecto.<br><br>
<strong>Cómo crearlos:</strong> archivos Markdown en <code>.claude/commands/</code>. El nombre del archivo es el nombre del comando.<br><br>
<strong>Ejemplo — crear /review:</strong><br>
Archivo: <code>.claude/commands/review.md</code><br>
Contenido: instrucciones detalladas de code review — qué buscar, cómo reportar, qué priorizar.<br><br>
Ahora <code>/review</code> está disponible en cualquier sesión del proyecto y aplica exactamente las instrucciones que escribiste.<br><br>
<strong>Comandos útiles para tener:</strong> <code>/review</code> (code review), <code>/test</code> (escribir tests para el código actual), <code>/docs</code> (documentar funciones sin documentar), <code>/migrate</code> (migración de BD).`
      },
      {
        title: "Agent Teams: múltiples instancias trabajando en paralelo",
        body: `Para proyectos grandes podés lanzar múltiples terminales con Claude Code ejecutándose simultáneamente, cada una en una parte diferente del problema.<br><br>
<strong>Cómo funciona:</strong> cada instancia es independiente. No comparten contexto de conversación directamente, pero sí leen los archivos del proyecto que las otras modifican. Los cambios de una instancia son visibles para las otras a través del sistema de archivos.<br><br>
<strong>Estrategia efectiva:</strong> instancia 1 implementa el backend (API), instancia 2 implementa el frontend (UI). Coordinás los contratos de API a través de los archivos del proyecto.<br><br>
<strong>Cuándo tiene sentido:</strong> proyectos con partes claramente separadas, tareas que no tienen dependencias fuertes entre sí, cuando querés maximizar velocidad de implementación.`
      },
      {
        title: "/loop, /schedule y GitHub Actions: automatización sin presencia",
        body: `<strong>/loop:</strong> hace que Claude repita una tarea cíclicamente hasta que se cumpla una condición. Ejemplo: <code>/loop correr los tests y corregir los que fallen hasta que todos pasen</code>. Claude trabaja autónomamente hasta lograr el objetivo.<br><br>
<strong>GitHub Actions Integration:</strong> con la configuración adecuada, Claude Code puede ejecutarse automáticamente en eventos de repositorio sin que estés presente:<br>
• Nuevo PR → Claude revisa automáticamente<br>
• Push a rama → Claude corre tests y reporta<br>
• Issue creado → Claude propone solución como PR<br><br>
Esto convierte a Claude en un CI/CD colaborador, no solo un asistente manual.`
      }
    ],
    resources: [
      {
        category: "Automatización",
        items: [
          { icon: "⚡", name: "Hooks y automatización — Builder.io", desc: "Configuración de hooks pre/post-tool con ejemplos concretos paso a paso", url: "https://www.builder.io/blog/claude-code-tips-best-practices", time: "25 min" },
          { icon: "🔄", name: "Custom Slash Commands — Builder.io", desc: "Cómo crear tus propios /commands con ejemplos de los más útiles", url: "https://www.builder.io/blog/how-to-use-claude-code", time: "20 min" }
        ]
      },
      {
        category: "Avanzado",
        items: [
          { icon: "🤖", name: "Subagents en Claude Code — Docs", desc: "Cómo Claude usa subagentes y configuración de comportamiento", url: "https://docs.anthropic.com/en/docs/claude-code/overview", time: "25 min" },
          { icon: "🚀", name: "GitHub Actions Integration — Docs", desc: "Ejecutar Claude Code automáticamente en eventos del repositorio", url: "https://docs.anthropic.com/en/docs/claude-code/github-actions", time: "20 min" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Práctica central:</strong> crear tu primer slash command personalizado y configurar un hook funcional.",
      steps: [
        "Creá la carpeta <code>.claude/commands/</code> en la raíz de tu proyecto.",
        "Creá el archivo <code>.claude/commands/review.md</code> con instrucciones detalladas: revisá código en busca de bugs potenciales y problemas de seguridad. Sé específico con las líneas. No reportes style issues.",
        "Iniciá Claude Code y probá tu nuevo comando <code>/review</code>. Ajustá las instrucciones hasta que el output sea exactamente lo que necesitás.",
        "Creá un segundo comando: <code>/test</code> — instrucciones para escribir tests unitarios para el código actual.",
        "Configurá un post-tool hook en <code>settings.json</code> que corra un linter o formatter después de cada edición de archivo.",
        "Probá lanzar dos terminales con Claude Code en el mismo proyecto. Asigná una tarea diferente a cada una y observá la independencia de contexto."
      ]
    },
    tip: "<strong>Los slash commands son la inversión de mayor retorno en Claude Code:</strong> tardás 20-30 minutos en escribir buenas instrucciones para un /review o /test. Luego lo usás en cada tarea relevante durante meses. Las instrucciones que escribís son conocimiento destilado de qué querés ver — con el tiempo se convierten en el estándar de calidad de tu proyecto.",
    reviewContext: "Sesión 9 sobre subagentes, hooks y slash commands en Claude Code. Temas: cómo funcionan los subagentes para paralelismo automático; hooks pre/post-tool para automatización determinística; crear slash commands personalizados en .claude/commands/ con archivos Markdown; Agent Teams con múltiples instancias en paralelo; /loop para tareas cíclicas autónomas; integración con GitHub Actions."
  },

  {
    id: 10,
    phase: { num: 3, label: "FASE 3 · INTEGRACIÓN TOTAL", sessions: "Sesión 10" },
    title: "Sistema completo: Claude.ai + Claude Code unidos",
    sub: "Remote control, proyecto de punta a punta, stack personal definitivo",
    badge: "ai",
    duration: "2h + 15 min",
    objetivo: "<strong>Objetivo:</strong> Al terminar esta sesión vas a tener un proyecto real completo construido con la combinación de Claude.ai y Claude Code, y tu stack personal configurado y listo para el trabajo diario.",
    topics: [
      {
        title: "Remote Control: trabajar desde el teléfono",
        body: `Claude Code incluye la capacidad de ser controlado remotamente desde Claude.ai en el móvil. Esto significa que podés enviar instrucciones desde tu teléfono y se ejecutan en tu computadora.<br><br>
<strong>Cómo funciona:</strong> configurás una sesión en tu computadora con el modo de escucha activado. Desde la app de Claude en el teléfono, conectás al servidor local. Los mensajes que enviás desde el móvil se ejecutan en tu terminal de escritorio.<br><br>
<strong>Casos de uso prácticos:</strong><br>
• Aprobar cambios mientras estás fuera de la oficina<br>
• Encolar tareas largas para que Claude trabaje mientras viajás<br>
• Revisar el progreso de implementaciones sin abrir la computadora<br>
• Lanzar deployments desde cualquier lugar<br><br>
Documentación en <a href="https://www.builder.io/blog/claude-code-tips-best-practices" target="_blank">Builder.io — Remote Control</a>`
      },
      {
        title: "El flujo integrado: diseñar en Claude.ai, implementar en Claude Code",
        body: `El workflow más poderoso que existe hoy para development asistido por IA:<br><br>
<strong>Fase de diseño (Claude.ai — chat):</strong><br>
• Explorar arquitectura de sistema conversacionalmente<br>
• Definir los modelos de datos y relaciones<br>
• Pensar en los casos de uso y edge cases<br>
• Resolver dudas conceptuales antes de escribir código<br>
• Producir un spec detallado en un Artifact<br><br>
<strong>Fase de implementación (Claude Code):</strong><br>
• Pasarle el spec a Claude Code como contexto inicial<br>
• Plan Mode para revisar el plan de implementación<br>
• CLAUDE.md con el contexto del proyecto<br>
• Hooks para automatización de tests<br>
• Commits incrementales con mensajes descriptivos<br><br>
<strong>Ventaja clave:</strong> Claude.ai es mejor para conversación exploratoria. Claude Code es mejor para ejecución concreta. Usarlos juntos es exponencialmente más poderoso que cualquiera de los dos solos.`
      },
      {
        title: "Tu stack personal definitivo",
        body: `Al terminar este plan, tu configuración óptima debería ser:<br><br>
<strong>Claude.ai:</strong><br>
• 1-2 Proyectos activos con instrucciones bien escritas<br>
• Memoria actualizada con tu contexto esencial<br>
• Plantillas guardadas para las 5-8 tareas más frecuentes<br><br>
<strong>Claude Code:</strong><br>
• CLAUDE.md en cada repositorio activo (150-200 líneas, denso y útil)<br>
• 3-5 slash commands personalizados para tareas recurrentes<br>
• Hooks configurados: al menos lint/format post-edit<br>
• 1-2 MCP servers conectados según tu caso de uso<br>
• GitHub App instalada si trabajás con PRs<br><br>
<strong>Hábitos de trabajo:</strong><br>
• Una tarea = una sesión limpia (/clear entre tareas)<br>
• Plan Mode para cualquier tarea que toque múltiples archivos<br>
• Sonnet por defecto, Opus para decisiones complejas`
      },
      {
        title: "Proyecto integrado de punta a punta",
        body: `La mejor forma de consolidar todo lo aprendido es construir algo real usando el workflow completo.<br><br>
<strong>Propuesta para tu fundación:</strong> un dashboard simple de gestión de donantes.<br><br>
<strong>En Claude.ai:</strong> diseñar el modelo de datos (qué campos necesita un donante), los flujos principales (alta, renovación, reporte), y la estructura de componentes. Producir un Artifact con el spec técnico.<br><br>
<strong>En Claude Code:</strong><br>
• Configurar CLAUDE.md con el spec del proyecto<br>
• Plan Mode para el plan de implementación<br>
• Implementar con hooks de lint automático<br>
• Slash command /validate para verificar datos<br>
• Commits incrementales con mensajes descriptivos<br><br>
Al final: algo funcional + dominio del workflow completo.`
      },
      {
        title: "Cómo mantenerse actualizado: comunidad y changelog",
        body: `Claude Code y Claude.ai evolucionan muy rápido — features significativos cada pocas semanas.<br><br>
<strong>Las mejores fuentes en orden de señal/ruido:</strong><br><br>
<strong>1. r/ClaudeCode y r/ClaudeAI (Reddit):</strong> la comunidad descubre y comparte técnicas antes que cualquier tutorial oficial. 10-15 minutos por semana.<br><br>
<strong>2. anthropic.com/news:</strong> anuncios oficiales de nuevos modelos, features y cambios importantes.<br><br>
<strong>3. github.com/shanraisshan/claude-code-best-practice:</strong> se actualiza con cada release importante. Best practices consolidadas de la comunidad.<br><br>
<strong>4. docs.anthropic.com:</strong> cuando algo cambió y necesitás la referencia precisa.<br><br>
<strong>Tu rutina semanal:</strong> 15 minutos leyendo el top posts de la semana en r/ClaudeCode te mantiene al día sin overload.`
      }
    ],
    resources: [
      {
        category: "Workflow integrado",
        items: [
          { icon: "📱", name: "Remote Control — Builder.io", desc: "Configuración y uso de Claude Code desde el teléfono móvil", url: "https://www.builder.io/blog/claude-code-tips-best-practices", time: "15 min" },
          { icon: "🌟", name: "claude-code-best-practice — GitHub", desc: "Repositorio actualizado con las últimas técnicas de la comunidad", url: "https://github.com/shanraisshan/claude-code-best-practice", time: "20 min" }
        ]
      },
      {
        category: "Comunidad — mantenerse al día",
        items: [
          { icon: "💬", name: "r/ClaudeAI — Comunidad principal", desc: "Tips, comparativas, workflows y preguntas. El más activo.", url: "https://www.reddit.com/r/ClaudeAI", time: "15 min/sem" },
          { icon: "⌨️", name: "r/ClaudeCode — Comunidad específica", desc: "Configs, MCPs, bugs, tips específicos de Claude Code", url: "https://www.reddit.com/r/ClaudeCode", time: "15 min/sem" },
          { icon: "📡", name: "Anthropic News — Anuncios oficiales", desc: "Nuevos modelos, features y cambios de plataforma", url: "https://www.anthropic.com/news", time: "5 min/sem" },
          { icon: "📘", name: "Changelog oficial — Docs", desc: "Referencia técnica de cambios cuando necesitás precisión", url: "https://docs.anthropic.com", time: "según necesidad" }
        ]
      }
    ],
    activity: {
      intro: "<strong>Proyecto final:</strong> construir algo real para tu fundación usando el workflow integrado completo. Esta es la sesión de integración total.",
      steps: [
        "En Claude.ai (dentro de tu Proyecto de fundación): pedile que diseñe un sistema simple de gestión de donantes — modelo de datos, flujos principales, estructura de carpetas. Producí un Artifact con el spec.",
        "En Claude Code: creá un nuevo repositorio y configurá CLAUDE.md con el spec generado en Claude.ai.",
        "Activá Plan Mode y pedile a Claude que implemente el modelo de datos del spec. Revisá el plan antes de aprobar.",
        "Creá un slash command <code>/validate-donor</code> con instrucciones específicas para validar datos de donantes.",
        "Configurá un hook que corra automáticamente después de cada cambio. Hacé al menos 3 commits incrementales con mensajes descriptivos.",
        "Opcional: configurá Remote Control y enviá una instrucción desde tu teléfono para que se ejecute en tu computadora.",
        "Subí el repositorio a GitHub. Si instalaste la GitHub App en la sesión anterior, creá un PR y observá el review automático."
      ]
    },
    tip: "<strong>El conocimiento sin práctica decae rápido:</strong> la mejor forma de consolidar lo aprendido en este plan es usarlo en un proyecto real en los próximos 7 días. Las técnicas que no usás en la primera semana se olvidan. Comprometete con al menos un proyecto real — por pequeño que sea — antes de que pasen 7 días.",
    reviewContext: "Sesión 10 — sesión final del plan de 20 horas. Temas: Remote Control para trabajar desde el móvil; el flujo integrado Claude.ai (diseño) + Claude Code (implementación); el stack personal definitivo configurado — proyectos, CLAUDE.md, slash commands, hooks, MCPs, plantillas; cómo mantenerse actualizado con la comunidad y el changelog. Preguntas de repaso que cubran los conceptos más importantes del plan completo."
  }
];

const QUICK_LINKS = [
  { icon: "🤖", name: "Modelos: Haiku, Sonnet, Opus", desc: "Comparativa oficial de capacidades", url: "https://docs.anthropic.com/en/docs/about-claude/models/overview" },
  { icon: "✍️", name: "Prompt Engineering", desc: "Guía oficial de Anthropic", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview" },
  { icon: "💻", name: "Claude Code — Docs", desc: "Getting started oficial", url: "https://docs.anthropic.com/en/docs/claude-code/overview" },
  { icon: "🔌", name: "MCP Servers", desc: "Conectar herramientas externas", url: "https://docs.anthropic.com/en/docs/claude-code/mcp" },
  { icon: "🐙", name: "GitHub Actions", desc: "Code review automático con Claude", url: "https://docs.anthropic.com/en/docs/claude-code/github-actions" },
  { icon: "🎓", name: "Anthropic Academy", desc: "Cursos gratuitos oficiales", url: "https://academy.anthropic.com" },
  { icon: "📖", name: "Claude Code — Builder.io", desc: "Tutorial completo y actualizado", url: "https://www.builder.io/blog/how-to-use-claude-code" },
  { icon: "⭐", name: "50 Tips & Best Practices", desc: "Lo mejor condensado de Builder.io", url: "https://www.builder.io/blog/claude-code-tips-best-practices" },
  { icon: "🌟", name: "GitHub — Best Practices", desc: "Repositorio colaborativo actualizado", url: "https://github.com/shanraisshan/claude-code-best-practice" },
  { icon: "🏛️", name: "Claude for Nonprofits", desc: "75% descuento para fundaciones", url: "https://claude.ai/solutions/nonprofits" },
  { icon: "💬", name: "r/ClaudeAI", desc: "Comunidad principal — tips y workflows", url: "https://www.reddit.com/r/ClaudeAI" },
  { icon: "⌨️", name: "r/ClaudeCode", desc: "Comunidad Claude Code", url: "https://www.reddit.com/r/ClaudeCode" },
  { icon: "🌐", name: "Node.js — Descarga", desc: "Requisito para Claude Code", url: "https://nodejs.org" },
  { icon: "⚙️", name: "Anthropic Console", desc: "API keys y configuración", url: "https://console.anthropic.com" },
  { icon: "📡", name: "Anthropic News", desc: "Anuncios oficiales de features", url: "https://www.anthropic.com/news" },
  { icon: "🆘", name: "Soporte Claude.ai", desc: "Ayuda oficial y FAQ", url: "https://support.claude.com" }
];
