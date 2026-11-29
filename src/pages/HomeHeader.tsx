import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import psaLogo from '../assets/branding/psa-logo.png';
import wordmark from '../assets/branding/psahelpline-logo.svg';

export default function HomeHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    if (!isMenuOpen) return;
    menuButton.current?.focus();
    setIsMenuOpen(false);
  }

  return (
    <header
      className="home-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape') closeMenu();
      }}
    >
      <div className="home-container">
        <div className="home-header-inner">
          <Link to="/" className="home-brand" onClick={() => setIsMenuOpen(false)}>
            <img src={psaLogo} className="home-brand-seal" alt="" width="960" height="930" />
            <img
              src={wordmark}
              className="home-brand-wordmark"
              alt="PSAHelpline.ph home"
              width="800"
              height="134"
            />
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="home-menu-button"
            aria-controls="home-primary-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            Menu
          </button>
          <nav
            id="home-primary-navigation"
            className="home-primary-nav"
            aria-label="Primary navigation"
            data-open={isMenuOpen}
          >
            <Link to="/#documents" onClick={closeMenu}>Services</Link>
            <Link to="/#receiving" onClick={closeMenu}>Delivery</Link>
            <Link to="/#before-you-start" onClick={closeMenu}>Requirements</Link>
            <Link to="/faqs" onClick={closeMenu}>FAQ</Link>
            <Link to="/track" onClick={closeMenu}>Track Application</Link>
            <Link to="/order" className="home-button home-header-request" onClick={closeMenu}>
              Start a request
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
