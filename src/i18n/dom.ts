// Translates plain HTML on the page: any element with data-i18n="key" has its content
// replaced by the translation (HTML allowed). The English written in the page is kept
// as the fallback and restored when the language goes back to English.
import { translations } from './translations';

const originals = new WeakMap<Element, string>();

function currentLanguage(detail?: string): string {
  if (detail) return detail;
  try {
    return localStorage.getItem('preferred-language') || 'en';
  } catch {
    return 'en';
  }
}

export function applyDomTranslations(lang: string) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!originals.has(el)) originals.set(el, el.innerHTML);
    const key = el.getAttribute('data-i18n') || '';
    const entry = translations[key] as Record<string, string> | undefined;
    const text = lang === 'en' ? undefined : entry?.[lang];
    el.innerHTML = text ?? originals.get(el) ?? el.innerHTML;
  });
  // Page buttons carry their translation key too, so they are right on first load as well.
  document.querySelectorAll('[data-action-key]').forEach((el) => {
    const key = el.getAttribute('data-action-key') || '';
    const entry = translations[key] as Record<string, string> | undefined;
    const text = entry?.[lang] || entry?.en;
    if (key && text) el.textContent = text;
  });
  document.documentElement.lang = lang === 'pt-br' ? 'pt-BR' : lang;
}

if (typeof window !== 'undefined') {
  (window as any).translations = (window as any).translations || translations;
  const run = (detail?: string) => applyDomTranslations(currentLanguage(detail));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => run());
  else run();
  window.addEventListener('language-changed', (e) => run((e as CustomEvent).detail?.language));
}
