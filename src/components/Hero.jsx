import { heroIntro, profile, skillGroups, stats } from '../data/portfolio.js';
import { asset } from '../utils/asset.js';
import { scrollToSection } from '../hooks/useActiveSection.js';

export default function Hero({ years }) {
  return (
    <section id="home" style={{ minHeight: '100vh' }}>
      <header
        className="d-flex align-items-center justify-content-between"
        style={{ marginTop: '130px' }}
      >
        <div className="available_for_work d-flex align-items-center">
          <span className="green_dot"></span>
          <p className="fs-16">{profile.availability}</p>
        </div>
        <p className="fs-12 hero_location">
          <i className="fa-solid fa-location-dot"></i> {profile.location}
        </p>
      </header>

      <main>
        <h1 className="fw-700 fs-44">
          Hey, I'm <span style={{ color: '#26ea69' }}>{profile.firstName}</span>
        </h1>
        <p className="fw-700 fs-44">
          an <span style={{ color: '#6F6F6F' }}>{profile.role}</span>
        </p>
        <p className="fs-16 mt-3">
          With <span>{years}</span> years of hands-on experience since {profile.startLabel},{' '}
          {heroIntro.join(' ')}
        </p>

        <div className="hero_cta d-flex flex-wrap gap-2 mt-4">
          <a
            className="btn btn-primary px-3"
            href={asset(profile.resumePath)}
            download={profile.name}
          >
            <i className="fa-regular fa-file"></i> Download Resume
          </a>
          <a
            className="btn btn-outline-light px-3"
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('contact');
            }}
          >
            Hire Me
          </a>
        </div>

        <ul role="list" className="stats_row">
          {stats.map((stat) => (
            <li key={stat.label} className="stat">
              <span className="stat_value">{stat.value}</span>
              <span className="stat_label fs-12">{stat.label}</span>
            </li>
          ))}
        </ul>

        <p className="fs-14 looking_for">{profile.lookingFor}</p>
      </main>

      <section className="skillset my-4">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill_group">
            <h2 className="skill_group_title fs-12">{group.title}</h2>
            <ul role="list" className="d-flex align-items-center flex-wrap">
              {group.items.map((skill) => (
                <li key={skill} className="skill_set no-hover fs-14">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </section>
  );
}
