import { Job, Talent } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Engineer (React)',
    company: 'TechFlow',
    location: 'Remote',
    salary: '$120k - $160k',
    type: 'Full-time',
    description: 'We are looking for a React expert to lead our component library initiative.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    postedAt: '2h ago'
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'CreativeCo',
    location: 'New York, NY',
    salary: '$90k - $130k',
    type: 'Contract',
    description: 'Join our design team to craft beautiful user experiences for mobile apps.',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    postedAt: '5h ago'
  },
  {
    id: '3',
    title: 'Backend Developer (Node.js)',
    company: 'DataScale',
    location: 'Remote',
    salary: '$100k - $150k',
    type: 'Full-time',
    description: 'Help us scale our real-time data processing backend using Node.js and Redis.',
    tags: ['Node.js', 'PostgreSQL', 'Redis'],
    postedAt: '1d ago'
  }
];

export const MOCK_TALENT: Talent[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Full Stack Developer',
    hourlyRate: '$85/hr',
    rating: 4.9,
    skills: ['React', 'Node.js', 'AWS'],
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'Ex-Google engineer specializing in scalable web applications.'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'UI Designer',
    hourlyRate: '$70/hr',
    rating: 4.8,
    skills: ['Figma', 'Branding', 'Webflow'],
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    bio: 'Creative designer focused on minimalist and conversion-driven designs.'
  }
];
