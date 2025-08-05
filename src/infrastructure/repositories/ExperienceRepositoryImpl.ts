import { ExperienceRepository } from '../../domain/repositories/ExperienceRepository';
import { Experience, ExperienceCategory } from '../../domain/entities/Experience';

export class ExperienceRepositoryImpl implements ExperienceRepository {
  async getExperiences(): Promise<Experience[]> {
    return [
      {
        id: '1',
        company: 'Home Power',
        position: 'Middle Senior Front End',
        description: 'Desarrollo de aplicaciones móviles multiplataforma utilizando React Native, implementando la lógica de negocio y construcción de vistas bajo una arquitectura limpia. Enfoque en la reutilización de componentes para mejorar la mantenibilidad del código y optimizar el rendimiento de la app.',
        startDate: new Date('2025-07-08'),
        current: true,
        technologies: ['React Native', 'Zustand', 'AsyncStorage', 'Material Design', 'Yarn', 'Metro', 'Expo', 'Angular', 'React'],
        achievements: [
          'Desarrollé aplicaciones móviles multiplataforma con React Native',
          'Implementé manejo del estado global con Zustand y persistencia con AsyncStorage',
          'Creé interfaces modernas y consistentes usando Material Design para Android e iOS',
          'Optimicé el rendimiento con reutilización de componentes',
          'Participé activamente en decisiones de arquitectura técnica',
          'Colaboré en proyectos internos con Angular y React'
        ],
        location: 'Colombia',
        type: 'full-time'
      },
      {
        id: '2',
        company: 'Smart Solutions',
        position: 'Desarrollador de software Web y Móvil',
        description: 'Diseñé y desarrollé aplicaciones web y móviles desde cero utilizando Angular, React e Ionic. Lideré migraciones de proyectos, gestioné publicaciones en tiendas y desarrollé servicios backend en PHP/Laravel. Participé en definición de requisitos con clientes y metodologías Scrum.',
        startDate: new Date('2023-12-01'),
        endDate: new Date('2025-06-18'),
        current: false,
        technologies: ['Angular', 'React', 'Ionic', 'PHP', 'Laravel', 'JavaScript', 'Tailwind CSS', 'Bitbucket', 'Geolocalización', 'APIs'],
        achievements: [
          'Desarrollé aplicaciones web y móviles desde cero con Angular, React e Ionic',
          'Implementé funcionalidades como geolocalización, trabajo offline y consumo de APIs',
          'Lideré migración de proyectos a nuevas versiones',
          'Gestioné publicación en tiendas Google Play y App Store',
          'Desarrollé servicios backend en PHP/Laravel',
          'Participé en definición de requisitos con clientes bajo metodologías Scrum'
        ],
        location: 'Colombia',
        type: 'full-time'
      },
      {
        id: '3',
        company: 'Linkcarga',
        position: 'Freelance - Desarrollador de software Web y Móvil',
        description: 'Migré funcionalidades de Angular Ionic a React Ionic, optimizando la arquitectura del código con buenas prácticas. Implementé vistas clave como Login, Registro y Perfil, e integré APIs de terceros para geolocalización con Capacitor.',
        startDate: new Date('2023-08-01'),
        endDate: new Date('2023-12-31'),
        current: false,
        technologies: ['Angular', 'React', 'Ionic', 'Capacitor', 'Fetch', 'HttpRequest', 'APIs', 'iOS', 'Android'],
        achievements: [
          'Migré funcionalidades de Angular Ionic a React Ionic',
          'Optimicé arquitectura del código con buenas prácticas',
          'Implementé vistas clave: Login, Registro y Perfil',
          'Integré APIs de terceros para geolocalización con Capacitor',
          'Aseguré compatibilidad y despliegue en iOS y Android',
          'Logré diseño limpio y reutilizable'
        ],
        location: 'Colombia',
        type: 'freelance'
      },
      {
        id: '4',
        company: 'Talent.co',
        position: 'Programador Junior',
        description: 'Desarrollé servicios de Web Scraping para extraer y monitorear datos, utilizando expresiones regulares con jQuery para procesar elementos HTML. Mantuve y mejoré código heredado, implementé solicitudes HTTP entre dominios.',
        startDate: new Date('2020-12-01'),
        endDate: new Date('2023-01-31'),
        current: false,
        technologies: ['jQuery', 'JavaScript', 'PHP', 'Web Scraping', 'Expresiones Regulares', 'HTTP', 'XML'],
        achievements: [
          'Desarrollé servicios de Web Scraping para extraer y monitorear datos',
          'Utilicé expresiones regulares con jQuery para procesar elementos HTML',
          'Mantuve y mejoré código heredado',
          'Implementé solicitudes HTTP entre dominios con JavaScript',
          'Creé soluciones en PHP para extraer información de documentos XML',
          'Aseguré eficiencia en el manejo de datos'
        ],
        location: 'Medellín, Colombia',
        type: 'full-time'
      },
      {
        id: '5',
        company: 'Pacifica Diseño',
        position: 'Desarrollador Frontend',
        description: 'Manejo de SQL para proyectos nuevos, modelado y creación de tablas y modelos ASP.NET. Desarrollé aplicaciones web con ASP.NET MVC y JavaScript, logrando mejor separación entre BackEnd y FrontEnd.',
        startDate: new Date('2020-01-01'),
        endDate: new Date('2020-07-31'),
        current: false,
        technologies: ['SQL Server', 'Entity Framework', 'C#', 'ASP.NET MVC', 'HTML5', 'jQuery', 'JavaScript'],
        achievements: [
          'Manejé SQL para proyectos nuevos con consultas, modelado y creación de tablas',
          'Desarrollé modelos ASP.NET con Entity Framework',
          'Atendí y resolví informes de errores de manera eficiente',
          'Realicé pruebas de concepto y evaluaciones tecnológicas',
          'Desarrollé aplicaciones web con ASP.NET MVC y JavaScript',
          'Logré mejor separación entre BackEnd y FrontEnd'
        ],
        location: 'Medellín, Colombia',
        type: 'full-time'
      },
      {
        id: '6',
        company: 'Proyecto 26',
        position: 'Programador Junior Móvil Angular React Android iOS',
        description: 'Realicé migraciones y actualizaciones de HTML, SCSS y librerías. Implementé código en React y Angular para aplicaciones iOS y Android, realicé pruebas manuales y mantuve código heredado aplicando buenas prácticas.',
        startDate: new Date('2018-01-01'),
        endDate: new Date('2018-12-31'),
        current: false,
        technologies: ['React', 'Angular', 'HTML', 'SCSS', 'iOS', 'Android', 'Git', 'JavaScript'],
        achievements: [
          'Realicé migraciones y actualizaciones de HTML, SCSS y librerías',
          'Implementé código en React y Angular para aplicaciones iOS y Android',
          'Realicé estimaciones y toma de requerimientos para nuevos desarrollos',
          'Realicé pruebas manuales y mantuve código heredado',
          'Apliqué buenas prácticas de programación',
          'Gestioné control de versiones utilizando Git'
        ],
        location: 'Medellín, Colombia',
        type: 'full-time'
      }
    ];
  }

  async getCurrentExperience(): Promise<Experience | null> {
    const experiences = await this.getExperiences();
    return experiences.find(exp => exp.current) || null;
  }

  async getExperiencesByType(type: string): Promise<Experience[]> {
    const experiences = await this.getExperiences();
    return experiences.filter(exp => exp.type === type);
  }

  async getExperienceById(id: string): Promise<Experience | null> {
    const experiences = await this.getExperiences();
    return experiences.find(exp => exp.id === id) || null;
  }

  async getExperienceCategories(): Promise<ExperienceCategory[]> {
    return [
      {
        id: 'full-time',
        name: 'Tiempo Completo',
        description: 'Experiencias laborales a tiempo completo',
        icon: '💼'
      },
      {
        id: 'freelance',
        name: 'Freelance',
        description: 'Proyectos independientes y consultoría',
        icon: '🚀'
      }
    ];
  }
} 