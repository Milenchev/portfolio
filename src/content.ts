const asset = (name: string) => `https://raw.githubusercontent.com/Milenchev/portfolio/main/public/${name}`;

export const profile = {
  name: 'Georgi Milenchev',
  initials: 'GM',
  role: 'UI Engineer, design systems and frontend',
  location: 'Plovdiv, Bulgaria',
  photo: asset('georgi.webp'),
  linkedin: 'https://www.linkedin.com/in/georgi-milenchev-a51740261/',
  email: 'gmilenchev5@gmail.com',
  phone: '+359 88 275 1657',
  github: 'https://github.com/Milenchev',
  figma: "https://www.figma.com/design/33HFeI0CqR8Pk3zAcmbjes/GM's-Portfolio?node-id=0-1",
};

export const stack = ['React', 'TypeScript', 'SCSS', 'Storybook', 'Mantine', 'Figma', 'Angular', 'Git'];

export const strengths = [
  {
    title: 'Design and code in one person',
    text: 'I adjust the design in Figma and ship it in React and TypeScript, so nothing gets lost in handoff.',
    visual: 'handoff',
  },
  {
    title: 'Tokens, not one-off values',
    text: 'Colour, type, spacing and radius live as tokens, so a new brand or dark mode is a theme, not a rewrite.',
    visual: 'tokens',
  },
  {
    title: 'Accessible by default',
    text: 'Every component is built to WCAG and tested by hand: keyboard, focus, contrast and screen readers.',
    visual: 'focus',
  },
  {
    title: 'Next to the product teams',
    text: 'I work with product engineers every day and move new and legacy screens onto the shared system.',
    visual: 'migrate',
  },
] as const;

export type Work = {
  title: string;
  summary: string;
  tags: string[];
  image?: { src: string; alt: string };
};

export const work: Work[] = [
  {
    title: 'Atlas design system',
    summary:
      'Proposed and built the foundation of a new standalone system on Mantine: theme provider, tokens, brand colour mapping and light and dark themes. In production in two products; I publish its releases.',
    tags: ['Initiator and owner', 'React · TypeScript · Mantine'],
    image: { src: asset('atlas.webp'), alt: 'Atlas design system documentation pages' },
  },
  {
    title: 'Pillar component library',
    summary:
      'Lead maintenance of the React library behind 7+ production applications: refactors, typings, Storybook docs and pull request reviews.',
    tags: ['Maintainer', 'React · SCSS · Storybook'],
    image: { src: asset('pillar.webp'), alt: 'Pillar design system documentation pages' },
  },
  {
    title: 'Legacy to new design',
    summary:
      'I go into new and legacy products and replace one-off styles with shared components and patterns, side by side with product engineers.',
    tags: ['Product engineering', 'React · TypeScript'],
  },
  {
    title: 'Airline client themes',
    summary:
      'Client change requests from Figma to production, including a complete brand theme built from scratch: colour tokens, typography, shadows and radii.',
    tags: ['End to end', 'Figma variables · Tokens · WCAG'],
  },
];

export const experience = [
  {
    company: 'PROS',
    role: 'UI Engineer, Design Systems',
    dates: 'Jul 2025 – Present',
    points: [
      'Started Atlas and lead the maintenance of Pillar',
      'Work daily with product engineers and migrate products to the new design',
      'Mentored a junior developer; take part in hiring',
    ],
  },
  {
    company: 'Axion Solutions',
    role: 'Front-end Developer',
    dates: 'Nov 2024 – Jul 2025',
    points: ['Web and mobile front-ends for enterprise ERP and CRM platforms'],
  },
  {
    company: 'Timag',
    role: 'Graphic Designer Intern',
    dates: 'Nov 2024',
    points: ['Banners, illustrations and typography for client brands'],
  },
];
