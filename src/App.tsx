import React from 'react';
import Header from './presentation/components/Header';
import ProjectsSection from './presentation/components/ProjectsSection';
import SkillsSection from './presentation/components/SkillsSection';
import ExperienceSection from './presentation/components/ExperienceSection';
import Footer from './presentation/components/Footer';
import WaterEffect from './presentation/components/WaterEffect';
import { useProfile } from './presentation/hooks/useProfile';
import './App.css';

function App() {
  const { profile, loading } = useProfile();

  return (
    <div className="App">
      <WaterEffect />
      <Header />
      <main className="main-content">
        <section id="inicio" className="section welcome-section">
          <div className="welcome-content">
            <h2>Bienvenido a mi Portafolio</h2>
            <p className="welcome-description">
              Aquí encontrarás información sobre mis proyectos y experiencia profesional.
            </p>
            
            {!loading && profile && (
              <div className="profile-overview">
                <div className="profile-card">
                  <div className="profile-header">
                    <h3>{profile.name}</h3>
                    <p className="profile-title">{profile.title}</p>
                  </div>
                  <div className="profile-details">
                    <p className="profile-description">{profile.description}</p>
                    <div className="profile-stats">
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
                        <span className="stat-label">Proyectos</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        
        <ExperienceSection />
        
        <ProjectsSection />
        
        <SkillsSection />
        
      </main>
      <Footer />
    </div>
  );
}

export default App;
