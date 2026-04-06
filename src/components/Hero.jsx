import { Settings, Phone, ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg"></div>
      <div className="hero-grid"></div>
      
      <div className="container">
        <div className="hero-content animate-fade-in-up">
          <div className="badge">
            <Settings size={16} className="badge-icon" />
            <span>Industrial Grade Spares</span>
          </div>
          
          <h1 className="hero-title">
            Precision <span className="text-gradient">Dog Chuck</span> Spare Parts
          </h1>
          
          <p className="hero-subtitle">
            Get top-quality, highly durable Dog Chuck Spare Parts by Nagi Industries Amritsar. Engineered for dimensional accuracy, easy installation, and absolute performance. 
            <br/><br/>
            <strong style={{ color: 'var(--success)' }}>✓ Service and delivery available all India</strong>
          </p>
          
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Get Latest Price
              <ArrowRight size={18} />
            </a>
            <a href="tel:9814825864" className="btn btn-outline">
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <div style={{
          width: '100%', 
          height: '100%', 
          border: '1px solid rgba(255,255,255,0.1)', 
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(30, 41, 59, 0.4)',
          backdropFilter: 'blur(5px)'
        }}>
          <Settings size={200} color="var(--accent-primary)" style={{ opacity: 0.2 }} />
        </div>
      </div>
    </section>
  );
}
