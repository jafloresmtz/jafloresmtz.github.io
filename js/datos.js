/* ============================================================
   BóvedaJA — DATOS DE TU PÁGINA DE ENLACES · jafloresmtz
   Edita solo este archivo para cambiar textos y enlaces.
   - Un enlace vacío ("") muestra la tarjeta como "Próximamente".
   - visible: false oculta un elemento sin borrarlo.
   ============================================================ */
window.PAGINA = {
  version: '1.0',

  perfil: {
    nombre: 'José Antonio Flores Martínez',
    usuario: '@jafloresmtz01',
    foto: 'img/autor.jpg',
    bio: 'Informático · Ciberseguridad · Autor PERITUS · Apps con IA',
    frase: 'Soluciones que te facilitan las cosas y resuelven problemas.',
  },

  // Iconos disponibles: tiktok, instagram, youtube, facebook, whatsapp, amazon, correo, web
  redes: [
    { red: 'tiktok', url: 'https://www.tiktok.com/@jafloresmtz01', visible: true },
    { red: 'instagram', url: 'https://www.instagram.com/jafloresmtz01', visible: true },
    { red: 'youtube', url: 'https://www.youtube.com/@jafloresmtz01', visible: true },
    { red: 'facebook', url: 'https://www.facebook.com/jafloresmtz01', visible: true },
    // Pon tu número con lada, sin espacios ni signos. Ejemplo: '5219621234567'
    { red: 'whatsapp', numero: '529613261477', mensaje: 'Hola José Antonio, vengo de tu página de enlaces.', visible: true },
  ],

  // Enlace destacado (brilla y late suavemente). Déjalo con visible: false si no quieres ninguno.
  destacado: {
    visible: true,
    etiqueta: 'Serie completa',
    titulo: 'Ponte a Prueba · 6 libros PERITUS',
    texto: '360 retos por libro para medir lo que sabes, de principiante a experto.',
    // Cuando tengas tu página de autor de Amazon (Author Central), pégala aquí.
    url: 'https://www.amazon.com/stores/author/B0HVV9HMYK',
  },

  libros: {
    visible: true,
    titulo: 'Mis libros',
    // Pega el enlace directo de cada libro en "url". Si lo dejas vacío, se usa una búsqueda en Amazon.
    tienda: 'https://www.amazon.com.mx/s?k=',
    lista: [
      { titulo: 'Marketing Digital', completo: 'Desafío Marketing Digital', portada: 'img/libros/marketing-digital.jpg', url: 'https://www.amazon.com/dp/B0HV9PJ8KG', visible: true },
      { titulo: 'Desarrollo Web', completo: 'Desafío Desarrollo Web', portada: 'img/libros/desarrollo-web.jpg', url: 'https://www.amazon.com/dp/B0HVB2JQ1F', visible: true },
      { titulo: 'Apps Móviles', completo: 'Desafío Desarrollo de Aplicaciones Móviles', portada: 'img/libros/aplicaciones-moviles.jpg', url: 'https://www.amazon.com/dp/B0HW1J7DTG', visible: true },
      { titulo: 'Videojuegos', completo: 'Desafío Desarrollo de Videojuegos', portada: 'img/libros/videojuegos.jpg', url: 'https://www.amazon.com/dp/B0HW13T6S5', visible: true },
      { titulo: 'Hacking Ético', completo: 'Desafío Hacking Ético', portada: 'img/libros/hacking-etico.jpg', url: 'https://www.amazon.com/dp/B0HX1WFWMS', visible: true },
      { titulo: 'Inteligencia Artificial', completo: 'Desafío Inteligencia Artificial', portada: 'img/libros/inteligencia-artificial.jpg', url: 'https://www.amazon.com/dp/B0HX28LJSF', visible: true },
      // Aún no está publicado en KDP (la biblioteca muestra 6 títulos en línea). Pon visible: true y su enlace al publicarlo.
      { titulo: 'Diseño Gráfico', completo: 'Desafío Diseño Gráfico', portada: 'img/libros/diseno-grafico.jpg', url: 'https://www.amazon.com/stores/author/B0HVV9HMYK', visible: false },
    ],
  },

  ebooks: {
    visible: true,
    titulo: 'Mis ebooks',
    descripcion: '13 guías prácticas de ciberseguridad, en PDF y en español.',
    // Pega en "url" el enlace de venta de Hotmart (pay.hotmart.com/... o tu página de ventas).
    // Mientras esté vacío, la tarjeta se muestra pero no lleva a ningún sitio.
    boton: 'Comprar en Hotmart',
    lista: [
      { titulo: 'Hacking Ético desde Cero', tema: 'Tu primer pentest paso a paso', portada: 'img/ebooks/hacking-etico-desde-cero.jpg', url: 'https://go.hotmart.com/V108703355I', visible: true },
      { titulo: 'La Red al Desnudo', tema: 'Redes de computadoras', portada: 'img/ebooks/la-red-al-desnudo.jpg', url: 'https://go.hotmart.com/U108703300R', visible: true },
      { titulo: 'Domina la Terminal', tema: 'Comandos y scripts en Windows y Linux', portada: 'img/ebooks/domina-la-terminal.jpg', url: 'https://go.hotmart.com/Q108703331P', visible: true },
      { titulo: 'Capa 8', tema: 'Ingeniería social', portada: 'img/ebooks/capa-8.jpg', url: 'https://go.hotmart.com/W108929434R', visible: true },
      { titulo: 'Blindaje Digital', tema: 'Hardening', portada: 'img/ebooks/blindaje-digital.jpg', url: 'https://go.hotmart.com/A108929886R', visible: true },
      { titulo: 'Cifrado Total', tema: 'Criptografía y criptoanálisis', portada: 'img/ebooks/cifrado-total.jpg', url: 'https://go.hotmart.com/X108929938I', visible: true },
      { titulo: 'Señal Abierta', tema: 'Auditoría de redes inalámbricas', portada: 'img/ebooks/senal-abierta.jpg', url: 'https://go.hotmart.com/S108929973H', visible: true },
      { titulo: 'Huellas Digitales', tema: 'Informática forense', portada: 'img/ebooks/informatica-forense.jpg', url: 'https://go.hotmart.com/W108697365P', visible: true },
      { titulo: 'Sin Rastro', tema: 'Anti-forense', portada: 'img/ebooks/sin-rastro.jpg', url: 'https://go.hotmart.com/F108929400F', visible: true },
      { titulo: 'Disección Digital', tema: 'Análisis estático de malware', portada: 'img/ebooks/diseccion-digital-malware.jpg', url: 'https://go.hotmart.com/W108703375T', visible: true },
      { titulo: 'Código al Descubierto', tema: 'Ingeniería inversa paso a paso', portada: 'img/ebooks/codigo-al-descubierto-reversing.jpg', url: 'https://go.hotmart.com/K108703391X', visible: true },
      { titulo: 'Punto de Quiebre', tema: 'Desarrollo de exploits', portada: 'img/ebooks/punto-de-quiebre.jpg', url: 'https://go.hotmart.com/O108929460F', visible: true },
      { titulo: 'Mensajes Invisibles', tema: 'Esteganografía', portada: 'img/ebooks/mensajes-invisibles.jpg', url: 'https://go.hotmart.com/J108929349M', visible: true },
    ],
  },

  // Ebooks de otras temáticas, separados de los de ciberseguridad.
  ebooksIA: {
    visible: true,
    titulo: 'IA y productividad',
    // Texto de la etiqueta cuando aún no hay enlace. Déjalo en '' para no mostrar ninguna.
    sinEnlace: '',
    lista: [
      // Con "portada" se muestran como portadas (igual que los ebooks de ciberseguridad).
      { titulo: 'Claude AI desde Cero', tema: 'Multiplica tu productividad con Claude', portada: 'img/ebooks/claude-ai-desde-cero.jpg', url: 'https://go.hotmart.com/L106105618N', visible: true },
      { titulo: 'Vibe Coding 2026', tema: 'Crea apps con IA sin saber programar', portada: 'img/ebooks/vibe-coding-2026.jpg', url: 'https://go.hotmart.com/V106105738F', visible: true },
    ],
  },

  proyectos: {
    visible: true,
    titulo: 'Mis proyectos',
    etiquetaGaleria: 'Próximamente en línea',
    lista: [
      {
        nombre: '¿Qué cocino hoy?',
        texto: 'Ideas de comida casera con lo que tienes en la despensa, con receta paso a paso.',
        icono: 'img/que-cocino-hoy.png',
        fondoIcono: '#FDEBDD', // el tono crema rosado de su propia web, para que destaque
        capturas: [
          'img/proyectos/que-cocino-hoy-1.jpg',
          'img/proyectos/que-cocino-hoy-2.jpg',
          'img/proyectos/que-cocino-hoy-3.jpg',
          'img/proyectos/que-cocino-hoy-4.jpg',
        ],
        url: '', // Pega aquí la dirección cuando esté publicada.
        visible: true,
      },
    ],
  },

  apps: {
    visible: true,
    titulo: 'Mis apps',
    iconoCuadrado: true,
    // Cuando publiques en Google Play, pega el enlace de la Play Store en "url".
    // "capturas" abre una galería de vista previa al tocar la tarjeta.
    lista: [
      {
        nombre: 'Joseant Scan',
        texto: 'Escanea, comprime y envía tus documentos. Sin anuncios y sin marcas de agua: nada se sube a internet.',
        icono: 'img/apps/joseant-scan-icono.png',
        capturas: ['img/apps/joseant-scan-1.jpg', 'img/apps/joseant-scan-2.jpg'],
        url: '',
        visible: true,
      },
      {
        nombre: 'Guardián WiFi',
        texto: 'Descubre quién está conectado a tu red WiFi y detecta dispositivos desconocidos.',
        icono: 'img/apps/guardian-wifi-icono.png',
        capturas: ['img/apps/guardian-wifi-1.jpg', 'img/apps/guardian-wifi-2.jpg'],
        url: '',
        visible: true,
      },
    ],
  },
};
