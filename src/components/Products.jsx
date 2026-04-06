import './Products.css';

import img1 from '../assets/8-jaws-dog-chuck-special-500x500.webp';
import img2 from '../assets/chuck-keys-250x250.jpg';
import img3 from '../assets/dog-chucks-spare-parts-500x500-1000x1000.jpg';
import img4 from '../assets/lathe-chuck-true-chuck-500x500.webp';
import img5 from '../assets/product-jpeg-500x500.webp';
import img6 from '../assets/whatsapp-image-2024-02-21-at-11-52-42-7eaa3edb-500x500.webp';

const productList = [
  { img: img1, title: '8 Jaws Dog Chuck Special' },
  { img: img2, title: 'Chuck Keys' },
  { img: img3, title: 'Dog Chuck Spare Parts' },
  { img: img4, title: 'Lathe True Chuck' },
  { img: img5, title: 'Precision Component' },
  { img: img6, title: 'Industrial Grade Chuck' }
];

export default function Products() {
  return (
    <section id="products" className="products">
      <div className="container">
        <h2 className="section-title">Our <span className="text-gradient">Products</span> Gallery</h2>
        <p className="section-subtitle">
          Explore our range of highly durable and precision-engineered Chucks and Spare Parts completely made in India.
        </p>

        <div className="products-grid">
          {productList.map((product, index) => (
            <div className="product-card animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }} key={index}>
              <div className="product-image-container">
                <img src={product.img} alt={product.title} className="product-image" />
              </div>
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
