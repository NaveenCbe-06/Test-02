/**
 * Shared editorial metadata and learner-facing disclaimers so wording stays
 * consistent across Craftora and easy to update as verified content grows.
 */
export const EDITORIAL_NOTICES = {
  sampleCraftSummary:
    'This entry is a beginner-friendly sample overview written for introductory exploration. For verified historical scholarship, consult primary museum archives, practicing artisans, and the linked reference material.',
  illustrationDisclaimer:
    'These visuals are conceptual illustrations and palette studies created for learning — they are not photographs of genuine historical artifacts.',
  activityDisclaimer:
    'This is an introductory, inspired exercise using everyday supplies to help you feel the basic concept — not a reproduction of the traditional craft itself.',
  distinctTraditionsNote:
    'Craftora groups related techniques only to help beginners notice how methods compare. Each tradition carries its own history, community, materials, and cultural meaning.',
} as const;

export const CONTENT_VERSION = 'sample-v1';
