import { Link, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import VariableProximity from './VariableProximity';

export default function Navbar() {
  const location = useLocation();
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar" ref={navRef}>
      
      <h2 className="logo">
        
     <span
        ref={containerRef}
        style={{ position: "relative", display: "inline-block" }}>
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          <VariableProximity
            label={"NhiNguyen"}
            className="variable-proximity-demo"
            fromFontVariationSettings="'wght' 500, 'opsz' 9"
            toFontVariationSettings="'wght' 1000, 'opsz' 40"
            containerRef={containerRef}
            radius={120}
            falloff="linear"
          />
        </Link>
      </span>
      </h2>

      <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
        <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
        <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
        <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
      </button>

      <div className={`nav-buttons ${isMenuOpen ? 'mobile-open' : ''}`}>
        {location.pathname === '/about' ? (
          <Link to="/" onClick={closeMenu}>
            <VariableProximity
              label="Main"
              className="nav-proximity"
              fromFontVariationSettings="'wght' 500, 'opsz' 9"
              toFontVariationSettings="'wght' 800, 'opsz' 40"
              containerRef={navRef}
              radius={60}
              falloff="linear"
            />
          </Link>
        ) : (
          <Link to="/about" onClick={closeMenu}>
            <VariableProximity
              label="About"
              className="nav-proximity"
              fromFontVariationSettings="'wght' 500, 'opsz' 9"
              toFontVariationSettings="'wght' 800, 'opsz' 40"
              containerRef={navRef}
              radius={60}
              falloff="linear"
            />
          </Link>
        )}

        {location.pathname === '/projects' ? (
          <Link to="/" onClick={closeMenu}>
            <VariableProximity
              label="Main"
              className="nav-proximity"
              fromFontVariationSettings="'wght' 500, 'opsz' 9"
              toFontVariationSettings="'wght' 800, 'opsz' 40"
              containerRef={navRef}
              radius={60}
              falloff="linear"
            />
          </Link>
        ) : (
          <Link to="/projects" onClick={closeMenu}>
            <VariableProximity
              label="Projects"
              className="nav-proximity"
              fromFontVariationSettings="'wght' 500, 'opsz' 9"
              toFontVariationSettings="'wght' 800, 'opsz' 40"
              containerRef={navRef}
              radius={60}
              falloff="linear"
            />
          </Link>
        )}

        {location.pathname === '/contact' ? (
          <Link to="/" onClick={closeMenu}>
            <VariableProximity
              label="Main"
              className="nav-proximity"
              fromFontVariationSettings="'wght' 500, 'opsz' 9"
              toFontVariationSettings="'wght' 800, 'opsz' 40"
              containerRef={navRef}
              radius={60}
              falloff="linear"
            />
          </Link>
        ) : (
          <Link to="/contact" onClick={closeMenu}>
            <VariableProximity
              label="Contact"
              className="nav-proximity"
              fromFontVariationSettings="'wght' 500, 'opsz' 9"
              toFontVariationSettings="'wght' 800, 'opsz' 40"
              containerRef={navRef}
              radius={60}
              falloff="linear"
            />
          </Link>
        )}
      </div>

    </nav>
  );
}