import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-logo">
          Nagi <span>Industries</span>
        </div>
        <p>&copy; {currentYear} Nagi Industries. All rights reserved.</p>
        <p style={{ marginTop: '0.5rem', opacity: 0.5, fontSize: '0.75rem' }}>Service and delivery available all India</p>
      </div>
    </footer>
  );
}
