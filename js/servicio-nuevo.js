/**
 * servicio-nuevo.js — LivLin · páginas de Líneas de acción (servicios/*.html y servicios.html)
 * Añade, sin métricas de impacto:
 *  1) bajo la portada, un bloque «Para quién · Cómo funciona» de ese servicio (según lo que ya sabemos de la
 *     plataforma y de cada línea de acción);
 *  2) en lugar de la lista repetida de 8 tarjetas, «Líneas de acción»: los 8 servicios agrupados en las
 *     tres etapas del inicio, con «Estás aquí».
 * Sin JavaScript la página queda como estaba.
 */
(function () {
  'use strict';
  var path = location.pathname.replace(/\/+$/, '');
  var slug = (path.split('/').pop() || '').replace(/\.html$/, '');
  var enServicios = /\/servicios\//.test(path);
  var base = enServicios ? '../' : '';

  var KEY = { 'conversacion-orientacion': 'orientacion', 'visita-diagnostica': 'visita', 'diseno-regenerativo': 'diseno',
              'huerto-urbano': 'huerto', 'bancales-autorregantes': 'huerto', 'educacion-ambiental': 'educacion', 'facilitacion-organizacional': 'facilitacion',
              'monitoreo': 'mel', 'soluciones-digitales': 'digital' };
  var HREF = { orientacion: 'conversacion-orientacion.html', visita: 'visita-diagnostica.html', diseno: 'diseno-regenerativo.html',
               huerto: 'huerto-urbano.html', educacion: 'educacion-ambiental.html', facilitacion: 'facilitacion-organizacional.html',
               mel: 'monitoreo.html', digital: 'soluciones-digitales.html' };
  var ETAPAS = [
    { t: 'Aclara tu visión', c: '#3CA0C9', claves: ['orientacion', 'visita', 'educacion', 'facilitacion'] },
    { t: 'Haz un plan maestro', c: '#2FA37A', claves: ['diseno', 'huerto'] },
    { t: 'Mide tu impacto', c: '#BC3CC9', claves: ['mel', 'digital'] }
  ];
  var key = KEY[slug];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // ---------- 1) Para quién · Cómo funciona (solo con lo que ya está dicho en la web y en la plataforma)
  var GUIA = {
    orientacion: {
      eyebrow: 'Primer paso', titulo: 'Una conversación para ver el camino',
      lead: 'Una conversación online de unos 20 minutos, sin costo, para entender tu visión y tu contexto. Existen muchos caminos posibles: al conversar, identificamos el que mejor se adapta a tu propósito.',
      para: ['Personas, familias y grupos que quieren vivir mejor en su espacio y no saben por dónde partir.',
             'Organizaciones y empresas que exploran un proyecto de regeneración.',
             'Quienes quieren saber si LivLin es una buena compañía para su visión.'],
      pasos: [['Agendas', 'Eliges el momento que te acomoda.'],
              ['Nos cuentas', 'Tu visión, un poco del contexto y lo que estás buscando.'],
              ['Vemos en conjunto', 'Si hay compatibilidad y cuál es el mejor primer paso.'],
              ['Seguimos', 'Si conviene, coordinamos una visita diagnóstica a tu espacio.']],
      cambia: [['Claridad', 'Sabes por dónde partir y qué puede esperar tu espacio.'],
               ['Un primer paso concreto', 'Sin compromiso y con una recomendación honesta.'],
               ['Menos dudas', 'Resolvemos tus preguntas antes de tomar decisiones.']],
      siguiente: 'visita'
    },
    visita: {
      eyebrow: 'Del conversar al conocer tu espacio', titulo: 'Así es la visita',
      lead: 'Un recorrido de 1 a 2 horas por tu espacio para leer sus patrones naturales y reconocer su potencial.',
      para: ['Hogares, comunidades, escuelas y organizaciones que quieren partir con claridad.',
             'Quienes sienten que su espacio tiene potencial y no saben cómo aprovecharlo.',
             'Grupos que quieren una base de datos ordenada antes de diseñar.'],
      pasos: [['Conversamos', 'Primero una asesoría gratuita online, para definir si conviene visitar tu espacio.'],
              ['Visitamos', 'Recorremos tu espacio contigo y con quienes lo habitan.'],
              ['Registramos', 'Tu proyecto queda habilitado en la plataforma, listo para seguir creciendo.']],
      siguiente: 'diseno'
    },
    diseno: {
      eyebrow: 'Haz un plan maestro', titulo: 'De los patrones del lugar a un plan de acción',
      lead: 'Un plan maestro que parte de los patrones de la naturaleza en tu espacio y de los propósitos de quienes lo habitan.',
      para: ['Hogares, terrenos, organizaciones y empresas.',
             'Espacios que quieren avanzar con claridad, sin improvisar cada decisión.',
             'Quienes ya hicieron la visita diagnóstica y quieren un plan para el futuro.'],
      pasos: [['Estudiamos', 'Los patrones de la naturaleza en tu espacio: sol, temperatura, viento y lluvia.'],
              ['Mapeamos', 'Definimos zonas y reconocemos lo que el lugar ya tiene.'],
              ['Identificamos', 'El potencial del lugar, conectado con los propósitos de quienes lo habitan.'],
              ['Elaboramos', 'Un plan de acción: el plan maestro, con vista de dron si lo deseas.']],
      ayuda: ['Cultivar alimentos agroecológicos', 'Reducir costos', 'Eficiencia energética', 'Gestionar residuos', 'Ahorrar agua',
              'Mejorar la biodiversidad', 'Espacios saludables', 'Energía solar', 'Sombrear y refrescar'],
      siguiente: 'huerto'
    },
    educacion: {
      eyebrow: 'Aprender haciendo', titulo: 'Cómo son nuestros talleres',
      lead: 'Talleres participativos donde se aprende haciendo y se aprende a cuidar la vida en comunidad.',
      para: ['Grupos familiares y público general.', 'Personas adultas e infancias.',
             'Comunidades, escuelas y organizaciones que quieren aprender en conjunto.'],
      pasos: [['Conversamos', 'Qué quiere aprender el grupo y con qué espacio cuenta.'],
              ['Aprendemos en conjunto', 'Talleres participativos, como lombricultura, compostaje o agricultura urbana y comunitaria.'],
              ['Pasamos a la práctica', 'Lo aprendido se lleva al espacio: huerta, compostera, riego.'],
              ['Seguimos', 'Cada taller abre el camino al siguiente: de una compostera a una huerta, y de la huerta al territorio.']],
      cambia: [['Conocimiento que se queda', 'El grupo gana herramientas para seguir sin depender de nadie.'],
               ['Autonomía', 'Más confianza para cuidar la huerta, la compostera y el agua.'],
               ['Vínculos', 'Aprender en conjunto fortalece la comunidad.'],
               ['Cultura de cuidado', 'Se contagia a las infancias y a las personas adultas.']],
      siguiente: 'huerto'
    },
    facilitacion: {
      eyebrow: 'Procesos para organizaciones y comunidades', titulo: 'Cómo acompañamos a tu grupo',
      lead: 'Acompañamos a grupos humanos en procesos inspirados en el buen vivir, con metodologías participativas.',
      para: ['Organizaciones, comunidades y grupos humanos.',
             'Equipos que quieren acordar su propósito y cómo avanzar.',
             'Procesos que buscan que cada voz del grupo sea parte de la decisión.'],
      pasos: [['Conversamos', 'El propósito común y el momento que vive el grupo.'],
              ['Facilitamos', 'Sesiones con metodologías participativas, adaptadas a tu grupo y a su momento.'],
              ['Construimos', 'Una Teoría de Cambio con el grupo: de dónde partimos y a dónde queremos llegar.'],
              ['Dejamos registro', 'El proceso queda ordenado para poder acompañar su avance.']],
      cambia: [['Una visión compartida', 'El grupo siente propio el rumbo que eligió.'],
               ['Acuerdos claros', 'Se sabe quién hace qué y para qué.'],
               ['Mejor coordinación', 'Menos fricción y más confianza para trabajar en conjunto.'],
               ['Un punto de partida para medir', 'La Teoría de Cambio permite seguir el avance y aprender.']],
      siguiente: 'mel'
    },
    mel: {
      eyebrow: 'Mide tu impacto', titulo: 'Medir para decidir mejor, aprender y mostrar lo que lograste',
      lead: 'Aplicamos metodologías de monitoreo, evaluación y aprendizaje (MEL) con la herramienta que tu proyecto necesite. La plataforma de Indagación Regenerativa es la que usa LivLin, pero podemos trabajar con cualquier otra o crear una a la medida.',
      para: ['Proyectos, organizaciones y comunidades que quieren acompañar su avance con datos claros.',
             'Equipos que necesitan mostrar resultados a quienes financian, a las alianzas y a la comunidad.',
             'Quienes ya implementan y quieren aprender de lo que resulta y de lo que no.'],
      herramientas: [['Planillas o tableros simples', 'Para partir rápido y con poco, sin complicar al equipo.'],
                     ['Aplicaciones a medida', 'Cuando el proyecto necesita registrar y visualizar a su manera.'],
                     ['Plataforma de Indagación Regenerativa', 'La que LivLin usa en sus propios proyectos, con la Flor de la Permacultura como mapa.']],
      cambia: [['Decidir con evidencia', 'Las decisiones se apoyan en datos y no solo en la intuición.'],
               ['Aprender de lo que resulta', 'Y también de lo que no resulta, para ajustar a tiempo.'],
               ['Alinear al equipo', 'Una Teoría de Cambio compartida orienta a cada persona del grupo.'],
               ['Mostrar resultados', 'Evidencia clara para la comunidad, las alianzas, las postulaciones y quienes financian.'],
               ['Ahorrar tiempo', 'Datos ordenados desde el inicio, sin reconstruir informes al final.'],
               ['Celebrar y mejorar', 'Ver los avances motiva al equipo y abre la mejora continua.']],
      siguiente: 'digital'
    },
    digital: {
      eyebrow: 'Mide tu impacto', titulo: 'Herramientas digitales a la medida',
      lead: 'Si tu proyecto necesita una herramienta que no existe, la creamos: aplicaciones, plataformas y sitios web que destraban procesos humanos.',
      para: ['Organizaciones y proyectos que repiten tareas manuales o tienen datos dispersos.',
             'Equipos que quieren registrar y visualizar su avance a su manera.',
             'Quienes necesitan una solución concreta para un proceso del grupo.'],
      pasos: [['Entendemos', 'El proceso humano que se quiere destrabar y quiénes lo usan.'],
              ['Diseñamos', 'La solución más simple que resuelve lo importante.'],
              ['Construimos', 'Una aplicación web o plataforma a medida.'],
              ['Acompañamos', 'El uso y los ajustes, para que la herramienta siga sirviendo.']],
      cambia: [['Menos trabajo manual', 'Y menos errores al repetir tareas.'],
               ['Datos en un solo lugar', 'Información ordenada y a la mano.'],
               ['Base para medir el impacto', 'Lo que se registra hoy permite evaluar y aprender mañana.'],
               ['Una herramienta propia', 'Pensada para la forma de trabajar de tu grupo.']],
      siguiente: null
    }
  };
  var NOMBRES = { orientacion: 'Asesoría gratuita online', visita: 'Visita diagnóstica', diseno: 'Diseño regenerativo', huerto: 'Huerta Agroecológica',
                  educacion: 'Educación ambiental', facilitacion: 'Facilitación organizacional', mel: 'Monitoreo, evaluación y aprendizaje (MEL)', digital: 'Soluciones digitales' };

  function guia() {
    var g = GUIA[key], hero = document.querySelector('.service-hero-bg');
    if (!g || !hero) return;
    var s = document.createElement('section');
    s.className = 'sv-guia';
    s.setAttribute('aria-label', 'Para quién y cómo funciona');
    var derecha = g.pasos
      ? '<div class="sv-guia-pasos"><h3>Cómo funciona</h3><ol>' + g.pasos.map(function (p) { return '<li><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ol></div>'
      : '<div class="sv-guia-pasos sv-guia-herr"><h3>Con la herramienta que tu proyecto necesite</h3><ol>' + g.herramientas.map(function (p) { return '<li><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ol></div>';
    s.innerHTML = '<div class="container">' +
      '<div class="sv-guia-cab"><span class="eyebrow">' + esc(g.eyebrow) + '</span><h2>' + esc(g.titulo) + '</h2>' + (g.lead ? '<p class="sv-guia-lead">' + esc(g.lead) + '</p>' : '') + '</div>' +
      '<div class="sv-guia-grid">' +
        '<div class="sv-guia-para"><h3>Para quiénes</h3><ul>' + g.para.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' + derecha +
      '</div>' +
      (g.cambia ? '<div class="sv-guia-cambia"><h3>Qué obtienes</h3><div class="sv-guia-cambia-g">' + g.cambia.map(function (c) { return '<div><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></div>'; }).join('') + '</div></div>' : '') +
      (g.ayuda ? '<div class="sv-guia-ayuda"><h3>Un plan maestro puede ayudarte a</h3><div>' + g.ayuda.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div></div>' : '') +
      (g.siguiente ? '<p class="sv-guia-sig">Siguiente paso del camino: <a href="' + (enServicios ? '' : 'servicios/') + HREF[g.siguiente] + '">' + esc(NOMBRES[g.siguiente]) + ' →</a></p>' : '') +
      '</div>';
    hero.parentNode.insertBefore(s, hero.nextSibling);
  }

  // ---------- 2) el camino LivLin (reemplaza la lista repetida de 8 tarjetas, o se agrega donde no existía)
  var INFO = {
    orientacion: { src: 'images/people/francis_bancal_completo.webp', pos: 'center top', t: 'Asesoría gratuita online', d: 'Conversación inicial sin costo, online, para entender tu visión, tu contexto y ver si hay compatibilidad.', gratis: true },
    visita: { src: 'images/projects/acompanamiento.png', t: 'Visita diagnóstica', d: 'Visitamos tu espacio (1-2 horas) para conocer su potencial y activar la habilitación básica de tu proyecto en la plataforma de Indagación Regenerativa de LivLin.' },
    educacion: { src: 'images/talleres/taller_aucca_charla.png', t: 'Educación ambiental', d: 'Talleres de educación ambiental para grupos familiares y público general.' },
    facilitacion: { src: 'images/vision/metodologias_participativas.jpg', t: 'Facilitación organizacional', d: 'Facilitación de grupos humanos para la construcción de una Teoría de Cambio.' },
    diseno: { src: 'images/casos_reales/08_Depto_Providencia/01_collage_01.webp', t: 'Diseño regenerativo', d: 'Diseño regenerativo y plan maestro de tu espacio, adaptado a hogares, terrenos, organizaciones o empresas.' },
    huerto: { src: 'images/cecosf/jardin-hoy.webp', t: 'Huerta Agroecológica', d: 'Camas de cultivo, compostaje, frutales, muros verdes, bancales autorregantes y talleres: huertas reales para tu espacio.' },
    mel: { src: 'images/apps/indag_reg/03_plataforma_livlin_horizontal_potencial_reg.png', t: 'Monitoreo, evaluación y aprendizaje (MEL)', d: 'Metodologías de monitoreo, evaluación y aprendizaje para acompañar el avance de tu proyecto, aprender de sus resultados y mostrarlos.' },
    digital: { src: 'images/apps/plataformas_varias/apps_overview.png', t: 'Desarrollo de soluciones digitales', d: 'Desarrollo de soluciones digitales a medida para destrabar procesos humanos.' }
  };
  function camino() {
    var html = '<div class="sv-cam">' + ETAPAS.map(function (e) {
      return '<div class="sv-cam-col" style="--c:' + e.c + '"><h3 class="sv-cam-h">' + e.t + '</h3>' + e.claves.map(function (k) {
        var x = INFO[k]; if (!x) return '';
        var aqui = k === key && slug !== 'bancales-autorregantes';
        return '<a class="sv-cam-card' + (aqui ? ' aqui' : '') + '" href="' + (aqui ? '#' : (enServicios ? '' : 'servicios/') + HREF[k]) + '"' + (aqui ? ' aria-current="page"' : '') + '>' +
          '<span class="sv-cam-img"><img loading="lazy" src="' + base + esc(x.src) + '" alt="" style="' + (x.pos ? 'object-position:' + esc(x.pos) : '') + '">' +
          (x.gratis ? '<em class="g">Gratis</em>' : '') + (aqui ? '<em class="q">Estás aquí</em>' : '') + '</span>' +
          '<span class="sv-cam-b"><strong>' + esc(x.t) + '</strong><span>' + esc(x.d) + '</span></span></a>';
      }).join('') + '</div>';
    }).join('') + '</div>';
    var wrap = document.createElement('div'); wrap.innerHTML = html;
    var grid = document.querySelector('.servicios-grid');
    if (grid) {
      var sec = grid.closest('section') || grid.parentNode;
      var head = sec.querySelector('.section-header');
      if (head) { var h2 = head.querySelector('h2'); if (h2) h2.textContent = 'Líneas de acción'; }
      grid.style.display = 'none'; grid.setAttribute('data-reemplazado', '1');
      grid.parentNode.insertBefore(wrap.firstChild, grid);
      sec.classList.add('sv-camino-sec');
    } else {
      var s = document.createElement('section');
      s.className = 'sv-camino-sec sv-camino-nuevo';
      s.innerHTML = '<div class="container"><div class="section-header center"><h2>Líneas de acción</h2></div></div>';
      s.firstChild.appendChild(wrap.firstChild);
      var ref = document.querySelector('.cta-final-banner') || document.querySelector('footer');
      if (ref) ref.parentNode.insertBefore(s, ref);
    }
  }

  function iniciar() { guia(); camino(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
