import { useEffect, useRef, useState } from 'react';
import { careersRoles } from '../data/careers';
import './ProgrammePage.css';
import './CareersPage.css';

const roleFromHash = () => careersRoles.find((role) => `#${role.slug}` === window.location.hash) ?? careersRoles[0];

const CareersPage = () => {
  const [role, setRole] = useState(roleFromHash);
  const detailsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const followHash = () => setRole(roleFromHash());
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);

  useEffect(() => {
    if (window.location.hash === `#${role.slug}`) {
      detailsRef.current?.scrollIntoView({ block: 'start' });
    }
  }, [role]);

  return (
  <div className="programme-page careers-page">
    <div className="programme-container careers-container">
      <nav className="programme-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Home</a></li>
          <li aria-hidden="true">&rsaquo;</li>
          <li aria-current="page">Careers</li>
        </ol>
      </nav>
      <header className="directory-intro careers-intro">
        <h1>Careers at Utthan Foundation</h1>
        <p>
          Utthan Foundation is a registered society working to widen access to learning and career guidance.
          Join us to build relationships and host learning events at smaller private and government colleges
          whose students have limited access to industry professionals and career support.
        </p>
      </header>

      <div className="careers-layout">
        <nav className="careers-openings" aria-labelledby="open-roles-title">
          <h2 id="open-roles-title">Open roles ({careersRoles.length})</h2>
          <ul>
            {careersRoles.map((opening) => (
              <li key={opening.slug}>
                <a href={`#${opening.slug}`} aria-current={opening.slug === role.slug ? 'true' : undefined}>
                  <strong>{opening.title}</strong>
                  <span>Noida · Hybrid</span>
                  <span>Part-time or full-time</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

      <article ref={detailsRef} id={role.slug} className="careers-role" aria-labelledby={`${role.slug}-title`}>
        <header>
          <p className="programme-eyebrow">Open role</p>
          <h2 id={`${role.slug}-title`}>{role.title}</h2>
          <p>{role.introduction}</p>
        </header>

        <dl className="careers-facts">
          {role.facts.map(({ label, text }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>

        <section className="careers-section" aria-labelledby={`${role.slug}-responsibilities`}>
          <h3 id={`${role.slug}-responsibilities`}>What you'll do</h3>
          <ul>
            {role.responsibilities.map(({ label, text }) => (
              <li key={label}><strong>{label}:</strong> {text}</li>
            ))}
          </ul>
          <p>{role.scopeNote}</p>
        </section>

        <section className="careers-section" aria-labelledby={`${role.slug}-requirements`}>
          <h3 id={`${role.slug}-requirements`}>What you'll bring</h3>
          <ul>
            {role.requirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        </section>

        <section className="careers-section" aria-labelledby={`${role.slug}-benefits`}>
          <h3 id={`${role.slug}-benefits`}>What you'll gain</h3>
          <p>{role.benefits}</p>
        </section>

        <section className="careers-section" aria-labelledby={`${role.slug}-safeguarding`}>
          <h3 id={`${role.slug}-safeguarding`}>Working with students</h3>
          <p>{role.safeguarding}</p>
        </section>

        <section className="careers-section careers-apply" aria-labelledby={`${role.slug}-apply`}>
          <h3 id={`${role.slug}-apply`}>Looking to join us?</h3>
          <a className="programme-button careers-apply-button" href={role.applicationUrl}
            target="_blank" rel="noopener noreferrer">
            Apply now<span className="sr-only"> (opens application form in a new tab)</span>
          </a>
        </section>

      </article>
      </div>
    </div>
  </div>
  );
};

export default CareersPage;
