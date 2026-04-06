import img1 from '../assets/DSC_6397.JPG';
import img2 from '../assets/DSC_7515.JPG';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image-column animate-fade-in-up">
            <div className="owner-images-wrapper">
              <img src={img1} alt="Owner Nagi Industries" className="owner-image-primary" />
              <img src={img2} alt="Owner Nagi Industries" className="owner-image-secondary" />
            </div>
          </div>

          <div className="about-text-column">
            <div className="about-text">
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                About <span className="text-gradient">Nagi Industries Amritsar</span>
              </h2>
              <p className="about-description" style={{ marginBottom: '1.5rem' }}>
                With over 45 years of experience, Nagi Industries Amritsar has been a pioneer in manufacturing high-quality industrial machine parts. Under the guidance of our owner, Jaskanwal Singh, we cater to extensive CNC & Lathe machine requirements, ensuring unmatched quality at the best prices.
              </p>
              <p className="about-description">
                Our continuous dedication to dimensional perfection and durable products has cemented us as verified and trusted suppliers across the region and beyond, with service and delivery available all over India.
              </p>
            </div>

            <div className="about-stats">
              <div className="glass-panel stat-card">
                <div className="stat-value">45+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-value">Pan</div>
                <div className="stat-label">India Delivery</div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-value">100%</div>
                <div className="stat-label">Verified Supplier</div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-value">Top</div>
                <div className="stat-label">Rated Quality</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
