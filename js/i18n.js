/* =========================================================
   Idioma (español / inglés).
   - Textos fijos de la página: atributos data-i18n / data-i18n-aria / data-i18n-title.
   - Proyectos, stack y ruta: data.js (es) y data.en.js (en).
   - Gráficos: función tr('es', 'en') en charts.js.
   ========================================================= */
(function () {
  'use strict';
  // Algunos navegadores (modo privado, navegadores dentro de apps) bloquean localStorage.
  window.store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* sin persistencia */ } }
  };
  var saved = window.store.get('idioma');
  var nav = (navigator.language || 'es').toLowerCase();
  window.LANG = saved === 'es' || saved === 'en' ? saved : (nav.indexOf('es') === 0 ? 'es' : 'en');
  document.documentElement.lang = window.LANG;

  window.tr = function (es, en) { return window.LANG === 'en' ? en : es; };

  window.UI = {
    es: {
      'meta.title': 'Luis Lara · Datos, ingeniería e IA',
      'meta.desc': 'Portafolio de Luis Lara: analista de datos evolucionando hacia Data Engineer / Data Scientist. Soluciones de extremo a extremo, de la ingesta al insight accionable.',
      skip: 'Saltar al contenido',
      'nav.label': 'Principal', 'nav.home': 'Inicio', 'nav.open': 'Abrir menú', 'nav.close': 'Cerrar menú',
      'nav.about': 'Sobre mí', 'nav.projects': 'Proyectos', 'nav.stack': 'Stack', 'nav.path': 'Ruta', 'nav.contact': 'Contacto',
      'theme.toDark': 'Cambiar a modo oscuro', 'theme.toLight': 'Cambiar a modo claro',
      'lang.label': 'Idioma: español. Cambiar a inglés',
      'hero.eyebrow': 'Analista de datos <span class="arrow" aria-hidden="true">→</span> Data Engineer / Data Scientist',
      'hero.title': 'Diseño soluciones de datos <em>de extremo a extremo</em>: de la ingesta al insight accionable.',
      'hero.lead': 'Construyo pipelines, servicios y APIs de datos sobre activos digitales del sector financiero, y uso IA para acelerar el análisis y la toma de decisiones.',
      'hero.lead2': 'Combino criterio de negocio con ingeniería: no solo muestro qué pasó, explico por qué y qué hacer después.',
      'hero.cta': 'Ver proyectos',
      'panel.label': 'Resumen del perfil', 'panel.fn': 'perfil.resumen()',
      'kpi.cases': 'Casos de estudio', 'kpi.disc': 'Disciplinas', 'kpi.focus': 'Enfoque',
      'kpi.focusVal': 'Ingesta → Modelo → API → Decisión',
      'flow.label': 'Flujo de trabajo: fuentes, ingesta, lakehouse, servicio o API, decisión',
      'flow.src': 'Fuentes', 'flow.ing': 'Ingesta', 'flow.dec': 'Decisión',
      'spark.title': 'Alcance técnico por etapa', 'spark.sub': 'análisis → ingeniería → IA',
      'spark.label': 'Línea ascendente que representa la evolución del perfil de análisis a ingeniería e IA',
      'about.kicker': '01 · Sobre mí', 'about.title': 'Negocio, datos e IA en el mismo lugar',
      'about.p1': 'Soy analista de datos en el área de <strong>activos digitales</strong> de una AFP líder en Colombia (pensiones y cesantías). Mi trabajo diario es entender cómo los clientes usan los portales y apps, dónde fallan los procesos y qué hacer al respecto.',
      'about.p2': 'Soy <strong>tecnólogo en sistemas</strong> y avanzo en la profesional de <strong>Ingeniería de Software</strong>. Ese recorrido me llevó del dashboard a la ingeniería: hoy diseño pipelines en Azure, modelo datos en Databricks y construyo servicios que otros equipos consumen.',
      'about.p3': 'Mi meta es consolidar un perfil híbrido <strong>Data Engineer / Data Scientist</strong> que lidere proyectos de alto valor: APIs, servicios de datos y mejoras sobre los activos digitales, con la IA como multiplicador.',
      'pillars.label': 'Por qué combino negocio, datos e IA',
      'pA.t': 'Pregunta de negocio primero', 'pA.d': 'Cada tablero o modelo nace de una decisión concreta que alguien necesita tomar.',
      'pB.t': 'Ingeniería que escala', 'pB.d': 'Pipelines reproducibles, secretos en Key Vault, capas bronze/silver/gold y APIs en lugar de extracciones manuales.',
      'pC.t': 'IA con evaluación', 'pC.d': 'Agentes y asistentes medidos con benchmarks propios, no solo demos que “se ven bien”.',
      'proj.kicker': '02 · Proyectos destacados', 'proj.title': 'Casos de estudio',
      'proj.sub': 'Los proyectos empresariales están anonimizados: los gráficos usan <strong>datos sintéticos</strong> que reproducen la forma del problema, nunca cifras reales.',
      'filter.label': 'Filtrar proyectos por categoría', 'filter.all': 'Todos',
      'filter.status': function (n, c) { return n + ' proyectos de ' + (c || 'todas las categorías'); },
      'stack.kicker': '03 · Stack técnico', 'stack.title': 'Herramientas por capa',
      'stack.note': 'Niveles autoevaluados según uso en proyectos reales.', 'stack.level': 'nivel',
      'path.kicker': '04 · Ruta de crecimiento', 'path.title': 'De dónde vengo y hacia dónde voy', 'path.now': 'en curso',
      'contact.kicker': '05 · Contacto', 'contact.title': '¿Hablamos de datos?',
      'contact.sub': 'Abierto a conversaciones sobre ingeniería de datos, APIs de datos, analítica de producto digital e IA aplicada.',
      'contact.cta': 'Escríbeme un correo', 'contact.email': 'correo',
      'footer.made': 'Sitio estático hecho a mano con HTML, CSS y JavaScript.',
      'footer.note': 'Proyectos empresariales anonimizados; visuales con datos sintéticos.',
      'case.close': 'Cerrar caso de estudio',
      'card.cta': 'Ver caso de estudio →', 'card.tools': 'Herramientas',
      'badge.star': 'Proyecto estrella', 'badge.public': 'Público', 'badge.wip': 'En construcción',
      'case.n': 'Caso', 'case.confid': 'Proyecto empresarial anonimizado. Las cifras y gráficos usan datos sintéticos que reproducen la forma del problema; no muestran clientes, valores ni campos reales.',
      'case.key': 'Decisión de criterio técnico', 'case.problem': 'Problema', 'case.context': 'Contexto',
      'case.solution': 'Solución y arquitectura', 'case.viz': 'Visual interactivo', 'case.tools': 'Herramientas',
      'case.decisions': 'Decisiones técnicas clave', 'case.impact': 'Resultado e impacto', 'case.learn': 'Aprendizajes',
      'case.others': 'Otros casos', 'case.colab': 'Abrir notebook en Colab',
      'arch.arch': 'Arquitectura', 'arch.flow': 'Flujo de trabajo'
    },
    en: {
      'meta.title': 'Luis Lara · Data, engineering & AI',
      'meta.desc': 'Portfolio of Luis Lara: data analyst growing into a Data Engineer / Data Scientist. End-to-end solutions, from ingestion to actionable insight.',
      skip: 'Skip to content',
      'nav.label': 'Main', 'nav.home': 'Home', 'nav.open': 'Open menu', 'nav.close': 'Close menu',
      'nav.about': 'About', 'nav.projects': 'Projects', 'nav.stack': 'Stack', 'nav.path': 'Path', 'nav.contact': 'Contact',
      'theme.toDark': 'Switch to dark mode', 'theme.toLight': 'Switch to light mode',
      'lang.label': 'Language: English. Switch to Spanish',
      'hero.eyebrow': 'Data Analyst <span class="arrow" aria-hidden="true">→</span> Data Engineer / Data Scientist',
      'hero.title': 'I design <em>end-to-end</em> data solutions: from ingestion to actionable insight.',
      'hero.lead': 'I build data pipelines, services and APIs on top of the digital assets of a financial services company, and use AI to speed up analysis and decision-making.',
      'hero.lead2': 'I combine business judgment with engineering: I don’t just show what happened, I explain why and what to do next.',
      'hero.cta': 'View projects',
      'panel.label': 'Profile summary', 'panel.fn': 'profile.summary()',
      'kpi.cases': 'Case studies', 'kpi.disc': 'Disciplines', 'kpi.focus': 'Focus',
      'kpi.focusVal': 'Ingestion → Model → API → Decision',
      'flow.label': 'Workflow: sources, ingestion, lakehouse, service or API, decision',
      'flow.src': 'Sources', 'flow.ing': 'Ingestion', 'flow.dec': 'Decision',
      'spark.title': 'Technical scope by stage', 'spark.sub': 'analytics → engineering → AI',
      'spark.label': 'Rising line showing the profile’s evolution from analytics to engineering and AI',
      'about.kicker': '01 · About me', 'about.title': 'Business, data and AI in one place',
      'about.p1': 'I’m a data analyst in the <strong>digital assets</strong> area of a leading pension and severance fund manager in Colombia. My daily work is understanding how customers use the web portals and apps, where processes fail, and what to do about it.',
      'about.p2': 'I hold a <strong>Systems Technology</strong> degree and I’m pursuing a bachelor’s in <strong>Software Engineering</strong>. That path took me from dashboards to engineering: today I design pipelines in Azure, model data in Databricks and build services other teams consume.',
      'about.p3': 'My goal is to consolidate a hybrid <strong>Data Engineer / Data Scientist</strong> profile that leads high-value projects: APIs, data services and improvements to digital assets, with AI as a multiplier.',
      'pillars.label': 'Why I combine business, data and AI',
      'pA.t': 'Business question first', 'pA.d': 'Every dashboard or model starts from a concrete decision someone needs to make.',
      'pB.t': 'Engineering that scales', 'pB.d': 'Reproducible pipelines, secrets in Key Vault, bronze/silver/gold layers and APIs instead of manual extracts.',
      'pC.t': 'AI with evaluation', 'pC.d': 'Agents and assistants measured with custom benchmarks, not just demos that “look good”.',
      'proj.kicker': '02 · Featured projects', 'proj.title': 'Case studies',
      'proj.sub': 'Company projects are anonymized: charts use <strong>synthetic data</strong> that reproduces the shape of the problem, never real figures.',
      'filter.label': 'Filter projects by category', 'filter.all': 'All',
      'filter.status': function (n, c) { return n + ' projects in ' + (c || 'all categories'); },
      'stack.kicker': '03 · Tech stack', 'stack.title': 'Tools by layer',
      'stack.note': 'Self-assessed levels based on use in real projects.', 'stack.level': 'level',
      'path.kicker': '04 · Growth path', 'path.title': 'Where I come from and where I’m heading', 'path.now': 'in progress',
      'contact.kicker': '05 · Contact', 'contact.title': 'Let’s talk data',
      'contact.sub': 'Open to conversations about data engineering, data APIs, digital product analytics and applied AI.',
      'contact.cta': 'Send me an email', 'contact.email': 'email',
      'footer.made': 'Static site handcrafted with HTML, CSS and JavaScript.',
      'footer.note': 'Company projects anonymized; visuals use synthetic data.',
      'case.close': 'Close case study',
      'card.cta': 'View case study →', 'card.tools': 'Tools',
      'badge.star': 'Flagship project', 'badge.public': 'Public', 'badge.wip': 'In progress',
      'case.n': 'Case', 'case.confid': 'Anonymized company project. Figures and charts use synthetic data that reproduces the shape of the problem; they show no real customers, values or fields.',
      'case.key': 'Key technical judgment call', 'case.problem': 'Problem', 'case.context': 'Context',
      'case.solution': 'Solution and architecture', 'case.viz': 'Interactive visual', 'case.tools': 'Tools',
      'case.decisions': 'Key technical decisions', 'case.impact': 'Results and impact', 'case.learn': 'Lessons learned',
      'case.others': 'Other cases', 'case.colab': 'Open notebook in Colab',
      'arch.arch': 'Architecture', 'arch.flow': 'Workflow'
    }
  };

  window.t = function (key) { var v = window.UI[window.LANG][key]; return v == null ? window.UI.es[key] : v; };

  window.applyStaticI18n = function () {
    var d = document;
    d.documentElement.lang = window.LANG;
    d.querySelectorAll('[data-i18n]').forEach(function (el) { el.innerHTML = window.t(el.dataset.i18n); });
    d.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', window.t(el.dataset.i18nAria)); });
    var desc = d.querySelector('meta[name="description"]'); if (desc) desc.content = window.t('meta.desc');
    d.querySelectorAll('.lang-toggle [data-l]').forEach(function (s) { s.classList.toggle('on', s.dataset.l === window.LANG); });
  };
})();
