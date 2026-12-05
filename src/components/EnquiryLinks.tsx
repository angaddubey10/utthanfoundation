import { SiWhatsapp } from 'react-icons/si';
import { emailDraftLinks, whatsAppHref, type EnquiryAction } from '../data/contact';
import './EnquiryLinks.css';

export default function EnquiryLinks({ action, subject }: { action: EnquiryAction; subject: string }) {
  const mobile = /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent)
    || (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
  const { app, gmail } = emailDraftLinks(subject, action);

  return (
    <span className="enquiry-links" role="group" aria-label={action.label}>
      <span className="enquiry-channels">
        <a className="gmail-channel" href={mobile ? app : gmail} target={mobile ? undefined : '_blank'} rel="noopener noreferrer">
          <img src="/images/gmail.png" alt="" width="24" height="24" /> Email
          <span className="sr-only">: {action.label} ({mobile ? 'opens your email app' : 'opens Gmail in a new tab'})</span>
        </a>
        <a className="whatsapp-channel" href={whatsAppHref(action.message, mobile)} target={mobile ? undefined : '_blank'} rel="noopener noreferrer">
          <SiWhatsapp size={26} aria-hidden="true" /> WhatsApp
          <span className="sr-only">: {action.label} ({mobile ? 'opens WhatsApp' : 'opens WhatsApp Web in a new tab'})</span>
        </a>
      </span>
      {mobile && (
        <small>
          <a href={gmail} target="_blank" rel="noopener noreferrer">Use Gmail in browser
            <span className="sr-only">: {action.label} (opens in a new tab)</span>
          </a>
        </small>
      )}
    </span>
  );
}
