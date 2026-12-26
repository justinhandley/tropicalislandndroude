# Tropical Island Bungalows website

A one-page site in four languages (Astro, edited with PageStack), for a small beach guesthouse in
Ndroudé, Comoros. The owner may not be a developer: use plain words.

## Helping the owner put it online

`START-HERE.md` is the guide. Take the owner through it **one step at a time and wait between steps**.

- **Never ask for a password, API key or token**, and never put one in a file or this chat. The owner
  signs in through the browser (`gh auth login`, `npx wrangler login`). Resend keys and the Turnstile
  secret go straight into the site's own editor.
- You may run the commands in the guide. Say what each does first, and get a yes before anything that
  creates, pushes, deploys or changes something online.
- If `wrangler` sees more than one Cloudflare account, ask which one, and add its `account_id` to
  `wrangler.jsonc`. The domain has to go in the same account.
- **Don't start step 3 until the repository is in the owner's account.** Check `git remote get-url
  origin`: it must name the owner, not `justinhandley`, because the build tells the editor where to
  save. "storage github needs github.repo" means there is no GitHub remote at all.
- The repository may be public. Nothing private goes in it.
- **Domain (step 6): email comes first.** Compare the owner's GoDaddy records with Cloudflare's list,
  record by record, before the nameservers change. If anything is missing or unclear, stop. Don't add
  records or change values beyond what is there now.
- Don't tell the owner to cancel the old hosting or any email service. That's Justin's step.
- If a dashboard doesn't look like the guide, ask what's on the screen instead of guessing.

## The files

- `src/content/pages/index.json`: the page, in French. It's a list of `sections`; change `settings`,
  leave `id`s alone. All four languages share this layout.
- `src/content/i18n/<en|de|es>/pages/index.json`: the translations. Each text is stored with the French
  `source` it was made from. When the French changes, update `text` **and** `source` in all three, or
  the editor marks them out of date.
- `src/locales.mjs`: the list of languages. PageStack's guide: `docs/build/languages.md` in its docs.
- `src/data/site.json`: name, logo, Facebook link. `src/i18n.ts`: the menu, footer
  and form messages in each language.
- `src/sections/`: the blocks. `schema.ts` is what the editor shows; each `.astro` file draws one.
- `src/styles/site.css`: all the styling. `public/images/`: photos.
- PageStack's docs: `node_modules/@pirateandfox/pagestack/docs/`.

Once the editor is connected, it saves to the `staging` branch and **Publish changes** moves that to
`main`, the live site. Pull before you edit.

## Rules

- Never invent facts a guest would rely on: prices, rooms, opening times, phone numbers.
- Keep the site free of trackers and third-party scripts.
- Run `npm test` and `npm run build` before committing.
