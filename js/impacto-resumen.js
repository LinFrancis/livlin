/**
 * impacto-resumen.js — LivLin · Resumen del Reporte de Impacto en una página.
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

  // Mismas cifras y mismos textos que la página de Impacto (impacto.html)
  var LN = function (k) { return R.lineas.filter(function (l) { return l.key === k; })[0] || { realizados: 0, nombre: '', clave: '' }; };
  var C = R.cultivo;
  $('res-kpis').innerHTML = [
    [R.espacios, t('Proyectos acompañados'), tf('{0} hogares y {1} organizaciones', R.hogares, R.organizaciones)],
    [nf(R.personas), t('Personas beneficiarias'), tf('Ajustado por doble conteo ({0} registradas → {1})', nf(R.personas_bruto), nf(R.personas))],
    [nf(C.nuevo_m2, 1) + ' m²', t('Cultivo nuevo'), tf('{0} m² ya existían · hoy {1} m² (+{2}%)', nf(C.base_m2, 1), nf(C.total_m2, 1), C.pct_crecimiento)],
    [nf(R.acciones), t('Acciones regenerativas'), t('Implementadas en los espacios')]
  ].map(function (k) { return '<div class="rk"><b>' + k[0] + '</b><span>' + k[1] + '</span><i>' + k[2] + '</i></div>'; }).join('');

  // A quién llegamos: mismas cifras que en Impacto
  $('res-quien').innerHTML = [
    [R.hogares, t('Hogares'), t('Casas y departamentos')],
    [R.organizaciones, t('Organizaciones'), t('Instituciones, centros y escuelas')],
    [R.pct_mujeres + '%', t('Mujeres y niñas'), tf('{0} de {1} personas', R.mujeres_total, R.personas_genero)]
  ].map(function (x) { return '<li><b>' + x[0] + '</b><span><strong>' + x[1] + '</strong>' + x[2] + '</span></li>'; }).join('');
  var tot = R.personas, imp0 = R.personas_impl, svc = R.personas_servicio, esp = R.personas_espacios;
  $('res-personas').innerHTML = tf('Las {0} personas beneficiarias: {1} en implementación · {2} en diagnóstico y diseño · {3} con un solo servicio · {4} en orientaciones y talleres',
    nf(tot), '<b>' + nf(imp0) + '</b>', '<b>' + nf(Math.max(esp - imp0 - svc, 0)) + '</b>', '<b>' + nf(svc) + '</b>', '<b>' + nf(Math.max(tot - esp, 0)) + '</b>') + '.';

  // Lo que hicimos: igual que en Impacto
  $('res-lineas').innerHTML = [
    [LN('orientacion').realizados, t(LN('orientacion').nombre)],
    [LN('visita').realizados, t(LN('visita').nombre)],
    [LN('diseno').realizados, t(LN('diseno').nombre)],
    [R.espacios_impl, t('Espacios con implementación')],
    [LN('huerto').realizados, t(LN('huerto').nombre)],
    [LN('educacion').realizados, t(LN('educacion').nombre)],
    [LN('facilitacion').realizados, t(LN('facilitacion').nombre)],
    [LN('mel').realizados, t(LN('mel').nombre)],
    [LN('digital').realizados, t(LN('digital').nombre)],
    [R.dron ? R.dron.total : 0, t('Servicios de drone')]
  ].map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('');

  var T = R.territorio;
  var comunas = {}; R.lista_espacios.forEach(function (e) { comunas[e.comuna] = 1; });
  $('res-territorio').innerHTML = '<p>' + tf('{0} espacios en {1} cuencas, {2} subcuencas y {3} comunas de {4} regiones, más un taller en Chengdu (China).',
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
  if ($('res-flor-n')) $('res-flor-n').textContent = tf('{0} proyectos con diagnóstico · puntaje promedio de 0 a 10: {1} inicial, {2} actual, {3} potencial', F.n, sc(F.erp), sc(F.aimp), sc(F.hrp));

  var S = R.sistemas;
  $('res-tierra').innerHTML = [
    [nf(C.nuevo_m2, 1) + ' m²', t('de cultivo nuevo')],
    [nf(S.compost_l), t('litros de compostaje')],
    [nf(S.agua_l), t('litros de agua lluvia')],
    [S.arboles, t('árboles frutales plantados')],
    [nf(S.ruta_m2), t('m² de rutas')]
  ].map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('');

  var pot = R.petalos.reduce(function (s, p) { return s + p.acciones_pot; }, 0);
  $('res-acciones').textContent = tf('{0} acciones implementadas, de {1} proyectadas en los planes maestros', nf(R.acciones), nf(pot));
  if (R.tipos_accion) $('res-acciones').textContent += ' ' + tf('Son {0} tipos de acción distintos, de {1} posibles.', R.tipos_accion.distintos, R.tipos_accion.posibles);

  $('res-imprimir').addEventListener('click', function () { window.print(); });
})();
