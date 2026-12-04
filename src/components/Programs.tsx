import { programmeHref, programmes, programmesPath } from '../data/programmes';
import './Programs.css';

const Programs = () => (
  <section id="programs" className="programs" tabIndex={-1} aria-labelledby="programs-title">
    <div className="programs-container">
      <p className="programme-eyebrow">Guidance. Skills. Possibility.</p>
      <h2 id="programs-title" className="section-title">Our Programmes</h2>
      <p className="section-subtitle">
        Explore the initiatives we are preparing for students seeking guidance, skills and learning support.
      </p>
      <ul className="programs-grid programme-preview">
        {programmes.map((programme) => (
          <li key={programme.slug}>
            <h3 className="program-title">
              <a className="programme-link" href={programmeHref(programme.slug)}>{programme.title}</a>
            </h3>
            <p>{programme.summary}</p>
          </li>
        ))}
      </ul>
      <p className="programmes-browse"><a className="programme-button" href={programmesPath}>View all programmes</a></p>
    </div>
  </section>
);

export default Programs;
