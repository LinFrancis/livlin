// ============================================================
// LivLin · Configuración de internacionalización (i18n)
// ------------------------------------------------------------
// Para AGREGAR UN IDIOMA en el futuro:
//   1. Añade una entrada a `languages` (code, dir, label, htmlLang, ogLocale).
//   2. Crea locales/<code>.json con las traducciones (ES → idioma).
//   3. Corre `npm run build`.
// No es necesario tocar build.mjs ni el HTML fuente.
// ============================================================

export const site = {
  domain: 'https://www.livlin.cl',
  defaultLang: 'es',
};

// El primer idioma (es) es el idioma BASE: su texto se toma tal cual del
// HTML fuente en /src y se publica en la raíz del sitio.
// Idiomas disponibles (los diccionarios siguen en /locales). Solo los de IDIOMAS_ACTIVOS se publican.
// Por ahora el sitio es solo en español; para volver a publicar otro idioma, agrégalo aquí y corre `node build.mjs`.
const IDIOMAS_ACTIVOS = ['es', 'en', 'da', 'zh-CN'];

// El sitio es solo en español, salvo estas páginas (el Reporte de Impacto), que se publican también en
// inglés, danés y chino. En las demás, los idiomas siguen apuntando al español (carpetas en/da/zh con
// redirección, generadas por scripts/redirecciones_idiomas.py).
export const PAGINAS_MULTILINGUES = ['impacto.html', 'impacto-resumen.html'];

const todosLosIdiomas = [
  {
    code: 'es',
    dir: '',            // raíz del sitio
    label: 'Español',
    shortLabel: 'ES',
    htmlLang: 'es',
    ogLocale: 'es_CL',
    hreflang: 'es',
    base: false,        // marcará el idioma base más abajo
  },
  {
    code: 'en',
    dir: 'en',
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    ogLocale: 'en_US',
    hreflang: 'en',
  },
  {
    code: 'da',
    dir: 'da',
    label: 'Dansk',
    shortLabel: 'DA',
    htmlLang: 'da',
    ogLocale: 'da_DK',
    hreflang: 'da',
  },
  {
    code: 'zh-CN',
    dir: 'zh',
    label: '简体中文',
    shortLabel: '中文',
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    hreflang: 'zh-Hans',
  },
];

export const languages = todosLosIdiomas.filter(l => IDIOMAS_ACTIVOS.includes(l.code));

// Idiomas en que se publica una página: todos en las páginas multilingües, solo el base en el resto.
export function langsFor(pageRel) {
  return PAGINAS_MULTILINGUES.includes(pageRel) ? languages : [languages[0]];
}

// ¿Esta ruta de página (p. ej. "/impacto.html") existe en todos los idiomas?
export function esPaginaMultilingue(path) {
  return PAGINAS_MULTILINGUES.some(p => path === '/' + p);
}

// El idioma base es el primero (es).
languages[0].base = true;

export const baseLang = languages[0];

// Devuelve la URL pública de una página fuente para un idioma dado.
// pageRel: ruta relativa dentro de /src, ej. "index.html" o "servicios/monitoreo.html".
export function urlFor(lang, pageRel) {
  const clean = pageRel.replace(/\\/g, '/');
  const prefix = lang.dir ? `/${lang.dir}` : '';
  return `${prefix}/${clean}`;
}

export function absUrlFor(lang, pageRel) {
  return site.domain + urlFor(lang, pageRel);
}
