import affinityZoom from './images/affinity-zoom.webp';
import after from './images/after.webp';
import before from './images/before.webp';
import conceptA from './images/concept-a.webp';
import conceptB from './images/concept-b.webp';
import conceptC from './images/concept-c.webp';
import evalConventional1 from './images/eval-conventional-1.webp';
import evalConventional2 from './images/eval-conventional-2.webp';
import evalTraceform1 from './images/eval-traceform-1.webp';
import evalTraceform2 from './images/eval-traceform-2.webp';
import hero from './images/hero.webp';
import inspiration from './images/inspiration.webp';
import research from './images/research.webp';
import reviewDecision from './images/review-decision.webp';
import system from './images/system.webp';
import zoomAudit from './images/zoom-audit.webp';
import zoomBorrow from './images/zoom-borrow.webp';
import zoomQuote from './images/zoom-quote.webp';
import zoomWhy from './images/zoom-why.webp';

export const images = {
  hero,
  affinityZoom,
  conceptA,
  conceptB,
  conceptC,
  research,
  inspiration,
  system,
  reviewDecision,
  zoomAudit,
  zoomBorrow,
  zoomQuote,
  zoomWhy,
  before,
  after,
  evalTraceform1,
  evalTraceform2,
  evalConventional1,
  evalConventional2,
};

const REPO = 'https://github.com/dhikshikac/Traceform';

export const traceformMeta = {
  title: 'Traceform',
  subtitle: 'Web App · AI Design Tool',
  overview: [
    'Traceform is an AI design tool for UX designers and researchers building a new design system from their own research. It splits AI design into four stages, Research, Inspiration, Design System and Review, and ties every decision the AI makes to evidence the designer supplied.',
    'I led the implementation sprint and built the initial platform the team worked from, then took over the Review page while each teammate owned another page. I also handled the backend, making sure the AI connected properly and generation worked from start to finish. There was no high-fidelity stage: everything was vibe coded, so we designed by building.',
  ],
  role: 'Design Engineer',
  team: ['4 Design Engineers'],
  timeline: ['Ongoing', 'August 2026 – Present'],
  skills: ['UX Research', 'Design Engineering', 'Vibe Coding', 'AI Integration', 'Accessibility'],
  link: { label: 'View on GitHub', href: REPO },
};

export const traceformCopy = {
  context: {
    title: 'The problem',
    statement:
      'Help designers use AI without losing what makes each project its own: their research.',
    paragraphs: [
      'Going from research to design recommendations is slow and repetitive, so designers turn to AI. With an established design system, AI tools do fine. When designers are building a new one, they fall back on the same rounded cards, gradients and fonts, and rarely show which choices came from the research and which came from their own assumptions.',
      'Take MealMap, a meal-planning app whose brief asks for affordability and less food waste. Without the research, AI tools assume food photos and calorie counts. That led to our question: does grounding AI design in your own research make it less generic?',
    ],
  },

  finalProduct: {
    title: 'An AI design tool built on your research',
    paragraphs: [
      'Traceform on MealMap, from start to finish: research insights and assumptions, borrowing parts of references, editing the design system, then prompting a section of the generated page and checking its accessibility.',
    ],
    video: {
      title: 'Walkthrough on the MealMap project',
      src: '/videos/traceform-walkthrough.mp4',
      poster: '/images/posters/traceform-walkthrough.webp',
      label:
        'Walkthrough of Traceform on MealMap: research insights and assumptions, borrowing parts of references, editing the design system, then prompting a section of the generated page and checking its accessibility',
    },
  },

  literature: {
    title: 'Looking into prior work',
    intro:
      'Each of us reviewed three papers for our proposal, 12 in total. These four shaped Traceform the most:',
    findings: [
      {
        stat: '33',
        unit: 'people',
        finding:
          'Ideas from different people grew more alike with ChatGPT, and its users felt less responsible for them, likely because its answers already looked finished.',
        source: 'Anderson, Shah & Kreminski · Creativity & Cognition 2024',
        title: 'Homogenization Effects of Large Language Models on Human Creative Ideation',
        led: 'The “how common in AI output” bar on every decision',
      },
      {
        stat: '63',
        unit: 'sources',
        finding:
          'Across 63 sources and six vibe coding tools, people accepted the first output, pulling websites toward the same average look. The fix it argues for is “productive friction”.',
        source: 'Shin, Gao, Pang, Lee, Reinecke & Tseng · arXiv 2026',
        title: 'Interrogating Design Homogenization in Web Vibe Coding',
        led: 'Asking for research and references before anything is generated',
      },
      {
        stat: '67.4%',
        unit: 'vs 78.2%',
        finding:
          'ChatGPT used fewer unique words than 105 award-winning chair designs. Experienced designers questioned the AI; novices pasted its output straight through.',
        source: 'Chen, Song, Zheng, Jing, Hansen & Sun · arXiv 2025',
        title: 'Understanding Design Fixation in Generative AI',
        led: 'Explaining each choice and leaving the final call to the designer',
      },
      {
        stat: '19',
        unit: 'designers',
        finding:
          'Designers wanted AI that brings in research, gives truly different options, and edits one element without regenerating everything.',
        source: 'Khan, Shokrizadeh & Cheng · CHI 2025',
        title:
          'Beyond Automation: How UI/UX Designers Perceive AI as a Creative Partner in the Divergent Thinking Stages',
        led: 'Rewriting one section at a time',
      },
    ],
    others:
      'The other 8 covered explainable AI, prompting, generative AI design principles and how designers make decisions. Across all 12, the fixes were similar, but none had been built into a design tool that ties each AI decision back to the designer’s own research.',
  },

  research: {
    title: 'Watching designers use AI',
    paragraphs: [
      'We ran a think-aloud study with 8 designers and design students who had used at least one AI design or coding tool. Each got the same research and 30 minutes to design a website for a family-owned restaurant, using whichever AI tools they normally design with.',
    ],
    questionsIntro: 'Our research questions:',
    questions: [
      'How do designers carry research insights into their AI prompts?',
      'Where do they accept the AI’s defaults, and where do they step in?',
      'How do they judge whether the output looks generic?',
    ],
    mapIntro: 'We grouped our notes into an affinity map, by participant and then by theme:',
    label: 'Affinity map, zoomed into two themes',
    zoomHint: 'Open to see the whole board',
    alt: 'Two themes from the affinity map: initial prompt strategy and structure, and how research was used or not used in prompts',
    zoom: '/images/zoom/traceform-affinity.webp',
    themesLabel: 'Three themes stood out:',
    themes: [
      {
        title: 'Research went in raw',
        body: 'Participants pasted research straight into the chat, or sent it after a generic moodboard was built. No one turned it into design principles.',
        led: 'Insight cards that turn notes into themes before anything is designed',
      },
      {
        title: 'The AI filled the gaps',
        body: 'When the research was thin, the AI invented the rest: a stock restaurant name, gingham patterns and Pad Thai on the menu.',
        led: 'The Assumptions panel, which names what the AI would assume on its own',
      },
      {
        title: 'Corrections were about taste',
        body: 'Participants fixed what looked off to them, not what contradicted the research. Only one checked accessibility.',
        led: 'Decision records and an accessibility audit on every generated page',
      },
    ],
  },

  ideation: {
    title: 'Brainstorming',
    paragraphs: [
      'Each of us led a sprint: Amelia research, Chloe design, me implementation and Harry testing. We brainstormed features on our own first, then compared them:',
    ],
    people: [
      {
        title: 'Harry',
        body: 'Quote extraction, locked design principles, a “surprise me” reference button and a typical-AI baseline to compare against.',
      },
      {
        title: 'Chloe',
        body: 'Three kinds of users: those without a design system, those with one, and those following current trends.',
      },
      {
        title: 'Amelia',
        body: 'A reference library, an AI that challenges design choices, and a changelog with reasons.',
      },
      {
        title: 'Me',
        self: true,
        body: 'A Review page showing what research the AI used or ignored, why, and how common each pattern is in AI output.',
      },
    ],
    pagesIntro: 'We merged them into five pages:',
    pages: [
      {
        title: 'Research',
        body: 'Upload notes and transcripts, pull out quotes, and approve or decline each insight.',
      },
      {
        title: 'Reference',
        body: 'A library of references to borrow from, with a “surprise me” button.',
      },
      {
        title: 'Design System',
        body: 'Locked design principles and tokens, whether or not the designer already has a system.',
      },
      {
        title: 'Trending Designs',
        body: 'Current trends, for designers who want to follow them.',
      },
      {
        title: 'Review',
        body: 'The generated page, with what research the AI used or ignored and why, how common each pattern is in AI output, and a changelog with reasons.',
      },
    ],
    reviewers:
      'Our reviewers asked how this was different from Figma Make and Claude, and how it would fit into designers’ existing workflows. That led us to sketch three places it could live:',
    conceptsLabel: 'Three concepts',
    concepts: [
      {
        image: 'conceptA',
        zoom: '/images/zoom/traceform-concept-a.webp',
        title: 'A · Standalone platform',
        body: 'Full control of the flow and the cleanest setup for a study, but yet another tool.',
        alt: 'Concept A sketch: a standalone research screen with themes, insight cards and quotes',
      },
      {
        image: 'conceptB',
        zoom: '/images/zoom/traceform-concept-b.webp',
        title: 'B · Figma plugin',
        body: 'Lives where designers already work, but the 360px panel is cramped.',
        alt: 'Concept B sketch: a narrow Figma plugin panel showing how common a choice is in AI output',
      },
      {
        image: 'conceptC',
        zoom: '/images/zoom/traceform-concept-c.webp',
        title: 'C · Research rail',
        body: 'Flags claims beside any AI chat. Cheap to build, but hard to make reliable.',
        alt: 'Concept C sketch: a research rail beside an AI chat, flagging unsupported claims',
      },
    ],
    decision: [
      'We built the standalone platform, so every stage could pass its evidence to the next.',
    ],
  },

  iteration: {
    title: 'Feedback from the MVP studio',
    assumptionIntro: 'Going into the studio, we wrote down the assumption we were testing:',
    assumption:
      'Traceform gives designers more creative control, and designs that are based on their research and feel less AI-generated.',
    assumptionOutro:
      'We’d reconsider it if people felt they were making too many decisions, or if the design still looked generic. Classmates and course staff tried the working app, and the main feedback was that it was overwhelming:',
    changes: [
      {
        title: 'Too many buttons and panels',
        body: 'We cut FigJam import, sorting and the principles panel, renamed Reference to Inspiration, and folded the trending designs page into it.',
      },
      {
        title: 'Percentages were confusing',
        body: 'How common a choice is in AI output is now a bar instead of a bare number.',
      },
      {
        title: 'Not enough justification',
        body: 'Every token now states its reason, and every generated section has a decision record.',
      },
    ],
    mvp: {
      label: 'Before and after',
      intro: 'Both show the Review page for Mali’s Table, a sample restaurant project:',
      images: [
        {
          video: '/videos/traceform-mvp-before.mp4',
          label: 'MVP',
          caption:
            'One long panel per section: edit fields, composition options and bare percentages.',
          alt: 'The MVP Review page for a sample restaurant site, with a long side panel of edit fields, composition options and bare percentages',
        },
        {
          video: '/videos/traceform-mvp-after.mp4',
          label: 'After feedback',
          caption:
            'One decision record per section: what was decided, the evidence behind it, and how common the choice is.',
          alt: 'The updated Review page, with a decision record for the hero section listing the research, references and tokens it is based on',
        },
      ],
    },
    considerationsIntro: 'Other decisions we made while building:',
    considerations: [
      'Rewriting one section at a time, instead of generating several options for each part',
      'Editable themes and insight cards, instead of AI affinity mapping',
      'A live preview on the Design System page, since judging colors and fonts one at a time was hard',
      'Gemini’s free tier, so it cost nothing and each of us could use our own key, with retries for when it failed at busy times',
      'Showing the generated page as soon as it’s ready, with decision records filling in afterwards',
    ],
  },

  howItWorks: {
    title: 'How it works',
    paragraphs: [
      'Each page passes what it learned to the next, so every choice on the final page can point back to the research. The screens below use MealMap, the same sample project as the walkthrough.',
    ],
    diagram: {
      label: 'The Traceform flow',
      nodes: [
        { title: 'Research' },
        { title: 'Inspiration' },
        { title: 'Design System' },
        { title: 'Review' },
      ],
    },
    stages: [
      {
        label: 'Research',
        pair: [
          {
            image: 'research',
            ratio: 1.6,
            alt: 'MealMap research page with insight cards grouped by theme, each quote marked as found, and a list of assumptions with one rejected',
          },
          {
            image: 'zoomQuote',
            ratio: 0.996,
            title: 'Checking quotes',
            body: 'The AI invented 8 of the 15 quotes in our first sample project. Traceform now checks every quote against the uploads, and all 32 in our tests were found.',
            alt: 'Two insight cards under Inventory friction and pantry tracking, each marked “Quote found” with the file the quote came from',
          },
        ],
        description: [
          'Designers upload notes, transcripts or survey exports, and the AI groups them into themes and insight cards.',
        ],
      },
      {
        label: 'Inspiration',
        pair: [
          {
            image: 'inspiration',
            ratio: 2.09,
            alt: 'MealMap inspiration page with a borrowed reference and AI-suggested directions in Explore',
          },
          {
            image: 'zoomBorrow',
            ratio: 1.218,
            title: 'Select a part to borrow',
            body: 'Drag across a reference to mark one area, then say what to take from it.',
            alt: 'The Select a part to borrow dialog, with the Meal Preview heading of a reference outlined and a box asking what to borrow from it',
          },
        ],
        description: [
          'Instead of letting the AI pick a style, designers choose exactly what to borrow: a whole reference, or just the part they drag over. Only what they choose is passed on.',
        ],
      },
      {
        label: 'Design System',
        pair: [
          {
            image: 'system',
            ratio: 1.6,
            alt: 'MealMap design system tokens: ground, accent, signal and ink colour roles with their tonal steps, and the accent selected',
          },
          {
            image: 'zoomWhy',
            ratio: 0.829,
            title: 'Why this setting?',
            body: 'Where it came from, and how it compares with what AI tools usually pick. Here, a teal borrowed from a reference instead of the usual blue.',
            alt: 'The accent colour, teal #008080, marked distinct from AI output because AI tools usually pick #0066FF, with a note on why this setting was chosen',
          },
        ],
        description: [
          'Colors, type, spacing, imagery and components, drafted from the research and references, each with its tonal steps and contrast checks.',
        ],
      },
    ],
  },

  built: {
    title: 'What I built',
    paragraphs: [
      'I built the first working version: the four-stage flow and shared layout the team built their pages on, and a small Node server that keeps the API key out of the browser and handles every AI request. Once we split up the pages, I owned Review.',
    ],
    review: {
      label: 'Review page',
      description: [
        'The AI designs the page from the research, references and design system. Click any section to see what was decided, the evidence behind it, and how common the choice is in AI output. Designers can rewrite one section with a prompt, run an accessibility audit, and restore any earlier version from History.',
      ],
      pair: [
        {
          image: 'reviewDecision',
          ratio: 1.6,
          alt: 'MealMap Review page with the generated home page and the hero section’s decision record: the evidence it is based on and how common the choice is in AI output',
        },
        {
          image: 'zoomAudit',
          ratio: 1.029,
          title: 'Accessibility audit',
          body: 'An axe-core audit against WCAG 2.2, with why each issue matters and a fix Traceform can apply.',
          alt: 'An audit issue: some text is hard to read against its background, contrast 4.42 to 1 where 4.5 is needed, with Fix it for me and Show on page buttons',
        },
      ],
    },
    template: {
      label: 'Removing the fixed template',
      images: [
        {
          image: 'before',
          label: 'Before',
          alt: 'An earlier generated page that follows a fixed template',
        },
        {
          image: 'after',
          label: 'After',
          alt: 'The same project generated with custom sections based on the research',
        },
      ],
      description: [
        'At first the AI only filled text into one fixed template, to save API calls on Gemini’s free tier, especially while we were testing. But every project looked alike, which was the problem we set out to solve. Now Traceform sends Gemini a detailed prompt with the research, references and design system, and the AI writes the page itself, picking its sections from the research.',
      ],
    },
    details: {
      label: 'Under the hood',
      paragraphs: [
        'Unsafe code is stripped and off-system colors and fonts are swapped for tokens before the page renders in a sandbox. Tokens are CSS variables, so editing a color restyles the page without regenerating it, and each design saves a fingerprint of its inputs so Traceform can warn when the research or tokens change.',
      ],
    },
  },

  evaluation: {
    title: 'Testing against a conventional tool',
    paragraphs: [
      'In short: Traceform improved the process more than the final design.',
      'Harry and I each designed the same barbershop homepage twice, once in Traceform and once in a conventional AI design tool, from the same research pack. We spent 5–10 minutes on the research, 5–10 on a rough sketch, then built the page in each tool. Chloe and Amelia wrote the rubric without showing us, so we couldn’t design toward it: 14 statements rated 1 to 5, plus a contrast check.',
      'We built Traceform, so our ratings lean toward it, and with two testers this is a pilot, not proof. Its step-by-step process was also slower, and Harry hit bugs on the free model that cut his session short.',
    ],
    outputs: {
      label: 'What we made',
      groups: [
        {
          title: 'Traceform',
          images: [
            {
              image: 'evalTraceform1',
              alt: 'Barbershop homepage made with Traceform, with a bold condensed headline',
            },
            {
              image: 'evalTraceform2',
              alt: 'Barbershop homepage made with Traceform, with a serif headline and bilingual note',
            },
          ],
        },
        {
          title: 'Conventional tool',
          images: [
            {
              image: 'evalConventional1',
              alt: 'Barbershop homepage made with a conventional AI tool, showing wait time and a weekly schedule',
            },
            {
              image: 'evalConventional2',
              alt: 'Barbershop homepage made with a conventional AI tool, with a large wait-time card',
            },
          ],
        },
      ],
    },
    results: {
      label: 'Average scores out of 5, with one survey statement for each',
      legend: { a: 'Traceform', b: 'Conventional tool' },
      rows: [
        {
          name: 'User control',
          a: 3.57,
          b: 2.86,
          statement: {
            text: 'I could predict what the AI would do when I asked for a change.',
            a: 4.5,
            b: 2.0,
          },
        },
        {
          name: 'Research traceability',
          a: 4.38,
          b: 3.13,
          statement: {
            text: 'I could tell which decisions came from the research and which were the tool’s own assumptions.',
            a: 4.5,
            b: 3.5,
          },
          note: 'The biggest gap.',
        },
        {
          name: 'Design distinctiveness',
          a: 3.0,
          b: 2.67,
          statement: {
            text: 'This design looks like a typical AI-generated website.',
            a: 3.5,
            b: 4.0,
            reverse: true,
          },
          note: 'Generic AI patterns still appeared, so the reference library needs more range.',
        },
        {
          name: 'Accessibility',
          a: 4.5,
          b: 4.5,
          note: 'A tie: every line of text in both designs passed WCAG AA contrast.',
        },
      ],
    },
    voices: {
      label: 'From our notes',
      groups: [
        {
          title: 'Traceform',
          quotes: [
            {
              text: 'Prompting specific parts allowed me to make changes. Also, it changed only things belonging to that section.',
              who: 'Dhikshika',
              self: true,
            },
            {
              text: 'Research tab shows assumptions; Review page shows decisions and the evidence behind them.',
              who: 'Harry',
            },
          ],
        },
        {
          title: 'Conventional tool',
          quotes: [
            {
              text: 'Changes listed/described by the AI didn’t match what it actually changed.',
              who: 'Dhikshika',
              self: true,
            },
            {
              text: 'A hover feature showing which decisions are backed by evidence would make this more rigorous and easier to present.',
              who: 'Harry',
            },
          ],
        },
      ],
    },
  },

  reflection: {
    title: 'Final thoughts',
    paragraphs: [
      'So, does grounding AI design in your own research make it less generic? Only a little. Distinctiveness barely moved (3.0 vs 2.67), but traceability rose the most (4.38 vs 3.13). Grounding mostly made the design explainable: we could see and defend where each choice came from. Making it look less generic will take a wider range of references.',
      'Our first version tried to show everything, and the studio feedback made it clear that was too much. Giving people control isn’t about exposing everything, it’s about showing the right information at the right time.',
      'Vibe coding the whole platform meant there was no handoff between design and development. Ideas went straight into the product, where we could test them, and it pushed me to think about the AI, the backend and the interface as one design problem.',
      'Traceform is still in progress. It runs on Gemini’s free tier and was only tested within our group, so next we want to try stronger models and test with designers outside the team.',
    ],
    link: { label: 'View on GitHub', href: REPO },
  },
};
