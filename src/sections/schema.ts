import type { BlockSchema } from '@pirateandfox/pagestack/runtime';
const background = { type: 'select', label: 'Background', group: 'style', default: 'white', options: [{ value: 'white', label: 'White' }, { value: 'grey', label: 'Grey' }] } as const;
export const schemas = {
  hero: { label: 'Hero', description: 'A large title over a wide photo.', fields: {
    title: { type: 'text', label: 'Title', inline: true, required: true, default: 'Tropical Island Bungalows' },
    image: { type: 'image', label: 'Photo', required: true },
  } },
  intro: { label: 'Introduction', description: 'A paragraph in large text.', fields: {
    text: { type: 'text', label: 'Text', inline: true, required: true, default: 'A few words of welcome.' },
  } },
  photos: { label: 'Photos', description: 'A row of three or four photos.', blocks: ['photo'], fields: {
    columns: { type: 'select', label: 'Photos per row', group: 'style', default: '3', options: [{ value: '3', label: '3' }, { value: '4', label: '4' }] },
    enlarge: { type: 'boolean', label: 'Click a photo to enlarge it', default: true },
    background,
  } },
  photo: { label: 'Photo', hidden: true, fields: { image: { type: 'image', label: 'Photo', inline: true, required: true } } },
  'image-text': { label: 'Photo and text', description: 'A photo with text beside it.', fields: {
    text: { type: 'richtext', label: 'Text', inline: true, default: '<p>Tell the story here.</p>' },
    image: { type: 'image', label: 'Photo', inline: true },
    background,
  } },
  contact: { label: 'Contact form', description: 'Name, email and message. Messages arrive in the Inbox.', fields: {
    title: { type: 'text', label: 'Title', inline: true, default: 'Contactez-nous' },
    name: { type: 'text', label: '“Name” label', default: 'Votre Nom' },
    email: { type: 'text', label: '“Email” label', default: 'Adresse e-mail' },
    message: { type: 'text', label: '“Message” label', default: 'Message' },
    button: { type: 'text', label: 'Button', inline: true, default: 'Envoyer Ma Demande' },
    success: { type: 'text', label: 'Shown after sending', default: 'Merci ! Votre message a bien été envoyé.' },
  } },
} satisfies Record<string, BlockSchema>;
