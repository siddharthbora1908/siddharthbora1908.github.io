export type NavSectionId = 'hero' | 'about' | 'projects' | 'trophies' | 'contact';

export type ProjectCategory =
  | 'All'
  | 'Featured'
  | 'Web Apps'
  | 'AI & Python'
  | '3D & Hardware';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All' | 'Featured'>;
  featured: boolean;
  year: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  accentColor: string;
  badgeText: string;
}

export interface SkillMetric {
  name: string;
  level: number;
  status: 'Core' | 'Learning Next' | 'Strength';
  note: string;
}

export interface AchievementItem {
  id: string;
  number: string;
  category: 'Football' | 'Leadership' | 'Certification' | 'Engineering';
  title: string;
  subtitle: string;
  detail: string;
  statLabel: string;
  statValue: string;
}

export interface SocialLinkItem {
  id: 'email' | 'github' | 'linkedin' | 'instagram';
  label: string;
  value: string;
  href?: string;
  status: 'active' | 'pending';
  helper: string;
}
