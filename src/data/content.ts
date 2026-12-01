export interface EventCase {
  id: string;
  organization: string;
  sector: string;
  location: string;
  focus: string;
  summary: string;
  outcomes: string[];
  photos: {
    src: string;
    caption: string;
  }[];
  folderHint: string;
}

export const EVENT_CASES: EventCase[] = [
  {
    id: 'bbva-aliadas',
    organization: 'BBVA Aliadas',
    sector: 'Banca & Liderazgo Femenino',
    location: 'Conferencia & Capacitación',
    focus: 'IA aplicada, marketing y ventas con inteligencia artificial',
    summary:
      'Conferencia y sesión práctica con empresarias y líderes de negocio enfocada en cómo usar inteligencia artificial, marketing estratégico y sistemas de venta para escalar sus resultados.',
    outcomes: [
      'Posicionamiento de marca y mensajes que venden',
      'Ventas usando IA: prospección y seguimiento práctico',
      'Estrategia de adquisición y pauta para atraer clientes',
    ],
    photos: [
      {
        src: '/images/eventos/bbva-aliadas/04.jpg',
        caption: 'Aliadas BBVA Puebla — "Que te conozcan, que te compren, que vuelvan"',
      },
      {
        src: '/images/eventos/bbva-aliadas/06.jpg',
        caption: 'Aliadas BBVA Guadalajara — Ponencia en patio central',
      },
      {
        src: '/images/eventos/bbva-aliadas/05.jpg',
        caption: 'Carolina Dorantes en escenario Aliadas BBVA',
      },
    ],
    folderHint: '/public/images/eventos/bbva-aliadas/',
  },
  {
    id: 'coparmex-mexicali',
    organization: 'Coparmex Mexicali',
    sector: 'Organismo Empresarial',
    location: 'Mexicali, B.C.',
    focus: 'Capacitación en IA, marketing, ventas y pauta',
    summary:
      'Conferencia y entrenamiento intensivo con socios y empresarios de Coparmex sobre cómo integrar inteligencia artificial en marketing, pauta digital y procesos comerciales reales.',
    outcomes: [
      'Uso práctico de IA en marketing y creación de oferta',
      'Estructura de pauta digital enfocada en prospectos calificados',
      'Procesos de venta asistidos por IA para equipos comerciales',
    ],
    photos: [
      {
        src: '/images/eventos/coparmex-mexicali/01.jpg',
        caption: 'ELEVA MXL 2026 Coparmex Mexicali — El futuro del trabajo e IA',
      },
      {
        src: '/images/eventos/coparmex-mexicali/02.jpg',
        caption: 'Lino Romero en ELEVA MXL 2026 Coparmex Mexicali',
      },
    ],
    folderHint: '/public/images/eventos/coparmex-mexicali/',
  },
  {
    id: 'odontosur',
    organization: 'Odontosur',
    sector: 'Salud & Servicios Especializados',
    location: 'Capacitación Ejecutiva',
    focus: 'Marketing, pauta digital y ventas con IA',
    summary:
      'Sesión intensiva orientada a multiplicar la captación y conversión de pacientes mediante pauta efectiva, marketing claro y automatización comercial con IA.',
    outcomes: [
      'Campañas de pauta diseñadas para agendar citas reales',
      'Guiones y respuestas comerciales potenciadas con IA',
      'Embudo y seguimiento en CRM sin pérdida de prospectos',
    ],
    photos: [
      {
        src: '/images/eventos/odontosur/01-hd.jpg',
        caption: 'Ejercicios prácticos con ChatGPT y marketing digital en Odontosur',
      },
      {
        src: '/images/eventos/odontosur/02-hd.jpg',
        caption: 'Sesión de Marketing Digital y Marca Personal en Odontosur',
      },
    ],
    folderHint: '/public/images/eventos/odontosur/',
  },
  {
    id: 'colegio-greenvil',
    organization: 'Colegio Greenville',
    sector: 'Educación & Dirección Institucional',
    location: 'Conferencia & Taller',
    focus: 'Inteligencia artificial, marketing educativo y captación',
    summary:
      'Capacitación práctica para equipo directivo y comercial enfocada en inteligencia artificial aplicada, comunicación de valor, pauta digital y conversión de inscripciones.',
    outcomes: [
      'Herramientas de IA para productividad y marketing educativo',
      'Estrategia de pauta y embudos para atraer familias interesadas',
      'Proceso de seguimiento comercial claro de principio a fin',
    ],
    photos: [
      {
        src: '/images/eventos/colegio-greenvil/02.jpg',
        caption: 'Taller en Greenville International School — IA práctica para equipos',
      },
      {
        src: '/images/eventos/colegio-greenvil/01-hd.jpg',
        caption: 'Carolina Dorantes y Lino Romero en Greenville International School',
      },
    ],
    folderHint: '/public/images/eventos/colegio-greenvil/',
  },
  {
    id: 'otras-ediciones',
    organization: 'Más Ediciones & Alianzas',
    sector: 'Empresas, Cámaras y Gobierno',
    location: 'México · Presencial',
    focus: 'Constructora Pomoca, COBATAB, CCE, ISU, Ayuntamiento y más',
    summary:
      'Además de Constructora Pomoca, hemos llevado conferencias y capacitaciones de 4 horas a organismos empresariales, universidades, gobiernos municipales y foros de emprendimiento.',
    outcomes: [
      'Constructora Pomoca · Capacitación comercial y seguimiento In-Company',
      'Consejo Coordinador Empresarial, Secretaría de Economía y Ayuntamiento',
      'COBATAB, Universidad ISU, Emprendedores y Mujeres al Centro',
    ],
    photos: [
      {
        src: '/images/eventos/consejo-coordinador/01.jpg',
        caption: 'Consejo Coordinador Empresarial',
      },
      {
        src: '/images/eventos/cobatab/01.png',
        caption: 'Capacitación institucional en COBATAB',
      },
      {
        src: '/images/eventos/ayuntamiento/01.jpg',
        caption: 'Curso de capacitación con Ayuntamiento',
      },
      {
        src: '/images/eventos/isu/01.png',
        caption: 'Conferencia en Universidad ISU',
      },
      {
        src: '/images/eventos/emprendedores-al-centro/01.jpg',
        caption: 'Foro Emprendedores al Centro',
      },
      {
        src: '/images/eventos/mujeres-al-centro/01.jpg',
        caption: 'Encuentro Mujeres al Centro',
      },
      {
        src: '/images/eventos/secretaria-economia/01.png',
        caption: 'Secretaría de Economía & Red Emprende',
      },
      {
        src: '/images/eventos/academia/01.jpg',
        caption: 'Sesión Academia & Formación Ejecutiva',
      },
    ],
    folderHint: '/public/images/eventos/',
  },
];

export const CONCEPT_PILLARS = [
  {
    title: 'Sesiones intensivas de 4 horas',
    description:
      'Sin cursos eternos ni teoría de relleno. En 4 horas se profundiza en los temas clave que tu empresa o audiencia necesita aplicar ya.',
  },
  {
    title: 'Ventas usando IA',
    description:
      'Cómo usar inteligencia artificial para prospectar, responder mejor, hacer seguimiento y cerrar más ventas sin multiplicar la carga operativa.',
  },
  {
    title: 'Marketing y pauta que convierten',
    description:
      'Cómo estructurar mensajes, embudos y campañas de pauta digital que atraen prospectos calificados en lugar de quemar presupuesto.',
  },
];

export const FIT_FOR_YOU = [
  'Dueños de negocio y directivos que quieren vender más con sistemas actuales',
  'Equipos de ventas y marketing que necesitan dominar IA aplicada ya',
  'Empresas que invierten en pauta y quieren mejores resultados comerciales',
  'Organizaciones que buscan una conferencia o capacitación práctica de 4 horas',
  'Líderes listos para implementar herramientas reales desde el día siguiente',
];

export const NOT_FOR_YOU = [
  'Quienes buscan charlas motivacionales sin herramientas concretas',
  'Personas que solo quieren teoría académica sin aplicarla en su negocio',
  'Quienes esperan resultados sin mejorar su oferta, su pauta ni su seguimiento',
  'Equipos que no están dispuestos a adoptar IA en su operación comercial',
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Diagnóstico y Enfoque Comercial',
    description:
      'Alineamos tu oferta, tu cliente ideal y los puntos donde hoy estás perdiendo ventas o presupuesto de pauta.',
  },
  {
    step: '02',
    title: 'IA Aplicada en Vivo',
    description:
      'Ves en tiempo real cómo usar inteligencia artificial para crear mensajes, analizar clientes, preparar guiones y acelerar tu operación.',
  },
  {
    step: '03',
    title: 'Sistema de Marketing, Pauta y Ventas',
    description:
      'Conectamos anuncio, embudo, CRM y cierre comercial en un solo sistema entendible y replicable para tu equipo.',
  },
  {
    step: '04',
    title: 'Ruta de Implementación Inmediata',
    description:
      'Terminas las 4 horas con plantillas, herramientas y un plan accionable para ejecutar desde el día siguiente.',
  },
];

export const METHOD_PILLARS = [
  {
    title: 'IA Aplicada a Negocios',
    description:
      'Flujos y prompts concretos para ahorrar horas de trabajo y tomar mejores decisiones comerciales.',
  },
  {
    title: 'Ventas Usando IA',
    description:
      'Prospección, calificación, seguimiento y manejo de objeciones asistidos por inteligencia artificial.',
  },
  {
    title: 'Marketing y Mensaje de Venta',
    description:
      'Cómo comunicar tu propuesta de valor para atraer clientes listos para comprar, no solo curiosos.',
  },
  {
    title: 'Pauta Digital Rentable',
    description:
      'Estructura de campañas, creativos y segmentación para generar prospectos calificados de forma constante.',
  },
  {
    title: 'Embudos y CRM',
    description:
      'Captura y seguimiento ordenado para que ningún prospecto que llega por pauta se quede sin respuesta.',
  },
  {
    title: 'Plan de 90 Días',
    description:
      'Hoja de ruta práctica para implementar IA, marketing, pauta y ventas en tu empresa tras las 4 horas.',
  },
];

export const DELIVERABLES = [
  {
    tag: 'INFRAESTRUCTURA',
    title: 'CRM profesional por 1 mes',
    description: 'Sistema completo para gestionar prospectos de pauta y seguimiento de ventas.',
  },
  {
    tag: 'CONVERSIÓN',
    title: 'Framework para sitio y embudos',
    description: 'Estructuras probadas para captar prospectos calificados y convertir clientes.',
  },
  {
    tag: 'COMERCIAL & IA',
    title: 'Plantillas y prompts comerciales',
    description: 'Scripts, secuencias y herramientas de IA listas para usar en tu operación.',
  },
  {
    tag: 'ACOMPAÑAMIENTO',
    title: 'Sesión grupal post-capacitación',
    description: 'Seguimiento práctico para resolver dudas al implementar en tu negocio.',
  },
];

export const FACILITATORS = [
  {
    name: 'Carolina Dorantes',
    role: 'Ventas, Marketing, Pauta y Marca Personal',
    bio: 'Estratega comercial y conferencista. Especialista en convertir posicionamiento, pauta y comunicación en sistemas de venta rentables para empresas y equipos.',
    image: '/images/facilitadores/carolina-dorantes.png',
  },
  {
    name: 'Lino Romero',
    role: 'Inteligencia Artificial, Tecnología e Innovación',
    bio: 'Especialista en IA aplicada y arquitectura digital. Ayuda a empresas y equipos comerciales a automatizar procesos, implementar herramientas de IA y escalar ventas.',
    image: '/images/facilitadores/lino-romero.jpg',
  },
];

export const PAYMENT_INFO = {
  paypalUrl: 'https://www.paypal.com/ncp/payment/WUGBTG83ASXDW',
};
