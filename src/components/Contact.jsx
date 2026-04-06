import { Phone, MapPin, User, Building } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2 className="contact-title">Get in Touch</h2>
            <p className="contact-desc">
              Interested in our Dog Chuck Spare Parts? Reach out to us for the latest prices and bulk order inquiries. We are here to provide the best solutions for your CNC & Lathe machines.
            </p>
            
            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <User size={24} />
                </div>
                <div className="contact-item-text">
                  <h4>Contact Person</h4>
                  <p>Jaskanwal Singh</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <Building size={24} />
                </div>
                <div className="contact-item-text">
                  <h4>Company</h4>
                  <p>Nagi Industries Amritsar</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <Phone size={24} />
                </div>
                <div className="contact-item-text">
                  <h4>Phone</h4>
                  <p><a href="tel:9814825864" style={{ color: 'var(--text-secondary)' }}>9814825864</a></p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={24} />
                </div>
                <div className="contact-item-text">
                  <h4>Address</h4>
                  <p>L-8/222 Gurdev nagar Tarn Taran road Amritsar Panjab, pincode 143001</p>
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '3rem' }}>
              <a href="tel:9814825864" className="btn btn-primary" style={{ width: '100%' }}>
                Call Now for Best Price
              </a>
            </div>
          </div>
          
          <div className="contact-visual">
            <div className="map-placeholder">
              <MapPin size={64} color="var(--accent-primary)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p>Amritsar, Punjab, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
