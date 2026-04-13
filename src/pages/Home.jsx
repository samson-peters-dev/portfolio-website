import { Link } from "react-router-dom";
import { personalInfo, projects } from "../data/portfolioData";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge">Hybrid Professional Portfolio</span>
            <h2>{personalInfo.title}</h2>
            <p>
              I help businesses improve operations, build strong online presence,
              and support productivity with practical digital solutions.
            </p>
            <div className="hero-buttons">
              <Link to="/projects" className="btn primary">View Projects</Link>
              <Link to="/contact" className="btn secondary">Contact Me</Link>
            </div>
          </div>
          <div className="card profile-card">
            <img src="src\assets\WhatsApp Image 2026-03-29 at 12.54.04 PM.jpeg" alt="Samson Peters" className="profile-img" />
            <h3>Samson Peters</h3>
            <p>Security Analyst | Frontend Developer | AI-Powered Virtual Assistant</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header left-text">
            <p>Featured Projects</p>
            <h2>Selected Work</h2>
          </div>
          <div className="cards-grid">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
