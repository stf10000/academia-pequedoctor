/**
 * Catálogo unificado de los 3 programas digitales de Pequedoctor.
 * Cada archivo referencia su ID cifrado en /vault/<encId>.enc (AES-256-GCM).
 */
window.PEQUEDOCTOR_CATALOG = {
  "lactancia-con-calma": {
    slug: "lactancia-con-calma",
    title: "Pack Lactancia con Calma",
    shortTitle: "Lactancia con Calma",
    subtitle: "Baches, Vuelta a la Rutina y Destete Respetuoso sin Culpa",
    kicker: "Lactancia Materna · 0 a 24+ meses",
    heroImage: "assets/images/hero-lactancia.jpg",
    basePrice: 12,
    bumpPrice: 5,
    baseSummary: "Guía Principal + Bono 1 (Vuelta a la Rutina) + Bono 2 (Puente a la Mesa)",
    bumpTitle: "Bitácora de Transición y Cierre de Etapa (21 Días)",
    files: [
      {
        id: "lac-01",
        tier: "base",
        badge: "Guía Principal",
        title: "Lactancia con Calma: Baches, Vuelta a la Rutina y Destete Respetuoso",
        desc: "Plan de 3 a 4 días para baches, 5 señales objetivas, banco de leche y destete gradual sin culpa.",
        filename: "01-Guia-Principal-Lactancia-con-Calma-Pequedoctor.pdf",
        thumb: "assets/images/hero-lactancia.jpg"
      },
      {
        id: "lac-02",
        tier: "base",
        badge: "Bono 1 Incluido",
        title: "Guía de Vuelta a la Rutina y Organización de Tomas",
        desc: "Checklist nocturno imprimible, cálculo de extracciones, tabla de conservación y guión de biberón pausado.",
        filename: "02-Bono-1-Vuelta-a-la-Rutina-Pequedoctor.pdf",
        thumb: "assets/images/vuelta-rutina.jpg"
      },
      {
        id: "lac-03",
        tier: "base",
        badge: "Bono 2 Incluido",
        title: "Puente a la Mesa sin Ultraprocesados",
        desc: "Los 4 'no' de Pequedoctor, lectura de etiquetas en 30 segundos e ideas de comida real por etapa.",
        filename: "03-Bono-2-Puente-a-la-Mesa-sin-Ultraprocesados-Pequedoctor.pdf",
        thumb: "assets/images/puente-mesa.jpg"
      },
      {
        id: "lac-04",
        tier: "bump",
        badge: "Bono Especial (+21 Días)",
        title: "Bitácora de Transición y Cierre de Etapa (21 Días)",
        desc: "Cuaderno imprimible de 5 minutos diarios para registrar tomas, sueño, emociones y cierre de etapa.",
        filename: "04-Bitacora-21-Dias-Lactancia-con-Calma-Pequedoctor.pdf",
        thumb: "assets/images/bitacora-calma.jpg"
      }
    ]
  },

  "loncheras-reales": {
    slug: "loncheras-reales",
    title: "Pack Loncheras y Comidas Reales",
    shortTitle: "Loncheras Reales",
    subtitle: "Sistema de 4 Bloques en 15 Minutos o Menos (2 a 6 años)",
    kicker: "Nutrición Práctica · 2 a 6 años",
    heroImage: "assets/images/loncheras-hero.jpg",
    basePrice: 12,
    bumpPrice: 5,
    baseSummary: "Guía Principal (30 combos) + Bono 1 (Lista Limpia) + Bono 2 (Rescate 5 Min)",
    bumpTitle: "Recetario Exprés de 25 Snacks y Meriendas Caseras",
    files: [
      {
        id: "lon-01",
        tier: "base",
        badge: "Guía Principal",
        title: "Loncheras y Comidas Reales en 15 Minutos (2 a 6 años)",
        desc: "Método de 4 bloques, 30 combinaciones reales, cortes seguros y porciones adaptadas para 2–3 y 4–6 años.",
        filename: "01-Guia-Principal-Loncheras-y-Comidas-Reales-Pequedoctor.pdf",
        thumb: "assets/images/loncheras-hero.jpg"
      },
      {
        id: "lon-02",
        tier: "base",
        badge: "Bono 1 Incluido",
        title: "Lista de Compras Limpia para el Supermercado",
        desc: "Regla de los 10 segundos para etiquetas, nombres ocultos del azúcar y lista semanal por bloques.",
        filename: "02-Bono-1-Lista-de-Compras-Limpia-Pequedoctor.pdf",
        thumb: "assets/images/loncheras-bono1-compras.jpg"
      },
      {
        id: "lon-03",
        tier: "base",
        badge: "Bono 2 Incluido",
        title: "Plan de Rescate de 5 Minutos (Sin Cocción)",
        desc: "10 combinaciones reales sin fuego para las mañanas sin tiempo y básicos infaltables en nevera.",
        filename: "03-Bono-2-Plan-de-Rescate-5-Minutos-Pequedoctor.pdf",
        thumb: "assets/images/loncheras-bono2-rescate.jpg"
      },
      {
        id: "lon-04",
        tier: "bump",
        badge: "Recetario Especial (+25 Snacks)",
        title: "Recetario Exprés de 25 Snacks y Meriendas Caseras",
        desc: "25 recetas sin azúcar refinada ni colorantes (horno, airfryer, sartén y frías) + plan de domingo en 30 min.",
        filename: "04-Recetario-Expres-25-Snacks-Caseros-Pequedoctor.pdf",
        thumb: "assets/images/loncheras-airfryer.jpg"
      }
    ]
  },

  "rutinas-tea": {
    slug: "rutinas-tea",
    title: "Pack Rutinas con Calma y Sentido (TEA)",
    shortTitle: "Rutinas TEA",
    subtitle: "Estructura Diaria, Regulación Sensorial y Comida Real sin Rigidez",
    kicker: "Neurodesarrollo y TEA · Hogar y Escuela",
    heroImage: "assets/images/tea-hero-rutinas.jpg",
    basePrice: 12,
    bumpPrice: 5,
    baseSummary: "Guía Principal + Bono 1 (Anticipación y Transiciones) + Bono 2 (Sensorial y Comida Real)",
    bumpTitle: "Kit de Rutinas Visuales y Apoyos Diarios Imprimibles",
    files: [
      {
        id: "tea-01",
        tier: "base",
        badge: "Guía Principal",
        title: "Rutinas con Calma y Sentido en Niños con TEA",
        desc: "Marco de 4 bloques del día, anticipación en 5 pasos, vaso sensorial, zona de calma y acuerdos escolares.",
        filename: "01-Guia-Principal-Rutinas-con-Calma-y-Sentido-Pequedoctor.pdf",
        thumb: "assets/images/tea-hero-rutinas.jpg"
      },
      {
        id: "tea-02",
        tier: "base",
        badge: "Bono 1 Incluido",
        title: "Guía de Anticipación y Transiciones sin Sobresaltos",
        desc: "Protocolos prácticos para apagar pantallas, hora del baño, salir de casa e imprevistos sin crisis.",
        filename: "02-Bono-1-Anticipacion-y-Transiciones-Pequedoctor.pdf",
        thumb: "assets/images/tea-bono1-transiciones.jpg"
      },
      {
        id: "tea-03",
        tier: "base",
        badge: "Bono 2 Incluido",
        title: "Ajustes Sensoriales y Comida Real en el Día a Día",
        desc: " Tabla de ajustes por detonante, señales tempranas de saturación y opciones alimentarias según textura.",
        filename: "03-Bono-2-Ajustes-Sensoriales-y-Comida-Real-Pequedoctor.pdf",
        thumb: "assets/images/tea-bono2-sensorial.jpg"
      },
      {
        id: "tea-04",
        tier: "bump",
        badge: "Kit Visual Imprimible",
        title: "Kit de Rutinas Visuales y Apoyos Diarios",
        desc: "4 secuencias visuales (mañana, escuela, tarde, noche), tarjetas Primero–Después y tablero Plan del Día.",
        filename: "04-Kit-Rutinas-Visuales-y-Apoyos-Diarios-Pequedoctor.pdf",
        thumb: "assets/images/tea-kit-visuales.jpg"
      }
    ]
  },

  "inflamacion-conducta": {
    slug: "inflamacion-conducta",
    title: "Pack ¿Inflamación o Conducta?",
    shortTitle: "¿Inflamación o Conducta?",
    subtitle: "Eje Intestino–Cerebro, Descanso y Regulación Emocional (Plan 4 Semanas)",
    kicker: "Pediatría Funcional · Cuerpo y Conducta",
    heroImage: "assets/images/ic-hero.jpg",
    basePrice: 12,
    bumpPrice: 5,
    baseSummary: "Guía Principal (Plan 4 Semanas) + Bono 1 (Auditoría Ultraprocesados) + Bono 2 (Desayunos Reguladores)",
    bumpTitle: "Diario y Tracker Sueño–Intestino–Conducta (4 Semanas)",
    files: [
      {
        id: "ic-01",
        tier: "base",
        badge: "Guía Principal",
        title: "¿Inflamación o Conducta? Entiende lo que el cuerpo de tu hijo intenta decirte",
        desc: "Eje intestino–cerebro–conducta, mapa cuerpo–conducta, checklist de 7 días, plan de 4 semanas y señales de alerta.",
        filename: "01-Guia-Principal-Inflamacion-o-Conducta-Pequedoctor.pdf",
        thumb: "assets/images/ic-hero.jpg"
      },
      {
        id: "ic-02",
        tier: "base",
        badge: "Bono 1 Incluido",
        title: "Auditoría de Ultraprocesados y Plan de Despensa",
        desc: "Regla de los 5 ingredientes, lectura de etiquetas en 30 segundos y reemplazos reales en 3 semanas.",
        filename: "02-Bono-1-Auditoria-de-Ultraprocesados-Pequedoctor.pdf",
        thumb: "assets/images/ic-despensa.jpg"
      },
      {
        id: "ic-03",
        tier: "base",
        badge: "Bono 2 Incluido",
        title: "Guía de Desayunos Reguladores",
        desc: "Fórmula Proteína + Grasa Saludable + Fibra con 12 desayunos rápidos, lista de compras y planificador.",
        filename: "03-Bono-2-Desayunos-Reguladores-Pequedoctor.pdf",
        thumb: "assets/images/ic-desayuno.jpg"
      },
      {
        id: "ic-04",
        tier: "bump",
        badge: "Tracker Imprimible (4 Semanas)",
        title: "Diario y Tracker Sueño–Intestino–Conducta",
        desc: "Plantilla imprimible con escala de Bristol visual, registro de sueño y semáforo de irritabilidad para consulta.",
        filename: "04-Diario-y-Tracker-Sueno-Intestino-Conducta-Pequedoctor.pdf",
        thumb: "assets/images/ic-diario.jpg"
      }
    ]
  },

  "pictogramas-tea": {
    slug: "pictogramas-tea",
    title: "Pack Pictogramas con Sentido (TEA)",
    shortTitle: "Pictogramas TEA",
    subtitle: "Guía Clínica + 72 Pictogramas Ilustrados Recortables (4 Categorías)",
    kicker: "Neurodesarrollo y TEA · Comunicación Visual",
    heroImage: "assets/images/pic-hero.jpg",
    basePrice: 12,
    bumpPrice: 5,
    baseSummary: "Guía Principal + Bono 1 (36 Pictogramas Rutinas/Comunicación) + Bono 2 (36 Pictogramas Emociones/Salidas)",
    bumpTitle: "Tableros Imprimibles Primero–Después, Mi Día y Termómetro de Calma",
    files: [
      {
        id: "pic-01",
        tier: "base",
        badge: "Guía Principal",
        title: "Pictogramas con Sentido (TEA): Guía Clínica para Padres",
        desc: "Los 4 niveles visuales, código de color clínico, plan de 4 pasos, errores comunes y guía de plastificado.",
        filename: "01-Guia-Principal-Pictogramas-con-Sentido-TEA-Pequedoctor.pdf",
        thumb: "assets/images/pic-hero.jpg"
      },
      {
        id: "pic-02",
        tier: "base",
        badge: "Bono 1 Incluido",
        title: "36 Pictogramas Ilustrados: Rutinas y Comunicación Básica",
        desc: "4 láminas A4 recortables: 18 rutinas diarias (verde) y 18 tarjetas de comunicación/necesidades (terracota).",
        filename: "02-Bono-1-Tarjetas-Rutinas-y-Comunicacion-TEA-Pequedoctor.pdf",
        thumb: "assets/images/pic-bono1-rutinas.jpg"
      },
      {
        id: "pic-03",
        tier: "base",
        badge: "Bono 2 Incluido",
        title: "36 Pictogramas Ilustrados: Emociones, Sensorial y Salidas",
        desc: "4 láminas A4 recortables: 18 emociones y regulación (azul) y 18 salidas, escuela y citas médicas (violeta).",
        filename: "03-Bono-2-Tarjetas-Emociones-Sensorial-y-Salidas-TEA-Pequedoctor.pdf",
        thumb: "assets/images/pic-bono2-emociones.jpg"
      },
      {
        id: "pic-04",
        tier: "bump",
        badge: "Tableros Imprimibles A4",
        title: "Tableros Primero–Después, Mi Rutina y Termómetro de Calma",
        desc: "Plantillas tamaño A4 con espacios exactos de velcro listas para plastificar y usar junto a los 72 pictogramas.",
        filename: "04-Tableros-Imprimibles-Primero-Despues-y-Mi-Dia-TEA-Pequedoctor.pdf",
        thumb: "assets/images/pic-tableros.jpg"
      }
    ]
  }
};

// Construir dinámicamente el Bundle Completo con los 5 packs (15 PDFs base / 20 PDFs con los 5 extras)
(function () {
  const cat = window.PEQUEDOCTOR_CATALOG;
  const slugs = ["lactancia-con-calma", "loncheras-reales", "rutinas-tea", "inflamacion-conducta", "pictogramas-tea"];
  const bundleFiles = [];
  slugs.forEach((slug) => {
    const p = cat[slug];
    if (!p) return;
    p.files.forEach((f) => {
      bundleFiles.push(Object.assign({}, f, {
        thumbSlug: p.slug,
        badge: p.shortTitle + " · " + f.badge
      }));
    });
  });

  const basePic = cat["pictogramas-tea"];
  if (basePic) {
    cat["pictogramas-tea-dinosaurios"] = {
      slug: "pictogramas-tea-dinosaurios",
      title: "Pack Pictogramas con Sentido — Edición Dinosaurios (TEA)",
      shortTitle: "Pictogramas TEA (Dinosaurios)",
      subtitle: "Guía clínica + 72 Pictogramas ilustrados de Dinosaurios + Tableros opcionales",
      kicker: "Edición Temática · Dinosaurios",
      heroImage: "../pictogramas-tea/assets/images/pic-hero.jpg",
      basePrice: 12,
      bumpPrice: 5,
      baseSummary: "Guía Principal + 72 Pictogramas Edición Dinosaurios (2 PDFs)",
      bumpTitle: "Tableros Imprimibles Primero–Después y Mi Día (A4)",
      files: [
        Object.assign({}, basePic.files[0], { thumbSlug: "pictogramas-tea" }),
        {
          id: "pic-dino-02",
          tier: "base",
          badge: "Bono 1 · Dinosaurios",
          title: "36 Pictogramas Ilustrados: Rutinas y Comunicación (Dinosaurios)",
          desc: "4 láminas A4 recortables edición Dinosaurios: 18 rutinas diarias (verde) y 18 comunicación (terracota).",
          filename: "02-Dinosaurios-Bono-1-Tarjetas-Rutinas-y-Comunicacion-TEA-Pequedoctor.pdf",
          thumbSlug: "pictogramas-tea",
          thumb: "assets/pictos-dinosaurios/rut-01.jpg"
        },
        {
          id: "pic-dino-03",
          tier: "base",
          badge: "Bono 2 · Dinosaurios",
          title: "36 Pictogramas Ilustrados: Emociones y Salidas (Dinosaurios)",
          desc: "4 láminas A4 recortables edición Dinosaurios: 18 emociones y regulación (azul) y 18 salidas y citas (violeta).",
          filename: "03-Dinosaurios-Bono-2-Tarjetas-Emociones-Sensorial-y-Salidas-TEA-Pequedoctor.pdf",
          thumbSlug: "pictogramas-tea",
          thumb: "assets/pictos-dinosaurios/emo-01.jpg"
        },
        Object.assign({}, basePic.files[3], { thumbSlug: "pictogramas-tea" })
      ]
    };

    cat["pictogramas-tea-princesas"] = {
      slug: "pictogramas-tea-princesas",
      title: "Pack Pictogramas con Sentido — Edición Princesas (TEA)",
      shortTitle: "Pictogramas TEA (Princesas)",
      subtitle: "Guía clínica + 72 Pictogramas ilustrados de Princesas + Tableros opcionales",
      kicker: "Edición Temática · Princesas",
      heroImage: "../pictogramas-tea/assets/images/pic-hero.jpg",
      basePrice: 12,
      bumpPrice: 5,
      baseSummary: "Guía Principal + 72 Pictogramas Edición Princesas (2 PDFs)",
      bumpTitle: "Tableros Imprimibles Primero–Después y Mi Día (A4)",
      files: [
        Object.assign({}, basePic.files[0], { thumbSlug: "pictogramas-tea" }),
        {
          id: "pic-prin-02",
          tier: "base",
          badge: "Bono 1 · Princesas",
          title: "36 Pictogramas Ilustrados: Rutinas y Comunicación (Princesas)",
          desc: "4 láminas A4 recortables edición Princesas: 18 rutinas diarias (verde) y 18 comunicación (terracota).",
          filename: "02-Princesas-Bono-1-Tarjetas-Rutinas-y-Comunicacion-TEA-Pequedoctor.pdf",
          thumbSlug: "pictogramas-tea",
          thumb: "assets/pictos-princesas/rut-01.jpg"
        },
        {
          id: "pic-prin-03",
          tier: "base",
          badge: "Bono 2 · Princesas",
          title: "36 Pictogramas Ilustrados: Emociones y Salidas (Princesas)",
          desc: "4 láminas A4 recortables edición Princesas: 18 emociones y regulación (azul) y 18 salidas y citas (violeta).",
          filename: "03-Princesas-Bono-2-Tarjetas-Emociones-Sensorial-y-Salidas-TEA-Pequedoctor.pdf",
          thumbSlug: "pictogramas-tea",
          thumb: "assets/pictos-princesas/emo-01.jpg"
        },
        Object.assign({}, basePic.files[3], { thumbSlug: "pictogramas-tea" })
      ]
    };

    cat["pictogramas-tea-magos"] = {
      slug: "pictogramas-tea-magos",
      title: "Pack Pictogramas con Sentido — Edición Pequeños Magos (TEA)",
      shortTitle: "Pictogramas TEA (Pequeños Magos)",
      subtitle: "Guía clínica + 72 Pictogramas ilustrados de Pequeños Magos + Tableros opcionales",
      kicker: "Edición Temática · Pequeños Magos",
      heroImage: "../pictogramas-tea/assets/images/pic-hero.jpg",
      basePrice: 12,
      bumpPrice: 5,
      baseSummary: "Guía Principal + 72 Pictogramas Edición Pequeños Magos (2 PDFs)",
      bumpTitle: "Tableros Imprimibles Primero–Después y Mi Día (A4)",
      files: [
        Object.assign({}, basePic.files[0], { thumbSlug: "pictogramas-tea" }),
        {
          id: "pic-mago-02",
          tier: "base",
          badge: "Bono 1 · Pequeños Magos",
          title: "36 Pictogramas Ilustrados: Rutinas y Comunicación (Pequeños Magos)",
          desc: "4 láminas A4 recortables edición Pequeños Magos: 18 rutinas diarias (verde) y 18 comunicación (terracota).",
          filename: "02-Magos-Bono-1-Tarjetas-Rutinas-y-Comunicacion-TEA-Pequedoctor.pdf",
          thumbSlug: "pictogramas-tea",
          thumb: "assets/pictos-magos/rut-01.jpg"
        },
        {
          id: "pic-mago-03",
          tier: "base",
          badge: "Bono 2 · Pequeños Magos",
          title: "36 Pictogramas Ilustrados: Emociones y Salidas (Pequeños Magos)",
          desc: "4 láminas A4 recortables edición Pequeños Magos: 18 emociones y regulación (azul) y 18 salidas y citas (violeta).",
          filename: "03-Magos-Bono-2-Tarjetas-Emociones-Sensorial-y-Salidas-TEA-Pequedoctor.pdf",
          thumbSlug: "pictogramas-tea",
          thumb: "assets/pictos-magos/emo-01.jpg"
        },
        Object.assign({}, basePic.files[3], { thumbSlug: "pictogramas-tea" })
      ]
    };

    cat["pictogramas-tea-monstruos"] = {
      slug: "pictogramas-tea-monstruos",
      title: "Pack Pictogramas con Sentido — Edición Monstruos Amigables (TEA)",
      shortTitle: "Pictogramas TEA (Monstruos)",
      subtitle: "Guía clínica + 72 Pictogramas ilustrados de Monstruos Amigables + Tableros opcionales",
      kicker: "Edición Temática · Monstruos Amigables",
      heroImage: "../pictogramas-tea/assets/images/pic-hero.jpg",
      basePrice: 12,
      bumpPrice: 5,
      baseSummary: "Guía Principal + 72 Pictogramas Edición Monstruos Amigables (2 PDFs)",
      bumpTitle: "Tableros Imprimibles Primero–Después y Mi Día (A4)",
      files: [
        Object.assign({}, basePic.files[0], { thumbSlug: "pictogramas-tea" }),
        {
          id: "pic-mons-02",
          tier: "base",
          badge: "Bono 1 · Monstruos",
          title: "36 Pictogramas Ilustrados: Rutinas y Comunicación (Monstruos Amigables)",
          desc: "4 láminas A4 recortables edición Monstruos Amigables: 18 rutinas diarias (verde) y 18 comunicación (terracota).",
          filename: "02-Monstruos-Bono-1-Tarjetas-Rutinas-y-Comunicacion-TEA-Pequedoctor.pdf",
          thumbSlug: "pictogramas-tea",
          thumb: "assets/pictos-monstruos/rut-01.jpg"
        },
        {
          id: "pic-mons-03",
          tier: "base",
          badge: "Bono 2 · Monstruos",
          title: "36 Pictogramas Ilustrados: Emociones y Salidas (Monstruos Amigables)",
          desc: "4 láminas A4 recortables edición Monstruos Amigables: 18 emociones y regulación (azul) y 18 salidas y citas (violeta).",
          filename: "03-Monstruos-Bono-2-Tarjetas-Emociones-Sensorial-y-Salidas-TEA-Pequedoctor.pdf",
          thumbSlug: "pictogramas-tea",
          thumb: "assets/pictos-monstruos/emo-01.jpg"
        },
        Object.assign({}, basePic.files[3], { thumbSlug: "pictogramas-tea" })
      ]
    };
  }

  const pictoThemeFiles = {
    clasica: { label: "Edición Clásica", ids: ["pic-02", "pic-03"] },
    dinosaurios: { label: "Dinosaurios", ids: ["pic-dino-02", "pic-dino-03"] },
    princesas: { label: "Princesas", ids: ["pic-prin-02", "pic-prin-03"] },
    magos: { label: "Pequeños Magos", ids: ["pic-mago-02", "pic-mago-03"] },
    monstruos: { label: "Monstruos Amigables", ids: ["pic-mons-02", "pic-mons-03"] }
  };
  window.PEQUEDOCTOR_PICTO_THEMES = pictoThemeFiles;

  if (basePic) {
    const allThemeFiles = [];
    ["pictogramas-tea", "pictogramas-tea-dinosaurios", "pictogramas-tea-princesas", "pictogramas-tea-magos", "pictogramas-tea-monstruos"].forEach((s) => {
      const p = cat[s];
      if (!p) return;
      allThemeFiles.push(
        Object.assign({}, p.files[1], { thumbSlug: "pictogramas-tea" }),
        Object.assign({}, p.files[2], { thumbSlug: "pictogramas-tea" })
      );
    });
    cat["pictogramas-tea-coleccion"] = {
      slug: "pictogramas-tea-coleccion",
      title: "Colección Completa Pictogramas con Sentido (5 Temáticas · 360 tarjetas)",
      shortTitle: "Colección 5 Temáticas TEA",
      subtitle: "Guía clínica + las 5 temáticas completas (Clásica, Dinosaurios, Princesas, Magos y Monstruos)",
      kicker: "Colección Completa · 360 Pictogramas",
      heroImage: "../pictogramas-tea/assets/images/pic-hero.jpg",
      basePrice: 25,
      bumpPrice: 5,
      baseSummary: "Guía Principal + las 5 temáticas (11 PDFs · 360 pictogramas)",
      bumpTitle: "Tableros Imprimibles Primero–Después y Mi Día (A4)",
      files: [
        Object.assign({}, basePic.files[0], { thumbSlug: "pictogramas-tea" }),
        ...allThemeFiles,
        Object.assign({}, basePic.files[3], { thumbSlug: "pictogramas-tea" })
      ]
    };
  }

  cat["bundle-completo"] = {
    slug: "bundle-completo",
    title: "Bundle Completo Academia Pequedoctor (5 Packs)",
    shortTitle: "Bundle Completo (5 Packs)",
    subtitle: "Los 5 Packs Digitales del Dr. Stefano Pozzobon juntos con $25 USD de ahorro",
    kicker: "Oferta Especial · Biblioteca Completa",
    heroImage: "../pictogramas-tea/assets/images/pic-hero.jpg",
    basePrice: 35,
    bumpPrice: 15,
    baseSummary: "Los 5 Packs completos (15 PDFs: 5 Guías Principales + 10 Bonos)",
    bumpTitle: "Los 5 Materiales Imprimibles y Extras juntos (+5 PDFs = 20 PDFs totales)",
    files: bundleFiles
  };

  cat["15-estrategias-pantallas"] = {
    slug: "15-estrategias-pantallas",
    title: "15 Estrategias para Alejar a tu Hijo de las Pantallas (2.ª Edición)",
    shortTitle: "15 Estrategias Pantallas",
    subtitle: "Guía práctica basada en neurodesarrollo · 2.ª Edición ampliada con portada original",
    kicker: "Libro Digital · Neurodesarrollo en Casa",
    heroImage: "assets/images/portada-original-web.png",
    basePrice: 12,
    bumpPrice: 0,
    singleFile: true,
    tierLabel: "Edición Digital Completa (1 PDF)",
    baseSummary: "Libro completo en PDF + Acuerdo Familiar recortable + Guiones por edad + Reto Detox 7 días",
    bumpTitle: "",
    files: [
      {
        id: "pan-01",
        tier: "base",
        badge: "2.ª Edición · Libro Completo",
        title: "15 Estrategias para Alejar a tu Hijo de las Pantallas (2.ª Edición Web)",
        desc: "Edición revisada y ampliada con portada original, tiempos OMS/AAP, guiones por edad, semáforo digital, 50 ideas sin pantalla y reto detox de 7 días.",
        filename: "15-Estrategias-Pantallas-2da-Edicion-Pequedoctor.pdf",
        thumb: "assets/images/portada-original-web.png"
      }
    ]
  };

  cat["21-noches-sueno"] = {
    slug: "21-noches-sueno",
    title: "21 Noches para Dormir Mejor (2.ª Edición)",
    shortTitle: "21 Noches Sueño",
    subtitle: "20 estrategias validadas para padres que buscan soluciones sin traumas · 2.ª Edición",
    kicker: "Libro Digital · Sueño y Neurodesarrollo",
    heroImage: "assets/images/portada-original-web.png",
    basePrice: 12,
    bumpPrice: 0,
    singleFile: true,
    tierLabel: "Edición Digital Completa (1 PDF)",
    baseSummary: "Libro completo en PDF + 20 estrategias + Eje intestino-sueño + Tracker 21 días + Kit recortable",
    bumpTitle: "",
    files: [
      {
        id: "sue-01",
        tier: "base",
        badge: "2.ª Edición · Libro Completo",
        title: "21 Noches para Dormir Mejor (2.ª Edición Web)",
        desc: "Edición revisada y ampliada con portada original, 6 módulos, eje intestino–sueño, neurodiversidad, protocolo de 21 días y kit recortable.",
        filename: "21-Noches-para-Dormir-Mejor-2da-Edicion-Pequedoctor.pdf",
        thumb: "assets/images/portada-original-web.png"
      }
    ]
  };
})();
