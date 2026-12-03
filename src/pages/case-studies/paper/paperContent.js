import allProjects from './images/all-projects.webp';
import findSources from './images/find-sources.webp';
import hero from './images/hero.webp';
import hub from './images/hub.webp';
import infoArch from './images/info-arch.webp';
import mindMap from './images/mind-map.webp';
import onboarding from './images/onboarding.webp';
import project from './images/project.webp';
import savedSources from './images/saved-sources.webp';
import source from './images/source.webp';

export const images = {
  hero,
  infoArch,
  onboarding,
  hub,
  allProjects,
  project,
  findSources,
  savedSources,
  source,
  mindMap,
};

export const paperMeta = {
  title: 'PaperSearcher',
  subtitle: 'Web App · AI Research Assistant',
  overview: [
    'PaperSearcher is an AI research assistant that brings papers from arXiv, Semantic Scholar, OpenAlex and DBLP into one place, recommends new work based on what you are researching, and organizes it all into projects.',
    'I worked as both the designer and a developer. I mapped the platform and designed every screen in Figma, then built the frontend in React, connected it to the FastAPI backend, and wrote the backend service behind its leveled summaries and key findings.',
  ],
  role: 'Designer & Developer',
  team: ['1 Designer', '4 Developers'],
  timeline: ['Ongoing', 'June 2026 – Present'],
  skills: ['Figma', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'pgvector'],
  link: { label: 'View on GitHub', href: 'https://github.com/SuhaniA112/PaperSearcher' },
};

export const paperCopy = {
  context: {
    title: 'Too many databases, not enough time',
    statement:
      'Help researchers find the papers that matter to their work, without checking five databases and prompting an AI for every one.',
    paragraphs: [
      'Keeping up with research means checking several databases, each with its own alerts. Most AI tools also wait for you to ask the right question. And when a topic is new or unusual, they tend to fall flat: a low similarity score comes back with almost no explanation of whether a paper is still useful.',
      'PaperSearcher takes the opposite approach. It learns what you are working on, brings the most relevant new papers to you in a weekly digest, and explains why each one is relevant.',
    ],
  },

  research: {
    title: 'Competitor analysis',
    paragraphs: [
      'We looked at the tools researchers already use. Each one is strong at a single job, but none combines a personalized feed with a place to organize research by project.',
    ],
    competitors: [
      {
        title: 'Semantic Scholar',
        body: 'AI TLDRs, research alerts and citation graphs. No personalized digest or project organization.',
      },
      {
        title: 'R Discovery',
        body: 'The closest match: a personalized feed with AI summaries and weekly digests. No cross-paper comparison or project pages.',
      },
      {
        title: 'Consensus',
        body: 'Evidence-backed answers with journal rankings and methodology filters. No personalized feed or onboarding.',
      },
      {
        title: 'Elicit',
        body: 'Best for structured literature reviews across hundreds of papers. Little help when similarity scores are low.',
      },
    ],
    ideationIntro: 'From there we brainstormed what researchers actually wanted:',
    ideation: [
      'AI summaries that state the problem, the solution and the key findings, and say which section each finding came from',
      'An adjustable reading level, from general public to expert',
      'Relevance and similarity scores that explain why a paper was recommended',
      'A weekly digest of new papers matched to your interests',
      'Projects with a quick overview, saved sources and a mind map of the topic',
    ],
    gap: 'Our opening: be proactive. Find the newest research for each user, explain every recommendation, and keep it organized by project.',
  },

  architecture: {
    title: 'Information architecture',
    paragraphs: [
      'I mapped the platform into four areas: a Hub for the weekly digest, a page for every source, Projects, and a Profile. Each project holds its own Find Sources, Saved Sources and Mind Map, so research stays grouped around a question instead of a search.',
    ],
    alt: 'Information architecture: Platform splits into Home, Source, All Projects and Profile, with each project holding Find Sources, Saved Sources and a Mind Map',
    label: 'Information architecture',
    zoom: '/images/zoom/paper-info-arch.webp',
  },

  design: {
    title: 'Designing the experience',
    sections: [
      {
        label: 'Onboarding and the Hub',
        images: [
          { image: 'onboarding', alt: 'Onboarding screen asking for research topics, keywords, reading level, occupation and email digest preference' },
          { image: 'hub', alt: 'Hub screen with a featured paper, its relevance and similarity scores and AI key points' },
        ],
        description: [
          'Recommendations are only as good as what the app knows about you, so onboarding asks for research areas, keywords and a reading level (casual, graduate or expert). The Hub then becomes a weekly digest: every paper shows a relevance score against your interests and a similarity score against what you have saved, with the reasons listed underneath, so no recommendation is a black box.',
        ],
      },
      {
        label: 'Projects',
        images: [
          { image: 'allProjects', alt: 'All Projects screen with project cards, topic tags and source counts' },
          { image: 'project', alt: 'Project overview with recommended papers, recent searches and project stats' },
        ],
        description: [
          'Projects keep research grouped around a question. Each overview suggests what to read next and shows project stats: where sources come from, how recent they are, and a validity score built from how many are peer-reviewed, open access and cross-cited.',
        ],
      },
      {
        label: 'Finding and saving sources',
        images: [
          { image: 'findSources', alt: 'Find Sources screen with search results and relevance and similarity bars' },
          { image: 'savedSources', alt: 'Saved Sources screen with key findings and notes for each paper' },
        ],
        description: [
          'Find Sources searches every database at once and ranks results with the same scores as the Hub. Once saved, each paper keeps its key findings next to your own notes.',
        ],
      },
      {
        label: 'Source page and mind map',
        images: [
          { image: 'source', alt: 'Source page with a summary level toggle, key findings and relevance scores' },
          { image: 'mindMap', alt: 'Mind map of a project’s topics, with related saved sources and suggested subtopics' },
        ],
        description: [
          'Every paper gets a page with a summary you can switch between General, Graduate and Expert, plus key findings, related papers and the papers it cites. The mind map lays out a project’s topics as a graph; selecting one shows the sources behind it and suggests subtopics to explore next.',
        ],
      },
    ],
  },

  timeline: {
    title: 'Planning the build',
    paragraphs: [
      'We planned the build in weekly goals and split the work across the team. I owned the designs and the work of connecting the frontend to the backend.',
    ],
    weeks: [
      {
        title: 'Week 1 · Foundations',
        body: 'Onboarding and a basic version of every page, a first scraper to pull papers, and an outline of how RAG would use each user’s profile.',
      },
      {
        title: 'Week 2 · Structure',
        body: 'Finalize the onboarding and dashboard UI, and improve the scraper and the RAG pipeline.',
      },
      {
        title: 'Week 3 · Intelligence',
        body: 'Set up API keys, summarize papers, rank the best ones, plan how data is stored, and start on stats and data visualization.',
      },
      {
        title: 'Integration',
        body: 'Merge the indexer and save-to-project branches, test end to end with Voyage AI and OpenRouter, connect the frontend to the backend, and add stats and the mind map.',
      },
    ],
    changed:
      'The plan changed as we built. We started with Django and web scraping, and moved to FastAPI and the research databases’ own APIs.',
  },

  pipeline: {
    title: 'Data and RAG pipeline',
    sources: {
      label: 'From scraping to source APIs',
      paragraphs: [
        'We first scraped papers with BeautifulSoup and Firecrawl, collecting each paper’s PDF link, authors, source, year, URL, ID and abstract, with a plan to refresh the database every two days. We then moved to the APIs of arXiv, Semantic Scholar, OpenAlex and DBLP, which return the same details as clean, structured data. Each one sits behind a shared interface, so adding a database is one new class.',
      ],
    },
    rag: {
      label: 'Retrieval-augmented generation',
      paragraphs: [
        'RAG grounds every AI answer in papers the user has actually saved. Saving a paper starts the pipeline:',
      ],
      diagram: {
        label: 'RAG pipeline',
        nodes: [
          { title: 'Index', body: 'PyMuPDF + LangChain splitters' },
          { title: 'Embed', body: 'Voyage AI' },
          { title: 'Store', body: 'pgvector' },
          { title: 'Retrieve', body: 'Nearest chunks' },
          { title: 'Generate', body: 'OpenRouter, with citations' },
        ],
      },
      strategiesIntro: 'Strategies we researched for improving it:',
      strategies: ['Contextual retrieval', 'Agentic RAG', 'Knowledge graphs', 'Reranking'],
    },
    evaluation: {
      label: 'Measuring retrieval',
      paragraphs: [
        'To check that retrieval finds the right papers, the team built an evaluation set of hand-checked question and paper pairs. It scores the rankings, and the recommendation weights are tuned against it.',
      ],
      metrics: ['precision@k', 'recall@k', 'nDCG', 'MRR', 'MAP'],
    },
  },

  system: {
    title: 'Backend architecture',
    paragraphs: [
      'The backend is a FastAPI app in four layers, with schema changes managed through Alembic migrations and unit, API and integration tests.',
    ],
    layers: {
      label: 'Layers',
      nodes: [
        { title: 'Endpoints', body: 'Projects, papers, research, users' },
        { title: 'Services', body: 'Ingestion, ranking, summaries' },
        { title: 'Repositories', body: 'All database queries' },
        { title: 'Database', body: 'PostgreSQL + pgvector' },
      ],
    },
    decisions: [
      {
        title: 'pgvector, not a second database',
        body: 'Embeddings live in the same PostgreSQL database as the papers, instead of a separate vector store that could fall out of sync.',
      },
      {
        title: 'Only index what gets saved',
        body: 'Papers found in search are not stored or embedded until someone saves one.',
      },
      {
        title: 'No paper left out',
        body: 'Indexing falls back from the full PDF to the abstract to the title, so every saved paper can be searched.',
      },
      {
        title: 'Ranking that explains itself',
        body: 'Recommendations combine similarity to your search, project and saved papers with recency, citations and topic overlap.',
      },
    ],
  },

  built: {
    video: {
      title: 'The built frontend, running on mock data',
      src: '/videos/paper-walkthrough.mp4',
      poster: '/images/posters/paper-walkthrough.webp',
      label: 'Walkthrough of the PaperSearcher app: onboarding, the Hub, a project overview, a source page with summary levels, and the mind map',
    },
    frontend: {
      label: 'Frontend',
      items: [
        {
          title: 'Screens from the designs',
          body: 'Every page in React and TypeScript, using Vite, Tailwind and React Query, with colors and fonts in one theme.',
        },
        {
          title: 'API adapters and mock mode',
          body: 'Typed adapters connect each screen to the backend. One flag swaps in mock data, so the interface kept moving while endpoints were unfinished.',
        },
        {
          title: 'Interactive views',
          body: 'A pan-and-zoom mind map with its own layout logic, a filter menu for sources, and charts for source breakdown and recency.',
        },
      ],
    },
    backend: {
      label: 'Backend',
      items: [
        {
          title: 'Leveled summaries',
          body: 'One request returns General, Graduate and Expert summaries plus key findings labeled by section. If the AI provider is rate-limited, it pauses and falls back to the abstract, so the page always loads.',
        },
        {
          title: 'User profiles',
          body: 'Per-user profiles that store onboarding interests and reading level, with the migrations and unit tests to match.',
        },
        {
          title: 'Project and save endpoints',
          body: 'Backend changes to projects and saved papers so the frontend could run on real data.',
        },
      ],
    },
  },

  closing: {
    title: 'Final thoughts',
    paragraphs: [
      'Working as both the designer and a developer changed how I design. Knowing what the backend could actually return, like which scores existed and which were still placeholders, shaped what each screen promised, and building the screens myself showed me which details mattered.',
      'PaperSearcher is still in progress: sign-in and citation graphs are next. The code is public on GitHub if you’d like to take a look.',
    ],
    link: { label: 'View on GitHub', href: 'https://github.com/SuhaniA112/PaperSearcher' },
  },
};
