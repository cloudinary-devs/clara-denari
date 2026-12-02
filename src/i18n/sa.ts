// Small helpers for translating the second story from Vue components and plain scripts.
// Pages use data-i18n (see dom.ts); Vue components use useSa(); scripts use sa().
import { ref, onMounted, onUnmounted } from 'vue';
import { translations } from './translations';

export function saLang(): string {
  try {
    return localStorage.getItem('preferred-language') || 'en';
  } catch {
    return 'en';
  }
}

function fill(text: string, vars?: Record<string, string | number>): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (_, name) => (name in vars ? String(vars[name]) : `{${name}}`));
}

// Translate a key into the current language (English when it is not translated yet).
export function sa(key: string, fallback = '', vars?: Record<string, string | number>, lang = saLang()): string {
  const entry = translations[key] as Record<string, string> | undefined;
  const text = entry?.[lang] || entry?.en || fallback || key;
  return fill(text, vars);
}

// Reactive version for Vue components: t() re-renders when the language changes.
export function useSa() {
  const lang = ref(saLang());
  const onChange = (e: Event) => {
    lang.value = (e as CustomEvent).detail?.language || saLang();
  };
  onMounted(() => {
    lang.value = saLang();
    window.addEventListener('language-changed', onChange);
  });
  onUnmounted(() => window.removeEventListener('language-changed', onChange));
  const t = (key: string, vars?: Record<string, string | number>, fallback = '') => sa(key, fallback, vars, lang.value);
  return { t, lang };
}
