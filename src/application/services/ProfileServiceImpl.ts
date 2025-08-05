import { ProfileService } from '../ports/ProfileService';
import { ProfileRepository } from '../../domain/repositories/ProfileRepository';
import { Profile, SocialLink, ContactInfo } from '../../domain/entities/Profile';

export class ProfileServiceImpl implements ProfileService {
  constructor(private profileRepository: ProfileRepository) {}

  async getProfile(): Promise<Profile> {
    return this.profileRepository.getProfile();
  }

  async getSocialLinks(): Promise<SocialLink[]> {
    return this.profileRepository.getSocialLinks();
  }

  async getContactInfo(): Promise<ContactInfo> {
    return this.profileRepository.getContactInfo();
  }

  async updateProfile(profile: Partial<Profile>): Promise<Profile> {
    return this.profileRepository.updateProfile(profile);
  }
} 