import React, { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import ProductCard from '../components/ProductCard';
import './Home.css';

const mockProducts = [
  { id: '1', name: 'Cyber Neon Sneakers', price: 129.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400' },
  { id: '2', name: 'Quantum Smart Watch', price: 299.99, category: 'Tech', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400' },
  { id: '3', name: 'Aero Noise-Cancelling Headphones', price: 199.99, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400' },
  { id: '4', name: 'Prism Gaming Mouse', price: 89.99, category: 'Gaming', image: 'https://images.unsplash.com/photo-1527664557558-a2b352fcf203?auto=format&fit=crop&q=80&w=400' },
  { id: '5', name: 'Vortex Mechanical Keyboard', price: 159.99, category: 'Tech', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=400' },
  { id: '6', name: 'Stellar RGB Backpack', price: 79.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400' },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const productsRef = collection(db, 'products');
    
    // Real-time listener for products
    const unsubscribe = onSnapshot(productsRef, (querySnapshot) => {
      const productsData = querySnapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      }));
      
      if (productsData.length > 0) {
        setProducts(productsData);
      } else {
        setProducts(mockProducts);
      }
      setLoading(false);
    }, (err) => {
      console.error("Error fetching products:", err);
      setProducts(mockProducts);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="home-page">
      <header className="hero container">
        <h2 className="hero-subtitle">Future of Hardware</h2>
        <h1 className="hero-title">Experience the <span className="gradient-text">Next Level</span> of Shopping</h1>
        <p className="hero-desc">Discover curated tech and lifestyle products designed for the modern age.</p>
        <div className="hero-actions">
          <button className="btn btn-primary">Shop Now</button>
          <button className="btn btn-outline">Learn More</button>
        </div>
      </header>

      <section className="featured-products container">
        <div className="section-header">
          <h2>Featured Products</h2>
          <div className="divider"></div>
        </div>

        {loading ? (
          <div className="loading-state">Loading products...</div>
        ) : (
          <div className="grid-products">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
