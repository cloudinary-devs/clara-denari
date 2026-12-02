// Server-side Holopin badge issuing. The Holopin API key travels in the request URL, so
// this must run on a server (a serverless function), never in the browser.
//
// handler(request, env) takes a standard Request and returns a standard Response, so a
// host wrapper only has to pass its env variables through. See functions/README.md.
//
// Environment variable (set in the host, never committed):
//   HOLOPIN_API_KEY    the Holopin organization API key

const HOLOPIN_SHARE_URL = 'https://www.holopin.io/api/sticker/share';
const CLAIM_URL = 'https://holopin.io/claim/';

// Badge (sticker) IDs are public, since they appear in Holopin badge page URLs, so they live here.
// The browser only names the adventure, so it can't ask for any other badge.
const STICKER_IDS = {
  'mysterious-transformations': 'cmg48g0jf0002l2045264rbln', // Pixel Sleuth
  'counterfeit-countdown': 'cmvqyzccg0008jh083j2jupzm' // Campaign Rescuer
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });

export async function handler(request, env, fetchImpl = fetch) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  let story;
  try {
    ({ story } = await request.json());
  } catch {
    return json({ error: 'Invalid request' }, 400);
  }

  const stickerId = STICKER_IDS[story];
  if (!stickerId) return json({ error: 'Unknown story' }, 400);

  const apiKey = env.HOLOPIN_API_KEY;
  if (!apiKey) return json({ error: 'Badge service is not configured' }, 503);

  try {
    // No email is sent, so Holopin returns a coupon to claim through a link.
    const url = `${HOLOPIN_SHARE_URL}?id=${encodeURIComponent(stickerId)}&apiKey=${encodeURIComponent(apiKey)}`;
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        metadata: JSON.stringify({ game: 'clara-denari', story, timestamp: new Date().toISOString() })
      })
    });
    if (!response.ok) return json({ error: 'The badge could not be issued' }, 502);

    const couponId = (await response.json())?.data?.id;
    if (!couponId) return json({ error: 'The badge could not be issued' }, 502);
    return json({ claimUrl: `${CLAIM_URL}${couponId}` });
  } catch {
    // Never echo the upstream error: the request URL holds the API key.
    return json({ error: 'The badge could not be issued' }, 502);
  }
}
