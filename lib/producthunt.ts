// Keypause facts shared by the home page, the case note, JSON-LD and llms.txt.
export const KEYPAUSE = {
  name: 'Keypause',
  slug: 'keypause',
  description:
    'A free, open source Mac menu bar app that turns every key off while you clean the keyboard, then back on by itself.',
  websiteUrl: 'https://destucr.github.io/Keypause/',
  githubUrl: 'https://github.com/destucr/Keypause',
  productHuntUrl: 'https://www.producthunt.com/products/keypause',
  icon: '/images/keypause-icon.png',
  image: '/images/keypause/keypause-thumbnail.webp',
} as const;

// Upvote count for Keypause on Product Hunt. Read from Product Hunt's public
// badge image, which carries the number. Returns null on any failure, so the
// page simply leaves the count out.
const POST_ID = '1304967';

export async function getKeypauseUpvotes(): Promise<number | null> {
  try {
    const bucket = Math.floor(Date.now() / 600000) * 600000;
    const res = await fetch(
      `https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=${POST_ID}&theme=light&t=${bucket}`,
      { next: { revalidate: 600 }, signal: AbortSignal.timeout(3000) }
    );
    if (!res.ok) return null;
    const svg = await res.text();
    const match = svg.match(/<tspan[^>]*y="27"[^>]*>(\d+)</);
    return match ? Number(match[1]) : null;
  } catch {
    return null;
  }
}
