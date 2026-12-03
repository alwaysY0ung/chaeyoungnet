// Single source of truth for News — shared by the home preview and /news.
// Newest first. `href` is optional: only items with a related write-up get a
// "read on blog" link. `tags` drive the filter chips on /news
// (paper | talk | award | event | milestone).
export const news = [
  {
    date: 'Nov 23, 2026',
    tags: ['talk'],
    text: 'Presented our paper, “Cleansing Label Contamination in Popularity-based Ranking Lists for Robust DGA Detection,” at IEEE FMLDS 2026 (Kobe, Japan) in <a href="https://fmlds.org/2026/FMLDS2026-schedule.php#:~:text=Online%20Session%20W1B" target="_blank" rel="noopener noreferrer" style="color: var(--link); font-weight: 600; text-decoration: none;">Session W1B</a>.',
  },
  {
    date: 'Sep 5, 2026',
    tags: ['milestone'],
    text: 'Completed my B.S. graduation project with <a href="https://chaeri.net" target="_blank" rel="noopener noreferrer" style="color: var(--link); font-weight: 600; text-decoration: none;">Chaeri Jung</a>: SURF, a real-time DGA detection and DNS security service built on AI models.',
  },
  {
    date: 'Aug 21, 2026',
    tags: ['milestone'],
    text: 'Graduated early with a B.S. in Artificial Intelligence Engineering from Sookmyung Women’s University, <span style="color: #f0808f;">ranked 1st in the College of Engineering</span>, and <span style="color: #f0808f;">started my M.S. at SNSec Lab</span>.',
  },
  {
    date: 'Jul 15, 2026',
    tags: ['paper'],
    text: 'Our paper, “Cleansing Label Contamination in Popularity-based Ranking Lists for Robust DGA Detection” (Chaeri Jung*, Chaeyoung Lee*, Seonghoon Jeong), has been accepted at the IEEE International Conference on Future Machine Learning and Data Science (FMLDS) 2026. <span style="color: var(--muted, #888); font-style: italic;">*Equal contribution</span>'
  },
  {
    date: 'Jul 8, 2026',
    tags: ['paper'],
    text: 'Our paper, “DRIFT: Drift-Resilient Invariant-Feature Transformer for DGA Detection” (Chaeyoung Lee*, Chaeri Jung*, Seonghoon Jeong), is now published on <a href="https://doi.org/10.1109/DSN69566.2026.00077" target="_blank" rel="noopener noreferrer" style="color: var(--link); font-weight: 600; text-decoration: none;">IEEE Xplore</a>. <span style="color: var(--muted, #888); font-style: italic;">*Equal contribution</span>',
  },
  {
    date: 'Jul 8, 2026',
    tags: ['event'],
    text: 'Attended a special session on reverse engineering for 5 days, covering how computers process binaries — including x32dbg, PE file structure, control flow graphs (CFGs), BinDiff.',
  },
  {
    date: 'Jun 25, 2026',
    tags: ['event'],
    text: 'Attended IEEE/IFIP DSN 2026 in Charlotte, North Carolina — my first conference.',
  },
  {
    date: 'Jun 3, 2026',
    tags: ['award'],
    text: 'Awarded an IEEE/IFIP DSN 2026 Student Travel Grant — supporting travel to present “DRIFT: Drift-Resilient Invariant-Feature Transformer for DGA Detection” at the conference in Charlotte, North Carolina. <a href="https://chaeri.net" target="_blank" rel="noopener noreferrer" style="color: var(--link); font-weight: 600; text-decoration: none;">Chaeri Jung</a> and I were each selected by the DSN’26 Student Travel Grant Committee, co-chaired by Meera Sridhar and Domenico Cotroneo.',
  },
  {
    date: 'Jun 3, 2026',
    tags: ['milestone'],
    text: 'Launched this personal website at chaeyoung.net (built June 1–3).',
  },
  {
    date: 'May 11, 2026',
    tags: ['milestone'],
    text: 'Registered the chaeyoung.net domain.',
  },
  {
    date: 'Apr 27, 2026',
    tags: ['paper'],
    text: 'Our paper, "DRIFT: Drift-Resilient Invariant-Feature Transformer for DGA Detection" (Chaeyoung Lee*, Chaeri Jung*, Seonghoon Jeong), has been accepted to IEEE/IFIP DSN\'26. <span style="color: var(--muted, #888); font-style: italic;">*Equal contribution</span>',
  },
];
