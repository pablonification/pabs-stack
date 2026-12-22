# The page host

Some skills build an HTML page, like the course from `own-this`. This
puts those pages on your own Cloudflare account, behind a sign-in, so you
can open them on any device. Answers you type into a page are kept there
too, so every device shows the same ones.

It is one small Worker and one storage space. It is optional. Without it,
the skills hand you a file on your machine.

## What is in here

| File | What it does |
| --- | --- |
| `worker.js` | Serves the pages and keeps the answers. |
| `worker.test.mjs` | Its tests. Run `node --test host/worker.test.mjs`. |
| `wrangler.example.jsonc` | The settings to copy and fill in. |

The script that puts pages here is `skills/own-this/scripts/pages`. It
lives in the skill, so it is there wherever the skill is installed.

## How it stays private

- Cloudflare Access sits in front and asks for a sign-in by email code.
- The Worker also checks the signed token Access adds to each request.
  Without a valid one it serves nothing. So if Access is ever switched
  off by mistake, you see "Sign-in needed" and not a page.
- There is no upload address. Pages go into storage from your machine,
  with your Cloudflare token. Nothing on the internet can write a page.
- Preview addresses are off. There is one address and one lock.

## Set it up once

You need a Cloudflare account with Zero Trust switched on, and an API
token that may edit Workers, Workers KV, and Access applications.

1. Make the storage: a Workers KV namespace. Note its id.
2. Make an Access application of the type "self-hosted" for
   `pabs-pages.<your-subdomain>.workers.dev`, with one rule that allows
   only your email. Note its "Application Audience (AUD) Tag".
3. Copy `wrangler.example.jsonc` to `wrangler.jsonc`. Fill in the KV id,
   your team address, and the AUD tag. This file is not kept in git.
4. Deploy from this folder: `npx wrangler deploy`.
5. Tell the `pages` script where things are. Make two files:

   `~/.pabs-host/config`

       ACCOUNT_ID=<your account id>
       KV_ID=<the KV namespace id>
       BASE_URL=https://pabs-pages.<your-subdomain>.workers.dev

   `~/.pabs-host/token` holds the API token, and nothing else. A token
   that may only edit Workers KV is enough for this file. Keep it to
   yourself: `chmod 600 ~/.pabs-host/token`.

6. Check the lock. This must print 302, a redirect to the sign-in:

       curl -s -o /dev/null -w "%{http_code}\n" https://pabs-pages.<your-subdomain>.workers.dev/

## Use it

    skills/own-this/scripts/pages publish trackr ~/courses/trackr/index.html
    skills/own-this/scripts/pages answers trackr
    skills/own-this/scripts/pages list
    skills/own-this/scripts/pages remove trackr

A name is small letters, digits and dashes. Publishing the same name
again replaces the page and keeps the answers.

## Limits

- One HTML file per page. No images or other files next to it.
- One person. Everyone who can sign in shares the same answers.
- The free plan allows 1,000 saves a day. The page waits for a pause in
  typing before it saves, so one answer is one save.
- When two devices change the same answer, the later change wins.
- An open page picks up answers from another device when you come back to
  it or reload it. That can lag by up to a minute.
- Saving on two devices within the same minute can drop one of them from
  the online copy. It is still in that device's browser, and goes back
  online the next time the page is open there.
