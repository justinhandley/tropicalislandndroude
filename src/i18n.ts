// The pages in every language, and the few words that are in the code instead of the editor.
import { createI18n } from '@pirateandfox/pagestack/i18n';
import { locales } from './locales.mjs';

export const i18n = createI18n({
  locales,
  pages: import.meta.glob('./content/pages/**/*.json', { eager: true }),
  translations: import.meta.glob('./content/i18n/**/*.json', { eager: true }),
});

const all = {
  fr: { choose: 'Choisir la langue', skip: 'Aller au contenu', more: 'Voir la suite', rights: 'Tous droits réservés', sending: 'Envoi en cours…', failed: 'Le message n’a pas été envoyé. Veuillez réessayer.', photo: 'Agrandir la photo', close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante' },
  en: { choose: 'Choose a language', skip: 'Skip to content', more: 'Scroll down', rights: 'All rights reserved', sending: 'Sending…', failed: 'The message was not sent. Please try again.', photo: 'Enlarge photo', close: 'Close', prev: 'Previous photo', next: 'Next photo' },
  de: { choose: 'Sprache wählen', skip: 'Zum Inhalt springen', more: 'Weiter nach unten', rights: 'Alle Rechte vorbehalten', sending: 'Wird gesendet…', failed: 'Die Nachricht wurde nicht gesendet. Bitte versuchen Sie es erneut.', photo: 'Foto vergrößern', close: 'Schließen', prev: 'Vorheriges Foto', next: 'Nächstes Foto' },
  es: { choose: 'Elegir idioma', skip: 'Ir al contenido', more: 'Ver más', rights: 'Todos los derechos reservados', sending: 'Enviando…', failed: 'El mensaje no se ha enviado. Inténtelo de nuevo.', photo: 'Ampliar la foto', close: 'Cerrar', prev: 'Foto anterior', next: 'Foto siguiente' },
};
/** The code's own words in a language; French if it has none. */
export const words = (locale?: string) => all[locale as keyof typeof all] ?? all.fr;
