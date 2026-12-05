import './Contact.css';
import { contactCcEmail, contactEmail, contactMailto, generalEnquiry, publicPhone } from '../data/contact';
import { socialLinks } from '../data/socialLinks';
import EnquiryLinks from './EnquiryLinks';

const Contact = () => {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact-container">
        <div className="contact-intro">
          <h2 id="contact-title">Contact us</h2>
          <p>Ask about a programme or volunteering.</p>
          <EnquiryLinks action={generalEnquiry} subject="Website enquiry | Utthan Foundation" />
        </div>
        <dl className="contact-details">
          <dt>Email (To)</dt>
          <dd><a href={contactMailto}>{contactEmail}</a></dd>
          <dt>Cc</dt>
          <dd><a href={contactMailto}>{contactCcEmail}</a></dd>
          <dt>Call / WhatsApp</dt>
          <dd><a href={`tel:${publicPhone}`} aria-label={`Call ${publicPhone}`}>{publicPhone}</a></dd>
          <dt>Hours</dt>
          <dd>Mon–Sat, 9 am–6 pm IST</dd>
          <dt>Locations</dt>
          <dd>Lucknow, Varanasi, Ballia and Noida (Delhi NCR), India</dd>
        </dl>
        <nav className="contact-social" aria-labelledby="contact-social-title">
          <h3 id="contact-social-title">Follow us</h3>
          <ul>
            {socialLinks.map(({ brand, label, href, Icon }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Icon size={22} className={`contact-icon-${brand}`} aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default Contact;
