import SectionHeader from "../components/SectionHeader";
import { skills } from "../data/portfolioData";

export default function About() {
  return (
    <main className="section">
      <div className="container">
        <SectionHeader label="About" title="Who I Am" />
        <div className="two-col">
          <div className="card">
            <p>
              I am a multidisciplinary professional with experience in surveillance operations,
              frontend development, digital support, and AI-assisted workflow improvement.
            </p>
            <p>
              My strength is combining structure, responsibility, and technical execution into useful results.
            </p>
          </div>
          <div className="card">
            <h3>Skills</h3>
            <div className="skills-wrap">
              {skills.map((skill) => (
                <span key={skill} className="skill-pill">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}