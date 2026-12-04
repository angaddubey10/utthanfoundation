import { programmeHref, programmes } from '../data/programmes';
import ProgrammeBreadcrumb from './ProgrammeBreadcrumb';

const ProgrammeDirectory = () => (
  <div className="programme-page programme-directory">
    <div className="programme-container">
      <ProgrammeBreadcrumb />
      <header className="directory-intro">
        <h1>Our Programmes</h1>
        <p>Choose a programme to learn who it’s for, what it covers and how to enquire.</p>
      </header>
      <div className="programs-grid">
        {programmes.map((programme) => (
          <article className="program-card" key={programme.slug}>
            <header className="program-card-heading">
              <h2><a className="programme-link" href={programmeHref(programme.slug)}>{programme.title}</a></h2>
              <img className="program-image" src={programme.image} alt={programme.imageAlt}
                width="1200" height="675" loading="lazy" />
            </header>
            <dl className="programme-facts">
              <div><dt>Who it’s for:</dt>{' '}<dd>{programme.audience}</dd></div>
              <div><dt>What it covers:</dt>{' '}<dd>{programme.directorySummary ?? programme.summary}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  </div>
);

export default ProgrammeDirectory;
