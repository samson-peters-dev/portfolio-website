export default function ProjectCard({ title, tech, description, link }) {
  return (
    <article className="card">
      <small>{tech}</small>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link} target="_blank" rel="noreferrer">View Project</a>
    </article>
  );
}
