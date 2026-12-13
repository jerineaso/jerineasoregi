import { projects } from '../data/portfolio.js';
import { asset } from '../utils/asset.js';

export default function Projects() {
  return (
    <section className="page_section" id="projects">
      <h1 className="page_title">Projects</h1>
      <p className="page_lead fs-14">
        A live Google Play app, an Angular HR product and client websites. Open any project for the
        problem, what I built, my role and the stack.
      </p>

      <div className="row mx-auto">
        {projects.map((project) => (
          <div key={project.slug} className="col-12 my-2">
            <a href={`#/projects/${project.slug}`} aria-label={`Open ${project.title} details`}>
              <div className="card project_card">
                <div className="card-body">
                  <div className="card-title d-flex justify-content-between">
                    <div>
                      <h5 className="fs-16 mb-1">{project.title}</h5>
                      <p className="fs-12 card-text mb-0">{project.kind}</p>
                    </div>
                    <i className="fa-solid fa-arrow-down arrow_flip"></i>
                  </div>
                  <p className="fs-12 card-text mb-2">{project.summary}</p>
                  <p className="fs-12 card-text mb-2">
                    <strong>Impact:</strong> {project.impact}
                  </p>
                  <ul role="list" className="d-flex flex-wrap tag_list">
                    {project.tags.map((tag) => (
                      <li key={tag} className="tag fs-12">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                {project.image && (
                  <img src={asset(project.image)} className="card-img-top" alt={project.imageAlt} />
                )}
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
