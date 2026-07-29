export type ProjectCategory = 'AI' | 'Web' | 'Design';

export type Project = {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  summary: string;
  problem: string;
  role: string;
  contribution: string;
  outcome: string;
  tools: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    id: 1,
    slug: 'gradeai',
    title: 'GradeAI',
    category: 'AI',
    featured: true,
    summary:
      'An intelligent grading system that extracts text from scanned exam scripts and grades subjective answers with explainable AI.',
    problem:
      'Lecturers spend significant time grading subjective answers inconsistently, with limited transparency into how decisions are made.',
    role: 'Project contributor · Computer Science academic project',
    contribution:
      'Built an intelligent grading flow that combines Google Vision OCR, transformer-based grading, and Explainable AI so decisions are clearer and more consistent.',
    outcome:
      'A system designed to improve grading efficiency, consistency, and transparency while reducing lecturer workload.',
    tools: ['Google Vision OCR', 'Transformer Models', 'Explainable AI'],
    highlights: [
      'Automatic text extraction from scanned exam scripts',
      'AI-assisted grading for subjective answers',
      'Explainable feedback that clarifies grading decisions',
    ],
  },
  {
    id: 2,
    slug: 'recipe-website',
    title: 'Recipe Website',
    category: 'Web',
    featured: true,
    summary:
      'A recipe website built with HTML, CSS, JavaScript, PHP, and MySQL — including interactive front-end features and database-backed server-side flows.',
    problem:
      'Recipe discovery experiences often feel cluttered, making it harder for users to find and engage with content quickly.',
    role: 'Web Developer Intern · Axia Innovations & Technologies Hub',
    contribution:
      'Built the recipe website end to end with interactive Fetch API features, PHP server-side functionality, and MySQL database connectivity.',
    outcome:
      'A practical full-stack product that strengthened frontend craft, backend basics, debugging, and problem-solving.',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Fetch API'],
    highlights: [
      'Interactive front-end features via the Fetch API',
      'PHP-based server-side functionality',
      'MySQL database connectivity',
    ],
  },
  {
    id: 3,
    slug: 'car-marketplace',
    title: 'Car Buying & Selling Platform',
    category: 'Web',
    featured: true,
    summary:
      'A car buying and selling platform applying both front-end and back-end development concepts, including Fetch API integration and database connectivity.',
    problem:
      'Buying and selling cars online requires a clear browsing experience, trustworthy listing flows, and reliable data handling.',
    role: 'Web Developer Intern · Axia Innovations & Technologies Hub',
    contribution:
      'Built a marketplace-style platform using HTML, CSS, JavaScript, PHP, and MySQL with Fetch API integration and database connectivity.',
    outcome:
      'Hands-on experience shipping a multi-page web product with real frontend and backend collaboration.',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Fetch API'],
    highlights: [
      'Marketplace-oriented UI for browsing and listing',
      'Fetch API integration for interactive behaviors',
      'End-to-end web development across the stack',
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const categories = ['All', 'AI', 'Web', 'Design'] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
