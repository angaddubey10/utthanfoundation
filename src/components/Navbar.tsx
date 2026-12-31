import { useState } from 'react';
import { programmesPath } from '../data/programmes';
import { careersPath } from '../data/careers';
import './Navbar.css';
import logo from '../assets/logo/utthan-logo-horizontal-colour-reverse.png';

const Navbar = ({ isDirectory, careersCurrent }: { isDirectory: boolean; careersCurrent?: 'page' | 'true' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        <a href="/" className="navbar-logo">
          <img src={logo} alt="Utthan Foundation" className="logo-image" />
        </a>
        
        <button className="menu-toggle" onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMenuOpen} aria-controls="primary-menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul id="primary-menu" className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="/" onClick={() => setIsMenuOpen(false)}>Home</a></li>
          <li><a href="/#about" onClick={() => setIsMenuOpen(false)}>About Us</a></li>
          <li><a href={programmesPath} aria-current={isDirectory ? 'page' : undefined}
            onClick={() => setIsMenuOpen(false)}>Our Programmes</a></li>
          <li><a href={careersPath} aria-current={careersCurrent}
            onClick={() => setIsMenuOpen(false)}>Careers</a></li>
          <li><a href="/#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
