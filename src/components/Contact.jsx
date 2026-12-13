import { useState } from 'react';
import { profile, socials } from '../data/portfolio.js';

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
    <section className="contact" id="contact">
      <h1 className="fs-16">Let's Connect!</h1>
      <p className="fs-14 mb-3" style={{ color: '#7C7C7C' }}>
        {profile.contactBlurb}
      </p>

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

      <div className="col-12 my-2">
        <ul role="list" className="d-flex align-items-center justify-content-center flex-wrap">
          {socials.map((social) => (
            <li key={social.href} className="skill_set fs-14 pointer">
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <i className={`${social.icon} pointer`}></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}