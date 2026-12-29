# The page host

Some skills build an HTML page, like the course from `own-this`. This
puts those pages on your own Cloudflare account, behind a sign-in, so you
can open them on any device. Answers you type into a page are kept there
too, so every device shows the same ones. So are highlights and notes.

You can also add a chat: ask about a page, and Claude on your own
computer answers. See "Add the chat" below.

It is one small Worker and one storage space. It is optional. Without it,
the skills hand you a file on your machine.

## What is in here

| File | What it does |
| --- | --- |
| `worker.js` | Serves the pages and keeps the answers. |
| `chat.js` | The chat desk. Passes questions to your computer and answers back. |
| `worker.test.mjs` | Its tests. Run `node --test host/worker.test.mjs`. |
| `wrangler.example.jsonc` | The settings to copy and fill in. |

The script that puts pages here is `skills/own-this/scripts/pages`. It
lives in the skill, so it is there wherever the skill is installed. The
chat helper, `skills/own-this/scripts/chat-helper.mjs`, is next to it.

## How it stays private

- Cloudflare Access sits in front and asks for a sign-in by email code.
- The Worker also checks the signed token Access adds to each request.
  Without a valid one it serves nothing. So if Access is ever switched
  off by mistake, you see "Sign-in needed" and not a page.
- There is no upload address. Pages go into storage from your machine,
  with your Cloudflare token. Nothing on the internet can write a page.
- Preview addresses are off. There is one address and one lock.
- The chat helper calls out from your computer. Nobody can call in. Its
  key opens the helper's line and nothing else, not even your pages.
- The helper gives Claude a copy of the app's committed code, and only
  tools that read. No shell, no edits, no web. Files outside git, like
  `.env`, are not in the copy.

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

## Add the chat

Without this part the pages work as before, with no Chat tab.

1. In Zero Trust, make a service token for the helper. Note its client id
   and its secret.
2. In the Access application, add a second rule with the action "Service
   Auth" that allows that token.
3. In `wrangler.jsonc`, set `HELPER_ID` to the client id. If you set the
   host up before the chat existed, first copy the `durable_objects` and
   `migrations` lines from `wrangler.example.jsonc`. Without them the Chat
   tab never shows. Deploy again.
4. Make `~/.pabs-host/chat.json`. Keep it to yourself:

       {
         "id": "<client id>",
         "secret": "<secret>",
         "model": "sonnet",
         "courses": { "trackr": "<folder of the app's repo>" }
       }

   A course that is not listed still gets a chat. It answers from the page
   alone.
5. Start the helper, and leave it running:

       node skills/own-this/scripts/chat-helper.mjs

It needs Node 22 or newer, and Claude Code, signed in. Questions use your
Claude plan. To move the chat to another computer, put the app's repo,
`~/.pabs-host/config` and `chat.json` there, and start the helper there.

## Limits

- One HTML file per page. No images or other files next to it.
- One person. Everyone who can sign in shares the same answers.
- The chat answers one question at a time. While your computer is off or
  asleep, questions wait.
- Taking a page down does not delete its chat. Press "Clear this chat" on
  its pages first.
- The free plan allows 1,000 saves a day. The page waits for a pause in
  typing before it saves, so one answer is one save.
- When two devices change the same answer, the later change wins.
- An open page picks up answers from another device when you come back to
  it or reload it. That can lag by up to a minute.
- Saving on two devices within the same minute can drop one of them from
  the online copy. It is still in that device's browser, and goes back
  online the next time the page is open there.
