import { collegePartnershipsRole } from '../data/careers';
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
          We are looking for someone to build relationships with smaller private and government colleges
          whose students have limited access to industry professionals and career support.
        </p>
      </header>

      <article className="careers-role" aria-labelledby="college-partnerships-associate">
        <header>
          <p className="programme-eyebrow">Open role</p>
          <h2 id="college-partnerships-associate">{collegePartnershipsRole.title}</h2>
          <p>{collegePartnershipsRole.introduction}</p>
        </header>

        <dl className="careers-facts">
          {collegePartnershipsRole.facts.map(({ label, text }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>

        <section className="careers-section" aria-labelledby="responsibilities-title">
          <h3 id="responsibilities-title">What you'll do</h3>
          <ul>
            {collegePartnershipsRole.responsibilities.map(({ label, text }) => (
              <li key={label}><strong>{label}:</strong> {text}</li>
            ))}
          </ul>
          <p>This is outreach, not admissions sales, fundraising, teaching or one-to-one mentoring.</p>
        </section>

        <section className="careers-section" aria-labelledby="requirements-title">
          <h3 id="requirements-title">What you'll bring</h3>
          <ul>
            {collegePartnershipsRole.requirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        </section>

        <section className="careers-section" aria-labelledby="benefits-title">
          <h3 id="benefits-title">What you'll gain</h3>
          <p>{collegePartnershipsRole.benefits}</p>
        </section>

        <section className="careers-section" aria-labelledby="safeguarding-title">
          <h3 id="safeguarding-title">Working with students</h3>
          <p>{collegePartnershipsRole.safeguarding}</p>
        </section>

        <section className="careers-section careers-apply" aria-labelledby="apply-title">
          <h3 id="apply-title">How to apply</h3>
          <a className="programme-button" href={collegePartnershipsRole.applicationUrl}
            target="_blank" rel="noopener noreferrer">
            Complete the application form<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>
      </article>
    </div>
  </div>
);

export default CareersPage;
