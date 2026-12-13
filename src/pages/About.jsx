import { about, profile } from '../data/portfolio.js';
import { asset } from '../utils/asset.js';

export default function About() {
  return (
    <section className="page_section" id="about">
      <h1 className="page_title">About me</h1>
      <p className="page_lead fs-14">
        {profile.role} · {profile.location}
      </p>

      {about.paragraphs.map((text) => (
        <p key={text.slice(0, 24)} className="fs-14 page_text">
          {text}
        </p>
      ))}

      <h2 className="block_title fs-16">What I bring</h2>
      <div className="tiles tiles_static">
        {about.principles.map((item) => (
          <div key={item.title} className="tile">
            <span className="fs-16">{item.title}</span>
            <span className="fs-12 tile_text">{item.text}</span>
          </div>
        ))}
      </div>

      <h2 className="block_title fs-16">What I'm looking for</h2>
      <p className="fs-14 page_text">{profile.lookingFor}</p>

      <h2 className="block_title fs-16">Education</h2>
      <div className="card info_card">
        <div className="card-body">
          {about.education.map((item) => (
            <div key={item.title + item.years} className="info_row">
              <div>
                <p className="fs-14 mb-0">{item.title}</p>
                <p className="fs-12 card-text mb-0">{item.place}</p>
              </div>
              <span className="fs-12 card-text">{item.years}</span>
            </div>
          ))}
        </div>
      </div>

      <h2 className="block_title fs-16">Certifications</h2>
      <ul role="list" className="d-flex flex-wrap">
        {about.certifications.map((cert) => (
          <li key={cert} className="skill_set no-hover fs-14">
            {cert}
          </li>
        ))}
      </ul>

      <div className="hero_cta d-flex flex-wrap gap-2 mt-4">
        <a className="btn btn-primary px-3" href={asset(profile.resumePath)} download={profile.name}>
          <i className="fa-regular fa-file"></i> Download Resume
        </a>
        <a className="btn btn-outline-light px-3" href="#/contact">
          Get in touch
        </a>
      </div>
    </section>
  );
}
