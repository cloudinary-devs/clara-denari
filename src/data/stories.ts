export interface Story {
  id: string;
  fileNumber: string;
  title: string;
  caseTitle: string;
  tagline: string;
  basePath: string;
  entryUrl: string;
  thumbnail: string;
  /** Describes the thumbnail for screen readers (English; home.ts has the translations). */
  alt: string;
  /** localStorage key holding the collected-clue map for this story. */
  storageKey: string;
  /** Number of clues/evidence items required to solve the case. */
  totalClues: number;
}

export const stories: Story[] = [
  
  {
    id: 'counterfeit-countdown',
    fileNumber: '01',
    title: 'Clara Denari and the Secret Agent: The Case of the Counterfeit Countdown',
    caseTitle: 'The Counterfeit Countdown',
    tagline: "Midnight is coming for Maison Vesper. But the launch of the new Crepusculaire watch, the most expensive in history, has gone horribly awry. Clara Denari is on the case to repair the moment that might make or break the Maison's reputation. Can you help her fix the campaign before time runs out?",
    basePath: '/secret-agent',
    entryUrl: '/secret-agent',
    thumbnail: 'https://res.cloudinary.com/claradenari/image/upload/fl_c2pa/f_auto/q_auto/clara-denari/cd-watch',
    alt: 'Clara Denari, a red-haired detective in a trench coat, studies a wristwatch through a loupe over a jewelry display case.',
    storageKey: 'secret_agent_evidence',
    totalClues: 5
  },
  {
    id: 'mysterious-transformations',
    fileNumber: '02',
    title: 'Clara Denari and the Mysterious Transformations',
    caseTitle: 'The Mysterious Transformations',
    tagline: 'A stolen necklace, a wild chase through Boston to discover clues to its whereabouts, and a moment for Clara Denari to make her reputation as the one who can see through images and solve the case, with your help.',
    basePath: '/',
    entryUrl: '/mysterious-transformations',
    thumbnail: 'https://res.cloudinary.com/claradenari/image/upload/fl_c2pa/f_auto/q_auto/v1759195611/clara-denari/cd_doorway',
    alt: 'Clara Denari in a trench coat slips through a half-open wooden door, glancing back with a worried look.',
    storageKey: 'inventory_item',
    totalClues: 5
  },
];

// Finds the story that owns a given pathname, matching the most specific
// (longest) non-root basePath first so nested stories win over the legacy
// flat-file story that lives at '/'.
export function getStoryForPath(pathname: string): Story {
  const nested = stories
    .filter((s) => s.basePath !== '/')
    .sort((a, b) => b.basePath.length - a.basePath.length);

  const match = nested.find(
    (s) => pathname === s.basePath || pathname.startsWith(`${s.basePath}/`)
  );

  return match || stories.find((s) => s.basePath === '/')!;
}
