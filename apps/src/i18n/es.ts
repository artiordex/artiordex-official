/*
=============================================================================
파일명: es.ts
경로: apps/src/i18n/es.ts
목적: 공식 사이트의 스페인어 문구를 관리함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-27
=============================================================================
*/
import type { Messages } from './ko';

export const es: Messages = {
  nav: {
    breadcrumb: 'Ruta de navegación',
    home: 'Inicio',
    brand: 'Artiordex',
    title: 'Artiordex | IA que conecta datos y trabajo',
    skip: 'Saltar al contenido',
    main: 'Navegación principal',
    language: 'Elegir idioma',
    contact: 'Contacto',
    close: 'Cerrar menú',
    open: 'Abrir menú',
    all: 'Todas las páginas',
    submenu: (label: string) => `Submenú de ${label}`,
  },
  areas: {
    data: {
      title: 'Recopilación y gestión de datos',
      description:
        'Reúne páginas web y archivos adjuntos por fuente. Unifica los nombres de las columnas y los formatos de los datos y vincula cada proyecto con su organización.',
      example:
        'Agrupa las ayudas de varias entidades en una tabla y abre cada convocatoria desde el enlace al original.',
    },
    quality: {
      title: 'Calidad de los datos',
      description:
        'Compara las tablas y cifras extraídas con los documentos originales. Conecta las API públicas y las herramientas internas para localizar las diferencias en la fuente.',
      example:
        'Si la fecha límite de la convocatoria difiere de la del anexo, abre la página y la fila correspondientes para revisarlas.',
    },
    automation: {
      title: 'Automatización con IA',
      description:
        'Crea borradores y líneas de tiempo de vídeo a partir de material verificado. Divide las tareas recurrentes en pasos y guarda el historial de revisiones y aprobaciones.',
      example:
        'Rellena los requisitos en la plantilla del plan de negocio y envía a revisión las partidas presupuestarias que aún no tienen respaldo suficiente.',
    },
  },
  pages: {
    solutions: 'Soluciones',
    solutionsIntro: 'Encuentra las herramientas de IA de Artiordex para cada etapa de tu trabajo.',
    catalog: 'Ver soluciones',
    useCase: 'Caso práctico',
    business: 'Áreas',
    businessIntro: 'Recopilamos y verificamos información para que puedas usarla en tu trabajo diario.',
    technology: 'Tecnología',
    technologyIntro: 'Descubre cómo seguir cada dato desde la fuente original hasta el documento final.',
    analysis: 'Análisis de documentos',
    verification: 'Verificación de datos',
    agents: 'Agentes de IA',
    company: 'Empresa',
    companyIntro: 'Desarrollamos software de IA para gestionar los documentos y datos de las empresas.',
    overview: 'Quiénes somos',
    principles: 'Principios',
    identity: 'Nuestra marca',
    news: 'Novedades',
    newsIntro: 'Noticias e historias sobre la marca Artiordex.',
    updates: 'Noticias de la empresa',
    guides: 'Guías',
    contactIntro: 'Hablemos de cómo incorporar nuestras soluciones o colaborar en un proyecto.',
    email: 'Contacto por correo',
    faq: 'Preguntas frecuentes',
  },
  home: {
    explore: 'Accesos a productos',
    news: 'Noticias de Artiordex',
    allNews: 'Ver todas',
  },
  hero: {
    collect: {
      label: 'Datos',
      title: 'Varias fuentes,',
      accent: 'un solo borrador',
      detail: 'La IA de Artiordex reúne datos de la web y de tus documentos en un borrador con sus fuentes.',
      action: 'Ver productos',
    },
    automate: {
      label: 'Automatizar',
      title: 'La IA revisa.',
      accent: 'Tú decides.',
      detail:
        'La IA compara los documentos y marca las diferencias para que tu equipo se centre en las decisiones importantes.',
      action: 'Automatizar',
    },
    connect: {
      label: 'Conexión',
      title: 'Tus herramientas,',
      accent: 'conectadas',
      detail: 'Conecta las herramientas para recopilar, revisar y redactar en el orden que sigue tu equipo.',
      action: 'Tecnología',
    },
    name: 'Presentación de Artiordex',
    carousel: 'carrusel',
    example: 'Ver ejemplo',
    choose: 'Elegir escena',
    previous: 'Diapositiva anterior',
    play: 'Iniciar presentación',
    pause: 'Pausar presentación',
    next: 'Diapositiva siguiente',
  },
  products: {
    featured: 'Destacados',
    filter: 'Filtrar por área',
    all: 'Todas',
    inquiry: (name: string) => `Consulta sobre ${name}`,
    close: 'Cerrar detalles',
    input: 'Datos de entrada',
    output: 'Resultado',
    example: 'Ejemplo',
    contact: 'Consultar',
    kpick: {
      category: 'Recopilación web',
      description:
        'Recopila convocatorias e informes de la web. Guarda el texto y los archivos adjuntos junto con la URL original para volver a consultar la fuente.',
      input: 'URL públicas y criterios de búsqueda',
      output: 'Texto, adjuntos y URL originales',
      example: 'Guarda la convocatoria de una ayuda junto con su formulario de solicitud.',
    },
    kdq: {
      category: 'Control de calidad de datos',
      description:
        'Contrasta los valores y la estructura de las tablas con el original. Cada dato marcado te remite a la página y la fila correspondientes.',
      input: 'Originales, tablas y textos extraídos',
      output: 'Resultados y ubicación en la fuente',
      example: 'Señala las diferencias entre los plazos de la convocatoria y los de la tabla adjunta.',
    },
    kdoc: {
      category: 'Redacción y revisión',
      description:
        'Genera un borrador con tu plantilla y las fuentes revisadas. Comprueba las referencias de cada párrafo y edita las partes que requieren otra revisión.',
      input: 'Plantillas, fuentes y puntos de revisión',
      output: 'Borrador editable con referencias',
      example:
        'Cita la fuente de los requisitos en el plan de negocio y marca el presupuesto pendiente de revisión.',
    },
    kdata: {
      category: 'Preparación de datos',
      description:
        'Revisa los nombres de las columnas y los formatos de los valores en cada archivo. Unifica los datos antes de analizarlos.',
      output: 'Datos depurados e informe de diagnóstico',
      example: 'Unifica los nombres de las columnas y los formatos de fecha en los archivos mensuales.',
    },
    kgraph: {
      category: 'Exploración de datos públicos',
      description:
        'Explora las relaciones entre entidades, programas y datos públicos. Elige un tema para encontrar recursos vinculados al mismo proyecto.',
      input: 'Catálogos de datos abiertos, entidades y programas',
      output: 'Relaciones entre entidades, temas y datos',
      example: 'Encuentra las estadísticas publicadas por la entidad que gestiona la ayuda.',
    },
    kmcp: {
      category: 'Integración de API y herramientas',
      description:
        'Conecta las API públicas con herramientas locales. Elige las herramientas disponibles para cada proyecto y revisa las respuestas.',
      input: 'API públicas y herramientas MCP',
      output: 'Historial de llamadas y respuestas',
      example: 'Consulta una API de datos públicos autorizada para el proyecto y comprueba su respuesta.',
    },
    kflow: {
      category: 'Automatización de flujos y agentes',
      description:
        'Divide el trabajo recurrente en pasos y asígnalos a personas y agentes de IA. Registra la ejecución, las revisiones y la aprobación final.',
      input: 'Pasos, responsables y criterios de revisión',
      output: 'Historial y resultados de cada paso',
      example:
        'Tras la investigación y la redacción, pasa el borrador a otra persona para su revisión antes de solicitar la aprobación final.',
    },
    kmotion: {
      category: 'Producción y edición de vídeo',
      description:
        'Divide el guion en escenas, añade el material visual y crea un proyecto en el que puedas editar la duración y el orden de las escenas.',
      input: 'Guion, material visual y guion gráfico',
      output: 'Línea de tiempo editable',
      example:
        'Coloca las grabaciones de pantalla en la línea de tiempo según el guion de la presentación del producto.',
    },
  },
  workflow: {
    eligible: 'Requisitos',
    age: 'Empresas de hasta 3 años',
    page: 'Pág. 3',
    period: 'Plazo',
    dates: '1–31 de mayo',
    row: 'Anexo, fila 2',
    budget: 'Presupuesto',
    pending: 'Faltan las bases',
    review: 'Revisar',
    notice: 'Ayuda para emprender',
    attached: 'Convocatoria original y anexos',
    pdf: 'Bases de la ayuda',
    sheet: 'Fechas y documentos',
    form: 'Plantilla del plan de negocio',
    results: 'Revisión de requisitos',
    verified: '2 verificados · 1 pendiente',
    draft: 'Borrador del plan',
    overview: 'Resumen y requisitos',
    applicants: 'Las empresas con hasta tres años de actividad',
    timing: ' pueden presentar su solicitud del 1 al 31 de mayo.',
    checkBudget: 'Verifica las bases antes de completar el presupuesto',
    collect: 'Recopilar',
    collectDetails: 'Guarda la convocatoria, el calendario y la plantilla junto con la URL de origen.',
    verify: 'Verificar',
    verifyDetails:
      'Comprueba los requisitos y las fechas en el original. Deja las condiciones del presupuesto pendientes de revisión.',
    write: 'Redactar',
    writeDetails:
      'Cita las dos fuentes verificadas e indica qué falta por comprobar antes de redactar el presupuesto.',
    titleStart: 'De la convocatoria',
    titleEnd: 'al plan de negocio',
    steps: 'Etapas del proceso',
    sample: 'Ejemplo ficticio',
  },
  company: {
    areas: 'Áreas de trabajo',
    more: 'Ver más',
    related: 'Soluciones relacionadas',
    source: 'Conservar la fuente',
    sourceText:
      'Guardamos la URL junto con cada archivo y registramos dónde se encontró cada valor extraído.',
    compare: 'Mostrar las diferencias',
    compareText: 'Cuando los valores no coinciden, mostramos el dato que hay que revisar junto al original.',
    control: 'Las personas deciden',
    controlText:
      'La IA prepara el borrador. Las personas revisan las fuentes y comparten sus comentarios y aprobaciones con quien continúa el trabajo.',
    title: 'De la fuente al documento final',
    mission:
      'En Artiordex creamos herramientas de IA que ayudan a los equipos a buscar información, comprobar cifras y redactar documentos.',
    purpose:
      'Cada cifra de un informe tiene un origen. Diseñamos nuestras herramientas para que quien reciba el borrador pueda ver de dónde sale cada dato y cómo se verificó.',
    business: 'Nuestras áreas',
    owl: 'El búho de Artiordex combina un plumaje azul, un ala blanca y dos ojos inconfundibles en una figura sencilla.',
    brand: 'Conoce la marca',
  },
  technology: {
    analysis:
      'Identificamos las filas, las columnas y el orden de los párrafos. Cada valor extraído conserva su página y posición de origen.',
    analysisExample:
      'Cada requisito remite al pasaje de la convocatoria o a la fila del anexo donde aparece.',
    verification:
      'Comparamos valores y formatos entre documentos para que puedas empezar la revisión por las diferencias.',
    verificationExample:
      'Si un documento expresa el presupuesto en wones y otro en miles de wones, puedes revisar las dos versiones en paralelo.',
    agents:
      'Asigna la recopilación y la redacción a los agentes de IA y deja la revisión y la aprobación en manos del equipo.',
    agentsExample: 'Envía las partes del plan sin fuente identificada a la persona encargada de la revisión.',
    stop: 'Detener animación',
    play: 'Reproducir animación',
    example: 'Ver caso práctico',
  },
  news: {
    siteTitle: 'Encuentra soluciones por área en nuestra nueva web',
    siteIntro:
      'La web de Artiordex presenta tres áreas de trabajo que abarcan la recopilación y gestión de datos, el control de calidad y la automatización con IA.',
    siteDetails:
      'Elige un área en «Soluciones». Al abrir un producto verás qué datos necesita, qué resultados ofrece y un ejemplo de uso.',
    solutions: 'Explorar soluciones',
    owlTitle: 'Conoce al búho de Artiordex',
    owlIntro:
      'Hemos incorporado el búho a la web de Artiordex. Lo verás tanto en la esquina superior izquierda de la página como en la pestaña del navegador.',
    owlDetails:
      'El plumaje pasa del azul intenso al celeste. Los ojos y el ala son blancos, y el relleno del ala permite distinguirla incluso sobre un fondo oscuro.',
    identity: 'Nuestra marca',
    update: 'Noticia',
    guide: 'Guía',
    back: 'Todas las noticias',
  },
  grant: {
    title: 'De la convocatoria al primer borrador en tres pasos',
    first:
      'Tomemos como ejemplo una ayuda ficticia para empresas emergentes. Usa Kpick para guardar la convocatoria, el calendario y la plantilla del plan junto con la URL original.',
    second:
      'Con KDQ, comprueba los requisitos en la página tres y la fecha límite en la segunda fila del anexo. Deja el presupuesto pendiente hasta disponer de las bases detalladas.',
    third:
      'Con Kdoc, incorpora los requisitos verificados al plan de negocio. Sigue las referencias numeradas para consultar la fuente de cada afirmación.',
    action: 'Probar el ejemplo',
  },
  contact: {
    title: '¿Qué te gustaría automatizar?',
    description: 'Cuéntanos qué tareas repite tu equipo. Te ayudamos a elegir por dónde empezar.',
    action: 'Escríbenos',
    choose: '¿Cómo elijo un producto?',
    chooseAnswer:
      'Describe el formato de los archivos, la tarea que se repite y el resultado que necesitas. Por ejemplo, quizá quieras extraer los requisitos de varias convocatorias en PDF y reunirlos en una tabla.',
    files: '¿Necesito adjuntar los archivos originales?',
    filesAnswer:
      'Para el primer contacto basta con describir la tarea y los tipos de archivo. No adjuntes documentos con datos personales ni información confidencial.',
    together: '¿Hay un ejemplo de cómo combinar las soluciones?',
    togetherAnswer:
      'En el caso práctico de «Soluciones» verás cómo recopilar convocatorias con Kpick, comprobar las fuentes con KDQ y redactar el borrador con Kdoc.',
    instructions: 'Indica en el correo tu organización, la tarea y el resultado que necesitas.',
    copy: 'Copiar dirección de correo',
    copied: 'Dirección copiada',
    copyManually: 'Selecciona y copia la dirección anterior',
    faq: 'Preguntas frecuentes',
    example: 'Ver ejemplo',
  },
  footer: {
    links: 'Navegación del pie de página',
    quick: 'Accesos rápidos',
    top: 'Volver arriba',
    rights: 'Todos los derechos reservados.',
  },
  meta: {
    description:
      'Artiordex desarrolla software de IA para recopilar información web, verificar datos y redactar documentos.',
  },
  insights: {
    title: 'Ideas',
    description: 'Ejemplos prácticos para verificar datos y simplificar las tareas repetitivas.',
    all: 'Todas las ideas',
    checks: 'Verificación',
    workflows: 'Automatización',
  },
  units: {
    title: '¿Mismo presupuesto, cifras distintas?',
    first:
      'La convocatoria indica 3.000.000 de wones, pero el anexo muestra 3.000. Antes de editar la celda, comprueba la unidad que aparece encima de la tabla.',
    second:
      'Si la tabla está en miles de wones, las cantidades coinciden. Multiplica 3.000 por 1.000 en otra columna y conserva el valor y la unidad originales para que el equipo pueda revisar el cálculo.',
    third:
      'Si falta la unidad, deja la conversión pendiente. Anota la página y la fila y marca la cifra para su revisión.',
  },
  handoff: {
    title: '¿Cuándo revisar un borrador de IA?',
    first:
      'Imagina que compartes convocatorias con tu equipo cada semana. Automatiza la recopilación de títulos, enlaces y plazos e incluye una revisión antes de enviar la lista.',
    second:
      'Si el plazo del anexo difiere del de la convocatoria, muestra ambas fechas con sus fuentes. Quien revise puede buscar una rectificación y anotar qué fecha eligió y por qué.',
    third:
      'Deja en una lista las convocatorias pendientes de confirmar. La semana siguiente, empieza por esa lista para evitar releer todas las convocatorias.',
  },
  film: {
    kinetic: ['Simplificar', 'lo complejo.', 'Aclarar', 'lo incierto.', 'Pasar de la idea', 'a la acción.', 'Detectamos brechas', 'en la sociedad.', 'Con tecnología cambiamos el día a día.'],
    title: 'Vídeo de marca de Artiordex',
    chapters: 'Elegir escena',
    captions: [
      'El mundo está lleno\nde información.',
      'Conectamos datos\nde distintas fuentes.',
      'Información más\nfiable y clara.',
      'El trabajo complejo,\nmás sencillo.',
      'Unimos tecnologías\npara abrir posibilidades.',
      'Conectamos datos.\nTransformamos el trabajo.',
    ],
    play: 'Reproducir vídeo de marca',
    pause: 'Pausar vídeo de marca',
    replay: 'Volver a reproducir el vídeo',
    expand: 'Ver en pantalla completa',
    collapse: 'Salir de pantalla completa',
    owlTitle: 'Animación del búho de Artiordex',
    owlChapters: [
      'Despertar',
      'Abrir las alas',
      'Volar entre datos',
      'Conectar información',
      'Volver al símbolo',
      'Despertar de nuevo',
    ],
    dustTitle: 'El búho de Artiordex en movimiento',
    dustChapters: [
      'Logotipo',
      'Dispersión de partículas',
      'Ondas de partículas',
      'Vuelo en espiral',
      'Se reúnen en el búho',
      'Logotipo restaurado',
    ],
    liveTitle: 'De los datos a la estrategia | Artiordex',
    liveCaptions: [
      'Reunir datos\nen un solo lugar',
      'Con IA, detectar\npatrones clave',
      'Automatizar\nlos informes',
      'Diseñar estrategia\nen equipo',
      'Artiordex',
    ],
    decisionTitle: 'De los datos a la decisión | Artiordex',
    decisionCaptions: [
      'Reunir la\ninformación',
      'Detectar patrones\nen los datos',
      'Comparar\nposibilidades',
      'Diseñar estrategia\nen equipo',
      'Artiordex',
    ],
    decisionSteps: ['Validar mercado', 'Proyecto piloto', 'Ampliar negocio'],
  },
};
