import { programmesPath } from '../data/programmes';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero" tabIndex={-1}>
      <div className="hero-content">
        <h1 className="hero-title">Opening Pathways to Learning, Guidance & Opportunity</h1>
        <p className="hero-subtitle">
          We are preparing focused programmes in mentorship, career guidance and practical
          AI learning, alongside a tuition centre in development. Discover the plans and
          how you can get involved.
        </p>
        <div className="hero-buttons">
          <a href={programmesPath} className="btn btn-primary">Explore Our Programmes</a>
          <a href="#contact" className="btn btn-secondary">Get in Touch</a>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat-card">
          <h3>📚</h3>
          <p>Empowering Through Education</p>
        </div>
        <div className="stat-card">
          <h3>🤝</h3>
          <p>Connecting Through Guidance</p>
        </div>
        <div className="stat-card">
          <h3>🌱</h3>
          <p>Building Practical Skills</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
