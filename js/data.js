/* =========================================================
   Contenido del portafolio. Edita aquí; no hace falta tocar
   HTML ni CSS para agregar o cambiar proyectos.
   ========================================================= */

// TODO: reemplaza estos enlaces por los tuyos.
window.CONFIG = {
  nombre: 'Luis Lara',
  email: 'luiscarlos03042012@gmail.com',
  linkedin: 'https://www.linkedin.com/in/luis-carlos-lara-ni%C3%B1o-502a01175/',
  // Proyecto 8 (público)
  colabUrl: 'https://colab.research.google.com/drive/TU_NOTEBOOK',
  mailSubject: 'Contacto desde tu portafolio',
  mailBody: 'Hola Luis,\n\nVi tu portafolio y me gustaría conversar sobre:\n\n- \n\nSaludos,\n'
};

window.CATEGORIAS = {
  analitica: 'Analítica',
  ingenieria: 'Ingeniería de datos',
  ciencia: 'Ciencia de datos',
  ia: 'IA'
};

/* Diagrama de arquitectura: columnas (izquierda → derecha).
   k = tipo de nodo: src (fuente), proc (proceso), store (almacenamiento),
   out (salida/consumo), sec (seguridad/soporte). */
window.PROYECTOS = [
  {
    id: 'observabilidad-portales',
    num: '01',
    titulo: 'Observabilidad del cliente en la migración de portales',
    cats: ['analitica'],
    resumen: 'Tableros y funnel de atribución para entender cómo migran los clientes del portal anterior al nuevo, y por qué algunos regresan.',
    tags: ['Power BI', 'DAX', 'SQL', 'Funnel', 'Storytelling'],
    mini: 'funnel',
    confidencial: true,
    problema: 'La organización lanzó un portal transaccional nuevo, pero no tenía una vista única de cómo los clientes lo estaban adoptando: cuántos ingresaban con éxito, cuántos fallaban al iniciar sesión, qué módulos usaban y, sobre todo, cuántos volvían al portal anterior.',
    contexto: 'Una AFP líder en Colombia con millones de afiliados, dos portales conviviendo durante la migración y varias campañas de comunicación (migración, certificados, B2Link) empujando tráfico al portal nuevo sin una medición clara de su efecto.',
    solucion: [
      'Modelo de datos con eventos de autenticación y navegación unificados por cliente y portal.',
      'Tableros de inicios de sesión exitosos/fallidos, usuarios por portal y eventos por módulo.',
      'Segmentos de comportamiento: usuarios que regresan al portal anterior y usuarios recurrentes (activos en ≥ 8 de los últimos 10 meses).',
      'Funnel de atribución del ingreso al portal nuevo por tipo de campaña: clientes impactados → aperturas → clics → ingreso.',
      'Presentación ejecutiva con el diagnóstico del retorno al portal anterior y recomendaciones.'
    ],
    arquitectura: [
      { lane: 'Fuentes', nodes: [{ t: 'Logs de autenticación', s: 'portal anterior / nuevo', k: 'src' }, { t: 'Campañas', s: 'envíos · aperturas · clics', k: 'src' }] },
      { lane: 'Modelado', nodes: [{ t: 'SQL · staging', s: 'limpieza y llaves', k: 'proc' }] },
      { lane: 'Semántica', nodes: [{ t: 'Modelo Power BI', s: 'medidas DAX · segmentos', k: 'store' }] },
      { lane: 'Consumo', nodes: [{ t: 'Tableros', s: 'operación diaria', k: 'out' }, { t: 'Deck ejecutivo', s: 'diagnóstico', k: 'out' }] }
    ],
    herramientas: ['SQL', 'Power BI', 'DAX', 'Modelado dimensional', 'PowerPoint ejecutivo'],
    decisiones: [
      { t: 'Definir “recurrente” como ≥ 8 de 10 meses', d: 'Una definición estricta separa el hábito real del uso esporádico y hace comparables los segmentos mes a mes.' },
      { t: 'Atribución por tipo de campaña y no por pieza', d: 'Agrupar en migración / certificado / B2Link / sin campaña permite comparar embudos con volumen suficiente y lectura ejecutiva.' },
      { t: 'Separar el fallo de inicio de sesión del abandono', d: 'Un cliente que regresa al portal anterior por un error técnico requiere una acción distinta al que regresa por costumbre.' }
    ],
    impacto: [
      { b: '1 vista', d: 'única de la migración, compartida por negocio y tecnología' },
      { b: '4 embudos', d: 'comparables por tipo de campaña' },
      { b: 'Diagnóstico', d: 'del retorno al portal anterior presentado a liderazgo' }
    ],
    aprendizajes: [
      'Un buen segmento (recurrente, retornante) vale más que diez gráficos.',
      'La presentación ejecutiva se diseña desde la decisión que se quiere habilitar, no desde los datos disponibles.'
    ],
    chart: 'funnel'
  },
  {
    id: 'adopcion-comercial',
    num: '02',
    titulo: 'Dashboard de adopción comercial (agentes y FPs)',
    cats: ['analitica'],
    resumen: 'Rediseño de un tablero en Power BI para responder 12 preguntas de negocio sobre adopción real, riesgo de abandono y constancia de la fuerza comercial.',
    tags: ['Power BI', 'DAX', 'Cohortes', 'KPIs'],
    mini: 'heat',
    confidencial: true,
    problema: 'El tablero anterior mostraba muchas métricas pero no respondía las preguntas que el negocio realmente hacía: ¿quién está usando la herramienta de verdad?, ¿quién tiene contratos asignados pero no actividad?, ¿la adopción se sostiene en el tiempo?',
    contexto: 'Fuerza comercial con distintos roles (agentes y FPs) usando una herramienta digital de gestión de clientes con un flujo Contigo → Pipeline 2.',
    solucion: [
      'Levantamiento de 12 preguntas de negocio y mapeo de cada una a una medida o visual.',
      'Usuarios activos por rol y contratos asignados vs. actividad para señalar riesgo de abandono.',
      'Embudo Contigo → Pipeline 2 y cohortes semanales de primer uso.',
      'KPIs de población objetivo, adopción real y constancia (activo en 3 de las últimas 4 semanas), con medidas DAX propias.'
    ],
    arquitectura: [
      { lane: 'Fuentes', nodes: [{ t: 'Eventos de la herramienta', s: 'uso por usuario', k: 'src' }, { t: 'Asignación de contratos', s: 'cartera por asesor', k: 'src' }] },
      { lane: 'Modelado', nodes: [{ t: 'Tabla calendario', s: 'semanas ISO', k: 'proc' }, { t: 'Dim. usuario / rol', s: 'población objetivo', k: 'proc' }] },
      { lane: 'Medidas', nodes: [{ t: 'DAX', s: 'adopción · constancia · cohortes', k: 'store' }] },
      { lane: 'Consumo', nodes: [{ t: '12 preguntas', s: 'una página por pregunta', k: 'out' }] }
    ],
    herramientas: ['Power BI', 'DAX', 'Modelado estrella', 'Análisis de cohortes'],
    decisiones: [
      { t: 'Diseñar desde preguntas, no desde campos', d: 'Cada visual existe porque responde una de las 12 preguntas; lo que no responde ninguna se eliminó.' },
      { t: 'Constancia = 3 de las últimas 4 semanas', d: 'Distingue adopción sostenida de picos por capacitación o campañas.' },
      { t: 'Cohortes semanales en lugar de mensuales', d: 'El ciclo comercial es corto: la semana muestra el decaimiento a tiempo para actuar.' }
    ],
    impacto: [
      { b: '12/12', d: 'preguntas de negocio con respuesta directa' },
      { b: 'Alertas', d: 'de riesgo de abandono por asesor' },
      { b: 'Menos ruido', d: 'tablero más corto y enfocado en decisiones' }
    ],
    aprendizajes: [
      'Una métrica de “activo” sin ventana de tiempo engaña: la constancia es lo que predice adopción.',
      'Las medidas DAX bien nombradas son documentación viva del negocio.'
    ],
    chart: 'cohort'
  },
  {
    id: 'retiros-comportamiento',
    num: '03',
    titulo: 'Retiros: comportamiento del usuario paso a paso',
    cats: ['analitica'],
    resumen: 'Embudo del flujo de retiros: intentos, éxito/fallo, validación de PIN, inscripción de cuenta o cheque, salida explícita, abandono y paso máximo alcanzado.',
    tags: ['Power BI', 'SQL', 'Embudo', 'UX analytics'],
    mini: 'steps',
    confidencial: true,
    problema: 'El flujo digital de retiros tenía una tasa de finalización menor a la esperada, pero no se sabía en qué paso se perdían los usuarios ni si salían por decisión propia o por fricción.',
    contexto: 'Proceso transaccional con varios pasos y validaciones de seguridad (PIN, inscripción de cuenta bancaria o cheque).',
    solucion: [
      'Reconstrucción de la sesión de cada usuario a partir de eventos para obtener el paso máximo alcanzado.',
      'Clasificación del final de cada intento: éxito, fallo técnico, salida explícita o abandono silencioso.',
      'Tablero con embudo por paso, tasa de validación de PIN y medio de pago elegido.'
    ],
    arquitectura: [
      { lane: 'Fuentes', nodes: [{ t: 'Eventos del flujo', s: 'paso · resultado', k: 'src' }] },
      { lane: 'Sesionización', nodes: [{ t: 'SQL', s: 'paso máximo · desenlace', k: 'proc' }] },
      { lane: 'Modelo', nodes: [{ t: 'Power BI', s: 'embudo · tasas', k: 'store' }] },
      { lane: 'Consumo', nodes: [{ t: 'Producto / UX', s: 'priorizar mejoras', k: 'out' }] }
    ],
    herramientas: ['SQL (ventanas)', 'Power BI', 'DAX'],
    decisiones: [
      { t: '“Paso máximo” como métrica central', d: 'Permite comparar intentos incompletos sin depender de que el evento de salida exista.' },
      { t: 'Distinguir salida explícita de abandono', d: 'Salir con un botón es una decisión; cerrar la pestaña suele ser fricción. Requieren acciones distintas.' }
    ],
    impacto: [
      { b: 'Paso crítico', d: 'identificado con evidencia para priorizar mejoras de UX' },
      { b: '4 desenlaces', d: 'claros por intento en lugar de “éxito/no éxito”' }
    ],
    aprendizajes: [
      'La ausencia de un evento también es un dato: el abandono se infiere, no se registra.'
    ],
    chart: 'steps'
  },
  {
    id: 'salud-portal',
    num: '04',
    titulo: 'Salud del portal digital: umbrales de riesgo por módulo',
    cats: ['analitica', 'ciencia'],
    estrella: true,
    decisionClave: 'Los umbrales no se fijaron “a ojo”: cada módulo recibe un puntaje de salud que pondera eficacia y eficiencia en tiempo, y los topes de riesgo salen de la distribución normal de esos puntajes (μ − 1σ y μ − 2σ). Así una alerta significa “este módulo se salió de su comportamiento esperado”, no “alguien eligió un número”.',
    resumen: 'Sistema de alertas sobre la salud de los módulos de los activos digitales: un puntaje ponderado de eficacia y eficiencia en tiempo, con umbrales de riesgo definidos estadísticamente a partir de la distribución normal.',
    tags: ['Estadística', 'Distribución normal', 'SQL', 'Python', 'Alertas'],
    mini: 'health',
    confidencial: true,
    problema: 'No existía una forma objetiva de saber cuándo un módulo del portal digital estaba en riesgo. Los problemas se detectaban por quejas o revisiones manuales, y cada equipo tenía su propia idea de qué era un “mal día”.',
    contexto: 'Portal transaccional con muchos módulos (consultas, certificados, aportes, retiros, actualización de datos, etc.) con volúmenes y tiempos de respuesta muy distintos entre sí, lo que hacía inútil un umbral fijo común.',
    solucion: [
      'Eficacia por módulo: proporción de operaciones que terminan con éxito.',
      'Eficiencia en tiempo por módulo: qué tan rápido se completa la operación frente a su tiempo de referencia.',
      'Puntaje de salud: ponderación de eficacia y eficiencia normalizadas en una sola escala comparable entre módulos.',
      'Ajuste de la distribución normal de los puntajes para obtener μ y σ, y definición de topes: saludable (≥ μ − 1σ), en observación (entre μ − 1σ y μ − 2σ) y en riesgo (< μ − 2σ).',
      'Alerta automática cuando un módulo cae en la zona de riesgo, con el detalle de si el problema es de eficacia, de tiempo o de ambos.'
    ],
    arquitectura: [
      { lane: 'Fuentes', nodes: [{ t: 'Eventos del portal', s: 'resultado por operación', k: 'src' }, { t: 'Tiempos', s: 'duración por operación', k: 'src' }] },
      { lane: 'Métricas', nodes: [{ t: 'Eficacia', s: '% de éxito por módulo', k: 'proc' }, { t: 'Eficiencia', s: 'tiempo vs. referencia', k: 'proc' }] },
      { lane: 'Puntaje', nodes: [{ t: 'Ponderación', s: 'w·eficacia + (1−w)·eficiencia', k: 'proc' }] },
      { lane: 'Umbrales', nodes: [{ t: 'Distribución normal', s: 'μ − 1σ · μ − 2σ', k: 'store' }] },
      { lane: 'Salida', nodes: [{ t: 'Alertas', s: 'módulo en riesgo', k: 'out' }, { t: 'Tablero', s: 'salud por módulo', k: 'out' }] }
    ],
    herramientas: ['SQL', 'Python', 'Estadística (distribución normal, puntaje z)', 'Power BI'],
    decisiones: [
      { t: 'Dos dimensiones: eficacia y eficiencia en tiempo', d: 'Un módulo puede responder bien pero lento, o rápido pero con errores. Medir solo una dimensión escondía la mitad de los problemas.' },
      { t: 'Ponderar en lugar de alertar por cada métrica', d: 'Un único puntaje de salud permite comparar módulos muy distintos y reduce el ruido de alertas duplicadas.' },
      { t: 'Topes desde la distribución normal', d: 'μ − 1σ y μ − 2σ convierten “riesgo” en una definición estadística, explicable y reproducible, en lugar de umbrales arbitrarios por módulo.' }
    ],
    impacto: [
      { b: '1 criterio', d: 'común y objetivo para la salud de todos los módulos' },
      { b: '3 niveles', d: 'saludable, en observación y en riesgo' },
      { b: 'Alerta temprana', d: 'antes de que el problema llegue como queja' }
    ],
    aprendizajes: [
      'Un umbral defendible con estadística se discute mucho menos que uno elegido por intuición.',
      'Los pesos de la ponderación son una decisión de negocio: hay que acordarlos y documentarlos.'
    ],
    chart: 'health'
  },
  {
    id: 'agente-aportes',
    num: '05',
    titulo: 'Agente de IA sobre aportes únicos, con benchmark',
    cats: ['ia', 'ingenieria'],
    resumen: 'Agente que responde preguntas de negocio (conteos, valores, tasas de éxito/error, canal) sobre eventos con datos embebidos en texto, evaluado con un benchmark propio.',
    tags: ['LLM', 'Agentes', 'SQL', 'Evaluación', 'Regex'],
    mini: 'bench',
    confidencial: true,
    problema: 'El negocio hacía preguntas recurrentes sobre aportes únicos que requerían a un analista cada vez. Además, el monto y el contrato venían embebidos en campos de texto libre, lo que hacía frágil cualquier consulta ad hoc.',
    contexto: 'Eventos transaccionales con estructura semiestructurada; usuarios de negocio sin SQL.',
    solucion: [
      'Capa de extracción que normaliza monto y contrato desde el texto a columnas tipadas.',
      'Agente con herramientas acotadas (consultas parametrizadas) para conteos, valores, tasas de éxito/error y canal.',
      'Benchmark de preguntas con respuesta esperada, ejecutado en cada cambio para medir exactitud por tipo de pregunta.'
    ],
    arquitectura: [
      { lane: 'Datos', nodes: [{ t: 'Eventos', s: 'texto con monto/contrato', k: 'src' }] },
      { lane: 'Preparación', nodes: [{ t: 'Extracción', s: 'regex + validación', k: 'proc' }] },
      { lane: 'Agente', nodes: [{ t: 'LLM + herramientas', s: 'SQL parametrizado', k: 'proc' }, { t: 'Benchmark', s: 'preguntas · esperado', k: 'sec' }] },
      { lane: 'Uso', nodes: [{ t: 'Negocio', s: 'pregunta en lenguaje natural', k: 'out' }] }
    ],
    herramientas: ['LLM', 'Python', 'SQL', 'Expresiones regulares', 'Evaluación offline'],
    decisiones: [
      { t: 'Herramientas acotadas en lugar de SQL libre', d: 'Reduce alucinaciones y riesgos: el agente elige y parametriza consultas validadas.' },
      { t: 'Limpiar antes de preguntar', d: 'Extraer monto y contrato a columnas tipadas resolvió la mayoría de errores antes de tocar el prompt.' },
      { t: 'Benchmark como criterio de aceptación', d: 'Cada cambio de prompt o herramienta se compara contra la versión anterior por tipo de pregunta.' }
    ],
    impacto: [
      { b: 'Autoservicio', d: 'para preguntas recurrentes del negocio' },
      { b: 'Calidad medible', d: 'por tipo de pregunta, versión a versión' }
    ],
    aprendizajes: [
      'Sin benchmark, “funciona” es una opinión.',
      'La mayor mejora de un agente suele venir de los datos, no del modelo.'
    ],
    chart: 'bench'
  },
  {
    id: 'qualtrics-databricks',
    num: '06',
    titulo: 'Pipeline de ingesta Qualtrics → Databricks',
    cats: ['ingenieria'],
    resumen: 'Azure Data Factory consume la API de exportación de Qualtrics con polling asíncrono, token en Key Vault y carga diaria a parquet en la capa bronze.',
    tags: ['Azure Data Factory', 'REST API', 'Key Vault', 'ADLS Gen2', 'Parquet'],
    mini: 'pipe',
    confidencial: true,
    problema: 'Las respuestas de encuestas de experiencia se descargaban manualmente, lo que impedía cruzarlas con el comportamiento digital y generaba retrasos y errores.',
    contexto: 'La API de Qualtrics exporta respuestas de forma asíncrona: se solicita la exportación, se consulta su progreso y luego se descarga un archivo.',
    solucion: [
      'Pipeline en ADF: POST de exportación → polling por progressId hasta completar → descarga por fileId.',
      'Token de API almacenado en Azure Key Vault y leído en tiempo de ejecución (sin secretos en el pipeline).',
      'Carga diaria full-refresh a parquet en la capa bronze de ADLS Gen2, disponible para Databricks.'
    ],
    arquitectura: [
      { lane: 'Fuente', nodes: [{ t: 'Qualtrics API', s: 'export-responses', k: 'src' }, { t: 'Key Vault', s: 'token API', k: 'sec' }] },
      { lane: 'Orquestación', nodes: [{ t: 'ADF · POST', s: 'crea exportación', k: 'proc' }, { t: 'ADF · Until', s: 'polling progressId', k: 'proc' }] },
      { lane: 'Descarga', nodes: [{ t: 'ADF · GET', s: 'archivo por fileId', k: 'proc' }] },
      { lane: 'Lakehouse', nodes: [{ t: 'ADLS Gen2', s: 'bronze · parquet', k: 'store' }] },
      { lane: 'Consumo', nodes: [{ t: 'Databricks', s: 'silver / gold', k: 'out' }] }
    ],
    herramientas: ['Azure Data Factory', 'REST API', 'Azure Key Vault', 'ADLS Gen2', 'Parquet', 'Databricks'],
    decisiones: [
      { t: 'Full-refresh diario', d: 'El volumen lo permite y elimina la complejidad de detectar respuestas editadas; se revisará al crecer el volumen.' },
      { t: 'Polling con límite y espera', d: 'El ciclo Until tiene tiempo máximo y espera entre consultas para no saturar la API ni dejar ejecuciones colgadas.' },
      { t: 'Secretos fuera del código', d: 'El token vive en Key Vault y se accede con identidad administrada.' }
    ],
    impacto: [
      { b: '0 descargas', d: 'manuales: carga diaria automática' },
      { b: 'Encuestas + comportamiento', d: 'cruzables en el lakehouse' }
    ],
    aprendizajes: [
      'Las APIs asíncronas exigen pensar en estados, tiempos máximos y reintentos desde el diseño.'
    ],
    chart: 'polling'
  },
  {
    id: 'radar-digital',
    num: '07',
    titulo: 'Radar digital: API de indicadores digitales',
    cats: ['ingenieria', 'ia'],
    enConstruccion: true,
    resumen: 'Servicio que expone indicadores de los activos digitales como API, construido con Claude Code y Databricks CLI sobre un modelo stg → fct.',
    tags: ['API', 'Databricks CLI', 'Claude Code', 'Azure App Service'],
    mini: 'radar',
    confidencial: true,
    problema: 'Cada equipo pedía los mismos indicadores digitales por canales distintos (correos, extracciones, tableros). Faltaba una fuente única, versionada y consumible por otros sistemas.',
    contexto: 'Múltiples plataformas digitales (portales y apps) con eventos en el lakehouse; necesidad de exponer métricas a otros equipos sin darles acceso directo a las tablas.',
    solucion: [
      'Modelo en capas: staging por plataforma y tablas de hechos con un parámetro de canal común.',
      'API publicada en Azure App Service con identidad administrada para acceder a los datos.',
      'Desarrollo asistido por IA (Claude Code) y automatización con Databricks CLI.',
      'Panel ligero para explorar los indicadores por plataforma.'
    ],
    arquitectura: [
      { lane: 'Eventos', nodes: [{ t: 'Plataformas digitales', s: 'portales · apps', k: 'src' }] },
      { lane: 'Databricks', nodes: [{ t: 'stg_*', s: 'por plataforma', k: 'proc' }, { t: 'fct_*', s: 'columna canal', k: 'store' }] },
      { lane: 'Servicio', nodes: [{ t: 'API', s: 'App Service', k: 'proc' }, { t: 'Identidad adm.', s: 'sin secretos', k: 'sec' }] },
      { lane: 'Consumo', nodes: [{ t: 'Equipos / panel', s: 'radar por canal', k: 'out' }] }
    ],
    herramientas: ['Databricks', 'Databricks CLI', 'SQL', 'API REST', 'Azure App Service', 'Claude Code'],
    decisiones: [
      { t: 'API en lugar de más tableros', d: 'Un contrato de datos versionado escala mejor que copias de métricas en cada equipo.' },
      { t: 'Identidad administrada', d: 'El servicio accede a los datos sin credenciales almacenadas.' },
      { t: 'IA como copiloto, con revisión', d: 'Claude Code acelera el desarrollo; cada cambio pasa por pull request y revisión.' }
    ],
    impacto: [
      { b: 'En curso', d: 'nuevas plataformas se agregan como un canal más' },
      { b: '1 contrato', d: 'de datos para varios consumidores' }
    ],
    aprendizajes: [
      'Diseñar el parámetro “canal” desde el inicio hizo trivial sumar plataformas nuevas.'
    ],
    chart: 'radar'
  },
  {
    id: 'ecommerce-logs-ds',
    num: '08',
    titulo: 'Segmentación y clasificación con logs de e-commerce',
    cats: ['ciencia'],
    publico: true,
    resumen: 'Proyecto final de Data Science con el dataset público e-commerce-website-logs (Kaggle): EDA, limpieza, KMeans y comparación de modelos de clasificación con fin de marketing.',
    tags: ['Python', 'pandas', 'scikit-learn', 'KMeans', 'Colab'],
    mini: 'scatter',
    confidencial: false,
    problema: '¿Qué tipos de visitantes tiene un sitio de e-commerce y se puede anticipar a qué segmento pertenece un nuevo visitante para personalizar campañas?',
    contexto: 'Dataset público de Kaggle con logs de navegación (sesiones, duración, páginas, dispositivo, país, ventas).',
    solucion: [
      'EDA y limpieza: tipos, nulos, valores atípicos y variables derivadas por sesión.',
      'Segmentación con KMeans; selección de k con método del codo y silueta.',
      'Modelo de clasificación del segmento comparando al menos dos submodelos (p. ej. árbol de decisión vs. random forest).',
      'Traducción de segmentos a acciones de marketing.'
    ],
    arquitectura: [
      { lane: 'Datos', nodes: [{ t: 'Kaggle', s: 'e-commerce-website-logs', k: 'src' }] },
      { lane: 'Preparación', nodes: [{ t: 'EDA + limpieza', s: 'pandas', k: 'proc' }] },
      { lane: 'Modelos', nodes: [{ t: 'KMeans', s: 'segmentos', k: 'proc' }, { t: 'Clasificadores', s: 'comparación', k: 'proc' }] },
      { lane: 'Salida', nodes: [{ t: 'Acciones de marketing', s: 'por segmento', k: 'out' }] }
    ],
    herramientas: ['Python', 'pandas', 'scikit-learn', 'matplotlib / seaborn', 'Google Colab'],
    decisiones: [
      { t: 'Escalar antes de KMeans', d: 'KMeans usa distancias: sin estandarizar, la variable de mayor rango domina los segmentos.' },
      { t: 'Comparar modelos con la misma partición', d: 'Misma división train/test y validación cruzada para que la comparación sea justa.' }
    ],
    impacto: [
      { b: 'Público', d: 'notebook reproducible en Colab' },
      { b: 'Segmentos', d: 'con perfil y acción de marketing sugerida' }
    ],
    aprendizajes: [
      'La segmentación solo es útil si cada segmento tiene un nombre y una acción.'
    ],
    // TODO: reemplaza la gráfica ilustrativa por tus resultados reales (ver js/charts.js → DS_RESULTADOS).
    chart: 'kmeans'
  },
  {
    id: 'skill-mentor',
    num: '09',
    titulo: 'Skill de mentor técnico de datos',
    cats: ['ia'],
    resumen: 'Skill personalizada para un asistente de IA con flujo evolutivo: planteamiento → especificación en documento vivo → avance paso a paso → conclusiones.',
    tags: ['IA', 'Prompting', 'Spec-driven', 'Documentación'],
    mini: 'loop',
    confidencial: false,
    problema: 'Usar IA de forma conversacional producía respuestas útiles pero dispersas: sin especificación acordada, sin memoria del avance y sin conclusiones reutilizables.',
    contexto: 'Mi propio proceso de aprendizaje y de proyectos de datos, buscando trabajar como lo haría con un arquitecto o líder técnico senior.',
    solucion: [
      'Skill que se activa solo bajo invocación explícita para no interferir con preguntas normales.',
      'Flujo en cuatro fases: planteamiento del problema → especificación acordada en un documento vivo → avance paso a paso → conclusiones.',
      'El documento vivo es la fuente de verdad: decisiones, supuestos y pendientes quedan registrados.'
    ],
    arquitectura: [
      { lane: '1', nodes: [{ t: 'Planteamiento', s: 'problema y objetivo', k: 'src' }] },
      { lane: '2', nodes: [{ t: 'Especificación', s: 'documento vivo', k: 'store' }] },
      { lane: '3', nodes: [{ t: 'Paso a paso', s: 'implementar · validar', k: 'proc' }] },
      { lane: '4', nodes: [{ t: 'Conclusiones', s: 'aprendizajes', k: 'out' }] }
    ],
    herramientas: ['Claude Code', 'Skills', 'Markdown', 'Desarrollo guiado por especificaciones'],
    decisiones: [
      { t: 'Activación explícita', d: 'Evita que el modo mentor se dispare en preguntas cotidianas.' },
      { t: 'Especificación antes que código', d: 'Acordar el qué y el porqué reduce retrabajo y deja trazabilidad.' }
    ],
    impacto: [
      { b: 'Método', d: 'repetible para proyectos de datos con IA' },
      { b: 'Trazabilidad', d: 'de decisiones en cada proyecto' }
    ],
    aprendizajes: [
      'La IA rinde más cuando se le da un proceso, no solo una pregunta.'
    ],
    chart: 'loop'
  }
];

window.STACK = [
  { grupo: 'SQL y modelado', items: [['SQL (ventanas, CTEs)', 'avanzado', 90], ['Modelado dimensional', 'avanzado', 80], ['Spark SQL', 'intermedio', 65]] },
  { grupo: 'Python', items: [['pandas', 'avanzado', 80], ['scikit-learn', 'intermedio', 60], ['Automatización / APIs', 'intermedio', 60]] },
  { grupo: 'BI y visualización', items: [['Power BI', 'avanzado', 90], ['DAX', 'avanzado', 85], ['Storytelling ejecutivo', 'avanzado', 80]] },
  { grupo: 'Azure', items: [['Azure Data Factory', 'intermedio', 70], ['ADLS Gen2', 'intermedio', 65], ['Key Vault / identidad adm.', 'intermedio', 60], ['App Service', 'en progreso', 45]] },
  { grupo: 'Databricks', items: [['Lakehouse (bronze/silver/gold)', 'intermedio', 70], ['Databricks CLI', 'intermedio', 55], ['Parquet / Delta', 'intermedio', 60]] },
  { grupo: 'APIs y servicios', items: [['Consumo de REST APIs', 'avanzado', 75], ['Diseño de APIs de datos', 'en progreso', 45], ['Git y pull requests', 'intermedio', 65]] },
  { grupo: 'Machine Learning', items: [['Umbrales estadísticos (normal, z)', 'intermedio', 65], ['Clustering (KMeans)', 'intermedio', 60], ['Clasificación', 'intermedio', 55]] },
  { grupo: 'IA y agentes', items: [['Agentes con herramientas', 'intermedio', 60], ['Evaluación / benchmarks', 'intermedio', 60], ['Desarrollo asistido (Claude Code)', 'avanzado', 75]] }
];

window.RUTA = [
  { when: 'Base', titulo: 'Tecnología en Sistemas', d: 'Fundamentos de programación, bases de datos y desarrollo.', tags: ['Programación', 'Bases de datos'] },
  { when: 'Analista', titulo: 'Analista de datos · activos digitales', d: 'Tableros de adopción, migración de portales y comportamiento transaccional en una AFP líder en Colombia.', tags: ['SQL', 'Power BI', 'DAX'] },
  { when: 'Ingeniería', titulo: 'Pipelines y lakehouse en Azure', d: 'Ingesta desde APIs con Data Factory, Key Vault y Databricks; capas bronze/silver/gold.', tags: ['ADF', 'Databricks', 'ADLS'] },
  { when: 'Ahora', now: true, titulo: 'IA aplicada, APIs y Ingeniería de Software', d: 'Agentes con benchmark, radar digital como API y la profesional en Ingeniería de Software en curso.', tags: ['Agentes', 'APIs', 'Ing. de Software'] },
  { when: 'Siguiente', next: true, titulo: 'Data Engineer / Data Scientist híbrido', d: 'Liderar proyectos de alto valor: servicios y APIs de datos, MLOps ligero y mejoras sobre los activos digitales.', tags: ['Servicios de datos', 'MLOps', 'Liderazgo técnico'] }
];
