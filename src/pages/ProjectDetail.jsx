import { projects } from '../data/portfolio.js';
import { asset } from '../utils/asset.js';

export default function ProjectDetail({ project }) {
  if (!project) {
    return (
      <section className="page_section">
        <h1 className="page_title">Project not found</h1>
        <p className="fs-14 page_text">That project doesn't exist.</p>
        <a className="btn btn-outline-light px-3" href="#/projects">
          Back to projects
        </a>
      </section>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <section className="page_section" id={project.slug}>
      <a href="#/projects" className="back_link fs-12">
        <i className="fa-solid fa-arrow-left"></i> All projects
      </a>

      <h1 className="page_title">{project.title}</h1>
      <p className="page_lead fs-14">{project.kind}</p>

      <ul role="list" className="d-flex flex-wrap tag_list">
        {project.tags.map((tag) => (
          <li key={tag} className="tag fs-12">
            {tag}
          </li>
        ))}
      </ul>

      {project.image && (
        <img src={asset(project.image)} className="detail_img" alt={project.imageAlt} />
      )}

      <div className="detail_facts">
        <div>
          <h2 className="block_title fs-16">Problem</h2>
          <p className="fs-14 page_text">{project.problem}</p>
        </div>
        <div>
          <h2 className="block_title fs-16">What I built</h2>
          <p className="fs-14 page_text">{project.built}</p>
        </div>
        <div>
          <h2 className="block_title fs-16">Impact</h2>
          <p className="fs-14 page_text">{project.impact}</p>
        </div>
      </div>

      <h2 className="block_title fs-16">Highlights</h2>
      <ul className="highlights fs-14">
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="block_title fs-16">My role</h2>
      <p className="fs-14 page_text">{project.role}</p>

      <div className="hero_cta d-flex flex-wrap gap-2 mt-4">
        {project.href && (
          <a
            className="btn btn-primary px-3"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.hrefLabel ?? 'Visit site'} <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        )}
        {project.cta && (
          <a
            className="btn btn-primary px-3"
            href={project.cta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.cta.label}
          </a>
        )}
        <a className="btn btn-outline-light px-3" href={`#/projects/${next.slug}`}>
          Next: {next.title}
        </a>
      </div>
    </section>
  );
}
