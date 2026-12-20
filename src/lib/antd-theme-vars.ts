/**
 * Copia de las variables CSS del tema de antd del usuario, para pintarlas
 * antes de que hidrate React.
 *
 * El HTML del servidor sale siempre con el tema por defecto (clase
 * `mb-default`, hoja estatica public/antd.css) y ThemeProvider aplica el del
 * usuario recien al montar. Con modo claro, otra skin, otro acento u otra
 * forma, cada carga completa pintaba los componentes de antd con los colores
 * por defecto y a los ~300 ms saltaban a los propios.
 *
 * antd deja todos los valores del tema en reglas de variables
 * (`.mb-user{--ant-...}`, `.mb-user.ant-input{...}`). ThemeProvider las guarda
 * reescritas para `.mb-default`, el script del <head> las inyecta antes del
 * primer pintado y ThemeProvider las saca cuando ya rige el tema real.
 *
 * Sin imports de antd: lo usa tambien app/layout.tsx, que es server.
 */

/** Clase de variables del tema por defecto: la del HTML del servidor y la de
 *  public/antd.css. */
export const DEFAULT_THEME_CSS_VAR_KEY = 'mb-default';

/** Clase de variables de cualquier otro tema. Fija para poder encontrar sus
 *  reglas; distinta de la por defecto para no pisarse con la hoja estatica. */
export const USER_THEME_CSS_VAR_KEY = 'mb-user';

export const ANTD_VARS_STORAGE_KEY = 'theme-antd-vars';
const BOOT_STYLE_ID = 'mb-antd-boot';

/** Preferencias que cambian los tokens de antd. Si alguna cambio desde que se
 *  guardo la copia (otra pestaña, reset), la copia ya no sirve. */
const SIGNATURE_KEYS = [
  'theme',
  'theme-skin',
  'theme-accent',
  'theme-accent-custom',
  'theme-shape',
] as const;

/** `:root` suma especificidad para ganarle a las reglas de la hoja estatica. */
const USER_CLASS = `.${USER_THEME_CSS_VAR_KEY}`;
const BOOT_SCOPE = `:root .${DEFAULT_THEME_CSS_VAR_KEY}`;

interface StoredVars {
  signature: string;
  /** Selector → regla completa. Se acumulan las de cada pagina visitada. */
  rules: Record<string, string>;
}

/** Fragmento del script del <head> (ES5, sin dependencias). */
export const ANTD_VARS_BOOT_SCRIPT = `(function(){try{var ls=window.localStorage;var c=JSON.parse(ls.getItem(${JSON.stringify(ANTD_VARS_STORAGE_KEY)})||'null');if(!c||!c.rules)return;var sig=${JSON.stringify(SIGNATURE_KEYS)}.map(function(k){return ls.getItem(k)||''}).join('|');if(c.signature!==sig)return;var css='';for(var r in c.rules)css+=c.rules[r];var el=document.createElement('style');el.id=${JSON.stringify(BOOT_STYLE_ID)};el.textContent=css;document.head.appendChild(el)}catch(e){}})()`;

export function readThemeSignature(): string {
  try {
    return SIGNATURE_KEYS.map((k) => localStorage.getItem(k) ?? '').join('|');
  } catch {
    return '';
  }
}

function collectUserThemeRules(): Record<string, string> {
  const rules: Record<string, string> = {};
  document
    .querySelectorAll(`style[data-token-hash="${USER_THEME_CSS_VAR_KEY}"]`)
    .forEach((el) => {
      const css = (el.textContent ?? '').split(USER_CLASS).join(BOOT_SCOPE);
      const selector = css.slice(0, css.indexOf('{'));
      if (selector.startsWith(BOOT_SCOPE)) rules[selector] = css;
    });
  return rules;
}

function readStoredVars(): StoredVars | null {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(ANTD_VARS_STORAGE_KEY) ?? 'null'
    );
    if (
      parsed &&
      typeof parsed === 'object' &&
      'signature' in parsed &&
      'rules' in parsed
    ) {
      return parsed as StoredVars;
    }
  } catch {
    /* copia corrupta: se reemplaza */
  }
  return null;
}

/**
 * Guarda las reglas de variables que antd tiene inyectadas ahora. Con
 * `merge`, las suma a las ya guardadas para la misma firma (componentes de
 * otras paginas); sin `merge`, las reemplaza (cambio de tema).
 */
export function saveAntdThemeVars(signature: string, merge: boolean): void {
  const rules = collectUserThemeRules();
  if (Object.keys(rules).length === 0) return;
  const prev = merge ? readStoredVars() : null;
  const next: StoredVars = {
    signature,
    rules: prev?.signature === signature ? { ...prev.rules, ...rules } : rules,
  };
  try {
    localStorage.setItem(ANTD_VARS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* quota or private mode: silent */
  }
}

export function clearAntdThemeVars(): void {
  try {
    localStorage.removeItem(ANTD_VARS_STORAGE_KEY);
  } catch {
    /* silent */
  }
}

/** Saca la copia que puso el script del <head>. */
export function removeAntdThemeBoot(): void {
  document.getElementById(BOOT_STYLE_ID)?.remove();
}
