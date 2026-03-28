/**
 * Configuración central de Travel Horizon.
 * // ACTUALIZA TU INFO AQUÍ — cambia textos y enlaces en un solo lugar.
 */

export type ServiceIconId = "fileCheck" | "route" | "mapPin";

export interface HeadlineSegment {
  text: string;
  highlight?: boolean;
}

export const site = {
  // ACTUALIZA TU INFO AQUÍ — marca
  brand: "Travel Horizon",

  seo: {
    title: "Travel Horizon | Asesoría en viajes y trámites migratorios",
    description:
      "Servicio freelance para personas en proceso migratorio, viajeros y turistas: claridad en documentos, itinerarios y decisiones antes de cruzar fronteras.",
  },

  links: {
    email: "carlos.caceres-ti@outlook.com",
    whatsapp: "https://wa.me/593990115628",
    linkedin: "https://www.linkedin.com/in/ccaceres-it",
  },

  nav: {
    ctaLabel: "Contáctame",
    items: [
      { label: "Acerca", href: "#acerca" },
      { label: "Servicios", href: "#servicios" },
      { label: "Proceso", href: "#proceso" },
      { label: "Testimonios", href: "#testimonios" },
      { label: "Portafolio", href: "#portafolio" },
      { label: "FAQ", href: "#faq" },
      { label: "Contacto", href: "#contacto" },
    ] as const,
  },

  hero: {
    /** Imagen de ancla visual (editorial). // ACTUALIZA TU INFO AQUÍ — URL o archivo en /public */
    image: {
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80",
      alt: "Horizonte sobre el mar al atardecer",
    },
    brandLine: "Travel Horizon",
    headline: [
      { text: "Menos incertidumbre en tu ", highlight: false },
      { text: "próximo cruce", highlight: true },
      { text: " de fronteras", highlight: false },
    ] satisfies HeadlineSegment[],
    subtitle:
      "Te ayudo a ordenar trámites, fechas y rutas antes de viajar — para que decidas con información clara, no con prisa.",
    primaryCta: { label: "Hablemos por WhatsApp" },
    secondaryCta: { label: "Ver cómo trabajo", href: "#proceso" },
  },

  about: {
    id: "acerca",
    eyebrow: "Por qué existe este servicio",
    title: "Viajar o migrar no debería sentirse como apostar a ciegas",
    lead:
      "Muchas personas pierden tiempo y dinero por un detalle mal leído o un paso en el orden equivocado. Mi trabajo es traducir requisitos en una lista accionable y un calendario que puedas seguir.",
    body:
      "Trabajo como freelance: sesiones enfocadas, seguimiento por mensaje y honestidad sobre cuándo conviene un abogado o un gestor oficial. El beneficio es simple: menos estrés, menos sorpresas en frontera.",
  },

  services: {
    id: "servicios",
    title: "Qué obtienes al trabajar conmigo",
    subtitle:
      "Tres formas concretas de valor — pensadas para quien ya tiene demasiadas pestañas abiertas en el navegador.",
    items: [
      {
        icon: "fileCheck" as ServiceIconId,
        title: "Trámites y documentos bajo control",
        description:
          "Checklist priorizado, plazos realistas y qué validar antes de pagar tasas o enviar un formulario.",
      },
      {
        icon: "route" as ServiceIconId,
        title: "Itinerarios que respetan tu vida real",
        description:
          "Rutas y tiempos alineados a tu presupuesto, salud y restricciones — no un PDF genérico descargado de internet.",
      },
      {
        icon: "mapPin" as ServiceIconId,
        title: "Turismo y estancias sin adivinar",
        description:
          "Criterios para elegir duración, entradas y salidas como visitante, con foco en lo que suelen preguntar en control migratorio.",
      },
    ],
  },

  process: {
    id: "proceso",
    eyebrow: "Cómo funciona",
    title: "Un proceso claro, de la primera idea al plan",
    steps: [
      {
        title: "Diagnóstico breve",
        description:
          "Me cuentas tu situación por WhatsApp: país de origen, objetivo del viaje o trámite, y fechas tentativas. Identifico qué información falta antes de prometer plazos.",
      },
      {
        title: "Propuesta y alcance",
        description:
          "Te digo qué puedo cubrir yo, qué requiere un especialista legal y qué entregables recibirás (lista, calendario, recomendaciones). Sin letra pequeña.",
      },
      {
        title: "Acompañamiento y cierre",
        description:
          "Seguimos por mensaje con dudas puntuales. Ajustamos el plan si cambian reglas o fechas. El objetivo es que llegues al día del viaje o la cita con respaldo.",
      },
    ],
  },

  testimonials: {
    id: "testimonios",
    eyebrow: "Prueba social",
    title: "Personas que ya avanzaron con más claridad",
    items: [
      {
        quote:
          "Por fin entendí qué pedían en la solicitud y en qué orden. Me ahorró semanas de dar vueltas con formularios.",
        name: "María Elena R.",
        context: "Reunificación familiar · revisión de expediente",
      },
      {
        quote:
          "El itinerario no era un tour de lujo: era realista con mi trabajo remoto y mis fechas límite. Eso valió oro.",
        name: "Andrés V.",
        context: "Viaje largo · planificación de ruta y estancias",
      },
      {
        quote:
          "Sabía que no eras abogado, pero me orientaste qué preguntar y qué documentos pedir antes de pagar gestorías innecesarias.",
        name: "Lucía P.",
        context: "Primera salida como turista · checklist de frontera",
      },
    ],
  },

  portfolio: {
    id: "portafolio",
    eyebrow: "Ejemplos de entregables",
    title: "Resultados típicos (editables cuando tengas casos propios)",
    items: [
      {
        title: "Calendario de trámites en tres fases",
        outcome:
          "Línea de tiempo con hitos, recordatorios y enlaces oficiales — para no mezclar pasos de consulado con pasos en destino.",
        tag: "Migración · planificación",
        image: {
          src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
          alt: "Vista aérea de alas de avión sobre nubes",
        },
      },
      {
        title: "Itinerario regional con plan B",
        outcome:
          "Dos rutas según presupuesto, con tiempos de traslado y días de descanso — para viajeros que no pueden arriesgar un vuelo perdido.",
        tag: "Viaje · logística",
        image: {
          src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
          alt: "Mapa y elementos de viaje sobre una mesa",
        },
      },
      {
        title: "Guía de documentos para control migratorio",
        outcome:
          "Lista corta de lo que debes llevar impreso y digital, y en qué orden presentarlo — enfocada en reducir fricción al entrar o salir.",
        tag: "Turismo · frontera",
        image: {
          src: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80",
          alt: "Pasaporte y billetes sobre superficie",
        },
      },
    ],
  },

  faq: {
    id: "faq",
    eyebrow: "Preguntas frecuentes",
    title: "Antes de escribirme",
    items: [
      {
        q: "¿Sustituyes a un abogado o gestor migratorio?",
        a: "No. Oriento, organizo y te ayudo a preparar preguntas y documentos. Si tu caso exige representación legal o trámite oficial ante autoridad, te diré que lo consultes con un profesional colegiado en la jurisdicción correspondiente.",
      },
      {
        q: "¿Trabajas solo con un tipo de visa o destino?",
        a: "No me limito a un solo país, pero sí soy transparente: si un trámite está fuera de mi experiencia, lo digo y buscamos otra fuente confiable antes de seguir.",
      },
      {
        q: "¿Cómo se paga y qué incluye una sesión?",
        a: "Lo acordamos según el alcance (revisión puntual vs. acompañamiento por varias semanas). Te envío por escrito qué cubre cada modalidad antes de que pagues.",
      },
      {
        q: "¿Respondes urgencias de último minuto?",
        a: "Intento dar cabida a ventanas cortas, pero la calidad baja si todo es para «mañana». Lo ideal es contactarme con margen para revisar sin apuro.",
      },
    ],
  },

  contact: {
    id: "contacto",
    eyebrow: "Contacto",
    title: "Un solo canal basta para empezar",
    lead:
      "Escríbeme por WhatsApp con tu situación en dos o tres frases. Si encaja con lo que hago, te propongo el siguiente paso; si no, te lo diré sin rodeos.",
    note: "También puedes usar el correo para documentos pesados o capturas.",
  },

  ctaBand: {
    title: "¿Listo para ordenar tu próximo movimiento?",
    subtitle:
      "Un mensaje hoy puede ahorrarte contratiemños mañana. Respuesta humana, sin bots.",
    buttonLabel: "Escribir por WhatsApp",
  },

  footer: {
    tagline: "Asesoría freelance en viajes, trámites y fronteras.",
    copyrightName: "Travel Horizon",
    legal: "Los resultados dependen de cada caso y de las normas vigentes; nada aquí constituye asesoría legal.",
  },
} as const;

export const siteMetadata = {
  title: site.seo.title,
  description: site.seo.description,
} as const;

export function mailtoHref(): string {
  return `mailto:${site.links.email}`;
}
