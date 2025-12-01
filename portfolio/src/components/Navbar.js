import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export default function Navbar() {
  const location = useLocation();
  console.log("Current path:", location.pathname);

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
    
    // Cleanup: remove listener when component unmounts
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Empty array = only runs once on mount

  return (
    <nav className="navbar">
      <h2 className="logo">Nhi <br/>Nguyen</h2>

      <div className="nav-buttons">
        {location.pathname === '/about' ? (
          <Link to="/">Main</Link>
        ) : (
          <Link to="/about">About</Link>
        )}
        
        {location.pathname === '/projects' ? (
          <Link to="/">Main</Link>
        ) : (
          <Link to="/projects">Projects</Link>
        )}
        
        {location.pathname === '/contact' ? (
          <Link to="/">Main</Link>
        ) : (
          <Link to="/contact">Contact</Link>
        )}
      </div>
    </nav>
  );
}