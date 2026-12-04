import community from './images/community.webp';
import communityQuestion from './images/community-question.webp';
import recipeStart from './images/recipe-start.webp';
import recipeIngredients from './images/recipe-ingredients.webp';
import recipeWalkthrough from './images/recipe-walkthrough.webp';
import recipeNotes from './images/recipe-notes.webp';
import chatCommunity from './images/chat-community.webp';
import chatRecipes from './images/chat-recipes.webp';
import competitors from './images/competitors.webp';
import gameSketch1 from './images/game-sketch-1.webp';
import gameSketch2 from './images/game-sketch-2.webp';
import gameSketch3 from './images/game-sketch-3.webp';
import gameSketch4 from './images/game-sketch-4.webp';
import lofi1 from './images/lofi-1.webp';
import lofi2 from './images/lofi-2.webp';
import aiExploration from './images/ai-exploration.webp';
import hero from './images/hero.webp';
import secondCommunity from './images/second-community.webp';
import dsBefore from './images/ds-before.webp';
import sideChat1 from './images/side-chat-1.webp';
import sideChat2 from './images/side-chat-2.webp';
import sideChat3 from './images/side-chat-3.webp';
import sideChat4 from './images/side-chat-4.webp';

// Keyed by file name. Large boards also have a full-size copy in public/images/zoom
export const images = {
  community,
  'community-question': communityQuestion,
  'recipe-start': recipeStart,
  'recipe-ingredients': recipeIngredients,
  'recipe-walkthrough': recipeWalkthrough,
  'recipe-notes': recipeNotes,
  'chat-community': chatCommunity,
  'chat-recipes': chatRecipes,
  competitors,
  'game-sketch-1': gameSketch1,
  'game-sketch-2': gameSketch2,
  'game-sketch-3': gameSketch3,
  'game-sketch-4': gameSketch4,
  'lofi-1': lofi1,
  'lofi-2': lofi2,
  'ai-exploration': aiExploration,
  hero,
  'second-community': secondCommunity,
  'ds-before': dsBefore,
  'side-chat-1': sideChat1,
  'side-chat-2': sideChat2,
  'side-chat-3': sideChat3,
  'side-chat-4': sideChat4,
};

export const wandaMeta = {
  title: 'WANDA',
  subtitle: 'Web Application',
  overview: [
    'AskWANDA is a nutrition chatbot wrapped in a community. It helps parents and caregivers cook healthier, culturally rooted meals, using answers and recipes drawn from WANDA’s own content.',
    'I designed it over a semester for WANDA, a nonprofit, with one other designer. I led the Community and Recipe pages, and we designed the chatbot interactions together.',
  ],
  role: 'Product Designer',
  team: ['1 Product Manager', '1 Technical Lead', '4 Developers', '2 Designers'],
  timeline: ['1 Semester', 'August – December 2026'],
  skills: ['UI/UX Design', 'Interaction Design', 'Generative Concept Exploration', 'Figma'],
};

export const wandaCopy = {
  context: {
    title: 'The Problem',
    statement:
      'Families have deep food knowledge, but no trusted place that respects both their culture and their health.',
    paragraphs: [
      'WANDA is a nonprofit building a movement of women and girls of African descent as food heroes. Its content is strong but scattered across a website, YouTube, newsletters and events, so families can’t find guidance in one place and WANDA can’t track engagement.',
      'Generic nutrition advice also treats traditional foods as something to cut out. As our client put it, soul food isn’t inherently unhealthy; preparation is what matters. Families are stuck between advice that ignores their culture and recipes that ignore their allergies.',
      'Beyond the designs, I also took on the design engineering side and built the frontend.',
    ],
  },

  finalPrototype: {
    title: 'A Nutrition Chatbot and Community',
    paragraphs: [
      'AskWANDA answers food and nutrition questions and generates recipes from WANDA-approved content, shaped by each household’s profiles and pantry. A community of home cooks sits beside the chat, so the advice comes from people as well as the bot.',
    ],
    videos: [
      {
        title: 'Community → Question → Chat',
        src: '/videos/wanda-community.mp4',
        label: 'AskWANDA prototype: opening a community question and continuing it in the chat',
      },
      {
        title: 'Pantry → Chat → Recipe',
        src: '/videos/wanda-pantry.mp4',
        label: 'AskWANDA prototype: choosing pantry items, asking WANDA for a recipe and cooking it step by step',
      },
    ],
  },

  userResearch: {
    competitors: {
      title: 'Looking into our competitors',
      paragraphs: [
        'The project began as a nutrition game for kids (more on that pivot below), so we started by studying two learning games for kids.',
      ],
      label: 'Prodigy Math and ABCmouse',
      zoomHint: 'click to zoom',
      alt: 'Competitor analysis board comparing Prodigy Math and ABCmouse on sticky notes',
      zoom: '/images/zoom/wanda-competitors.webp',
      items: [
        {
          title: 'Prodigy Math',
          body: 'Quests give direction and rewards feel meaningful, but battles get repetitive and the game distracts from learning.',
        },
        {
          title: 'ABCmouse',
          body: 'A clear learning path, but overwhelming content, a paywall at the door and frustrating re-logins for kids.',
        },
        {
          title: 'What Both Get Right',
          body: 'Immediate feedback, visible progress, a guiding character and room to explore independently.',
        },
      ],
    },
    users: {
      title: 'Looking into our users',
      paragraphs: [
        'We interviewed two parents and caregivers, YaQutullah and Cynthia, along with our client, Franciel. As the client’s priorities shifted, we added chatbot questions midway, so the same sessions informed both directions.',
      ],
      insightsIntro: 'What we heard:',
      insights: [
        { title: 'Lived Experience', body: 'Traditional foods are never framed as inferior.' },
        {
          title: 'Community',
          body: '“Being in community means you’re not alone.” Users should feel supported, not judged.',
        },
        {
          title: 'Real Routines',
          body: '“6 PM, tired, 3 kids hungry.” Practical answers tied to the pantry beat abstract facts.',
        },
        {
          title: 'Trust',
          body: 'Reputable sources, no sales pitch, and restrictions treated as hard constraints.',
        },
        {
          title: 'Familiar Language',
          body: 'Speak plainly and close the loop: “Does this meet your needs?”',
        },
        {
          title: 'Visuals First',
          body: 'Visuals should carry more than text, and voice can be easier than typing.',
        },
      ],
    },
  },

  pivot: {
    title: 'Rethinking the idea',
    paragraphs: [
      'That game was WANDA’s World, with an adult chatbot tucked behind parental controls. I sketched it as a kitchen to explore, with the stove, fridge and pantry as hotspots, an unlockable pantry, ingredient lessons and a Customize WANDA screen.',
      'But the client kept steering our calls toward the chatbot, and our insights about it were far stronger than anything we had for the game. So we dropped the game and made the chatbot the product. Only the pantry, and the habit of designing around home routines, carried over.',
    ],
    sketches: [
      { image: 'game-sketch-1', alt: 'WANDA’s World sketch: the kitchen scene with an avatar and explorable hotspots' },
      { image: 'game-sketch-2', alt: 'WANDA’s World sketch: an ingredient lesson' },
      { image: 'game-sketch-3', alt: 'WANDA’s World sketch: the unlockable pantry shelf' },
      { image: 'game-sketch-4', alt: 'WANDA’s World sketch: the Customize WANDA screen' },
    ],
  },

  ideation: {
    title: 'Starting the designs',
    hmwIntro: 'We framed the new direction with a few questions. How might we…',
    hmws: [
      '…help families eat well while preserving their food traditions?',
      '…let members learn from each other without becoming a generic social feed?',
      '…make cooking instructions work for someone reading slowly or with their hands full?',
      '…keep the main chat central without chat clutter everywhere?',
    ],
    paragraphs: [
      'Starting from a familiar chat layout, I sketched a “Who are you cooking for today?” profile picker, a community page with a thread view, a recipe page that splits ingredients by what’s in your pantry, a saved-recipes grid, and a pantry that feeds into the chat.',
    ],
    sketches: [
      {
        image: 'lofi-1',
        label: 'Chat, profiles and community',
        zoomHint: 'click to zoom',
        alt: 'AskWANDA lo-fi sketches: chat home, profile picker, community page and thread view',
        zoom: '/images/zoom/wanda-lofi-1.webp',
      },
      {
        image: 'lofi-2',
        label: 'Pantry, saved recipes and recipe page',
        zoomHint: 'click to zoom',
        alt: 'AskWANDA lo-fi sketches: pantry with shopping list, saved recipes and recipe page',
        zoom: '/images/zoom/wanda-lofi-2.webp',
      },
    ],
  },

  midfi: {
    title: 'Experimenting with AI',
    paragraphs: [
      'My co-designer and I each took our own set of screens and generated variations with Figma Make and Claude Design. The board below shows variations of the community page, recipe pages, question threads and the ask-a-question modal.',
      'The results drifted. Side by side, our two sets of screens didn’t look like one product: one direction leaned editorial, with cream backgrounds, serif headings and large food photos, while another used a dark sidebar layout. The tools also kept breaking familiar patterns.',
      'What the tools were missing was explicit constraints.',
    ],
    board: {
      image: 'ai-exploration',
      label: 'AI-generated variations',
      alt: 'Board of AI-generated variations of the community page, recipe pages, question threads and ask-a-question modal in different visual styles',
    },
  },

  designSystem: {
    title: 'Building a design system',
    paragraphs: [
      'So we paused and built a design system before generating anything else. It set the colors, type, margins, padding, borders and main components both of us would design with.',
    ],
    colorGroups: [
      {
        title: 'Primary',
        use: 'Used for all key interactive components across the UI.',
        colors: [
          { hex: '#D15250', shade: '100' },
          { hex: '#8B3014', shade: '200' },
        ],
      },
      {
        title: 'Secondary',
        use: 'Used for less prominent components, info states, links and selection.',
        colors: [
          { hex: '#D4EDDF', shade: '50' },
          { hex: '#1D6E42', shade: '100' },
          { hex: '#E0ECFC', shade: '150' },
          { hex: '#306BAC', shade: '200' },
          { hex: '#FFF3D6', shade: '250' },
          { hex: '#7A4A00', shade: '300' },
          { hex: '#FCE6DD', shade: '350' },
          { hex: '#B3261E', shade: '400' },
        ],
      },
      {
        title: 'Neutral',
        use: 'Used for text and to support the secondary colors in backgrounds, separators and modals.',
        colors: [
          { hex: '#FFFFFF', shade: '50' },
          { hex: '#F5F2EF', shade: '100' },
          { hex: '#EAEAEA', shade: '125' },
          { hex: '#E3DDD6', shade: '150' },
          { hex: '#7B6B61', shade: '200' },
          { hex: '#30231B', shade: '300' },
          { hex: '#000000', shade: '400' },
        ],
      },
    ],
    foundationsIntro:
      'Type, corner radius and spacing were set as named styles and tokens, so both of us pulled from the same scale.',
    type: {
      title: 'Typography',
      font: 'Roboto',
      styles: [
        { name: 'Headline 1', weight: 300, weightName: 'Light', size: 96, tracking: -1.5 },
        { name: 'Headline 2', weight: 300, weightName: 'Light', size: 60, tracking: -0.5 },
        { name: 'Headline 3', weight: 400, weightName: 'Regular', size: 48, tracking: 0 },
        { name: 'Headline 4', weight: 400, weightName: 'Regular', size: 36, tracking: 0.25 },
        { name: 'Subtitle', weight: 400, weightName: 'Regular', size: 16, tracking: 0.15 },
        { name: 'Subtitle Strong', weight: 500, weightName: 'Medium', size: 14, tracking: 0.15 },
        { name: 'Body Base', weight: 400, weightName: 'Regular', size: 16, tracking: 0.5 },
        { name: 'Button', weight: 500, weightName: 'Medium', size: 14, tracking: 1.25 },
        { name: 'Caption', weight: 400, weightName: 'Regular', size: 12, tracking: 0.4 },
        { name: 'Pill', weight: 400, weightName: 'Regular', size: 10, tracking: 0.4 },
      ],
    },
    radius: {
      title: 'Border Radius',
      tokens: [
        { value: 4, use: 'Checkbox' },
        { value: 8, use: 'Button' },
        { value: 16, use: 'Card' },
        { value: 999, use: 'Pill' },
      ],
    },
    spacing: {
      title: 'Spacing',
      tokens: [
        { name: 'xxl', value: 48, use: 'Section dividers' },
        { name: 'xl', value: 24, use: 'Between content blocks' },
        { name: 'lg', value: 16, use: 'Card and button padding' },
        { name: 'md', value: 12, use: 'Fields and indicators' },
        { name: 'sm', value: 8, use: 'Tightly related items' },
        { name: 'xs', value: 4, use: 'Internal element gaps' },
      ],
    },
    outro: [
      'We also built custom components, like the side nav and recipe cards, so the AI could assemble pages almost by dragging and dropping pieces instead of drawing everything from scratch.',
      'With those constraints and components in place, we switched to Figma Agents. The next pass was consistent across both designers and needed far less cleanup.',
    ],
    comparison: [
      {
        image: 'ds-before',
        label: 'Before · Figma Make and Claude Design',
        alt: 'AI-generated community page before the design system: an editorial “Good food is better shared” header and large stacked photo cards',
      },
      {
        image: 'second-community',
        label: 'After · Figma Agents with our components',
        alt: 'Community page built by Figma Agents on the design system, with recipe cards and recent questions in the final layout',
      },
    ],
  },

  hifi: {
    title: 'Wrapping up the designs',
    paragraphs: [
      'From there, we refined the designs in weekly crits with our PM and other designers, and through client feedback on every call. My co-designer took the profiles and pantry; below are the pages I led, plus the chat we designed together.',
    ],
    subsections: [
      {
        label: 'Community Page',
        images: [
          { image: 'community', alt: 'Wanda’s Community: trending recipe cards above a list of recent questions with likes and replies' },
          { image: 'community-question', alt: 'A community question with a short WANDA-generated answer and an Ask WANDA button above the replies' },
        ],
        description: [
          'Trending recipes sit above a forum of recent questions that members can like, reply to and save. We considered a full social feed, but the caregivers we spoke to distrust anything that feels like it’s selling to them, so the community stays anchored to food.',
          'Each thread opens with a short WANDA answer, like Google’s AI Overviews, and an Ask WANDA button carries the question into the main chat.',
        ],
      },
      {
        label: 'Dropping the Side Chat',
        rowClass: 'cs-image-row--4',
        zoomable: false,
        textBeside: true,
        images: [
          { image: 'side-chat-1', label: 'Answer', alt: 'Chat sidebar answering a jollof rice question with a short dinner idea' },
          { image: 'side-chat-2', label: 'Confirmation', alt: 'Chat sidebar confirming the recipe question was sent, with a linked recipe card' },
          { image: 'side-chat-3', label: 'Photo + recipe', alt: 'Chat sidebar answering with a photo of smoky jollof rice, a recipe card and ingredients' },
          { image: 'side-chat-4', label: 'Checklist', alt: 'Chat sidebar turning the answer into a cooking checklist with an attached recipe PDF' },
        ],
        description: [
          'Early on, I explored a persistent chat sidebar, like popular AI tools, so WANDA was reachable from any screen. I tried a few ways for it to answer: confirming the question, replying with a photo and recipe card, and turning the answer into a cooking checklist.',
          'But a second chat competes with the main one, clutters every page and splits the history, and parents told us they already felt overwhelmed. Our client also wanted the main chat to be what people return to. So we cut it: threads get a short WANDA answer in place, and Ask WANDA carries the question into the main chat with its context.',
        ],
      },
      {
        label: 'Community Notes',
        image: 'recipe-notes',
        alt: 'Community Notes on the Adalu recipe, where members share how they cooked it and reply to each other',
        description: [
          'Every recipe has Community Notes, where members share what they changed or learned. The people we interviewed trust “others who ask similar questions,” and seeing other home cooks make the same dishes makes the advice feel trustworthy.',
        ],
      },
      {
        label: 'Recipe Walkthrough',
        rowClass: 'cs-image-row--3',
        images: [
          {
            image: 'recipe-start',
            label: '1. Start',
            alt: 'Recipe page for Adalu with roasted plantain: photo, origin, description, cook time and a Who are you cooking for picker',
          },
          {
            image: 'recipe-ingredients',
            label: '2. Ingredients',
            alt: 'Ingredients split into Needed and In pantry, with a serving scale and a note that Tobe is allergic to shellfish',
          },
          {
            image: 'recipe-walkthrough',
            label: '3. Step by step',
            alt: 'Step-by-step mode: a list of steps beside the current step, with a roasting timer, short instruction and step clip',
          },
        ],
        description: [
          'The recipe opens with its origin, time and description, then asks who you’re cooking for. Ingredients scale to the household and split into what’s already in your pantry and what you need to buy, since the parents we interviewed plan meals around what they already have. Selected profiles carry their restrictions, so an ingredient someone is allergic to gets flagged right on the list, and substitutions stay in the main chat, where restrictions are checked.',
          'At 6 PM after a long day, whoever is cooking needs the next step, not the whole page. The method works as a plain list or as a visual step-by-step mode, with one image, one short instruction and a timer per step, built for lower literacy and cooking with your hands full.',
        ],
      },
      {
        label: 'Chatbot Interactions',
        images: [
          { image: 'chat-community', alt: 'Chat continuing from a community post: the original question and community answer, followed by a follow-up question and WANDA’s reply' },
          { image: 'chat-recipes', alt: 'Chat recipe request: selected household profiles and three recipe cards with the ingredients each one needs' },
        ],
        description: [
          'A question can carry over from a community post, so WANDA answers with the thread already in view, and recipe requests start by asking who you’re cooking for before suggesting dishes built around the household and its pantry.',
        ],
      },
    ],
  },

  reflection: {
    title: 'Final Thoughts',
    paragraphs: [
      'I really enjoyed experimenting with AI tools on this project, moving from Figma Make and Claude Design to Figma Agents. But if I started again, I’d build the design system before generating anything. Our first AI screens looked like two different products because the tools had no constraints to follow. Once we had shared tokens and components, Figma Agents gave us consistent pages with far less cleanup. AI tools are only as consistent as what you give them.',
      'Building the frontend myself pulled me into design engineering, and it changed how I think about my designs once they become code.',
      'The other lesson was designing for trust. The caregivers we spoke to distrust anything that feels like it’s selling to them, and they trust other parents asking the same questions. That shaped most of AskWANDA: a forum anchored to food instead of a social feed, Community Notes on every recipe, answers drawn from WANDA’s own content, and allergies treated as hard constraints rather than suggestions.',
    ],
  },
};
