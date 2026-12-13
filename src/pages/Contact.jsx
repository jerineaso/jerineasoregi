import { useState } from 'react';
import { openTo, profile, socials } from '../data/portfolio.js';
import { asset } from '../utils/asset.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const update = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const body = [form.message, '', [form.name, form.email && `<${form.email}>`].filter(Boolean).join(' ')]
    .join('\n')
    .trim();
  const mailto =
    `mailto:${profile.email}` +
    `?subject=${encodeURIComponent(profile.emailSubject)}` +
    (body ? `&body=${encodeURIComponent(body)}` : '');

  return (
    <section className="page_section" id="contact">
      <h1 className="page_title">Let's connect</h1>
      <p className="page_lead fs-14">{profile.contactBlurb}</p>

      <div className="card info_card">
        <div className="card-body">
          <div className="info_row">
            <span className="fs-12 card-text">Email</span>
            <a className="fs-14" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          {socials
            .filter((social) => social.label !== 'Instagram')
            .map((social) => (
              <div key={social.href} className="info_row">
                <span className="fs-12 card-text">{social.label}</span>
                <a
                  className="fs-14"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.aria}
                >
                  {social.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                </a>
              </div>
            ))}
          <div className="info_row">
            <span className="fs-12 card-text">Location</span>
            <span className="fs-14">{profile.location}</span>
          </div>
          <div className="info_row">
            <span className="fs-12 card-text">Resume</span>
            <a className="fs-14" href={asset(profile.resumePath)} download={profile.name}>
              Download PDF
            </a>
          </div>
        </div>
      </div>

      <h2 className="block_title fs-16">Open to</h2>
      <ul className="highlights fs-14">
        {openTo.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="block_title fs-16">Send a message</h2>
      <form className="row g-1 mt-2 mb-3" onSubmit={(event) => event.preventDefault()}>
        <div className="col-md-6">
          <input
            type="text"
            className="form-control fs-14 w-100"
            id="field1"
            placeholder="Name"
            value={form.name}
            onChange={update('name')}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="email"
            className="form-control fs-14 w-100"
            id="field2"
            placeholder="Email"
            value={form.email}
            onChange={update('email')}
            required
          />
        </div>
        <div className="col-12">
          <textarea
            className="form-control fs-14 w-100"
            name="field3"
            id="field3"
            placeholder="Message"
            value={form.message}
            onChange={update('message')}
          />
        </div>
        <div className="col-12">
          <a className="btn btn-primary w-100" href={mailto}>
            Send Email
          </a>
        </div>
      </form>

      <ul role="list" className="d-flex align-items-center justify-content-center flex-wrap">
        {socials.map((social) => (
          <li key={social.href} className="skill_set fs-14 pointer">
            <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.aria}>
              <i className={`${social.icon} pointer`}></i>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
