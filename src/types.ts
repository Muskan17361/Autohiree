export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Contract' | 'Part-time' | 'Freelance';
  description: string;
  tags: string[];
  postedAt: string;
}

export interface Talent {
  id: string;
  name: string;
  role: string;
  hourlyRate: string;
  rating: number;
  skills: string[];
  avatar: string;
  bio: string;
}

export type ViewMode = 'landing' | 'jobs' | 'talent' | 'dashboard' | 'post-job';
