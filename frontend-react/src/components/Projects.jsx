export default function Projects() {
  const projects = [
    {
      name: 'Studies API',
      description: 'REST API with Node.js, Express, and Postgres',
    },
  ];

  return (
    <section id="projects" className="container">
      <h2>Projects</h2>
      <div className="projects-grid" id="projectsGrid">
        {projects.map((p) => (
          <article key={p.name} className="card">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <a href="#" className="btn" style={{ display: 'inline-block', marginTop: '1rem' }}>
              View project
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
