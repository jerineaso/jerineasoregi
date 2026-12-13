import { heroIntro, pages, profile, skillGroups, stats } from '../data/portfolio.js';
import { asset } from '../utils/asset.js';

const explore = pages.filter((page) => page.path !== '/');

export default function Home({ years }) {
  return (
    <section id="home" className="page_hero">
      <header className="d-flex align-items-center justify-content-between">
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
          <a className="btn btn-outline-light px-3" href="#/contact">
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

        {/* <p className="fs-14 looking_for mt-3">{profile.lookingFor}</p> */}
      </main>

      <section className="skillset my-4">
        <h2 className="block_title fs-16">Skills</h2>
        {skillGroups.map((group) => (
          <div key={group.title} className="skill_group">
            <h3 className="skill_group_title fs-12">{group.title}</h3>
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

      <section className="my-4">
        <h2 className="block_title fs-16">Explore</h2>
        <div className="tiles">
          {explore.map((page) => (
            <a key={page.path} href={`#${page.path}`} className="tile">
              <span className="tile_head">
                <i className={`${page.icon} fs-14`}></i>
                <span className="fs-16">{page.label === 'Work experience' ? 'Experience' : page.label}</span>
                <i className="fa-solid fa-arrow-right tile_arrow"></i>
              </span>
              <span className="fs-12 tile_text">{page.blurb}</span>
            </a>
          ))}
        </div>
      </section>
    </section>
  );
}
