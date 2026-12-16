"""Imprime a PDF el Reporte de Impacto de un período, con el Chrome del equipo.

Uso (desde la raíz del repositorio, después de `node build.mjs`):
    python herramientas/pdf_impacto.py a1        # primer año (datos congelados: js/impacto-datos-a1.js)
    python herramientas/pdf_impacto.py acumulado # versión acumulada (primer año + años en curso)

Al cerrar un año nuevo (por ejemplo el segundo), congelar sus datos como js/impacto-datos-a2.js, añadirlo a PERIODOS aquí y en el
cargador de impacto.html, y generar su PDF. Los PDF salen en descargas/ y no se vuelven a imprimir una vez publicados.
"""
import subprocess, sys, time
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
PERIODOS = {
    "a1": ("impacto.html?periodo=a1", "livlin-reporte-impacto-primer-ano-2025-2026.pdf"),
    "acumulado": ("impacto.html", "livlin-reporte-impacto-acumulado.pdf"),
}
PREPARAR = """async () => {
  document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'));
  document.querySelectorAll('[data-n]').forEach(e => { const d = +(e.dataset.d || 0);
    e.textContent = (+e.dataset.n).toLocaleString('es-CL', {minimumFractionDigits: d, maximumFractionDigits: d}) + (e.dataset.s || ''); });
  document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  for (const i of document.images) {   // fotos a resolución de pantalla (el PDF pesaba decenas de MB con las originales)
    if (i.naturalWidth > 900) { const c = document.createElement('canvas'); c.width = 900; c.height = Math.round(900 * i.naturalHeight / i.naturalWidth);
      try { c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); i.srcset = ''; i.src = c.toDataURL('image/jpeg', 0.72); } catch (e) {} }
  }
  document.querySelectorAll('*').forEach(e => { if (getComputedStyle(e).position === 'fixed') e.style.display = 'none'; });
  const css = document.createElement('style');
  css.textContent = `body > nav, #ri-index, .ri-index, .ri-top, .ri-resumen-cta, .per-tabs, .per-aviso, #casos, .dron-band, #servicios, #map-ctl { display: none !important; }
     .ri-hero{min-height:auto !important} .ri .ri-hero .wrap{padding-top:40px !important} #map{height:420px !important}
     .n,.a2-c,.a2-i,.retos2 > *,.metodo > div{break-inside:avoid}
     .reveal{opacity:1 !important;transform:none !important}`;
  document.head.appendChild(css);
  window.scrollTo(0, document.body.scrollHeight); await new Promise(r => setTimeout(r, 1200)); window.scrollTo(0, 0);
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  await new Promise(r => setTimeout(r, 2500));
}"""

def main(clave):
    from playwright.sync_api import sync_playwright
    url, nombre = PERIODOS[clave]
    srv = subprocess.Popen(["node", "servidor-local.mjs", "8094"], cwd=RAIZ, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        time.sleep(2)
        with sync_playwright() as pw:
            nav = pw.chromium.launch(channel="chrome")
            pag = nav.new_page(viewport={"width": 1100, "height": 1400})
            pag.goto(f"http://localhost:8094/{url}", wait_until="networkidle")
            pag.emulate_media(media="print")
            pag.evaluate(PREPARAR)
            (RAIZ / "descargas").mkdir(exist_ok=True)
            destino = RAIZ / "descargas" / nombre
            pag.pdf(path=str(destino), format="A4", scale=0.7, print_background=True,
                    margin={"top": "10mm", "bottom": "10mm", "left": "8mm", "right": "8mm"})
            nav.close()
        print("PDF", destino.name, destino.stat().st_size // 1024, "KB")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "a1")
