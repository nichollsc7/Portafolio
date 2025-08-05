import { Profile, SocialLink, ContactInfo } from '../entities/Profile';

export interface ProfileRepository {
  getProfile(): Promise<Profile>;
  getSocialLinks(): Promise<SocialLink[]>;
  getContactInfo(): Promise<ContactInfo>;
  updateProfile(profile: Partial<Profile>): Promise<Profile>;
} 