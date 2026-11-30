/**
 * mide-impacto.js — LivLin · franja «Mide tu impacto» (Inicio)
 * Una infografía en movimiento, como un video que se repite (14 s), con los datos reales del Reporte de
 * Impacto (js/impacto-datos.js): la Flor de la Permacultura (observadas → implementadas → proyectadas) con un
 * barrido de medición, Se actualiza sola al
 * regenerar impacto-datos.js. Solo corre mientras se ve en pantalla; con «reducir movimiento» queda fija.
 */
(function () {
  'use strict';
  var R = window.REPORTE, box = document.getElementById('mideVisual');
  if (!R || !box || !R.petalos || !R.petalos.length) return;

  var nf = function (v, d) { return Number(v).toLocaleString('es-CL', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  var CORTOS = ['Tierra y naturaleza', 'Ambientes construidos', 'Herramientas', 'Educación y cultura', 'Bienestar', 'Economía', 'Gobierno comunitario'];
  var P = R.petalos, N = P.length, CX = 360, CY = 232, RAD = 178, MAX = 10, T = 14;
  var NS = 'http://www.w3.org/2000/svg';

  function ang(i) { return -Math.PI / 2 + i * 2 * Math.PI / N; }
  function pt(i, v, extra) { var a = ang(i), r = (v / MAX) * RAD + (extra || 0); return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; }
  function ring(v) { return P.map(function (p, i) { var q = pt(i, v); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }

  // ---------- estructura (se arma una sola vez)
  var svg = '<svg viewBox="0 0 720 470" class="mide-svg" aria-hidden="true" focusable="false">' +
    '<defs><radialGradient id="mideGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#7ADAA5" stop-opacity=".20"/><stop offset="100%" stop-color="#7ADAA5" stop-opacity="0"/></radialGradient>' +
    '<clipPath id="mideClip"><circle cx="' + CX + '" cy="' + CY + '" r="' + RAD + '"/></clipPath></defs>' +
    '<circle cx="' + CX + '" cy="' + CY + '" r="' + (RAD + 34) + '" fill="url(#mideGlow)"/><g id="mideGrid">';
  [2.5, 5, 7.5, 10].forEach(function (v) { svg += '<polygon points="' + ring(v) + '" fill="none" stroke="rgba(255,255,255,' + (v === 10 ? '.32' : '.14') + ')" stroke-width="1"/>'; });
  P.forEach(function (p, i) { var q = pt(i, MAX); svg += '<line x1="' + CX + '" y1="' + CY + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="rgba(255,255,255,.14)"/>'; });
  svg += '</g><g id="mideSweep" clip-path="url(#mideClip)">';
  for (var k = 0; k < 14; k++) svg += '<path class="mide-sw" fill="rgba(122,218,165,' + (0.30 * (1 - k / 14)).toFixed(3) + ')"/>';
  svg += '</g>' +
    '<polygon id="mPot" fill="rgba(225,170,54,.10)" stroke="#E1AA36" stroke-width="2" stroke-dasharray="6 5"/>' +
    '<polygon id="mAct" fill="rgba(122,218,165,.36)" stroke="#7ADAA5" stroke-width="2.5"/>' +
    '<polygon id="mIni" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.8)" stroke-width="1.6"/>';
  P.forEach(function (p, i) { svg += '<circle class="mide-dot" data-i="' + i + '" r="4.5" fill="#7ADAA5" stroke="#1b0a2a" stroke-width="1.5"/>'; });
  P.forEach(function (p, i) {
    var q = pt(i, MAX, 22), c = Math.cos(ang(i)), anchor = Math.abs(c) < 0.25 ? 'middle' : (c > 0 ? 'start' : 'end');
    svg += '<text class="mide-lab" data-i="' + i + '" x="' + q[0].toFixed(1) + '" y="' + (q[1] + 4).toFixed(1) + '" text-anchor="' + anchor + '">' + (CORTOS[i] || p.nombre) + '</text>';
  });
  svg += '</svg>';

  box.innerHTML =
    '<div class="mide-card">' +
      '<div class="mide-tit">Ejemplo con la plataforma de LivLin · Flor de la Permacultura de ' + R.espacios_diag + ' espacios</div>' + svg +
      '<div class="mide-cap" id="mideCap" aria-hidden="true"></div>' +
      '<div class="mide-leyenda"><span><i style="background:rgba(255,255,255,.8)"></i>Observadas</span><span><i style="background:#7ADAA5"></i>Implementadas</span><span><i class="d"></i>Proyectadas</span></div>' +
    '</div>';

  var g = function (id) { return document.getElementById(id); };
  var mIni = g('mIni'), mAct = g('mAct'), mPot = g('mPot'), grid = g('mideGrid'), cap = g('mideCap');
  var sws = box.querySelectorAll('.mide-sw'), dots = box.querySelectorAll('.mide-dot'), labs = box.querySelectorAll('.mide-lab');
  var lastCap = -2;

  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = cl(x); return 1 - Math.pow(1 - x, 3); }
  function ph(t, a, b) { return ease((t - a) / (b - a)); }
  function pts(key, s) { return P.map(function (p, i) { var q = pt(i, p[key] * s); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
  function wedge(a0, a1) {
    var x0 = CX + RAD * Math.cos(a0), y0 = CY + RAD * Math.sin(a0), x1 = CX + RAD * Math.cos(a1), y1 = CY + RAD * Math.sin(a1);
    return 'M' + CX + ',' + CY + ' L' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + RAD + ',' + RAD + ' 0 0 0 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z';
  }

  function draw(t) {
    var fade = 1 - ph(t, 12.6, 13.7);                 // fundido de salida para volver a empezar
    var sIni = ph(t, 1.3, 2.7), sAct = ph(t, 2.7, 4.3), sPot = ph(t, 4.3, 5.9);
    grid.style.opacity = (ph(t, 0, 1.0) * fade).toFixed(3);
    mIni.setAttribute('points', pts('ini', sIni)); mAct.setAttribute('points', pts('act', sAct)); mPot.setAttribute('points', pts('pot', sPot));
    mIni.style.opacity = mAct.style.opacity = mPot.style.opacity = fade.toFixed(3);
    // barrido de medición
    var a = ang(0) + (t * 1.05);                       // ~6 s por vuelta
    var sw = ph(t, 0.6, 1.6) * fade;
    for (var k = 0; k < sws.length; k++) { sws[k].setAttribute('d', wedge(a - k * 0.065, a - (k + 1) * 0.065)); sws[k].style.opacity = sw.toFixed(3); }
    // puntos y etiquetas; el pétalo «en foco» se ilumina
    var focus = (t >= 6.0 && t < 12.4) ? Math.min(N - 1, Math.floor((t - 6.0) / 0.9)) : -1;
    for (var i = 0; i < dots.length; i++) {
      var q = pt(i, P[i].act * sAct);
      dots[i].setAttribute('cx', q[0].toFixed(1)); dots[i].setAttribute('cy', q[1].toFixed(1));
      dots[i].setAttribute('r', i === focus ? 8 : 4.5); dots[i].style.opacity = (sAct * fade).toFixed(3);
      labs[i].style.fill = i === focus ? '#8DE7B5' : '#fff'; labs[i].style.opacity = (ph(t, 0.4, 1.4) * fade * (focus < 0 || i === focus ? 1 : 0.55)).toFixed(3);
    }
    if (focus !== lastCap) {
      lastCap = focus;
      cap.innerHTML = focus < 0 ? '' : '<b>' + (CORTOS[focus] || P[focus].nombre) + '</b><span>observadas <em>' + nf(P[focus].ini, 1) + '</em> → implementadas <em class="v">' + nf(P[focus].act, 1) + '</em> → proyectadas <em class="a">' + nf(P[focus].pot, 1) + '</em> <small>de 10</small></span>';
    }
    cap.style.opacity = focus < 0 ? 0 : fade.toFixed(3);
  }

  // ---------- reproducción: en bucle mientras se ve; fija si se pide menos movimiento
  var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducir || !('IntersectionObserver' in window)) { draw(9); return; }
  var t0 = 0, raf = 0, visible = false;
  function frame(now) {
    if (!visible) { raf = 0; return; }
    draw(((now - t0) / 1000) % T);
    raf = requestAnimationFrame(frame);
  }
  new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting;
    if (visible && !raf) { t0 = performance.now(); raf = requestAnimationFrame(frame); }   // cada vez que aparece, parte desde el principio
  }, { threshold: 0.15 }).observe(box);
  draw(0);
})();
