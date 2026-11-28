/**
 * impacto-resumen.js — LivLin · Resumen de una página del Reporte de Impacto (pensado para postulaciones).
 * Todas las cifras salen de js/impacto-datos.js: al actualizar los datos, la página se actualiza sola.
 * Los textos se arman con t()/tf() para poder mostrarse en otros idiomas (js/impacto-i18n.<idioma>.js).
 */
(function () {
  'use strict';
  var R = window.REPORTE;
  if (!R) return;
  var $ = function (id) { return document.getElementById(id); };
  // Idioma y textos traducidos. En español no hay diccionario y todo queda igual.
  var LG = window.LIVLIN_LANG || 'es', D = window.I18N_IMPACTO || {};
  var LOC = { es: 'es-CL', en: 'en-US', da: 'da-DK', 'zh-CN': 'zh-CN' }[LG] || 'es-CL';
  var t = function (s) {
    if (s == null) return s;
    if (D[s] !== undefined) return D[s];
    var ps = D.__p || [];
    for (var i = 0; i < ps.length; i++) { var r = new RegExp(ps[i][0]); if (r.test(s)) return s.replace(r, ps[i][1]); }
    return s;
  };
  var tf = function (s) {
    var a = Array.prototype.slice.call(arguments, 1);
    return t(s).replace(/\{(\d+)\}/g, function (m, i) { return a[+i]; });
  };
  var nf = function (v, d) { return Number(v).toLocaleString(LOC, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  var MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var fecha = function (iso) {
    var p = iso.split('-');
    if (LG !== 'es') return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).toLocaleDateString(LOC, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    return +p[2] + ' de ' + MES[+p[1] - 1] + ' de ' + p[0];
  };
  var P = R.periodo;

  $('res-periodo').textContent = t(P.nombre) + ' · ' + fecha(P.inicio) + ' ' + t('al') + ' ' + fecha(P.aniversario) + ' · ' + t('datos al') + ' ' + fecha(P.corte);

  $('res-kpis').innerHTML = [
    [R.espacios, t('Proyectos acompañados'), tf('{0} hogares y {1} organizaciones', R.hogares, R.organizaciones)],
    [nf(R.personas_espacios), t('Personas beneficiarias · espacios acompañados'), tf('Quienes habitan los espacios acompañados · ajustado por doble conteo (−{0} %)', R.doble_conteo.pct)],
    [nf(R.personas_impl), t('Personas beneficiarias · implementación'), t('Espacios donde ya se construyó o instaló algo · ajustado por doble conteo')],
    [nf(R.cultivo.nuevo_m2, 1) + ' m²', t('Cultivo agroecológico urbano implementado'), t('Camas de cultivo nuevas con LivLin')]
  ].map(function (k) { return '<div class="rk"><b>' + k[0] + '</b><span>' + k[1] + '</span><i>' + k[2] + '</i></div>'; }).join('');

  $('res-ajuste').textContent = tf('Personas ajustadas por doble conteo (−{0} %): una misma persona puede estar en más de un proyecto o taller. Criterio arbitrario, revisable. {1} registradas → {2} en diagnóstico y diseño.',
    R.doble_conteo.pct, nf(R.personas_espacios_bruto), nf(R.personas_espacios));

  $('res-lineas').innerHTML = R.lineas.map(function (l) {
    return '<li><b>' + l.realizados + '</b><span>' + t(l.nombre) + '</span></li>';
  }).join('');

  var T = R.territorio;
  var comunas = {}; R.lista_espacios.forEach(function (e) { comunas[e.comuna] = 1; });
  $('res-territorio').innerHTML = '<p>' + tf('{0} espacios en <b>{1} cuencas hidrográficas</b>, {2} subcuencas y {3} comunas de {4} regiones de Chile, más un taller en Chengdu (China).',
      R.espacios, T.cuencas.length, T.subcuencas.length, Object.keys(comunas).length, T.regiones.length) + '</p><ul>' +
    T.cuencas.map(function (c) { return '<li><b>' + t(c.nombre) + '</b>: ' + tf(c.espacios > 1 ? '{0} espacios ({1} con implementación)' : '{0} espacio ({1} con implementación)', c.espacios, c.implementados) + '</li>'; }).join('') + '</ul>';

  // Mismo cálculo que el dashboard de la plataforma: puntajes 0-10, promedio de los proyectos con diagnóstico
  var F = R.flor || {};
  var sc = function (v) { return Number(v).toLocaleString(LOC, { maximumFractionDigits: 2 }); };
  $('res-petalos').innerHTML = R.petalos.map(function (p) {
    var b = function (v, col) { return '<i style="--w:' + Math.min(100, v * 10) + '%;--c:' + col + '"></i><small>' + sc(v) + '</small>'; };
    return '<tr><td><b>' + (p.i + 1) + '</b> ' + t(p.nombre) + '</td><td>' + b(p.ini, '#E1AA36') + '</td><td>' + b(p.act, '#112E4D') + '</td><td>' + b(p.pot, '#239BA7') +
      '</td><td class="num">' + p.acc_impl + '</td></tr>';
  }).join('');
  if ($('res-flor-n')) $('res-flor-n').textContent = tf('{0} proyectos con diagnóstico · promedio de {1} (inicial), {2} (actual) y {3} (potencial), de 10', F.n, sc(F.erp), sc(F.aimp), sc(F.hrp));

  var S = R.sistemas;
  $('res-tierra').innerHTML = [
    [nf(S.compost_l), t('litros de capacidad de compostaje')], [nf(S.agua_l), t('litros de agua lluvia')],
    [S.arboles, t('árboles frutales plantados')], [R.talleres, tf('talleres · {0} asistentes', R.asistentes)], [R.orientaciones, t('asesorías gratuitas online')]
  ].map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('');

  var imp = R.petalos.reduce(function (s, p) { return s + p.acciones_impl; }, 0);
  var pot = R.petalos.reduce(function (s, p) { return s + p.acciones_pot; }, 0);
  $('res-acciones').textContent = tf('{0} acciones regenerativas implementadas, de {1} proyectadas en los planes maestros.', nf(imp), nf(pot));

  $('res-imprimir').addEventListener('click', function () { window.print(); });
})();
