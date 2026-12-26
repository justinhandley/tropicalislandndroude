// Checks the content files, so a broken one is caught before it is deployed. Unfinished or out-of-date
// translations are not an error: the site shows the French until they're done.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { locales } from '../src/locales.mjs';
const root = new URL('../', import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, root), 'utf8'));
const pages = readdirSync(new URL('src/content/pages/', root), { recursive: true }).filter((f) => f.endsWith('.json'));

for (const file of pages) {
  test(`${file}: has a title, sections and photos that exist`, () => {
    const page = read(`src/content/pages/${file}`);
    assert.ok(page.title);
    assert.ok(page.sections.length > 0);
    const walk = (n) => {
      const src = n.settings?.image?.src;
      if (src?.startsWith('/')) assert.ok(existsSync(new URL(`public${src}`, root)), `${src} exists`);
      (n.blocks ?? []).forEach(walk);
    };
    page.sections.forEach(walk);
  });
}
for (const { code } of locales.list) {
  test(`${code}: has a flag${code === locales.default ? '' : ' and a translated home page'}`, () => {
    assert.ok(existsSync(new URL(`src/flags/${code}.svg`, root)));
    if (code !== locales.default) assert.ok(Object.keys(read(`src/content/i18n/${code}/pages/index.json`).strings).length > 0);
  });
}
