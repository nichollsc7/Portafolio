import React, { useEffect, useState } from 'react';
import { useProfile } from '../hooks/useProfile';
import './SkillsSection.css';

const SkillsSection: React.FC = () => {
  const { profile, loading } = useProfile();
  const [animateSkills, setAnimateSkills] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateSkills(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <div className="loading">Cargando habilidades...</div>;
  }

  if (!profile) {
    return <div className="error">Error al cargar las habilidades</div>;
  }

  const skillCategories = [
    {
      name: 'Frontend',
      icon: '🎨',
      skills: ['React', 'Angular', 'Next.js', 'Ionic', 'JavaScript', 'Tailwind CSS', 'JQuery']
    },
    {
      name: 'Backend',
      icon: '⚙️',
      skills: ['PHP', 'Laravel', 'ASP.Net con C#', 'FastAPI con Python', 'SQL / MySQL']
    },
    {
      name: 'Mobile',
      icon: '📱',
      skills: ['React Native', 'Ionic', 'Android Studio', 'Xcode', 'Metro']
    },
    {
      name: 'Herramientas & DevOps',
      icon: '🛠️',
      skills: ['GitHub', 'Bitbucket', 'Jira', 'Yarn', 'NPM', 'Jest', 'Zustand']
    }
  ];

  const getSkillLevel = (skill: string) => {
    // Niveles basados en experiencia real
    const expertSkills = ['React', 'JavaScript', 'PHP', 'Laravel', 'React Native'];
    const advancedSkills = ['Angular', 'Ionic', 'GitHub', 'Yarn', 'NPM'];
    const intermediateSkills = ['Next.js', 'Tailwind CSS', 'ASP.Net con C#', 'Android Studio', 'Xcode'];
    
    if (expertSkills.includes(skill)) return 95;
    if (advancedSkills.includes(skill)) return 85;
    if (intermediateSkills.includes(skill)) return 75;
    return 70;
  };

  return (
    <section id="habilidades" className="skills-section">
      <div className="container">
        <h2>Mis Habilidades</h2>
        <p className="section-description">
          He desarrollado experiencia en diversas tecnologías y herramientas a lo largo de mi carrera profesional. 
          Cada tecnología representa años de práctica y proyectos exitosos.
        </p>

        <div className="skills-grid">
          {skillCategories.map(category => (
            <div key={category.name} className="skill-category">
              <h3 className="category-title">
                {category.icon} {category.name}
              </h3>
              <div className="skills-list">
                {category.skills.map(skill => (
                  <div key={skill} className="skill-item">
                    <span className="skill-name">{skill}</span>
                    <div className="skill-level">
                      <div className="skill-bar">
                        <div 
                          className="skill-progress" 
                          style={{ 
                            width: animateSkills ? `${getSkillLevel(skill)}%` : '0%',
                            transitionDelay: `${Math.random() * 0.5}s`
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="experience-info">
          <div className="experience-card">
            <div className="experience-number">{profile.experience}+</div>
            <div className="experience-label">Años de Experiencia</div>
          </div>
          
          <div className="experience-card">
            <div className="experience-number">{profile.skills.length}+</div>
            <div className="experience-label">Tecnologías Dominadas</div>
          </div>
          
          <div className="experience-card">
            <div className="experience-number">14+</div>
            <div className="experience-label">Proyectos Completados</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection; 