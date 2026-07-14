export interface ProgramItem {
  title: string;
  badge: string;
  highlights: string[];
  vibe: string;
  audience: string;
}

export interface DimensionItem {
  num: number;
  title: string;
  outcomeTitle: string;
  outcomeDesc: string;
}

export interface Mentor {
  name: string;
  role: string;
  credential: string;
  experience: string;
  bio: string;
  avatarUrl?: string;
}

export interface RaipurCenter {
  name: string;
  campus: string;
}

export interface InquiryFormData {
  fullName: string;
  phone: string;
  program: string;
  mode: 'Online' | 'Offline';
  duration: string;
  preferredSlot: string;
  message: string;
}
