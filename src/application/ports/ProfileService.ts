import { Profile, SocialLink, ContactInfo } from '../../domain/entities/Profile';

export interface ProfileService {
  getProfile(): Promise<Profile>;
  getSocialLinks(): Promise<SocialLink[]>;
  getContactInfo(): Promise<ContactInfo>;
  updateProfile(profile: Partial<Profile>): Promise<Profile>;
} 