import { useEffect, useRef } from 'react';
import { careerHref, careersPath, careersRoles } from '../data/careers';
import type { CareerRole } from '../data/careers';
import './ProgrammePage.css';
import './CareersPage.css';

const CareersPage = ({ role: selectedRole }: { role?: CareerRole }) => {
  const role = selectedRole ?? careersRoles[0];
  const pageRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    const top = topRef.current;
    if (!page || !top) return;
    const updateHeight = () => page.style.setProperty('--careers-top-height', `${top.offsetHeight}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(top);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selectedRole) return;
    const followLegacyHash = () => {
      const match = careersRoles.find((opening) => `#${opening.slug}` === window.location.hash);
      if (match) window.location.replace(careerHref(match.slug) + window.location.search);
    };
    followLegacyHash();
    window.addEventListener('hashchange', followLegacyHash);
    return () => window.removeEventListener('hashchange', followLegacyHash);
  }, [selectedRole]);

  return (
  <div ref={pageRef} className="programme-page careers-page">
    <div className="programme-container careers-container">
      <div ref={topRef} className="careers-top">
      <nav className="programme-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Home</a></li>
          <li aria-hidden="true">&rsaquo;</li>
          {selectedRole ? (
            <>
              <li><a href={careersPath}>Careers</a></li>
              <li aria-hidden="true">&rsaquo;</li>
              <li aria-current="page">{role.title}</li>
            </>
          ) : <li aria-current="page">Careers</li>}
        </ol>
      </nav>
      <header className="directory-intro careers-intro">
        <h1>Join us to make a difference</h1>
        <p>Help students access career guidance and meaningful learning opportunities.</p>
      </header>
      </div>

      <div className="careers-layout">
        <nav className="careers-openings" aria-labelledby="open-roles-title">
          <h2 id="open-roles-title">Open roles ({careersRoles.length})</h2>
          <ul>
            {careersRoles.map((opening) => (
              <li key={opening.slug}>
                <a href={careerHref(opening.slug)}
                  aria-current={opening.slug === role.slug ? selectedRole ? 'page' : 'true' : undefined}>
                  <strong>{opening.title}</strong>
                  <span>Noida · Hybrid</span>
                  <span>Part-time or full-time</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

      <article id={role.slug} className="careers-role" aria-labelledby={`${role.slug}-title`}>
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
