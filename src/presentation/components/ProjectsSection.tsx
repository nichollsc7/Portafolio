import React, { useState, useEffect } from 'react';
import { Project, ProjectCategory } from '../../domain/entities/Project';
import { ProjectServiceImpl } from '../../application/services/ProjectServiceImpl';
import { ProjectRepositoryImpl } from '../../infrastructure/repositories/ProjectRepositoryImpl';
import './ProjectsSection.css';

const projectRepository = new ProjectRepositoryImpl();
const projectService = new ProjectServiceImpl(projectRepository);

const ProjectsSection: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [projectsData, categoriesData] = await Promise.all([
          projectService.getProjects(),
          projectService.getProjectCategories()
        ]);
        setProjects(projectsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error loading projects:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleGitHubClick = (url: string) => {
    window.open(url, '_blank');
  };

  if (loading) {
    return <div className="loading">Cargando proyectos...</div>;
  }

  return (
    <section id="proyectos" className="projects-section">
      <div className="container">
        <h2>Mis Proyectos</h2>
        <p className="section-description">
          Aquí puedes ver algunos de los proyectos en los que he trabajado. 
          Cada uno representa diferentes tecnologías y desafíos que he enfrentado.
        </p>

        {/* Filtros de categorías */}
        <div className="category-filters">
          <button
            className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('all')}
          >
            Todos
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        {/* Grid de proyectos */}
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x250/4a90e2/ffffff?text=Proyecto';
                  }}
                />
                {project.featured && (
                  <div className="featured-badge">⭐ Destacado</div>
                )}
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>

                {/* Enlaces del proyecto */}
                <div className="project-links">
                  {project.githubUrl && (
                    <button
                      className="project-link github"
                      onClick={() => handleGitHubClick(project.githubUrl!)}
                      title="Ver en GitHub"
                    >
                      🐙 GitHub
                    </button>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="project-link live"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Ver proyecto en vivo"
                    >
                      🌐 Ver Demo
                    </a>
                  )}
                </div>

                <div className="project-date">
                  {project.createdAt.toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long'
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="no-projects">
            <p>No hay proyectos en esta categoría.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection; 