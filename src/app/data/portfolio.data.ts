/**
 * All the content of the portfolio lives in this file.
 * To add a new project (e.g. a backend or full-stack one later),
 * just add a new object to the `projects` array below.
 */

export type ProjectCategory = 'frontend' | 'backend' | 'fullstack';

export interface Project {
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  repo: string;
  live?: string;
  /** Optional custom image in /public (e.g. 'projects/cosmos.png'). If empty, a live screenshot is used. */
  image?: string;
  featured?: boolean;
}

export type TechGroup = 'Frontend' | 'Backend' | 'Tools';

export interface Technology {
  name: string;
  group: TechGroup;
  /** One short line shown when a visitor clicks the sculpture */
  note: string;
}

export interface ExperienceItem {
  period: string;
  title: string;
  place: string;
  description: string;
}

export const profile = {
  name: 'Kaltham',
  role: 'Full Stack Developer',
  location: 'Oman',
  apisIntegrated: 5,
  summary:
    'I build clean, responsive web applications with Angular and TypeScript, connect them to real APIs, ' +
    'and I am growing my backend skills with Java, Spring Boot and databases.',
  about: [
    'I am a developer from Oman who loves turning ideas into real, usable products — dashboards, planners, games and management tools.',
    'Most of my projects talk to real APIs (NASA, SpaceDevs, Open Trivia DB) and are deployed live, because I enjoy seeing people actually use what I build.',
    'Today I am strengthening the backend side — Java, OOP, Spring Boot and SQL — on my way to building complete full-stack products.',
  ],
  avatar: 'https://avatars.githubusercontent.com/u/216851361?v=4',
  github: 'https://github.com/kaltham11',
  // TODO: fill these in (leave empty '' to hide them)
  email: '',
  linkedin: '',
  cv: '', // e.g. 'Kaltham-CV.pdf' placed inside the /public folder
};

/** The technologies shown as sculptures in the "Hall of Forms" (room 03). */
export const technologies: Technology[] = [
  { name: 'Angular', group: 'Frontend', note: 'Component-based apps with routing, signals and standalone components.' },
  { name: 'TypeScript', group: 'Frontend', note: 'Typed, organised code — used in Angular apps and the Kanban board.' },
  { name: 'JavaScript', group: 'Frontend', note: 'ES6+, classes, async/await and DOM work across most of my projects.' },
  { name: 'HTML', group: 'Frontend', note: 'Semantic, accessible page structure.' },
  { name: 'CSS', group: 'Frontend', note: 'Responsive layouts with Flexbox, Grid, Tailwind CSS and Bootstrap.' },
  { name: 'REST APIs', group: 'Frontend', note: 'Fetching and displaying live data from NASA, SpaceDevs, Open Trivia DB and more.' },
  { name: 'Java', group: 'Backend', note: 'Object-oriented programming — e.g. a hospital management system.' },
  { name: 'Spring Boot', group: 'Backend', note: 'Building REST services on the backend (currently learning).' },
  { name: 'Firebase', group: 'Backend', note: 'Hosting, authentication and real-time data for web apps.' },
  { name: 'Git', group: 'Tools', note: 'Version control with Git & GitHub; projects deployed on Vercel.' },
];

/**
 * Room 05 – "The Timeline".
 * TODO: replace these with your real education / training / experience (add dates and organisations).
 */
export const experience: ExperienceItem[] = [
  {
    period: 'Training',
    title: 'Web Development Program',
    place: 'Frontend track',
    description: 'HTML, CSS, JavaScript, TypeScript and Angular through hands-on assignments such as The UX Review.',
  },
  {
    period: 'Training',
    title: 'Java & Object-Oriented Programming',
    place: 'Backend foundations',
    description: 'Built a console Hospital Management System applying inheritance, interfaces and service classes.',
  },
  {
    period: 'Course',
    title: 'Databases',
    place: 'Backend foundations',
    description: 'Database design, SQL queries and relationships.',
  },
  {
    period: 'Now',
    title: 'Independent projects',
    place: 'GitHub & Vercel',
    description: '9+ projects built and 8 deployed live — growing toward full-stack with Spring Boot.',
  },
];

export const projects: Project[] = [
  {
    title: 'COSMOS – Space Dashboard',
    description:
      'A space dashboard powered by 3 live APIs: NASA Astronomy Picture of the Day (with a date picker for past days), the next 10 rocket launches from SpaceDevs, and interactive planet profiles with a comparison table.',
    category: 'frontend',
    tags: ['JavaScript', 'Tailwind CSS', 'Fetch / Async', 'NASA API', 'SpaceDevs API'],
    repo: 'https://github.com/kaltham11/COSMOS---Space-Dashboard',
    live: 'https://cosmos-space-dashboard-beta.vercel.app',
    image: 'projects/cosmos.webp',
    featured: true,
  },
  {
    title: 'NutriPlan – Meal & Nutrition Tracker',
    description:
      'A nutrition & meal-planning app with 3 sections: search and filter recipes by category, look up packaged foods by name or barcode, and a daily food log that tracks calories and macros, saved in localStorage.',
    category: 'frontend',
    tags: ['JavaScript (ES6 Classes)', 'Tailwind CSS', 'REST API', 'localStorage', 'SweetAlert2'],
    repo: 'https://github.com/kaltham11/Nutriplan-web',
    live: 'https://nutriplan-web-nu.vercel.app',
    image: 'projects/nutriplan.webp',
    featured: true,
  },
  {
    title: 'Kanban – Task Manager',
    description:
      'A task board written in TypeScript with To Do, In Progress and Completed columns. Add, edit and delete tasks with priority and due date, with form validation and data that persists in localStorage.',
    category: 'frontend',
    tags: ['TypeScript', 'Tailwind CSS', 'localStorage', 'Form Validation'],
    repo: 'https://github.com/kaltham11/Kanban-Task-Manager',
    live: 'https://kanban-task-manager-blush.vercel.app',
    image: 'projects/kanban.webp',
    featured: true,
  },
  {
    title: 'Adasa – Photography Blog',
    description:
      'An Arabic (RTL) photography blog built with Angular: multiple pages with routing, a blog list, dynamic article pages by slug, reusable components and a custom 404 page.',
    category: 'frontend',
    tags: ['Angular', 'TypeScript', 'Angular Router', 'RTL'],
    repo: 'https://github.com/kaltham11/adasa_website',
    live: 'https://adasa-website.vercel.app',
    image: 'projects/adasa.webp',
  },
  {
    title: 'QuizMaster – Trivia Game',
    description:
      'A trivia game using the Open Trivia DB API: choose category, difficulty and number of questions, answer against a timer, and compete on a top-10 high-score board.',
    category: 'frontend',
    tags: ['JavaScript (OOP)', 'Open Trivia DB API', 'localStorage'],
    repo: 'https://github.com/kaltham11/Quiz-App-Design',
    live: 'https://quiz-app-design-eight.vercel.app',
    image: 'projects/quiz.webp',
  },
  {
    title: 'ContactHub – Contact Manager',
    description:
      'A full CRUD contact manager: add, edit, delete and search contacts, with regex input validation, groups, favorites and emergency lists, all saved in localStorage.',
    category: 'frontend',
    tags: ['JavaScript', 'Bootstrap', 'CRUD', 'Regex Validation', 'localStorage'],
    repo: 'https://github.com/kaltham11/Curd-Contacts',
    live: 'https://curd-contacts.vercel.app',
    image: 'projects/contacts.webp',
  },
  {
    title: "What's For Dinner – Recipe Generator",
    description:
      'A meal-inspiration page that shows a random recipe on each click, with tabs for ingredients, instructions, nutrition facts and chef tips.',
    category: 'frontend',
    tags: ['JavaScript', 'Bootstrap', 'DOM Manipulation'],
    repo: 'https://github.com/kaltham11/Dinner_website',
    live: 'https://dinner-website.vercel.app',
    image: 'projects/dinner.webp',
  },
  {
    title: 'The UX Review – Editorial Magazine',
    description:
      'A bold, brutalist-style blog/magazine landing page with trending posts, article cards and author sections, built pixel-by-pixel and fully responsive.',
    category: 'frontend',
    tags: ['HTML', 'CSS', 'Responsive Design'],
    repo: 'https://github.com/kaltham11/-Kaltham-Web-C48-Sat-Tue-4PM-Online---968-78499961-Assignment-4-The-UX-Review-',
    live: 'https://kaltham-web-c48-sat-tue-4-pm-online.vercel.app',
    image: 'projects/uxreview.webp',
  },
  {
    title: 'MediCore – Hospital Management System',
    description:
      'A console-based Java application to manage patients, doctors, nurses, departments, appointments and medical records, structured with inheritance, interfaces and service classes.',
    category: 'backend',
    tags: ['Java', 'OOP', 'Inheritance', 'Interfaces'],
    repo: 'https://github.com/kaltham11/TRA-OOP-project',
  },
];

export interface ProjectGroup {
  category: ProjectCategory;
  title: string;
  subtitle: string;
  items: Project[];
}

const byFeatured = (a: Project, b: Project) =>
  Number(!!b.featured) - Number(!!a.featured) || Number(!!b.live) - Number(!!a.live);

/** Projects grouped by type, in the order they appear on the page. Empty groups are hidden. */
export const projectGroups: ProjectGroup[] = (
  [
    { category: 'frontend', title: 'Frontend projects', subtitle: 'Interfaces, dashboards and apps built with Angular, TypeScript and JavaScript.' },
    { category: 'fullstack', title: 'Full-stack projects', subtitle: 'Complete apps with both a frontend and a backend.' },
    { category: 'backend', title: 'Backend projects', subtitle: 'Server-side logic, OOP and data – my growing backend skills with Java.' },
  ] as const
)
  .map((g) => ({ ...g, items: projects.filter((p) => p.category === g.category).sort(byFeatured) }))
  .filter((g) => g.items.length > 0);

/** All projects in page order (used by the 3D world to place each screenshot next to its card). */
export const orderedProjects: Project[] = projectGroups.flatMap((g) => g.items);
