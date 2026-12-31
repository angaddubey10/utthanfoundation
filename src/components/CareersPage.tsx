import { careersRoles } from '../data/careers';
import './ProgrammePage.css';
import './CareersPage.css';

const CareersPage = () => (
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
        <nav className="careers-openings" aria-label="Open roles">
          <ul>
            {careersRoles.map((role) => (
              <li key={role.slug}><a className="programme-link" href={`#${role.slug}`}>{role.title}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      {careersRoles.map((role) => (
      <article key={role.slug} id={role.slug} className="careers-role" aria-labelledby={`${role.slug}-title`}>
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
          <h3 id={`${role.slug}-apply`}>How to apply</h3>
          <a className="programme-button" href={role.applicationUrl}
            target="_blank" rel="noopener noreferrer">
            Complete the application form<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>
      </article>
      ))}
    </div>
  </div>
);

export default CareersPage;
