// Checks the content files, so a bad edit is caught before it is deployed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const pages = { fr: 'index', en: 'en', de: 'de', es: 'es' };
const read = (f) => JSON.parse(readFileSync(new URL(`src/content/pages/${f}.json`, root), 'utf8'));
for (const [lang, file] of Object.entries(pages)) {
  test(`${lang}: language, title, contact form and photos`, () => {
    const page = read(file);
    assert.equal(page.layout.lang, lang);
    assert.ok(page.title && page.description);
    assert.ok(page.sections.some((s) => s.type === 'contact'), 'the page has a contact form');
    const images = [];
    const walk = (n) => { if (n.settings?.image) images.push(n.settings.image); (n.blocks ?? []).forEach(walk); };
    page.sections.forEach(walk);
    assert.ok(images.length > 0);
    for (const i of images) {
      assert.ok(i.alt, `${i.src} has a description`);
      if (i.src.startsWith('/')) assert.ok(existsSync(new URL(`public${i.src}`, root)), `${i.src} exists`);
    }
  });
}
