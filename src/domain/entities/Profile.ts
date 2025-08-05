export interface Profile {
  id: string;
  name: string;
  title: string;
  description: string;
  photoUrl: string;
  email: string;
  location: string;
  experience: number;
  skills: string[];
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
  color: string;
  type: 'linkedin' | 'github' | 'whatsapp' | 'email' | 'other';
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  socialLinks: SocialLink[];
} 