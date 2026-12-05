import { programmeHref, programmes, programmesPath } from '../data/programmes';
import './Programs.css';

const Programs = () => (
  <section id="programs" className="programs" tabIndex={-1} aria-labelledby="programs-title">
    <div className="programs-container">
      <p className="programme-eyebrow">Guidance. Skills. Possibility.</p>
      <h2 id="programs-title" className="section-title">Our Programmes</h2>
      <p className="section-subtitle">
        Find guidance on career choices, explore new skills or get in touch about academic support.
      </p>
      <ul className="programs-grid programme-preview">
        {programmes.map((programme) => (
          <li className="program-card" key={programme.slug}>
            <h3 className="program-title">
              <a className="programme-link" href={programmeHref(programme.slug)}>{programme.title}</a>
            </h3>
            <img className="program-image" src={programme.image} alt={programme.imageAlt}
              width="1200" height="675" loading="lazy" />
            <p>{programme.previewText}</p>
          </li>
        ))}
      </ul>
      <p className="programmes-browse"><a className="programme-button" href={programmesPath}>View all programmes</a></p>
    </div>
  </section>
);

export default Programs;
