export type ExperienceType = 'internship' | 'organization' | 'freelance';

export type EducationId = 'umc' | 'masp';

export type ExperienceId =
  | 'pertamina'
  | 'popsurvey'
  | 'myskill'
  | 'trusmi'
  | 'umc-lppm'
  | 'olimpiade-tik'
  | 'ukm-olahraga';

export interface EducationEntry {
  id: EducationId;
  institution: string;
  isCurrent?: boolean;
}

export interface ExperienceEntry {
  id: ExperienceId;
  type: ExperienceType;
  organization: string;
  isCurrent?: boolean;
  isRemote?: boolean;
  hasPeriod?: boolean;
  tags: string[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export const educationEntries: EducationEntry[] = [
  {
    id: 'umc',
    institution: 'Universitas Muhammadiyah Cirebon',
    isCurrent: true,
  },
  {
    id: 'masp',
    institution: 'MA Sunan Pandanaran',
  },
];

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'pertamina',
    type: 'internship',
    organization: 'PT Pertamina (Persero)',
    isCurrent: true,
    hasPeriod: true,
    tags: ['SOC Analyst', 'Cybersecurity', 'IT Security'],
  },
  {
    id: 'popsurvey',
    type: 'internship',
    organization: 'PopSurvey by Populix',
    isRemote: true,
    hasPeriod: true,
    tags: ['Campus Ambassador', 'Remote', 'Community'],
  },
  {
    id: 'myskill',
    type: 'internship',
    organization: 'MySkill',
    isRemote: true,
    hasPeriod: true,
    tags: ['Campus Ambassador', 'Remote', 'Outreach'],
  },
  {
    id: 'trusmi',
    type: 'internship',
    organization: 'Trusmi Group',
    hasPeriod: true,
    tags: ['IT Programming', 'Software Development'],
  },
  {
    id: 'umc-lppm',
    type: 'internship',
    organization: 'Universitas Muhammadiyah Cirebon (LPPM)',
    isCurrent: true,
    hasPeriod: true,
    tags: ['Frontend Developer', 'LPPM System', 'Web App'],
  },
  {
    id: 'olimpiade-tik',
    type: 'freelance',
    organization: 'Olimpiade TIK-Informatika Nasional',
    hasPeriod: true,
    tags: ['Judge', 'ICT & Informatics', 'National'],
  },
  {
    id: 'ukm-olahraga',
    type: 'organization',
    organization: 'UKM Olahraga — UMC',
    hasPeriod: false,
    tags: ['Leadership', 'Student Organization'],
  },
];

export const certificationEntries: CertificationEntry[] = [];
