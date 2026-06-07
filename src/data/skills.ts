export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: 'Design',
    items: ['Figma', 'Wireframing', 'Mockups', 'Interactive Prototypes', 'Usability Testing'],
  },
  {
    label: 'Development',
    items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Fetch API'],
  },
  {
    label: 'Marketing & Content',
    items: [
      'Content Creation',
      'Social Media Management',
      'Digital Marketing',
      'Brand Storytelling',
      'Audience Growth',
      'Video Editing',
    ],
  },
  {
    label: 'Core Strengths',
    items: [
      'Written & Verbal Communication',
      'Team Collaboration',
      'Problem-Solving',
      'Community Building',
    ],
  },
];
