import type { ReactNode } from 'react';
import { emailDraftLinks, type EmailDraft } from '../data/contact';

export default function EmailDraftLink({ draft, className, children }: {
  draft: EmailDraft;
  className?: string;
  children: ReactNode;
}) {
  const { app, gmail } = emailDraftLinks(draft);
  if (!/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent)) {
    return (
      <a className={className} href={gmail} target="_blank" rel="noopener noreferrer">
        {children}<span className="sr-only"> (opens Gmail in a new tab)</span>
      </a>
    );
  }

  return (
    <span>
      <a className={className} href={app}>
        {children}<span className="sr-only"> (opens your email app)</span>
      </a>
      <small className="email-app-options">
        <span aria-hidden="true">Opens your email app. </span>
        <a href={gmail} target="_blank" rel="noopener noreferrer">
          Use Gmail in browser<span className="sr-only"> for {draft.subject} (opens in a new tab)</span>
        </a>
      </small>
    </span>
  );
}
