// Real tools for the in-browser Secret Agent lab.
// find_tagged_assets searches a mock vault (no server-side Cloudinary Admin
// API — that needs a secret key, which a static client-side app can't hold).
// check_c2pa_credentials is NOT mocked: it runs the real c2pa SDK against the
// real image URL and reports whatever manifest it actually finds.
import vaultAssets from '../data/vaultAssets.json';
import { checkActiveManifest } from './c2pa.js';

export const TOOLS = [
  {
    name: 'find_tagged_assets',
    description:
      'Search the media vault for assets matching a tag and a verified flag. Call this first to narrow down which assets are even candidates.',
    parameters: {
      tag: 'string — the exact tag to filter on',
      verified: 'boolean — whether the asset must be marked verified'
    }
  },
  {
    name: 'check_c2pa_credentials',
    description:
      'Run a real C2PA content-credential check against one asset (by id). Returns whether a valid signed manifest is actually present. You must call this on an asset before you can file a verdict on it.',
    parameters: {
      assetId: 'string — the id of the asset to check, from find_tagged_assets results'
    }
  },
  {
    name: 'compile_evidence_report',
    description:
      'File your final verdict on one asset. Only call this after check_c2pa_credentials has actually been run on that same assetId.',
    parameters: {
      assetId: 'string',
      verdict: '"trusted" or "rejected"',
      reason: 'string — why, in one sentence'
    }
  }
];

export async function executeTool(name, args = {}) {
  switch (name) {
    case 'find_tagged_assets': {
      const matches = vaultAssets.filter((asset) => {
        const tagMatches = args.tag ? asset.tag === args.tag : true;
        const verifiedMatches =
          typeof args.verified === 'boolean' ? asset.verified === args.verified : true;
        return tagMatches && verifiedMatches;
      });
      return {
        count: matches.length,
        assets: matches.map(({ id, name, tag, verified }) => ({ id, name, tag, verified }))
      };
    }

    case 'check_c2pa_credentials': {
      const asset = vaultAssets.find((a) => a.id === args.assetId);
      if (!asset) {
        return { error: `No asset found in the vault with id "${args.assetId}"` };
      }
      const result = await checkActiveManifest(asset.imageUrl);
      return {
        assetId: asset.id,
        hasActiveManifest: result.hasActiveManifest,
        isValid: result.isValid,
        error: result.error
      };
    }

    case 'compile_evidence_report': {
      return {
        filed: true,
        assetId: args.assetId,
        verdict: args.verdict,
        reason: args.reason
      };
    }

    default:
      return { error: `Unknown tool "${name}"` };
  }
}
