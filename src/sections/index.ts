// What the editor can build with (PageStack's `sections` module).
import type { Field, GlobalDoc, Preset } from '@pirateandfox/pagestack/runtime';
import { newId } from '@pirateandfox/pagestack/runtime';
import { languages } from '../lib/languages';
import { schemas } from './schema';
export { schemas };
const defaults = (type: keyof typeof schemas) => Object.fromEntries(Object.entries(schemas[type].fields).map(([k, f]) => [k, structuredClone((f as Field).default ?? '')]));
const photo = (src: string, alt: string) => ({ src: `/images/${src}.jpg`, alt });
const one = (src: string, alt: string) => ({ id: newId(), type: 'photo', settings: { image: photo(src, alt) } });
export const presets: Preset[] = [
  { label: 'Hero', description: schemas.hero.description, create: () => ({ id: newId(), type: 'hero', settings: { ...defaults('hero'), image: photo('ndroude-coast', 'La côte de Ndroudé') } }) },
  { label: 'Introduction', description: schemas.intro.description, create: () => ({ id: newId(), type: 'intro', settings: defaults('intro') }) },
  { label: 'Photos', description: schemas.photos.description, create: () => ({ id: newId(), type: 'photos', settings: defaults('photos'), blocks: [one('turquoise-bay', 'Une baie turquoise'), one('beach-goats', 'Deux chèvres sur la plage'), one('garden-hut', 'Une cabane dans le jardin')] }) },
  { label: 'Photo and text', description: schemas['image-text'].description, create: () => ({ id: newId(), type: 'image-text', settings: { ...defaults('image-text'), image: photo('terrace', 'La terrasse au bord de la mer') } }) },
  { label: 'Contact form', description: schemas.contact.description, create: () => ({ id: newId(), type: 'contact', settings: defaults('contact') }) },
];
export const pageFields: Record<string, Field> = {
  lang: { type: 'select', label: 'Language', default: 'fr', options: Object.entries(languages).map(([value, l]) => ({ value, label: l.name })) },
};
export const globals: Record<string, GlobalDoc> = {
  site: { label: 'Site details', description: 'Name, logo and Facebook link.', file: 'src/data/site.json', fields: {
    name: { type: 'text', label: 'Business name', required: true },
    logo: { type: 'image', label: 'Logo', required: true },
    facebook: { type: 'text', label: 'Facebook page', help: 'Blank hides the icon.' },
    turnstileSiteKey: { type: 'text', label: 'Turnstile site key', help: 'Optional spam check. Set the secret key in Editor settings too, or every message is refused.' },
  } },
};
