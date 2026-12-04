import './Footer.css';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import logo from '../assets/logo/utthan-logo-horizontal-colour-reverse.png';
import { programmeHref, programmes, programmesPath } from '../data/programmes';

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/utthanfoundatn', Icon: FaFacebookF },
  { label: 'Instagram', href: 'https://www.instagram.com/utthanfoundatn/', Icon: FaInstagram },
  { label: 'X (Twitter)', href: 'https://x.com/UtthanFoundatn', Icon: FaXTwitter },
  { label: 'YouTube', href: 'https://www.youtube.com/@Utthan-Foundation', Icon: FaYoutube },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/utthan-foundation/', Icon: FaLinkedinIn },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <img src={logo} alt="Utthan Foundation" className="footer-logo" />
            <p>
              Building pathways to learning through individual guidance,
              career exploration and practical skills.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/#about">About Us</a></li>
              <li><a href={programmesPath}>Our Programmes</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Work</h4>
            <ul>
              {programmes.map((programme) => (
                <li key={programme.slug}><a href={programmeHref(programme.slug)}>{programme.title}</a></li>
              ))}
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} Utthan Foundation. All rights reserved.
          </p>
          <div className="footer-social">
            {socialLinks.map(({ label, href, Icon }) => (
              <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
