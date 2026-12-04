import { useEffect, useRef, useState } from 'react';
import { FaCircleInfo } from 'react-icons/fa6';
import { enquiryHref, programmeHref, programmes } from '../data/programmes';
import type { Programme } from '../data/programmes';
import { contactEmail, generalContactHref } from '../data/contact';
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
      <button type="button" aria-label="About this email link" aria-controls="enquiry-hint-text"
        aria-expanded={open} aria-describedby={open ? 'enquiry-hint-text' : undefined}
        onFocus={preview} onBlur={() => setState('closed')}
        onClick={() => setState((current) => current === 'pinned' ? 'closed' : 'pinned')}>
        <FaCircleInfo aria-hidden="true" />
      </button>
      <span id="enquiry-hint-text" role="tooltip" hidden={!open}>
        Opens a draft in Gmail. You can review it before sending.
      </span>
    </span>
  );
}

function PrimaryEnquiryAction({ programme, withHint }: { programme: Programme; withHint: boolean }) {
  const action = programme.actions[0];
  const link = (
    <a className="programme-button" href={enquiryHref(programme.title, action)}
      target="_blank" rel="noopener noreferrer">
      {action.label}<span className="sr-only"> (opens Gmail in a new tab)</span>
    </a>
  );
  return withHint ? <div className="programme-primary-action">{link}<EnquiryHint /></div> : link;
}

function ProgrammeEnquiry({ programme }: { programme: Programme }) {
  const { enquiry } = programme;
  const secondaryLinks = programme.actions.slice(1).map((action) => (
    <a key={action.label} className="programme-link" href={enquiryHref(programme.title, action)}
      target="_blank" rel="noopener noreferrer">
      {action.label}{enquiry.kind === 'hosting' && <span aria-hidden="true">&nbsp;&rarr;</span>}
      <span className="sr-only"> (opens Gmail in a new tab)</span>
    </a>
  ));
  const actions = (
    <div className="programme-actions">
      <PrimaryEnquiryAction programme={programme} withHint={!programme.introduction} />
      {enquiry.kind === 'general' && (
        <>
          {secondaryLinks}
          <a className="programme-link" href={generalContactHref} target="_blank" rel="noopener noreferrer">
            {contactEmail}<span className="sr-only"> (opens Gmail in a new tab)</span>
          </a>
          <a className="programme-link" href="tel:+919452784478">Call +91-9452-784478</a>
        </>
      )}
    </div>
  );

  if (enquiry.kind === 'hosting') {
    return (
      <>
        <section className="programme-section programme-hosting" aria-labelledby="enquiry-title">
          <h2 id="enquiry-title" tabIndex={-1}>{enquiry.title}</h2>
          <div className="programme-section-body">
            {enquiry.details.map(({ label, text }) => <p key={label}><strong>{label}:</strong> {text}</p>)}
            {actions}
          </div>
        </section>
        {secondaryLinks.length > 0 && (
          <p className="programme-speaker-invitation">
            Working professional? Share your experience with students. {secondaryLinks}
          </p>
        )}
      </>
    );
  }

  return (
    <section className="programme-enquiry" aria-labelledby="enquiry-title">
      <div>
        <p className="programme-eyebrow">Start a conversation</p>
        <h2 id="enquiry-title" tabIndex={-1}>Help shape the next step</h2>
        {enquiry.notes.map((note) => <p key={note}>{note}</p>)}
        <p className="programme-enquiry-note">
          These links open Gmail in a new tab with a prefilled message. Sign-in may be required.
          Replace the bracketed details before sending and avoid sensitive personal records.
          Enquiries are not confirmed bookings or enrolments.
        </p>
      </div>
      {actions}
    </section>
  );
}

const ProgrammePage = ({ programme }: { programme: Programme }) => (
  <article className="programme-page">
    <div className="programme-container programme-detail">
      <ProgrammeBreadcrumb title={programme.title} />
      <header className="programme-hero">
        {programme.showStatusInHeader !== false && (
          <p className="programme-meta">
            <span className="programme-status"><span className="sr-only">Status: </span>{programme.status}</span>
          </p>
        )}
        <h1>{programme.title}</h1>
        <img src={programme.image} alt={programme.imageAlt} width="1200" height="675" />
      </header>
      {programme.introduction && (
        <div className="programme-overview">
          <p className="programme-introduction">{programme.introduction}</p>
          <PrimaryEnquiryAction programme={programme} withHint />
        </div>
      )}
      <div className="programme-sections">
        {programme.sections.map((section) => (
          <section key={section.title} className="programme-section">
            <h2>{section.title}</h2>
            <div className="programme-section-body">
              {section.text && <p>{section.text}</p>}
              {section.enquiryLink && (
                <p className="programme-hosting-prompt">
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
