import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error("Failed to log out", err);
    }
  };

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="logo gradient-text">
          <h1>Nebula<span>Shop</span></h1>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Shop</Link>
          {user && <Link to="/orders" className="nav-link">Orders</Link>}
          {isAdmin && (
            <Link to="/admin" className="nav-link admin-link">
              <Shield size={18} /> Admin
            </Link>
          )}
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="cart-badge-container">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>

          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.displayName || 'User'}</span>
              <button onClick={handleLogout} className="btn-icon">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary">
              <User size={18} />
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
