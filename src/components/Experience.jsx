import { experience, profile } from '../data/portfolio.js';

function TimelineCard({ item, years }) {
  return (
    <div className="col-sm-12 col-md-6 col-lg-12 w-100 my-2">
      <div className="card">
        <div className="card-body d-flex align-items-start">
          <div className="timeline"></div>
          <div className="data-set" style={{ marginLeft: '15px' }}>
            <h5 className="fs-16">{item.title}</h5>
            {item.meta && (
              <div className="card-text fs-12 mb-2">
                {item.showYears && (
                  <p>
                    {profile.startLabel} - Present ({years} years)
                  </p>
                )}
                {item.meta.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            )}
            <div className="card-text fs-12">
              {item.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience({ years }) {
  return (
    <section className="experience" id="experience">
      <h1 className="fs-16 mb-0">My Experience</h1>
      <div className="row mx-auto">
        {experience.map((item) => (
          <TimelineCard key={item.title} item={item} years={years} />
        ))}
      </div>
    </section>
  );
}
