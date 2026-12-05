import { hasCaseStudy } from '../pages/case-studies/caseStudyRoutes';

// Most recent first: ongoing projects, then by end date
const allProjects = [
  {
    slug: 'traceform',
    cover: {
      screen: '/images/covers/traceform-review.webp',
      window: { left: '7%', top: '9%', width: '74%' },
      pop: { src: '/images/covers/traceform-audit.webp', right: '5%', bottom: '-6%', width: '31%' },
    },
    title: 'Traceform',
    tags: ['PROJECT', 'WEBSITE', 'DESIGN/DEV'],
    thumbnail: '/videos/traceform-thumb.mp4',
    poster: '/images/posters/traceform-thumb.webp',
    description:
      'An AI design tool that grounds every design decision in the designer’s own research.',
    role: 'Design Engineer',
    team: '4 Design Engineers',
    timeframe: 'Ongoing, August 2026 – Present',
    tools: ['Figma', 'Claude Code','Gemini API'],
    externalUrl: 'https://github.com/dhikshikac/Traceform',
  },
  {
    slug: 'paper-searcher',
    cover: {
      screen: '/images/covers/papersearcher-project.webp',
      window: { left: '10%', top: '9%', width: '80%' },
    },
    title: 'PaperSearcher',
    tags: ['PROJECT', 'WEBSITE', 'DESIGN/DEV'],
    thumbnail: '/videos/paperSearcher-thumb.mp4',
    poster: '/images/posters/paperSearcher-thumb.webp',
    description:
      'An AI-powered academic research assistant that helps users discover, save, and organize scholarly papers.',
    role: 'Designer & Developer',
    team: '1 Designer, 4 Developers',
    timeframe: 'Ongoing, June 2026 – Present',
    tools: ['Figma', 'React', 'FastAPI'],
    externalUrl: 'https://github.com/SuhaniA112/PaperSearcher',
  },
  {
    slug: 'wanda',
    cover: {
      screen: '/images/covers/wanda-community.webp',
      window: { left: '17%', top: '9%', width: '76%' },
      pop: { src: '/images/covers/wanda-profiles.webp', left: '5%', bottom: '8%', width: '34%' },
    },
    title: 'WANDA - Cultural Chatbot',
    tags: ['NON-PROFIT', 'WEBSITE', 'DESIGN'],
    thumbnail: '/videos/wanda-thumb.mp4',
    poster: '/images/posters/wanda-thumb.webp',
    description:
      'Designed an AI nutrition chatbot and cooking community for parents and caregivers.',
    role: 'Product Designer',
    team: '1 PM, 1 Technical Lead, 2 Designers, 4 Developers',
    timeframe: '1 Semester, August – December 2026',
    tools: ['Figma'],
  },
  {
    slug: 'ascent-pharma',
    // The case study hero as is, nudged down so the logo sits in the middle
    cover: { image: '/images/covers/ascent-hero.webp', shift: '14%' },
    title: 'Ascent Pharmaceuticals',
    tags: ['INTERNSHIP', 'DESKTOP APP', 'DEV'],
    thumbnail: '/videos/ascentPharm-thumb.mp4',
    poster: '/images/posters/ascentPharm-thumb.webp',
    description:
      'Built a centralized desktop application for tracking employee-issued electronics and organizational assets across departments.',
    role: 'Developer',
    team: '1 Project Lead, 2 Developers',
    timeframe: '3 Months, June – August 2026',
    tools: ['Python', 'PostgreSQL', 'Firebase'],
  },
  {
    slug: 'wolters-kluwer',
    cover: {
      screen: '/images/covers/wolters-building.webp',
      window: { left: '6%', top: '9%', width: '72%' },
      pop: { src: '/images/covers/wolters-ask.webp', right: '4%', bottom: '7%', width: '40%' },
    },
    title: 'Wolters Kluwer',
    tags: ['CONTRACT', 'WEBSITE', 'DESIGN'],
    thumbnail: '/videos/wolters-thumb.mp4',
    poster: '/images/posters/wolters-thumb.webp',
    description:
      'Designed a GenAI research tool for a global professional information company.',
    role: 'Product Designer',
    team: '2 Project Managers, 6 Product Designers',
    timeframe: '1 Semester, January – May 2026',
    tools: ['Figma'], 
  },
  {
    slug: 'hudson-valley-textile',
    cover: {
      screen: '/images/covers/hvtp-table.webp',
      window: { left: '10%', top: '9%', width: '80%' },
    },
    title: 'Hudson Valley Textile Project',
    tags: ['NON-PROFIT', 'WEBSITE', 'DESIGN'],
    thumbnail: '/videos/hvtp-thumb.mp4',
    poster: '/images/posters/hvtp-thumb.webp',
    description: 'Designed an inventory platform for a sustainable regional wool supply chain nonprofit.',
    role: 'Product Designer',
    team: '1 PM, 1 Technical Lead, 3 Designers, 6 Developers',
    timeframe: '1 Semester, January – May 2026',
    tools: ['Figma'],
  },
  {
    slug: 'connectu',
    cover: {
      phones: [
        {
          src: '/images/covers/connectu-feed.webp',
          style: { left: '22%', top: '8%', height: '112%' },
        },
        {
          src: '/images/covers/connectu-albums.webp',
          style: { left: '49%', top: '28%', height: '112%' },
        },
      ],
    },
    title: 'ConnectU',
    tags: ['CONCEPT', 'MOBILE APP', 'DESIGN'],
    thumbnail: '/videos/connectU-thumb.mp4',
    poster: '/images/posters/connectU-thumb.webp',
    description: 'Designed a concept app for Cornell freshmen to discover clubs and communities.',
    role: 'Product Designer',
    team: '2 Designers',
    timeframe: '1 Semester, October – December 2025',
    tools: ['Figma'],
  },
  {
    slug: 'verdant',
    hidden: true, // off the site for now; delete this line to bring it back
    title: 'Verdant',
    tags: ['CONCEPT', 'MOBILE APP', 'DESIGN/DEV'],
    thumbnail: '/images/thumbnails/verdant-thumb.webp',
    description: 'Designed and developed a user-centered iOS sustainability app in Swift from concept to deployment.',
    role: 'Designer & Developer',
    team: '2 Designers, 1 Developer',
    timeframe: '5 Days, June 2024',
    tools: ['Figma', 'Swift'],
    externalUrl: 'https://github.com/dhikshikac/Verdant',
  },
];

/** Every project shown on the site; set `hidden: true` to take one off. */
export const projects = allProjects.filter((project) => !project.hidden);

export function projectHasCaseStudy(project) {
  return hasCaseStudy(project.slug);
}

/** Written-up case studies, surfaced on their own above the grid. */
export const PINNED_SLUGS = ['wanda', 'hudson-valley-textile'];

export const pinnedProjects = PINNED_SLUGS.map((slug) =>
  projects.find((project) => project.slug === slug),
).filter(Boolean);

/** The grid lists everything that is not already pinned, so nothing repeats. */
export const unpinnedProjects = projects.filter(
  (project) => !PINNED_SLUGS.includes(project.slug),
);

export function filterProjectsByType(projectList, filter) {
  if (filter === 'all') return projectList;

  return projectList.filter((project) => {
    const isDesign = project.tags.some((tag) => tag.includes('DESIGN'));
    const isDev = project.tags.some((tag) => tag.includes('DEV'));

    if (filter === 'design') return isDesign;
    if (filter === 'dev') return isDev;
    return true;
  });
}
