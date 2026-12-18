/**
 * Two links, one codebase (Dec 18):
 * - staging (americanpolyfilm-staging.vercel.app, branch `staging`) is the team's
 *   review copy, with comments and the Site IA. Vercel sets NEXT_PUBLIC_REVIEW=1 there.
 * - the client link (americanpolyfilm-wireframes.vercel.app, branch `main`) gets
 *   only approved work, with no comments and no Site IA.
 */
export const REVIEW = process.env.NEXT_PUBLIC_REVIEW === "1";
