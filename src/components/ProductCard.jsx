import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="glass-card product-card">
      <div className="product-image">
        <img src={product.image || 'https://via.placeholder.com/300'} alt={product.name} />
        <div className="product-overlay">
          <button className="btn-circle" onClick={() => addToCart(product)}>
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-title">{product.name}</h3>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
