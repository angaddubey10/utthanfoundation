import { useEffect, useRef, useState } from 'react';
import { FaCircleInfo } from 'react-icons/fa6';
import { programmeHref, programmes } from '../data/programmes';
import type { Programme } from '../data/programmes';
import EnquiryLinks from './EnquiryLinks';
import ProgrammeBreadcrumb from './ProgrammeBreadcrumb';
import './ProgrammePage.css';

function EnquiryHint() {
  const [state, setState] = useState<'closed' | 'preview' | 'pinned'>('closed');
  const container = useRef<HTMLSpanElement>(null);
  const open = state !== 'closed';
  const preview = () => setState((current) => current === 'closed' ? 'preview' : current);

  useEffect(() => {
    if (!open) return;
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setState('closed');
    };
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setState('closed');
    };
    document.addEventListener('keydown', dismissOnEscape);
    document.addEventListener('pointerdown', dismissOutside);
    return () => {
      document.removeEventListener('keydown', dismissOnEscape);
      document.removeEventListener('pointerdown', dismissOutside);
    };
  }, [open]);

  return (
    <span ref={container} className="enquiry-hint"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') preview(); }}
      onPointerLeave={() => {
        if (state === 'preview' && !container.current?.contains(document.activeElement)) setState('closed');
      }}>
      <button type="button" aria-label="About these contact options" aria-controls="enquiry-hint-text"
        aria-expanded={open} aria-describedby={open ? 'enquiry-hint-text' : undefined}
        onFocus={preview} onBlur={() => setState('closed')}
        onClick={() => setState((current) => current === 'pinned' ? 'closed' : 'pinned')}>
        <FaCircleInfo aria-hidden="true" />
      </button>
      <span id="enquiry-hint-text" role="tooltip" hidden={!open}>
        Email and WhatsApp both open an editable message. Nothing is sent until you choose Send.
      </span>
    </span>
  );
}

function ProgrammeEnquiry({ programme }: { programme: Programme }) {
  const { enquiry } = programme;
  const [primary, ...secondary] = programme.actions;
  return (
    <>
      <section className="programme-section programme-invitation" aria-labelledby="enquiry-title">
        <h2 id="enquiry-title" tabIndex={-1}>{enquiry.title}</h2>
        <div className="programme-section-body">
          {enquiry.details.map(({ label, text }) => <p key={label}><strong>{label}:</strong> {text}</p>)}
          <h3 className="programme-action-label">{primary.label}</h3>
          <div className="programme-primary-action">
            <EnquiryLinks action={primary} subject={`${programme.title}: ${primary.label}`} />
            <EnquiryHint />
          </div>
        </div>
      </section>
      {secondary.length > 0 && (
        <div className="programme-volunteer-invitation">
          <p>{enquiry.volunteerPrompt}</p>
          {secondary.map((action) => (
            <div key={action.label}>
              <h3 className="programme-action-label">{action.label}</h3>
              <EnquiryLinks action={action} subject={`${programme.title}: ${action.label}`} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}

const ProgrammePage = ({ programme }: { programme: Programme }) => (
  <article className="programme-page">
    <div className="programme-container programme-detail">
      <ProgrammeBreadcrumb title={programme.title} />
      <header className="programme-hero">
        <h1>{programme.title}</h1>
        <img src={programme.image} alt={programme.imageAlt} width="1200" height="675" />
      </header>
      <div className="programme-sections">
        {programme.sections.map((section) => (
          <section key={section.title} className="programme-section">
            <h2>{section.title}</h2>
            <div className="programme-section-body">
              {section.text && <p>{section.text}</p>}
              {section.enquiryLink && (
                <p className="programme-enquiry-prompt">
                  <a href="#enquiry-title">{section.enquiryLink} <span aria-hidden="true">&darr;</span></a>
                </p>
              )}
              {section.agenda && (
                <table className="programme-agenda" aria-label="Workshop agenda">
                  <thead><tr><th scope="col">Time</th><th scope="col">Activity</th></tr></thead>
                  <tbody>
                    {section.agenda.map(({ minutes, label, activity, emphasis }) => (
                      <tr key={label}>
                        <td>{minutes} min</td>
                        <td>
                          <strong>{label}</strong>{activity && <> &mdash; {activity}</>}
                          {emphasis && <> <strong>{emphasis}</strong></>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {section.example && (
                <p className="programme-example"><strong>Example:</strong> {section.example}</p>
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
      <ProgrammeEnquiry programme={programme} />
      {programme.featuredProgramme && (
        <section className="programme-section programme-featured" aria-labelledby="featured-programme-title">
          <h2 id="featured-programme-title">{programme.featuredProgramme.heading}</h2>
          <div className="programme-section-body">
            <p>{programme.featuredProgramme.text}</p>
            <a className="programme-link" href={programmeHref(programme.featuredProgramme.slug)}>
              {programme.featuredProgramme.linkLabel} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </section>
      )}
      <nav className="programme-related" aria-label="Other programmes">
        <h2>Explore our other programmes</h2>
        <div>
          {programmes.filter((other) => other.slug !== programme.slug && other.slug !== programme.featuredProgramme?.slug).map((other) => (
            <a className="programme-link" key={other.slug} href={programmeHref(other.slug)}>{other.title} &rarr;</a>
          ))}
        </div>
      </nav>
    </div>
  </article>
);

export default ProgrammePage;
