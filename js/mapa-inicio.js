/**
 * mapa-inicio.js — LivLin · vista previa del mapa por cuencas y subcuencas (Inicio).
 * Usa los datos del Reporte de Impacto (impacto-datos.js) y los polígonos (impacto-geo.js).
 * Leaflet y los mapas base se cargan solo cuando la persona se acerca al mapa.
 * Los hogares van con ubicación aproximada y sin nombre; no hay ventanas con datos de familias.
 */
(function () {
  'use strict';
  var R = window.REPORTE, G = window.GEO, box = document.getElementById('mapaInicio');
  if (!R || !G || !box || !R.territorio) return;
  var PAL = ['#239BA7', '#E1AA36', '#4FB87E', '#7A5CC7', '#D9625E'];
  var cu = R.territorio.cuencas, col = {};
  cu.forEach(function (c, i) { col[c.nombre] = PAL[i % PAL.length]; });

  var map = null, marks = [];
  var com = {}; R.lista_espacios.forEach(function (e) { if (e.comuna) com[e.comuna] = 1; });
  var nCom = Object.keys(com).length;
  var sub = document.getElementById('mapaInicioSub');
  if (sub) sub.textContent = cu.length + (cu.length === 1 ? ' cuenca hidrográfica, ' : ' cuencas hidrográficas, ') + nCom + (nCom === 1 ? ' comuna' : ' comunas');
  var arriba = document.getElementById('mapaInicioLeyendaArriba');
  if (arriba) arriba.innerHTML = '<li><i class="d on"></i><span>Con implementación</span></li><li><i class="d off"></i><span>Con diagnóstico y diseño</span></li><li><i class="d sv"></i><span>Solo un servicio, sin diagnóstico</span></li>';
  var leg = document.getElementById('mapaInicioLeyenda');
  if (leg) {
    leg.innerHTML = cu.map(function (c) {
      return '<li><i style="background:' + col[c.nombre] + '"></i><span><b>' + c.nombre + '</b> · ' + c.espacios + (c.espacios === 1 ? ' proyecto' : ' proyectos') + '</span></li>';
    }).join('') + '<li><i class="sub"></i><span>Subcuencas (línea punteada)</span></li>';
  }
  function todo() { map.invalidateSize(); if (marks.length) map.fitBounds(L.featureGroup(marks).getBounds(), { padding: [28, 28], animate: false }); }

  function iniciar() {
    var el = document.getElementById('mapaInicioMapa');
    map = L.map(el, { scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false, zoomControl: true }).setView([-33.45, -70.9], 9);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles © Esri', maxZoom: 16 }).addTo(map);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16 }).addTo(map);
    L.geoJSON(G.cuencas, {
      style: function (f) { var c = col[f.properties.nombre] || '#888'; return { color: c, weight: 2, fillColor: c, fillOpacity: 0.16 }; },
      onEachFeature: function (f, l) { l.bindTooltip('Cuenca ' + f.properties.nombre, { sticky: true }); }
    }).addTo(map);
    L.geoJSON(G.subcuencas, {
      style: { color: '#112E4D', weight: 1, dashArray: '4 4', fill: false },
      onEachFeature: function (f, l) { l.bindTooltip('Subcuenca ' + f.properties.nombre, { sticky: true }); }
    }).addTo(map);
    var seen = {};
    R.lista_espacios.forEach(function (e) {
      var k = e.lat + ',' + e.lon; seen[k] = (seen[k] || 0) + 1; var n = seen[k] - 1;
      var a = n * 2.4, r = 0.0016 * Math.ceil(n / 3), dx = n ? Math.cos(a) * r : 0, dy = n ? Math.sin(a) * r : 0;
      var sv = e.estado === 'servicio';
      var m = L.circleMarker([e.lat + dy, e.lon + dx], sv ? { radius: 7, weight: 2.5, color: '#7C8FA3', dashArray: '3 3', fillColor: '#E8EDF2', fillOpacity: 1, interactive: false } : { radius: 7, weight: 2.5, color: e.implementa ? '#fff' : '#E1AA36', fillColor: e.implementa ? '#112E4D' : '#fff', fillOpacity: 1, interactive: false });
      m.espacio = e; m.addTo(map); marks.push(m);
    });
    todo(); setTimeout(todo, 250); setTimeout(todo, 900);
    // Si cambia el tamaño del mapa (giro de pantalla, ventana, carga tardía), se vuelve a encuadrar todo el territorio
    if ('ResizeObserver' in window) { var ult = 0; new ResizeObserver(function () { var w = el.clientWidth; if (Math.abs(w - ult) > 2) { ult = w; todo(); } }).observe(el); }
    map.on('click', function () { map.scrollWheelZoom.enable(); });
    map.on('mouseout', function () { map.scrollWheelZoom.disable(); });
  }

  var cargado = false;
  function cargar() {
    if (cargado) return; cargado = true;
    var css = document.createElement('link'); css.rel = 'stylesheet';
    css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css'; document.head.appendChild(css);
    var sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js';
    sc.onload = iniciar; document.head.appendChild(sc);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, ob) { if (es.some(function (x) { return x.isIntersecting; })) { cargar(); ob.disconnect(); } }, { rootMargin: '600px' }).observe(box);
  } else cargar();
})();
