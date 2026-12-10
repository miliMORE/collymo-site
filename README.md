# collymo-site

Portfolio for Collins Milimo (collymo.com). Astro 5 + Tailwind + View Transitions, Node adapter (output: server) so `src/middleware.ts` can 301 www.collymo.com to the apex.

Content lives in `src/data.ts`. No analytics. The CV is never published; visitors request it by email.

## Run locally

```
npm ci
npm run dev
```

`npm run dev` is the Astro dev server. To run the production server (`server.mjs`, compression and cache headers):

```
npm run build
npm start
```

`npm start` listens on `PORT`, or 8080 when `PORT` is unset. `npm run preview` serves the build through Astro's preview server.

## Environment

Copy `.env.example` to `.env`. `server.mjs` loads `.env` for local runs and does not override variables already set in the environment. Do not commit `.env`.

| Name | Needed to send | What it is |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend API key |
| `CONTACT_FROM` | yes | Sender on the verified @collymo.com domain, for example `collymo <hello@collymo.com>` |
| `CONTACT_TO` | yes | Inbox that receives messages |
| `PORT` | no | Listen port for `npm start` (default 8080) |

All four are runtime variables. The contact form does not use `PUBLIC_` build-time variables. If `RESEND_API_KEY`, `CONTACT_FROM`, or `CONTACT_TO` is missing, a submit does not send mail and does not return a server error: the page shows "form temporarily unavailable, please email instead", and the server logs one warning with the missing variable names only.
