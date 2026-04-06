import { useState, useEffect } from 'react';
import { Cog } from 'lucide-react';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo">
          <Cog className="logo-icon" size={28} />
          <span>Nagi Industries</span>
        </a>
        
        <nav className="nav-links">
          <a href="#hero" className="nav-link">Home</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#products" className="nav-link">Products</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.875rem' }}>Contact Us</a>
        </nav>
      </div>
    </header>
  );
}
