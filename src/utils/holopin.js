// Client side of the Holopin badge: asks our own endpoint to issue the badge for a story and
// remembers the claim link, so replaying the ending never issues a second badge.
// The Holopin API key is never in the browser; /api/holopin holds it (see functions/README.md).

export const HOLOPIN_ENDPOINT = '/api/holopin';

const keyFor = (story) => `holopin_claim_${story}`;

export function getSavedClaimUrl(story) {
  try {
    return localStorage.getItem(keyFor(story)) || '';
  } catch {
    return '';
  }
}

// Resolves to the claim URL; rejects if the badge could not be issued.
export async function issueHolopinBadge(story) {
  const saved = getSavedClaimUrl(story);
  if (saved) return saved;

  const response = await fetch(HOLOPIN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ story })
  });
  if (!response.ok) throw new Error(`Badge request failed (${response.status})`);
  const { claimUrl } = await response.json();
  if (!claimUrl) throw new Error('No claim link returned');

  try {
    localStorage.setItem(keyFor(story), claimUrl);
  } catch {
    // Saving is only a convenience.
  }
  return claimUrl;
}
