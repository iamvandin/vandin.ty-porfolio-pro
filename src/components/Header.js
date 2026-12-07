import { useState } from 'react';
import Icon from './Icon';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Vandin, home">
          Vandin<span>.</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'primary-navigation is-open' : 'primary-navigation'} aria-label="Primary navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About Me</a>
          <a href="#experiences" onClick={closeMenu}>Experiences</a>
          <a href="#contact" onClick={closeMenu}>Contact Me</a>
        </nav>
        <a className="header-cta" href="#contact">Hire Me <Icon name="arrowUpRight" /></a>
      </div>
    </header>
  );
}

export default Header;
