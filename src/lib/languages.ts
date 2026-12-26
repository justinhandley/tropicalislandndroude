// The site's languages. Each has one home page: French at /, the others at /en/, /de/ and /es/.
// Words the visitor sees that aren't page content live here.
export const languages = {
  fr: { label: 'FR', name: 'Français', home: '/', choose: 'Choisir la langue', skip: 'Aller au contenu', more: 'Voir la suite', rights: 'Tous droits réservés', sending: 'Envoi en cours…', failed: 'Le message n’a pas été envoyé. Veuillez réessayer.', photo: 'Agrandir la photo', close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante' },
  en: { label: 'EN', name: 'English', home: '/en/', choose: 'Choose a language', skip: 'Skip to content', more: 'Scroll down', rights: 'All rights reserved', sending: 'Sending…', failed: 'The message was not sent. Please try again.', photo: 'Enlarge photo', close: 'Close', prev: 'Previous photo', next: 'Next photo' },
  de: { label: 'DE', name: 'Deutsch', home: '/de/', choose: 'Sprache wählen', skip: 'Zum Inhalt springen', more: 'Weiter nach unten', rights: 'Alle Rechte vorbehalten', sending: 'Wird gesendet…', failed: 'Die Nachricht wurde nicht gesendet. Bitte versuchen Sie es erneut.', photo: 'Foto vergrößern', close: 'Schließen', prev: 'Vorheriges Foto', next: 'Nächstes Foto' },
  es: { label: 'ES', name: 'Español', home: '/es/', choose: 'Elegir idioma', skip: 'Ir al contenido', more: 'Ver más', rights: 'Todos los derechos reservados', sending: 'Enviando…', failed: 'El mensaje no se ha enviado. Inténtelo de nuevo.', photo: 'Ampliar la foto', close: 'Cerrar', prev: 'Foto anterior', next: 'Foto siguiente' },
} as const;
export type Lang = keyof typeof languages;
export const langOf = (v?: unknown): Lang => (typeof v === 'string' && v in languages ? (v as Lang) : 'fr');
