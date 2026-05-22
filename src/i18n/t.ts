// src/i18n/t.ts
// Хелпер локализации. t('hero.title', lang) достаёт строку по точечному ключу.
import ru from './ru.json';
import en from './en.json';

export type Lang = 'ru' | 'en';

const dict: Record<Lang, unknown> = { ru, en };

/** Достаёт значение по ключу вида 'section.key' из словаря нужного языка. */
export function t(key: string, lang: Lang): any {
  const parts = key.split('.');
  let node: any = dict[lang];
  for (const p of parts) {
    if (node == null) return key;
    node = node[p];
  }
  return node ?? key;
}

/** Возвращает весь раздел словаря целиком (для массивов: services, faq и т.д.). */
export function section(key: string, lang: Lang): any {
  return t(key, lang);
}

/** Противоположный язык — для переключателя локали. */
export function otherLang(lang: Lang): Lang {
  return lang === 'ru' ? 'en' : 'ru';
}

/** Путь к той же странице на другом языке. */
export function altPath(lang: Lang): string {
  return lang === 'ru' ? '/en/' : '/';
}
