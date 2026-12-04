import { enquiryHref, programmeHref, programmes } from '../data/programmes';
import type { Programme } from '../data/programmes';
import { contactEmail, generalContactHref } from '../data/contact';
import ProgrammeBreadcrumb from './ProgrammeBreadcrumb';
import './ProgrammePage.css';

const ProgrammePage = ({ programme }: { programme: Programme }) => (
  <article className="programme-page">
    <div className="programme-container programme-detail">
      <ProgrammeBreadcrumb title={programme.title} />
      <header className="programme-hero">
        <div>
          <p className="programme-meta">
            <span className="programme-status"><span className="sr-only">Status: </span>{programme.status}</span>
            {programme.format && <span>{programme.format}</span>}
          </p>
          <h1>{programme.title}</h1>
          {programme.introductionHeading && <h2>{programme.introductionHeading}</h2>}
          <p className="programme-introduction">{programme.introduction}</p>
          <a className="programme-button" href={enquiryHref(programme.title, programme.actions[0])}
            target="_blank" rel="noopener noreferrer">
            {programme.actions[0].label}
            <span className="sr-only"> (opens Gmail in a new tab)</span>
          </a>
          <p className="programme-enquiry-note">Opens an editable message in Gmail. Sign-in may be required.</p>
        </div>
        <figure>
          <img src={programme.image} alt={programme.imageAlt} width="1200" height="675" />
        </figure>
      </header>
      <div className="programme-sections">
        {programme.sections.map((section) => (
          <section key={section.title} className="programme-section">
            <h2>{section.title}</h2>
            <div className="programme-section-body">
              <p>{section.text}</p>
              {section.agenda && (
                <table className="programme-agenda" aria-label="Workshop agenda">
                  <thead><tr><th scope="col">Time</th><th scope="col">Activity</th></tr></thead>
                  <tbody>
                    {section.agenda.map(({ minutes, label, activity }) => (
                      <tr key={label}>
                        <td>{minutes} min</td><td><strong>{label}</strong>{activity && <> &mdash; {activity}</>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {section.example && (
                <div className="programme-example"><strong>Example</strong><p>{section.example}</p></div>
              )}
              {section.items && (section.ordered ? (
                <ol>{section.items.map((item) => <li key={item}>{item}</li>)}</ol>
              ) : (
                <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="programme-enquiry" aria-labelledby="enquiry-title">
        <div>
          <p className="programme-eyebrow">Start a conversation</p>
          <h2 id="enquiry-title">{programme.enquiryTitle ?? 'Help shape the next step'}</h2>
          {programme.enquiryNotes.map((note) => <p key={note}>{note}</p>)}
          <p className="programme-enquiry-note">
            These links open Gmail in a new tab with a prefilled message. Sign-in may be required.
            Replace the bracketed details before sending and avoid sensitive personal records.
            Enquiries are not confirmed bookings or enrolments.
          </p>
        </div>
        <div className="programme-actions">
          {programme.actions.map((action, index) => (
            <a key={action.label} className={index === 0 ? 'programme-button' : 'programme-link'} href={enquiryHref(programme.title, action)}
              target="_blank" rel="noopener noreferrer">
              {action.label}<span className="sr-only"> (opens Gmail in a new tab)</span>
            </a>
          ))}
          <a className="programme-link" href={generalContactHref} target="_blank" rel="noopener noreferrer">
            {contactEmail}<span className="sr-only"> (opens Gmail in a new tab)</span>
          </a>
          <a className="programme-link" href="tel:+919452784478">Call +91-9452-784478</a>
        </div>
      </section>
      <nav className="programme-related" aria-label="Other programmes">
        <h2>Explore our other programmes</h2>
        <div>
          {programmes.filter((other) => other.slug !== programme.slug).map((other) => (
            <a className="programme-link" key={other.slug} href={programmeHref(other.slug)}>{other.title} &rarr;</a>
          ))}
        </div>
      </nav>
    </div>
  </article>
);

export default ProgrammePage;
