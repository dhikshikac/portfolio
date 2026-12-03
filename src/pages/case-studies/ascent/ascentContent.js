import hero from './images/hero.webp';
import whiteboard from './images/whiteboard.webp';

export const images = { hero, whiteboard };

export const ascentMeta = {
  title: 'Ascent Pharmaceuticals',
  subtitle: 'Desktop App · Internship',
  overview: [
    'Ascent Pharmaceuticals needed one place to keep track of who has which computer, what is set up at each desk, and which instruments sit in each lab. That came to 100+ employee-issued electronics, lab devices and other assets across every department.',
    'During my summer internship I built most of Ascent Inventory: a desktop app for macOS and Windows that a team signs into and shares, backed by a hosted API and database. It is in use at Ascent today.',
  ],
  role: 'Developer',
  team: ['1 Project Lead', '2 Developers'],
  timeline: ['3 Months', 'June – August 2026'],
  skills: ['Python', 'PyQt6', 'FastAPI', 'PostgreSQL', 'Firebase Auth', 'GitHub Actions'],
};

export const ascentCopy = {
  brief: {
    title: 'A quick brief',
    statement:
      'Build a shared inventory of employees, their equipment and lab instruments, organized by department.',
    paragraphs: [
      'Before this, Ascent kept track of its equipment by hand in a notebook. The requirements for replacing it were simple to say and broad to build. The database starts empty. Every department shows on the first screen, departments can have sub-departments, and selecting one lists everyone in it. Each person carries their employee ID, department, computer and monitor model, RAM, storage, OS version, webcam and desk phone, plus any extra notes. Records have to be editable later.',
    ],
  },

  research: {
    title: 'Mapping the organization',
    paragraphs: [
      'Before writing any code, we mapped how Ascent is actually organized on a whiteboard with the team. Eleven departments sit at the top level, from Quality Control and Quality Assurance to Packaging, Engineering, R&D, IT and Safety.',
      'Only Quality Control breaks down further: six labs, QC Management and the QC Lobby. Each lab holds its own mix of computers and instruments, and some computers belong to a person while others are shared across a lab. That map became the database.',
    ],
    alt: 'Whiteboard sketch of Ascent Pharmaceuticals’ departments, with Quality Control split into six labs, QC Management and QC Lobby',
  },

  decisions: {
    title: 'Backend decisions',
    intro: 'Most of the design work on this project lived in the backend: how the data is shaped, where it lives and who can change it.',
    model: {
      label: 'Data model',
      tables: [
        {
          title: 'Departments',
          link: 'Can sit inside another department',
          fields: ['name', 'parent'],
        },
        {
          title: 'Employees',
          link: 'Belongs to one department',
          fields: ['ID', 'name', 'department', 'notes'],
        },
        {
          title: 'Computers',
          link: 'Linked to a person, or shared in a department or lab',
          fields: ['type', 'name', 'processor', 'PC model', 'monitor', 'RAM', 'storage', 'OS', 'webcam', 'desk phone', 'notes'],
        },
        {
          title: 'Instruments',
          link: 'Belongs to one lab',
          fields: ['model', 'serial number', 'notes'],
        },
      ],
    },
    items: [
      {
        title: 'Computers as their own records',
        body: 'A computer could have been a few fields on an employee. Making it a separate record means a machine can be linked to a person, unlinked, or left shared in a lab, without losing its specs.',
      },
      {
        title: 'Sub-departments for everyone',
        body: 'Only QC needed sub-departments today, but hard-coding QC’s labs would break the first time another department reorganized. Any department can have sub-departments, and labs are their own option.',
      },
      {
        title: 'One shared database',
        body: 'A local database on each computer would drift out of sync. All reads and writes go through one hosted API and PostgreSQL database, while a local SQLite file kept development fast.',
      },
      {
        title: 'Sign-in with two roles',
        body: 'Most people only need to look things up, and few should be able to delete them. Firebase handles sign-in, and every account is either a viewer or an admin.',
      },
    ],
  },

  build: {
    title: 'How it works',
    paragraphs: [
      'Every computer runs the desktop app, and all reads and writes go through one hosted API, so an edit on one machine shows up for everyone the next time they load it.',
    ],
    diagram: {
      label: 'Architecture',
      nodes: [
        { title: 'Desktop app', body: 'PyQt6 · macOS and Windows' },
        { title: 'Hosted API', body: 'FastAPI on Render' },
        { title: 'Database', body: 'PostgreSQL on Neon' },
      ],
    },
    after: [
      'Sign-in runs through Firebase Authentication. Viewers can browse departments, employees and inventory, while admins can create, edit and delete records.',
    ],
  },

  interface: {
    title: 'Designing the interface',
    paragraphs: [
      'I also designed the interface. I kept it quiet and familiar: a grey sidebar of departments, a light table in the middle, and a single blue accent saved for actions, with red only for deleting. Every color lives in one theme file that feeds the app’s stylesheet, so the whole app can be restyled in one place.',
    ],
    palette: [
      { name: 'Background', hex: '#F9FAFB' },
      { name: 'Sidebar', hex: '#E5E7EB' },
      { name: 'Alternate row', hex: '#F3F4F6' },
      { name: 'Accent', hex: '#2563EB' },
      { name: 'Accent hover', hex: '#000080' },
      { name: 'Selected row', hex: '#7E9DDE' },
      { name: 'Text', hex: '#4B5563' },
      { name: 'Secondary text', hex: '#9CA3AF' },
      { name: 'Danger', hex: '#DC2626' },
    ],
    type: [
      { sample: 'Section label', spec: '11 · Semibold · Uppercase', className: 'asc-type--label' },
      { sample: 'Body and table text', spec: '13 · Regular', className: 'asc-type--body' },
      { sample: 'Button', spec: '13 · Semibold', className: 'asc-type--button' },
    ],
    columns: ['Type', 'ID', 'Name', 'Department', 'Notes'],
  },

  iteration: {
    title: 'Refining with the team',
    paragraphs: [
      'Once the core worked, we reviewed it with the team and kept a running list of refinements. Each round surfaced specific, workflow-driven requests from the people who would rely on it every day:',
    ],
    items: [
      'Company-wide employee sorting, so any record is a click away regardless of department',
      'Collapsible sub-department navigation that keeps a deep org structure scannable',
      'Expanded hardware profiles, adding processor and machine name to every computer',
      'Serial-number tracking for lab instruments, for audits and maintenance',
      'A live webcam count across the organization, powered by a dedicated query endpoint',
      'Horizontally scrolling department views that fit wide, data-dense tables',
    ],
  },

  flows: {
    title: 'User flows',
    intro: 'Three flows from the original requirements shaped the interface.',
    steps: [
      {
        title: 'Find an employee',
        body: 'Search by ID, name or department, or pick a department from the sidebar, then open a person to see their profile, computers and notes.',
      },
      {
        title: 'Add an employee',
        body: 'Admins enter an employee ID, the app checks it doesn’t already exist, then they fill in the details and save.',
      },
      {
        title: 'Edit or delete',
        body: 'Admins find the person, open their details, and update or remove the record. Everyone else sees the change.',
      },
    ],
  },

  closing: {
    title: 'Final thoughts',
    paragraphs: [
      'I really enjoyed working on a small team in a professional setting. With one project lead and two developers, I got to own real decisions, and I got used to explaining them to people who weren’t engineers.',
      'Most of what I learned came from the backend. I researched how to share one database across many desktops, compared hosting and sign-in options, and designed the data structure around how Ascent actually works rather than how I first assumed it did. Seeing the team use something I built every day was the best part.',
      'Ascent Inventory is in use at Ascent today. Because the inventory data is confidential, I can’t share screens or records here. Please reach out if you’d like to hear more about the project!',
    ],
  },
};
