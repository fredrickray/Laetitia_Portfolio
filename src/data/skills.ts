export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
  {
    label: 'Design',
    items: ['Figma', 'Wireframing & Prototyping', 'UI/UX Principles'],
  },
  {
    label: 'Marketing & Content',
    items: [
      'Content Creation',
      'Social Media Management',
      'Digital Marketing',
      'Brand Storytelling',
      'Video Editing',
      'Audience Growth & Community Building',
    ],
  },
  {
    label: 'Soft Skills',
    items: [
      'Written & Verbal Communication',
      'Team Collaboration',
      'Problem-Solving',
    ],
  },
];
