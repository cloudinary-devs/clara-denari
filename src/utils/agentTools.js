// Tools and per-lab definitions for the in-browser Secret Agent.
//
// The model only decides *which tool to call next*. Every verdict comes from
// plain code below (checking the learner's tags, URLs and signatures), so a
// small local model can sequence the work but can't talk its way into a
// wrong answer. That is also the lesson: the Agent executes, Clara decides
// what counts as true.
//
// Each agent has:
//   tools      - what the model is told it may call
//   execute    - runs a tool and returns a result (always with a `message`)
//   remaining  - what the Agent still has to do before it may say it is done
//   evaluate   - the final pass/fail, computed from the tool results
//   script     - the same sequence without a model, for browsers with no WebGPU
import vaultAssets from '../data/vaultAssets.json';
import { getLabWork, getVault, addVaultEntry, clearVaultForLab } from './labProgress.js';
import { signUrl, verifySignedUrl, parseSignedUrl } from './urlSignature.js';

const CLOUD_NAME = 'maison-vesper';
const CANONICAL_CLOUD = 'claradenari';

// Reads a tag's resource list straight from the live Cloudinary cloud (this is what
// the Secret Agent's find_tagged_assets tool calls). It needs the "resource list"
// feature enabled on the cloud. Cloudinary caches the list for about a minute.
export async function fetchLiveAssets(tag) {
  const response = await fetch(`https://res.cloudinary.com/${CLOUD_NAME}/image/list/${encodeURIComponent(tag)}.json`, {
    cache: 'no-store'
  });
  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try {
      message = (await response.json())?.error?.message || message;
    } catch {
      /* body wasn't JSON */
    }
    throw new Error(message);
  }
  const { resources = [] } = await response.json();
  return resources.map((r) => ({
    publicId: r.public_id,
    imageUrl: `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto/${r.public_id}`
  }));
}

// Lab S1 knows the cloud's files by a lab id, code and uploader. A file is matched on
// its public ID, using only the entries that are the plain, untransformed upload.
const plainPublicId = (url) => url.match(/\/image\/upload\/f_auto,q_auto\/([^/]+)$/)?.[1];

// What the Agent last read from the account, so the report and the pass/fail check use the same data.
let liveAssets = [];

const wasCalled = (calls, tool) => calls.some((c) => c.tool === tool);
const lastResult = (calls, tool) => [...calls].reverse().find((c) => c.tool === tool)?.result;
const missingTools = (calls, tools) => {
  const missing = tools.filter((t) => !wasCalled(calls, t));
  return missing.length ? `You still have to call: ${missing.join(', ')}.` : null;
};

// ---------------------------------------------------------------------------
// Lab S1: which assets are really official?
// ---------------------------------------------------------------------------

const vaultAgent = {
  key: 'S1',
  lab: 'Lab S1',
  buttonText: "🕵️ Ask the Secret Agent to find the official images in Maison Vesper's account",
  // The plain-English request. The model turns it into a find_tagged_assets call.
  userTask: 'Show me every image tagged "official" in Maison Vesper\'s account.',
  rules: ['Use find_tagged_assets with the exact tag the user asked for, then reply with done.'],
  tools: [
    {
      name: 'find_tagged_assets',
      description: 'List the assets in the Maison Vesper account that carry a tag.',
      parameters: { tag: 'string — the exact tag to filter on' }
    }
  ],
  reset: () => clearVaultForLab('S1'),
  async execute(name, args) {
    if (name === 'find_tagged_assets') {
      const tag = args.tag || 'official';
      let resources;
      try {
        resources = await fetchLiveAssets(tag);
      } catch (e) {
        liveAssets = [];
        return { error: e.message, message: `Could not read the "${tag}" tag from the ${CLOUD_NAME} account: ${e.message}` };
      }
      liveAssets = resources.map((r) => {
        const known = vaultAssets.find((a) => plainPublicId(a.imageUrl) === r.publicId);
        return { id: r.publicId, name: known?.name || r.publicId, imageUrl: r.imageUrl, tag };
      });
      return {
        count: liveAssets.length,
        assets: liveAssets,
        message: `Read the ${CLOUD_NAME} account: ${liveAssets.length} asset${liveAssets.length === 1 ? '' : 's'} tagged "${tag}".`
      };
    }
    return { error: `Unknown tool "${name}"`, message: `Unknown tool "${name}"` };
  },
  remaining(calls) {
    return lastResult(calls, 'find_tagged_assets') ? null : 'You have not called find_tagged_assets yet.';
  },
  evaluate() {
    return liveAssets.length
      ? { passed: true, text: `The Agent found ${liveAssets.length} image${liveAssets.length === 1 ? '' : 's'} tagged "official" in the ${CLOUD_NAME} account.` }
      : { passed: false, text: `The Agent could not find any images tagged "official" in the ${CLOUD_NAME} account. Check your tags and ask again.` };
  },
  async script(call) {
    await call('find_tagged_assets', { tag: 'official' });
  }
};

// ---------------------------------------------------------------------------
// Lab S2 (no Agent): an offshore website was using the Maison's cloud as its own image host
// through the fetch feature (".../image/fetch/<any remote URL>"), serving fakes on
// its pages and spending the Maison's bandwidth. Clara locks it: restrict the allowed fetch domains to the Maison's own domain, then clear
// out the fakes that were already fetched, because they stay on the CDN cache
// until they are deleted. The Agent then reports what the account looks like.
//
// In a real cloud this is a Console setting (Settings > Security > Allowed
// fetch domains). It works on domains, not cloud names. Once the list has
// entries, a fetch for any other domain returns 401 with `ACL deny` in the
// X-Cld-Error header. The lab simulates that response; nothing here touches
// a real account.
// ---------------------------------------------------------------------------

export const MAISON_DOMAIN = 'maisonvesper.com';

// The uploaded fakes that are still in the Maison's account (plain files, not delivery-URL tricks).
export const FAKES_IN_ACCOUNT = vaultAssets.filter((a) => !a.authentic && /\/image\/upload\/f_auto,q_auto\/[^/]+$/.test(a.imageUrl));

// Accepts "maisonvesper.com", "https://maisonvesper.com/", "MAISONVESPER.COM " etc.
export function normalizeDomains(text) {
  return String(text || '')
    .split(/[\s,]+/)
    .map((d) => d.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/\/.*$/, ''))
    .filter(Boolean);
}

export function checkFetchDomains(domains, { disabled = false } = {}) {
  const problems = [];
  if (disabled) {
    problems.push(`Switching fetch off blocks the fakes, but it also blocks the Maison's own press site (${MAISON_DOMAIN}). Leave fetch on and allow only that domain.`);
  } else if (!domains.length) {
    problems.push('The list is empty, and an empty list allows every domain.');
  } else {
    if (domains.some((d) => d === 'cloudinary.com' || d.endsWith('.cloudinary.com'))) {
      problems.push('res.cloudinary.com is shared by every Cloudinary cloud, so allowing it lets anyone use their own cloud as a source. The setting works on domains, not cloud names.');
    }
    const others = domains.filter((d) => d !== MAISON_DOMAIN && !(d === 'cloudinary.com' || d.endsWith('.cloudinary.com')));
    if (others.length) problems.push(`${others.join(', ')} ${others.length === 1 ? 'is' : 'are'} not Maison Vesper's own domain.`);
    if (!domains.includes(MAISON_DOMAIN)) problems.push(`${MAISON_DOMAIN} is not on the list, so even the real press images would be refused.`);
  }
  return { ok: problems.length === 0, problems };
}

// ---------------------------------------------------------------------------
// Lab S3: watermark the official image and pin it to a version.
// ---------------------------------------------------------------------------

// The Maison Vesper watermark is laid over the official watch image, both in the maison-vesper cloud.
export const WATERMARK_LOGO = '346f4944-3ded-4c12-9cde-406d823755cd';
export const WATERMARK_BASE = 'crepusculaire-2000';

// Pure check so the lab and the Agent agree on what "the full effect" means.
export function checkWatermarkUrl(url) {
  const decoded = (() => {
    try {
      return decodeURIComponent(url || '');
    } catch {
      return url || '';
    }
  })();
  const checks = [
    {
      label: 'works in the maison-vesper cloud',
      ok: /^https:\/\/res\.cloudinary\.com\/maison-vesper\/image\/upload\//.test(decoded)
    },
    {
      label: 'image layer using the Maison Vesper watermark (l_' + WATERMARK_LOGO + ')',
      ok: new RegExp(`l_${WATERMARK_LOGO}(\\.png)?[/,]`).test(decoded)
    },
    {
      label: 'layer applied with fl_layer_apply',
      ok: /fl_layer_apply/.test(decoded)
    },
    {
      label: `built on the official watch image (${WATERMARK_BASE})`,
      ok: new RegExp(`/${WATERMARK_BASE}(\\.[a-z0-9]+)?$`, 'i').test(decoded)
    },
    {
      label: 'pinned to a version (v1234…) right before the public ID',
      ok: new RegExp(`/v\\d+/${WATERMARK_BASE}(\\.[a-z0-9]+)?$`, 'i').test(decoded)
    }
  ];
  return { ok: checks.every((c) => c.ok), checks };
}

const socialAgent = {
  key: 'S3',
  lab: 'Lab S3',
  buttonText: '🕵️ Ask the Secret Agent if the watermark is placed',
  userTask: 'Check the watermarked URL Clara built and confirm the Maison Vesper watermark is placed on the official watch image.',
  rules: [
    'The watermark must be the Maison Vesper image layer placed over the official watch image, with the layer applied, and the URL pinned to a version.'
  ],
  tools: [
    {
      name: 'read_watermark_url',
      description: 'Read the watermarked URL Clara built in the lab.',
      parameters: {}
    },
    {
      name: 'check_watermark',
      description: 'Check the URL on file for the watermark and version, and file it in the vault pane if it passes.',
      parameters: {}
    }
  ],
  reset: () => clearVaultForLab('S3'),
  async execute(name, args) {
    const work = getLabWork('Lab S3');
    if (name === 'read_watermark_url') {
      return work?.url
        ? { ok: true, url: work.url, message: `Clara built: ${work.url}` }
        : { ok: false, message: 'Clara has not built a watermarked URL yet.' };
    }
    if (name === 'check_watermark') {
      if (!work?.url) return { ok: false, message: 'No watermarked URL on file.' };
      const { ok, checks } = checkWatermarkUrl(work.url);
      if (ok) {
        addVaultEntry({
          id: 'vesper-watch-watermarked',
          lab: 'S3',
          name: 'Official watch image, Maison Vesper watermark',
          imageUrl: work.url,
          status: 'official · watermarked',
          note: (work.url.match(/\/(v\d+)\//) || [])[1] || ''
        });
      }
      return {
        ok,
        checks,
        message: checks.map((c) => `${c.ok ? '✓' : '✗'} ${c.label}`).join('  '),
      };
    }
    return { error: `Unknown tool "${name}"`, message: `Unknown tool "${name}"` };
  },
  remaining: (calls) => missingTools(calls, ['read_watermark_url', 'check_watermark']),
  evaluate(calls) {
    const watermark = lastResult(calls, 'check_watermark');
    const passed = !!watermark?.ok;
    return {
      passed,
      text: passed
        ? 'The Maison Vesper watermark is on the official watch image, and the versioned image is filed in the vault pane.'
        : 'The watermark is not placed correctly yet. Rebuild it in the lab and ask again.'
    };
  },
  async script(call) {
    await call('read_watermark_url', {});
    await call('check_watermark', {});
  }
};

// ---------------------------------------------------------------------------
// Lab S4: signed URL
// ---------------------------------------------------------------------------

const STRANGER_OVERLAY = 'co_red,l_text:Arial_125_bold:Made%20of%20Plastic/fl_layer_apply,g_center,a_-35';

const signAgent = {
  key: 'S4',
  lab: 'Lab S4',
  buttonText: '🕵️ Ask the Secret Agent to check the official image URLs',
  userTask: 'Check that strict transformations are on, then confirm every official image has a secure, signed URL.',
  rules: ['Only a URL whose signature matches its own transformation and public ID counts as secure.'],
  tools: [
    { name: 'read_secure_setup', description: "Read the account's strict transformations setting and the signed URL Clara built.", parameters: {} },
    { name: 'try_add_url_params', description: "Try to add a 'Made of Plastic' overlay to Clara's signed URL, the way a stranger would, and see whether the cloud would deliver it.", parameters: {} },
    { name: 'secure_official_images', description: 'Sign and verify a URL for every image tagged official, and file them in the vault pane.', parameters: {} }
  ],
  reset: () => clearVaultForLab('S4'),
  async execute(name) {
    const work = getLabWork('Lab S4', {}) || {};
    if (name === 'read_secure_setup') {
      const signed = !!work.signedUrl && (await verifySignedUrl(work.signedUrl));
      const strict = !!work.strict;
      const cleared = !!work.cleared;
      const problems = [];
      if (!strict) problems.push('strict transformations are not switched on, so a stranger can still build their own overlay URL');
      if (!signed) problems.push(work.signedUrl ? "Clara's signed URL does not verify" : 'Clara has not signed a URL yet');
      const ok = problems.length === 0;
      return {
        ok,
        strict,
        cleared,
        signed,
        transformation: work.transformation || '',
        message: ok
          ? `Strict transformations are on, Monsieur Lenoir is clearing the cached overlay copies in the background, and Clara's signed URL verifies (transformation "${work.transformation}").`
          : `The account is not secure yet: ${problems.join('; ')}.`
      };
    }
    if (name === 'try_add_url_params') {
      if (!work.signedUrl) return { ok: false, message: 'Clara has not signed a URL yet, so there is nothing to test.' };
      const edited = work.signedUrl.replace(/(s--[A-Za-z0-9_-]{8}--\/)/, `$1${STRANGER_OVERLAY}/`);
      const delivered = await verifySignedUrl(edited);
      return {
        ok: !delivered,
        delivered,
        triedUrl: edited,
        message: delivered
          ? 'The Agent added an overlay to the signed URL and it still verifies. A stranger could do this.'
          : 'The Agent added an overlay to the signed URL and the signature no longer matches, so Cloudinary would answer 401. Nothing is delivered.'
      };
    }
    if (name === 'secure_official_images') {
      const transformation = work.transformation;
      if (!transformation) return { ok: false, secured: 0, total: 0, message: 'There is no signed recipe to apply yet.' };
      let resources;
      try {
        resources = await fetchLiveAssets('official');
      } catch (e) {
        return { ok: false, secured: 0, total: 0, message: `Could not read the official images from the ${CLOUD_NAME} account: ${e.message}` };
      }
      let secured = 0;
      for (const r of resources) {
        const url = await signUrl({ transformation, publicId: r.publicId });
        if (!(await verifySignedUrl(url))) continue;
        const known = vaultAssets.find((a) => plainPublicId(a.imageUrl) === r.publicId);
        addVaultEntry({
          id: `${r.publicId}-secure`,
          lab: 'S4',
          name: known?.name || r.publicId,
          imageUrl: `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transformation}/${r.publicId}`,
          status: 'secure URL',
          note: `s--${parseSignedUrl(url).sig}--`
        });
        secured++;
      }
      const ok = resources.length > 0 && secured === resources.length;
      return {
        ok,
        secured,
        total: resources.length,
        message: ok
          ? `All ${secured} official images now have a signed URL, filed in the vault pane.`
          : `Only ${secured} of ${resources.length} official images could be given a verified signed URL.`
      };
    }
    return { error: `Unknown tool "${name}"`, message: `Unknown tool "${name}"` };
  },
  remaining: (calls) => missingTools(calls, ['read_secure_setup', 'try_add_url_params', 'secure_official_images']),
  evaluate(calls) {
    const setup = lastResult(calls, 'read_secure_setup');
    const tamper = lastResult(calls, 'try_add_url_params');
    const images = lastResult(calls, 'secure_official_images');
    const passed = !!setup?.ok && !!tamper?.ok && !!images?.ok;
    return {
      passed,
      text: passed
        ? `Strict transformations are on and all ${images.secured} official images have a secure URL. A stranger can no longer add an overlay.`
        : [setup?.ok ? null : setup?.message, tamper?.ok ? null : tamper?.message, images?.ok ? null : images?.message].filter(Boolean).join(' ')
    };
  },
  // The model-driven path: code checks the account's setup and the official images, the model reports in plain language.
  conversation: {
    async gather(call) {
      const setup = await call('read_secure_setup', {});
      const tamper = await call('try_add_url_params', {});
      const images = await call('secure_official_images', {});
      return { setup, tamper, images };
    },
    messages({ setup, tamper, images }) {
      return [
        {
          role: 'system',
          content:
            "You are the Secret Agent, helping Clara Denari secure Maison Vesper's image URLs before the midnight launch. Answer in short plain sentences, no JSON."
        },
        {
          role: 'user',
          content: `A stranger could build their own URL on the Maison's cloud, such as one that stamps "Made of Plastic" across the watch, and the result was cached. Clara turned on strict transformations and signed a URL. This is what I read:

- Account setup: ${setup.message}
- Tampering test: ${tamper.message}
- Official images: ${images.message}

In a few plain sentences, tell Clara whether the official images are now safe from strangers adding their own transformations, and what, if anything, is still open.`
        }
      ];
    },
    async file() {}
  },
  async script(call) {
    await call('read_secure_setup', {});
    await call('try_add_url_params', {});
    await call('secure_official_images', {});
  }
};

// ---------------------------------------------------------------------------
// Lab S5: trimmed video
// ---------------------------------------------------------------------------

export function checkTrimUrl(url) {
  const start = Number((/(?:^|[/,])so_(\d+(?:\.\d+)?)(?=[,/])/.exec(url || '') || [])[1]);
  const end = Number((/(?:^|[/,])eo_(\d+(?:\.\d+)?)(?=[,/])/.exec(url || '') || [])[1]);
  const isVideo = /\/video\/upload\//.test(url || '');
  // The approved cut only skips the first second (the stray cover image); the end is untouched.
  return { start, end, isVideo, ok: isVideo && start === 1 && Number.isNaN(end) };
}

const videoAgent = {
  key: 'S5',
  lab: 'Lab S5',
  buttonText: '🕵️ Ask the Secret Agent to verify the trim',
  userTask: 'Read the trimmed video URL Clara built, verify the first second is skipped, and file it in the vault.',
  rules: ['The approved cut starts at 1 second, so the stray off-brand cover image is gone, and nothing else is cut. The master file is never altered, only the delivered URL.'],
  tools: [
    { name: 'read_trim_url', description: 'Read the video URL Clara built in the lab.', parameters: {} },
    { name: 'verify_trim', description: 'Check the start offset in the URL on file.', parameters: {} }
  ],
  reset: () => clearVaultForLab('S5'),
  async execute(name) {
    const work = getLabWork('Lab S5');
    if (name === 'read_trim_url') {
      return work?.url
        ? { ok: true, url: work.url, message: `Clara built: ${work.url}` }
        : { ok: false, message: 'Clara has not built a trimmed video URL yet.' };
    }
    if (name === 'verify_trim') {
      if (!work?.url) return { ok: false, message: 'No video URL on file.' };
      const { start, end, isVideo, ok } = checkTrimUrl(work.url);
      if (ok) {
        addVaultEntry({
          id: 'release-film-trimmed',
          lab: 'S5',
          name: 'Launch film, first second trimmed',
          imageUrl: work.url,
          status: 'trimmed',
          note: 'master file untouched'
        });
      }
      return {
        ok,
        message: ok
          ? 'Starts at 1 second, with the end untouched: the stray cover image is gone. The master is untouched.'
          : `Expected a video URL with so_1 and no end offset; found start=${Number.isNaN(start) ? 'none' : start}, end=${Number.isNaN(end) ? 'none' : end}${isVideo ? '' : ', and it is not a video URL'}.`
      };
    }
    return { error: `Unknown tool "${name}"`, message: `Unknown tool "${name}"` };
  },
  remaining: (calls) => missingTools(calls, ['read_trim_url', 'verify_trim']),
  evaluate(calls) {
    const passed = !!lastResult(calls, 'verify_trim')?.ok;
    return {
      passed,
      text: passed
        ? 'The release film, without the stray cover image, is in the vault pane, ready to go out at midnight.'
        : 'The first second is not trimmed correctly. Rebuild it in the lab and ask again.'
    };
  },
  async script(call) {
    await call('read_trim_url', {});
    await call('verify_trim', {});
  }
};

export const AGENTS = {
  S1: vaultAgent,
  S3: socialAgent,
  S4: signAgent,
  S5: videoAgent
};

export function getAgent(labKey = 'S1') {
  return AGENTS[labKey];
}
