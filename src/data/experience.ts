export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  tools: string[];
  bullets: string[];
  focus: 'development' | 'design';
};

export const experience: Experience[] = [
  {
    id: 'axia',
    role: 'Web Developer Intern',
    company: 'Axia Innovations & Technologies Hub',
    period: '01/2026 – Present',
    location: 'Abuja, Nigeria',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Fetch API'],
    focus: 'development',
    bullets: [
      'Built and styled responsive web pages with interactive features using JavaScript and the Fetch API.',
      'Connected applications to MySQL databases and handled server-side functionality with PHP.',
      'Contributed to projects including a recipe website and a car buying and selling platform.',
    ],
  },
  {
    id: 'cvspan',
    role: 'UI/UX Designer',
    company: 'CVSpan',
    period: '07/2025 – 09/2025',
    location: 'Jos, Nigeria',
    tools: ['Figma', 'Wireframing', 'Prototyping', 'Usability Testing'],
    focus: 'design',
    bullets: [
      'Designed interfaces and improved experiences for web and mobile applications in Figma.',
      'Created wireframes, mockups, and interactive prototypes using consistency, hierarchy, and simplicity.',
      'Participated in usability testing, gathered feedback, and refined designs through collaborative reviews.',
    ],
  },
  {
    id: 'nhub',
    role: 'UI/UX Design Intern',
    company: 'nHub Foundation',
    period: '04/2025 – 05/2025',
    location: 'Jos, Nigeria',
    tools: ['Figma', 'Wireframing', 'Mockups', 'Design Reviews'],
    focus: 'design',
    bullets: [
      'Designed user interfaces and strengthened user experiences for web and mobile applications.',
      'Produced wireframes, mockups, and prototypes while applying core UI/UX principles.',
      'Incorporated feedback from usability testing and completed practical design projects with peers.',
    ],
  },
];
