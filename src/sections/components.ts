import Hero from './Hero.astro';
import Intro from './Intro.astro';
import Photos from './Photos.astro';
import ImageText from './ImageText.astro';
import Contact from './Contact.astro';
export const components: Record<string, any> = { hero: Hero, intro: Intro, photos: Photos, 'image-text': ImageText, contact: Contact };
