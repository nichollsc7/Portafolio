import React from 'react';
import { useProfile } from '../hooks/useProfile';
import './Footer.css';

const Footer: React.FC = () => {
  const { profile, socialLinks, loading, error } = useProfile();

  const handleSocialClick = (url: string) => {
    window.open(url, '_blank');
  };

  const handleEmailClick = () => {
    if (profile?.email) {
      window.open(`mailto:${profile.email}`, '_blank');
    }
  };

  if (loading) {
    return <div className="loading">Cargando información de contacto...</div>;
  }

  if (error || !profile) {
    return <div className="error">Error al cargar la información de contacto</div>;
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Información de contacto */}
          <div className="contact-section">
            <h3>¡Trabajemos Juntos!</h3>
            <p className="contact-description">
              ¿Tienes un proyecto en mente? Me encantaría escuchar sobre él. 
              Estoy disponible para proyectos freelance y oportunidades laborales.
            </p>
            
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div className="contact-details">
                  <h4>Email</h4>
                  <button 
                    className="contact-link"
                    onClick={handleEmailClick}
                  >
                    {profile.email}
                  </button>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div className="contact-details">
                  <h4>Ubicación</h4>
                  <p>{profile.location}</p>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">💼</span>
                <div className="contact-details">
                  <h4>Disponibilidad</h4>
                  <p>Disponible para proyectos freelance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Redes sociales */}
          <div className="social-section">
            <h3>Conectemos</h3>
            <p>Sígueme en mis redes sociales para ver más de mi trabajo</p>
            
            <div className="social-grid">
              {socialLinks.map((link) => (
                <button
                  key={link.id}
                  className="social-button"
                  style={{ backgroundColor: link.color }}
                  onClick={() => handleSocialClick(link.url)}
                  title={link.name}
                >
                  <span className="social-icon">{link.icon}</span>
                  <span className="social-name">{link.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="footer-bottom">
          <div className="footer-info">
            <p>&copy; 2024 {profile.name}. Todos los derechos reservados.</p>
            <p>Desarrollado con ❤️ usando React, TypeScript y Arquitectura Hexagonal</p>
          </div>
          
          <div className="footer-stats">
            <div className="stat-item">
              <span className="stat-number">{profile.experience}+</span>
              <span className="stat-label">Años de Experiencia</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{profile.skills.length}+</span>
              <span className="stat-label">Tecnologías</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">14+</span>
              <span className="stat-label">Proyectos Completados</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 