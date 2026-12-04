import { programmeHref, programmes } from '../data/programmes';
import ProgrammeBreadcrumb from './ProgrammeBreadcrumb';

const ProgrammeDirectory = () => (
  <div className="programme-page programme-directory">
    <div className="programme-container">
      <ProgrammeBreadcrumb />
      <header className="directory-intro">
        <h1>Our Programmes</h1>
        <p>Explore the guidance and learning opportunities we are preparing.
          Enquiries are welcome, but enrolment is not open.</p>
      </header>
      <div className="programs-grid">
        {programmes.map((programme) => (
          <article className="program-card" key={programme.slug}>
            <header className="program-card-heading">
              <div>
                <h2><a className="programme-link" href={programmeHref(programme.slug)}>{programme.title}</a></h2>
                <span className="programme-status"><span className="sr-only">Status: </span>{programme.status}</span>
              </div>
              <img className="program-image" src={programme.image} alt={programme.imageAlt}
                width="1200" height="675" loading="lazy" />
            </header>
            <dl className="programme-facts">
              <dt>Who it's for</dt><dd>{programme.audience}</dd>
              <dt>What's planned</dt><dd>{programme.directorySummary ?? programme.summary}</dd>
            </dl>
          </article>
        ))}
      </div>
    </div>
  </div>
);

export default ProgrammeDirectory;
