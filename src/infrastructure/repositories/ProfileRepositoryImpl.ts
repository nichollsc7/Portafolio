import { ProfileRepository } from '../../domain/repositories/ProfileRepository';
import { Profile, SocialLink, ContactInfo } from '../../domain/entities/Profile';

export class ProfileRepositoryImpl implements ProfileRepository {
  async getProfile(): Promise<Profile> {
    // En un caso real, esto vendría de una API o base de datos
    return {
      id: '1',
      name: 'Julian Nicolas Cardona',
      title: 'Desarrollador Full Stack Senior',
      description: 'Desarrollador Full Stack con más de 5 años de experiencia creando aplicaciones web y móviles modernas y escalables. Especializado en React, Angular, React Native y desarrollo backend con PHP/Laravel. Apasionado por las mejores prácticas de desarrollo, código limpio y experiencias de usuario excepcionales. Me destaco por mi capacidad de aprendizaje rápido y adaptación a nuevas tecnologías.',
      photoUrl: '/src/assets/images/common/picture-showme.jpg',
      email: 'juliannichollsc@gmail.com',
      location: 'Colombia',
      experience: 5,
      skills: ['React', 'Angular', 'Next.js', 'Ionic', 'JavaScript', 'Tailwind CSS', 'JQuery', 'PHP', 'Laravel', 'ASP.Net con C#', 'FastAPI con Python', 'SQL / MySQL', 'React Native', 'Android Studio', 'Xcode', 'Metro', 'GitHub', 'Bitbucket', 'Jira', 'Yarn', 'NPM', 'Jest', 'Zustand']
    };
  }

  async getSocialLinks(): Promise<SocialLink[]> {
    return [
      {
        id: '1',
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/julian-nicholls-cardona-a73881288/',
        icon: '💼',
        color: '#0077b5',
        type: 'linkedin'
      },
      {
        id: '2',
        name: 'GitHub',
        url: 'https://github.com/nichollsc7',
        icon: '🐙',
        color: '#333',
        type: 'github'
      },
      {
        id: '3',
        name: 'WhatsApp',
        url: 'https://wa.me/573054237099',
        icon: '📱',
        color: '#25d366',
        type: 'whatsapp'
      },
      {
        id: '4',
        name: 'Email',
        url: 'mailto:juliannichollsc@gmail.com',
        icon: '📧',
        color: '#ea4335',
        type: 'email'
      }
    ];
  }

  async getContactInfo(): Promise<ContactInfo> {
    const socialLinks = await this.getSocialLinks();
    
    return {
      email: 'juliannichollsc@gmail.com',
      phone: '+57 305 423 7099',
      location: 'Colombia',
      socialLinks
    };
  }

  async updateProfile(profile: Partial<Profile>): Promise<Profile> {
    const currentProfile = await this.getProfile();
    return { ...currentProfile, ...profile };
  }
} 