export const profile = {
  name: 'Georgi Milenchev',
  role: 'UI Engineer, design systems and frontend',
  location: 'Plovdiv, Bulgaria',
  linkedin: 'https://linkedin.com/in/georgi-milenchev-a51740261',
  email: 'gmilenchev5@gmail.com',
  phone: '+359 88 275 1657',
  github: 'https://github.com/Milenchev',
  figma: "https://www.figma.com/design/33HFeI0CqR8Pk3zAcmbjes/GM's-Portfolio?node-id=0-1",
};

export const work = [
  {
    title: 'Atlas: a new design system, from proposal to production',
    summary:
      'The existing library was getting hard to extend. I proposed a standalone system, started it with a colleague and kept evolving it. It now runs in production in two products.',
    did: [
      'Built the foundation on Mantine: theme provider, tokens, brand colour mapping, light and dark modes',
      'Wrapped and built components with consistent APIs',
      'Publish releases and help bring components into products',
    ],
    stack: ['React', 'TypeScript', 'SCSS', 'Mantine', 'Storybook'],
    image: { src: 'https://raw.githubusercontent.com/Milenchev/portfolio/main/public/atlas.webp', alt: 'Atlas design system documentation: typography, base colours and error state guidelines', width: 1100, height: 553 },
  },
  {
    title: 'Pillar: looking after a library used by 7+ applications',
    summary:
      'About three months in, I took on significant ownership of the existing design system and kept it moving through a period of reduced capacity.',
    did: [
      'Converted class components to functional ones',
      'Improved component typings, Storybook docs and data table behaviour',
      'Reviewed and merged pull requests, kept Figma variables and code in step',
    ],
    stack: ['React', 'TypeScript', 'SCSS', 'Storybook', 'Figma'],
    image: { src: 'https://raw.githubusercontent.com/Milenchev/portfolio/main/public/pillar.webp', alt: 'Pillar design system documentation: input fields, button links and progress indicator guidelines', width: 1024, height: 665 },
  },
  {
    title: 'Moving new and legacy products to the new design',
    summary:
      'I work with the product engineers every day. Besides extending the system for their features, I go into new and legacy products myself and move screens to the new components and patterns.',
    did: [
      'Add the components, variants and fixes product features need',
      'Replace one-off legacy styles with shared components and tokens',
      'Contribute frontend implementation across product teams',
    ],
    stack: ['React', 'TypeScript', 'SCSS', 'Atlas', 'Pillar'],
  },
  {
    title: 'Client brands, from Figma to delivery',
    summary:
      'Airline clients need the same product in their own brand. I take change requests from design through to code, and have built a complete client theme from scratch in Figma.',
    did: [
      'Defined colour, type, shadow and radius tokens for a client theme',
      'Checked colour contrast against WCAG',
      'Implemented and delivered requested changes',
    ],
    stack: ['Figma variables', 'Design tokens', 'React', 'WCAG'],
  },
  {
    title: 'Documentation that AI tools can read',
    summary:
      'In progress: a structured layer describing components, tokens and usage rules, so designers, PMs and developers get consistent results when they build with AI.',
    did: [
      'Splitting guidance into components, tokens, and patterns and rules',
      'Keeping one source that both people and assistants use',
    ],
    stack: ['Markdown', 'Claude Code', 'Figma'],
  },
];

export const process = [
  ['Design', 'Explore the change in Figma with real states, not only the happy path.'],
  ['Tokenise', 'Name the decisions so a theme can change them without touching components.'],
  ['Build', 'Write the component in React and TypeScript with a small, predictable API.'],
  ['Check', 'Go through keyboard, focus and contrast by hand, then document it in Storybook.'],
  ['Ship', 'Sit with the product engineers, add what is missing and put it in the product.'],
];
