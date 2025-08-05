import { ProjectRepository } from '../../domain/repositories/ProjectRepository';
import { Project, ProjectCategory } from '../../domain/entities/Project';

export class ProjectRepositoryImpl implements ProjectRepository {
  async getProjects(): Promise<Project[]> {
    return [
      {
        id: '1',
        title: 'HomePower',
        description: 'Desarrollo de vistas responsivas utilizando Material Design. Implementación de arquitectura hexagonal con separación clara entre lógica, infraestructura y funcionalidades. Manejo de estado global con Zustand y almacenamiento persistente con AsyncStorage. Integración de mapas en tiempo real con Google Maps y Google Directions para seguimiento de usuarios.',
        imageUrl: '/projects/homepower.jpg',
        technologies: ['React Native', 'Zustand', 'GitHub', 'AsyncStorage', 'Xcode', 'Android Studio'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: true,
        category: 'mobile',
        createdAt: new Date('2024-12-01')
      },
      {
        id: '2',
        title: 'Ecopark Móvil',
        description: 'Aplicación híbrida para la gestión de servicios, integración de pasarela de pagos con ePayco, manejo de información blanda y control de estados con Redux. Desarrollada en React con Ionic y desplegada en App Store y Play Store.',
        imageUrl: '/projects/ecopark.jpg',
        technologies: ['React', 'Ionic', 'ContextAPI', 'Redux', 'Xcode', 'Android Studio'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: true,
        category: 'mobile',
        createdAt: new Date('2024-11-15')
      },
      {
        id: '3',
        title: 'Ecoalianza Móvil',
        description: 'Plataforma móvil para gestión de microrutas de recicladores. Seguimiento en tiempo real mediante @capacitor-community/background-geolocation y almacenamiento offline con SQLite. Comunicación con backend vía NgRx y ContextAPI. Funcionalidades de mensajería con el administrador, envío de fotos, audios y visualización de rutas en formato KML.',
        imageUrl: '/projects/ecoalianza-mobile.jpg',
        technologies: ['React', 'Ionic', 'NgRx', 'SQLite', 'ContextAPI'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: true,
        category: 'mobile',
        createdAt: new Date('2024-10-20')
      },
      {
        id: '4',
        title: 'Ecoalianza Admin',
        description: 'Plataforma administrativa para control total del sistema de recicladores. Gestión de rutas, usuarios, sesiones, autenticación, mensajería, y más. Uso de middleware para paginación y autenticación, manejo de observables y componentes.',
        imageUrl: '/projects/ecoalianza-admin.jpg',
        technologies: ['Laravel', 'PHP 7.4.3', 'MySQL'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: true,
        category: 'backend',
        createdAt: new Date('2024-09-15')
      },
      {
        id: '5',
        title: 'Ecoalianza Usuarios',
        description: 'Plataforma de interacción entre usuarios y recicladores. Visualización de recicladores por zona, sistema de calificación, consumo de servicios backend, y mensajería entre actores.',
        imageUrl: '/projects/ecoalianza-users.jpg',
        technologies: ['PHP', 'Laravel', 'Angular'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'fullstack',
        createdAt: new Date('2024-08-10')
      },
      {
        id: '6',
        title: 'Kivval E-commerce (Bubble.io)',
        description: 'Desarrollo y mantenimiento de funcionalidades dentro del e-commerce Kivval en Bubble. Integración con APIs externas para mejorar SEO. Gestión de base de datos y adaptación a las limitaciones de la plataforma.',
        imageUrl: '/projects/kivval-bubble.jpg',
        technologies: ['JavaScript', 'Bubble.io'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'web',
        createdAt: new Date('2024-07-20')
      },
      {
        id: '7',
        title: 'Kivval Full Code Responsive',
        description: 'Desarrollo web full responsive siguiendo diseños en Figma. Implementación de componentes UI, validación de comportamiento en diferentes dispositivos y enfoque en experiencia de usuario (UX).',
        imageUrl: '/projects/kivval-responsive.jpg',
        technologies: ['NestJS', 'TailwindCSS', 'React'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'web',
        createdAt: new Date('2024-06-15')
      },
      {
        id: '8',
        title: 'Enturnate Móvil',
        description: 'Migración de una app en Ionic 1 a React. Implementación de seguimiento en segundo plano para asignación de trabajos a transportistas. Desarrollo de nuevos servicios con FastAPI y mantenimiento de código legado.',
        imageUrl: '/projects/enturnate.jpg',
        technologies: ['React', 'ContextAPI', 'NgRx', 'FastAPI', 'Xcode', 'Android Studio'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'mobile',
        createdAt: new Date('2024-05-10')
      },
      {
        id: '9',
        title: 'Integración MercadoPago',
        description: 'Implementación de pasarela de pagos MercadoPago en ambientes híbridos. Integración orientada al manejo de cobros, suscripciones y facturación.',
        imageUrl: '/projects/mercadopago.jpg',
        technologies: ['Angular', 'Ionic'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'mobile',
        createdAt: new Date('2024-04-05')
      },
      {
        id: '10',
        title: 'Veterinaria Admin Web',
        description: 'Desarrollo de plataforma web responsiva para gestión de citas, pacientes y administración veterinaria. Conexión backend con Laravel, manejo de formularios, componentes reactivos y control de estados.',
        imageUrl: '/projects/veterinaria.jpg',
        technologies: ['Angular', 'Laravel', 'PHP 7.4.3'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'fullstack',
        createdAt: new Date('2024-03-01')
      },
      {
        id: '11',
        title: 'Workers Music',
        description: 'Aplicación móvil para gestión de eventos musicales. Perfiles de usuarios y músicos, creación de álbumes, filtros, categorías, vistas personalizadas y control de eventos. Backend: Servicios desarrollados en PHP conectados a base de datos MySQL.',
        imageUrl: '/projects/workers-music.jpg',
        technologies: ['React Native', 'ContextAPI', 'Laravel', 'PHP', 'MySQL', 'Xcode', 'Android Studio'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'fullstack',
        createdAt: new Date('2024-02-15')
      },
      {
        id: '12',
        title: 'Solusena Móvil',
        description: 'Migración completa de aplicación móvil, garantizando compatibilidad y mantenimiento multiplataforma.',
        imageUrl: '/projects/solusena.jpg',
        technologies: ['React Native', 'ContextAPI', 'Laravel', 'PHP', 'Xcode', 'Android Studio'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'mobile',
        createdAt: new Date('2024-01-10')
      },
      {
        id: '13',
        title: 'Planeador Activamente Móvil',
        description: 'Desarrollo y migración de servicios educativos. Maquetación de vistas responsivas para la gestión de clases, temas y recursos didácticos en un sistema de planeación académica.',
        imageUrl: '/projects/planeador.jpg',
        technologies: ['Angular', 'React', 'Ionic', 'ContextAPI', 'Xcode', 'Android Studio'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'mobile',
        createdAt: new Date('2023-12-01')
      },
      {
        id: '14',
        title: 'Single Page Application',
        description: 'Sitio web informativo, responsivo y de carga rápida. Implementación de formulario de contacto con envío de mensajes directo al correo del cliente mediante PHP.',
        imageUrl: '/projects/spa.jpg',
        technologies: ['PHP', 'Angular'],
        githubUrl: undefined,
        liveUrl: undefined,
        featured: false,
        category: 'web',
        createdAt: new Date('2023-11-15')
      }
    ];
  }

  async getFeaturedProjects(): Promise<Project[]> {
    const projects = await this.getProjects();
    return projects.filter(project => project.featured);
  }

  async getProjectsByCategory(category: string): Promise<Project[]> {
    const projects = await this.getProjects();
    return projects.filter(project => project.category === category);
  }

  async getProjectById(id: string): Promise<Project | null> {
    const projects = await this.getProjects();
    return projects.find(project => project.id === id) || null;
  }

  async getProjectCategories(): Promise<ProjectCategory[]> {
    return [
      {
        id: 'web',
        name: 'Desarrollo Web',
        description: 'Aplicaciones web modernas y responsivas',
        icon: '🌐'
      },
      {
        id: 'mobile',
        name: 'Desarrollo Móvil',
        description: 'Aplicaciones móviles nativas y híbridas',
        icon: '📱'
      },
      {
        id: 'backend',
        name: 'Backend',
        description: 'APIs y servicios del lado del servidor',
        icon: '⚙️'
      },
      {
        id: 'fullstack',
        name: 'Full Stack',
        description: 'Soluciones completas frontend y backend',
        icon: '🔄'
      }
    ];
  }
} 