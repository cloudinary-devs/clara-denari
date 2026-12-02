// Cloudinary-style URL signing, for the "Secure the URLs" lab.
//
// A signed delivery URL carries `s--<8 chars>--` right after the delivery type.
// The 8 characters are the first 8 of the URL-safe Base64 SHA-1 digest of
//   "<transformation>/<public_id>" + <api secret>
// The real secret only ever lives on a server. The lab uses a made-up training
// secret so learners can see the mechanism without a real credential being
// anywhere near a browser.
export const CLOUD_NAME = 'maison-vesper';
export const TRAINING_SECRET = 'vesper-training-secret';

async function signature(toSign, secret) {
  const bytes = new TextEncoder().encode(toSign + secret);
  const digest = await crypto.subtle.digest('SHA-1', bytes);
  const base64 = btoa(String.fromCharCode(...new Uint8Array(digest)));
  return base64.replace(/\+/g, '-').replace(/\//g, '_').slice(0, 8);
}

export async function signUrl({ transformation, publicId, secret = TRAINING_SECRET, cloud = CLOUD_NAME }) {
  const toSign = [transformation, publicId].filter(Boolean).join('/');
  const sig = await signature(toSign, secret);
  const path = [`s--${sig}--`, transformation, publicId].filter(Boolean).join('/');
  return `https://res.cloudinary.com/${cloud}/image/upload/${path}`;
}

export function parseSignedUrl(url) {
  const match = /^https:\/\/res\.cloudinary\.com\/([^/]+)\/image\/upload\/s--([A-Za-z0-9_-]{8})--\/(.+)$/.exec(url || '');
  if (!match) return null;
  const [, cloud, sig, rest] = match;
  // Everything up to the last segment that isn't a transformation is the public ID.
  // The lab always uses "<transformation>/<publicId>" with a transformation string
  // that contains an underscore-keyed parameter, and public IDs without one.
  const parts = rest.split('/');
  const firstNonTransform = parts.findIndex((p) => !/^[a-z]{1,3}_[^/]*$/.test(p));
  const transformation = parts.slice(0, Math.max(firstNonTransform, 0)).join('/');
  const publicId = parts.slice(Math.max(firstNonTransform, 0)).join('/');
  return { cloud, sig, transformation, publicId };
}

// True only if the URL's signature matches what the secret would produce for
// the transformation and public ID the URL is actually asking for.
export async function verifySignedUrl(url, secret = TRAINING_SECRET) {
  const parsed = parseSignedUrl(url);
  if (!parsed) return false;
  const toSign = [parsed.transformation, parsed.publicId].filter(Boolean).join('/');
  return (await signature(toSign, secret)) === parsed.sig;
}
