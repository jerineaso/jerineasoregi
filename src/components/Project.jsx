import { projects } from '../data/portfolio.js';
import { asset } from '../utils/asset.js';

function ProjectCard({ project }) {
  const card = (
    <div className="card">
      <div className="card-body">
        <div className="card-title d-flex justify-content-between">
          <h5 className="fs-16">{project.title}</h5>
          {project.href && <i className="fa-solid fa-arrow-down arrow_flip"></i>}
        </div>
        <p className="card-text fs-12 mb-2">
          <strong>Problem:</strong> {project.problem}
        </p>
        <p className="card-text fs-12 mb-2">
          <strong>Built:</strong> {project.built}
        </p>
        <p className="card-text fs-12">
          <strong>Impact:</strong> {project.impact}
        </p>
        {project.cta && (
          <a
            className="btn btn-primary btn-sm mt-3"
            href={project.cta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.cta.label}
          </a>
        )}
      </div>
      {project.image && (
        <img src={asset(project.image)} className="card-img-top" alt={project.imageAlt} />
      )}
    </div>
  );

  if (!project.href) return card;

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={project.ariaLabel}
    >
      {card}
    </a>
  );
}

export default function Projects() {
  return (
    <section className="projects" id="projects" style={{ minHeight: '100vh' }}>
      <h1 className="fs-16">Selected Projects</h1>
      <div className="row mx-auto">
        {projects.map((project) => (
          <div key={project.title} className="col-sm-12 col-md-6 col-lg-6 my-2">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
