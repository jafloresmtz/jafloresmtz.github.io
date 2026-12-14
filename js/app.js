/* Construye la página a partir de js/datos.js. Todo el texto entra con textContent (sin riesgo de inyección). */
(function () {
  'use strict';
  const D = window.PAGINA;
  const raiz = document.getElementById('app');
  if (!D || !raiz) return;

  // ---------- Iconos SVG ----------
  const ICONOS = {
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12a31 31 0 0 0 .4 3.8 3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15.2V8.8l5.2 3.2Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.8c0-.8.5-1 .9-1h2.4V2.1L14 2c-3.6 0-4.4 2.7-4.4 4.4v2.1H7.5v3.8h2.1V22H14v-9.7h3l.4-3.8Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.4-.3Z"/></svg>',
    amazon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 16c5 3.5 13 3.5 18 0"/><path d="M18 14.5l3 1.5-.8 3"/><path d="M9 5h6l-1 6h-4z" stroke-linejoin="round"/></svg>',
    correo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    carrito: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>',
    movil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>',
    chispa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/></svg>',
    codigo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/></svg>',
    compartir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
  };
  const NOMBRES_RED = { tiktok: 'TikTok', instagram: 'Instagram', youtube: 'YouTube', facebook: 'Facebook', whatsapp: 'WhatsApp', amazon: 'Amazon', correo: 'Correo', web: 'Sitio web' };

  // ---------- Utilidades ----------
  let orden = 0;
  function el(etiqueta, clase, texto) {
    const n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function icono(nombre) {
    const s = el('span');
    s.innerHTML = ICONOS[nombre] || ''; // solo SVG fijos de este archivo
    s.style.display = 'contents';
    return s;
  }
  function enlaceExterno(a, url) {
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
  function animar(n) {
    n.classList.add('aparece');
    n.style.setProperty('--i', orden++);
    return n;
  }
  const visibles = (lista) => (lista || []).filter((x) => x && x.visible !== false);

  // ---------- Barra superior ----------
  const barra = animar(el('div', 'barra'));
  const logo = el('span', 'logo-app');
  const logoImg = el('img');
  logoImg.src = 'icono-512.png';
  logoImg.alt = '';
  logoImg.width = 34; logoImg.height = 34;
  logo.appendChild(logoImg);
  logo.appendChild(el('span', 'logo-nombre', 'BóvedaJA'));
  logo.title = 'BóvedaJA · Bóveda de Enlaces';
  barra.appendChild(logo);
  const botonCompartir = el('button', 'boton-icono');
  botonCompartir.type = 'button';
  botonCompartir.title = 'Compartir esta página';
  botonCompartir.setAttribute('aria-label', 'Compartir esta página');
  botonCompartir.appendChild(icono('compartir'));
  botonCompartir.addEventListener('click', compartir);
  barra.appendChild(botonCompartir);
  raiz.appendChild(barra);

  // ---------- Perfil ----------
  const P = D.perfil || {};
  const perfil = animar(el('header', 'perfil'));
  const avatar = el('div', 'avatar');
  const foto = el('img');
  foto.src = P.foto;
  foto.alt = 'Foto de ' + (P.nombre || '');
  foto.width = 108; foto.height = 108;
  avatar.appendChild(foto);
  const verif = el('span', 'verificado', 'JA');
  verif.title = 'jafloresmtz';
  avatar.appendChild(verif);
  perfil.appendChild(avatar);
  perfil.appendChild(el('h1', 'nombre', P.nombre));
  const usuario = el('p', 'usuario');
  const usuarioTxt = el('span');
  usuario.appendChild(usuarioTxt);
  usuario.appendChild(el('span', 'cur', '_'));
  perfil.appendChild(usuario);
  if (P.bio) perfil.appendChild(el('p', 'bio', P.bio));
  if (P.frase) perfil.appendChild(el('p', 'frase', P.frase));

  // Redes
  const redes = el('nav', 'redes');
  redes.setAttribute('aria-label', 'Redes sociales');
  visibles(D.redes).forEach((r) => {
    let url = r.url;
    if (r.red === 'whatsapp') {
      if (!r.numero) return; // sin número no se muestra
      url = 'https://wa.me/' + String(r.numero).replace(/\D/g, '') + (r.mensaje ? '?text=' + encodeURIComponent(r.mensaje) : '');
    }
    if (!url) return;
    const a = el('a', 'red');
    enlaceExterno(a, url);
    a.setAttribute('aria-label', NOMBRES_RED[r.red] || r.red);
    a.title = NOMBRES_RED[r.red] || r.red;
    a.appendChild(icono(r.red));
    redes.appendChild(a);
  });
  if (redes.children.length) perfil.appendChild(redes);
  raiz.appendChild(perfil);

  // Efecto de escritura del usuario (@...), como en una terminal
  (function escribirUsuario() {
    const texto = P.usuario || '';
    const reducir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducir) { usuarioTxt.textContent = texto; return; }
    let i = 0;
    (function paso() {
      usuarioTxt.textContent = texto.slice(0, ++i);
      if (i < texto.length) setTimeout(paso, 65);
    })();
  })();

  // ---------- Enlace destacado ----------
  const Dt = D.destacado;
  if (Dt && Dt.visible !== false && Dt.url) {
    const a = animar(el('a', 'destacado'));
    enlaceExterno(a, Dt.url);
    if (Dt.etiqueta) a.appendChild(el('span', 'etiqueta', '★ ' + Dt.etiqueta));
    a.appendChild(el('p', 'titulo', Dt.titulo));
    if (Dt.texto) a.appendChild(el('p', 'texto', Dt.texto));
    const f = el('span', 'flecha'); f.appendChild(icono('flecha')); a.appendChild(f);
    raiz.appendChild(a);
  }

  // ---------- Secciones ----------
  function seccion(titulo, comando) {
    const s = animar(el('section', 'seccion'));
    const h = el('h2', 'seccion-titulo');
    h.appendChild(el('span', 'prompt', '$'));
    h.appendChild(document.createTextNode(' ' + comando + ' '));
    const t = el('span', null, '# ' + titulo);
    t.style.color = 'var(--texto)';
    h.appendChild(t);
    s.appendChild(h);
    raiz.appendChild(s);
    return s;
  }

  // Rejilla de portadas (libros de Amazon y ebooks de Hotmart)
  function rejillaPortadas(bloque, op) {
    if (!bloque || bloque.visible === false || !visibles(bloque.lista).length) return;
    const s = seccion(bloque.titulo, op.comando);
    if (bloque.descripcion) s.appendChild(el('p', 'seccion-desc', bloque.descripcion));
    const rejilla = el('div', 'libros');
    const lista = visibles(bloque.lista);
    const ultimoSolo = lista.length % 2 === 1;
    lista.forEach((b, n) => {
      const url = op.url(b);
      const a = el(url ? 'a' : 'div', 'libro' + (url ? '' : ' sin-enlace'));
      if (url) enlaceExterno(a, url);
      a.title = b.completo || b.titulo;
      const port = el('div', 'portada');
      port.style.aspectRatio = op.proporcion;
      const img = el('img');
      img.src = b.portada;
      img.alt = 'Portada de ' + (b.completo || b.titulo);
      img.loading = 'lazy';
      port.appendChild(img);
      a.appendChild(port);
      const info = el('div', 'info');
      // Si el último queda solo en su fila, se muestra ancho y con más detalle.
      const ancho = ultimoSolo && n === lista.length - 1;
      if (ancho && op.etiqueta) info.appendChild(el('span', 'nuevo', op.etiqueta));
      info.appendChild(el('p', 'titulo', b.titulo));
      const sub = op.sub(b, ancho);
      if (sub) info.appendChild(el('p', 'sub', sub));
      if (url) {
        const btn = el('span', 'boton');
        btn.appendChild(icono('carrito'));
        btn.appendChild(document.createTextNode(op.boton));
        info.appendChild(btn);
      }
      a.appendChild(info);
      rejilla.appendChild(a);
    });
    s.appendChild(rejilla);
  }

  const L = D.libros;
  if (L) rejillaPortadas(L, {
    comando: 'ls libros/',
    proporcion: '400 / 525',
    boton: 'Ver en Amazon',
    etiqueta: 'Desafío',
    url: (b) => b.url || (L.tienda + encodeURIComponent(b.completo + ' PERITUS')),
    sub: (b, ancho) => (ancho ? '360 retos para medir lo que sabes, de principiante a experto.' : ''),
  });

  const E = D.ebooks;
  if (E) rejillaPortadas(E, {
    comando: 'ls ebooks/',
    proporcion: '400 / 566',
    boton: E.boton || 'Comprar en Hotmart',
    etiqueta: 'Guía práctica',
    url: (b) => b.url,
    sub: (b) => b.tema,
  });

  // Proyectos y apps comparten el mismo tipo de tarjeta
  function tarjetas(bloque, comando, iconoPorDefecto) {
    if (!bloque || bloque.visible === false || !visibles(bloque.lista).length) return;
    const s = seccion(bloque.titulo, comando);
    const cont = el('div', 'tarjetas');
    visibles(bloque.lista).forEach((p) => {
      const conGaleria = !p.url && p.capturas && p.capturas.length;
      const t = el(p.url ? 'a' : conGaleria ? 'button' : 'div', 'tarjeta' + (p.url || conGaleria ? '' : ' en-espera'));
      if (p.url) enlaceExterno(t, p.url);
      if (conGaleria) {
        t.type = 'button';
        t.setAttribute('aria-label', 'Ver vista previa de ' + p.nombre);
        t.addEventListener('click', () => abrirGaleria(p, bloque.etiquetaGaleria || 'Próximamente en Google Play'));
      }
      const ic = el('div', 'icono' + (bloque.iconoCuadrado ? ' cuadrado' : ''));
      if (p.fondoIcono) { ic.style.background = p.fondoIcono; ic.style.borderColor = 'transparent'; }
      if (p.icono && ICONOS[p.icono]) {
        ic.appendChild(icono(p.icono));
      } else if (p.icono) {
        const img = el('img'); img.src = p.icono; img.alt = ''; img.loading = 'lazy';
        ic.appendChild(img);
      } else {
        ic.appendChild(icono(iconoPorDefecto));
      }
      t.appendChild(ic);
      const c = el('div', 'cuerpo');
      c.appendChild(el('p', 'nombre-t', p.nombre));
      if (p.texto) c.appendChild(el('p', 'texto', p.texto));
      t.appendChild(c);
      if (p.url) { const f = el('span', 'flecha'); f.appendChild(icono('flecha')); t.appendChild(f); }
      else {
        const pendiente = bloque.sinEnlace != null ? bloque.sinEnlace : 'Próximamente';
        if (pendiente) c.appendChild(el('span', 'pronto', pendiente));
        if (conGaleria) c.appendChild(el('span', 'ver-previa', 'Ver vista previa →'));
      }
      cont.appendChild(t);
    });
    s.appendChild(cont);
  }
  const EI = D.ebooksIA;
  if (EI && visibles(EI.lista || []).some((b) => b.portada)) {
    rejillaPortadas(EI, {
      comando: 'ls ebooks/ia/',
      proporcion: '400 / 566',
      boton: EI.boton || 'Comprar en Hotmart',
      etiqueta: 'Guía práctica',
      url: (b) => b.url,
      sub: (b) => b.tema,
    });
  } else {
    tarjetas(EI, 'ls ebooks/ia/', 'chispa');
  }
  tarjetas(D.proyectos, 'ls proyectos/', 'web');
  tarjetas(D.apps, 'ls apps/', 'movil');

  // ---------- Pie ----------
  const pie = animar(el('footer', 'pie'));
  const marca = el('p', 'marca');
  const b = el('b', null, 'JA');
  marca.appendChild(b);
  marca.appendChild(document.createTextNode(' · jafloresmtz'));
  pie.appendChild(marca);
  pie.appendChild(el('p', 'eslogan', 'Soluciones que resuelven.'));
  const ver = el('span', 'version', 'BóvedaJA v' + (D.version || '1.0'));
  pie.appendChild(ver);
  raiz.appendChild(pie);
  if (window.FirmaDev) window.FirmaDev.activar(ver);

  // ---------- Galería de vista previa ----------
  function abrirGaleria(p, etiqueta) {
    if (document.querySelector('.galeria')) return;
    const capa = el('div', 'galeria');
    capa.setAttribute('role', 'dialog');
    capa.setAttribute('aria-modal', 'true');
    capa.setAttribute('aria-label', 'Vista previa de ' + p.nombre);
    const caja = el('div', 'galeria-caja');
    const cab = el('div', 'galeria-cab');
    if (p.icono && !ICONOS[p.icono]) {
      const ic = el('img', 'galeria-icono'); ic.src = p.icono; ic.alt = '';
      if (p.fondoIcono) { ic.style.background = p.fondoIcono; ic.style.objectFit = 'contain'; ic.style.padding = '3px'; }
      cab.appendChild(ic);
    }
    const tit = el('div', 'galeria-tit');
    tit.appendChild(el('p', 'nombre-t', p.nombre));
    tit.appendChild(el('span', 'pronto', etiqueta));
    cab.appendChild(tit);
    const cerrarBtn = el('button', 'boton-icono galeria-cerrar', '✕');
    cerrarBtn.type = 'button';
    cerrarBtn.setAttribute('aria-label', 'Cerrar');
    cab.appendChild(cerrarBtn);
    caja.appendChild(cab);
    const tira = el('div', 'galeria-tira');
    p.capturas.forEach((src, n) => {
      const img = el('img');
      img.src = src;
      img.alt = 'Captura ' + (n + 1) + ' de ' + p.nombre;
      // Las capturas de escritorio (horizontales) se muestran más anchas.
      const marcar = () => { if (img.naturalWidth > img.naturalHeight) img.classList.add('horizontal'); };
      if (img.complete) marcar(); else img.addEventListener('load', marcar);
      tira.appendChild(img);
    });
    caja.appendChild(tira);
    caja.appendChild(el('p', 'galeria-nota', 'Capturas de la versión en desarrollo.'));
    capa.appendChild(caja);

    const previo = document.activeElement;
    const cerrar = () => {
      capa.remove();
      document.removeEventListener('keydown', alTeclear, true);
      document.body.style.overflow = '';
      if (previo && previo.focus) previo.focus();
    };
    const alTeclear = (e) => { if (e.key === 'Escape') { e.stopPropagation(); cerrar(); } };
    capa.addEventListener('click', (e) => { if (e.target === capa) cerrar(); });
    cerrarBtn.addEventListener('click', cerrar);
    document.addEventListener('keydown', alTeclear, true);
    document.body.style.overflow = 'hidden';
    document.body.appendChild(capa);
    cerrarBtn.focus();
  }

  // ---------- Compartir ----------
  const aviso = el('div', 'aviso');
  aviso.setAttribute('role', 'status');
  document.body.appendChild(aviso);
  let relojAviso = 0;
  function avisar(txt) {
    aviso.textContent = txt;
    aviso.classList.add('visible');
    clearTimeout(relojAviso);
    relojAviso = setTimeout(() => aviso.classList.remove('visible'), 2200);
  }
  async function compartir() {
    const datos = { title: document.title, text: P.frase || '', url: location.href };
    if (navigator.share) {
      try { await navigator.share(datos); } catch (e) { /* el usuario canceló */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(location.href);
      avisar('Enlace copiado. Pégalo donde quieras.');
    } catch (e) {
      avisar('No se pudo copiar. Copia la dirección del navegador.');
    }
  }
})();
