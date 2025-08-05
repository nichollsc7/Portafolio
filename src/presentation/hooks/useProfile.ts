import { useState, useEffect } from 'react';
import { Profile, SocialLink, ContactInfo } from '../../domain/entities/Profile';
import { ProfileServiceImpl } from '../../application/services/ProfileServiceImpl';
import { ProfileRepositoryImpl } from '../../infrastructure/repositories/ProfileRepositoryImpl';

const profileRepository = new ProfileRepositoryImpl();
const profileService = new ProfileServiceImpl(profileRepository);

export const useProfile = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfileData = async () => {
      try {
        setLoading(true);
        const [profileData, socialLinksData, contactInfoData] = await Promise.all([
          profileService.getProfile(),
          profileService.getSocialLinks(),
          profileService.getContactInfo()
        ]);

        setProfile(profileData);
        setSocialLinks(socialLinksData);
        setContactInfo(contactInfoData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar el perfil');
      } finally {
        setLoading(false);
      }
    };

    loadProfileData();
  }, []);

  const updateProfile = async (updates: Partial<Profile>) => {
    try {
      const updatedProfile = await profileService.updateProfile(updates);
      setProfile(updatedProfile);
      return updatedProfile;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar el perfil');
      throw err;
    }
  };

  return {
    profile,
    socialLinks,
    contactInfo,
    loading,
    error,
    updateProfile
  };
}; 