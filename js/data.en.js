/* =========================================================
   English content. Mirrors js/data.js (Spanish): same ids,
   order and fields. If you edit a project in one file,
   update the other one too.
   ========================================================= */

window.CONFIG_EN = {
  mailSubject: 'Contact from your portfolio',
  mailBody: 'Hi Luis,\n\nI saw your portfolio and would like to talk about:\n\n- \n\nBest regards,\n'
};

window.CATEGORIAS_EN = {
  analitica: 'Analytics',
  ingenieria: 'Data engineering',
  ciencia: 'Data science',
  ia: 'AI'
};

window.PROYECTOS_EN = [
  {
    titulo: 'Customer observability in the web portal migration',
    resumen: 'Dashboards and an attribution funnel to understand how customers move from the old portal to the new one, and why some go back.',
    tags: ['Power BI', 'DAX', 'SQL', 'Funnel', 'Storytelling'],
    problema: 'The organization launched a new transactional portal but had no single view of how customers were adopting it: how many logged in successfully, how many failed to sign in, which modules they used and, above all, how many went back to the old portal.',
    contexto: 'A leading pension fund manager in Colombia with millions of members, two portals running side by side during the migration, and several communication campaigns (migration, certificates, B2Link) pushing traffic to the new portal without clear measurement of their effect.',
    solucion: [
      'Data model unifying authentication and navigation events by customer and portal.',
      'Dashboards for successful/failed logins, users per portal and events per module.',
      'Behavioral segments: users returning to the old portal and recurring users (active in ≥ 8 of the last 10 months).',
      'Attribution funnel into the new portal by campaign type: customers reached → opens → clicks → sign-in.',
      'Executive presentation diagnosing the return to the old portal, with recommendations.'
    ],
    arquitectura: [
      { lane: 'Sources', nodes: [{ t: 'Authentication logs', s: 'old / new portal', k: 'src' }, { t: 'Campaigns', s: 'sends · opens · clicks', k: 'src' }] },
      { lane: 'Modeling', nodes: [{ t: 'SQL · staging', s: 'cleaning and keys', k: 'proc' }] },
      { lane: 'Semantic', nodes: [{ t: 'Power BI model', s: 'DAX measures · segments', k: 'store' }] },
      { lane: 'Consumption', nodes: [{ t: 'Dashboards', s: 'daily operations', k: 'out' }, { t: 'Executive deck', s: 'diagnosis', k: 'out' }] }
    ],
    herramientas: ['SQL', 'Power BI', 'DAX', 'Dimensional modeling', 'Executive storytelling'],
    decisiones: [
      { t: 'Define “recurring” as ≥ 8 of 10 months', d: 'A strict definition separates real habit from occasional use and keeps segments comparable month over month.' },
      { t: 'Attribution by campaign type, not by piece', d: 'Grouping into migration / certificate / B2Link / no campaign gives funnels with enough volume and an executive-level reading.' },
      { t: 'Separate login failure from abandonment', d: 'A customer who returns to the old portal because of a technical error needs a different action than one who returns out of habit.' }
    ],
    impacto: [
      { b: '1 view', d: 'of the migration, shared by business and technology' },
      { b: '4 funnels', d: 'comparable by campaign type' },
      { b: 'Diagnosis', d: 'of the return to the old portal presented to leadership' }
    ],
    aprendizajes: [
      'A good segment (recurring, returning) is worth more than ten charts.',
      'An executive presentation is designed from the decision it should enable, not from the data available.'
    ]
  },
  {
    titulo: 'Sales adoption dashboard (agents and advisors)',
    resumen: 'Redesign of a Power BI dashboard to answer 12 business questions about real adoption, churn risk and consistency of the sales force.',
    tags: ['Power BI', 'DAX', 'Cohorts', 'KPIs'],
    problema: 'The previous dashboard showed many metrics but did not answer what the business actually asked: who is really using the tool? who has assigned contracts but no activity? is adoption sustained over time?',
    contexto: 'A sales force with different roles (agents and financial advisors) using a digital customer-management tool with a Contigo → Pipeline 2 flow.',
    solucion: [
      'Gathering of 12 business questions and mapping each one to a measure or visual.',
      'Active users by role, and assigned contracts vs. activity to flag churn risk.',
      'Contigo → Pipeline 2 funnel and weekly first-use cohorts.',
      'KPIs for target population, real adoption and consistency (active in 3 of the last 4 weeks), with custom DAX measures.'
    ],
    arquitectura: [
      { lane: 'Sources', nodes: [{ t: 'Tool events', s: 'usage per user', k: 'src' }, { t: 'Contract assignment', s: 'book per advisor', k: 'src' }] },
      { lane: 'Modeling', nodes: [{ t: 'Calendar table', s: 'ISO weeks', k: 'proc' }, { t: 'User / role dim.', s: 'target population', k: 'proc' }] },
      { lane: 'Measures', nodes: [{ t: 'DAX', s: 'adoption · consistency · cohorts', k: 'store' }] },
      { lane: 'Consumption', nodes: [{ t: '12 questions', s: 'one page per question', k: 'out' }] }
    ],
    herramientas: ['Power BI', 'DAX', 'Star schema', 'Cohort analysis'],
    decisiones: [
      { t: 'Design from questions, not from fields', d: 'Every visual exists because it answers one of the 12 questions; anything that answered none was removed.' },
      { t: 'Consistency = 3 of the last 4 weeks', d: 'Separates sustained adoption from spikes driven by training or campaigns.' },
      { t: 'Weekly instead of monthly cohorts', d: 'The sales cycle is short: weekly cohorts show decay early enough to act.' }
    ],
    impacto: [
      { b: '12/12', d: 'business questions with a direct answer' },
      { b: 'Alerts', d: 'for churn risk per advisor' },
      { b: 'Less noise', d: 'a shorter dashboard focused on decisions' }
    ],
    aprendizajes: [
      'An “active” metric without a time window misleads: consistency is what predicts adoption.',
      'Well-named DAX measures are living documentation of the business.'
    ]
  },
  {
    titulo: 'Withdrawals: user behavior step by step',
    resumen: 'Funnel of the withdrawal flow: attempts, success/failure, PIN validation, bank account or check enrollment, explicit exit, abandonment and furthest step reached.',
    tags: ['Power BI', 'SQL', 'Funnel', 'UX analytics'],
    problema: 'The digital withdrawal flow had a lower completion rate than expected, but nobody knew at which step users dropped off or whether they left by choice or because of friction.',
    contexto: 'A transactional process with several steps and security validations (PIN, bank account or check enrollment).',
    solucion: [
      'Rebuilding each user’s session from events to get the furthest step reached.',
      'Classifying how each attempt ends: success, technical failure, explicit exit or silent abandonment.',
      'Dashboard with a step funnel, PIN validation rate and chosen payment method.'
    ],
    arquitectura: [
      { lane: 'Sources', nodes: [{ t: 'Flow events', s: 'step · result', k: 'src' }] },
      { lane: 'Sessionizing', nodes: [{ t: 'SQL', s: 'max step · outcome', k: 'proc' }] },
      { lane: 'Model', nodes: [{ t: 'Power BI', s: 'funnel · rates', k: 'store' }] },
      { lane: 'Consumption', nodes: [{ t: 'Product / UX', s: 'prioritize fixes', k: 'out' }] }
    ],
    herramientas: ['SQL (window functions)', 'Power BI', 'DAX'],
    decisiones: [
      { t: '“Furthest step” as the core metric', d: 'Lets incomplete attempts be compared without relying on an exit event being logged.' },
      { t: 'Tell explicit exit apart from abandonment', d: 'Leaving through a button is a decision; closing the tab is usually friction. They call for different actions.' }
    ],
    impacto: [
      { b: 'Critical step', d: 'identified with evidence to prioritize UX improvements' },
      { b: '4 outcomes', d: 'per attempt instead of just “success / no success”' }
    ],
    aprendizajes: [
      'A missing event is data too: abandonment is inferred, not logged.'
    ]
  },
  {
    titulo: 'Digital portal health: risk thresholds per module',
    decisionClave: 'Thresholds weren’t set “by eye”: each module gets a health score that weights effectiveness and time efficiency, and the risk cut-offs come from the normal distribution of those scores (μ − 1σ and μ − 2σ). An alert means “this module left its expected behavior”, not “someone picked a number”.',
    resumen: 'Alerting system for the health of the digital assets’ modules: a weighted score of effectiveness and time efficiency, with risk thresholds defined statistically from the normal distribution.',
    tags: ['Statistics', 'Normal distribution', 'SQL', 'Python', 'Alerts'],
    problema: 'There was no objective way to know when a portal module was at risk. Problems surfaced through complaints or manual reviews, and every team had its own idea of what a “bad day” looked like.',
    contexto: 'A transactional portal with many modules (balance inquiries, certificates, contributions, withdrawals, data updates, etc.) with very different volumes and response times, which made a single fixed threshold useless.',
    solucion: [
      'Effectiveness per module: share of operations that complete successfully.',
      'Time efficiency per module: how fast the operation completes against its reference time.',
      'Health score: weighting of normalized effectiveness and efficiency on a single scale comparable across modules.',
      'Fitting the normal distribution of the scores to get μ and σ, and defining cut-offs: healthy (≥ μ − 1σ), under watch (between μ − 1σ and μ − 2σ) and at risk (< μ − 2σ).',
      'Automatic alert when a module falls into the risk zone, with detail on whether the issue is effectiveness, time or both.'
    ],
    arquitectura: [
      { lane: 'Sources', nodes: [{ t: 'Portal events', s: 'result per operation', k: 'src' }, { t: 'Timings', s: 'duration per operation', k: 'src' }] },
      { lane: 'Metrics', nodes: [{ t: 'Effectiveness', s: '% success per module', k: 'proc' }, { t: 'Efficiency', s: 'time vs. reference', k: 'proc' }] },
      { lane: 'Score', nodes: [{ t: 'Weighting', s: 'w·effect. + (1−w)·effic.', k: 'proc' }] },
      { lane: 'Thresholds', nodes: [{ t: 'Normal distribution', s: 'μ − 1σ · μ − 2σ', k: 'store' }] },
      { lane: 'Output', nodes: [{ t: 'Alerts', s: 'module at risk', k: 'out' }, { t: 'Dashboard', s: 'health per module', k: 'out' }] }
    ],
    herramientas: ['SQL', 'Python', 'Statistics (normal distribution, z-score)', 'Power BI'],
    decisiones: [
      { t: 'Two dimensions: effectiveness and time efficiency', d: 'A module can respond correctly but slowly, or fast but with errors. Measuring only one dimension hid half of the problems.' },
      { t: 'Weight instead of alerting per metric', d: 'A single health score allows comparing very different modules and cuts the noise of duplicate alerts.' },
      { t: 'Cut-offs from the normal distribution', d: 'μ − 1σ and μ − 2σ turn “risk” into a statistical, explainable and reproducible definition instead of arbitrary per-module thresholds.' }
    ],
    impacto: [
      { b: '1 criterion', d: 'shared and objective for the health of every module' },
      { b: '3 levels', d: 'healthy, under watch and at risk' },
      { b: 'Early alert', d: 'before the problem arrives as a complaint' }
    ],
    aprendizajes: [
      'A threshold backed by statistics gets debated far less than one chosen by intuition.',
      'The weights are a business decision: they must be agreed upon and documented.'
    ]
  },
  {
    titulo: 'AI agent for one-off contributions, with a benchmark',
    resumen: 'An agent that answers business questions (counts, amounts, success/error rates, channel) about events whose data was embedded in free text, evaluated with a custom benchmark.',
    tags: ['LLM', 'Agents', 'SQL', 'Evaluation', 'Regex'],
    problema: 'The business kept asking recurring questions about one-off contributions that required an analyst every time. On top of that, the amount and contract were embedded in free-text fields, making any ad hoc query fragile.',
    contexto: 'Semi-structured transactional events; business users without SQL.',
    solucion: [
      'An extraction layer that normalizes amount and contract from text into typed columns.',
      'An agent with scoped tools (parameterized queries) for counts, amounts, success/error rates and channel.',
      'A benchmark of questions with expected answers, run on every change to measure accuracy by question type.'
    ],
    arquitectura: [
      { lane: 'Data', nodes: [{ t: 'Events', s: 'text with amount/contract', k: 'src' }] },
      { lane: 'Preparation', nodes: [{ t: 'Extraction', s: 'regex + validation', k: 'proc' }] },
      { lane: 'Agent', nodes: [{ t: 'LLM + tools', s: 'parameterized SQL', k: 'proc' }, { t: 'Benchmark', s: 'questions · expected', k: 'sec' }] },
      { lane: 'Use', nodes: [{ t: 'Business', s: 'natural-language question', k: 'out' }] }
    ],
    herramientas: ['LLM', 'Python', 'SQL', 'Regular expressions', 'Offline evaluation'],
    decisiones: [
      { t: 'Scoped tools instead of free-form SQL', d: 'Reduces hallucinations and risk: the agent picks and parameterizes validated queries.' },
      { t: 'Clean before asking', d: 'Extracting amount and contract into typed columns fixed most errors before touching the prompt.' },
      { t: 'Benchmark as the acceptance criterion', d: 'Every prompt or tool change is compared against the previous version by question type.' }
    ],
    impacto: [
      { b: 'Self-service', d: 'for recurring business questions' },
      { b: 'Measurable quality', d: 'by question type, version over version' }
    ],
    aprendizajes: [
      'Without a benchmark, “it works” is just an opinion.',
      'An agent’s biggest improvement usually comes from the data, not the model.'
    ]
  },
  {
    titulo: 'Ingestion pipeline Qualtrics → Databricks',
    resumen: 'Azure Data Factory consumes the Qualtrics export API with asynchronous polling, the token in Key Vault, and a daily load to parquet in the bronze layer.',
    tags: ['Azure Data Factory', 'REST API', 'Key Vault', 'ADLS Gen2', 'Parquet'],
    problema: 'Survey responses were downloaded by hand, which prevented crossing them with digital behavior and caused delays and errors.',
    contexto: 'The Qualtrics API exports responses asynchronously: you request the export, poll its progress, and then download a file.',
    solucion: [
      'ADF pipeline: export POST → polling by progressId until complete → download by fileId.',
      'API token stored in Azure Key Vault and read at runtime (no secrets in the pipeline).',
      'Daily full-refresh load to parquet in the bronze layer of ADLS Gen2, available to Databricks.'
    ],
    arquitectura: [
      { lane: 'Source', nodes: [{ t: 'Qualtrics API', s: 'export-responses', k: 'src' }, { t: 'Key Vault', s: 'API token', k: 'sec' }] },
      { lane: 'Orchestration', nodes: [{ t: 'ADF · POST', s: 'create export', k: 'proc' }, { t: 'ADF · Until', s: 'poll progressId', k: 'proc' }] },
      { lane: 'Download', nodes: [{ t: 'ADF · GET', s: 'file by fileId', k: 'proc' }] },
      { lane: 'Lakehouse', nodes: [{ t: 'ADLS Gen2', s: 'bronze · parquet', k: 'store' }] },
      { lane: 'Consumption', nodes: [{ t: 'Databricks', s: 'silver / gold', k: 'out' }] }
    ],
    herramientas: ['Azure Data Factory', 'REST API', 'Azure Key Vault', 'ADLS Gen2', 'Parquet', 'Databricks'],
    decisiones: [
      { t: 'Daily full refresh', d: 'The volume allows it and it removes the complexity of detecting edited responses; to be revisited as volume grows.' },
      { t: 'Polling with a limit and a wait', d: 'The Until loop has a timeout and waits between checks so it neither floods the API nor leaves runs hanging.' },
      { t: 'Secrets out of the code', d: 'The token lives in Key Vault and is accessed with a managed identity.' }
    ],
    impacto: [
      { b: '0 manual', d: 'downloads: automatic daily load' },
      { b: 'Surveys + behavior', d: 'can now be joined in the lakehouse' }
    ],
    aprendizajes: [
      'Asynchronous APIs require thinking about states, timeouts and retries from the design stage.'
    ]
  },
  {
    titulo: 'Digital radar: a digital KPI API',
    resumen: 'A service that exposes digital-asset indicators as an API, built with Claude Code and the Databricks CLI on a stg → fct model.',
    tags: ['API', 'Databricks CLI', 'Claude Code', 'Azure App Service'],
    problema: 'Every team requested the same digital indicators through different channels (emails, extracts, dashboards). There was no single, versioned source other systems could consume.',
    contexto: 'Multiple digital platforms (portals and apps) with events in the lakehouse; a need to expose metrics to other teams without giving them direct table access.',
    solucion: [
      'Layered model: staging per platform and fact tables with a common channel parameter.',
      'API published on Azure App Service with a managed identity to access the data.',
      'AI-assisted development (Claude Code) and automation with the Databricks CLI.',
      'A lightweight panel to explore indicators by platform.'
    ],
    arquitectura: [
      { lane: 'Events', nodes: [{ t: 'Digital platforms', s: 'portals · apps', k: 'src' }] },
      { lane: 'Databricks', nodes: [{ t: 'stg_*', s: 'per platform', k: 'proc' }, { t: 'fct_*', s: 'channel column', k: 'store' }] },
      { lane: 'Service', nodes: [{ t: 'API', s: 'App Service', k: 'proc' }, { t: 'Managed identity', s: 'no secrets', k: 'sec' }] },
      { lane: 'Consumption', nodes: [{ t: 'Teams / panel', s: 'radar by channel', k: 'out' }] }
    ],
    herramientas: ['Databricks', 'Databricks CLI', 'SQL', 'REST API', 'Azure App Service', 'Claude Code'],
    decisiones: [
      { t: 'An API instead of more dashboards', d: 'A versioned data contract scales better than copies of metrics in every team.' },
      { t: 'Managed identity', d: 'The service reads data without stored credentials.' },
      { t: 'AI as copilot, with review', d: 'Claude Code speeds up development; every change goes through a pull request and review.' }
    ],
    impacto: [
      { b: 'Ongoing', d: 'new platforms are added as just another channel' },
      { b: '1 contract', d: 'of data for several consumers' }
    ],
    aprendizajes: [
      'Designing the “channel” parameter from day one made adding new platforms trivial.'
    ]
  },
  {
    titulo: 'Segmentation and classification with e-commerce logs',
    resumen: 'Final Data Science project with the public e-commerce-website-logs dataset (Kaggle): EDA, cleaning, KMeans and a comparison of classification models for marketing.',
    tags: ['Python', 'pandas', 'scikit-learn', 'KMeans', 'Colab'],
    problema: 'What kinds of visitors does an e-commerce site have, and can we anticipate which segment a new visitor belongs to in order to personalize campaigns?',
    contexto: 'Public Kaggle dataset with browsing logs (sessions, duration, pages, device, country, sales).',
    solucion: [
      'EDA and cleaning: types, nulls, outliers and session-level derived features.',
      'Segmentation with KMeans; choosing k with the elbow method and silhouette score.',
      'Segment classification model comparing at least two sub-models (e.g. decision tree vs. random forest).',
      'Translating segments into marketing actions.'
    ],
    arquitectura: [
      { lane: 'Data', nodes: [{ t: 'Kaggle', s: 'e-commerce-website-logs', k: 'src' }] },
      { lane: 'Preparation', nodes: [{ t: 'EDA + cleaning', s: 'pandas', k: 'proc' }] },
      { lane: 'Models', nodes: [{ t: 'KMeans', s: 'segments', k: 'proc' }, { t: 'Classifiers', s: 'comparison', k: 'proc' }] },
      { lane: 'Output', nodes: [{ t: 'Marketing actions', s: 'per segment', k: 'out' }] }
    ],
    herramientas: ['Python', 'pandas', 'scikit-learn', 'matplotlib / seaborn', 'Google Colab'],
    decisiones: [
      { t: 'Scale before KMeans', d: 'KMeans relies on distances: without standardizing, the widest-range feature dominates the segments.' },
      { t: 'Compare models on the same split', d: 'Same train/test split and cross-validation so the comparison is fair.' }
    ],
    impacto: [
      { b: 'Public', d: 'reproducible notebook on Colab' },
      { b: 'Segments', d: 'with a profile and suggested marketing action' }
    ],
    aprendizajes: [
      'Segmentation is only useful if every segment has a name and an action.'
    ]
  },
  {
    titulo: 'Data technical mentor skill',
    resumen: 'A custom skill for an AI assistant with an evolving flow: problem statement → specification in a living document → step-by-step progress → conclusions.',
    tags: ['AI', 'Prompting', 'Spec-driven', 'Documentation'],
    problema: 'Using AI conversationally produced useful but scattered answers: no agreed specification, no memory of progress and no reusable conclusions.',
    contexto: 'My own learning process and data projects, aiming to work the way I would with a senior architect or tech lead.',
    solucion: [
      'A skill that only activates on explicit invocation so it doesn’t interfere with everyday questions.',
      'A four-phase flow: problem statement → agreed specification in a living document → step-by-step progress → conclusions.',
      'The living document is the source of truth: decisions, assumptions and open items are recorded.'
    ],
    arquitectura: [
      { lane: '1', nodes: [{ t: 'Problem', s: 'problem and goal', k: 'src' }] },
      { lane: '2', nodes: [{ t: 'Specification', s: 'living document', k: 'store' }] },
      { lane: '3', nodes: [{ t: 'Step by step', s: 'implement · validate', k: 'proc' }] },
      { lane: '4', nodes: [{ t: 'Conclusions', s: 'lessons learned', k: 'out' }] }
    ],
    herramientas: ['Claude Code', 'Skills', 'Markdown', 'Spec-driven development'],
    decisiones: [
      { t: 'Explicit activation', d: 'Keeps mentor mode from triggering on everyday questions.' },
      { t: 'Specification before code', d: 'Agreeing on the what and the why reduces rework and leaves a trail.' }
    ],
    impacto: [
      { b: 'Method', d: 'repeatable for data projects with AI' },
      { b: 'Traceability', d: 'of decisions in every project' }
    ],
    aprendizajes: [
      'AI performs better when you give it a process, not just a question.'
    ]
  }
];

window.STACK_EN = [
  { grupo: 'SQL and modeling', items: [['SQL (window functions, CTEs)', 'advanced'], ['Dimensional modeling', 'advanced'], ['Spark SQL', 'intermediate']] },
  { grupo: 'Python', items: [['pandas', 'advanced'], ['scikit-learn', 'intermediate'], ['Automation / APIs', 'intermediate']] },
  { grupo: 'BI and visualization', items: [['Power BI', 'advanced'], ['DAX', 'advanced'], ['Executive storytelling', 'advanced']] },
  { grupo: 'Azure', items: [['Azure Data Factory', 'intermediate'], ['ADLS Gen2', 'intermediate'], ['Key Vault / managed identity', 'intermediate'], ['App Service', 'learning']] },
  { grupo: 'Databricks', items: [['Lakehouse (bronze/silver/gold)', 'intermediate'], ['Databricks CLI', 'intermediate'], ['Parquet / Delta', 'intermediate']] },
  { grupo: 'APIs and services', items: [['Consuming REST APIs', 'advanced'], ['Designing data APIs', 'learning'], ['Git and pull requests', 'intermediate']] },
  { grupo: 'Machine Learning', items: [['Statistical thresholds (normal, z)', 'intermediate'], ['Clustering (KMeans)', 'intermediate'], ['Classification', 'intermediate']] },
  { grupo: 'AI and agents', items: [['Tool-using agents', 'intermediate'], ['Evaluation / benchmarks', 'intermediate'], ['AI-assisted development (Claude Code)', 'advanced']] }
];

window.RUTA_EN = [
  { when: 'Foundation', titulo: 'Systems Technology degree', d: 'Fundamentals of programming, databases and development.', tags: ['Programming', 'Databases'] },
  { when: 'Analyst', titulo: 'Data analyst · digital assets', d: 'Adoption dashboards, portal migration and transactional behavior at a leading pension fund manager in Colombia.', tags: ['SQL', 'Power BI', 'DAX'] },
  { when: 'Engineering', titulo: 'Pipelines and lakehouse on Azure', d: 'API ingestion with Data Factory, Key Vault and Databricks; bronze/silver/gold layers.', tags: ['ADF', 'Databricks', 'ADLS'] },
  { when: 'Now', titulo: 'Applied AI, APIs and Software Engineering', d: 'Agents with benchmarks, the digital radar as an API, and a bachelor’s in Software Engineering in progress.', tags: ['Agents', 'APIs', 'Software Eng.'] },
  { when: 'Next', titulo: 'Hybrid Data Engineer / Data Scientist', d: 'Leading high-value projects: data services and APIs, lightweight MLOps and improvements to digital assets.', tags: ['Data services', 'MLOps', 'Technical leadership'] }
];
