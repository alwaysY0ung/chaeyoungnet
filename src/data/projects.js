// Single source of truth for Projects — shared by /projects (cards + code
// panel + period timeline) and the /about timeline (project markers). Newest
// first (year + quarter from the JUMP log dates). Optional `start`/`end`
// ('YYYY-MM') give the real period on the /projects timeline; without them a
// project spans its quarter. Club roles (e.g. Snorose) live on /about instead.

// Anchor slug for a project title, used to deep-link from the /about
// timeline markers to the matching card on /projects.
export function projectSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Funded research projects I take part in as a lab researcher (mirrors the
// "Projects" list on snsec.net/projects). Kept apart from `projects` below,
// which also feeds the /about timeline. Newest first.
export const researchProjects = [
  {
    title: '자율차 등 첨단차 사이버보안 관리방안 연구 용역',
    titleEn: 'Research on Cybersecurity Management Measures for Autonomous and Other Advanced Vehicles',
    funder: '한국교통안전공단 자동차안전연구원 (KATRI)',
    period: 'Nov 2026–Dec 2026',
    start: '2026-11', end: '2026-12',
    year: '2026', q: 'Q4',
    tags: ['vehicle security', 'funded'],
  },
];

// What I was at each point, shown beside the rows of the /projects timelines.
// B.S. started Mar 2023; graduated early in Aug 2026 (fall commencement),
// M.S. from Sep 2026. Up to 2025 a row is a whole year; from 2026 rows are
// semesters: `from`/`to` are month indexes within the year (0 = Jan), the
// spring row covering Jan–Aug and the fall row Sep–Dec.
export const yearRoles = {
  2024: [{ en: 'B.S. Year 2', ko: '학사 2학년' }],
  2025: [{ en: 'B.S. Year 3', ko: '학사 3학년' }],
  2026: {
    semesters: [
      { term: 'Spring', termKo: '1학기', from: 0, to: 7, en: 'B.S. Year 4', ko: '학사 4학년' },
      { term: 'Fall', termKo: '2학기', from: 8, to: 11, en: 'M.S. 1st semester', ko: '석사 1학기' },
    ],
  },
};

export const projects = [
  {
    year: "2026", q: "Q1", tags: ["security", "ML"], title: "SURF — AI secure-DNS",
    href: "https://github.com/ChaeChae-SnSec",
    desc: "Real-time secure-DNS that blocks malicious and DGA domains with an AI model: a hybrid-Transformer detector with TLD-aware multi-task learning, an Unbound-based DNS filter with Redis caching and Prometheus metrics, a Flask reporting server, and a browser extension. Productized from the DRIFT research.",
  },
  {
    year: "2025", q: "Q3", tags: ["dev", "automation"], title: "Crawler alert bot",
    desc: "A web-crawling bot that monitors pages for new or changed content and pushes Slack notifications. Built during Snorose and operated on AWS.",
  },
  {
    year: "2025", q: "Q2", tags: ["AWS", "ML"], title: "Smart-factory energy forecasting & dashboard",
    award: "🏆 Grand Prize",
    desc: "Team lead (4 members) · Grand Prize (1st place). Forecasts power use, electricity cost, and carbon emissions from hourly factory sensor data, flags anomalies, and visualizes them in a Streamlit web app. Built end-to-end on AWS SageMaker (cloud EDA, anomaly-detection logic, model training, inference, and deployment), with a design that extends to real-time IoT data streams. Part of the AINATION-run AWS certification & data-analytics program (IITP / MSIT; Sookmyung SW-centric university program).",
  },
  {
    year: "2024", q: "Q4", tags: ["hackathon", "backend"], title: "ReadIT — DACOS × SOLUX hackathon",
    award: "🏆 Grand Prize",
    href: "https://github.com/Team4-ReadIT",
    desc: "Grand Prize at the 2024 DACOS & SOLUX joint hackathon. ReadIT summarizes IT news for your target job role: AI article summarization, IT-trend word clouds, personalized recommendations, mind-map scrapbooking with highlights and memos, and daily Naver IT-news crawling. Built the backend (Spring Boot / Java, AWS S3 + RDS MySQL, Docker / Jenkins / EC2).",
  },
  {
    year: "2024", q: "Q3", tags: ["game", "backend"], title: "Tree",
    desc: "smuTree team project (4 members). A 3D browser game built with React Three Fiber and Cannon.js physics, with Google/Kakao social login and a ranking leaderboard. Built the backend (Spring Boot / Java): Kakao OAuth login and user data management.",
  },
  {
    year: "2024", q: "Q3", tags: ["dev", "backend"], title: "Gift Moment",
    href: "https://github.com/luckynode",
    desc: "SOLUX club project (LuckyNode). A birthday gift-funding and letter-archiving platform: wishlist management, letter writing, KakaoPay-based gifting, and account transfers. Built the backend (Node.js / Express, AWS RDS, EC2).",
  },
  {
    year: "2024", q: "Q3", tags: ["SW·HW", "web"], title: "LineSong",
    award: "🏆 2nd Place",
    href: "https://github.com/LineSong/LineSong_Web",
    desc: "MEIT team project. A SW/HW convergence system that uses a web app with fixed and mobile robots to ease on-campus sharing events and waiting-line order. Built the web/server side (Node.js).",
  },
  {
    year: "2024", q: "Q2", tags: ["hardware", "ML"], title: "Smart-Farm-Hanni",
    href: "https://github.com/sm-koeunseo/Smart-Farm-Hanni",
    desc: "3-person team project. A Raspberry Pi 5–based smart plant pot: automatic soil-humidity watering, temperature/humidity control via sensors and relays, and a Flask monitoring web app with live streaming and hourly capture review. Built the wilted-leaf detection feature (Roboflow-curated time-lapse dataset + deep-learning classifier) and the crop-monitoring module, and helped set up the plant and sensor hardware.",
  },
  {
    year: "2024", q: "Q2", tags: ["AI", "competition"], title: "Lecture Note Assistant AI — IPS 2024",
    href: "https://github.com/SoyunJung/Lecture-Note-Assistant-AI",
    desc: "2024 IPS competition entry (2-person team). Transcribes lecture recordings with Whisper speech-to-text, improves the transcript's readability with GPT, and matches lecture paragraphs to the corresponding textbook pages. Contributed the Naver Clova OCR testing for the textbook-matching feature.",
  },
  {
    year: "2024", q: "Q1", tags: ["AI", "accessibility"], title: "empAthI · Accesight",
    href: "https://github.com/alwaysY0ung/empAthI",
    desc: "A web-accessibility service for the visually impaired that augments screen readers by analyzing HTML and page imagery to describe a site's layout, and enables hands-free web control via camera and microphone (gesture and voice).",
  },
  {
    year: "2024", q: "Q1", tags: ["dev", "Java"], title: "Univ-Study-Manager",
    href: "https://github.com/alwaysY0ung/Univ-Study-Manager",
    desc: "A team-built academic management app: course and assignment databases surface today's classes and upcoming tasks, compute semester GPA with achievement-trend statistics, sync via the Google Calendar API, and use an NLP API for learn-by-explaining.",
  },
  {
    year: "2024", q: "Q1", tags: ["AI", "web"], title: "InnoVel",
    href: "https://github.com/solux-innovel",
    desc: "SOLUX 2024 dev project. An AI writing aid for aspiring web-novel authors: choose a genre, theme, or plot and it recommends story plots (OpenAI GPT-3.5) so beginners can create and share novels. Built the backend (Spring Boot / Java, MySQL / RDS).",
  },
  {
    year: "2024", q: "Q1", tags: ["ML", "data"], title: "E-commerce customer segmentation",
    desc: "DACON e-commerce customer-segmentation idea competition: RFM and cohort analysis to surface customer-behavior insights.",
  },
];
