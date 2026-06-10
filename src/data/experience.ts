export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  tools: string[];
  bullets: string[];
  focus: 'development' | 'design' | 'marketing';
};

export const experience: Experience[] = [
  {
    id: 'nextar',
    role: 'Marketing & Public Relations',
    company: 'NEXTAR Quantum Systems',
    period: '01/2026 – Present',
    location: 'Abuja, Nigeria',
    tools: ['Scriptwriting', 'Video', 'Content Strategy', 'Brand Storytelling'],
    focus: 'marketing',
    bullets: [
      'Created and presented a short-form promotional video to increase awareness of NEXTAR internship and talent development programs.',
      'Developed an engaging script with a strong opening hook, highlighting hands-on learning, mentorship, and tech pathways including AI, Software Engineering, Cybersecurity, Data Analysis, Product Design, and Digital Marketing.',
      'Strengthened scriptwriting, content strategy, on-camera presentation, and promotional storytelling for students, graduates, SIWES interns, and young tech enthusiasts.',
    ],
  },
  {
    id: 'axia',
    role: 'Web Developer Intern',
    company: 'Axia Innovations & Technologies Hub',
    period: '07/2025 – 09/2025',
    location: 'Jos, Nigeria',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Fetch API'],
    focus: 'development',
    bullets: [
      'Built responsive, dynamic web applications using HTML, CSS, JavaScript, PHP, and MySQL.',
      'Implemented interactive front-end features with JavaScript and the Fetch API, and handled server-side functionality with PHP.',
      'Connected applications to MySQL databases across two full-stack web projects, strengthening debugging and problem-solving skills.',
    ],
  },
  {
    id: 'cvspan',
    role: 'UI/UX Designer',
    company: 'CVSpan',
    period: '04/2025 – 05/2025',
    location: 'Jos, Nigeria',
    tools: ['Figma', 'Wireframing', 'Prototyping', 'Usability Testing'],
    focus: 'design',
    bullets: [
      'Designed wireframes, mockups, and interactive prototypes in Figma for web and mobile applications.',
      'Applied core UI/UX principles — consistency, hierarchy, alignment, and simplicity — across design projects.',
      'Conducted usability testing and incorporated user feedback to refine designs, collaborating with fellow interns during design reviews.',
    ],
  },
  {
    id: 'nhub',
    role: 'UI/UX Design Intern',
    company: 'nHub Foundation',
    period: '07/2024 – 09/2024',
    location: 'Jos, Nigeria',
    tools: ['Figma', 'Wireframing', 'Mockups', 'Design Reviews'],
    focus: 'design',
    bullets: [
      'Designed wireframes, mockups, and interactive prototypes in Figma, applying core UI/UX design principles.',
      'Participated in usability testing and revised designs based on user feedback.',
      'Collaborated with fellow interns during design reviews to refine practical design projects.',
    ],
  },
];
