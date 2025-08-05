import React, { useState } from 'react';
import { useExperience } from '../hooks/useExperience';
import './ExperienceSection.css';

const ExperienceSection: React.FC = () => {
  const { experiences, categories, currentExperience, loading, error } = useExperience();
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredExperiences = selectedType === 'all' 
    ? experiences 
    : experiences.filter(exp => exp.type === selectedType);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long'
    });
  };

  const getDuration = (startDate: Date, endDate?: Date) => {
    const end = endDate || new Date();
    const diffTime = Math.abs(end.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    const years = Math.floor(months / 12);
    
    if (years > 0) {
      return `${years} año${years > 1 ? 's' : ''}${months % 12 > 0 ? ` ${months % 12} mes${months % 12 > 1 ? 'es' : ''}` : ''}`;
    }
    return `${months} mes${months > 1 ? 'es' : ''}`;
  };

  if (loading) {
    return <div className="loading">Cargando experiencias laborales...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <section id="experiencia" className="experience-section">
      <div className="container">
        <h2>Experiencia Laboral</h2>
        <p className="section-description">
          Mi trayectoria profesional incluye experiencia en diferentes roles y tecnologías. 
          Cada posición me ha permitido crecer y desarrollar nuevas habilidades.
        </p>

        {/* Experiencia actual destacada */}
        {currentExperience && (
          <div className="current-experience">
            <div className="current-badge">💼 Experiencia Actual</div>
            <div className="experience-card current">
              <div className="experience-header">
                <div className="company-info">
                  <h3 className="company-name">{currentExperience.company}</h3>
                  <p className="position">{currentExperience.position}</p>
                  <p className="location">{currentExperience.location}</p>
                </div>
                <div className="experience-dates">
                  <span className="date">
                    {formatDate(currentExperience.startDate)} - Presente
                  </span>
                  <span className="duration">
                    {getDuration(currentExperience.startDate)}
                  </span>
                </div>
              </div>
              
              <p className="experience-description">{currentExperience.description}</p>
              
              <div className="experience-technologies">
                <h4>Tecnologías:</h4>
                <div className="tech-tags">
                  {currentExperience.technologies.map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="experience-achievements">
                <h4>Logros Principales:</h4>
                <ul>
                  {currentExperience.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Filtros de tipo de experiencia */}
        <div className="experience-filters">
          <button
            className={`filter-btn ${selectedType === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedType('all')}
          >
            Todas
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedType === category.id ? 'active' : ''}`}
              onClick={() => setSelectedType(category.id)}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        {/* Lista de experiencias */}
        <div className="experiences-timeline">
          {filteredExperiences
            .filter(exp => !exp.current) // Excluir experiencia actual ya que se muestra arriba
            .map(experience => (
              <div key={experience.id} className="experience-card">
                <div className="experience-header">
                  <div className="company-info">
                    <h3 className="company-name">{experience.company}</h3>
                    <p className="position">{experience.position}</p>
                    <p className="location">{experience.location}</p>
                  </div>
                  <div className="experience-dates">
                    <span className="date">
                      {formatDate(experience.startDate)} - {experience.endDate ? formatDate(experience.endDate) : 'Presente'}
                    </span>
                    <span className="duration">
                      {getDuration(experience.startDate, experience.endDate)}
                    </span>
                  </div>
                </div>
                
                <p className="experience-description">{experience.description}</p>
                
                <div className="experience-technologies">
                  <h4>Tecnologías:</h4>
                  <div className="tech-tags">
                    {experience.technologies.map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="experience-achievements">
                  <h4>Logros Principales:</h4>
                  <ul>
                    {experience.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
        </div>

        {filteredExperiences.filter(exp => !exp.current).length === 0 && (
          <div className="no-experiences">
            <p>No hay experiencias en esta categoría.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection; 