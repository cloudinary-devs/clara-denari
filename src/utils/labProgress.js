// Shared client-side state for the Secret Agent labs.
//
// Everything lives in localStorage so the Astro pages, the Vue lab components
// and the Sandbox popup can all see the same progress:
//   labResults             - same shape the Sandbox popup already writes
//                            ({ lab, answer, correct, timestamp })
//   secret_agent_lab_work  - what the learner built in each lab (tags, URLs)
//   secret_agent_vault     - the vault pane: assets the Agent has verified
//   secret_agent_verified  - which labs the Agent has signed off on

const RESULTS_KEY = 'labResults';
const WORK_KEY = 'secret_agent_lab_work';
const VAULT_KEY = 'secret_agent_vault';
const VERIFIED_KEY = 'secret_agent_verified';

function read(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Could not save ${key}:`, e);
  }
}

// ---- Lab results (quiz / assessment) -------------------------------------

export function isLabDone(labName) {
  return read(RESULTS_KEY, []).some((r) => r.lab === labName && r.correct === true);
}

export function recordLabResult(labName, answer) {
  if (isLabDone(labName)) return;
  const results = read(RESULTS_KEY, []);
  results.push({ lab: labName, answer, correct: true, timestamp: new Date().toLocaleString() });
  write(RESULTS_KEY, results);
  window.dispatchEvent(new CustomEvent('labCompleted', { detail: { labName } }));
}

// ---- What the learner built ----------------------------------------------

export function getLabWork(key, fallback = null) {
  return read(WORK_KEY, {})[key] ?? fallback;
}

export function setLabWork(key, value) {
  const work = read(WORK_KEY, {});
  work[key] = value;
  write(WORK_KEY, work);
  window.dispatchEvent(new CustomEvent('lab_work_updated', { detail: { key } }));
}

// ---- Vault pane -----------------------------------------------------------

export function getVault() {
  return Object.values(read(VAULT_KEY, {}));
}

export function addVaultEntry(entry) {
  const vault = read(VAULT_KEY, {});
  vault[entry.id] = { ...vault[entry.id], ...entry };
  write(VAULT_KEY, vault);
  window.dispatchEvent(new CustomEvent('vault_updated'));
}

export function clearVaultForLab(labKey) {
  const vault = read(VAULT_KEY, {});
  for (const id of Object.keys(vault)) {
    if (vault[id].lab === labKey) delete vault[id];
  }
  write(VAULT_KEY, vault);
  window.dispatchEvent(new CustomEvent('vault_updated'));
}

// ---- Agent sign-off ------------------------------------------------------

export function isVerified(labKey) {
  return read(VERIFIED_KEY, {})[labKey] === true;
}

export function setVerified(labKey, value = true) {
  const verified = read(VERIFIED_KEY, {});
  verified[labKey] = value;
  write(VERIFIED_KEY, verified);
  window.dispatchEvent(new CustomEvent('agent_verified', { detail: { labKey, value } }));
}
