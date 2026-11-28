/* Portada de entrada: el flyer de LivLin se ve primero, al entrar a la página de inicio (una vez por visita),
   y luego se entra a la web. Funciona igual en celular y computador.
   El flyer y su creación están guardados aparte: "06 Pagina Web/Tarjeta y Flyer LivLin". */
(function () {
  var KEY = 'livlin_flyer_visto';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) { /* sin almacenamiento: se muestra */ }

  var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/js\/flyer-popup\.js.*$/, '') : '/';
  var lang = (document.documentElement.lang || 'es').toLowerCase();
  var TXT = {
    es: ['Entrar a la web', 'Cerrar', 'Flyer de LivLin: Conversemos tu idea. Asesoría gratuita online de 20 minutos. WhatsApp +56 9 7165 7358, francis@livlin.cl, www.livlin.cl, @livlin.cl'],
    en: ['Enter the website', 'Close', 'LivLin flyer: Let’s talk about your idea. Free 20-minute online consultation. WhatsApp +56 9 7165 7358, francis@livlin.cl, www.livlin.cl, @livlin.cl'],
    da: ['Gå ind på hjemmesiden', 'Luk', 'LivLin-flyer: Lad os tale om din idé. Gratis online rådgivning på 20 minutter. WhatsApp +56 9 7165 7358, francis@livlin.cl, www.livlin.cl, @livlin.cl'],
    zh: ['进入网站', '关闭', 'LivLin 传单：聊聊你的想法。免费 20 分钟在线咨询。WhatsApp +56 9 7165 7358, francis@livlin.cl, www.livlin.cl, @livlin.cl']
  };
  var T = TXT[lang.slice(0, 2)] || TXT.es;
  var previo = document.activeElement;

  var css = document.createElement('style');
  css.textContent =
    '.fp-fondo{position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;' +
      'padding:max(14px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom));background:#112E4D;opacity:1;transition:opacity .35s}' +
    '.fp-fondo.fp-sale{opacity:0;pointer-events:none}' +
    '.fp-caja{position:relative;display:flex;justify-content:center;min-height:0;max-width:100%}' +
    '.fp-caja img{display:block;width:auto;height:auto;max-width:min(92vw,560px);max-height:calc(100vh - 96px);max-height:calc(100dvh - 96px);' +
      'border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.45);background:#fff;opacity:0;transform:translateY(12px) scale(.98);transition:opacity .4s,transform .4s}' +
    '.fp-fondo.fp-on .fp-caja img{opacity:1;transform:none}' +
    '.fp-x{position:absolute;top:-12px;right:-12px;width:42px;height:42px;border:0;border-radius:50%;background:#fff;color:#112E4D;font-size:26px;line-height:1;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35)}' +
    '.fp-x:hover,.fp-x:focus-visible{background:#FF37D5;color:#fff;outline:2px solid #fff}' +
    '.fp-entrar{flex:none;border:0;border-radius:999px;background:#FF37D5;color:#fff;font:700 1rem/1 inherit;font-family:inherit;padding:14px 30px;min-height:46px;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)}' +
    '.fp-entrar:hover,.fp-entrar:focus-visible{background:#fff;color:#112E4D;outline:2px solid #fff}' +
    '@media (max-width:480px){.fp-x{top:-10px;right:-6px}.fp-fondo{gap:12px}}' +
    '@media (prefers-reduced-motion:reduce){.fp-fondo,.fp-caja img{transition:none}}';
  document.head.appendChild(css);

  var f = document.createElement('div');
  f.id = 'fp-fondo'; f.className = 'fp-fondo';
  f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.setAttribute('aria-label', 'LivLin');
  f.innerHTML = '<div class="fp-caja"><button type="button" class="fp-x" aria-label="' + T[1] + '">×</button>' +
    '<img alt="" width="900" height="1260"></div>' +
    '<button type="button" class="fp-entrar">' + T[0] + '</button>';
  var img = f.querySelector('img');
  img.alt = T[2];
  document.body.appendChild(f);
  document.documentElement.style.overflow = 'hidden';

  function cerrar() {
    document.removeEventListener('keydown', teclas);
    clearTimeout(tope);
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    document.documentElement.style.overflow = '';
    f.classList.add('fp-sale');
    setTimeout(function () { if (f.parentNode) f.remove(); }, 400);
    if (previo && previo.focus) { try { previo.focus(); } catch (e) {} }
  }
  function teclas(e) {
    if (e.key === 'Escape') cerrar();
    else if (e.key === 'Tab') {
      e.preventDefault();
      var a = f.querySelector('.fp-entrar'), x = f.querySelector('.fp-x');
      (document.activeElement === a ? x : a).focus();
    }
  }
  f.querySelector('.fp-x').addEventListener('click', cerrar);
  f.querySelector('.fp-entrar').addEventListener('click', cerrar);
  f.addEventListener('click', function (e) { if (e.target === f) cerrar(); });
  document.addEventListener('keydown', teclas);

  function listo() { f.classList.add('fp-on'); f.querySelector('.fp-entrar').focus({ preventScroll: true }); }
  // Si la imagen tarda o falla, no se deja a la persona atrapada: a los 6 s se entra a la web.
  var tope = setTimeout(function () { if (!f.classList.contains('fp-on')) cerrar(); }, 6000);
  img.onload = listo;
  img.onerror = cerrar;
  img.src = base + 'images/contacto/flyer-livlin-10x14.jpg';
  if (img.complete && img.naturalWidth) listo();
})();
