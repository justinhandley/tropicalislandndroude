import { defineConfig } from 'astro/config';
import { locales } from './src/locales.mjs';

// The editor (PageStack) loads only when asked for: `npm run dev:editor` locally, and `npm run build`
// for the site on Cloudflare. Compare exact values: $EDITOR is also the shell's text editor.
const editor = process.env.EDITOR === 'dev' || process.env.EDITOR === '1';
const deployed = process.env.EDITOR === '1';
const { default: pagestack } = editor ? await import('@pirateandfox/pagestack') : {};
const { default: cloudflare } = deployed ? await import('@astrojs/cloudflare') : {};

export default defineConfig({
  site: 'https://tropicalislandndroude.com',
  output: 'static',
  session: false, // or the Cloudflare adapter adds a KV binding that preview builds can't make
  devToolbar: { enabled: false },
  ...(cloudflare ? { adapter: cloudflare({ prerenderEnvironment: 'node', imageService: 'passthrough' }) } : {}),
  integrations: editor
    ? [pagestack({
        renderer: './src/components/SectionPage.astro',
        sections: './src/sections/index.ts',
        siteName: 'Tropical Island Bungalows',
        locales,
        auth: deployed ? 'passkey' : 'none',
        storage: deployed ? 'github' : 'local',
        // Saves are commits to `staging`; Publish changes puts them on `main`, the live site.
        // The repository is the one this was built from.
        github: { branch: 'staging', live: 'main' },
        clientIpHeader: 'cf-connecting-ip',
      })]
    : [],
});
