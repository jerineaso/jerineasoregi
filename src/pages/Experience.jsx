import { job, profile } from '../data/portfolio.js';

export default function Experience({ years }) {
  return (
    <section className="page_section" id="experience">
      <h1 className="page_title">Experience</h1>
      <p className="page_lead fs-14">
        {years} years and counting, all at one company, growing from component work to owning
        performance and API integration.
      </p>

      <div className="card info_card">
        <div className="card-body d-flex align-items-start">
          <div className="timeline"></div>
          <div className="data-set" style={{ marginLeft: '15px' }}>
            <h5 className="fs-16">
              {job.title} - {job.company}
            </h5>
            <div className="card-text fs-12 mb-2">
              <p>
                {profile.startLabel} - Present ({years} years)
              </p>
              <p>{job.location}</p>
            </div>
            <p className="card-text fs-12 mb-0">{job.summary}</p>
          </div>
        </div>
      </div>

      <h2 className="block_title fs-16">Results I delivered</h2>
      <div className="tiles tiles_static">
        {job.achievements.map((item) => (
          <div key={item.title} className="tile">
            <span className="stat_value">{item.metric}</span>
            <span className="fs-14">{item.title}</span>
            <span className="fs-12 tile_text">{item.text}</span>
          </div>
        ))}
      </div>

      <h2 className="block_title fs-16">What I do day to day</h2>
      <ul className="highlights fs-14">
        {job.responsibilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="block_title fs-16">Stack</h2>
      <ul role="list" className="d-flex flex-wrap">
        {job.stack.map((item) => (
          <li key={item} className="skill_set no-hover fs-14">
            {item}
          </li>
        ))}
      </ul>

      <div className="hero_cta d-flex flex-wrap gap-2 mt-4">
        <a className="btn btn-primary px-3" href="#/projects">
          See the projects
        </a>
        <a className="btn btn-outline-light px-3" href="#/about">
          Education and certifications
        </a>
      </div>
    </section>
  );
}
