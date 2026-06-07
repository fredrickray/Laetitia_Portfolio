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
      'Helped shape an intelligent grading flow that combines OCR extraction, transformer-based grading, and explainable AI so decisions are clearer and more consistent.',
    outcome:
      'A system designed to improve grading efficiency, consistency, and transparency while reducing lecturer workload.',
    tools: ['Google Vision OCR', 'Transformer Models', 'Explainable AI', 'Python'],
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
      'A responsive recipe platform built during the Axia internship — focused on clear browsing, interactive features, and practical full-stack web skills.',
    problem:
      'Recipe discovery experiences often feel cluttered, making it harder for users to find and engage with content quickly.',
    role: 'Web Developer Intern · Axia Innovations & Technologies Hub',
    contribution:
      'Built and styled responsive pages, implemented interactive JavaScript features, and worked with database-backed server-side functionality.',
    outcome:
      'A practical product experience that strengthened frontend craft, backend basics, debugging, and teamwork.',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    highlights: [
      'Responsive page layouts and visual styling',
      'Interactive client-side features with JavaScript',
      'Database-connected flows with PHP and MySQL',
    ],
  },
  {
    id: 3,
    slug: 'car-marketplace',
    title: 'Car Buying & Selling Platform',
    category: 'Web',
    featured: true,
    summary:
      'A car marketplace experience developed during the Axia internship, applying both frontend and backend web development concepts.',
    problem:
      'Buying and selling cars online requires a clear browsing experience, trustworthy listing flows, and reliable data handling.',
    role: 'Web Developer Intern · Axia Innovations & Technologies Hub',
    contribution:
      'Participated in building responsive interfaces, interactive features, and server-side connections for a marketplace-style product.',
    outcome:
      'Hands-on experience shipping a multi-page web product with real frontend and backend collaboration.',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Fetch API'],
    highlights: [
      'Marketplace-oriented UI for browsing and listing',
      'Fetch API powered interactive behaviors',
      'End-to-end web development practice across the stack',
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const categories = ['All', 'AI', 'Web', 'Design'] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
