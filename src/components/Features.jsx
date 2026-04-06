import { Shield, Wrench, Ruler } from 'lucide-react';
import './Features.css';

const featuresData = [
  {
    icon: <Shield size={32} />,
    title: 'Anti-corrosive',
    desc: 'Manufactured with high-grade, anti-corrosion materials ensuring a long lifespan even in harsh environmental conditions.'
  },
  {
    icon: <Wrench size={32} />,
    title: 'Easy to install',
    desc: 'Designed for quick, straightforward installation minimizing machine downtime. Fits perfectly without modifications.'
  },
  {
    icon: <Ruler size={32} />,
    title: 'Dimensional accuracy',
    desc: 'Crafted with extreme precision, providing perfect dimensional accuracy for seamless operation within your machines.'
  }
];

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title">Why Choose Our <span className="text-gradient">Dog Chucks?</span></h2>
        <p className="section-subtitle">
          Nagi Industries brings over 45 years of specialized industrial manufacturing expertise directly to our parts.
        </p>

        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <div className="glass-panel feature-card animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }} key={index}>
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
