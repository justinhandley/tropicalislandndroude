// The site's languages. French is the original, at /; the others are at /en/, /de/ and /es/.
// To add one: add it here, its words in src/i18n.ts, and a flag in src/flags/ and
// src/styles/site.css, then deploy.
export const locales = {
  default: 'fr',
  list: [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'de', label: 'Deutsch' },
    { code: 'es', label: 'Español' },
  ],
};
