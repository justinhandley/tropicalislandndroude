# Tropical Island Bungalows: putting the new site online

This repository is the new tropicalislandndroude.com. It replaces the WordPress site with a fast static
one that you edit in your browser, and it's built to run on the free plans of GitHub and Cloudflare,
in your own accounts.

**The easy way:** open Claude Code in an empty folder and say:

> Clone https://github.com/justinhandley/tropicalislandndroude, read START-HERE.md and walk me
> through it, one step at a time. Wait for me between steps.

The current site and its email stay exactly as they are until step 6.

## What you need

- A **GitHub** account and a **Cloudflare** account, both free. Turn on two-factor sign-in for both,
  and click the link in Cloudflare's "verify your email" message, or nothing will deploy.
- The **GoDaddy** sign-in for the domain (for step 6).
- On your computer: **Node 22.23.4 or later** ([nodejs.org](https://nodejs.org)), **git**, and
  GitHub's command line tool ([cli.github.com](https://cli.github.com)). Claude can check these.

## 1. Look at the site on your computer

```sh
git clone https://github.com/justinhandley/tropicalislandndroude.git
cd tropicalislandndroude
npm install
npm test
npm run dev:editor
```

Open <http://localhost:4321> for the site and <http://localhost:4321/edit> for the editor.
Nothing is online yet. Press Ctrl+C to stop.

## 2. Make the repository yours

The site starts in Justin's GitHub. It has to be in yours before step 3, because the editor saves to
the repository the site was built from.

1. Accept the **collaborator invitation** GitHub emailed you, then tell Justin.
2. Justin starts the transfer. GitHub emails you again: **accept the transfer within a day**, or it
   expires and Justin has to start it again.
3. Point your copy at its new home, with your GitHub username:

   ```sh
   gh auth login
   git remote set-url origin https://github.com/YOUR-USERNAME/tropicalislandndroude.git
   git pull
   ```

   Don't skip this. The old address still works for `git`, but the editor would look for the site in
   the wrong account.

The repository is public, so anyone can read it. Never put a password or key in it. You can make it
private, also free: **Settings** → **General** → **Change visibility**.

## 3. Put it on Cloudflare

```sh
npx wrangler login
npx wrangler d1 create tropicalislandndroude
```

The second command makes the small database the editor uses, and prints a `database_id`. If it offers
to edit the config file for you, say no. In `wrangler.jsonc`, add the id to the existing line:

```jsonc
"d1_databases": [{ "binding": "PAGESTACK_DB", "database_name": "tropicalislandndroude", "database_id": "PASTE-THE-ID" }],
```

Then:

```sh
npm run build
npx wrangler deploy
git commit -am "Add the database id"
git push
```

It prints an address like `https://tropicalislandndroude.<your-account>.workers.dev`. That's the new
site, on a temporary address that search engines ignore.

## 4. Make it rebuild by itself

In the Cloudflare dashboard: **Workers & Pages** → **tropicalislandndroude** → **Settings** →
**Build** → **Connect**, and choose the GitHub repository.

- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

## 5. Set up the editor, and check everything

1. Open the temporary address with `/edit` on the end and press **Connect GitHub**. Follow GitHub's
   screens: **Create GitHub App**, then install it on **only** this repository. Do this soon after
   step 3.
2. **Read all four languages.** French is the original text. English, German and Spanish are new
   translations that nobody at the bungalows has checked yet. Correct them in the editor under
   **Translations**, which shows each French text beside its translation. If you change the French
   later, that screen lists the translations that are now out of date.
3. Make a small change, **Save**, then **Publish changes**. It's live in a minute or two.
4. Send yourself a message with the contact form. It appears in the editor under the bell → **Open
   the inbox**.

Visitors get the site in their browser's language on their first visit, and French if it isn't one of
the four. If they pick another from the menu, the site remembers it. To see it as a new visitor, use a
private window.

Things to decide while you're there:

- **"Chaîne de Dragons"** at Ivoini is translated literally ("Dragon Chain"). If visitors know it by
  another name, such as "Dos du Dragon" / "Dragon's Back", change it in each language.
- The photo descriptions (read aloud to blind visitors, and used by search engines) were written from
  looking at the photos. Correct any that are wrong.

## 6. Move the domain

This is the step that can break email, so go slowly. **Mailboxes on the domain are at Rackspace
(emailsrvr.com) and are separate from the website.** They keep working only if their records are
copied.

1. In GoDaddy, open the domain's DNS page and take a screenshot of every record.
2. In Cloudflare: **Domains** → **Onboard a domain** → `tropicalislandndroude.com` → **Free** plan.
3. Compare Cloudflare's list with the GoDaddy screenshot and with this table. Add what's missing. Set
   all of these to **DNS only** (grey cloud).

   | Type | Name | Value |
   |---|---|---|
   | MX | `@` | `mx1.emailsrvr.com`, priority 10 |
   | MX | `@` | `mx2.emailsrvr.com`, priority 20 |
   | TXT | `@` | `v=spf1 a mx include:_spf.elasticemail.com include:emailsrvr.com ~all` |
   | TXT | `_dmarc` | `v=DMARC1; p=none;` |
   | TXT | `api._domainkey` | `k=rsa;t=s;p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCbmGbQMzYeMvxwtNQoXN0waGYaciuKx8mtMh5czguT4EZlJXuCt6V+l56mmt3t68FEX5JJ0q4ijG71BGoFRkl87uJi7LrQt1ZZmZCvrEII0YO4mp8sDLXC8g1aUAoi8TJgxq2MJqCaMyj5kAm3Fdy2tzftPCV/lbdiJqmBnWKjtwIDAQAB` |
   | CNAME | `autodiscover` | `autodiscover.emailsrvr.com` |
   | CNAME | `tracking` | `api.elasticemail.com` |
   | A | `@` | `108.61.23.215` (the old website, for now) |
   | CNAME | `www` | `tropicalislandndroude.com` (the old website, for now) |

   The table was read from public DNS on 26 December 2026. Public DNS can't list everything, so **the
   GoDaddy page is the authority**: if it has a record that isn't here, copy it too.
4. In GoDaddy, change the domain's **nameservers** to the two Cloudflare shows. It can take up to 24
   hours. Cloudflare emails you when the domain is **Active**.
5. **Test email straight away**: send a message to a mailbox on the domain, and one from it. If
   either fails, put GoDaddy's old nameservers back (`ns09.domaincontrol.com`,
   `ns10.domaincontrol.com`), then compare the records again.
6. Switch the website over. In Cloudflare, delete the old `A` record for `@` and the `CNAME` for
   `www`. Straight after, go to **Workers & Pages** → **tropicalislandndroude** → **Settings** →
   **Domains & Routes** → **Add** → **Custom domain**. Add `tropicalislandndroude.com`, then
   `www.tropicalislandndroude.com`. The site may be unreachable for a few minutes while the
   certificate is made.
7. In Cloudflare: the domain → **Rules** → **Redirect Rules** → template **Redirect from WWW to root**.
8. In the site's editor: gear → **Editor settings** → **Editing address** →
   `tropicalislandndroude.com` → **Move the editor**. Keep the `workers.dev` address switched on; the
   sign-in uses it.

## 7. Get contact messages by email

Until you do this, messages only appear in the editor's Inbox. In the editor: gear → **Editor
settings** → **Email for form submissions**. The simplest choice is **Resend** (free): make an
account, add `mail.tropicalislandndroude.com` as the sending domain, and paste its sending key into
the editor, never into a chat. Then **Send a test email**, and send a real message from the site.

## 8. Tell Justin

Once the domain opens the new site, email works both ways and a contact message has reached you, tell
Justin. He'll take a last backup of the old WordPress site and close it. Please don't cancel anything
to do with email.

More help: <https://pagestack.dev/docs>
