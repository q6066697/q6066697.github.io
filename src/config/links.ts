// src/config/links.ts
// Контактные ссылки и профили. Единый источник правды для Nav, CTA, Footer, About.

export const links = {
  telegram: 'https://t.me/AllAllAis',
  email: 'mailto:hello@n8nmind.site',          // при наличии — заменить на реальный ящик
  calendly: 'https://t.me/AllAllAis',           // Calendly нет — «звонок» ведём в Telegram
  github: 'https://github.com/q6066697',
  linkedin: 'https://www.linkedin.com/in/al-kana-7ab358389/',
  website: 'https://n8nmind.site',
  kwork: 'https://kwork.com/user/alex_k06',
  fl: 'https://www.fl.ru/users/q6066697/portfolio/',
} as const;

// Профили для вывода в Nav / Footer (порядок = порядок отображения)
export const socials = [
  { key: 'telegram', label: 'Telegram',  url: links.telegram },
  { key: 'github',   label: 'GitHub',    url: links.github },
  { key: 'linkedin', label: 'LinkedIn',  url: links.linkedin },
  { key: 'website',  label: 'Портфолио', url: links.website },
  { key: 'kwork',    label: 'Kwork',     url: links.kwork },
  { key: 'fl',       label: 'FL.ru',     url: links.fl },
] as const;

export type Links = typeof links;
