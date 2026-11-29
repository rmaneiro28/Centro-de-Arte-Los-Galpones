/**
 * ============================================================================
 * ARCHIVO DE CONTENIDO EDITABLE — CENTRO DE ARTE LOS GALPONES (20 AÑOS)
 * ============================================================================
 * Guía rápida para el equipo de programación:
 * - Para actualizar la Agenda Semanal, edita únicamente la lista `agendaEvents`.
 * - Mantén los valores exactos de `day` ("Jueves", "Viernes", "Sábado", "Domingo")
 *   y `category` ("Cine a cielo abierto", "Música & Noche", "Exposiciones", "Diálogos y Talleres").
 * - No es necesario modificar ningún archivo de interfaz ni estilos.
 * ============================================================================
 */

export const centerInfo = {
  name: "Centro de Arte Los Galpones",
  anniversary: "20 Años",
  tagline:
    "Un lugar de encuentro en la ciudad para generar comunidad a través del arte contemporáneo.",
  subtitle:
    "Antiguos galpones industriales abrazados por jardines tropicales en Los Chorros, Caracas. Arte, cine bajo los árboles, libros y gastronomía en un mismo recorrido.",
  weekLabel: "Semana del 26 al 29 de Noviembre · Edición 20 Aniversario",
  address: {
    short: "8va Transversal con Av. Ávila, Los Chorros, Caracas",
    reference: "A dos cuadras del Parque Los Chorros · Estacionamiento disponible",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Centro+de+Arte+Los+Galpones+Los+Chorros+Caracas",
    wazeUrl:
      "https://waze.com/ul?q=Centro%20de%20Arte%20Los%20Galpones%20Caracas&navigate=yes",
  },
  hours: {
    general: "Martes a Domingo · 9:00 AM – 8:00 PM",
    galleries: "Martes a Sábado 10:00 AM – 6:00 PM · Domingos 10:00 AM – 4:00 PM",
    nocturnal: "Viernes y Sábados hasta las 11:00 PM (Cine & Música)",
    closedDay: "Lunes cerrado por mantenimiento de jardines · Valet parking disponible",
    // Horario numérico en hora local de Caracas (24h) para el indicador en vivo
    scheduleByDay: {
      0: { open: 9, close: 20, label: "9:00 AM – 8:00 PM" }, // Domingo
      1: null, // Lunes cerrado
      2: { open: 9, close: 20, label: "9:00 AM – 8:00 PM" }, // Martes
      3: { open: 9, close: 20, label: "9:00 AM – 8:00 PM" }, // Miércoles
      4: { open: 9, close: 20, label: "9:00 AM – 8:00 PM" }, // Jueves
      5: { open: 9, close: 23, label: "9:00 AM – 11:00 PM" }, // Viernes
      6: { open: 9, close: 23, label: "9:00 AM – 11:00 PM" }, // Sábado
    },
  },
  contact: {
    instagram: "https://www.instagram.com/centrodeartelosgalpones/",
    instagramHandle: "@centrodeartelosgalpones",
    substack: "https://centrodeartelosgalpones.substack.com/",
    whatsappNumber: "584142345678",
    whatsappDisplay: "+58 414 234 5678",
    email: "programacion@centrodeartelosgalpones.com",
  },
};

export const heroMedia = {
  mainImage:
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=85",
  mainAlt: "Senderos arbolados y luz natural en los jardines del Centro de Arte Los Galpones",
  secondaryImage:
    "https://images.unsplash.com/photo-1577720643272-265f09367456?auto=format&fit=crop&w=900&q=85",
  secondaryAlt: "Arquitectura de ladrillo y metal en las galerías de arte contemporáneo",
  microTags: [
    { label: "Los Chorros · Caracas", tone: "botanical" },
    { label: "18 Galpones & Jardín", tone: "terracotta" },
    { label: "Entrada libre a jardines", tone: "sage" },
  ],
};

export const agendaDays = ["Todos", "Jueves", "Viernes", "Sábado", "Domingo"];

export const agendaCategories = [
  "Todas",
  "Cine a cielo abierto",
  "Música & Noche",
  "Exposiciones",
  "Diálogos y Talleres",
];

export const agendaEvents = [
  {
    id: "evt-01",
    day: "Jueves",
    dateLabel: "Jue 26 Nov",
    isoDate: "2026-11-26",
    startTime: "11:00 AM",
    endTime: "5:00 PM",
    startHour24: 11,
    endHour24: 17,
    category: "Exposiciones",
    title: "Topografías de la Memoria: 20 años en papel y hierro",
    description:
      "Muestra colectiva aniversario que reúne escultura contemporánea, gráfica experimental e instalaciones en diálogo con la estructura industrial.",
    space: "Galpón 17",
    access: "Entrada libre",
    featured: true,
  },
  {
    id: "evt-02",
    day: "Jueves",
    dateLabel: "Jue 26 Nov",
    isoDate: "2026-11-26",
    startTime: "5:30 PM",
    endTime: "7:15 PM",
    startHour24: 17,
    endHour24: 19,
    category: "Diálogos y Talleres",
    title: "Diálogos Contemporáneos: Arquitectura, jardín y ciudad",
    description:
      "Conversatorio abierto sobre la recuperación de espacios industriales como refugios botánicos y culturales en Caracas.",
    space: "Biblioteca · Galpón 11",
    access: "Entrada libre",
    featured: false,
  },
  {
    id: "evt-03",
    day: "Viernes",
    dateLabel: "Vie 27 Nov",
    isoDate: "2026-11-27",
    startTime: "7:00 PM",
    endTime: "9:00 PM",
    startHour24: 19,
    endHour24: 21,
    category: "Cine a cielo abierto",
    title: "Cine a cielo abierto: La Ciudad y los Árboles (Ciclo Iberoamericano)",
    description:
      "Proyección al aire libre bajo el samán central. Se recomienda llegar 25 minutos antes; disponemos de sillas de lona y mantas.",
    space: "Jardín Central",
    access: "Reserva previa",
    featured: true,
  },
  {
    id: "evt-04",
    day: "Viernes",
    dateLabel: "Vie 27 Nov",
    isoDate: "2026-11-27",
    startTime: "9:15 PM",
    endTime: "11:00 PM",
    startHour24: 21,
    endHour24: 23,
    category: "Música & Noche",
    title: "Los Galpones de Noche: Ensamble Acústico & Vinilos",
    description:
      "Sesión nocturna de jazz caribeño y electrónica orgánica entre los senderos iluminados, acompañada de barra de café y coctelería botánica.",
    space: "Terraza del Jardín",
    access: "Entrada libre",
    featured: true,
  },
  {
    id: "evt-05",
    day: "Sábado",
    dateLabel: "Sáb 28 Nov",
    isoDate: "2026-11-28",
    startTime: "10:30 AM",
    endTime: "1:00 PM",
    startHour24: 10,
    endHour24: 13,
    category: "Diálogos y Talleres",
    title: "Taller de Cianotipia Botánica con especies del jardín",
    description:
      "Laboratorio práctico de impresión fotográfica solar utilizando hojas, helechos y flores recolectadas en el centro. Materiales incluidos.",
    space: "Pabellón Botánico · Galpón 6",
    access: "Reserva previa",
    featured: false,
  },
  {
    id: "evt-06",
    day: "Sábado",
    dateLabel: "Sáb 28 Nov",
    isoDate: "2026-11-28",
    startTime: "2:00 PM",
    endTime: "6:00 PM",
    startHour24: 14,
    endHour24: 18,
    category: "Exposiciones",
    title: "Visita guiada curatorial: Luz, Ladrillo y Silencio",
    description:
      "Recorrido comentado por cuatro galpones dedicados a la fotografía documental venezolana y cerámica contemporánea.",
    space: "Galpones 2, 5, 9 y 17",
    access: "Entrada libre",
    featured: false,
  },
  {
    id: "evt-07",
    day: "Sábado",
    dateLabel: "Sáb 28 Nov",
    isoDate: "2026-11-28",
    startTime: "7:15 PM",
    endTime: "9:30 PM",
    startHour24: 19,
    endHour24: 21,
    category: "Cine a cielo abierto",
    title: "Cine a cielo abierto: Cortos de Arquitectura y Paisaje",
    description:
      "Selección especial de cine independiente y cine-ensayo proyectado en pantalla de gran formato entre los árboles.",
    space: "Jardín Central",
    access: "Reserva previa",
    featured: true,
  },
  {
    id: "evt-08",
    day: "Domingo",
    dateLabel: "Dom 29 Nov",
    isoDate: "2026-11-29",
    startTime: "11:00 AM",
    endTime: "2:30 PM",
    startHour24: 11,
    endHour24: 14,
    category: "Diálogos y Talleres",
    title: "Mañana de Lectura y Trueque Editorial en el Jardín",
    description:
      "Encuentro dominical de editoriales independientes, fanzines, ilustración y café de especialidad al aire libre.",
    space: "Librería y Jardín Sur",
    access: "Entrada libre",
    featured: false,
  },
  {
    id: "evt-09",
    day: "Domingo",
    dateLabel: "Dom 29 Nov",
    isoDate: "2026-11-29",
    startTime: "4:30 PM",
    endTime: "6:30 PM",
    startHour24: 16,
    endHour24: 18,
    category: "Música & Noche",
    title: "Atardecer en Los Galpones: Cuarteto de Cuerdas",
    description:
      "Cierre de semana con repertorio latinoamericano contemporáneo al caer la tarde sobre los ladrillos del patio central.",
    space: "Patio de los Galpones",
    access: "Entrada libre",
    featured: false,
  },
];

export const spacesData = [
  {
    id: "jardines",
    code: "01",
    name: "Jardines",
    subtitle: "Pulmón vegetal y encuentro al aire libre",
    description:
      "Más de 4.000 metros cuadrados de vegetación tropical, senderos de piedra y ladrillo, y árboles centenarios que regulan el clima del centro y acogen conciertos, ferias y pausas cotidianas.",
    hours: "Martes a Domingo · 9:00 AM – 8:00 PM",
    locationTag: "Área Central & Senderos",
    highlights: ["Entrada libre", "Pet-friendly con correa", "Wi-Fi en áreas comunes"],
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Jardines tropicales y senderos peatonales del Centro de Arte Los Galpones",
    gridArea: "col-span-2 row-span-1",
  },
  {
    id: "galerias",
    code: "02",
    name: "Galerías y Galpones",
    subtitle: "Arte contemporáneo, diseño y arquitectura industrial",
    description:
      "Antiguos depósitos de ladrillo rojo y cerchas metálicas transformados en salas expositivas luminosas. Conviven espacios como D'Museo, Abra Caracas, Espacio Monitor, Galpón 17 y showrooms de diseño como Collectania.",
    hours: "Mar–Sáb 10:00 AM – 6:00 PM · Dom 10:00 AM – 4:00 PM",
    locationTag: "Galpón 17, D'Museo, Abra & Monitor",
    highlights: ["D'Museo & Abra", "Espacio Monitor", "Collectania Diseño"],
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Interior de galería contemporánea en galpón de ladrillo y luz natural",
    gridArea: "col-span-1 row-span-1",
  },
  {
    id: "cine",
    code: "03",
    name: "Cine a Cielo Abierto",
    subtitle: "Proyecciones bajo los árboles los fines de semana",
    description:
      "Una tradición caraqueña: cuando cae la noche, el jardín central se transforma en sala de cine independiente al aire libre con sonido envolvente, mantas y cielo estrellado.",
    hours: "Viernes y Sábados · 7:00 PM (apertura 6:30 PM)",
    locationTag: "Explanada del Samán",
    highlights: ["Cine independiente", "Reserva previa", "Cafetería nocturna abierta"],
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Proyección nocturna de cine a cielo abierto entre árboles",
    gridArea: "col-span-1 row-span-1",
  },
  {
    id: "biblioteca",
    code: "04",
    name: "Biblioteca y Librería",
    subtitle: "Librería Kálathos, lectura e investigación",
    description:
      "Hogar de la emblemática Librería Kálathos y espacios de lectura dedicados al libro de arte, la arquitectura latinoamericana, el ensayo y las editoriales independientes en diálogo con el jardín.",
    hours: "Mar–Sáb 10:00 AM – 4:00 PM · Dom 10:00 AM – 6:00 PM",
    locationTag: "Librería Kálathos & Sala de Lectura",
    highlights: ["Librería Kálathos", "Catálogo de arte", "Presentaciones de libros"],
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Librería cultural y biblioteca de arte con estanterías de madera",
    gridArea: "col-span-1 row-span-1",
  },
  {
    id: "gastronomia",
    code: "05",
    name: "Gastronomía y Cafés",
    subtitle: "Café Bon Appetit y terrazas integradas al jardín",
    description:
      "Propuestas culinarias en terrazas abiertas rodeadas de verde, incluyendo Café Bon Appetit y opciones de bistró y café de especialidad. El punto perfecto para conversar después de recorrer una exposición.",
    hours: "Martes a Domingo · 9:00 AM – 8:00 PM (Vie/Sáb hasta 11:00 PM)",
    locationTag: "Café Bon Appetit & Terrazas",
    highlights: ["Café Bon Appetit", "Terrazas al aire libre", "Mesas bajo los árboles"],
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Café de especialidad y terraza gastronómica rodeada de vegetación",
    gridArea: "col-span-1 row-span-1",
  },
];

export const nocturnalProgram = {
  eyebrow: "Edición Nocturna · Viernes y Sábados",
  title: "Bajo las Estrellas",
  subtitle:
    "Cuando el sol desciende sobre el Ávila, los galpones cambian de ritmo. Luces cálidas, proyecciones en 4K bajo la copa de los árboles y música en vivo en formato íntimo.",
  screenings: [
    {
      day: "Viernes 27 Nov · 7:00 PM",
      title: "La Ciudad y los Árboles",
      director: "Ciclo de Cine Iberoamericano Contemporáneo · 98 min",
      tag: "Cine a cielo abierto",
    },
    {
      day: "Viernes 27 Nov · 9:15 PM",
      title: "Los Galpones de Noche: Ensamble Acústico",
      director: "Jazz caribeño, vinilos y coctelería botánica en terraza",
      tag: "Música & Noche",
    },
    {
      day: "Sábado 28 Nov · 7:15 PM",
      title: "Cortos de Arquitectura y Paisaje",
      director: "Selección especial 20 Aniversario · 85 min",
      tag: "Cine a cielo abierto",
    },
  ],
  image:
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85",
  imageAlt: "Ambiente nocturno de cine independiente bajo las estrellas",
};
