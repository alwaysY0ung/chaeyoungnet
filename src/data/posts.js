// Single source of truth for blog posts.
// Each post page (src/pages/blog/<slug>.astro) looks up its own metadata here
// by slug, and the blog index (src/pages/blog.astro) renders the list from it.
// Keep newest first (date = YYYY-MM-DD).
export const posts = [
  {
    slug: 'our-second-submission',
    date: '2026-05-31',
    title: 'Our second submission',
    description: 'A second paper — on cleansing data contamination in our DGA dataset.',
  },
  {
    slug: 'drift-accepted-at-dsn-2026',
    date: '2026-03-19',
    title: 'DRIFT is accepted at DSN 2026',
    description: 'The acceptance — and the late-night message I almost mistook for bad news.',
  },
  {
    slug: 'mamba-lab-seminar',
    date: '2026-01-23',
    title: 'A lab seminar on Mamba',
    description: 'Walking the lab through the Mamba paper, and what preparing it taught me.',
  },
  {
    slug: 'drift-submitted-to-dsn-2026',
    date: '2025-12-05',
    title: 'I submitted DRIFT to DSN 2026',
    subtitle: 'My first work as an undergrad researcher',
    description: 'Submitting DRIFT, the first paper I worked on, to DSN 2026.',
  },
  {
    slug: 'starting-at-snsec',
    date: '2025-03-28',
    title: 'Starting at SNSec',
    description: 'How a server-security class led me into the lab and my first research task.',
  },
];

export function getPost(slug) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post slug: ${slug}`);
  return post;
}
