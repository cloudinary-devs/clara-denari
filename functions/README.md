# Holopin badge function

`holopin.js` issues the Holopin badge at the end of each adventure. The Holopin API key goes in
the request URL, so it has to run on a server, never in the browser. The browser calls
`POST /api/holopin` with `{ "story": "mysterious-transformations" | "counterfeit-countdown" }`
and gets back `{ "claimUrl": "https://holopin.io/claim/<id>" }`.

## Badges and environment variable

The badge (sticker) IDs are public, so they are in `holopin.js`:

| Story id | Badge |
| --- | --- |
| `mysterious-transformations` | Pixel Sleuth |
| `counterfeit-countdown` | Campaign Rescuer |

Only the API key is secret. Set `HOLOPIN_API_KEY` in the host, never in the repo.

## Netlify

`netlify/functions/holopin.mjs` serves this at `/api/holopin` (Functions v2, path set in the file's
`config`), so Netlify needs no extra settings. Add `HOLOPIN_API_KEY` under
Site configuration → Environment variables, then redeploy.

To try it locally, run `netlify dev` (Netlify CLI) with the variables in a local `.env` file, which
must stay out of git. `astro dev` alone does not run the function, so the badge block shows its
"Try again" message there.
